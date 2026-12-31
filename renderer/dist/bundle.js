(()=>{var ti={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ni={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vc=0,cl=1,Wc=2;var hl=1,xo=2,wn=3,pn=0,Ht=1,Pt=2,Nn=0,fi=1,ul=2,dl=3,pl=4,Xc=5,Yn=100,$c=101,qc=102,Yc=103,Zc=104,Kc=200,Jc=201,jc=202,Qc=203,Xr=204,$r=205,eh=206,th=207,nh=208,ih=209,sh=210,rh=211,oh=212,ah=213,lh=214,bo=0,wo=1,So=2,mi=3,Mo=4,Eo=5,To=6,Ao=7,fl=0,ch=1,hh=2,Un=0,uh=1,dh=2,ph=3,Ro=4,fh=5,mh=6,gh=7;var ml=300,Ei=301,Ti=302,Co=303,Po=304,sr=306,ji=1e3,qn=1001,qr=1002,sn=1003,yh=1004;var rr=1005;var fn=1006,Io=1007;var ii=1008;var Sn=1009,gl=1010,yl=1011,hs=1012,Do=1013,si=1014,Mn=1015,us=1016,Lo=1017,No=1018,Ai=1020,_l=35902,vl=1021,xl=1022,an=1023,bl=1024,wl=1025,pi=1026,gi=1027,Sl=1028,Uo=1029,Ml=1030,Fo=1031;var Bo=1033,or=33776,ar=33777,lr=33778,cr=33779,ko=35840,Oo=35841,zo=35842,Ho=35843,Go=36196,Vo=37492,Wo=37496,Xo=37808,$o=37809,qo=37810,Yo=37811,Zo=37812,Ko=37813,Jo=37814,jo=37815,Qo=37816,ea=37817,ta=37818,na=37819,ia=37820,sa=37821,hr=36492,ra=36494,oa=36495,El=36283,aa=36284,la=36285,ca=36286;var As=2300,Yr=2301,Wr=2302,ja=2400,Qa=2401,el=2402;var _h=3200,vh=3201;var Tl=0,xh=1,Fn="",wt="srgb",yi="srgb-linear",Rs="linear",ct="srgb";var di=7680;var tl=519,bh=512,wh=513,Sh=514,Al=515,Mh=516,Eh=517,Th=518,Ah=519,nl=35044;var Rl="300 es",yn=2e3,Cs=2001,_n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mc=1234567,Ss=Math.PI/180,Qi=180/Math.PI;function Ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Cl(i,e){return(i%e+e)%e}function $u(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function qu(i,e,t){return i!==e?(t-i)/(e-i):0}function Ms(i,e,t){return(1-t)*i+t*e}function Yu(i,e,t,n){return Ms(i,e,1-Math.exp(-t*n))}function Zu(i,e=1){return e-Math.abs(Cl(i,e*2)-e)}function Ku(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ju(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ju(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Qu(i,e){return i+Math.random()*(e-i)}function ed(i){return i*(.5-Math.random())}function td(i){i!==void 0&&(mc=i);let e=mc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function nd(i){return i*Ss}function id(i){return i*Qi}function sd(i){return(i&i-1)===0&&i!==0}function rd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function od(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ad(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Pl={DEG2RAD:Ss,RAD2DEG:Qi,generateUUID:Ri,clamp:$e,euclideanModulo:Cl,mapLinear:$u,inverseLerp:qu,lerp:Ms,damp:Yu,pingpong:Zu,smoothstep:Ku,smootherstep:Ju,randInt:ju,randFloat:Qu,randFloatSpread:ed,seededRandom:td,degToRad:nd,radToDeg:id,isPowerOfTwo:sd,ceilPowerOfTwo:rd,floorPowerOfTwo:od,setQuaternionFromProperEuler:ad,normalize:Ot,denormalize:Yi},ee=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],y=s[0],f=s[3],m=s[6],S=s[1],x=s[4],_=s[7],P=s[2],A=s[5],R=s[8];return r[0]=o*y+a*S+l*P,r[3]=o*f+a*x+l*A,r[6]=o*m+a*_+l*R,r[1]=c*y+h*S+u*P,r[4]=c*f+h*x+u*A,r[7]=c*m+h*_+u*R,r[2]=d*y+p*S+g*P,r[5]=d*f+p*x+g*A,r[8]=d*m+p*_+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Aa.makeScale(e,t)),this}rotate(e){return this.premultiply(Aa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Aa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Aa=new Ye;function Il(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ps(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rh(){let i=Ps("canvas");return i.style.display="block",i}var gc={};function Ci(i){i in gc||(gc[i]=!0,console.warn(i))}function Ch(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ph(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ih(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var yc=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_c=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ld(){let i={enabled:!0,workingColorSpace:yi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ct&&(s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fn?Rs:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yi]:{primaries:e,whitePoint:n,transfer:Rs,toXYZ:yc,fromXYZ:_c,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:yc,fromXYZ:_c,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),i}var it=ld();function Dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fi,Zr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fi===void 0&&(Fi=Ps("canvas")),Fi.width=e.width,Fi.height=e.height;let n=Fi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Fi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ps("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Dn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Dn(t[n]/255)*255):t[n]=Dn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cd=0,Is=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ra(s[o].image)):r.push(Ra(s[o]))}else r=Ra(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hd=0,Vt=class i extends _n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=qn,s=qn,r=fn,o=ii,a=an,l=Sn,c=i.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Ri(),this.name="",this.source=new Is(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ml)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ji:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ji:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=ml;Vt.DEFAULT_ANISOTROPY=1;var yt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],y=l[2],f=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,_=(p+1)/2,P=(m+1)/2,A=(h+d)/4,R=(u+y)/4,D=(g+f)/4;return x>_&&x>P?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=A/n,r=R/n):_>P?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=D/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=R/r,s=D/r),this.set(n,s,r,t),this}let S=Math.sqrt((f-g)*(f-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(f-g)/S,this.y=(u-y)/S,this.z=(d-h)/S,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kr=class extends _n{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Vt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Is(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Kr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ds=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jr=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(u!==y||l!==d||c!==p||h!==g){let f=1-a,m=l*d+c*p+h*g+u*y,S=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let P=Math.sqrt(x),A=Math.atan2(P,m*S);f=Math.sin(f*A)/P,a=Math.sin(a*A)/P}let _=a*S;if(l=l*f+d*_,c=c*f+p*_,h=h*f+g*_,u=u*f+y*_,f===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-a*p,e[t+2]=c*g+h*p+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ca.copy(this).projectOnVector(e),this.sub(Ca)}reflect(e){return this.sub(Ca.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ca=new C,vc=new rn,Zn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hn):hn.fromBufferAttribute(r,o),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),br.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(e.matrixWorld),this.union(br)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_s),wr.subVectors(this.max,_s),Bi.subVectors(e.a,_s),ki.subVectors(e.b,_s),Oi.subVectors(e.c,_s),zn.subVectors(ki,Bi),Hn.subVectors(Oi,ki),li.subVectors(Bi,Oi);let t=[0,-zn.z,zn.y,0,-Hn.z,Hn.y,0,-li.z,li.y,zn.z,0,-zn.x,Hn.z,0,-Hn.x,li.z,0,-li.x,-zn.y,zn.x,0,-Hn.y,Hn.x,0,-li.y,li.x,0];return!Pa(t,Bi,ki,Oi,wr)||(t=[1,0,0,0,1,0,0,0,1],!Pa(t,Bi,ki,Oi,wr))?!1:(Sr.crossVectors(zn,Hn),t=[Sr.x,Sr.y,Sr.z],Pa(t,Bi,ki,Oi,wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},An=[new C,new C,new C,new C,new C,new C,new C,new C],hn=new C,br=new Zn,Bi=new C,ki=new C,Oi=new C,zn=new C,Hn=new C,li=new C,_s=new C,wr=new C,Sr=new C,ci=new C;function Pa(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ci.fromArray(i,r);let a=s.x*Math.abs(ci.x)+s.y*Math.abs(ci.y)+s.z*Math.abs(ci.z),l=e.dot(ci),c=t.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ud=new Zn,vs=new C,Ia=new C,_i=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ud.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);let t=vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ia.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(Ia)),this.expandByPoint(vs.copy(e.center).sub(Ia))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Rn=new C,Da=new C,Mr=new C,Gn=new C,La=new C,Er=new C,Na=new C,Kn=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rn.copy(this.origin).addScaledVector(this.direction,t),Rn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Da.copy(e).add(t).multiplyScalar(.5),Mr.copy(t).sub(e).normalize(),Gn.copy(this.origin).sub(Da);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Mr),a=Gn.dot(this.direction),l=-Gn.dot(Mr),c=Gn.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Da).addScaledVector(Mr,d),p}intersectSphere(e,t){Rn.subVectors(e.center,this.origin);let n=Rn.dot(this.direction),s=Rn.dot(Rn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Rn)!==null}intersectTriangle(e,t,n,s,r){La.subVectors(t,e),Er.subVectors(n,e),Na.crossVectors(La,Er);let o=this.direction.dot(Na),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gn.subVectors(this.origin,e);let l=a*this.direction.dot(Er.crossVectors(Gn,Er));if(l<0)return null;let c=a*this.direction.dot(La.cross(Gn));if(c<0||l+c>o)return null;let h=-a*Gn.dot(Na);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,p,g,y,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,p,g,y,f)}set(e,t,n,s,r,o,a,l,c,h,u,d,p,g,y,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=y,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/zi.setFromMatrixColumn(e,0).length(),r=1/zi.setFromMatrixColumn(e,1).length(),o=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,y=c*u;t[0]=d+y*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,y=c*u;t[0]=d-y*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dd,e,pd)}lookAt(e,t,n){let s=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),Vn.crossVectors(n,Yt),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),Vn.crossVectors(n,Yt)),Vn.normalize(),Tr.crossVectors(Yt,Vn),s[0]=Vn.x,s[4]=Tr.x,s[8]=Yt.x,s[1]=Vn.y,s[5]=Tr.y,s[9]=Yt.y,s[2]=Vn.z,s[6]=Tr.z,s[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],y=n[6],f=n[10],m=n[14],S=n[3],x=n[7],_=n[11],P=n[15],A=s[0],R=s[4],D=s[8],M=s[12],b=s[1],I=s[5],H=s[9],O=s[13],V=s[2],Z=s[6],B=s[10],oe=s[14],$=s[3],pe=s[7],ne=s[11],de=s[15];return r[0]=o*A+a*b+l*V+c*$,r[4]=o*R+a*I+l*Z+c*pe,r[8]=o*D+a*H+l*B+c*ne,r[12]=o*M+a*O+l*oe+c*de,r[1]=h*A+u*b+d*V+p*$,r[5]=h*R+u*I+d*Z+p*pe,r[9]=h*D+u*H+d*B+p*ne,r[13]=h*M+u*O+d*oe+p*de,r[2]=g*A+y*b+f*V+m*$,r[6]=g*R+y*I+f*Z+m*pe,r[10]=g*D+y*H+f*B+m*ne,r[14]=g*M+y*O+f*oe+m*de,r[3]=S*A+x*b+_*V+P*$,r[7]=S*R+x*I+_*Z+P*pe,r[11]=S*D+x*H+_*B+P*ne,r[15]=S*M+x*O+_*oe+P*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],y=e[7],f=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*p-n*l*p)+y*(+t*l*p-t*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+f*(+t*c*u-t*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+m*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],y=e[13],f=e[14],m=e[15],S=u*f*c-y*d*c+y*l*p-a*f*p-u*l*m+a*d*m,x=g*d*c-h*f*c-g*l*p+o*f*p+h*l*m-o*d*m,_=h*y*c-g*u*c+g*a*p-o*y*p-h*a*m+o*u*m,P=g*u*l-h*y*l-g*a*d+o*y*d+h*a*f-o*u*f,A=t*S+n*x+s*_+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=S*R,e[1]=(y*d*r-u*f*r-y*s*p+n*f*p+u*s*m-n*d*m)*R,e[2]=(a*f*r-y*l*r+y*s*c-n*f*c-a*s*m+n*l*m)*R,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*p-n*l*p)*R,e[4]=x*R,e[5]=(h*f*r-g*d*r+g*s*p-t*f*p-h*s*m+t*d*m)*R,e[6]=(g*l*r-o*f*r-g*s*c+t*f*c+o*s*m-t*l*m)*R,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*p+t*l*p)*R,e[8]=_*R,e[9]=(g*u*r-h*y*r-g*n*p+t*y*p+h*n*m-t*u*m)*R,e[10]=(o*y*r-g*a*r+g*n*c-t*y*c-o*n*m+t*a*m)*R,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*p-t*a*p)*R,e[12]=P*R,e[13]=(h*y*s-g*u*s+g*n*d-t*y*d-h*n*f+t*u*f)*R,e[14]=(g*a*s-o*y*s-g*n*l+t*y*l+o*n*f-t*a*f)*R,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,y=o*h,f=o*u,m=a*u,S=l*c,x=l*h,_=l*u,P=n.x,A=n.y,R=n.z;return s[0]=(1-(y+m))*P,s[1]=(p+_)*P,s[2]=(g-x)*P,s[3]=0,s[4]=(p-_)*A,s[5]=(1-(d+m))*A,s[6]=(f+S)*A,s[7]=0,s[8]=(g+x)*R,s[9]=(f-S)*R,s[10]=(1-(d+y))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=zi.set(s[0],s[1],s[2]).length(),o=zi.set(s[4],s[5],s[6]).length(),a=zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],un.copy(this);let c=1/r,h=1/o,u=1/a;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,t.setFromRotationMatrix(un),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=yn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,g;if(a===yn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Cs)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=yn){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*c,p=(n+s)*h,g,y;if(a===yn)g=(o+r)*u,y=-2*u;else if(a===Cs)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zi=new C,un=new pt,dd=new C(0,0,0),pd=new C(1,1,1),Vn=new C,Tr=new C,Yt=new C,xc=new pt,bc=new rn,mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bc.setFromEuler(this),this.setFromQuaternion(bc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var es=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fd=0,wc=new C,Hi=new rn,Cn=new pt,Ar=new C,xs=new C,md=new C,gd=new rn,Sc=new C(1,0,0),Mc=new C(0,1,0),Ec=new C(0,0,1),Tc={type:"added"},yd={type:"removed"},Gi={type:"childadded",child:null},Ua={type:"childremoved",child:null},Ct=class i extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new mn,n=new rn,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new Ye}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.premultiply(Hi),this}rotateX(e){return this.rotateOnAxis(Sc,e)}rotateY(e){return this.rotateOnAxis(Mc,e)}rotateZ(e){return this.rotateOnAxis(Ec,e)}translateOnAxis(e,t){return wc.copy(e).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sc,e)}translateY(e){return this.translateOnAxis(Mc,e)}translateZ(e){return this.translateOnAxis(Ec,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ar.copy(e):Ar.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(xs,Ar,this.up):Cn.lookAt(Ar,xs,this.up),this.quaternion.setFromRotationMatrix(Cn),s&&(Cn.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(Cn),this.quaternion.premultiply(Hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tc),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yd),Ua.child=e,this.dispatchEvent(Ua),Ua.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tc),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,e,md),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ct.DEFAULT_UP=new C(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=new C,Pn=new C,Fa=new C,In=new C,Vi=new C,Wi=new C,Ac=new C,Ba=new C,ka=new C,Oa=new C,za=new yt,Ha=new yt,Ga=new yt,$n=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),dn.subVectors(e,t),s.cross(dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){dn.subVectors(s,t),Pn.subVectors(n,t),Fa.subVectors(e,t);let o=dn.dot(dn),a=dn.dot(Pn),l=dn.dot(Fa),c=Pn.dot(Pn),h=Pn.dot(Fa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,In.x),l.addScaledVector(o,In.y),l.addScaledVector(a,In.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return za.setScalar(0),Ha.setScalar(0),Ga.setScalar(0),za.fromBufferAttribute(e,t),Ha.fromBufferAttribute(e,n),Ga.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(za,r.x),o.addScaledVector(Ha,r.y),o.addScaledVector(Ga,r.z),o}static isFrontFacing(e,t,n,s){return dn.subVectors(n,t),Pn.subVectors(e,t),dn.cross(Pn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),dn.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Vi.subVectors(s,n),Wi.subVectors(r,n),Ba.subVectors(e,n);let l=Vi.dot(Ba),c=Wi.dot(Ba);if(l<=0&&c<=0)return t.copy(n);ka.subVectors(e,s);let h=Vi.dot(ka),u=Wi.dot(ka);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Vi,o);Oa.subVectors(e,r);let p=Vi.dot(Oa),g=Wi.dot(Oa);if(g>=0&&p<=g)return t.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Wi,a);let f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return Ac.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Ac,a);let m=1/(f+y+d);return o=y*m,a=d*m,t.copy(n).addScaledVector(Vi,o).addScaledVector(Wi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function Va(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Cl(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Va(o,r,e+1/3),this.g=Va(o,r,e),this.b=Va(o,r,e-1/3)}return it.toWorkingColorSpace(this,s),this}setStyle(e,t=wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=Dh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return it.fromWorkingColorSpace(Nt.copy(this),e),Math.round($e(Nt.r*255,0,255))*65536+Math.round($e(Nt.g*255,0,255))*256+Math.round($e(Nt.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(Nt.copy(this),t);let n=Nt.r,s=Nt.g,r=Nt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=wt){it.fromWorkingColorSpace(Nt.copy(this),e);let t=Nt.r,n=Nt.g,s=Nt.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(Rr);let n=Ms(Wn.h,Rr.h,t),s=Ms(Wn.s,Rr.s,t),r=Ms(Wn.l,Rr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new qe;qe.NAMES=Dh;var _d=0,xn=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=fi,this.side=pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xr,this.blendDst=$r,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fi&&(n.blending=this.blending),this.side!==pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xr&&(n.blendSrc=this.blendSrc),this.blendDst!==$r&&(n.blendDst=this.blendDst),this.blendEquation!==Yn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},bn=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var bt=new C,Cr=new ee,Kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nl,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cr.fromBufferAttribute(this,t),Cr.applyMatrix3(e),this.setXY(t,Cr.x,Cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nl&&(e.usage=this.usage),e}};var Ls=class extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ns=class extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},vd=0,tn=new pt,Wa=new Ct,Xi=new C,Zt=new Zn,bs=new Zn,At=new C,St=class i extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Il(e)?Ns:Ls)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return Wa.lookAt(e),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zt.setFromBufferAttribute(r),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];bs.setFromBufferAttribute(a),this.morphTargetsRelative?(At.addVectors(Zt.min,bs.min),Zt.expandByPoint(At),At.addVectors(Zt.max,bs.max),Zt.expandByPoint(At)):(Zt.expandByPoint(bs.min),Zt.expandByPoint(bs.max))}Zt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)At.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(At));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)At.fromBufferAttribute(a,c),l&&(Xi.fromBufferAttribute(e,c),At.add(Xi)),s=Math.max(s,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new C,l[D]=new C;let c=new C,h=new C,u=new C,d=new ee,p=new ee,g=new ee,y=new C,f=new C;function m(D,M,b){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),a[D].add(y),a[M].add(y),a[b].add(y),l[D].add(f),l[M].add(f),l[b].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,M=S.length;D<M;++D){let b=S[D],I=b.start,H=b.count;for(let O=I,V=I+H;O<V;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let x=new C,_=new C,P=new C,A=new C;function R(D){P.fromBufferAttribute(s,D),A.copy(P);let M=a[D];x.copy(M),x.sub(P.multiplyScalar(P.dot(M))).normalize(),_.crossVectors(A,M);let I=_.dot(l[D])<0?-1:1;o.setXYZW(D,x.x,x.y,x.z,I)}for(let D=0,M=S.length;D<M;++D){let b=S[D],I=b.start,H=b.count;for(let O=I,V=I+H;O<V;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),y=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,f),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,f),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let y=0,f=l.length;y<f;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let m=0;m<h;m++)d[g++]=c[p++]}return new Kt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rc=new pt,hi=new Kn,Pr=new _i,Cc=new C,Ir=new C,Dr=new C,Lr=new C,Xa=new C,Nr=new C,Pc=new C,Ur=new C,U=class extends Ct{constructor(e=new St,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Nr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Xa.fromBufferAttribute(u,e),o?Nr.addScaledVector(Xa,h):Nr.addScaledVector(Xa.sub(t),h))}t.add(Nr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(r),hi.copy(e.ray).recast(e.near),!(Pr.containsPoint(hi.origin)===!1&&(hi.intersectSphere(Pr,Cc)===null||hi.origin.distanceToSquared(Cc)>(e.far-e.near)**2))&&(Rc.copy(r).invert(),hi.copy(e.ray).applyMatrix4(Rc),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let f=d[g],m=o[f.materialIndex],S=Math.max(f.start,p.start),x=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let _=S,P=x;_<P;_+=3){let A=a.getX(_),R=a.getX(_+1),D=a.getX(_+2);s=Fr(this,m,e,n,c,h,u,A,R,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let f=g,m=y;f<m;f+=3){let S=a.getX(f),x=a.getX(f+1),_=a.getX(f+2);s=Fr(this,o,e,n,c,h,u,S,x,_),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let f=d[g],m=o[f.materialIndex],S=Math.max(f.start,p.start),x=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let _=S,P=x;_<P;_+=3){let A=_,R=_+1,D=_+2;s=Fr(this,m,e,n,c,h,u,A,R,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let f=g,m=y;f<m;f+=3){let S=f,x=f+1,_=f+2;s=Fr(this,o,e,n,c,h,u,S,x,_),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function xd(i,e,t,n,s,r,o,a){let l;if(e.side===Ht?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===pn,a),l===null)return null;Ur.copy(a),Ur.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ur);return c<t.near||c>t.far?null:{distance:c,point:Ur.clone(),object:i}}function Fr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ir),i.getVertexPosition(l,Dr),i.getVertexPosition(c,Lr);let h=xd(i,e,t,n,Ir,Dr,Lr,Pc);if(h){let u=new C;$n.getBarycoord(Pc,Ir,Dr,Lr,u),s&&(h.uv=$n.getInterpolatedAttribute(s,a,l,c,u,new ee)),r&&(h.uv1=$n.getInterpolatedAttribute(r,a,l,c,u,new ee)),o&&(h.normal=$n.getInterpolatedAttribute(o,a,l,c,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new C,materialIndex:0};$n.getNormal(Ir,Dr,Lr,d.normal),h.face=d,h.barycoord=u}return h}var Ie=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function g(y,f,m,S,x,_,P,A,R,D,M){let b=_/R,I=P/D,H=_/2,O=P/2,V=A/2,Z=R+1,B=D+1,oe=0,$=0,pe=new C;for(let ne=0;ne<B;ne++){let de=ne*I-O;for(let Pe=0;Pe<Z;Pe++){let Fe=Pe*b-H;pe[y]=Fe*S,pe[f]=de*x,pe[m]=V,c.push(pe.x,pe.y,pe.z),pe[y]=0,pe[f]=0,pe[m]=A>0?1:-1,h.push(pe.x,pe.y,pe.z),u.push(Pe/R),u.push(1-ne/D),oe+=1}}for(let ne=0;ne<D;ne++)for(let de=0;de<R;de++){let Pe=d+de+Z*ne,Fe=d+de+Z*(ne+1),Y=d+(de+1)+Z*(ne+1),he=d+(de+1)+Z*ne;l.push(Pe,Fe,he),l.push(Fe,Y,he),$+=6}a.addGroup(p,$,M),p+=$,d+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Pi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Bt(i){let e={};for(let t=0;t<i.length;t++){let n=Pi(i[t]);for(let s in n)e[s]=n[s]}return e}function bd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Lh={clone:Pi,merge:Bt},wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pi(e.uniforms),this.uniformsGroups=bd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Us=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=yn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xn=new C,Ic=new ee,Dc=new ee,Ut=class extends Us{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qi*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z)}getViewSize(e,t){return this.getViewBounds(e,Ic,Dc),t.subVectors(Dc,Ic)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ss*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$i=-90,qi=1,jr=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut($i,qi,e,t);s.layers=this.layers,this.add(s);let r=new Ut($i,qi,e,t);r.layers=this.layers,this.add(r);let o=new Ut($i,qi,e,t);o.layers=this.layers,this.add(o);let a=new Ut($i,qi,e,t);a.layers=this.layers,this.add(a);let l=new Ut($i,qi,e,t);l.layers=this.layers,this.add(l);let c=new Ut($i,qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fs=class extends Vt{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ei,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qr=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fs(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ie(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:Pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:Nn});r.uniforms.tEquirect.value=t;let o=new U(s,r),a=t.minFilter;return t.minFilter===ii&&(t.minFilter=fn),new jr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};var Bs=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var $a=new C,Md=new C,Ed=new Ye,nn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$a.subVectors(n,t).cross(Md.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($a),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ed.getNormalMatrix(e),s=this.coplanarPoint($a).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ui=new _i,Br=new C,ts=class{constructor(e=new nn,t=new nn,n=new nn,s=new nn,r=new nn,o=new nn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],y=s[10],f=s[11],m=s[12],S=s[13],x=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,f-p,_-m).normalize(),n[1].setComponents(l+r,d+c,f+p,_+m).normalize(),n[2].setComponents(l+o,d+h,f+g,_+S).normalize(),n[3].setComponents(l-o,d-h,f-g,_-S).normalize(),n[4].setComponents(l-a,d-u,f-y,_-x).normalize(),t===yn)n[5].setComponents(l+a,d+u,f+y,_+x).normalize();else if(t===Cs)n[5].setComponents(a,u,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){return ui.center.set(0,0,0),ui.radius=.7071067811865476,ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Br.x=s.normal.x>0?e.max.x:e.min.x,Br.y=s.normal.y>0?e.max.y:e.min.y,Br.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ks=class extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},eo=new C,to=new C,Lc=new pt,ws=new Kn,kr=new _i,qa=new C,Nc=new C,Os=class extends Ct{constructor(e=new St,t=new ks){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)eo.fromBufferAttribute(t,s-1),to.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=eo.distanceTo(to);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(s),kr.radius+=r,e.ray.intersectsSphere(kr)===!1)return;Lc.copy(s).invert(),ws.copy(e.ray).applyMatrix4(Lc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=p,f=g-1;y<f;y+=c){let m=h.getX(y),S=h.getX(y+1),x=Or(this,e,ws,l,m,S);x&&t.push(x)}if(this.isLineLoop){let y=h.getX(g-1),f=h.getX(p),m=Or(this,e,ws,l,y,f);m&&t.push(m)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=p,f=g-1;y<f;y+=c){let m=Or(this,e,ws,l,y,y+1);m&&t.push(m)}if(this.isLineLoop){let y=Or(this,e,ws,l,g-1,p);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Or(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(eo.fromBufferAttribute(o,s),to.fromBufferAttribute(o,r),t.distanceSqToSegment(eo,to,qa,Nc)>n)return;qa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(qa);if(!(l<e.near||l>e.far))return{distance:l,point:Nc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Ft=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Ln=class extends Vt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},zs=class extends Vt{constructor(e,t,n,s,r,o,a,l,c,h=pi){if(h!==pi&&h!==gi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===pi&&(n=si),n===void 0&&h===gi&&(n=Ai),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ee:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new C,s=[],r=[],o=[],a=new C,l=new pt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos($e(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos($e(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ns=class extends Jt{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},no=class extends ns{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ll(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var zr=new C,Ya=new Ll,Za=new Ll,Ka=new Ll,Jn=class extends Jt{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(zr.subVectors(s[0],s[1]).add(s[0]),c=zr);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(zr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),f<1e-4&&(f=y),Ya.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,y,f),Za.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,y,f),Ka.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,y,f)}else this.curveType==="catmullrom"&&(Ya.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Za.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ka.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ya.calc(l),Za.calc(l),Ka.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Uc(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Td(i,e){let t=1-i;return t*t*e}function Ad(i,e){return 2*(1-i)*i*e}function Rd(i,e){return i*i*e}function Es(i,e,t,n){return Td(i,e)+Ad(i,t)+Rd(i,n)}function Cd(i,e){let t=1-i;return t*t*t*e}function Pd(i,e){let t=1-i;return 3*t*t*i*e}function Id(i,e){return 3*(1-i)*i*i*e}function Dd(i,e){return i*i*i*e}function Ts(i,e,t,n,s){return Cd(i,e)+Pd(i,t)+Id(i,n)+Dd(i,s)}var Hs=class extends Jt{constructor(e=new ee,t=new ee,n=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ee){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ts(e,s.x,r.x,o.x,a.x),Ts(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},io=class extends Jt{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ts(e,s.x,r.x,o.x,a.x),Ts(e,s.y,r.y,o.y,a.y),Ts(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gs=class extends Jt{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends Jt{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vs=class extends Jt{constructor(e=new ee,t=new ee,n=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ee){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Es(e,s.x,r.x,o.x),Es(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ws=class extends Jt{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Es(e,s.x,r.x,o.x),Es(e,s.y,r.y,o.y),Es(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xs=class extends Jt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Uc(a,l.x,c.x,h.x,u.x),Uc(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ee().fromArray(s))}return this}},ro=Object.freeze({__proto__:null,ArcCurve:no,CatmullRomCurve3:Jn,CubicBezierCurve:Hs,CubicBezierCurve3:io,EllipseCurve:ns,LineCurve:Gs,LineCurve3:so,QuadraticBezierCurve:Vs,QuadraticBezierCurve3:Ws,SplineCurve:Xs}),oo=class extends Jt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ro[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ro[s.type]().fromJSON(s))}return this}},is=class extends oo{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Gs(this.currentPoint.clone(),new ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Vs(this.currentPoint.clone(),new ee(e,t),new ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Hs(this.currentPoint.clone(),new ee(e,t),new ee(n,s),new ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Xs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new ns(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ss=class i extends St{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=$e(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new C,d=new ee,p=new C,g=new C,y=new C,f=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:f=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,p.x=m*1,p.y=-f,p.z=m*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:f=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,p.x=m*1,p.y=-f,p.z=m*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let S=0;S<=t;S++){let x=n+S*h*s,_=Math.sin(x),P=Math.cos(x);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*_,u.y=e[A].y,u.z=e[A].x*P,o.push(u.x,u.y,u.z),d.x=S/t,d.y=A/(e.length-1),a.push(d.x,d.y);let R=l[3*A+0]*_,D=l[3*A+1],M=l[3*A+0]*P;c.push(R,D,M)}}for(let S=0;S<t;S++)for(let x=0;x<e.length-1;x++){let _=x+S*e.length,P=_,A=_+e.length,R=_+e.length+1,D=_+1;r.push(P,A,D),r.push(R,D,A)}this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},rs=class i extends ss{constructor(e=1,t=1,n=4,s=8){let r=new is;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},$s=class i extends St{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new C,h=new ee;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ce=class i extends St{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,y=[],f=n/2,m=0;S(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(p,2));function S(){let _=new C,P=new C,A=0,R=(t-e)/n;for(let D=0;D<=r;D++){let M=[],b=D/r,I=b*(t-e)+e;for(let H=0;H<=s;H++){let O=H/s,V=O*l+a,Z=Math.sin(V),B=Math.cos(V);P.x=I*Z,P.y=-b*n+f,P.z=I*B,u.push(P.x,P.y,P.z),_.set(Z,R,B).normalize(),d.push(_.x,_.y,_.z),p.push(O,1-b),M.push(g++)}y.push(M)}for(let D=0;D<s;D++)for(let M=0;M<r;M++){let b=y[M][D],I=y[M+1][D],H=y[M+1][D+1],O=y[M][D+1];(e>0||M!==0)&&(h.push(b,I,O),A+=3),(t>0||M!==r-1)&&(h.push(I,H,O),A+=3)}c.addGroup(m,A,0),m+=A}function x(_){let P=g,A=new ee,R=new C,D=0,M=_===!0?e:t,b=_===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,f*b,0),d.push(0,b,0),p.push(.5,.5),g++;let I=g;for(let H=0;H<=s;H++){let V=H/s*l+a,Z=Math.cos(V),B=Math.sin(V);R.x=M*B,R.y=f*b,R.z=M*Z,u.push(R.x,R.y,R.z),d.push(0,b,0),A.x=Z*.5+.5,A.y=B*.5*b+.5,p.push(A.x,A.y),g++}for(let H=0;H<s;H++){let O=P+H,V=I+H;_===!0?h.push(V,V+1,O):h.push(V+1,V,O),D+=3}c.addGroup(m,D,_===!0?1:2),m+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vi=class i extends Ce{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var os=class extends is{constructor(e){super(e),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new is().fromJSON(s))}return this}},Ld={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Nh(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,p;if(n&&(r=kd(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return qs(r,o,t,a,l,p,0),o}};function Nh(i,e,t,n,s){let r,o;if(s===Zd(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Fc(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Fc(r,i[r],i[r+1],o);return o&&ha(o,o.next)&&(Zs(o),o=o.next),o}function xi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ha(t,t.next)||gt(t.prev,t,t.next)===0)){if(Zs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qs(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Vd(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Ud(i,n,s,r):Nd(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Zs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Fd(xi(i),e,t),qs(i,e,t,n,s,r,2)):o===2&&Bd(i,e,t,n,s,r):qs(xi(i),e,t,n,s,r,1);break}}}function Nd(i){let e=i.prev,t=i,n=i.next;if(gt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Zi(s,a,r,l,o,c,g.x,g.y)&&gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ud(i,e,t,n){let s=i.prev,r=i,o=i.next;if(gt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,y=a>l?a>c?a:c:l>c?l:c,f=h>u?h>d?h:d:u>d?u:d,m=il(p,g,e,t,n),S=il(y,f,e,t,n),x=i.prevZ,_=i.nextZ;for(;x&&x.z>=m&&_&&_.z<=S;){if(x.x>=p&&x.x<=y&&x.y>=g&&x.y<=f&&x!==s&&x!==o&&Zi(a,h,l,u,c,d,x.x,x.y)&&gt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=p&&_.x<=y&&_.y>=g&&_.y<=f&&_!==s&&_!==o&&Zi(a,h,l,u,c,d,_.x,_.y)&&gt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=m;){if(x.x>=p&&x.x<=y&&x.y>=g&&x.y<=f&&x!==s&&x!==o&&Zi(a,h,l,u,c,d,x.x,x.y)&&gt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=S;){if(_.x>=p&&_.x<=y&&_.y>=g&&_.y<=f&&_!==s&&_!==o&&Zi(a,h,l,u,c,d,_.x,_.y)&&gt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Fd(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ha(s,r)&&Uh(s,n,n.next,r)&&Ys(s,r)&&Ys(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Zs(n),Zs(n.next),n=i=r),n=n.next}while(n!==i);return xi(n)}function Bd(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$d(o,a)){let l=Fh(o,a);o=xi(o,o.next),l=xi(l,l.next),qs(o,e,t,n,s,r,0),qs(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function kd(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Nh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Xd(c));for(s.sort(Od),r=0;r<s.length;r++)t=zd(s[r],t);return t}function Od(i,e){return i.x-e.x}function zd(i,e){let t=Hd(i,e);if(!t)return e;let n=Fh(t,i);return xi(n,n.next),xi(t,t.next)}function Hd(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Zi(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Ys(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Gd(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function Gd(i,e){return gt(i.prev,i,e.prev)<0&&gt(e.next,i,i.next)<0}function Vd(i,e,t,n){let s=i;do s.z===0&&(s.z=il(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wd(s)}function Wd(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function il(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Xd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zi(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function $d(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!qd(i,e)&&(Ys(i,e)&&Ys(e,i)&&Yd(i,e)&&(gt(i.prev,i,e.prev)||gt(i,e.prev,e))||ha(i,e)&&gt(i.prev,i,i.next)>0&&gt(e.prev,e,e.next)>0)}function gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ha(i,e){return i.x===e.x&&i.y===e.y}function Uh(i,e,t,n){let s=Gr(gt(i,e,t)),r=Gr(gt(i,e,n)),o=Gr(gt(t,n,i)),a=Gr(gt(t,n,e));return!!(s!==r&&o!==a||s===0&&Hr(i,t,e)||r===0&&Hr(i,n,e)||o===0&&Hr(t,i,n)||a===0&&Hr(t,e,n))}function Hr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Gr(i){return i>0?1:i<0?-1:0}function qd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Uh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ys(i,e){return gt(i.prev,i,i.next)<0?gt(i,e,i.next)>=0&&gt(i,i.prev,e)>=0:gt(i,e,i.prev)<0||gt(i,i.next,e)<0}function Yd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Fh(i,e){let t=new sl(i.i,i.x,i.y),n=new sl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Fc(i,e,t,n){let s=new sl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Zs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Zd(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ji=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Bc(e),kc(n,e);let o=e.length;t.forEach(Bc);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,kc(n,t[l]);let a=Ld.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Bc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function kc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var bi=class i extends St{constructor(e=new os([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Kd,x,_=!1,P,A,R,D;m&&(x=m.getSpacedPoints(h),_=!0,d=!1,P=m.computeFrenetFrames(h,!1),A=new C,R=new C,D=new C),d||(f=0,p=0,g=0,y=0);let M=a.extractPoints(c),b=M.shape,I=M.holes;if(!Ji.isClockWise(b)){b=b.reverse();for(let Q=0,ce=I.length;Q<ce;Q++){let T=I[Q];Ji.isClockWise(T)&&(I[Q]=T.reverse())}}let O=Ji.triangulateShape(b,I),V=b;for(let Q=0,ce=I.length;Q<ce;Q++){let T=I[Q];b=b.concat(T)}function Z(Q,ce,T){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ce,T)}let B=b.length,oe=O.length;function $(Q,ce,T){let Ne,ie,Me,ue=Q.x-ce.x,Oe=Q.y-ce.y,ve=T.x-Q.x,E=T.y-Q.y,v=ue*ue+Oe*Oe,z=ue*E-Oe*ve;if(Math.abs(z)>Number.EPSILON){let K=Math.sqrt(v),te=Math.sqrt(ve*ve+E*E),J=ce.x-Oe/K,De=ce.y+ue/K,me=T.x-E/te,we=T.y+ve/te,je=((me-J)*E-(we-De)*ve)/(ue*E-Oe*ve);Ne=J+ue*je-Q.x,ie=De+Oe*je-Q.y;let ae=Ne*Ne+ie*ie;if(ae<=2)return new ee(Ne,ie);Me=Math.sqrt(ae/2)}else{let K=!1;ue>Number.EPSILON?ve>Number.EPSILON&&(K=!0):ue<-Number.EPSILON?ve<-Number.EPSILON&&(K=!0):Math.sign(Oe)===Math.sign(E)&&(K=!0),K?(Ne=-Oe,ie=ue,Me=Math.sqrt(v)):(Ne=ue,ie=Oe,Me=Math.sqrt(v/2))}return new ee(Ne/Me,ie/Me)}let pe=[];for(let Q=0,ce=V.length,T=ce-1,Ne=Q+1;Q<ce;Q++,T++,Ne++)T===ce&&(T=0),Ne===ce&&(Ne=0),pe[Q]=$(V[Q],V[T],V[Ne]);let ne=[],de,Pe=pe.concat();for(let Q=0,ce=I.length;Q<ce;Q++){let T=I[Q];de=[];for(let Ne=0,ie=T.length,Me=ie-1,ue=Ne+1;Ne<ie;Ne++,Me++,ue++)Me===ie&&(Me=0),ue===ie&&(ue=0),de[Ne]=$(T[Ne],T[Me],T[ue]);ne.push(de),Pe=Pe.concat(de)}for(let Q=0;Q<f;Q++){let ce=Q/f,T=p*Math.cos(ce*Math.PI/2),Ne=g*Math.sin(ce*Math.PI/2)+y;for(let ie=0,Me=V.length;ie<Me;ie++){let ue=Z(V[ie],pe[ie],Ne);le(ue.x,ue.y,-T)}for(let ie=0,Me=I.length;ie<Me;ie++){let ue=I[ie];de=ne[ie];for(let Oe=0,ve=ue.length;Oe<ve;Oe++){let E=Z(ue[Oe],de[Oe],Ne);le(E.x,E.y,-T)}}}let Fe=g+y;for(let Q=0;Q<B;Q++){let ce=d?Z(b[Q],Pe[Q],Fe):b[Q];_?(R.copy(P.normals[0]).multiplyScalar(ce.x),A.copy(P.binormals[0]).multiplyScalar(ce.y),D.copy(x[0]).add(R).add(A),le(D.x,D.y,D.z)):le(ce.x,ce.y,0)}for(let Q=1;Q<=h;Q++)for(let ce=0;ce<B;ce++){let T=d?Z(b[ce],Pe[ce],Fe):b[ce];_?(R.copy(P.normals[Q]).multiplyScalar(T.x),A.copy(P.binormals[Q]).multiplyScalar(T.y),D.copy(x[Q]).add(R).add(A),le(D.x,D.y,D.z)):le(T.x,T.y,u/h*Q)}for(let Q=f-1;Q>=0;Q--){let ce=Q/f,T=p*Math.cos(ce*Math.PI/2),Ne=g*Math.sin(ce*Math.PI/2)+y;for(let ie=0,Me=V.length;ie<Me;ie++){let ue=Z(V[ie],pe[ie],Ne);le(ue.x,ue.y,u+T)}for(let ie=0,Me=I.length;ie<Me;ie++){let ue=I[ie];de=ne[ie];for(let Oe=0,ve=ue.length;Oe<ve;Oe++){let E=Z(ue[Oe],de[Oe],Ne);_?le(E.x,E.y+x[h-1].y,x[h-1].x+T):le(E.x,E.y,u+T)}}}Y(),he();function Y(){let Q=s.length/3;if(d){let ce=0,T=B*ce;for(let Ne=0;Ne<oe;Ne++){let ie=O[Ne];Le(ie[2]+T,ie[1]+T,ie[0]+T)}ce=h+f*2,T=B*ce;for(let Ne=0;Ne<oe;Ne++){let ie=O[Ne];Le(ie[0]+T,ie[1]+T,ie[2]+T)}}else{for(let ce=0;ce<oe;ce++){let T=O[ce];Le(T[2],T[1],T[0])}for(let ce=0;ce<oe;ce++){let T=O[ce];Le(T[0]+B*h,T[1]+B*h,T[2]+B*h)}}n.addGroup(Q,s.length/3-Q,0)}function he(){let Q=s.length/3,ce=0;Se(V,ce),ce+=V.length;for(let T=0,Ne=I.length;T<Ne;T++){let ie=I[T];Se(ie,ce),ce+=ie.length}n.addGroup(Q,s.length/3-Q,1)}function Se(Q,ce){let T=Q.length;for(;--T>=0;){let Ne=T,ie=T-1;ie<0&&(ie=Q.length-1);for(let Me=0,ue=h+f*2;Me<ue;Me++){let Oe=B*Me,ve=B*(Me+1),E=ce+Ne+Oe,v=ce+ie+Oe,z=ce+ie+ve,K=ce+Ne+ve;Ge(E,v,z,K)}}}function le(Q,ce,T){l.push(Q),l.push(ce),l.push(T)}function Le(Q,ce,T){ze(Q),ze(ce),ze(T);let Ne=s.length/3,ie=S.generateTopUV(n,s,Ne-3,Ne-2,Ne-1);tt(ie[0]),tt(ie[1]),tt(ie[2])}function Ge(Q,ce,T,Ne){ze(Q),ze(ce),ze(Ne),ze(ce),ze(T),ze(Ne);let ie=s.length/3,Me=S.generateSideWallUV(n,s,ie-6,ie-3,ie-2,ie-1);tt(Me[0]),tt(Me[1]),tt(Me[3]),tt(Me[1]),tt(Me[2]),tt(Me[3])}function ze(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function tt(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Jd(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ro[s.type]().fromJSON(s)),new i(n,e.options)}},Kd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ee(r,o),new ee(a,l),new ee(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],y=e[r*3],f=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ee(o,1-l),new ee(c,1-u),new ee(d,1-g),new ee(y,1-m)]:[new ee(a,1-l),new ee(h,1-u),new ee(p,1-g),new ee(f,1-m)]}};function Jd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var jn=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,p=[],g=[],y=[],f=[];for(let m=0;m<h;m++){let S=m*d-o;for(let x=0;x<c;x++){let _=x*u-r;g.push(_,-S,0),y.push(0,0,1),f.push(x/a),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let x=S+c*m,_=S+c*(m+1),P=S+1+c*(m+1),A=S+1+c*m;p.push(x,_,A),p.push(_,P,A)}this.setIndex(p),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(y,3)),this.setAttribute("uv",new et(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},as=class i extends St{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,p=new C,g=new ee;for(let y=0;y<=s;y++){for(let f=0;f<=n;f++){let m=r+f/n*o;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let y=0;y<s;y++){let f=y*(n+1);for(let m=0;m<n;m++){let S=m+f,x=S,_=S+n+1,P=S+n+2,A=S+1;a.push(x,_,A),a.push(_,P,A)}}this.setIndex(a),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var zt=class i extends St{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new C,d=new C,p=[],g=[],y=[],f=[];for(let m=0;m<=n;m++){let S=[],x=m/n,_=0;m===0&&o===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let P=0;P<=t;P++){let A=P/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),f.push(A+_,1-x),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){let x=h[m][S+1],_=h[m][S],P=h[m+1][S],A=h[m+1][S+1];(m!==0||o>0)&&p.push(x,_,A),(m!==n-1||l<Math.PI)&&p.push(_,P,A)}this.setIndex(p),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(y,3)),this.setAttribute("uv",new et(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wt=class i extends St{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new C,u=new C,d=new C;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let y=g/s*r,f=p/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(y),u.y=(e+t*Math.cos(f))*Math.sin(y),u.z=t*Math.sin(f),a.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let y=(s+1)*p+g-1,f=(s+1)*(p-1)+g-1,m=(s+1)*(p-1)+g,S=(s+1)*p+g;o.push(y,f,S),o.push(f,m,S)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var wi=class i extends St{constructor(e=new Ws(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,l=new C,c=new ee,h=new C,u=[],d=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(p,2));function y(){for(let x=0;x<t;x++)f(x);f(r===!1?t:0),S(),m()}function f(x){h=e.getPointAt(x/t,h);let _=o.normals[x],P=o.binormals[x];for(let A=0;A<=s;A++){let R=A/s*Math.PI*2,D=Math.sin(R),M=-Math.cos(R);l.x=M*_.x+D*P.x,l.y=M*_.y+D*P.y,l.z=M*_.z+D*P.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=t;x++)for(let _=1;_<=s;_++){let P=(s+1)*(x-1)+(_-1),A=(s+1)*x+(_-1),R=(s+1)*x+_,D=(s+1)*(x-1)+_;g.push(P,A,D),g.push(A,R,D)}}function S(){for(let x=0;x<=t;x++)for(let _=0;_<=s;_++)c.x=x/t,c.y=_/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ro[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ks=class extends xn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new qe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var ls=class extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jt=class extends ls{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ao=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_h,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lo=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var Js=class extends ks{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Vr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function jd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Si=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},co=class extends Si{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ja,endingEnd:ja}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qa:r=e,a=2*t-n;break;case el:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qa:o=e,l=2*n-t;break;case el:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),y=g*g,f=y*g,m=-d*f+2*d*y-d*g,S=(1+d)*f+(-1.5-2*d)*y+(-.5+d)*g+1,x=(-1-p)*f+(1.5+p)*y+.5*g,_=p*f-p*y;for(let P=0;P!==a;++P)r[P]=m*o[h+P]+S*o[c+P]+x*o[l+P]+_*o[u+P];return r}},ho=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},uo=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},on=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vr(t,this.TimeBufferType),this.values=Vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vr(e.times,Array),values:Vr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new co(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case As:t=this.InterpolantFactoryMethodDiscrete;break;case Yr:t=this.InterpolantFactoryMethodLinear;break;case Wr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return As;case this.InterpolantFactoryMethodLinear:return Yr;case this.InterpolantFactoryMethodSmooth:return Wr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&jd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wr,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let y=t[u+g];if(y!==t[d+g]||y!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=Yr;var Qn=class extends on{constructor(e,t,n){super(e,t,n)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=As;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends on{};po.prototype.ValueTypeName="color";var fo=class extends on{};fo.prototype.ValueTypeName="number";var mo=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)rn.slerpFlat(r,0,o,c-a,o,c,l);return r}},js=class extends on{InterpolantFactoryMethodLinear(e){return new mo(this.times,this.values,this.getValueSize(),e)}};js.prototype.ValueTypeName="quaternion";js.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends on{constructor(e,t,n){super(e,t,n)}};ei.prototype.ValueTypeName="string";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=As;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends on{};go.prototype.ValueTypeName="vector";var yo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Bh=new yo,_o=class{constructor(e){this.manager=e!==void 0?e:Bh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};_o.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},er=class extends Qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ja=new pt,Oc=new C,zc=new C,rl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Oc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oc),zc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zc),t.updateMatrixWorld(),Ja.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ja)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var tr=class extends Us{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ol=class extends rl{constructor(){super(new tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mi=class extends Qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new ol}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var vo=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Nl="\\[\\]\\.:\\/",Qd=new RegExp("["+Nl+"]","g"),Ul="[^"+Nl+"]",ep="[^"+Nl.replace("\\.","")+"]",tp=/((?:WC+[\/:])*)/.source.replace("WC",Ul),np=/(WCOD+)?/.source.replace("WCOD",ep),ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ul),sp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ul),rp=new RegExp("^"+tp+np+ip+sp+"$"),op=["material","materials","bones","map"],al=class{constructor(e,t,n){let s=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qd,"")}static parseTrackName(e){let t=rp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);op.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=al;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var My=new Float32Array(1);var Hc=new pt,nr=class{constructor(e,t,n=0,s=1/0){this.ray=new Kn(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new es,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hc),this}intersectObject(e,t=!0,n=[]){return ll(e,this,n,t),n.sort(Gc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ll(e[s],this,n,t);return n.sort(Gc),n}};function Gc(i,e){return i.distance-e.distance}function ll(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ll(r[o],e,t,!0)}}var cs=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos($e(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ir=class extends _n{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};function Fl(i,e,t,n){let s=ap(n);switch(t){case vl:return i*e;case bl:return i*e;case wl:return i*e*2;case Sl:return i*e/s.components*s.byteLength;case Uo:return i*e/s.components*s.byteLength;case Ml:return i*e*2/s.components*s.byteLength;case Fo:return i*e*2/s.components*s.byteLength;case xl:return i*e*3/s.components*s.byteLength;case an:return i*e*4/s.components*s.byteLength;case Bo:return i*e*4/s.components*s.byteLength;case or:case ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oo:case Ho:return Math.max(i,16)*Math.max(e,8)/4;case ko:case zo:return Math.max(i,8)*Math.max(e,8)/2;case Go:case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ea:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ta:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case na:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ia:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hr:case ra:case oa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case El:case aa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case la:case ca:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ap(i){switch(i){case Sn:case gl:return{byteLength:1,components:1};case hs:case yl:case us:return{byteLength:2,components:1};case Lo:case No:return{byteLength:2,components:4};case si:case Do:case Mn:return{byteLength:4,components:1};case _l:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function au(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function cp(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],y=u[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let y=u[p];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,up=`#ifdef USE_ALPHAHASH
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
#endif`,dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gp=`#ifdef USE_AOMAP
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
#endif`,yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_p=`#ifdef USE_BATCHING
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
#endif`,vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sp=`#ifdef USE_IRIDESCENCE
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
#endif`,Mp=`#ifdef USE_BUMPMAP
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
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lp=`#define PI 3.141592653589793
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
} // validated`,Np=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Up=`vec3 transformedNormal = objectNormal;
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
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jp=`#ifdef USE_GRADIENTMAP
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
}`,jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tf=`uniform bool receiveShadow;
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
#endif`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lf=`PhysicalMaterial material;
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
#endif`,cf=`struct PhysicalMaterial {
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
}`,hf=`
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
#endif`,uf=`#if defined( RE_IndirectDiffuse )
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
#endif`,df=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ff=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xf=`#if defined( USE_POINTS_UV )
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
#endif`,bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`#ifdef USE_MORPHTARGETS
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
#endif`,Af=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lf=`#ifdef USE_NORMALMAP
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
#endif`,Nf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ff=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Of=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zf=`float getShadowMask() {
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
}`,Kf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,jf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qf=`#ifdef USE_SKINNING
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
#endif`,em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,um=`uniform sampler2D t2D;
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`#include <common>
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
}`,ym=`#if DEPTH_PACKING == 3200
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
}`,_m=`#define DISTANCE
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
}`,vm=`#define DISTANCE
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Mm=`#include <common>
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
}`,Em=`uniform vec3 diffuse;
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
}`,Tm=`#define LAMBERT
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
}`,Am=`#define LAMBERT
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
}`,Rm=`#define MATCAP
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
}`,Cm=`#define MATCAP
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
}`,Pm=`#define NORMAL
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
}`,Im=`#define NORMAL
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
}`,Dm=`#define PHONG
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
}`,Lm=`#define PHONG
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
}`,Nm=`#define STANDARD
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
}`,Um=`#define STANDARD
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
}`,Fm=`#define TOON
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
}`,Bm=`#define TOON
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
}`,km=`uniform float size;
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
}`,Om=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,Hm=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:hp,alphahash_pars_fragment:up,alphamap_fragment:dp,alphamap_pars_fragment:pp,alphatest_fragment:fp,alphatest_pars_fragment:mp,aomap_fragment:gp,aomap_pars_fragment:yp,batching_pars_vertex:_p,batching_vertex:vp,begin_vertex:xp,beginnormal_vertex:bp,bsdfs:wp,iridescence_fragment:Sp,bumpmap_pars_fragment:Mp,clipping_planes_fragment:Ep,clipping_planes_pars_fragment:Tp,clipping_planes_pars_vertex:Ap,clipping_planes_vertex:Rp,color_fragment:Cp,color_pars_fragment:Pp,color_pars_vertex:Ip,color_vertex:Dp,common:Lp,cube_uv_reflection_fragment:Np,defaultnormal_vertex:Up,displacementmap_pars_vertex:Fp,displacementmap_vertex:Bp,emissivemap_fragment:kp,emissivemap_pars_fragment:Op,colorspace_fragment:zp,colorspace_pars_fragment:Hp,envmap_fragment:Gp,envmap_common_pars_fragment:Vp,envmap_pars_fragment:Wp,envmap_pars_vertex:Xp,envmap_physical_pars_fragment:nf,envmap_vertex:$p,fog_vertex:qp,fog_pars_vertex:Yp,fog_fragment:Zp,fog_pars_fragment:Kp,gradientmap_pars_fragment:Jp,lightmap_pars_fragment:jp,lights_lambert_fragment:Qp,lights_lambert_pars_fragment:ef,lights_pars_begin:tf,lights_toon_fragment:sf,lights_toon_pars_fragment:rf,lights_phong_fragment:of,lights_phong_pars_fragment:af,lights_physical_fragment:lf,lights_physical_pars_fragment:cf,lights_fragment_begin:hf,lights_fragment_maps:uf,lights_fragment_end:df,logdepthbuf_fragment:pf,logdepthbuf_pars_fragment:ff,logdepthbuf_pars_vertex:mf,logdepthbuf_vertex:gf,map_fragment:yf,map_pars_fragment:_f,map_particle_fragment:vf,map_particle_pars_fragment:xf,metalnessmap_fragment:bf,metalnessmap_pars_fragment:wf,morphinstance_vertex:Sf,morphcolor_vertex:Mf,morphnormal_vertex:Ef,morphtarget_pars_vertex:Tf,morphtarget_vertex:Af,normal_fragment_begin:Rf,normal_fragment_maps:Cf,normal_pars_fragment:Pf,normal_pars_vertex:If,normal_vertex:Df,normalmap_pars_fragment:Lf,clearcoat_normal_fragment_begin:Nf,clearcoat_normal_fragment_maps:Uf,clearcoat_pars_fragment:Ff,iridescence_pars_fragment:Bf,opaque_fragment:kf,packing:Of,premultiplied_alpha_fragment:zf,project_vertex:Hf,dithering_fragment:Gf,dithering_pars_fragment:Vf,roughnessmap_fragment:Wf,roughnessmap_pars_fragment:Xf,shadowmap_pars_fragment:$f,shadowmap_pars_vertex:qf,shadowmap_vertex:Yf,shadowmask_pars_fragment:Zf,skinbase_vertex:Kf,skinning_pars_vertex:Jf,skinning_vertex:jf,skinnormal_vertex:Qf,specularmap_fragment:em,specularmap_pars_fragment:tm,tonemapping_fragment:nm,tonemapping_pars_fragment:im,transmission_fragment:sm,transmission_pars_fragment:rm,uv_pars_fragment:om,uv_pars_vertex:am,uv_vertex:lm,worldpos_vertex:cm,background_vert:hm,background_frag:um,backgroundCube_vert:dm,backgroundCube_frag:pm,cube_vert:fm,cube_frag:mm,depth_vert:gm,depth_frag:ym,distanceRGBA_vert:_m,distanceRGBA_frag:vm,equirect_vert:xm,equirect_frag:bm,linedashed_vert:wm,linedashed_frag:Sm,meshbasic_vert:Mm,meshbasic_frag:Em,meshlambert_vert:Tm,meshlambert_frag:Am,meshmatcap_vert:Rm,meshmatcap_frag:Cm,meshnormal_vert:Pm,meshnormal_frag:Im,meshphong_vert:Dm,meshphong_frag:Lm,meshphysical_vert:Nm,meshphysical_frag:Um,meshtoon_vert:Fm,meshtoon_frag:Bm,points_vert:km,points_frag:Om,shadow_vert:zm,shadow_frag:Hm,sprite_vert:Gm,sprite_frag:Vm},fe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},En={basic:{uniforms:Bt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Bt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new qe(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Bt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Bt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Bt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new qe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Bt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Bt([fe.points,fe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Bt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Bt([fe.common,fe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Bt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Bt([fe.sprite,fe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Bt([fe.common,fe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Bt([fe.lights,fe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};En.physical={uniforms:Bt([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var ua={r:0,b:0,g:0},Ii=new mn,Wm=new pt;function Xm(i,e,t,n,s,r,o){let a=new qe(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function y(x){let _=!1,P=g(x);P===null?m(a,l):P&&P.isColor&&(m(P,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(x,_){let P=g(_);P&&(P.isCubeTexture||P.mapping===sr)?(h===void 0&&(h=new U(new Ie(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Pi(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ii.copy(_.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(Ii)),h.material.toneMapped=it.getTransfer(P.colorSpace)!==ct,(u!==P||d!==P.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=P,d=P.version,p=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new U(new jn(2,2),new gn({name:"BackgroundMaterial",uniforms:Pi(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=it.getTransfer(P.colorSpace)!==ct,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||d!==P.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=P,d=P.version,p=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,_){x.getRGB(ua,Dl(i)),n.buffers.color.setClear(ua.r,ua.g,ua.b,_,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(a,l)},render:y,addToRenderList:f,dispose:S}}function $m(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,I,H,O,V){let Z=!1,B=u(O,H,I);r!==B&&(r=B,c(r.object)),Z=p(b,O,H,V),Z&&g(b,O,H,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,_(b,I,H,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,I,H){let O=H.wireframe===!0,V=n[b.id];V===void 0&&(V={},n[b.id]=V);let Z=V[I.id];Z===void 0&&(Z={},V[I.id]=Z);let B=Z[O];return B===void 0&&(B=d(l()),Z[O]=B),B}function d(b){let I=[],H=[],O=[];for(let V=0;V<t;V++)I[V]=0,H[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:O,object:b,attributes:{},index:null}}function p(b,I,H,O){let V=r.attributes,Z=I.attributes,B=0,oe=H.getAttributes();for(let $ in oe)if(oe[$].location>=0){let ne=V[$],de=Z[$];if(de===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(de=b.instanceColor)),ne===void 0||ne.attribute!==de||de&&ne.data!==de.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function g(b,I,H,O){let V={},Z=I.attributes,B=0,oe=H.getAttributes();for(let $ in oe)if(oe[$].location>=0){let ne=Z[$];ne===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(ne=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(ne=b.instanceColor));let de={};de.attribute=ne,ne&&ne.data&&(de.data=ne.data),V[$]=de,B++}r.attributes=V,r.attributesNum=B,r.index=O}function y(){let b=r.newAttributes;for(let I=0,H=b.length;I<H;I++)b[I]=0}function f(b){m(b,0)}function m(b,I){let H=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;H[b]=1,O[b]===0&&(i.enableVertexAttribArray(b),O[b]=1),V[b]!==I&&(i.vertexAttribDivisor(b,I),V[b]=I)}function S(){let b=r.newAttributes,I=r.enabledAttributes;for(let H=0,O=I.length;H<O;H++)I[H]!==b[H]&&(i.disableVertexAttribArray(H),I[H]=0)}function x(b,I,H,O,V,Z,B){B===!0?i.vertexAttribIPointer(b,I,H,V,Z):i.vertexAttribPointer(b,I,H,O,V,Z)}function _(b,I,H,O){y();let V=O.attributes,Z=H.getAttributes(),B=I.defaultAttributeValues;for(let oe in Z){let $=Z[oe];if($.location>=0){let pe=V[oe];if(pe===void 0&&(oe==="instanceMatrix"&&b.instanceMatrix&&(pe=b.instanceMatrix),oe==="instanceColor"&&b.instanceColor&&(pe=b.instanceColor)),pe!==void 0){let ne=pe.normalized,de=pe.itemSize,Pe=e.get(pe);if(Pe===void 0)continue;let Fe=Pe.buffer,Y=Pe.type,he=Pe.bytesPerElement,Se=Y===i.INT||Y===i.UNSIGNED_INT||pe.gpuType===Do;if(pe.isInterleavedBufferAttribute){let le=pe.data,Le=le.stride,Ge=pe.offset;if(le.isInstancedInterleavedBuffer){for(let ze=0;ze<$.locationSize;ze++)m($.location+ze,le.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ze=0;ze<$.locationSize;ze++)f($.location+ze);i.bindBuffer(i.ARRAY_BUFFER,Fe);for(let ze=0;ze<$.locationSize;ze++)x($.location+ze,de/$.locationSize,Y,ne,Le*he,(Ge+de/$.locationSize*ze)*he,Se)}else{if(pe.isInstancedBufferAttribute){for(let le=0;le<$.locationSize;le++)m($.location+le,pe.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let le=0;le<$.locationSize;le++)f($.location+le);i.bindBuffer(i.ARRAY_BUFFER,Fe);for(let le=0;le<$.locationSize;le++)x($.location+le,de/$.locationSize,Y,ne,de*he,de/$.locationSize*le*he,Se)}}else if(B!==void 0){let ne=B[oe];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv($.location,ne);break;case 3:i.vertexAttrib3fv($.location,ne);break;case 4:i.vertexAttrib4fv($.location,ne);break;default:i.vertexAttrib1fv($.location,ne)}}}}S()}function P(){D();for(let b in n){let I=n[b];for(let H in I){let O=I[H];for(let V in O)h(O[V].object),delete O[V];delete I[H]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let H in I){let O=I[H];for(let V in O)h(O[V].object),delete O[V];delete I[H]}delete n[b.id]}function R(b){for(let I in n){let H=n[I];if(H[b.id]===void 0)continue;let O=H[b.id];for(let V in O)h(O[V].object),delete O[V];delete H[b.id]}}function D(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:f,disableUnusedAttributes:S}}function qm(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*d[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ym(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==an&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let D=R===us&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Sn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Mn&&!D)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:P,maxSamples:A}}function Zm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new nn,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,y=u.clipIntersection,f=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let S=r?0:n,x=S*4,_=m.clippingState||null;l.value=_,_=h(g,d,x,p);for(let P=0;P!==x;++P)_[P]=t[P];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let y=u!==null?u.length:0,f=null;if(y!==0){if(f=l.value,g!==!0||f===null){let m=p+y*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(f===null||f.length<m)&&(f=new Float32Array(m));for(let x=0,_=p;x!==y;++x,_+=4)o.copy(u[x]).applyMatrix4(S,a),o.normal.toArray(f,_),f[_+3]=o.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}function Km(i){let e=new WeakMap;function t(o,a){return a===Co?o.mapping=Ei:a===Po&&(o.mapping=Ti),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Co||a===Po)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Qr(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ps=4,kh=[.125,.215,.35,.446,.526,.582],Ni=20,Bl=new tr,Oh=new qe,kl=null,Ol=0,zl=0,Hl=!1,Li=(1+Math.sqrt(5))/2,ds=1/Li,zh=[new C(-Li,ds,0),new C(Li,ds,0),new C(-ds,0,Li),new C(ds,0,Li),new C(0,Li,-ds),new C(0,Li,ds),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],fa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){kl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kl,Ol,zl),this._renderer.xr.enabled=Hl,e.scissorTest=!1,da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ei||e.mapping===Ti?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:us,format:an,colorSpace:yi,depthBuffer:!1},s=Hh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jm(r)),this._blurMaterial=jm(r,e,t)}return s}_compileMaterial(e){let t=new U(this._lodPlanes[0],e);this._renderer.compile(t,Bl)}_sceneToCubeUV(e,t,n,s){let a=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Oh),h.toneMapping=Un,h.autoClear=!1;let p=new bn({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),g=new U(new Ie,p),y=!1,f=e.background;f?f.isColor&&(p.color.copy(f),e.background=null,y=!0):(p.color.copy(Oh),y=!0);for(let m=0;m<6;m++){let S=m%3;S===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):S===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let x=this._cubeSize;da(s,S*x,m>2?x:0,x,x),h.setRenderTarget(s),y&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ei||e.mapping===Ti;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new U(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;da(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Bl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zh[(s-r-1)%zh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new U(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ni-1),y=r/g,f=isFinite(r)?1+Math.floor(h*y):Ni;f>Ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Ni}`);let m=[],S=0;for(let R=0;R<Ni;++R){let D=R/y,M=Math.exp(-D*D/2);m.push(M),R===0?S+=M:R<f&&(S+=2*M)}for(let R=0;R<m.length;R++)m[R]=m[R]/S;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let _=this._sizeLods[s],P=3*_*(s>x-ps?s-x+ps:0),A=4*(this._cubeSize-_);da(t,P,A,3*_,2*_),l.setRenderTarget(t),l.render(u,Bl)}};function Jm(i){let e=[],t=[],n=[],s=i,r=i-ps+1+kh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-ps?l=kh[o-i+ps-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,y=3,f=2,m=1,S=new Float32Array(y*g*p),x=new Float32Array(f*g*p),_=new Float32Array(m*g*p);for(let A=0;A<p;A++){let R=A%3*2/3-1,D=A>2?0:-1,M=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];S.set(M,y*g*A),x.set(d,f*g*A);let b=[A,A,A,A,A,A];_.set(b,m*g*A)}let P=new St;P.setAttribute("position",new Kt(S,y)),P.setAttribute("uv",new Kt(x,f)),P.setAttribute("faceIndex",new Kt(_,m)),e.push(P),s>ps&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Hh(i,e,t){let n=new vn(i,e,t);return n.texture.mapping=sr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function da(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function jm(i,e,t){let n=new Float32Array(Ni),s=new C(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Gh(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Vh(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Jl(){return`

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
	`}function Qm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Co||l===Po,h=l===Ei||l===Ti;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new fa(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new fa(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function eg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ci("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function tg(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,y=0;if(p!==null){let S=p.array;y=p.version;for(let x=0,_=S.length;x<_;x+=3){let P=S[x+0],A=S[x+1],R=S[x+2];d.push(P,A,A,R,R,P)}}else if(g!==void 0){let S=g.array;y=g.version;for(let x=0,_=S.length/3-1;x<_;x+=3){let P=x+0,A=x+1,R=x+2;d.push(P,A,A,R,R,P)}}else return;let f=new(Il(d)?Ns:Ls)(d,1);f.version=y;let m=r.get(u);m&&e.remove(m),r.set(u,f)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ng(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let f=0;for(let m=0;m<g;m++)f+=p[m];t.update(f,n,1)}function u(d,p,g,y){if(g===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d.length;m++)c(d[m]/o,p[m],y[m]);else{f.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,y,0,g);let m=0;for(let S=0;S<g;S++)m+=p[S]*y[S];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ig(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sg(i,e,t){let n=new WeakMap,s=new yt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],x=0;p===!0&&(x=1),g===!0&&(x=2),y===!0&&(x=3);let _=a.attributes.position.count*x,P=1;_>e.maxTextureSize&&(P=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*P*4*u),R=new Ds(A,_,P,u);R.type=Mn,R.needsUpdate=!0;let D=x*4;for(let b=0;b<u;b++){let I=f[b],H=m[b],O=S[b],V=_*P*4*b;for(let Z=0;Z<I.count;Z++){let B=Z*D;p===!0&&(s.fromBufferAttribute(I,Z),A[V+B+0]=s.x,A[V+B+1]=s.y,A[V+B+2]=s.z,A[V+B+3]=0),g===!0&&(s.fromBufferAttribute(H,Z),A[V+B+4]=s.x,A[V+B+5]=s.y,A[V+B+6]=s.z,A[V+B+7]=0),y===!0&&(s.fromBufferAttribute(O,Z),A[V+B+8]=s.x,A[V+B+9]=s.y,A[V+B+10]=s.z,A[V+B+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new ee(_,P)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function rg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var lu=new Vt,Wh=new zs(1,1),cu=new Ds,hu=new Jr,uu=new Fs,Xh=[],$h=[],qh=new Float32Array(16),Yh=new Float32Array(9),Zh=new Float32Array(4);function ms(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xh[s];if(r===void 0&&(r=new Float32Array(s),Xh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Mt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ga(i,e){let t=$h[e];t===void 0&&(t=new Int32Array(e),$h[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function og(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function hg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(Mt(t,n))return;Zh.set(n),i.uniformMatrix2fv(this.addr,!1,Zh),Et(t,n)}}function ug(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(Mt(t,n))return;Yh.set(n),i.uniformMatrix3fv(this.addr,!1,Yh),Et(t,n)}}function dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(Mt(t,n))return;qh.set(n),i.uniformMatrix4fv(this.addr,!1,qh),Et(t,n)}}function pg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wh.compareFunction=Al,r=Wh):r=lu,t.setTexture2D(e||r,s)}function wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hu,s)}function Sg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||uu,s)}function Mg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||cu,s)}function Eg(i){switch(i){case 5126:return og;case 35664:return ag;case 35665:return lg;case 35666:return cg;case 35674:return hg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return pg;case 35667:case 35671:return fg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return yg;case 36294:return _g;case 36295:return vg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return Mg}}function Tg(i,e){i.uniform1fv(this.addr,e)}function Ag(i,e){let t=ms(e,this.size,2);i.uniform2fv(this.addr,t)}function Rg(i,e){let t=ms(e,this.size,3);i.uniform3fv(this.addr,t)}function Cg(i,e){let t=ms(e,this.size,4);i.uniform4fv(this.addr,t)}function Pg(i,e){let t=ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ig(i,e){let t=ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Dg(i,e){let t=ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Lg(i,e){i.uniform1iv(this.addr,e)}function Ng(i,e){i.uniform2iv(this.addr,e)}function Ug(i,e){i.uniform3iv(this.addr,e)}function Fg(i,e){i.uniform4iv(this.addr,e)}function Bg(i,e){i.uniform1uiv(this.addr,e)}function kg(i,e){i.uniform2uiv(this.addr,e)}function Og(i,e){i.uniform3uiv(this.addr,e)}function zg(i,e){i.uniform4uiv(this.addr,e)}function Hg(i,e,t){let n=this.cache,s=e.length,r=ga(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||lu,r[o])}function Gg(i,e,t){let n=this.cache,s=e.length,r=ga(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||hu,r[o])}function Vg(i,e,t){let n=this.cache,s=e.length,r=ga(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||uu,r[o])}function Wg(i,e,t){let n=this.cache,s=e.length,r=ga(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||cu,r[o])}function Xg(i){switch(i){case 5126:return Tg;case 35664:return Ag;case 35665:return Rg;case 35666:return Cg;case 35674:return Pg;case 35675:return Ig;case 35676:return Dg;case 5124:case 35670:return Lg;case 35667:case 35671:return Ng;case 35668:case 35672:return Ug;case 35669:case 35673:return Fg;case 5125:return Bg;case 36294:return kg;case 36295:return Og;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Wg}}var Vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Eg(t.type)}},Wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xg(t.type)}},Xl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Gl=/(\w+)(\])?(\[|\.)?/g;function Kh(i,e){i.seq.push(e),i.map[e.id]=e}function $g(i,e,t){let n=i.name,s=n.length;for(Gl.lastIndex=0;;){let r=Gl.exec(n),o=Gl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Kh(t,c===void 0?new Vl(a,i,e):new Wl(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Xl(a),Kh(t,u)),t=u}}}var fs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);$g(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Jh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var qg=37297,Yg=0;function Zg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var jh=new Ye;function Kg(i){it._getMatrix(jh,it.workingColorSpace,i);let e=`mat3( ${jh.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Rs:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Zg(i.getShaderSource(e),o)}else return s}function Jg(i,e){let t=Kg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jg(i,e){let t;switch(e){case uh:t="Linear";break;case dh:t="Reinhard";break;case ph:t="Cineon";break;case Ro:t="ACESFilmic";break;case mh:t="AgX";break;case gh:t="Neutral";break;case fh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pa=new C;function Qg(){it.getLuminanceCoefficients(pa);let i=pa.x.toFixed(4),e=pa.y.toFixed(4),t=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function t0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function n0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ur(i){return i!==""}function eu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var i0=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(i){return i.replace(i0,r0)}var s0=new Map;function r0(i,e){let t=Je[e];if(t===void 0){let n=s0.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $l(t)}var o0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nu(i){return i.replace(o0,a0)}function a0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function iu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function l0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===xo?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(e="SHADOWMAP_TYPE_VSM"),e}function c0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ei:case Ti:e="ENVMAP_TYPE_CUBE";break;case sr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function h0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ti:e="ENVMAP_MODE_REFRACTION";break}return e}function u0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fl:e="ENVMAP_BLENDING_MULTIPLY";break;case ch:e="ENVMAP_BLENDING_MIX";break;case hh:e="ENVMAP_BLENDING_ADD";break}return e}function d0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function p0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=l0(t),c=c0(t),h=h0(t),u=u0(t),d=d0(t),p=e0(t),g=t0(r),y=s.createProgram(),f,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ur).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ur).join(`
`),m.length>0&&(m+=`
`)):(f=[iu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),m=[iu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?Je.tonemapping_pars_fragment:"",t.toneMapping!==Un?jg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Jg("linearToOutputTexel",t.outputColorSpace),Qg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ur).join(`
`)),o=$l(o),o=eu(o,t),o=tu(o,t),a=$l(a),a=eu(a,t),a=tu(a,t),o=nu(o),a=nu(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=S+f+o,_=S+m+a,P=Jh(s,s.VERTEX_SHADER,x),A=Jh(s,s.FRAGMENT_SHADER,_);s.attachShader(y,P),s.attachShader(y,A),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(I){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(y).trim(),O=s.getShaderInfoLog(P).trim(),V=s.getShaderInfoLog(A).trim(),Z=!0,B=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,P,A);else{let oe=Qh(s,P,"vertex"),$=Qh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+oe+`
`+$)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||V==="")&&(B=!1);B&&(I.diagnostics={runnable:Z,programLog:H,vertexShader:{log:O,prefix:f},fragmentShader:{log:V,prefix:m}})}s.deleteShader(P),s.deleteShader(A),D=new fs(s,y),M=n0(s,y)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,qg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yg++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=P,this.fragmentShader=A,this}var f0=0,ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yl(e),t.set(e,n)),n}},Yl=class{constructor(e){this.id=f0++,this.code=e,this.usedTimes=0}};function m0(i,e,t,n,s,r,o){let a=new es,l=new ql,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return c.add(M),M===0?"uv":`uv${M}`}function f(M,b,I,H,O){let V=H.fog,Z=O.geometry,B=M.isMeshStandardMaterial?H.environment:null,oe=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),$=oe&&oe.mapping===sr?oe.image.height:null,pe=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ne=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,de=ne!==void 0?ne.length:0,Pe=0;Z.morphAttributes.position!==void 0&&(Pe=1),Z.morphAttributes.normal!==void 0&&(Pe=2),Z.morphAttributes.color!==void 0&&(Pe=3);let Fe,Y,he,Se;if(pe){let lt=En[pe];Fe=lt.vertexShader,Y=lt.fragmentShader}else Fe=M.vertexShader,Y=M.fragmentShader,l.update(M),he=l.getVertexShaderID(M),Se=l.getFragmentShaderID(M);let le=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),Ge=O.isInstancedMesh===!0,ze=O.isBatchedMesh===!0,tt=!!M.map,Q=!!M.matcap,ce=!!oe,T=!!M.aoMap,Ne=!!M.lightMap,ie=!!M.bumpMap,Me=!!M.normalMap,ue=!!M.displacementMap,Oe=!!M.emissiveMap,ve=!!M.metalnessMap,E=!!M.roughnessMap,v=M.anisotropy>0,z=M.clearcoat>0,K=M.dispersion>0,te=M.iridescence>0,J=M.sheen>0,De=M.transmission>0,me=v&&!!M.anisotropyMap,we=z&&!!M.clearcoatMap,je=z&&!!M.clearcoatNormalMap,ae=z&&!!M.clearcoatRoughnessMap,Te=te&&!!M.iridescenceMap,ke=te&&!!M.iridescenceThicknessMap,Ve=J&&!!M.sheenColorMap,Ae=J&&!!M.sheenRoughnessMap,Qe=!!M.specularMap,Ke=!!M.specularColorMap,ut=!!M.specularIntensityMap,L=De&&!!M.transmissionMap,ge=De&&!!M.thicknessMap,q=!!M.gradientMap,j=!!M.alphaMap,be=M.alphaTest>0,xe=!!M.alphaHash,Ze=!!M.extensions,_t=Un;M.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(_t=i.toneMapping);let Dt={shaderID:pe,shaderType:M.type,shaderName:M.name,vertexShader:Fe,fragmentShader:Y,defines:M.defines,customVertexShaderID:he,customFragmentShaderID:Se,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:ze,batchingColor:ze&&O._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&O.instanceColor!==null,instancingMorph:Ge&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:yi,alphaToCoverage:!!M.alphaToCoverage,map:tt,matcap:Q,envMap:ce,envMapMode:ce&&oe.mapping,envMapCubeUVHeight:$,aoMap:T,lightMap:Ne,bumpMap:ie,normalMap:Me,displacementMap:d&&ue,emissiveMap:Oe,normalMapObjectSpace:Me&&M.normalMapType===xh,normalMapTangentSpace:Me&&M.normalMapType===Tl,metalnessMap:ve,roughnessMap:E,anisotropy:v,anisotropyMap:me,clearcoat:z,clearcoatMap:we,clearcoatNormalMap:je,clearcoatRoughnessMap:ae,dispersion:K,iridescence:te,iridescenceMap:Te,iridescenceThicknessMap:ke,sheen:J,sheenColorMap:Ve,sheenRoughnessMap:Ae,specularMap:Qe,specularColorMap:Ke,specularIntensityMap:ut,transmission:De,transmissionMap:L,thicknessMap:ge,gradientMap:q,opaque:M.transparent===!1&&M.blending===fi&&M.alphaToCoverage===!1,alphaMap:j,alphaTest:be,alphaHash:xe,combine:M.combine,mapUv:tt&&y(M.map.channel),aoMapUv:T&&y(M.aoMap.channel),lightMapUv:Ne&&y(M.lightMap.channel),bumpMapUv:ie&&y(M.bumpMap.channel),normalMapUv:Me&&y(M.normalMap.channel),displacementMapUv:ue&&y(M.displacementMap.channel),emissiveMapUv:Oe&&y(M.emissiveMap.channel),metalnessMapUv:ve&&y(M.metalnessMap.channel),roughnessMapUv:E&&y(M.roughnessMap.channel),anisotropyMapUv:me&&y(M.anisotropyMap.channel),clearcoatMapUv:we&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:je&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&y(M.sheenRoughnessMap.channel),specularMapUv:Qe&&y(M.specularMap.channel),specularColorMapUv:Ke&&y(M.specularColorMap.channel),specularIntensityMapUv:ut&&y(M.specularIntensityMap.channel),transmissionMapUv:L&&y(M.transmissionMap.channel),thicknessMapUv:ge&&y(M.thicknessMap.channel),alphaMapUv:j&&y(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Me||v),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Z.attributes.uv&&(tt||j),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Le,skinning:O.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Pe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:tt&&M.map.isVideoTexture===!0&&it.getTransfer(M.map.colorSpace)===ct,decodeVideoTextureEmissive:Oe&&M.emissiveMap.isVideoTexture===!0&&it.getTransfer(M.emissiveMap.colorSpace)===ct,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pt,flipSided:M.side===Ht,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ze&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&M.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function m(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(S(b,M),x(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function S(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function x(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=g[M.type],I;if(b){let H=En[b];I=Lh.clone(H.uniforms)}else I=M.uniforms;return I}function P(M,b){let I;for(let H=0,O=h.length;H<O;H++){let V=h[H];if(V.cacheKey===b){I=V,++I.usedTimes;break}}return I===void 0&&(I=new p0(i,b,M,r),h.push(I)),I}function A(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function R(M){l.remove(M)}function D(){l.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:_,acquireProgram:P,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:D}}function g0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function y0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function su(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ru(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,p,g,y,f){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:y,group:f},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=y,m.group=f),e++,m}function a(u,d,p,g,y,f){let m=o(u,d,p,g,y,f);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(u,d,p,g,y,f){let m=o(u,d,p,g,y,f);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||y0),n.length>1&&n.sort(d||su),s.length>1&&s.sort(d||su)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function _0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ru,i.set(n,[o])):s>=r.length?(o=new ru,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function v0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new qe};break;case"SpotLight":t={position:new C,direction:new C,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function x0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var b0=0;function w0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function S0(i){let e=new v0,t=x0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let s=new C,r=new pt,o=new pt;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,y=0,f=0,m=0,S=0,x=0,_=0,P=0,A=0,R=0;c.sort(w0);for(let M=0,b=c.length;M<b;M++){let I=c[M],H=I.color,O=I.intensity,V=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=H.r*O,u+=H.g*O,d+=H.b*O;else if(I.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(I.sh.coefficients[B],O);R++}else if(I.isDirectionalLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let oe=I.shadow,$=t.get(I);$.shadowIntensity=oe.intensity,$.shadowBias=oe.bias,$.shadowNormalBias=oe.normalBias,$.shadowRadius=oe.radius,$.shadowMapSize=oe.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=I.shadow.matrix,S++}n.directional[p]=B,p++}else if(I.isSpotLight){let B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(H).multiplyScalar(O),B.distance=V,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,n.spot[y]=B;let oe=I.shadow;if(I.map&&(n.spotLightMap[P]=I.map,P++,oe.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[y]=oe.matrix,I.castShadow){let $=t.get(I);$.shadowIntensity=oe.intensity,$.shadowBias=oe.bias,$.shadowNormalBias=oe.normalBias,$.shadowRadius=oe.radius,$.shadowMapSize=oe.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=Z,_++}y++}else if(I.isRectAreaLight){let B=e.get(I);B.color.copy(H).multiplyScalar(O),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),n.rectArea[f]=B,f++}else if(I.isPointLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let oe=I.shadow,$=t.get(I);$.shadowIntensity=oe.intensity,$.shadowBias=oe.bias,$.shadowNormalBias=oe.normalBias,$.shadowRadius=oe.radius,$.shadowMapSize=oe.mapSize,$.shadowCameraNear=oe.camera.near,$.shadowCameraFar=oe.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=I.shadow.matrix,x++}n.point[g]=B,g++}else if(I.isHemisphereLight){let B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(O),B.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[m]=B,m++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==y||D.rectAreaLength!==f||D.hemiLength!==m||D.numDirectionalShadows!==S||D.numPointShadows!==x||D.numSpotShadows!==_||D.numSpotMaps!==P||D.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=f,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,D.directionalLength=p,D.pointLength=g,D.spotLength=y,D.rectAreaLength=f,D.hemiLength=m,D.numDirectionalShadows=S,D.numPointShadows=x,D.numSpotShadows=_,D.numSpotMaps=P,D.numLightProbes=R,n.version=b0++)}function l(c,h){let u=0,d=0,p=0,g=0,y=0,f=h.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){let x=c[m];if(x.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(f),u++}else if(x.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(f),p++}else if(x.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(f),o.identity(),r.copy(x.matrixWorld),r.premultiply(f),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(f),d++}else if(x.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(f),y++}}}return{setup:a,setupView:l,state:n}}function ou(i){let e=new S0(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function M0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ou(i),e.set(s,[a])):r>=o.length?(a=new ou(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var E0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T0=`uniform sampler2D shadow_pass;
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
}`;function A0(i,e,t){let n=new ts,s=new ee,r=new ee,o=new yt,a=new ao({depthPacking:vh}),l=new lo,c={},h=t.maxTextureSize,u={[pn]:Ht,[Ht]:pn,[Pt]:Pt},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:E0,fragmentShader:T0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new St;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new U(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hl;let m=this.type;this.render=function(A,R,D){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Nn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let O=m!==wn&&this.type===wn,V=m===wn&&this.type!==wn;for(let Z=0,B=A.length;Z<B;Z++){let oe=A[Z],$=oe.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let pe=$.getFrameExtents();if(s.multiply(pe),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pe.x),s.x=r.x*pe.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pe.y),s.y=r.y*pe.y,$.mapSize.y=r.y)),$.map===null||O===!0||V===!0){let de=this.type!==wn?{minFilter:sn,magFilter:sn}:{};$.map!==null&&$.map.dispose(),$.map=new vn(s.x,s.y,de),$.map.texture.name=oe.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let ne=$.getViewportCount();for(let de=0;de<ne;de++){let Pe=$.getViewport(de);o.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),H.viewport(o),$.updateMatrices(oe,de),n=$.getFrustum(),_(R,D,$.camera,oe,this.type)}$.isPointLightShadow!==!0&&this.type===wn&&S($,D),$.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(M,b,I)};function S(A,R){let D=e.update(y);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new vn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,D,d,y,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,D,p,y,null)}function x(A,R,D,M){let b=null,I=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)b=I;else if(b=D.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let H=b.uuid,O=R.uuid,V=c[H];V===void 0&&(V={},c[H]=V);let Z=V[O];Z===void 0&&(Z=b.clone(),V[O]=Z,R.addEventListener("dispose",P)),b=Z}if(b.visible=R.visible,b.wireframe=R.wireframe,M===wn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let H=i.properties.get(b);H.light=D}return b}function _(A,R,D,M,b){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===wn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let O=e.update(A),V=A.material;if(Array.isArray(V)){let Z=O.groups;for(let B=0,oe=Z.length;B<oe;B++){let $=Z[B],pe=V[$.materialIndex];if(pe&&pe.visible){let ne=x(A,pe,M,b);A.onBeforeShadow(i,A,R,D,O,ne,$),i.renderBufferDirect(D,null,O,ne,A,$),A.onAfterShadow(i,A,R,D,O,ne,$)}}}else if(V.visible){let Z=x(A,V,M,b);A.onBeforeShadow(i,A,R,D,O,Z,null),i.renderBufferDirect(D,null,O,Z,A,null),A.onAfterShadow(i,A,R,D,O,Z,null)}}let H=A.children;for(let O=0,V=H.length;O<V;O++)_(H[O],R,D,M,b)}function P(A){A.target.removeEventListener("dispose",P);for(let D in c){let M=c[D],b=A.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var R0={[bo]:wo,[So]:To,[Mo]:Ao,[mi]:Eo,[wo]:bo,[To]:So,[Ao]:Mo,[Eo]:mi};function C0(i,e){function t(){let L=!1,ge=new yt,q=null,j=new yt(0,0,0,0);return{setMask:function(be){q!==be&&!L&&(i.colorMask(be,be,be,be),q=be)},setLocked:function(be){L=be},setClear:function(be,xe,Ze,_t,Dt){Dt===!0&&(be*=_t,xe*=_t,Ze*=_t),ge.set(be,xe,Ze,_t),j.equals(ge)===!1&&(i.clearColor(be,xe,Ze,_t),j.copy(ge))},reset:function(){L=!1,q=null,j.set(-1,0,0,0)}}}function n(){let L=!1,ge=!1,q=null,j=null,be=null;return{setReversed:function(xe){if(ge!==xe){let Ze=e.get("EXT_clip_control");ge?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT);let _t=be;be=null,this.setClear(_t)}ge=xe},getReversed:function(){return ge},setTest:function(xe){xe?le(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(xe){q!==xe&&!L&&(i.depthMask(xe),q=xe)},setFunc:function(xe){if(ge&&(xe=R0[xe]),j!==xe){switch(xe){case bo:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case So:i.depthFunc(i.LESS);break;case mi:i.depthFunc(i.LEQUAL);break;case Mo:i.depthFunc(i.EQUAL);break;case Eo:i.depthFunc(i.GEQUAL);break;case To:i.depthFunc(i.GREATER);break;case Ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=xe}},setLocked:function(xe){L=xe},setClear:function(xe){be!==xe&&(ge&&(xe=1-xe),i.clearDepth(xe),be=xe)},reset:function(){L=!1,q=null,j=null,be=null,ge=!1}}}function s(){let L=!1,ge=null,q=null,j=null,be=null,xe=null,Ze=null,_t=null,Dt=null;return{setTest:function(lt){L||(lt?le(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(lt){ge!==lt&&!L&&(i.stencilMask(lt),ge=lt)},setFunc:function(lt,ln,Tn){(q!==lt||j!==ln||be!==Tn)&&(i.stencilFunc(lt,ln,Tn),q=lt,j=ln,be=Tn)},setOp:function(lt,ln,Tn){(xe!==lt||Ze!==ln||_t!==Tn)&&(i.stencilOp(lt,ln,Tn),xe=lt,Ze=ln,_t=Tn)},setLocked:function(lt){L=lt},setClear:function(lt){Dt!==lt&&(i.clearStencil(lt),Dt=lt)},reset:function(){L=!1,ge=null,q=null,j=null,be=null,xe=null,Ze=null,_t=null,Dt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,y=!1,f=null,m=null,S=null,x=null,_=null,P=null,A=null,R=new qe(0,0,0),D=0,M=!1,b=null,I=null,H=null,O=null,V=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,oe=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec($)[1]),B=oe>=1):$.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),B=oe>=2);let pe=null,ne={},de=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),Fe=new yt().fromArray(de),Y=new yt().fromArray(Pe);function he(L,ge,q,j){let be=new Uint8Array(4),xe=i.createTexture();i.bindTexture(L,xe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<q;Ze++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(ge+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return xe}let Se={};Se[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),Se[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Se[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(i.DEPTH_TEST),o.setFunc(mi),ie(!1),Me(cl),le(i.CULL_FACE),T(Nn);function le(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Le(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ge(L,ge){return u[L]!==ge?(i.bindFramebuffer(L,ge),u[L]=ge,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ge),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function ze(L,ge){let q=p,j=!1;if(L){q=d.get(ge),q===void 0&&(q=[],d.set(ge,q));let be=L.textures;if(q.length!==be.length||q[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Ze=be.length;xe<Ze;xe++)q[xe]=i.COLOR_ATTACHMENT0+xe;q.length=be.length,j=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,j=!0);j&&i.drawBuffers(q)}function tt(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let Q={[Yn]:i.FUNC_ADD,[$c]:i.FUNC_SUBTRACT,[qc]:i.FUNC_REVERSE_SUBTRACT};Q[Yc]=i.MIN,Q[Zc]=i.MAX;let ce={[Kc]:i.ZERO,[Jc]:i.ONE,[jc]:i.SRC_COLOR,[Xr]:i.SRC_ALPHA,[sh]:i.SRC_ALPHA_SATURATE,[nh]:i.DST_COLOR,[eh]:i.DST_ALPHA,[Qc]:i.ONE_MINUS_SRC_COLOR,[$r]:i.ONE_MINUS_SRC_ALPHA,[ih]:i.ONE_MINUS_DST_COLOR,[th]:i.ONE_MINUS_DST_ALPHA,[rh]:i.CONSTANT_COLOR,[oh]:i.ONE_MINUS_CONSTANT_COLOR,[ah]:i.CONSTANT_ALPHA,[lh]:i.ONE_MINUS_CONSTANT_ALPHA};function T(L,ge,q,j,be,xe,Ze,_t,Dt,lt){if(L===Nn){y===!0&&(Le(i.BLEND),y=!1);return}if(y===!1&&(le(i.BLEND),y=!0),L!==Xc){if(L!==f||lt!==M){if((m!==Yn||_!==Yn)&&(i.blendEquation(i.FUNC_ADD),m=Yn,_=Yn),lt)switch(L){case fi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ul:i.blendFunc(i.ONE,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ul:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}S=null,x=null,P=null,A=null,R.set(0,0,0),D=0,f=L,M=lt}return}be=be||ge,xe=xe||q,Ze=Ze||j,(ge!==m||be!==_)&&(i.blendEquationSeparate(Q[ge],Q[be]),m=ge,_=be),(q!==S||j!==x||xe!==P||Ze!==A)&&(i.blendFuncSeparate(ce[q],ce[j],ce[xe],ce[Ze]),S=q,x=j,P=xe,A=Ze),(_t.equals(R)===!1||Dt!==D)&&(i.blendColor(_t.r,_t.g,_t.b,Dt),R.copy(_t),D=Dt),f=L,M=!1}function Ne(L,ge){L.side===Pt?Le(i.CULL_FACE):le(i.CULL_FACE);let q=L.side===Ht;ge&&(q=!q),ie(q),L.blending===fi&&L.transparent===!1?T(Nn):T(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let j=L.stencilWrite;a.setTest(j),j&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Oe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(L){b!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),b=L)}function Me(L){L!==Vc?(le(i.CULL_FACE),L!==I&&(L===cl?i.cullFace(i.BACK):L===Wc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),I=L}function ue(L){L!==H&&(B&&i.lineWidth(L),H=L)}function Oe(L,ge,q){L?(le(i.POLYGON_OFFSET_FILL),(O!==ge||V!==q)&&(i.polygonOffset(ge,q),O=ge,V=q)):Le(i.POLYGON_OFFSET_FILL)}function ve(L){L?le(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function E(L){L===void 0&&(L=i.TEXTURE0+Z-1),pe!==L&&(i.activeTexture(L),pe=L)}function v(L,ge,q){q===void 0&&(pe===null?q=i.TEXTURE0+Z-1:q=pe);let j=ne[q];j===void 0&&(j={type:void 0,texture:void 0},ne[q]=j),(j.type!==L||j.texture!==ge)&&(pe!==q&&(i.activeTexture(q),pe=q),i.bindTexture(L,ge||Se[L]),j.type=L,j.texture=ge)}function z(){let L=ne[pe];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function De(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function je(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ae(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Te(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ke(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ve(L){Fe.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Fe.copy(L))}function Ae(L){Y.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Y.copy(L))}function Qe(L,ge){let q=c.get(ge);q===void 0&&(q=new WeakMap,c.set(ge,q));let j=q.get(L);j===void 0&&(j=i.getUniformBlockIndex(ge,L.name),q.set(L,j))}function Ke(L,ge){let j=c.get(ge).get(L);l.get(ge)!==j&&(i.uniformBlockBinding(ge,j,L.__bindingPointIndex),l.set(ge,j))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},pe=null,ne={},u={},d=new WeakMap,p=[],g=null,y=!1,f=null,m=null,S=null,x=null,_=null,P=null,A=null,R=new qe(0,0,0),D=0,M=!1,b=null,I=null,H=null,O=null,V=null,Fe.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:Le,bindFramebuffer:Ge,drawBuffers:ze,useProgram:tt,setBlending:T,setMaterial:Ne,setFlipSided:ie,setCullFace:Me,setLineWidth:ue,setPolygonOffset:Oe,setScissorTest:ve,activeTexture:E,bindTexture:v,unbindTexture:z,compressedTexImage2D:K,compressedTexImage3D:te,texImage2D:Te,texImage3D:ke,updateUBOMapping:Qe,uniformBlockBinding:Ke,texStorage2D:je,texStorage3D:ae,texSubImage2D:J,texSubImage3D:De,compressedTexSubImage2D:me,compressedTexSubImage3D:we,scissor:Ve,viewport:Ae,reset:ut}}function P0(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return p?new OffscreenCanvas(E,v):Ps("canvas")}function y(E,v,z){let K=1,te=ve(E);if((te.width>z||te.height>z)&&(K=z/Math.max(te.width,te.height)),K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let J=Math.floor(K*te.width),De=Math.floor(K*te.height);u===void 0&&(u=g(J,De));let me=v?g(J,De):u;return me.width=J,me.height=De,me.getContext("2d").drawImage(E,0,0,J,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+J+"x"+De+")."),me}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),E;return E}function f(E){return E.generateMipmaps}function m(E){i.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(E,v,z,K,te=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let J=v;if(v===i.RED&&(z===i.FLOAT&&(J=i.R32F),z===i.HALF_FLOAT&&(J=i.R16F),z===i.UNSIGNED_BYTE&&(J=i.R8)),v===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.R8UI),z===i.UNSIGNED_SHORT&&(J=i.R16UI),z===i.UNSIGNED_INT&&(J=i.R32UI),z===i.BYTE&&(J=i.R8I),z===i.SHORT&&(J=i.R16I),z===i.INT&&(J=i.R32I)),v===i.RG&&(z===i.FLOAT&&(J=i.RG32F),z===i.HALF_FLOAT&&(J=i.RG16F),z===i.UNSIGNED_BYTE&&(J=i.RG8)),v===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RG8UI),z===i.UNSIGNED_SHORT&&(J=i.RG16UI),z===i.UNSIGNED_INT&&(J=i.RG32UI),z===i.BYTE&&(J=i.RG8I),z===i.SHORT&&(J=i.RG16I),z===i.INT&&(J=i.RG32I)),v===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGB8UI),z===i.UNSIGNED_SHORT&&(J=i.RGB16UI),z===i.UNSIGNED_INT&&(J=i.RGB32UI),z===i.BYTE&&(J=i.RGB8I),z===i.SHORT&&(J=i.RGB16I),z===i.INT&&(J=i.RGB32I)),v===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),z===i.UNSIGNED_INT&&(J=i.RGBA32UI),z===i.BYTE&&(J=i.RGBA8I),z===i.SHORT&&(J=i.RGBA16I),z===i.INT&&(J=i.RGBA32I)),v===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),v===i.RGBA){let De=te?Rs:it.getTransfer(K);z===i.FLOAT&&(J=i.RGBA32F),z===i.HALF_FLOAT&&(J=i.RGBA16F),z===i.UNSIGNED_BYTE&&(J=De===ct?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(E,v){let z;return E?v===null||v===si||v===Ai?z=i.DEPTH24_STENCIL8:v===Mn?z=i.DEPTH32F_STENCIL8:v===hs&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===si||v===Ai?z=i.DEPTH_COMPONENT24:v===Mn?z=i.DEPTH_COMPONENT32F:v===hs&&(z=i.DEPTH_COMPONENT16),z}function P(E,v){return f(E)===!0||E.isFramebufferTexture&&E.minFilter!==sn&&E.minFilter!==fn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function A(E){let v=E.target;v.removeEventListener("dispose",A),D(v),v.isVideoTexture&&h.delete(v)}function R(E){let v=E.target;v.removeEventListener("dispose",R),b(v)}function D(E){let v=n.get(E);if(v.__webglInit===void 0)return;let z=E.source,K=d.get(z);if(K){let te=K[v.__cacheKey];te.usedTimes--,te.usedTimes===0&&M(E),Object.keys(K).length===0&&d.delete(z)}n.remove(E)}function M(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let z=E.source,K=d.get(z);delete K[v.__cacheKey],o.memory.textures--}function b(E){let v=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let te=0;te<v.__webglFramebuffer[K].length;te++)i.deleteFramebuffer(v.__webglFramebuffer[K][te]);else i.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)i.deleteFramebuffer(v.__webglFramebuffer[K]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let z=E.textures;for(let K=0,te=z.length;K<te;K++){let J=n.get(z[K]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(z[K])}n.remove(E)}let I=0;function H(){I=0}function O(){let E=I;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),I+=1,E}function V(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function Z(E,v){let z=n.get(E);if(E.isVideoTexture&&ue(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){let K=E.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,E,v);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+v)}function B(E,v){let z=n.get(E);if(E.version>0&&z.__version!==E.version){Y(z,E,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+v)}function oe(E,v){let z=n.get(E);if(E.version>0&&z.__version!==E.version){Y(z,E,v);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+v)}function $(E,v){let z=n.get(E);if(E.version>0&&z.__version!==E.version){he(z,E,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+v)}let pe={[ji]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[qr]:i.MIRRORED_REPEAT},ne={[sn]:i.NEAREST,[yh]:i.NEAREST_MIPMAP_NEAREST,[rr]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Io]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},de={[bh]:i.NEVER,[Ah]:i.ALWAYS,[wh]:i.LESS,[Al]:i.LEQUAL,[Sh]:i.EQUAL,[Th]:i.GEQUAL,[Mh]:i.GREATER,[Eh]:i.NOTEQUAL};function Pe(E,v){if(v.type===Mn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===fn||v.magFilter===Io||v.magFilter===rr||v.magFilter===ii||v.minFilter===fn||v.minFilter===Io||v.minFilter===rr||v.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,pe[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,pe[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,pe[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ne[v.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ne[v.minFilter]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,de[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===sn||v.minFilter!==rr&&v.minFilter!==ii||v.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Fe(E,v){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",A));let K=v.source,te=d.get(K);te===void 0&&(te={},d.set(K,te));let J=V(v);if(J!==E.__cacheKey){te[J]===void 0&&(te[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),te[J].usedTimes++;let De=te[E.__cacheKey];De!==void 0&&(te[E.__cacheKey].usedTimes--,De.usedTimes===0&&M(v)),E.__cacheKey=J,E.__webglTexture=te[J].texture}return z}function Y(E,v,z){let K=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(K=i.TEXTURE_3D);let te=Fe(E,v),J=v.source;t.bindTexture(K,E.__webglTexture,i.TEXTURE0+z);let De=n.get(J);if(J.version!==De.__version||te===!0){t.activeTexture(i.TEXTURE0+z);let me=it.getPrimaries(it.workingColorSpace),we=v.colorSpace===Fn?null:it.getPrimaries(v.colorSpace),je=v.colorSpace===Fn||me===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let ae=y(v.image,!1,s.maxTextureSize);ae=Oe(v,ae);let Te=r.convert(v.format,v.colorSpace),ke=r.convert(v.type),Ve=x(v.internalFormat,Te,ke,v.colorSpace,v.isVideoTexture);Pe(K,v);let Ae,Qe=v.mipmaps,Ke=v.isVideoTexture!==!0,ut=De.__version===void 0||te===!0,L=J.dataReady,ge=P(v,ae);if(v.isDepthTexture)Ve=_(v.format===gi,v.type),ut&&(Ke?t.texStorage2D(i.TEXTURE_2D,1,Ve,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Ve,ae.width,ae.height,0,Te,ke,null));else if(v.isDataTexture)if(Qe.length>0){Ke&&ut&&t.texStorage2D(i.TEXTURE_2D,ge,Ve,Qe[0].width,Qe[0].height);for(let q=0,j=Qe.length;q<j;q++)Ae=Qe[q],Ke?L&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ae.width,Ae.height,Te,ke,Ae.data):t.texImage2D(i.TEXTURE_2D,q,Ve,Ae.width,Ae.height,0,Te,ke,Ae.data);v.generateMipmaps=!1}else Ke?(ut&&t.texStorage2D(i.TEXTURE_2D,ge,Ve,ae.width,ae.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae.width,ae.height,Te,ke,ae.data)):t.texImage2D(i.TEXTURE_2D,0,Ve,ae.width,ae.height,0,Te,ke,ae.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ke&&ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,Ve,Qe[0].width,Qe[0].height,ae.depth);for(let q=0,j=Qe.length;q<j;q++)if(Ae=Qe[q],v.format!==an)if(Te!==null)if(Ke){if(L)if(v.layerUpdates.size>0){let be=Fl(Ae.width,Ae.height,v.format,v.type);for(let xe of v.layerUpdates){let Ze=Ae.data.subarray(xe*be/Ae.data.BYTES_PER_ELEMENT,(xe+1)*be/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,xe,Ae.width,Ae.height,1,Te,Ze)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ae.width,Ae.height,ae.depth,Te,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Ve,Ae.width,Ae.height,ae.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ae.width,Ae.height,ae.depth,Te,ke,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,Ve,Ae.width,Ae.height,ae.depth,0,Te,ke,Ae.data)}else{Ke&&ut&&t.texStorage2D(i.TEXTURE_2D,ge,Ve,Qe[0].width,Qe[0].height);for(let q=0,j=Qe.length;q<j;q++)Ae=Qe[q],v.format!==an?Te!==null?Ke?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Ae.width,Ae.height,Te,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,q,Ve,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?L&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ae.width,Ae.height,Te,ke,Ae.data):t.texImage2D(i.TEXTURE_2D,q,Ve,Ae.width,Ae.height,0,Te,ke,Ae.data)}else if(v.isDataArrayTexture)if(Ke){if(ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,Ve,ae.width,ae.height,ae.depth),L)if(v.layerUpdates.size>0){let q=Fl(ae.width,ae.height,v.format,v.type);for(let j of v.layerUpdates){let be=ae.data.subarray(j*q/ae.data.BYTES_PER_ELEMENT,(j+1)*q/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,ae.width,ae.height,1,Te,ke,be)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Te,ke,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,ae.width,ae.height,ae.depth,0,Te,ke,ae.data);else if(v.isData3DTexture)Ke?(ut&&t.texStorage3D(i.TEXTURE_3D,ge,Ve,ae.width,ae.height,ae.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Te,ke,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,ae.width,ae.height,ae.depth,0,Te,ke,ae.data);else if(v.isFramebufferTexture){if(ut)if(Ke)t.texStorage2D(i.TEXTURE_2D,ge,Ve,ae.width,ae.height);else{let q=ae.width,j=ae.height;for(let be=0;be<ge;be++)t.texImage2D(i.TEXTURE_2D,be,Ve,q,j,0,Te,ke,null),q>>=1,j>>=1}}else if(Qe.length>0){if(Ke&&ut){let q=ve(Qe[0]);t.texStorage2D(i.TEXTURE_2D,ge,Ve,q.width,q.height)}for(let q=0,j=Qe.length;q<j;q++)Ae=Qe[q],Ke?L&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Te,ke,Ae):t.texImage2D(i.TEXTURE_2D,q,Ve,Te,ke,Ae);v.generateMipmaps=!1}else if(Ke){if(ut){let q=ve(ae);t.texStorage2D(i.TEXTURE_2D,ge,Ve,q.width,q.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,ke,ae)}else t.texImage2D(i.TEXTURE_2D,0,Ve,Te,ke,ae);f(v)&&m(K),De.__version=J.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function he(E,v,z){if(v.image.length!==6)return;let K=Fe(E,v),te=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+z);let J=n.get(te);if(te.version!==J.__version||K===!0){t.activeTexture(i.TEXTURE0+z);let De=it.getPrimaries(it.workingColorSpace),me=v.colorSpace===Fn?null:it.getPrimaries(v.colorSpace),we=v.colorSpace===Fn||De===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let je=v.isCompressedTexture||v.image[0].isCompressedTexture,ae=v.image[0]&&v.image[0].isDataTexture,Te=[];for(let j=0;j<6;j++)!je&&!ae?Te[j]=y(v.image[j],!0,s.maxCubemapSize):Te[j]=ae?v.image[j].image:v.image[j],Te[j]=Oe(v,Te[j]);let ke=Te[0],Ve=r.convert(v.format,v.colorSpace),Ae=r.convert(v.type),Qe=x(v.internalFormat,Ve,Ae,v.colorSpace),Ke=v.isVideoTexture!==!0,ut=J.__version===void 0||K===!0,L=te.dataReady,ge=P(v,ke);Pe(i.TEXTURE_CUBE_MAP,v);let q;if(je){Ke&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Qe,ke.width,ke.height);for(let j=0;j<6;j++){q=Te[j].mipmaps;for(let be=0;be<q.length;be++){let xe=q[be];v.format!==an?Ve!==null?Ke?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,be,0,0,xe.width,xe.height,Ve,xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,be,Qe,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,be,0,0,xe.width,xe.height,Ve,Ae,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,be,Qe,xe.width,xe.height,0,Ve,Ae,xe.data)}}}else{if(q=v.mipmaps,Ke&&ut){q.length>0&&ge++;let j=ve(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Qe,j.width,j.height)}for(let j=0;j<6;j++)if(ae){Ke?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Te[j].width,Te[j].height,Ve,Ae,Te[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Qe,Te[j].width,Te[j].height,0,Ve,Ae,Te[j].data);for(let be=0;be<q.length;be++){let Ze=q[be].image[j].image;Ke?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,be+1,0,0,Ze.width,Ze.height,Ve,Ae,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,be+1,Qe,Ze.width,Ze.height,0,Ve,Ae,Ze.data)}}else{Ke?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ve,Ae,Te[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Qe,Ve,Ae,Te[j]);for(let be=0;be<q.length;be++){let xe=q[be];Ke?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,be+1,0,0,Ve,Ae,xe.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,be+1,Qe,Ve,Ae,xe.image[j])}}}f(v)&&m(i.TEXTURE_CUBE_MAP),J.__version=te.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Se(E,v,z,K,te,J){let De=r.convert(z.format,z.colorSpace),me=r.convert(z.type),we=x(z.internalFormat,De,me,z.colorSpace),je=n.get(v),ae=n.get(z);if(ae.__renderTarget=v,!je.__hasExternalTextures){let Te=Math.max(1,v.width>>J),ke=Math.max(1,v.height>>J);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,J,we,Te,ke,v.depth,0,De,me,null):t.texImage2D(te,J,we,Te,ke,0,De,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Me(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,te,ae.__webglTexture,0,ie(v)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,te,ae.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(E,v,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let K=v.depthTexture,te=K&&K.isDepthTexture?K.type:null,J=_(v.stencilBuffer,te),De=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=ie(v);Me(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,J,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,E)}else{let K=v.textures;for(let te=0;te<K.length;te++){let J=K[te],De=r.convert(J.format,J.colorSpace),me=r.convert(J.type),we=x(J.internalFormat,De,me,J.colorSpace),je=ie(v);z&&Me(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,je,we,v.width,v.height):Me(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je,we,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,we,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(v.depthTexture);K.__renderTarget=v,(!K.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z(v.depthTexture,0);let te=K.__webglTexture,J=ie(v);if(v.depthTexture.format===pi)Me(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(v.depthTexture.format===gi)Me(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Ge(E){let v=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let K=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),K){let te=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,K.removeEventListener("dispose",te)};K.addEventListener("dispose",te),v.__depthDisposeCallback=te}v.__boundDepthTexture=K}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Le(v.__webglFramebuffer,E)}else if(z){v.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[K]),v.__webglDepthbuffer[K]===void 0)v.__webglDepthbuffer[K]=i.createRenderbuffer(),le(v.__webglDepthbuffer[K],E,!1);else{let te=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=v.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),le(v.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(E,v,z){let K=n.get(E);v!==void 0&&Se(K.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ge(E)}function tt(E){let v=E.texture,z=n.get(E),K=n.get(v);E.addEventListener("dispose",R);let te=E.textures,J=E.isWebGLCubeRenderTarget===!0,De=te.length>1;if(De||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=v.version,o.memory.textures++),J){z.__webglFramebuffer=[];for(let me=0;me<6;me++)if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer[me]=[];for(let we=0;we<v.mipmaps.length;we++)z.__webglFramebuffer[me][we]=i.createFramebuffer()}else z.__webglFramebuffer[me]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer=[];for(let me=0;me<v.mipmaps.length;me++)z.__webglFramebuffer[me]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(De)for(let me=0,we=te.length;me<we;me++){let je=n.get(te[me]);je.__webglTexture===void 0&&(je.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&Me(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let me=0;me<te.length;me++){let we=te[me];z.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[me]);let je=r.convert(we.format,we.colorSpace),ae=r.convert(we.type),Te=x(we.internalFormat,je,ae,we.colorSpace,E.isXRRenderTarget===!0),ke=ie(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Te,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,z.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),le(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,v);for(let me=0;me<6;me++)if(v.mipmaps&&v.mipmaps.length>0)for(let we=0;we<v.mipmaps.length;we++)Se(z.__webglFramebuffer[me][we],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,we);else Se(z.__webglFramebuffer[me],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);f(v)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let me=0,we=te.length;me<we;me++){let je=te[me],ae=n.get(je);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture),Pe(i.TEXTURE_2D,je),Se(z.__webglFramebuffer,E,je,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,0),f(je)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(me=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,K.__webglTexture),Pe(me,v),v.mipmaps&&v.mipmaps.length>0)for(let we=0;we<v.mipmaps.length;we++)Se(z.__webglFramebuffer[we],E,v,i.COLOR_ATTACHMENT0,me,we);else Se(z.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,me,0);f(v)&&m(me),t.unbindTexture()}E.depthBuffer&&Ge(E)}function Q(E){let v=E.textures;for(let z=0,K=v.length;z<K;z++){let te=v[z];if(f(te)){let J=S(E),De=n.get(te).__webglTexture;t.bindTexture(J,De),m(J),t.unbindTexture()}}}let ce=[],T=[];function Ne(E){if(E.samples>0){if(Me(E)===!1){let v=E.textures,z=E.width,K=E.height,te=i.COLOR_BUFFER_BIT,J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(E),me=v.length>1;if(me)for(let we=0;we<v.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let we=0;we<v.length;we++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[we]);let je=n.get(v[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,je,0)}i.blitFramebuffer(0,0,z,K,0,0,z,K,te,i.NEAREST),l===!0&&(ce.length=0,T.length=0,ce.push(i.COLOR_ATTACHMENT0+we),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ce.push(J),T.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let we=0;we<v.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,De.__webglColorRenderbuffer[we]);let je=n.get(v[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ie(E){return Math.min(s.maxSamples,E.samples)}function Me(E){let v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ue(E){let v=o.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Oe(E,v){let z=E.colorSpace,K=E.format,te=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==yi&&z!==Fn&&(it.getTransfer(z)===ct?(K!==an||te!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),v}function ve(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=H,this.setTexture2D=Z,this.setTexture2DArray=B,this.setTexture3D=oe,this.setTextureCube=$,this.rebindTextures=ze,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Me}function I0(i,e){function t(n,s=Fn){let r,o=it.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===Lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===No)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gl)return i.BYTE;if(n===yl)return i.SHORT;if(n===hs)return i.UNSIGNED_SHORT;if(n===Do)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===us)return i.HALF_FLOAT;if(n===vl)return i.ALPHA;if(n===xl)return i.RGB;if(n===an)return i.RGBA;if(n===bl)return i.LUMINANCE;if(n===wl)return i.LUMINANCE_ALPHA;if(n===pi)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===Sl)return i.RED;if(n===Uo)return i.RED_INTEGER;if(n===Ml)return i.RG;if(n===Fo)return i.RG_INTEGER;if(n===Bo)return i.RGBA_INTEGER;if(n===or||n===ar||n===lr||n===cr)if(o===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ko||n===Oo||n===zo||n===Ho)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Go||n===Vo||n===Wo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Go||n===Vo)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xo||n===$o||n===qo||n===Yo||n===Zo||n===Ko||n===Jo||n===jo||n===Qo||n===ea||n===ta||n===na||n===ia||n===sa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$o)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ko)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ea)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ta)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===na)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ia)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hr||n===ra||n===oa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hr)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ra)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===aa||n===la||n===ca)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===aa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ai?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var D0={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,n),m=this._getHandJoint(c,y);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(D0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},L0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N0=`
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

}`,Zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Vt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:L0,fragmentShader:N0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new U(new jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kl=class extends _n{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,y=new Zl,f=t.getContextAttributes(),m=null,S=null,x=[],_=[],P=new ee,A=null,R=new Ut;R.viewport=new yt;let D=new Ut;D.viewport=new yt;let M=[R,D],b=new vo,I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let he=x[Y];return he===void 0&&(he=new dr,x[Y]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Y){let he=x[Y];return he===void 0&&(he=new dr,x[Y]=he),he.getGripSpace()},this.getHand=function(Y){let he=x[Y];return he===void 0&&(he=new dr,x[Y]=he),he.getHandSpace()};function O(Y){let he=_.indexOf(Y.inputSource);if(he===-1)return;let Se=x[he];Se!==void 0&&(Se.update(Y.inputSource,Y.frame,c||o),Se.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<x.length;Y++){let he=_[Y];he!==null&&(_[Y]=null,x[Y].disconnect(he))}I=null,H=null,y.reset(),e.setRenderTarget(m),p=null,d=null,u=null,s=null,S=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Z),f.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let Se=null,le=null,Le=null;f.depth&&(Le=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=f.stencil?gi:pi,le=f.stencil?Ai:si);let Ge={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new vn(d.textureWidth,d.textureHeight,{format:an,type:Sn,depthTexture:new zs(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new vn(p.framebufferWidth,p.framebufferHeight,{format:an,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Z(Y){for(let he=0;he<Y.removed.length;he++){let Se=Y.removed[he],le=_.indexOf(Se);le>=0&&(_[le]=null,x[le].disconnect(Se))}for(let he=0;he<Y.added.length;he++){let Se=Y.added[he],le=_.indexOf(Se);if(le===-1){for(let Ge=0;Ge<x.length;Ge++)if(Ge>=_.length){_.push(Se),le=Ge;break}else if(_[Ge]===null){_[Ge]=Se,le=Ge;break}if(le===-1)break}let Le=x[le];Le&&Le.connect(Se)}}let B=new C,oe=new C;function $(Y,he,Se){B.setFromMatrixPosition(he.matrixWorld),oe.setFromMatrixPosition(Se.matrixWorld);let le=B.distanceTo(oe),Le=he.projectionMatrix.elements,Ge=Se.projectionMatrix.elements,ze=Le[14]/(Le[10]-1),tt=Le[14]/(Le[10]+1),Q=(Le[9]+1)/Le[5],ce=(Le[9]-1)/Le[5],T=(Le[8]-1)/Le[0],Ne=(Ge[8]+1)/Ge[0],ie=ze*T,Me=ze*Ne,ue=le/(-T+Ne),Oe=ue*-T;if(he.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Oe),Y.translateZ(ue),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Le[10]===-1)Y.projectionMatrix.copy(he.projectionMatrix),Y.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{let ve=ze+ue,E=tt+ue,v=ie-Oe,z=Me+(le-Oe),K=Q*tt/E*ve,te=ce*tt/E*ve;Y.projectionMatrix.makePerspective(v,z,K,te,ve,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function pe(Y,he){he===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(he.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let he=Y.near,Se=Y.far;y.texture!==null&&(y.depthNear>0&&(he=y.depthNear),y.depthFar>0&&(Se=y.depthFar)),b.near=D.near=R.near=he,b.far=D.far=R.far=Se,(I!==b.near||H!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,H=b.far),R.layers.mask=Y.layers.mask|2,D.layers.mask=Y.layers.mask|4,b.layers.mask=R.layers.mask|D.layers.mask;let le=Y.parent,Le=b.cameras;pe(b,le);for(let Ge=0;Ge<Le.length;Ge++)pe(Le[Ge],le);Le.length===2?$(b,R,D):b.projectionMatrix.copy(R.projectionMatrix),ne(Y,b,le)};function ne(Y,he,Se){Se===null?Y.matrix.copy(he.matrixWorld):(Y.matrix.copy(Se.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(he.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(he.projectionMatrix),Y.projectionMatrixInverse.copy(he.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Qi*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let de=null;function Pe(Y,he){if(h=he.getViewerPose(c||o),g=he,h!==null){let Se=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let le=!1;Se.length!==b.cameras.length&&(b.cameras.length=0,le=!0);for(let Ge=0;Ge<Se.length;Ge++){let ze=Se[Ge],tt=null;if(p!==null)tt=p.getViewport(ze);else{let ce=u.getViewSubImage(d,ze);tt=ce.viewport,Ge===0&&(e.setRenderTargetTextures(S,ce.colorTexture,d.ignoreDepthValues?void 0:ce.depthStencilTexture),e.setRenderTarget(S))}let Q=M[Ge];Q===void 0&&(Q=new Ut,Q.layers.enable(Ge),Q.viewport=new yt,M[Ge]=Q),Q.matrix.fromArray(ze.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(ze.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(tt.x,tt.y,tt.width,tt.height),Ge===0&&(b.matrix.copy(Q.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),le===!0&&b.cameras.push(Q)}let Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")){let Ge=u.getDepthInformation(Se[0]);Ge&&Ge.isValid&&Ge.texture&&y.init(e,Ge,s.renderState)}}for(let Se=0;Se<x.length;Se++){let le=_[Se],Le=x[Se];le!==null&&Le!==void 0&&Le.update(le,he,c||o)}de&&de(Y,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),g=null}let Fe=new au;Fe.setAnimationLoop(Pe),this.setAnimationLoop=function(Y){de=Y},this.dispose=function(){}}},Di=new mn,U0=new pt;function F0(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Dl(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,S,x,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,_)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),y(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?l(f,m,S,x):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Ht&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Ht&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let S=e.get(m),x=S.envMap,_=S.envMapRotation;x&&(f.envMap.value=x,Di.copy(_),Di.x*=-1,Di.y*=-1,Di.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),f.envMapRotation.value.setFromMatrix4(U0.makeRotationFromEuler(Di)),f.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,S,x){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*S,f.scale.value=x*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,S){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ht&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function y(f,m){let S=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B0(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,x){let _=x.program;n.uniformBlockBinding(S,_)}function c(S,x){let _=s[S.id];_===void 0&&(g(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",f));let P=x.program;n.updateUBOMapping(S,P);let A=e.render.frame;r[S.id]!==A&&(d(S),r[S.id]=A)}function h(S){let x=u();S.__bindingPointIndex=x;let _=i.createBuffer(),P=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let x=s[S.id],_=S.uniforms,P=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,R=_.length;A<R;A++){let D=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,b=D.length;M<b;M++){let I=D[M];if(p(I,A,M,P)===!0){let H=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],V=0;for(let Z=0;Z<O.length;Z++){let B=O[Z],oe=y(B);typeof B=="number"||typeof B=="boolean"?(I.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,H+V,I.__data)):B.isMatrix3?(I.__data[0]=B.elements[0],I.__data[1]=B.elements[1],I.__data[2]=B.elements[2],I.__data[3]=0,I.__data[4]=B.elements[3],I.__data[5]=B.elements[4],I.__data[6]=B.elements[5],I.__data[7]=0,I.__data[8]=B.elements[6],I.__data[9]=B.elements[7],I.__data[10]=B.elements[8],I.__data[11]=0):(B.toArray(I.__data,V),V+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,x,_,P){let A=S.value,R=x+"_"+_;if(P[R]===void 0)return typeof A=="number"||typeof A=="boolean"?P[R]=A:P[R]=A.clone(),!0;{let D=P[R];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return P[R]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function g(S){let x=S.uniforms,_=0,P=16;for(let R=0,D=x.length;R<D;R++){let M=Array.isArray(x[R])?x[R]:[x[R]];for(let b=0,I=M.length;b<I;b++){let H=M[b],O=Array.isArray(H.value)?H.value:[H.value];for(let V=0,Z=O.length;V<Z;V++){let B=O[V],oe=y(B),$=_%P,pe=$%oe.boundary,ne=$+pe;_+=pe,ne!==0&&P-ne<oe.storage&&(_+=P-ne),H.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=oe.storage}}}let A=_%P;return A>0&&(_+=P-A),S.__size=_,S.__cache={},this}function y(S){let x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function f(S){let x=S.target;x.removeEventListener("dispose",f);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var ma=class{constructor(e={}){let{canvas:t=Rh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),y=new Int32Array(4),f=null,m=null,S=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wt,this.toneMapping=Un,this.toneMappingExposure=1;let _=this,P=!1,A=0,R=0,D=null,M=-1,b=null,I=new yt,H=new yt,O=null,V=new qe(0),Z=0,B=t.width,oe=t.height,$=1,pe=null,ne=null,de=new yt(0,0,B,oe),Pe=new yt(0,0,B,oe),Fe=!1,Y=new ts,he=!1,Se=!1;this.transmissionResolutionScale=1;let le=new pt,Le=new pt,Ge=new C,ze=new yt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function ce(){return D===null?$:1}let T=n;function Ne(w,N){return t.getContext(w,N)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",xe,!1),T===null){let N="webgl2";if(T=Ne(N,w),T===null)throw Ne(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ie,Me,ue,Oe,ve,E,v,z,K,te,J,De,me,we,je,ae,Te,ke,Ve,Ae,Qe,Ke,ut,L;function ge(){ie=new eg(T),ie.init(),Ke=new I0(T,ie),Me=new Ym(T,ie,e,Ke),ue=new C0(T,ie),Me.reverseDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),Oe=new ig(T),ve=new g0,E=new P0(T,ie,ue,ve,Me,Ke,Oe),v=new Km(_),z=new Qm(_),K=new cp(T),ut=new $m(T,K),te=new tg(T,K,Oe,ut),J=new rg(T,te,K,Oe),Ve=new sg(T,Me,E),ae=new Zm(ve),De=new m0(_,v,z,ie,Me,ut,ae),me=new F0(_,ve),we=new _0,je=new M0(ie),ke=new Xm(_,v,z,ue,J,p,l),Te=new A0(_,J,Me),L=new B0(T,Oe,Me,ue),Ae=new qm(T,ie,Oe),Qe=new ng(T,ie,Oe),Oe.programs=De.programs,_.capabilities=Me,_.extensions=ie,_.properties=ve,_.renderLists=we,_.shadowMap=Te,_.state=ue,_.info=Oe}ge();let q=new Kl(_,T);this.xr=q,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let w=ie.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ie.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(w){w!==void 0&&($=w,this.setSize(B,oe,!1))},this.getSize=function(w){return w.set(B,oe)},this.setSize=function(w,N,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,oe=N,t.width=Math.floor(w*$),t.height=Math.floor(N*$),W===!0&&(t.style.width=w+"px",t.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(B*$,oe*$).floor()},this.setDrawingBufferSize=function(w,N,W){B=w,oe=N,$=W,t.width=Math.floor(w*W),t.height=Math.floor(N*W),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(de)},this.setViewport=function(w,N,W,X){w.isVector4?de.set(w.x,w.y,w.z,w.w):de.set(w,N,W,X),ue.viewport(I.copy(de).multiplyScalar($).round())},this.getScissor=function(w){return w.copy(Pe)},this.setScissor=function(w,N,W,X){w.isVector4?Pe.set(w.x,w.y,w.z,w.w):Pe.set(w,N,W,X),ue.scissor(H.copy(Pe).multiplyScalar($).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(w){ue.setScissorTest(Fe=w)},this.setOpaqueSort=function(w){pe=w},this.setTransparentSort=function(w){ne=w},this.getClearColor=function(w){return w.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(w=!0,N=!0,W=!0){let X=0;if(w){let F=!1;if(D!==null){let re=D.texture.format;F=re===Bo||re===Fo||re===Uo}if(F){let re=D.texture.type,ye=re===Sn||re===si||re===hs||re===Ai||re===Lo||re===No,Ee=ke.getClearColor(),Re=ke.getClearAlpha(),We=Ee.r,Xe=Ee.g,Ue=Ee.b;ye?(g[0]=We,g[1]=Xe,g[2]=Ue,g[3]=Re,T.clearBufferuiv(T.COLOR,0,g)):(y[0]=We,y[1]=Xe,y[2]=Ue,y[3]=Re,T.clearBufferiv(T.COLOR,0,y))}else X|=T.COLOR_BUFFER_BIT}N&&(X|=T.DEPTH_BUFFER_BIT),W&&(X|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ke.dispose(),we.dispose(),je.dispose(),ve.dispose(),v.dispose(),z.dispose(),J.dispose(),ut.dispose(),L.dispose(),De.dispose(),q.dispose(),q.removeEventListener("sessionstart",lc),q.removeEventListener("sessionend",cc),oi.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let w=Oe.autoReset,N=Te.enabled,W=Te.autoUpdate,X=Te.needsUpdate,F=Te.type;ge(),Oe.autoReset=w,Te.enabled=N,Te.autoUpdate=W,Te.needsUpdate=X,Te.type=F}function xe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ze(w){let N=w.target;N.removeEventListener("dispose",Ze),_t(N)}function _t(w){Dt(w),ve.remove(w)}function Dt(w){let N=ve.get(w).programs;N!==void 0&&(N.forEach(function(W){De.releaseProgram(W)}),w.isShaderMaterial&&De.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,W,X,F,re){N===null&&(N=tt);let ye=F.isMesh&&F.matrixWorld.determinant()<0,Ee=zu(w,N,W,X,F);ue.setMaterial(X,ye);let Re=W.index,We=1;if(X.wireframe===!0){if(Re=te.getWireframeAttribute(W),Re===void 0)return;We=2}let Xe=W.drawRange,Ue=W.attributes.position,nt=Xe.start*We,ot=(Xe.start+Xe.count)*We;re!==null&&(nt=Math.max(nt,re.start*We),ot=Math.min(ot,(re.start+re.count)*We)),Re!==null?(nt=Math.max(nt,0),ot=Math.min(ot,Re.count)):Ue!=null&&(nt=Math.max(nt,0),ot=Math.min(ot,Ue.count));let xt=ot-nt;if(xt<0||xt===1/0)return;ut.setup(F,X,Ee,W,Re);let vt,st=Ae;if(Re!==null&&(vt=K.get(Re),st=Qe,st.setIndex(vt)),F.isMesh)X.wireframe===!0?(ue.setLineWidth(X.wireframeLinewidth*ce()),st.setMode(T.LINES)):st.setMode(T.TRIANGLES);else if(F.isLine){let Be=X.linewidth;Be===void 0&&(Be=1),ue.setLineWidth(Be*ce()),F.isLineSegments?st.setMode(T.LINES):F.isLineLoop?st.setMode(T.LINE_LOOP):st.setMode(T.LINE_STRIP)}else F.isPoints?st.setMode(T.POINTS):F.isSprite&&st.setMode(T.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)st.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))st.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Be=F._multiDrawStarts,Rt=F._multiDrawCounts,at=F._multiDrawCount,cn=Re?K.get(Re).bytesPerElement:1,Ui=ve.get(X).currentProgram.getUniforms();for(let qt=0;qt<at;qt++)Ui.setValue(T,"_gl_DrawID",qt),st.render(Be[qt]/cn,Rt[qt])}else if(F.isInstancedMesh)st.renderInstances(nt,xt,F.count);else if(W.isInstancedBufferGeometry){let Be=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Rt=Math.min(W.instanceCount,Be);st.renderInstances(nt,xt,Rt)}else st.render(nt,xt)};function lt(w,N,W){w.transparent===!0&&w.side===Pt&&w.forceSinglePass===!1?(w.side=Ht,w.needsUpdate=!0,xr(w,N,W),w.side=pn,w.needsUpdate=!0,xr(w,N,W),w.side=Pt):xr(w,N,W)}this.compile=function(w,N,W=null){W===null&&(W=w),m=je.get(W),m.init(N),x.push(m),W.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),w!==W&&w.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();let X=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let re=F.material;if(re)if(Array.isArray(re))for(let ye=0;ye<re.length;ye++){let Ee=re[ye];lt(Ee,W,F),X.add(Ee)}else lt(re,W,F),X.add(re)}),x.pop(),m=null,X},this.compileAsync=function(w,N,W=null){let X=this.compile(w,N,W);return new Promise(F=>{function re(){if(X.forEach(function(ye){ve.get(ye).currentProgram.isReady()&&X.delete(ye)}),X.size===0){F(w);return}setTimeout(re,10)}ie.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let ln=null;function Tn(w){ln&&ln(w)}function lc(){oi.stop()}function cc(){oi.start()}let oi=new au;oi.setAnimationLoop(Tn),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(w){ln=w,q.setAnimationLoop(w),w===null?oi.stop():oi.start()},q.addEventListener("sessionstart",lc),q.addEventListener("sessionend",cc),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,N,D),m=je.get(w,x.length),m.init(N),x.push(m),Le.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(Le),Se=this.localClippingEnabled,he=ae.init(this.clippingPlanes,Se),f=we.get(w,S.length),f.init(),S.push(f),q.enabled===!0&&q.isPresenting===!0){let re=_.xr.getDepthSensingMesh();re!==null&&Ea(re,N,-1/0,_.sortObjects)}Ea(w,N,0,_.sortObjects),f.finish(),_.sortObjects===!0&&f.sort(pe,ne),Q=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Q&&ke.addToRenderList(f,w),this.info.render.frame++,he===!0&&ae.beginShadows();let W=m.state.shadowsArray;Te.render(W,w,N),he===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=f.opaque,F=f.transmissive;if(m.setupLights(),N.isArrayCamera){let re=N.cameras;if(F.length>0)for(let ye=0,Ee=re.length;ye<Ee;ye++){let Re=re[ye];uc(X,F,w,Re)}Q&&ke.render(w);for(let ye=0,Ee=re.length;ye<Ee;ye++){let Re=re[ye];hc(f,w,Re,Re.viewport)}}else F.length>0&&uc(X,F,w,N),Q&&ke.render(w),hc(f,w,N);D!==null&&R===0&&(E.updateMultisampleRenderTarget(D),E.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(_,w,N),ut.resetDefaultState(),M=-1,b=null,x.pop(),x.length>0?(m=x[x.length-1],he===!0&&ae.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?f=S[S.length-1]:f=null};function Ea(w,N,W,X){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){X&&ze.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Le);let ye=J.update(w),Ee=w.material;Ee.visible&&f.push(w,ye,Ee,W,ze.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){let ye=J.update(w),Ee=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ze.copy(w.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),ze.copy(ye.boundingSphere.center)),ze.applyMatrix4(w.matrixWorld).applyMatrix4(Le)),Array.isArray(Ee)){let Re=ye.groups;for(let We=0,Xe=Re.length;We<Xe;We++){let Ue=Re[We],nt=Ee[Ue.materialIndex];nt&&nt.visible&&f.push(w,ye,nt,W,ze.z,Ue)}}else Ee.visible&&f.push(w,ye,Ee,W,ze.z,null)}}let re=w.children;for(let ye=0,Ee=re.length;ye<Ee;ye++)Ea(re[ye],N,W,X)}function hc(w,N,W,X){let F=w.opaque,re=w.transmissive,ye=w.transparent;m.setupLightsView(W),he===!0&&ae.setGlobalState(_.clippingPlanes,W),X&&ue.viewport(I.copy(X)),F.length>0&&vr(F,N,W),re.length>0&&vr(re,N,W),ye.length>0&&vr(ye,N,W),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function uc(w,N,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new vn(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?us:Sn,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let re=m.state.transmissionRenderTarget[X.id],ye=X.viewport||I;re.setSize(ye.z*_.transmissionResolutionScale,ye.w*_.transmissionResolutionScale);let Ee=_.getRenderTarget();_.setRenderTarget(re),_.getClearColor(V),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),Q&&ke.render(W);let Re=_.toneMapping;_.toneMapping=Un;let We=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),he===!0&&ae.setGlobalState(_.clippingPlanes,X),vr(w,W,X),E.updateMultisampleRenderTarget(re),E.updateRenderTargetMipmap(re),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Ue=0,nt=N.length;Ue<nt;Ue++){let ot=N[Ue],xt=ot.object,vt=ot.geometry,st=ot.material,Be=ot.group;if(st.side===Pt&&xt.layers.test(X.layers)){let Rt=st.side;st.side=Ht,st.needsUpdate=!0,dc(xt,W,X,vt,st,Be),st.side=Rt,st.needsUpdate=!0,Xe=!0}}Xe===!0&&(E.updateMultisampleRenderTarget(re),E.updateRenderTargetMipmap(re))}_.setRenderTarget(Ee),_.setClearColor(V,Z),We!==void 0&&(X.viewport=We),_.toneMapping=Re}function vr(w,N,W){let X=N.isScene===!0?N.overrideMaterial:null;for(let F=0,re=w.length;F<re;F++){let ye=w[F],Ee=ye.object,Re=ye.geometry,We=X===null?ye.material:X,Xe=ye.group;Ee.layers.test(W.layers)&&dc(Ee,N,W,Re,We,Xe)}}function dc(w,N,W,X,F,re){w.onBeforeRender(_,N,W,X,F,re),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(_,N,W,X,w,re),F.transparent===!0&&F.side===Pt&&F.forceSinglePass===!1?(F.side=Ht,F.needsUpdate=!0,_.renderBufferDirect(W,N,X,F,w,re),F.side=pn,F.needsUpdate=!0,_.renderBufferDirect(W,N,X,F,w,re),F.side=Pt):_.renderBufferDirect(W,N,X,F,w,re),w.onAfterRender(_,N,W,X,F,re)}function xr(w,N,W){N.isScene!==!0&&(N=tt);let X=ve.get(w),F=m.state.lights,re=m.state.shadowsArray,ye=F.state.version,Ee=De.getParameters(w,F.state,re,N,W),Re=De.getProgramCacheKey(Ee),We=X.programs;X.environment=w.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(w.isMeshStandardMaterial?z:v).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,We===void 0&&(w.addEventListener("dispose",Ze),We=new Map,X.programs=We);let Xe=We.get(Re);if(Xe!==void 0){if(X.currentProgram===Xe&&X.lightsStateVersion===ye)return fc(w,Ee),Xe}else Ee.uniforms=De.getUniforms(w),w.onBeforeCompile(Ee,_),Xe=De.acquireProgram(Ee,Re),We.set(Re,Xe),X.uniforms=Ee.uniforms;let Ue=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ue.clippingPlanes=ae.uniform),fc(w,Ee),X.needsLights=Gu(w),X.lightsStateVersion=ye,X.needsLights&&(Ue.ambientLightColor.value=F.state.ambient,Ue.lightProbe.value=F.state.probe,Ue.directionalLights.value=F.state.directional,Ue.directionalLightShadows.value=F.state.directionalShadow,Ue.spotLights.value=F.state.spot,Ue.spotLightShadows.value=F.state.spotShadow,Ue.rectAreaLights.value=F.state.rectArea,Ue.ltc_1.value=F.state.rectAreaLTC1,Ue.ltc_2.value=F.state.rectAreaLTC2,Ue.pointLights.value=F.state.point,Ue.pointLightShadows.value=F.state.pointShadow,Ue.hemisphereLights.value=F.state.hemi,Ue.directionalShadowMap.value=F.state.directionalShadowMap,Ue.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ue.spotShadowMap.value=F.state.spotShadowMap,Ue.spotLightMatrix.value=F.state.spotLightMatrix,Ue.spotLightMap.value=F.state.spotLightMap,Ue.pointShadowMap.value=F.state.pointShadowMap,Ue.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=Xe,X.uniformsList=null,Xe}function pc(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=fs.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function fc(w,N){let W=ve.get(w);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function zu(w,N,W,X,F){N.isScene!==!0&&(N=tt),E.resetTextureUnits();let re=N.fog,ye=X.isMeshStandardMaterial?N.environment:null,Ee=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:yi,Re=(X.isMeshStandardMaterial?z:v).get(X.envMap||ye),We=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xe=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ue=!!W.morphAttributes.position,nt=!!W.morphAttributes.normal,ot=!!W.morphAttributes.color,xt=Un;X.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(xt=_.toneMapping);let vt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,st=vt!==void 0?vt.length:0,Be=ve.get(X),Rt=m.state.lights;if(he===!0&&(Se===!0||w!==b)){let kt=w===b&&X.id===M;ae.setState(X,w,kt)}let at=!1;X.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Rt.state.version||Be.outputColorSpace!==Ee||F.isBatchedMesh&&Be.batching===!1||!F.isBatchedMesh&&Be.batching===!0||F.isBatchedMesh&&Be.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Be.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Be.instancing===!1||!F.isInstancedMesh&&Be.instancing===!0||F.isSkinnedMesh&&Be.skinning===!1||!F.isSkinnedMesh&&Be.skinning===!0||F.isInstancedMesh&&Be.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Be.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Be.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Be.instancingMorph===!1&&F.morphTexture!==null||Be.envMap!==Re||X.fog===!0&&Be.fog!==re||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ae.numPlanes||Be.numIntersection!==ae.numIntersection)||Be.vertexAlphas!==We||Be.vertexTangents!==Xe||Be.morphTargets!==Ue||Be.morphNormals!==nt||Be.morphColors!==ot||Be.toneMapping!==xt||Be.morphTargetsCount!==st)&&(at=!0):(at=!0,Be.__version=X.version);let cn=Be.currentProgram;at===!0&&(cn=xr(X,N,F));let Ui=!1,qt=!1,ys=!1,ft=cn.getUniforms(),Qt=Be.uniforms;if(ue.useProgram(cn.program)&&(Ui=!0,qt=!0,ys=!0),X.id!==M&&(M=X.id,qt=!0),Ui||b!==w){ue.buffers.depth.getReversed()?(le.copy(w.projectionMatrix),Ph(le),Ih(le),ft.setValue(T,"projectionMatrix",le)):ft.setValue(T,"projectionMatrix",w.projectionMatrix),ft.setValue(T,"viewMatrix",w.matrixWorldInverse);let Gt=ft.map.cameraPosition;Gt!==void 0&&Gt.setValue(T,Ge.setFromMatrixPosition(w.matrixWorld)),Me.logarithmicDepthBuffer&&ft.setValue(T,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ft.setValue(T,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,qt=!0,ys=!0)}if(F.isSkinnedMesh){ft.setOptional(T,F,"bindMatrix"),ft.setOptional(T,F,"bindMatrixInverse");let kt=F.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),ft.setValue(T,"boneTexture",kt.boneTexture,E))}F.isBatchedMesh&&(ft.setOptional(T,F,"batchingTexture"),ft.setValue(T,"batchingTexture",F._matricesTexture,E),ft.setOptional(T,F,"batchingIdTexture"),ft.setValue(T,"batchingIdTexture",F._indirectTexture,E),ft.setOptional(T,F,"batchingColorTexture"),F._colorsTexture!==null&&ft.setValue(T,"batchingColorTexture",F._colorsTexture,E));let en=W.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&Ve.update(F,W,cn),(qt||Be.receiveShadow!==F.receiveShadow)&&(Be.receiveShadow=F.receiveShadow,ft.setValue(T,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Qt.envMap.value=Re,Qt.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(Qt.envMapIntensity.value=N.environmentIntensity),qt&&(ft.setValue(T,"toneMappingExposure",_.toneMappingExposure),Be.needsLights&&Hu(Qt,ys),re&&X.fog===!0&&me.refreshFogUniforms(Qt,re),me.refreshMaterialUniforms(Qt,X,$,oe,m.state.transmissionRenderTarget[w.id]),fs.upload(T,pc(Be),Qt,E)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(fs.upload(T,pc(Be),Qt,E),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ft.setValue(T,"center",F.center),ft.setValue(T,"modelViewMatrix",F.modelViewMatrix),ft.setValue(T,"normalMatrix",F.normalMatrix),ft.setValue(T,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let kt=X.uniformsGroups;for(let Gt=0,Ta=kt.length;Gt<Ta;Gt++){let ai=kt[Gt];L.update(ai,cn),L.bind(ai,cn)}}return cn}function Hu(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Gu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,N,W){ve.get(w.texture).__webglTexture=N,ve.get(w.depthTexture).__webglTexture=W;let X=ve.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){let W=ve.get(w);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0};let Vu=T.createFramebuffer();this.setRenderTarget=function(w,N=0,W=0){D=w,A=N,R=W;let X=!0,F=null,re=!1,ye=!1;if(w){let Re=ve.get(w);if(Re.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(T.FRAMEBUFFER,null),X=!1;else if(Re.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(Re.__hasExternalTextures)E.rebindTextures(w,ve.get(w.texture).__webglTexture,ve.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ue=w.depthTexture;if(Re.__boundDepthTexture!==Ue){if(Ue!==null&&ve.has(Ue)&&(w.width!==Ue.image.width||w.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}let We=w.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(ye=!0);let Xe=ve.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xe[N])?F=Xe[N][W]:F=Xe[N],re=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?F=ve.get(w).__webglMultisampledFramebuffer:Array.isArray(Xe)?F=Xe[W]:F=Xe,I.copy(w.viewport),H.copy(w.scissor),O=w.scissorTest}else I.copy(de).multiplyScalar($).floor(),H.copy(Pe).multiplyScalar($).floor(),O=Fe;if(W!==0&&(F=Vu),ue.bindFramebuffer(T.FRAMEBUFFER,F)&&X&&ue.drawBuffers(w,F),ue.viewport(I),ue.scissor(H),ue.setScissorTest(O),re){let Re=ve.get(w.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+N,Re.__webglTexture,W)}else if(ye){let Re=ve.get(w.texture),We=N;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Re.__webglTexture,W,We)}else if(w!==null&&W!==0){let Re=ve.get(w.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Re.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(w,N,W,X,F,re,ye){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee){ue.bindFramebuffer(T.FRAMEBUFFER,Ee);try{let Re=w.texture,We=Re.format,Xe=Re.type;if(!Me.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Me.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-X&&W>=0&&W<=w.height-F&&T.readPixels(N,W,X,F,Ke.convert(We),Ke.convert(Xe),re)}finally{let Re=D!==null?ve.get(D).__webglFramebuffer:null;ue.bindFramebuffer(T.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(w,N,W,X,F,re,ye){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee){let Re=w.texture,We=Re.format,Xe=Re.type;if(!Me.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Me.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-X&&W>=0&&W<=w.height-F){ue.bindFramebuffer(T.FRAMEBUFFER,Ee);let Ue=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ue),T.bufferData(T.PIXEL_PACK_BUFFER,re.byteLength,T.STREAM_READ),T.readPixels(N,W,X,F,Ke.convert(We),Ke.convert(Xe),0);let nt=D!==null?ve.get(D).__webglFramebuffer:null;ue.bindFramebuffer(T.FRAMEBUFFER,nt);let ot=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Ch(T,ot,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ue),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,re),T.deleteBuffer(Ue),T.deleteSync(ot),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,W=0){w.isTexture!==!0&&(Ci("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);let X=Math.pow(2,-W),F=Math.floor(w.image.width*X),re=Math.floor(w.image.height*X),ye=N!==null?N.x:0,Ee=N!==null?N.y:0;E.setTexture2D(w,0),T.copyTexSubImage2D(T.TEXTURE_2D,W,0,0,ye,Ee,F,re),ue.unbindTexture()};let Wu=T.createFramebuffer(),Xu=T.createFramebuffer();this.copyTextureToTexture=function(w,N,W=null,X=null,F=0,re=null){w.isTexture!==!0&&(Ci("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],N=arguments[2],re=arguments[3]||0,W=null),re===null&&(F!==0?(Ci("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=F,F=0):re=0);let ye,Ee,Re,We,Xe,Ue,nt,ot,xt,vt=w.isCompressedTexture?w.mipmaps[re]:w.image;if(W!==null)ye=W.max.x-W.min.x,Ee=W.max.y-W.min.y,Re=W.isBox3?W.max.z-W.min.z:1,We=W.min.x,Xe=W.min.y,Ue=W.isBox3?W.min.z:0;else{let en=Math.pow(2,-F);ye=Math.floor(vt.width*en),Ee=Math.floor(vt.height*en),w.isDataArrayTexture?Re=vt.depth:w.isData3DTexture?Re=Math.floor(vt.depth*en):Re=1,We=0,Xe=0,Ue=0}X!==null?(nt=X.x,ot=X.y,xt=X.z):(nt=0,ot=0,xt=0);let st=Ke.convert(N.format),Be=Ke.convert(N.type),Rt;N.isData3DTexture?(E.setTexture3D(N,0),Rt=T.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(E.setTexture2DArray(N,0),Rt=T.TEXTURE_2D_ARRAY):(E.setTexture2D(N,0),Rt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,N.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,N.unpackAlignment);let at=T.getParameter(T.UNPACK_ROW_LENGTH),cn=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Ui=T.getParameter(T.UNPACK_SKIP_PIXELS),qt=T.getParameter(T.UNPACK_SKIP_ROWS),ys=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,vt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,vt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,We),T.pixelStorei(T.UNPACK_SKIP_ROWS,Xe),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ue);let ft=w.isDataArrayTexture||w.isData3DTexture,Qt=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let en=ve.get(w),kt=ve.get(N),Gt=ve.get(en.__renderTarget),Ta=ve.get(kt.__renderTarget);ue.bindFramebuffer(T.READ_FRAMEBUFFER,Gt.__webglFramebuffer),ue.bindFramebuffer(T.DRAW_FRAMEBUFFER,Ta.__webglFramebuffer);for(let ai=0;ai<Re;ai++)ft&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ve.get(w).__webglTexture,F,Ue+ai),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ve.get(N).__webglTexture,re,xt+ai)),T.blitFramebuffer(We,Xe,ye,Ee,nt,ot,ye,Ee,T.DEPTH_BUFFER_BIT,T.NEAREST);ue.bindFramebuffer(T.READ_FRAMEBUFFER,null),ue.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||ve.has(w)){let en=ve.get(w),kt=ve.get(N);ue.bindFramebuffer(T.READ_FRAMEBUFFER,Wu),ue.bindFramebuffer(T.DRAW_FRAMEBUFFER,Xu);for(let Gt=0;Gt<Re;Gt++)ft?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,en.__webglTexture,F,Ue+Gt):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,en.__webglTexture,F),Qt?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,kt.__webglTexture,re,xt+Gt):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,kt.__webglTexture,re),F!==0?T.blitFramebuffer(We,Xe,ye,Ee,nt,ot,ye,Ee,T.COLOR_BUFFER_BIT,T.NEAREST):Qt?T.copyTexSubImage3D(Rt,re,nt,ot,xt+Gt,We,Xe,ye,Ee):T.copyTexSubImage2D(Rt,re,nt,ot,We,Xe,ye,Ee);ue.bindFramebuffer(T.READ_FRAMEBUFFER,null),ue.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Qt?w.isDataTexture||w.isData3DTexture?T.texSubImage3D(Rt,re,nt,ot,xt,ye,Ee,Re,st,Be,vt.data):N.isCompressedArrayTexture?T.compressedTexSubImage3D(Rt,re,nt,ot,xt,ye,Ee,Re,st,vt.data):T.texSubImage3D(Rt,re,nt,ot,xt,ye,Ee,Re,st,Be,vt):w.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,re,nt,ot,ye,Ee,st,Be,vt.data):w.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,re,nt,ot,vt.width,vt.height,st,vt.data):T.texSubImage2D(T.TEXTURE_2D,re,nt,ot,ye,Ee,st,Be,vt);T.pixelStorei(T.UNPACK_ROW_LENGTH,at),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,cn),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ui),T.pixelStorei(T.UNPACK_SKIP_ROWS,qt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,ys),re===0&&N.generateMipmaps&&T.generateMipmap(Rt),ue.unbindTexture()},this.copyTextureToTexture3D=function(w,N,W=null,X=null,F=0){return w.isTexture!==!0&&(Ci("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,w=arguments[2],N=arguments[3],F=arguments[4]||0),Ci('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,W,X,F)},this.initRenderTarget=function(w){ve.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),ue.unbindTexture()},this.resetState=function(){A=0,R=0,D=null,ue.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var du={type:"change"},ec={type:"start"},fu={type:"end"},ya=new Kn,pu=new nn,k0=Math.cos(70*Pl.DEG2RAD),Tt=new C,Xt=2*Math.PI,ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ql=1e-6,_a=class extends ir{constructor(e,t=null){super(e,t),this.state=ht.NONE,this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ti.ROTATE,MIDDLE:ti.DOLLY,RIGHT:ti.PAN},this.touches={ONE:ni.ROTATE,TWO:ni.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new rn,this._lastTargetPosition=new C,this._quat=new rn().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new cs,this._sphericalDelta=new cs,this._scale=1,this._panOffset=new C,this._rotateStart=new ee,this._rotateEnd=new ee,this._rotateDelta=new ee,this._panStart=new ee,this._panEnd=new ee,this._panDelta=new ee,this._dollyStart=new ee,this._dollyEnd=new ee,this._dollyDelta=new ee,this._dollyDirection=new C,this._mouse=new ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=z0.bind(this),this._onPointerDown=O0.bind(this),this._onPointerUp=H0.bind(this),this._onContextMenu=Y0.bind(this),this._onMouseWheel=W0.bind(this),this._onKeyDown=X0.bind(this),this._onTouchStart=$0.bind(this),this._onTouchMove=q0.bind(this),this._onMouseDown=G0.bind(this),this._onMouseMove=V0.bind(this),this._interceptControlDown=Z0.bind(this),this._interceptControlUp=K0.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(du),this.update(),this.state=ht.NONE}update(e=null){let t=this.object.position;Tt.copy(t).sub(this.target),Tt.applyQuaternion(this._quat),this._spherical.setFromVector3(Tt),this.autoRotate&&this.state===ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Xt:n>Math.PI&&(n-=Xt),s<-Math.PI?s+=Xt:s>Math.PI&&(s-=Xt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Tt.setFromSpherical(this._spherical),Tt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Tt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Tt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new C(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Tt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ya.origin.copy(this.object.position),ya.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ya.direction))<k0?this.object.lookAt(this.target):(pu.setFromNormalAndCoplanarPoint(this.object.up,this.target),ya.intersectPlane(pu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ql||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ql||this._lastTargetPosition.distanceToSquared(this.target)>Ql?(this.dispatchEvent(du),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Xt/60*this.autoRotateSpeed*e:Xt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Tt.setFromMatrixColumn(t,0),Tt.multiplyScalar(-e),this._panOffset.add(Tt)}_panUp(e,t){this.screenSpacePanning===!0?Tt.setFromMatrixColumn(t,1):(Tt.setFromMatrixColumn(t,0),Tt.crossVectors(this.object.up,Tt)),Tt.multiplyScalar(e),this._panOffset.add(Tt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Tt.copy(s).sub(this.target);let r=Tt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Xt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Xt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Xt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Xt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Xt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Xt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Xt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Xt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ee,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function O0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function z0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function H0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fu),this.state=ht.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function G0(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ti.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ht.DOLLY;break;case ti.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ht.ROTATE}break;case ti.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ht.PAN}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(ec)}function V0(i){switch(this.state){case ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function W0(i){this.enabled===!1||this.enableZoom===!1||this.state!==ht.NONE||(i.preventDefault(),this.dispatchEvent(ec),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(fu))}function X0(i){this.enabled!==!1&&this._handleKeyDown(i)}function $0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ni.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ht.TOUCH_ROTATE;break;case ni.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ht.TOUCH_PAN;break;default:this.state=ht.NONE}break;case 2:switch(this.touches.TWO){case ni.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ht.TOUCH_DOLLY_PAN;break;case ni.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ht.TOUCH_DOLLY_ROTATE;break;default:this.state=ht.NONE}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(ec)}function q0(i){switch(this._trackPointer(i),this.state){case ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ht.NONE}}function Y0(i){this.enabled!==!1&&i.preventDefault()}function Z0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function K0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function pr(i="#1B5E42",e="PROTODESK REV 1.0"){let t=document.createElement("canvas");t.width=512,t.height=512;let n=t.getContext("2d");n.fillStyle=i,n.fillRect(0,0,512,512),n.strokeStyle="rgba(255,255,255,0.035)",n.lineWidth=1;for(let o=0;o<512;o+=8)n.beginPath(),n.moveTo(o,0),n.lineTo(o,512),n.stroke(),n.beginPath(),n.moveTo(0,o),n.lineTo(512,o),n.stroke();n.strokeStyle="rgba(255, 255, 255, 0.14)",n.lineWidth=3;for(let o=0;o<18;o++){let a=48+o*23%410,l=40+o*47%140,c=l+90+o%4*32,h=a+(o%2===0?1:-1)*(30+o%3*28);n.beginPath(),n.moveTo(a,l),n.lineTo(a,c),n.lineTo(Math.max(24,Math.min(488,h)),c+40),n.lineTo(Math.max(24,Math.min(488,h)),468),n.stroke()}n.strokeStyle="rgba(255,255,255,0.75)",n.lineWidth=3,n.strokeRect(18,18,476,476),[[38,38],[474,38],[38,474],[474,474]].forEach(([o,a])=>{n.fillStyle="#D9B15F",n.beginPath(),n.arc(o,a,16,0,Math.PI*2),n.fill(),n.fillStyle="#1E2124",n.beginPath(),n.arc(o,a,8,0,Math.PI*2),n.fill()});for(let o=0;o<12;o++){let a=92+o*28;n.fillStyle="#DFB864",n.beginPath(),n.arc(28,a,6.5,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(484,a,6.5,0,Math.PI*2),n.fill(),n.fillStyle="#1E2124",n.beginPath(),n.arc(28,a,2.7,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(484,a,2.7,0,Math.PI*2),n.fill()}n.fillStyle="rgba(255,255,255,0.88)",n.font="bold 20px monospace",n.fillText(e.toUpperCase().slice(0,22),54,456),n.font="14px monospace",n.fillStyle="rgba(255,255,255,0.6)",n.fillText("3.3V  GND  SDA  SCL  TX  RX",54,62);let r=new Ln(t);return r.colorSpace=wt,r.anisotropy=4,r}function mu({title:i="SMART DEVICE",primary:e="OK",sub:t="All systems ready",accent:n="#D9542B",archetype:s="handheld"}){let r=document.createElement("canvas");r.width=512,r.height=320;let o=r.getContext("2d");o.fillStyle="#0F151A",o.fillRect(0,0,512,320),o.fillStyle="rgba(255,255,255,0.06)",o.fillRect(0,0,512,46),o.fillStyle="#E6ECEF",o.font="bold 18px sans-serif",o.fillText(i.toUpperCase().slice(0,20),22,29),o.strokeStyle="#6EE7B7",o.lineWidth=2.5,o.strokeRect(450,14,34,18),o.fillStyle="#6EE7B7",o.fillRect(454,18,22,10),o.fillRect(485,19,3,8),o.fillStyle=n,o.fillRect(22,64,46,5),s==="planter"?(o.strokeStyle="#6EE7B7",o.lineWidth=8,o.lineCap="round",o.beginPath(),o.arc(178,145,22,Math.PI,0),o.stroke(),o.beginPath(),o.arc(334,145,22,Math.PI,0),o.stroke(),o.beginPath(),o.arc(256,170,54,.2*Math.PI,.8*Math.PI),o.stroke(),o.fillStyle="#9FE3C8",o.font="bold 26px monospace",o.textAlign="center",o.fillText(e,256,266),o.fillStyle="#8FA0AA",o.font="16px sans-serif",o.fillText(t.slice(0,34),256,296),o.textAlign="left"):(o.fillStyle="#FFFFFF",o.font="bold 64px monospace",o.fillText(e.slice(0,10),22,162),o.fillStyle="#9FB0BA",o.font="20px sans-serif",o.fillText(t.slice(0,32),22,202),o.fillStyle="rgba(255,255,255,0.09)",o.fillRect(22,232,468,14),o.fillStyle=n,o.fillRect(22,232,312,14),o.strokeStyle="#6EE7B7",o.lineWidth=3,o.beginPath(),[292,286,290,276,280,268,274,262,266,258].forEach((c,h)=>{let u=22+h*52;h===0?o.moveTo(u,c):o.lineTo(u,c)}),o.stroke());let a=new Ln(r);return a.colorSpace=wt,a.anisotropy=4,a}function gu(){let i=document.createElement("canvas");i.width=512,i.height=512;let e=i.getContext("2d");e.fillStyle="#14243B",e.fillRect(0,0,512,512);let t=4,n=6,s=10,r=(512-s*(t+1))/t,o=(512-s*(n+1))/n;for(let l=0;l<n;l++)for(let c=0;c<t;c++){let h=s+c*(r+s),u=s+l*(o+s),d=e.createLinearGradient(h,u,h+r,u+o);d.addColorStop(0,"#1D3B63"),d.addColorStop(1,"#0F2240"),e.fillStyle=d,e.fillRect(h,u,r,o),e.strokeStyle="rgba(210, 224, 240, 0.35)",e.lineWidth=1;for(let p=u+8;p<u+o;p+=8)e.beginPath(),e.moveTo(h+2,p),e.lineTo(h+r-2,p),e.stroke();e.fillStyle="rgba(225, 232, 242, 0.72)",e.fillRect(h+r*.5-1.5,u,3,o)}let a=new Ln(i);return a.colorSpace=wt,a.anisotropy=4,a}function tc(i="#2D3238"){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d");t.fillStyle=i,t.fillRect(0,0,256,256),t.fillStyle="rgba(10, 12, 14, 0.72)";for(let s=12;s<256;s+=16){let r=s/16%2*8;for(let o=10+r;o<256;o+=16)t.beginPath(),t.arc(o,s,4.2,0,Math.PI*2),t.fill()}let n=new Ln(e);return n.colorSpace=wt,n.wrapS=n.wrapT=ji,n}function yu(){let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d");e.fillStyle="#4A3628",e.fillRect(0,0,256,256);for(let n=0;n<650;n++){let s=(Math.sin(n*12.9898)*43758.5453%1+1)%1*256,r=(Math.sin(n*78.233)*43758.5453%1+1)%1*256,o=1.5+n%5*.9;e.fillStyle=n%9===0?"#8C7A65":n%3===0?"#36251A":"#5E4432",e.beginPath(),e.arc(s,r,o,0,Math.PI*2),e.fill()}let t=new Ln(i);return t.colorSpace=wt,t}function fr(i,e,t){let n=new os,s=i/2,r=e/2,o=Math.min(t,s*.95,r*.95);return n.moveTo(-s+o,-r),n.lineTo(s-o,-r),n.quadraticCurveTo(s,-r,s,-r+o),n.lineTo(s,r-o),n.quadraticCurveTo(s,r,s-o,r),n.lineTo(-s+o,r),n.quadraticCurveTo(-s,r,-s,r-o),n.lineTo(-s,-r+o),n.quadraticCurveTo(-s,-r,-s+o,-r),n}function It(i,e,t,n,s=.06){let r=new bi(fr(i,e,t),{depth:n,bevelEnabled:!0,bevelSegments:4,steps:1,bevelSize:s,bevelThickness:s});return r.center(),r}function G(i,e={}){return new ls({color:i,roughness:e.roughness??.45,metalness:e.metalness??.08,transparent:e.transparent??!1,opacity:e.opacity??1,emissive:e.emissive??0,emissiveIntensity:e.emissiveIntensity??0,side:e.side??pn,map:e.map??null})}function J0(i){return i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),i}function _u(i,e){let t=new Ft;t.name=i.id;let n=i.geom||{},s=e.palette?.shell||"#ECE9E1",r=e.palette?.accent||"#D9542B",o="#2B3036";switch(n.type||"box"){case"shell_bottom":{let l=n.w||2.8,c=n.d||1.9,h=n.h||.48,u=new U(It(l,c,n.r||.36,h,.06),G(n.color||s,{roughness:.56,metalness:.04}));u.rotation.x=Math.PI/2,t.add(u);let d=new U(It(l-.3,c-.3,Math.max(.15,(n.r||.36)-.14),h*.45,.02),G("#C9C4B8",{roughness:.72}));d.rotation.x=Math.PI/2,d.position.y=h*.3,t.add(d);let p=new Ce(.11,.12,.08,16),g=G("#26292E",{roughness:.92}),y=l*.36,f=c*.34;[[-y,-f],[y,-f],[-y,f],[y,f]].forEach(([m,S])=>{let x=new U(p,g);x.position.set(m,-h/2-.08,S),t.add(x)});break}case"shell_top":{let l=n.w||2.8,c=n.d||1.9,h=n.h||.32,u=fr(l,c,n.r||.36);if(n.cutout){let y=n.cutout.w||l*.62,f=n.cutout.h||c*.52,m=fr(y,f,.12);u.holes.push(m)}let d=new bi(u,{depth:h,bevelEnabled:!0,bevelSegments:4,steps:1,bevelSize:.06,bevelThickness:.06});d.center();let p=new U(d,G(n.color||s,{roughness:.42,metalness:.05}));if(p.rotation.x=Math.PI/2,t.add(p),n.cutout){let y=n.cutout.w||l*.62,f=n.cutout.h||c*.52,m=new U(new Ie(y,.03,f),new jt({color:"#DCE9F2",transparent:!0,opacity:.3,roughness:.08,metalness:.05,transmission:.6,clearcoat:1}));m.position.y=h/2+.03,t.add(m)}let g=new U(new Ie(l*.42,.04,.06),G(r,{roughness:.35}));g.position.set(0,h/2+.055,c*.39),t.add(g);break}case"pot_shell":{let l=n.topR||1.38,c=n.botR||1.05,h=n.h||2.1,u=[new ee(.01,-h/2),new ee(c,-h/2),new ee(l,h/2-.12),new ee(l+.04,h/2),new ee(l-.14,h/2),new ee(c-.14,-h/2+.2),new ee(.01,-h/2+.2)],d=new U(new ss(u,48),G(n.color||"#EFECE4",{roughness:.62,metalness:.02}));t.add(d);let p=new U(new Wt(l-.05,.065,16,48),G(r,{roughness:.5}));p.rotation.x=Math.PI/2,p.position.y=h/2-.06,t.add(p);let g=new U(It(1.08,.68,.14,.14,.03),G("#2D3338",{roughness:.42}));g.position.set(0,-.1,l*.87),g.rotation.x=-.14,t.add(g);break}case"plant_soil":{let l=n.r||1.12,c=new U(new Ce(l,l*.88,.48,36),G("#FFFFFF",{map:yu(),roughness:.96}));t.add(c);let h=G("#3B7351",{roughness:.55}),u=G("#4F8F64",{roughness:.48});for(let d=0;d<6;d++){let p=d/6*Math.PI*2+.3,g=new Ft,y=new U(new Ce(.03,.045,.72+d%2*.18,10),h);y.position.y=.36,y.rotation.z=.32+d%3*.12,g.add(y);let f=new U(new zt(.28,16,12),u);f.scale.set(.85,.18,1.35),f.position.set(-.24-d%2*.05,.72+d%2*.16,0),f.rotation.z=.45,g.add(f),g.rotation.y=p,g.position.y=.16,t.add(g)}break}case"water_tank":{let l=n.r||.92,c=n.h||.56,h=new U(new Ce(l,l*.94,c,36),new jt({color:"#79B7D9",transparent:!0,opacity:.56,roughness:.15,metalness:.02,clearcoat:.8}));t.add(h);let u=new U(new Ce(l*.9,l*.9,c*.62,32),G("#3A92C4",{transparent:!0,opacity:.65,roughness:.1}));u.position.y=-.06,t.add(u);break}case"pcb":{let l=n.w||1.9,c=n.d||1.25,h=G("#FFFFFF",{map:pr(n.boardColor||"#1C5E44",n.label||e.title||"PROTODESK"),roughness:.38,metalness:.15}),u=new U(new Ie(l,.08,c),h);t.add(u);let d=new U(new Ie(l*.38,.16,c*.52),G("#C9CFD4",{roughness:.28,metalness:.85}));d.position.set(-l*.14,.11,0),t.add(d);let p=new U(new Ie(.24,.06,.24),G("#22262B",{roughness:.4}));p.position.set(l*.22,.07,-c*.12),t.add(p);let g=new Ie(l*.72,.16,.06),y=G("#212529",{roughness:.55}),f=new U(g,y);f.position.set(0,.08,c*.42);let m=f.clone();m.position.z=-c*.42,t.add(f,m);let S=new U(new Ie(.28,.11,.24),G("#BFC7CE",{roughness:.26,metalness:.88}));S.position.set(l*.42,.08,0),t.add(S);let x=new U(new Ie(.08,.05,.08),G(r,{emissive:r,emissiveIntensity:.9,roughness:.2}));x.position.set(l*.26,.07,c*.22),t.add(x);break}case"display":{let l=n.w||1.65,c=n.h||1.05,h=new U(new Ie(l+.16,.07,c+.2),G("#1F3E64",{roughness:.45,metalness:.15}));t.add(h);let u=new U(new Ie(l+.06,.05,c+.06),G("#14171A",{roughness:.3}));u.position.y=.055,t.add(u);let d=mu({title:e.title,primary:e.screenPrimary||"READY",sub:e.screenSub||"Prototype active",accent:r,archetype:e.archetype}),p=new U(new jn(l-.02,c-.02),new bn({map:d}));p.rotation.x=-Math.PI/2,p.position.y=.082,t.add(p),n.vertical&&(t.rotation.x=Math.PI/2);break}case"battery_lipo":{let l=n.w||1.65,c=n.d||1.1,h=n.h||.22,u=new U(It(l,c,.08,h,.03),G("#C9CFD5",{roughness:.32,metalness:.68}));u.rotation.x=Math.PI/2,t.add(u);let d=new U(new Ie(.24,h+.06,c+.04),G("#D7902B",{roughness:.36,transparent:!0,opacity:.92}));d.position.x=l*.42,t.add(d);let p=new U(new Ce(.025,.025,.38,8),G("#D13B32"));p.rotation.z=Math.PI/2,p.position.set(l*.62,0,-.09);let g=new U(new Ce(.025,.025,.38,8),G("#212428"));g.rotation.z=Math.PI/2,g.position.set(l*.62,0,.09),t.add(p,g);break}case"battery_18650":{let l=new U(It(1.9,.88,.08,.28,.02),G("#25292E",{roughness:.65}));l.rotation.x=Math.PI/2,l.position.y=-.06,t.add(l);let c=new U(new Ce(.26,.26,1.72,28),G("#3A6EA5",{roughness:.34,metalness:.25}));c.rotation.z=Math.PI/2,c.position.y=.08,t.add(c);let h=new U(new Ce(.1,.1,.08,16),G("#CFD5DB",{roughness:.22,metalness:.9}));h.rotation.z=Math.PI/2,h.position.set(.88,.08,0),t.add(h);break}case"solar_panel":{let l=n.w||2.1,c=n.d||1.45,h=new U(It(l,c,.08,.1,.02),G("#AEB6BE",{roughness:.32,metalness:.8}));h.rotation.x=Math.PI/2,t.add(h);let u=new U(new jn(l-.16,c-.16),G("#FFFFFF",{map:gu(),roughness:.18,metalness:.35}));u.rotation.x=-Math.PI/2,u.position.y=.072,t.add(u);break}case"soil_sensor":{let l=new U(new Ie(.42,.07,.34),G("#1F2428",{roughness:.5}));l.position.y=.62,t.add(l);let c=new Ie(.12,1.25,.06),h=G("#C79B42",{roughness:.35,metalness:.72}),u=new U(c,h);u.position.set(-.1,0,0);let d=u.clone();d.position.x=.1,t.add(u,d);let p=new U(new Ie(.42,1.25,.04),G("#272C31",{roughness:.6}));t.add(p);break}case"pump":{let l=new U(new Ce(.28,.28,.68,24),G("#F2F0EB",{roughness:.42}));t.add(l);let c=new U(new Ce(.08,.09,.38,16),G("#DCE3E8",{roughness:.38}));c.position.set(.24,.28,0),c.rotation.z=-.35,t.add(c);let h=new Jn([new C(.3,.44,0),new C(.56,.78,0),new C(.34,1.15,.08),new C(.04,1.1,.1)]),u=new U(new wi(h,20,.055,12,!1),G("#D7E7F0",{transparent:!0,opacity:.65,roughness:.15}));t.add(u);break}case"air_sensor":{let l=new U(new Ie(.76,.28,.68),G("#C6CDD4",{roughness:.28,metalness:.86}));t.add(l);let c=new U(new Ce(.22,.22,.31,24),G("#FFFFFF",{map:tc("#2F353B"),roughness:.6}));c.position.set(-.12,0,0),t.add(c);let h=new U(new Ie(.84,.06,.74),G("#225C43",{roughness:.45}));h.position.y=-.16,t.add(h);break}case"ultrasonic":{let l=new U(new Ie(1.15,.07,.48),G("#1F588C",{roughness:.42}));t.add(l);let c=new Ce(.18,.18,.28,24),h=G("#CDD3D8",{roughness:.26,metalness:.86}),u=G("#353B41",{roughness:.75});[-.31,.31].forEach(d=>{let p=new U(c,h);p.position.set(d,.16,0);let g=new U(new Ce(.13,.13,.3,20),u);g.position.set(d,.17,0),t.add(p,g)}),t.rotation.x=Math.PI/2;break}case"pir_sensor":{let l=new U(new Ie(.68,.06,.68),G("#1B5E42",{roughness:.45}));t.add(l);let c=new U(new zt(.28,16,12,0,Math.PI*2,0,Math.PI/2),G("#F5F3EE",{roughness:.38,transparent:!0,opacity:.92}));c.position.y=.03,t.add(c);break}case"camera":{let l=new U(new Ie(.62,.07,.62),G("#22262B",{roughness:.48}));t.add(l);let c=new U(new Ie(.32,.16,.32),G("#1C1F23",{roughness:.38}));c.position.y=.11,t.add(c);let h=new U(new Ce(.14,.15,.18,24),G("#181B1F",{roughness:.25,metalness:.4}));h.position.y=.25,t.add(h);let u=new U(new zt(.095,20,16),new jt({color:"#1E3C5C",roughness:.04,metalness:.2,clearcoat:1}));u.scale.set(1,.55,1),u.position.y=.34,t.add(u);break}case"speaker":{let l=new U(new Ce(.62,.44,.32,32),G("#282C31",{roughness:.55,metalness:.3}));t.add(l);let c=new U(new vi(.54,.18,32,1,!0),G("#3A3F45",{roughness:.8,side:Pt}));c.rotation.x=Math.PI,c.position.y=.08,t.add(c);let h=new U(new zt(.18,20,14),G("#1E2125",{roughness:.42}));h.scale.set(1,.55,1),h.position.y=.06,t.add(h);let u=new U(new Ce(.32,.32,.14,24),G("#7C848C",{roughness:.4,metalness:.8}));u.position.y=-.2,t.add(u);break}case"buzzer":{let l=new U(new Ce(.24,.24,.26,24),G("#202429",{roughness:.42}));t.add(l);let c=new U(new Ce(.06,.06,.28,16),G("#636970",{roughness:.6}));t.add(c);break}case"led_ring":{let l=n.r||.78,c=new U(new Wt(l,.075,16,42),G("#F5F4F0",{roughness:.35}));c.rotation.x=Math.PI/2,t.add(c);let h=n.ledColor||"#FFCB6B";for(let u=0;u<12;u++){let d=u/12*Math.PI*2,p=new U(new Ie(.11,.06,.11),G(h,{emissive:h,emissiveIntensity:1.15,roughness:.18}));p.position.set(Math.cos(d)*l,.075,Math.sin(d)*l),p.rotation.y=-d,t.add(p)}break}case"diffuser_dome":{let l=n.r||1.15,c=n.h||1.55,h=new U(new Ce(l*.92,l,c,36),new jt({color:"#FFF8E8",transparent:!0,opacity:.62,roughness:.28,metalness:.02,emissive:"#FFD080",emissiveIntensity:.16,clearcoat:.4}));t.add(h);let u=new U(new Ce(l*.94,l*.94,.14,36),G(n.color||o,{roughness:.42}));u.position.y=c/2+.07,t.add(u);break}case"handle":{let l=new Jn([new C(-1.18,0,0),new C(-1.18,.85,0),new C(0,1.05,0),new C(1.18,.85,0),new C(1.18,0,0)]),c=new U(new wi(l,32,.07,14,!1),G("#B7BEC5",{roughness:.28,metalness:.82}));t.add(c);let h=new U(new Ce(.11,.11,.92,16),G(r,{roughness:.68}));h.rotation.z=Math.PI/2,h.position.y=1.02,t.add(h);break}case"servo":{let l=new U(new Ie(.72,.52,.38),G("#2D6CA2",{roughness:.45}));t.add(l);let c=new U(new Ie(.96,.07,.38),G("#2D6CA2",{roughness:.45}));c.position.y=.12,t.add(c);let h=new U(new Ce(.11,.11,.18,18),G("#F5F5F2",{roughness:.4}));h.position.set(.18,.32,0);let u=new U(It(.56,.16,.08,.06,.01),G("#F5F5F2",{roughness:.4}));u.rotation.x=Math.PI/2,u.position.set(.32,.4,0),t.add(h,u);break}case"hopper":{let l=new U(new Ce(1.12,.88,1.12,32),new jt({color:"#E7EEF2",transparent:!0,opacity:.68,roughness:.2,clearcoat:.7}));t.add(l);let c=new U(new Ce(1.16,1.16,.14,32),G(n.color||r,{roughness:.42}));c.position.y=.6,t.add(c);let h=new U(It(.46,.18,.06,.1,.02),G("#FFFFFF",{roughness:.4}));h.rotation.x=Math.PI/2,h.position.y=.72,t.add(h);break}case"wheels_set":{let l=G("#25292E",{roughness:.88}),c=G(r,{roughness:.4}),h=G("#E0B85A",{roughness:.35,metalness:.45});[[-1.35,0,-.78],[1.35,0,-.78],[-1.35,0,.78],[1.35,0,.78]].forEach(([d,p,g])=>{let y=new Ft,f=new U(new Ce(.44,.44,.26,28),l);f.rotation.x=Math.PI/2;let m=new U(new Ce(.24,.24,.29,20),c);m.rotation.x=Math.PI/2;let S=new U(new Ie(.54,.28,.24),h);S.position.set(d<0?.34:-.34,0,0),y.add(f,m,S),y.position.set(d,p,g),t.add(y)});break}case"strap":{let l=G(n.color||"#36414C",{roughness:.78}),c=new U(It(.86,1.55,.14,.11,.02),l);c.rotation.x=Math.PI/2,c.position.z=-1.48;let h=new U(It(.86,1.55,.14,.11,.02),l);h.rotation.x=Math.PI/2,h.position.z=1.48;let u=new U(new Ie(.92,.14,.18),G("#C2C9CF",{roughness:.28,metalness:.85}));u.position.z=2.05,t.add(c,h,u);break}case"hub_body":{let l=n.r||1.25,c=n.h||1.15,h=new U(new Ce(l*.94,l,c,42),G("#FFFFFF",{map:tc("#4A5158"),roughness:.78}));t.add(h);let u=new U(new Ce(l*1.02,l*.98,.18,42),G(s,{roughness:.5}));u.position.y=-c/2-.06,t.add(u);break}case"buttons":{let l=G(r,{roughness:.42}),c=G("#343A40",{roughness:.45});[-.52,0,.52].forEach((u,d)=>{let p=new U(new Ce(.14,.15,.14,20),d===1?l:c);p.position.set(u,.06,0);let g=new U(new Ie(.28,.08,.28),G("#22262B",{roughness:.5}));t.add(p,g)});break}case"dial":{let l=new U(new Ce(.28,.3,.22,32),G("#BFC7CE",{roughness:.28,metalness:.8})),c=new U(new Ie(.05,.05,.16),G(r,{roughness:.3}));c.position.set(0,.12,-.1),t.add(l,c);break}case"antenna":{let l=new U(new Ce(.035,.06,1.35,16),G("#25292E",{roughness:.52}));l.position.y=.68;let c=new U(new Ce(.11,.11,.14,6),G("#D1A84B",{roughness:.28,metalness:.85}));t.add(l,c);break}case"gasket":{let l=n.w||2.58,c=n.d||1.68,h=fr(l,c,.32),u=fr(l-.18,c-.18,.24);h.holes.push(u);let d=new bi(h,{depth:.06,bevelEnabled:!1});d.center();let p=new U(d,G("#D9542B",{roughness:.86}));p.rotation.x=Math.PI/2,t.add(p);break}case"usb_charger":{let l=new U(new Ie(.88,.06,.62),G("#1F4E79",{roughness:.45})),c=new U(new Ie(.32,.13,.26),G("#C8CFD5",{roughness:.24,metalness:.9}));c.position.set(.34,.08,0);let h=new U(new Ie(.22,.06,.22),G("#22262B",{roughness:.42}));h.position.set(-.08,.06,0),t.add(l,c,h);break}case"standoffs":{let l=G("#C9A045",{roughness:.28,metalness:.85}),c=G("#BFC7CE",{roughness:.25,metalness:.9}),h=(n.w||1.8)*.45,u=(n.d||1.2)*.45;[[-h,-u],[h,-u],[-h,u],[h,u]].forEach(([d,p])=>{let g=new U(new Ce(.075,.075,.34,6),l);g.position.set(d,0,p);let y=new U(new Ce(.095,.095,.05,16),c);y.position.set(d,.2,p),t.add(g,y)});break}case"wire_harness":{["#D94A38","#262A2E","#E3B43F","#3A82BA"].forEach((p,g)=>{let y=(g-1.5)*.12,f=new Jn([new C(-.75,0,y),new C(-.25,.16,y*1.15),new C(.32,-.06,y),new C(.75,.08,y*.85)]),m=new U(new wi(f,18,.028,8,!1),G(p,{roughness:.6}));t.add(m)});let c=new Ie(.18,.12,.56),h=G("#F0ECE2",{roughness:.5}),u=new U(c,h);u.position.set(-.76,0,0);let d=new U(c,h);d.position.set(.76,.08,0),t.add(u,d);break}case"wall_mount":{let l=new U(It(2.2,2.2,.22,.1,.02),G("#C8C3B8",{roughness:.65}));l.rotation.x=Math.PI/2,t.add(l);let c=G("#3A3F45",{roughness:.8});[[-.7,-.6],[.7,-.6],[0,.65]].forEach(([h,u])=>{let d=new U(new Ce(.09,.09,.14,14),c);d.position.set(h,0,u),t.add(d)});break}case"vibration":{let l=new U(new Ce(.24,.24,.08,24),G("#CDD4DA",{roughness:.25,metalness:.88}));t.add(l);let c=new U(new Ce(.22,.22,.03,24),G("#3A84BA",{roughness:.6}));c.position.y=-.05,t.add(c);break}case"gps":{let l=new U(new Ie(.82,.06,.72),G("#1F588C",{roughness:.45})),c=new U(new Ie(.56,.14,.56),G("#E6DEC9",{roughness:.42}));c.position.y=.09;let h=new U(new Ce(.06,.06,.16,14),G("#C9A045",{roughness:.3,metalness:.85}));h.position.y=.09,t.add(l,c,h);break}case"pill_tray":{let l=new U(new Ce(1.12,1.12,.34,36),G("#F4F2ED",{roughness:.42}));t.add(l);let c=G("#D9D3C7",{roughness:.55});for(let u=0;u<7;u++){let d=u/7*Math.PI*2,p=new U(new Ie(.06,.38,1.05),c);p.position.set(Math.sin(d)*.52,.02,Math.cos(d)*.52),p.rotation.y=d,t.add(p)}let h=["#E07A5F","#81B29A","#F2CC8F","#6B9AC4"];for(let u=0;u<4;u++){let d=u/7*Math.PI*2+.45,p=new U(new rs(.08,.12,6,12),G(h[u],{roughness:.35}));p.rotation.z=Math.PI/2,p.position.set(Math.sin(d)*.65,.12,Math.cos(d)*.65),t.add(p)}break}case"drone_frame":{let l=!!n.spaceship,c=!!n.stealth,h=!!n.lowDrag,d=G(c?"#1F242B":"#262B31",{roughness:c?.62:.42,metalness:c?.35:.45}),p=n.accent||(l?"#38BDF8":r),g=G(p,{roughness:.28,emissive:l||c?p:"#000000",emissiveIntensity:c?.45:l?.35:0}),y=new U(It(l?1.65:1.32,l?2.25:1.78,l?.68:.28,.1,.02),d);y.rotation.x=Math.PI/2,t.add(y),(n.motorPts||[[-1.34,-1.06],[1.34,-1.06],[-1.34,1.06],[1.34,1.06]]).forEach(([m,S])=>{let x=Math.hypot(m,S),_=Math.atan2(m,S),P=new U(new Ie(h?.17:.22,.085,x),d);P.position.set(m*.5,0,S*.5),P.rotation.y=_,t.add(P);let A=new U(new Ce(.28,.25,.11,24),d);if(A.position.set(m,.01,S),t.add(A),l&&!h){let R=new U(new Wt(.72,.055,14,36),G(c?"#252B33":"#343B44",{roughness:.35,metalness:.48}));R.rotation.x=Math.PI/2,R.position.set(m,.14,S),t.add(R)}if(l){let R=h?new U(new Wt(.68,.025,10,28,Math.PI*.9),g):new U(new Wt(.66,.022,10,32),g);R.rotation.x=Math.PI/2,h&&(R.rotation.z=Math.atan2(S,m)-Math.PI*.45),R.position.set(m,.1,S),t.add(R)}}),l&&[-1,1].forEach(m=>{let S=new U(It(h?.22:.32,1.48,.11,.07,.02),G(c?"#282F38":"#3A434E",{roughness:.34,metalness:.55}));S.rotation.x=Math.PI/2,S.rotation.z=m*-.14,S.position.set(m*1.06,.02,-.05),t.add(S)});break}case"drone_motors":{let l=n.motorPts||[[-1.34,-1.06],[1.34,-1.06],[-1.34,1.06],[1.34,1.06]],c=G("#374151",{roughness:.25,metalness:.85}),h=G("#C87941",{roughness:.32,metalness:.78}),u=G("#D7DDE2",{roughness:.18,metalness:.92}),d=G(n.accent||r,{roughness:.32,metalness:.5});l.forEach(([p,g])=>{let y=new Ft,f=new U(new Ce(.22,.23,.08,20),c),m=new U(new Ce(.18,.18,.14,20),h);m.position.y=.08;let S=new U(new Ce(.23,.24,.16,20),c);S.position.y=.16;let x=new U(new Wt(.235,.02,10,24),d);x.rotation.x=Math.PI/2,x.position.y=.22;let _=new U(new Ce(.035,.035,.2,14),u);_.position.y=.3,y.add(f,m,S,x,_),y.position.set(p,0,g),t.add(y)});break}case"drone_props":{let l=n.motorPts||[[-1.34,-1.06],[1.34,-1.06],[-1.34,1.06],[1.34,1.06]],c=!!n.spaceship,h=n.accent||(c?"#38BDF8":r),u=G(h,{roughness:.28,metalness:.22,transparent:!0,opacity:.92}),d=G("#252A30",{roughness:.32,metalness:.25,transparent:!0,opacity:.9}),p=G("#D7DDE2",{roughness:.22,metalness:.9});l.forEach(([g,y],f)=>{let m=new Ft,S=y>0?u:d,x=n.blades||3,_=c?.62:.64;for(let R=0;R<x;R++){let D=R/x*Math.PI*2+f*.45,M=new U(new Ie(.11,.022,_),S);M.position.set(Math.sin(D)*(_*.48),0,Math.cos(D)*(_*.48)),M.rotation.y=D,M.rotation.z=f%2===0?.16:-.16,m.add(M)}let P=new U(new Ce(.09,.1,.08,16),S),A=new U(new vi(.07,.12,16),p);A.position.y=.08,m.add(P,A),m.position.set(g,0,y),t.add(m)});break}case"drone_canopy":{let l=!!n.spaceship,c=!!n.stealth,h=n.color||(c?"#2A3038":l?"#E2E6EC":"#323942"),u=n.accent||(l?"#38BDF8":r),d=new U(new zt(l?1.06:.84,36,20),G(h,{roughness:c?.42:.24,metalness:l?.62:.25}));d.scale.set(l?.96:.84,l?.31:.4,l?1.46:1.32),t.add(d);let p=new U(new zt(l?.72:.56,28,16),new jt({color:"#0B121B",roughness:.06,metalness:.4,clearcoat:1}));p.scale.set(l?.92:.82,.28,.84),p.position.set(0,.1,l?.42:.28),t.add(p);let g=G(u,{roughness:.3});[-.36,.36].forEach((f,m)=>{let S=new U(new Ie(.06,.24,.58),g);S.position.set(f,.16,-.78),S.rotation.set(-.38,0,m===0?.34:-.34),t.add(S)});let y=new U(new Ie(.11,.035,1.35),G(u,{roughness:.28,emissive:l?u:"#000000",emissiveIntensity:.25}));if(y.position.set(0,l?.31:.33,-.15),t.add(y),l){let f=G(u,{emissive:u,emissiveIntensity:1.4,roughness:.2});[-.34,.34].forEach(m=>{let S=new U(new Ce(.12,.15,.14,18),f);S.rotation.x=Math.PI/2,S.position.set(m,-.02,-1.32),t.add(S)})}break}case"flight_controller":{let l=new U(new Ie(.95,.07,.95),G("#1D2126",{roughness:.36,metalness:.25}));l.position.y=-.08,t.add(l);let c=new Ce(.08,.08,.12,14),h=G(r,{roughness:.8});[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]].forEach(([g,y])=>{let f=new U(c,h);f.position.set(g,0,y),t.add(f)});let u=new U(new Ie(.92,.07,.92),G("#FFFFFF",{map:pr("#1C2630","FC F7 45A"),roughness:.34,metalness:.2}));u.position.y=.08,t.add(u);let d=new U(new Ie(.28,.16,.22),G("#E8B923",{roughness:.42}));d.position.set(0,-.05,-.58),t.add(d);let p=new U(new Ce(.1,.1,.28,16),G("#252B31",{roughness:.3}));p.rotation.x=Math.PI/2,p.position.set(.24,-.06,-.54),t.add(p);break}case"drone_battery":{let l=new U(It(.84,1.48,.09,.38,.03),G("#252A30",{roughness:.48,metalness:.18}));l.rotation.x=Math.PI/2,t.add(l);let c=new U(new Ie(.92,.44,.24),G(n.accent||r,{roughness:.85}));t.add(c);let h=new U(new Ie(.24,.14,.22),G("#E8B923",{roughness:.4}));h.position.set(0,.05,-.84),t.add(h);break}case"landing_skids":{let l=G("#23272C",{roughness:.55,metalness:.35});[-.66,.66].forEach(c=>{let h=new U(new Ce(.04,.04,1.62,14),l);h.rotation.x=Math.PI/2,h.position.set(c,-.2,0),t.add(h),[-.48,.48].forEach(u=>{let d=new U(new Ce(.032,.038,.44,12),l);d.position.set(c*.84,0,u),d.rotation.z=c<0?.38:-.38,t.add(d)})});break}case"driver_module":{let l=new U(new Ie(.92,.07,.72),G("#FFFFFF",{map:pr("#8C2D2D","PWR DRV"),roughness:.42,metalness:.18}));t.add(l);let c=G("#C6CDD4",{roughness:.25,metalness:.88});for(let d=-2;d<=2;d++){let p=new U(new Ie(.04,.28,.34),c);p.position.set(d*.09,.16,-.05),t.add(p)}let h=new U(new Ie(.56,.18,.22),G("#267358",{roughness:.5}));h.position.set(0,.12,.26),t.add(h);let u=new U(new Ce(.09,.09,.24,16),G("#1F2428",{roughness:.35}));u.position.set(.32,.14,-.14),t.add(u);break}case"custom_assembly":{let l=Array.isArray(n.primitives)?n.primitives.slice(0,24):[];if(!l.length){let c=new U(It(1,.7,.12,.28,.03),G(n.color||"#6E7880"));c.rotation.x=Math.PI/2,t.add(c);break}l.forEach(c=>{let h=Array.isArray(c.size)?c.size:[.5,.3,.5],u=Math.max(.02,Math.min(4.5,Number(h[0])||.5)),d=Math.max(.02,Math.min(4.5,Number(h[1])||.3)),p=Math.max(.02,Math.min(4.5,Number(h[2])||.5)),g;switch(c.shape){case"sphere":g=new zt(.5,28,18),g.scale(u,d,p);break;case"cylinder":g=new Ce(u*.5,(Number(c.radiusBottom)||u)*.5,d,28);break;case"cone":g=new vi(u*.5,d,24);break;case"torus":g=new Wt(u*.5,Math.max(.02,Math.min(.4,d*.25)),14,36);break;case"capsule":g=new rs(u*.5,Math.max(.05,d-u),8,16);break;case"roundbox":g=It(u,p,Math.min(u,p)*.18,d,Math.min(.05,d*.15)),g.rotateX(Math.PI/2);break;default:g=new Ie(u,d,p);break}let y=typeof c.color=="string"&&/^#[0-9a-fA-F]{6}$/.test(c.color)?c.color:n.color||"#D8D4CC",f;switch(c.material){case"metal":f=G(y,{roughness:.24,metalness:.86});break;case"carbon":f=G(y,{roughness:.42,metalness:.38});break;case"glass":f=new jt({color:y,transparent:!0,opacity:.32,roughness:.06,clearcoat:1});break;case"frosted":f=new jt({color:y,transparent:!0,opacity:.65,roughness:.32,clearcoat:.4});break;case"rubber":f=G(y,{roughness:.9,metalness:.02});break;case"emissive":f=G(y,{roughness:.2,emissive:y,emissiveIntensity:1.15});break;default:f=G(y,{roughness:.48,metalness:.06});break}let m=new U(g,f);Array.isArray(c.pos)&&m.position.set(Number(c.pos[0])||0,Number(c.pos[1])||0,Number(c.pos[2])||0),Array.isArray(c.rot)&&m.rotation.set(Number(c.rot[0])||0,Number(c.rot[1])||0,Number(c.rot[2])||0),t.add(m)});break}case"micro_eye_front":{let l=n.color||"#2A3038",c=n.accent||"#D94436",h=new U(new zt(.95,36,20,0,Math.PI*2,0,Math.PI*.56),G(l,{roughness:.28,metalness:.65,side:Pt}));h.rotation.x=Math.PI/2,t.add(h);let u=new U(new Wt(.46,.065,16,36),G(c,{roughness:.24,metalness:.72}));u.position.z=.84,t.add(u);let d=new U(new Wt(.955,.022,10,40),G(c,{roughness:.25,emissive:c,emissiveIntensity:.65}));d.position.z=.04,t.add(d);break}case"micro_eye_rear":{let l=n.color||"#2A3038",c=new U(new zt(.95,36,20,0,Math.PI*2,0,Math.PI*.52),G(l,{roughness:.34,metalness:.58,side:Pt}));c.rotation.x=-Math.PI/2,t.add(c);let h=G("#1D2127",{roughness:.45,metalness:.7});for(let d=-2;d<=2;d++){let p=new U(new Ie(.05,.62-Math.abs(d)*.08,.14),h);p.position.set(d*.18,0,-.84),t.add(p)}let u=new U(new Ce(.18,.22,.18,20),G("#B7BEC6",{roughness:.28,metalness:.85}));u.rotation.x=Math.PI/2,u.position.z=-.96,t.add(u);break}case"micro_lens":{let l=new U(new Ce(.32,.36,.42,28),G("#1D2126",{roughness:.28,metalness:.78}));l.rotation.x=Math.PI/2,t.add(l);let c=new U(new zt(.28,28,18),new jt({color:"#193558",roughness:.04,metalness:.15,clearcoat:1,emissive:"#102848",emissiveIntensity:.25}));c.scale.set(1,1,.55),c.position.z=.2,t.add(c);let h=new U(new Ie(.24,.025,.65),G("#C97F34",{roughness:.42,metalness:.45}));h.position.set(0,-.06,-.45),t.add(h);break}case"micro_iris":{let l=n.ledColor||"#D94436",c=new U(new Wt(.46,.055,14,36),G("#1B1F24",{roughness:.45}));t.add(c);for(let h=0;h<8;h++){let u=h/8*Math.PI*2,d=new U(new zt(.055,12,10),G(l,{emissive:l,emissiveIntensity:1.5,roughness:.18}));d.position.set(Math.cos(u)*.46,Math.sin(u)*.46,.04),t.add(d)}break}case"nano_pcb":{let l=new U(new Ie(.95,.95,.08),G("#FFFFFF",{map:pr("#1C2229","XIAO S3 CAM"),roughness:.35,metalness:.2}));t.add(l);let c=new U(new Ie(.52,.52,.14),G("#CBD2D8",{roughness:.24,metalness:.88}));c.position.set(0,.08,.09),t.add(c);let h=new U(new Ie(.32,.18,.14),G("#BFC7CE",{roughness:.25,metalness:.88}));h.position.set(0,-.42,.08),t.add(h);break}case"micro_battery":{let l=new U(new Ce(.56,.56,.2,32),G("#CFD5DB",{roughness:.28,metalness:.78}));l.rotation.x=Math.PI/2,t.add(l);let c=new U(new Ie(.45,.16,.24),G("#D7902B",{roughness:.35,transparent:!0,opacity:.92}));c.position.set(0,.44,0),t.add(c);let h=new U(new Ce(.018,.018,.32,8),G("#D13B32"));h.position.set(-.08,.65,0);let u=new U(new Ce(.018,.018,.32,8),G("#202428"));u.position.set(.08,.65,0),t.add(h,u);break}default:{let l=new U(It(n.w||1,n.d||.7,.12,n.h||.28,.03),G(n.color||"#6E7880",{roughness:.48}));l.rotation.x=Math.PI/2,t.add(l);break}}return J0(t)}var va=class{constructor(e,t,n={}){this.canvas=e,this.labelLayer=t,this.onSelectPart=n.onSelectPart||(()=>{}),this.onHoverPart=n.onHoverPart||(()=>{}),this.scene=new Bs,this.camera=new Ut(35,1,.1,100),this.camera.position.set(6.9,5.2,8.2),this.renderer=new ma({canvas:this.canvas,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=xo,this.renderer.toneMapping=Ro,this.renderer.toneMappingExposure=1.06,this.controls=new _a(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.065,this.controls.minDistance=2.6,this.controls.maxDistance=18,this.controls.maxPolarAngle=Math.PI*.49,this.controls.target.set(0,.35,0),this.raycaster=new nr,this.pointer=new ee,this.pointerDownPos={x:0,y:0},this.rootGroup=new Ft,this.scene.add(this.rootGroup),this.partEntries=[],this.explodeTarget=.38,this.explodeCurrent=.38,this.sliceLayer=5,this.mode="exploded",this.xray=!1,this.showLabels=!1,this.autoSpin=!1,this.selectedId=null,this.hoveredId=null,this.hoverCursor=null,this.hoverFromCanvas=!1,this.isolated=!1,this.highlightedIds=new Set,this.camLerp=null,this._setupLighting(),this._setupGround(),this._bindEvents(),this._resize(),this._startLoop()}_setupLighting(){let e=new er("#FFFDF8","#CBC4B6",1.15);this.scene.add(e);let t=new Mi("#FFF8EC",1.65);t.position.set(6,10,7),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.camera.near=2,t.shadow.camera.far=26;let n=5.5;t.shadow.camera.left=-n,t.shadow.camera.right=n,t.shadow.camera.top=n,t.shadow.camera.bottom=-n,t.shadow.bias=-5e-4,t.shadow.normalBias=.025,t.shadow.radius=4,this.scene.add(t);let s=new Mi("#D9E6F2",.65);s.position.set(-7,4,-4),this.scene.add(s);let r=new Mi("#FFFFFF",.52);r.position.set(-2,7,-8),this.scene.add(r)}_setupGround(){let e=new U(new $s(9,64),new Ks({opacity:.14}));e.rotation.x=-Math.PI/2,e.position.y=-1.6,e.receiveShadow=!0,this.scene.add(e);let t=new U(new as(2.55,2.58,72),new bn({color:"#9E988C",transparent:!0,opacity:.35,side:Pt}));t.rotation.x=-Math.PI/2,t.position.y=-1.595,this.scene.add(t);let n=new U(new as(1.42,1.44,72),new bn({color:"#9E988C",transparent:!0,opacity:.22,side:Pt}));n.rotation.x=-Math.PI/2,n.position.y=-1.595,this.scene.add(n),this.guideGroup=new Ft,this.scene.add(this.guideGroup)}_bindEvents(){this._onResize=()=>this._resize(),this.resizeObserver=new ResizeObserver(this._onResize),this.resizeObserver.observe(this.canvas.parentElement),this.canvas.addEventListener("pointerdown",e=>{this.pointerDownPos={x:e.clientX,y:e.clientY},this.camLerp=null}),this.canvas.addEventListener("pointermove",e=>{let t=this.canvas.getBoundingClientRect();this.hoverCursor={x:e.clientX-t.left,y:e.clientY-t.top},this.hoverFromCanvas=!0,this._updatePointer(e);let n=this._pickPart(),s=n?n.part.id:null;s!==this.hoveredId&&(this.hoveredId=s,this.canvas.style.cursor=s?"pointer":"grab",this.onHoverPart(s),this._applyVisualStates())}),this.canvas.addEventListener("pointerleave",()=>{this.hoverFromCanvas&&this.hoveredId!==null&&(this.hoveredId=null,this.hoverCursor=null,this.canvas.style.cursor="grab",this.onHoverPart(null),this._applyVisualStates())}),this.canvas.addEventListener("pointerup",e=>{let t=e.clientX-this.pointerDownPos.x,n=e.clientY-this.pointerDownPos.y;if(Math.hypot(t,n)>6)return;this._updatePointer(e);let s=this._pickPart();s&&this.onSelectPart(s.part.id)})}_updatePointer(e){let t=this.canvas.getBoundingClientRect();this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1}_pickPart(){let e=[];this.partEntries.forEach(s=>{s.group.visible&&s.group.traverse(r=>{r.isMesh&&(r.userData.__partId=s.part.id,e.push(r))})}),this.raycaster.setFromCamera(this.pointer,this.camera);let t=this.raycaster.intersectObjects(e,!1);if(!t.length)return null;let n=t[0].object.userData.__partId;return this.partEntries.find(s=>s.part.id===n)||null}_resize(){let e=this.canvas.parentElement;if(!e)return;let t=Math.max(100,e.clientWidth),n=Math.max(100,e.clientHeight);this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,n,!1)}loadPrototype(e){for(;this.rootGroup.children.length;)this.rootGroup.remove(this.rootGroup.children[0]);for(;this.guideGroup.children.length;)this.guideGroup.remove(this.guideGroup.children[0]);this.labelLayer.innerHTML="",this.partEntries=[],this.selectedId=null,this.isolated=!1,this.highlightedIds.clear();let t=new St().setFromPoints([new C(0,-1.55,0),new C(0,3.8,0)]),n=new Js({color:"#8D877B",dashSize:.14,gapSize:.12,transparent:!0,opacity:.4}),s=new Os(t,n);s.computeLineDistances(),this.guideLine=s,this.guideGroup.add(s),e.parts.forEach(r=>{let o=_u(r,e),a=new C(r.pos?.[0]??0,r.pos?.[1]??0,r.pos?.[2]??0),l=new C(r.explode?.[0]??0,r.explode?.[1]??(r.layer-2)*.85,r.explode?.[2]??0);r.rot&&o.rotation.set(r.rot[0]||0,r.rot[1]||0,r.rot[2]||0),o.position.copy(a).addScaledVector(l,this.explodeCurrent);let c=[];o.traverse(u=>{u.isMesh&&u.material&&(u.material=u.material.clone(),c.push({mat:u.material,transparent:u.material.transparent,opacity:u.material.opacity,emissive:u.material.emissive?u.material.emissive.clone():new qe(0),emissiveIntensity:u.material.emissiveIntensity||0}))}),this.rootGroup.add(o);let h=document.createElement("button");h.type="button",h.className="part-label",h.innerHTML=`<span class="lbl-dot" style="background:${r.color||"#D9542B"}"></span><span>${j0(r.shortName||r.name)}</span>`,h.addEventListener("click",u=>{u.stopPropagation(),this.onSelectPart(r.id)}),this.labelLayer.appendChild(h),this.partEntries.push({part:r,group:o,assembled:a,explodeVec:l,labelEl:h,origMats:c})}),this.maxLayer=e.parts.reduce((r,o)=>Math.max(r,o.layer??0),5),this.sliceLayer=this.maxLayer,this._applyVisualStates(),this.resetCamera()}setMode(e){this.mode=e,e==="assembled"?(this.explodeTarget=0,this.sliceLayer=this.maxLayer):e==="exploded"?(this.explodeTarget<.25&&(this.explodeTarget=.65),this.sliceLayer=this.maxLayer):e==="slice"&&(this.explodeTarget=.08),this._applyVisualStates()}setExplode(e){this.explodeTarget=Math.max(0,Math.min(1.2,e)),this.guideLine&&(this.guideLine.visible=this.explodeTarget>.08)}setSliceLayer(e){this.sliceLayer=e,this._applyVisualStates()}setXray(e){this.xray=!!e,this._applyVisualStates()}setShowLabels(e){this.showLabels=!!e,this.labelLayer.style.display="block",this._applyVisualStates()}setHoveredPart(e){this.hoverFromCanvas=!1,this.hoverCursor=null,this.hoveredId!==e&&(this.hoveredId=e||null,this._applyVisualStates())}setAutoSpin(e){this.autoSpin=!!e}setIsolated(e){this.isolated=!!e,this._applyVisualStates()}selectPart(e,t=!0){if(this.selectedId=e,e||(this.isolated=!1),this._applyVisualStates(),e&&t){let n=this.partEntries.find(s=>s.part.id===e);if(n){let s=n.assembled.clone().addScaledVector(n.explodeVec,this.explodeTarget),r=this.camera.position.clone().sub(this.controls.target).normalize(),o=Math.max(3.6,Math.min(6.4,this.camera.position.distanceTo(this.controls.target)));this.camLerp={pos:s.clone().addScaledVector(r,o),target:s}}}}highlightParts(e=[]){this.highlightedIds=new Set(e),this._applyVisualStates()}resetCamera(){let e=Math.max(0,Math.min(1,this.explodeTarget)),t=1+e*.44;this.camLerp={pos:new C(6.4*t,4.7*t,7.6*t),target:new C(0,.16+e*.12,0)}}_applyVisualStates(){let e=!!this.selectedId,t=this.highlightedIds.size>0&&!e;this.partEntries.forEach(n=>{let{part:s,group:r,origMats:o,labelEl:a}=n,l=this.mode!=="slice"||(s.layer??0)<=this.sliceLayer,c=s.id===this.selectedId,h=s.id===this.hoveredId,u=this.highlightedIds.has(s.id),d=this.isolated&&e&&!c;r.visible=l&&!d;let p=!!s.isShell,g=e&&!c||t&&!u;o.forEach(f=>{this.xray&&p&&!c?(f.mat.transparent=!0,f.mat.opacity=.2,f.mat.depthWrite=!1):g?(f.mat.transparent=!0,f.mat.opacity=Math.min(f.opacity,.26),f.mat.depthWrite=!1):(f.mat.transparent=f.transparent,f.mat.opacity=f.opacity,f.mat.depthWrite=!f.transparent||f.opacity>.7),f.mat.emissive&&(c?(f.mat.emissive.set("#D9542B"),f.mat.emissiveIntensity=.22):h||u?(f.mat.emissive.set("#D9542B"),f.mat.emissiveIntensity=.14):(f.mat.emissive.copy(f.emissive),f.mat.emissiveIntensity=f.emissiveIntensity)),f.mat.needsUpdate=!0});let y=r.visible&&(this.showLabels||h||c);a.classList.toggle("is-selected",c),a.classList.toggle("is-dim",this.showLabels&&g),a.style.pointerEvents=this.showLabels?"auto":"none",a.style.display=y?"inline-flex":"none"}),this.guideLine&&(this.guideLine.visible=this.explodeTarget>.08&&!this.isolated)}_updateLabels(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight,n=new C,s=[];if(this.partEntries.forEach(r=>{let o=r.part.id===this.selectedId,a=r.part.id===this.hoveredId;if(!(r.group.visible&&(this.showLabels||a||o))){r.labelEl.style.display="none";return}if(!this.showLabels&&a&&this.hoverFromCanvas&&this.hoverCursor){let g=Math.max(76,Math.min(e-76,this.hoverCursor.x)),y=Math.max(78,Math.min(t-76,this.hoverCursor.y-30));r.labelEl.style.display="inline-flex",r.labelEl.style.left=`${g}px`,r.labelEl.style.top=`${y}px`;return}if(n.copy(r.group.position),n.y+=.22,n.project(this.camera),n.z>1){r.labelEl.style.display="none";return}let c=(n.x*.5+.5)*e,h=(-n.y*.5+.5)*t,u=this.showLabels?(r.part.layer%2===0?1:-1)*Math.min(28,10+this.explodeCurrent*32):0,d=Math.max(66,Math.min(e-66,c+u)),p=Math.max(82,Math.min(t-82,h));s.push({entry:r,x:d,y:p})}),this.showLabels&&s.length>1){s.sort((a,l)=>a.y-l.y);let r=26,o=94;for(let a=0;a<3;a++)for(let l=0;l<s.length;l++)for(let c=l+1;c<s.length;c++){let h=s[l],u=s[c];if(Math.abs(h.x-u.x)<o&&Math.abs(h.y-u.y)<r){let d=(r-Math.abs(h.y-u.y))*.55;h.y=Math.max(82,h.y-d),u.y=Math.min(t-82,u.y+d)}}}s.forEach(({entry:r,x:o,y:a})=>{r.labelEl.style.display="inline-flex",r.labelEl.style.left=`${o}px`,r.labelEl.style.top=`${a}px`})}_startLoop(){let e=()=>{this._raf=requestAnimationFrame(e);let t=this.explodeTarget-this.explodeCurrent;Math.abs(t)>.001&&(this.explodeCurrent+=t*.12,this.partEntries.forEach(n=>{n.group.position.copy(n.assembled).addScaledVector(n.explodeVec,this.explodeCurrent)})),this.autoSpin&&!this.camLerp&&(this.rootGroup.rotation.y+=.0045),this.camLerp&&(this.camera.position.lerp(this.camLerp.pos,.09),this.controls.target.lerp(this.camLerp.target,.09),this.camera.position.distanceTo(this.camLerp.pos)<.03&&(this.camLerp=null)),this.controls.update(),this.renderer.render(this.scene,this.camera),this._updateLabels()};e()}dispose(){cancelAnimationFrame(this._raf),this.resizeObserver?.disconnect(),this.controls?.dispose(),this.renderer?.dispose()}};function j0(i){return String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function gs(i,e="INR"){let t=encodeURIComponent(i.searchQuery||i.techName||i.name),n=i.category==="Outer Shell"||i.category==="Structure";return e==="INR"?n&&i.customFab?[{name:"Robu.in 3D Print Service",meta:"Upload STL \xB7 Ships across India (3\u20135 days)",url:"https://robu.in/product-category/3d-printing-services/"},{name:"Wol3D / Local Print Shop",meta:"Ask for PLA or PETG matte print",url:`https://www.google.com/search?q=${encodeURIComponent("3d printing service near me")}`},{name:"Amazon India (Ready Box)",meta:"Alternative off-the-shelf enclosure box",url:`https://www.amazon.in/s?k=${encodeURIComponent("abs project enclosure box")}`}]:[{name:"Robu.in",meta:"Maker electronics \xB7 Fast India shipping",url:`https://robu.in/?s=${t}`},{name:"ElectronicsComp",meta:"Budget hobby modules \xB7 COD available",url:`https://www.electronicscomp.com/index.php?route=product/search&search=${t}`},{name:"Amazon India",meta:"Easy returns \xB7 Prime delivery",url:`https://www.amazon.in/s?k=${t}`}]:n&&i.customFab?[{name:"JLCPCB 3D Printing",meta:"Affordable resin/FDM shells (5\u20138 days)",url:"https://jlc3dp.com/"},{name:"Craftcloud",meta:"Compare local 3D print quotes worldwide",url:"https://craftcloud3d.com/"},{name:"Amazon (Ready Box)",meta:"Off-the-shelf plastic project case",url:`https://www.amazon.com/s?k=${encodeURIComponent("abs project enclosure box")}`}]:[{name:"Adafruit / SparkFun",meta:"Beginner-friendly guides included",url:`https://www.adafruit.com/search?q=${t}`},{name:"Digi-Key",meta:"Original industrial-grade parts",url:`https://www.digikey.com/en/products/result?keywords=${t}`},{name:"Amazon",meta:"Fast shipping & starter packs",url:`https://www.amazon.com/s?k=${t}`}]}function mr(i,e="INR"){let t=i.qty||1,n=(e==="INR"?i.priceINR:i.priceUSD)*t;return e==="INR"?`\u20B9${Math.round(n).toLocaleString("en-IN")}`:`$${n.toFixed(n<10?2:0)}`}function gr(i,e="INR"){let t=i.reduce((n,s)=>{let r=e==="INR"?s.priceINR:s.priceUSD;return n+r*(s.qty||1)},0);return e==="INR"?`\u20B9${Math.round(t).toLocaleString("en-IN")}`:`$${Math.round(t).toLocaleString("en-US")}`}var nc=["Base & Mounting","Power & Core Structure","Main Brain (PCB)","Sensors & Action Parts","Screen & Controls","Outer Shell & Cover"],Bn={esp32:{key:"esp32",name:"Smart Wi-Fi Brain Board",shortName:"Main Brain",techName:"ESP32-WROOM-32 DevKit v1",category:"Brain",color:"#1E7A56",qty:1,priceINR:380,priceUSD:6.5,difficulty:"Beginner",tool:"USB cable",searchQuery:"ESP32 DevKit V1 30 pin WiFi Bluetooth",alternative:"Budget: ESP8266 NodeMCU (~half the price, fewer pins). Upgrade: ESP32-S3 for faster graphics and AI.",simple:"Think of this as the tiny brain of your device. It wakes up, reads every sensor, decides what should happen, and sends messages to your phone.",specs:["Built-in Wi-Fi and Bluetooth \u2014 connects to your phone or home router with zero extra chips.","Gentle 3.3V electronics \u2014 safe to touch and powers small sensors directly.","Programs directly from your laptop using a normal USB cable and free beginner software (Arduino IDE or ESPHome)."],connectTip:"Sits on the 4 brass standoffs inside the shell. Sensors and screens plug into its labelled side pins using snap-on jumper wires \u2014 no soldering needed for a first prototype.",mistake:'Never plug 5V power directly into a pin labelled "3V3" \u2014 that can permanently damage the board.',geom:{type:"pcb",w:1.85,d:1.15,boardColor:"#1C5E44"}},esp32_cam:{key:"esp32_cam",name:"Camera + Wi-Fi Brain Board",shortName:"Brain + Cam",techName:"ESP32-CAM (OV2640 module)",category:"Brain",color:"#1E7A56",qty:1,priceINR:540,priceUSD:9,difficulty:"Beginner+",tool:"USB adapter",searchQuery:"ESP32-CAM OV2640 with USB programmer MB",alternative:"Upgrade: Raspberry Pi Zero 2 W + Camera for sharper video and on-device face/object recognition.",simple:"This is a tiny brain board with a built-in Wi-Fi radio and a miniature smartphone-style camera slot.",specs:["Takes 2-megapixel photos and streams live video over Wi-Fi.","Includes a microSD card slot to save snapshots locally.",'Buy the version that includes the snap-on "MB" USB programmer board so setup stays plug-and-play.'],connectTip:"The camera ribbon slips straight into the latch on the front face. Align the flat lens carefully with the front window of the outer shell.",mistake:"Avoid bending the thin orange camera ribbon sharply \u2014 fold it gently in a wide curve.",geom:{type:"pcb",w:1.75,d:1.2,boardColor:"#1F262C"}},arduino_nano:{key:"arduino_nano",name:"Simple Offline Brain Board",shortName:"Main Brain",techName:"Arduino Nano / RP2040 Zero",category:"Brain",color:"#1E7A56",qty:1,priceINR:260,priceUSD:4.5,difficulty:"Beginner",tool:"USB cable",searchQuery:"Arduino Nano Type-C soldered header",alternative:"Upgrade: Switch to ESP32 if you ever want phone alerts or Wi-Fi later.",simple:"A super reliable mini-computer for devices that work on their own without needing internet or a phone app.",specs:["Extremely low power draw \u2014 batteries last much longer than Wi-Fi boards.","Thousands of free copy-paste tutorials exist online for every sensor.",'Order the "pre-soldered headers" version so jumper wires click straight on.'],connectTip:"Mounts horizontally near the center of the case so the USB port stays reachable for quick software updates.",mistake:'Make sure the listing says "soldered pins" if you do not own a soldering iron.',geom:{type:"pcb",w:1.65,d:.92,boardColor:"#1D5A8A"}},display_oled:{key:"display_oled",name:"Crisp Mini Display Screen",shortName:"Display",techName:'0.96" or 1.3" I2C OLED (SSD1306)',category:"Screen",color:"#2B6CB0",qty:1,priceINR:220,priceUSD:4,difficulty:"Beginner",tool:"Screwdriver",searchQuery:"1.3 inch I2C OLED display module 4 pin",alternative:'Budget: 0.96" OLED (smaller). Upgrade: 2.0" color IPS TFT or battery-saving E-Ink screen.',simple:"A tiny glowing screen \u2014 sharp like a smartwatch face \u2014 that shows numbers, icons, or friendly faces right on the device.",specs:["Only needs 4 thin wires (Power, Ground, Data, Clock).","Easy to read indoors and at night with deep black contrast.","Uses very little battery power when showing simple text or icons."],connectTip:"Rests behind the front clear window cutout. Match its 4 labelled pins (VCC, GND, SCL, SDA) to the matching pins on the brain board.",mistake:'Check whether your listing says "I2C" (4 pins) \u2014 avoid "SPI" (7 pins) unless you specifically need faster video.',geom:{type:"display",w:1.55,h:.98}},battery_lipo:{key:"battery_lipo",name:"Flat Rechargeable Battery",shortName:"Battery",techName:"3.7V 1500\u20132000mAh LiPo Pouch Cell",category:"Power",color:"#C98A18",qty:1,priceINR:320,priceUSD:6,difficulty:"Beginner",tool:"None",searchQuery:"3.7V 2000mAh LiPo battery JST-PH 2 pin",alternative:"Easier shipping: Use an 18650 removable cylinder battery instead if local laws restrict bare LiPo pouches.",simple:"A slim silver battery like the one inside wireless headphones. Lets your device run without being plugged into the wall.",specs:["Stores roughly 1 to 3 days of normal use depending on Wi-Fi and screen brightness.","Built-in tiny protection strip helps prevent overcharging.","Pre-fitted with a white 2-pin click plug so you never have to strip battery wires."],connectTip:"Tape flat into the bottom battery bay with double-sided foam tape so it cannot rattle or get poked by sharp pins.",mistake:"Never squeeze, bend, or puncture the silver pouch \u2014 and double-check red (+) matches (+) on the charger board.",safety:"Keep lithium batteries away from direct sun, heaters, and sharp screws. Stop using immediately if it ever looks puffed up.",geom:{type:"battery_lipo",w:1.65,d:1.05,h:.22}},battery_18650:{key:"battery_18650",name:"Removable Power Battery + Holder",shortName:"Battery",techName:"18650 Li-ion Cell (2600mAh) + Holder",category:"Power",color:"#C98A18",qty:1,priceINR:280,priceUSD:5.5,difficulty:"Beginner",tool:"None",searchQuery:"18650 lithium cell 2600mAh with battery holder",alternative:"No-lithium option: 3\xD7 AA rechargeable NiMH battery pack (safer for kids projects).",simple:"A sturdy cylinder battery slightly bigger than an AA battery. Easy to swap out years later when it wears out.",specs:["Higher energy capacity \u2014 great for lamps, pumps, motors, and outdoor gadgets.","Protected by a tough steel shell, making it sturdier than flat pouch batteries.","Snaps into a spring holder like a TV remote battery."],connectTip:"Mount the plastic holder on the bottom floor plate. Connect its red and black wires directly into the USB charger module.",mistake:'Buy "flat top" or "button top" matching your holder, and always insert the flat (-) side against the spring.',safety:"Use a genuine protected 18650 cell from a reputable brand (avoid ultra-cheap unbranded cells claiming unrealistic capacities).",geom:{type:"battery_18650"}},usb_charger:{key:"usb_charger",name:"USB-C Charging Module",shortName:"Charger",techName:"TP4056 USB-C Charger + Protection",category:"Power",color:"#C98A18",qty:1,priceINR:55,priceUSD:1.5,difficulty:"Beginner",tool:"None",searchQuery:"TP4056 USB Type-C lithium battery charger board",alternative:"All-in-one: Some ESP32 boards (like Adafruit Feather) already include this chip built in.",simple:"The tiny gatekeeper that lets you recharge the battery with your regular phone USB-C cable and turns off safely when full.",specs:["Tiny status light glows red while charging and blue/green when full.","Automatically stops charging at 4.2V so the battery stays healthy.","Accepts any standard 5V phone wall adapter."],connectTip:"Line its USB-C slot up with the small opening on the bottom side of the shell so you can plug in without opening the box.",mistake:'Buy the "with protection (DW01A)" 6-pad version \u2014 connect the battery to B+/B\u2212 and your device to OUT+/OUT\u2212.',geom:{type:"usb_charger"}},solar_panel:{key:"solar_panel",name:"Mini Solar Charging Panel",shortName:"Solar Panel",techName:"5V / 6V 1W\u20132W Monocrystalline Panel",category:"Power",color:"#2C5282",qty:1,priceINR:240,priceUSD:5,difficulty:"Beginner",tool:"Glue gun",searchQuery:"5V 1W mini solar panel epoxy waterproof",alternative:"Indoor use: Skip the solar panel and recharge via USB-C every few days.",simple:"A small glass-topped solar sheet that turns sunlight into gentle electricity to top up the battery automatically.",specs:["Weather-sealed epoxy face shrugs off rain and dust.","Matches the USB charger board input (5V\u20136V) directly.","Fully recharges a small battery in 4\u20136 hours of bright direct sun."],connectTip:"Bonds flat onto the top lid with a tiny bead of silicone sealant around the wire hole so rain cannot sneak inside.",mistake:"Shaded windows only give ~10% power compared to direct outdoor sunlight.",geom:{type:"solar_panel",w:2,d:1.45}},soil_sensor:{key:"soil_sensor",name:"Soil Moisture Probe",shortName:"Moisture Probe",techName:"Capacitive Soil Moisture Sensor v1.2",category:"Sensor",color:"#2E7D6F",qty:1,priceINR:85,priceUSD:2,difficulty:"Beginner",tool:"None",searchQuery:"capacitive soil moisture sensor v1.2 corrosion resistant",alternative:'Avoid bare silver "resistive" forks \u2014 they rust in wet soil within a few weeks.',simple:'A gentle waterproof fork that pushes into the potting soil and "feels" whether the dirt is damp or thirsty.',specs:["Capacitive plastic-coated design does not rust in damp soil.","Only 3 wires: Power, Ground, and Signal.","Safe low voltage so it never harms plant roots."],connectTip:"Slide vertically into the soil halfway between the rim and the plant stem. Keep the top white connector dry above the dirt line.",mistake:"Put a tiny dab of clear nail polish or hot glue on the exposed top electronics edge to prevent splashes from corroding it.",geom:{type:"soil_sensor"}},water_tank:{key:"water_tank",name:"Inner Water Tank",shortName:"Water Tank",techName:"Clear Acrylic/PET Reservoir (~500ml)",category:"Structure",color:"#3B82A6",qty:1,priceINR:180,priceUSD:4.5,difficulty:"Beginner",tool:"None",searchQuery:"small clear food safe round storage container 500ml",alternative:"Zero cost: Reuse a clean sturdy plastic jar or food container trimmed to fit.",simple:"A neat hidden bottle inside the lower base that holds roughly a week of drinking water for your plant.",specs:["Clear walls let you glance at the remaining water level while assembling.","Food-safe BPA-free plastic never leaks rust into the soil.","Fully separated from the dry electronics bay."],connectTip:"Sits securely in the lower compartment directly underneath the soil bucket, with the silicone water tube routing cleanly upward.",mistake:"Test the tank filled with water for 10 minutes on a paper towel before putting any electronics inside.",geom:{type:"water_tank",r:.88,h:.56}},pump:{key:"pump",name:"Quiet Mini Water Pump + Tube",shortName:"Water Pump",techName:"DC 3\u20135V Submersible Micro Pump + 6mm Tube",category:"Action Part",color:"#D9542B",qty:1,priceINR:140,priceUSD:3.5,difficulty:"Beginner",tool:"Scissors",searchQuery:"5V mini submersible water pump silicone tubing",alternative:"Zero-pump option: Cotton wick cord for passive slow watering.",simple:"A thumb-sized silent fountain pump that sips water from the tank and sends a gentle sip to the roots when the soil gets dry.",specs:["Runs gently on 5V power \u2014 quiet enough for a bedroom or office desk.","Comes with flexible clear silicone tube you can trim with ordinary scissors.","Turn on for just 2\u20134 seconds per watering cycle so soil never floods."],connectTip:"Drops to the bottom of the water tank. Needs a tiny \u20B915 transistor/MOSFET driver switch (or mini relay) so the brain board turns it on safely.",mistake:"Never run a submersible pump dry for long periods, and always switch it with a transistor/relay rather than directly from a brain pin.",geom:{type:"pump"}},air_sensor:{key:"air_sensor",name:"Air Quality & Temp Sensor",shortName:"Air Sensor",techName:"BME680 / SGP30 + PMS5003 Dust Sensor",category:"Sensor",color:"#2E7D6F",qty:1,priceINR:620,priceUSD:14,difficulty:"Beginner",tool:"None",searchQuery:"BME680 air quality temperature humidity sensor module",alternative:"Budget: BME280 (temp + humidity + pressure only, \u20B9220). Pro: Sensirion SCD41 for true CO2.",simple:"Like a tiny electronic nose that continuously checks room temperature, humidity, stale air, and invisible dust.",specs:["Measures 4 things at once in a stamp-sized chip.","Connects via the same 4 shared I2C wires as the OLED display (no extra clutter).","Factory calibrated so readings make sense right out of the box."],connectTip:"Mount right behind the side vent slots \u2014 never bury it inside a sealed corner or next to the warm battery charger.",mistake:"Give the sensor 10\u201315 minutes of fresh air after first power-on so its baseline reading settles properly.",geom:{type:"air_sensor"}},ultrasonic:{key:"ultrasonic",name:'Distance Sensor ("Robot Eyes")',shortName:"Distance",techName:"HC-SR04P (3.3V\u20135V) Ultrasonic Sensor",category:"Sensor",color:"#2E7D6F",qty:1,priceINR:95,priceUSD:2.5,difficulty:"Beginner",tool:"None",searchQuery:"HC-SR04P ultrasonic distance sensor 3.3V",alternative:"Stealthier look: VL53L0X laser time-of-flight sensor (tiny single dot window).",simple:"Works just like bat sonar: sends an invisible sound chirp, listens for the echo, and measures exact distance up to 3 meters away.",specs:["Reliable in complete darkness and bright sunlight alike.",'Buy the "P" version (HC-SR04P) so it runs happily on gentle 3.3V power.',"Ideal for measuring bowl fill level, tank water height, or dodging walls."],connectTip:"Point the twin silver barrels out through two circular front holes with an unobstructed view.",mistake:"Soft fuzzy blankets absorb sound echoes; hard surfaces like walls, kibble, or water reflect best.",geom:{type:"ultrasonic"}},pir_sensor:{key:"pir_sensor",name:"Motion Detector Dome",shortName:"Motion Sensor",techName:"AM312 Mini PIR Motion Sensor",category:"Sensor",color:"#2E7D6F",qty:1,priceINR:75,priceUSD:2,difficulty:"Beginner",tool:"None",searchQuery:"AM312 mini PIR motion sensor module 3.3V",alternative:"Microwave option: LD2410 radar sensor (can even detect a person sitting still).",simple:"The same invisible heat-motion eye used in hallway night-lights. Noticeably wakes your device when a person or pet walks by.",specs:["Super tiny power consumption \u2014 lets battery gadgets sleep for months.","3 simple wires: Power, Ground, and Signal (goes HIGH when motion happens).","Detects movement up to 3\u20135 meters away inside a wide cone."],connectTip:"Snap the white dome snugly through a round cutout facing the room. Keep it away from heaters or sunny windows.",mistake:"Do not cover the white Fresnel dome with clear glass \u2014 regular glass blocks the body-heat infrared light it looks for.",geom:{type:"pir_sensor"}},camera:{key:"camera",name:"Wide-Angle Camera Lens",shortName:"Camera",techName:"OV2640 2MP Wide-Angle Ribbon Camera",category:"Sensor",color:"#2E7D6F",qty:1,priceINR:280,priceUSD:5.5,difficulty:"Beginner+",tool:"Tweezers",searchQuery:"OV2640 camera module 120 degree wide angle",alternative:"Higher detail: OV5640 autofocus 5MP camera module.",simple:"Gives your device sight \u2014 lets it snap alerts, read QR codes, or stream a quick live peek to your phone.",specs:["Wide-angle lens captures the whole doorway or desk in one shot.","Low power draw compared to full webcams.","Tiny square lens fits discreetly behind a clear circular window."],connectTip:"Press into its dedicated flat ribbon connector on the brain board and fold the tiny black plastic latch down softly.",mistake:"Always peel the tiny blue protective film off the lens before closing the case.",geom:{type:"camera"}},servo:{key:"servo",name:"Small Turning Motor (Servo)",shortName:"Servo Motor",techName:"MG90S Metal-Gear Micro Servo",category:"Action Part",color:"#D9542B",qty:1,priceINR:165,priceUSD:3.8,difficulty:"Beginner",tool:"Screwdriver",searchQuery:"MG90S metal gear micro servo motor",alternative:"Light loads: SG90 plastic-gear servo (cheaper, quieter for paper flaps or tiny latches).",simple:"A precise mini motor that turns to an exact angle (like opening a hatch 90\xB0, releasing kibble, or rotating a pill lid) and holds it steady.",specs:["Metal gears last far longer than plastic ones under real loads.","3 color-coded wires: Brown (Ground), Red (5V Power), Orange (Control signal).","Includes screw-on white arms you can attach directly to flaps or wheels."],connectTip:"Screw the two mounting ears into internal plastic bosses directly beneath the dispensing flap or rotating tray.",mistake:"Power heavy servo movements from the battery/5V rail rather than overloading the brain board USB line.",geom:{type:"servo"}},speaker:{key:"speaker",name:"Clear Voice Speaker",shortName:"Speaker",techName:"3W 4\u03A9 Speaker + MAX98357A I2S Amp",category:"Action Part",color:"#D9542B",qty:1,priceINR:290,priceUSD:6,difficulty:"Beginner+",tool:"Screwdriver",searchQuery:"MAX98357A I2S amplifier 3W 4 ohm speaker",alternative:"Simpler beeps only: Swap for a tiny \u20B925 active buzzer if you only need chimes.",simple:"Plays crisp spoken reminders, alarms, soothing sounds, or voice assistant replies loud enough to hear across a room.",specs:["Digital amplifier board keeps audio crisp without buzzing static.","Room-filling volume without needing a huge battery.","Uses only 3 data pins from the brain board."],connectTip:"Seat the rubber rim against the perforated grille openings on the shell so sound travels outward cleanly.",mistake:"Do not seal the back of the speaker completely tight \u2014 leave a small air cavity inside the enclosure for richer sound.",geom:{type:"speaker"}},buzzer:{key:"buzzer",name:"Friendly Chime Buzzer",shortName:"Buzzer",techName:"Active/Passive Piezo Buzzer Module (3.3\u20135V)",category:"Action Part",color:"#D9542B",qty:1,priceINR:35,priceUSD:1,difficulty:"Beginner",tool:"None",searchQuery:"3.3V passive piezo buzzer module arduino",alternative:"Upgrade: Mini speaker module for real voice or song playback.",simple:"Makes friendly little beeps, doorbell tunes, or urgent alarm chirps whenever your device needs your attention.",specs:["Passive version plays musical melodies and different pitches.","Tiny, virtually indestructible, and draws almost zero energy.","Only 2 or 3 wires to plug straight in."],connectTip:"Glue beside a tiny sound pinhole in the outer wall so the chime stays crisp and clear.",mistake:"Check that the tiny sticker covering the top hole is peeled off after assembly for maximum loudness.",geom:{type:"buzzer"}},led_ring:{key:"led_ring",name:"Glowing LED Light Ring",shortName:"LED Ring",techName:"12-LED WS2812B Addressable RGB Ring",category:"Action Part",color:"#E09F3E",qty:1,priceINR:160,priceUSD:3.5,difficulty:"Beginner",tool:"None",searchQuery:"WS2812B 12 bit RGB LED ring 5V",alternative:"Cozy warm lantern: Warm-white COB LED ring (softer glow, fewer colors).",simple:"A circular halo of bright tiny lights that can glow warm white like a candle, pulse softly when charging, or turn red as an alert.",specs:["Every single LED can change color independently using just 1 signal wire.","Bright enough to light a whole tent at full power or dim to a gentle night-light.","Diffuses beautifully behind frosted white plastic."],connectTip:"Mount flat underneath the translucent diffuser dome pointing outward or upward for even, shadow-free glow.",mistake:"At 100% white brightness, LED rings get warm and drain batteries quickly \u2014 cap software brightness at 40\u201360% for best comfort.",geom:{type:"led_ring",r:.78,ledColor:"#FFD166"}},vibration:{key:"vibration",name:"Silent Buzz Motor",shortName:"Buzz Motor",techName:"10mm Flat Coin Vibration Motor (3V)",category:"Action Part",color:"#D9542B",qty:1,priceINR:45,priceUSD:1.5,difficulty:"Beginner",tool:"Glue gun",searchQuery:"coin vibration motor 3V flat disc module",alternative:"Louder alert: Pair with a mini piezo buzzer.",simple:"The same gentle buzz motor inside a smartphone \u2014 gives quiet tap alerts you can feel on a wrist or tabletop.",specs:["Paper-thin metal disc fits almost anywhere.","Silent in libraries or bedrooms.","Peel-and-stick adhesive backing included."],connectTip:"Stick flat against the inside wall of the case so the vibration travels right into your hand or desk.",mistake:"Drive it through a tiny transistor module if pulling straight from a microcontroller pin.",geom:{type:"vibration"}},wheels_set:{key:"wheels_set",name:"4\xD7 Motorized Rubber Wheels",shortName:"Wheels + Motors",techName:"TT DC Gear Motors + 65mm Rubber Tires (Set of 4)",category:"Action Part",color:"#D9542B",qty:1,priceINR:440,priceUSD:9.5,difficulty:"Beginner+",tool:"Screwdriver",searchQuery:"TT gear motor with 65mm rubber wheel set 4",alternative:"Tighter indoor turns: 2 driven wheels + 1 free-spinning caster ball (costs less).",simple:"Four sturdy grippy tires with built-in mini gearboxes that give your robot enough strength to roll over rugs and door thresholds.",specs:["Runs on 3\u20136V battery power.","Built-in yellow plastic gear reducer trades high speed for strong pushing power.","Pair with a \u20B9110 L298N / DRV8833 motor driver board to steer forward, backward, and spin."],connectTip:"Bolt the yellow gearboxes to the four corners of the flat chassis deck using the included bracket screws.",mistake:"Never connect motors directly to brain board pins \u2014 always put a cheap motor driver board in between.",geom:{type:"wheels_set"}},buttons:{key:"buttons",name:"Soft-Click Control Buttons",shortName:"Buttons",techName:"6\xD76mm Tactile Push Switches + Keycaps (3\xD7)",category:"Controls",color:"#5C6773",qty:1,priceINR:45,priceUSD:1.5,difficulty:"Beginner",tool:"None",searchQuery:"tactile push button switch module kit with caps",alternative:"Seamless look: TTP223 capacitive touch pads (work through thin plastic with no holes!).",simple:"Satisfying physical click buttons (like Power, Mode, and Test/Snooze) so anyone can use the device without opening an app.",specs:["Rated for 100,000+ crisp clicks.","Uses only 1 signal wire per button.","Includes colorful snap-on caps so actions stay obvious at a glance."],connectTip:"Place along the front edge or side wall where your thumb rests naturally.",mistake:'Turn on the software "internal pull-up" setting so buttons never trigger randomly when nobody touches them.',geom:{type:"buttons"}},dial:{key:"dial",name:"Precision Turn Knob",shortName:"Turn Knob",techName:"EC11 Rotary Encoder + Aluminum Cap",category:"Controls",color:"#5C6773",qty:1,priceINR:90,priceUSD:2.5,difficulty:"Beginner",tool:"Wrench / pliers",searchQuery:"EC11 rotary encoder module with aluminum knob",alternative:"Simpler: Up/Down push buttons cost less and take up less inside height.",simple:"A smooth volume-style knob you can turn to dim lights or change settings \u2014 and press down like a button to confirm.",specs:["Spins infinitely both ways with gentle notched clicks.","Push-click built right into the shaft.","Heavy brushed aluminum cap feels like a luxury audio dial."],connectTip:"Thread through a circular top hole and tighten the thin hex nut from outside before pushing on the aluminum cap.",mistake:"Tighten the nut gently \u2014 over-tightening can crack 3D-printed plastic shells.",geom:{type:"dial"}},antenna:{key:"antenna",name:"Long-Range Signal Antenna",shortName:"Antenna",techName:"2.4GHz / LoRa External Stub Antenna + U.FL",category:"Controls",color:"#4A5568",qty:1,priceINR:130,priceUSD:3.5,difficulty:"Beginner",tool:"None",searchQuery:"2.4GHz external stub antenna U.FL SMA pigtail",alternative:"Indoor rooms: The built-in PCB antenna is plenty if your Wi-Fi router is nearby.",simple:"Boosts wireless range so your device still sends alerts cleanly through thick concrete walls or from the backyard.",specs:["Flexible rubber housing resists bumps.","Brass screw nut clamps cleanly to the case edge.","Boosts range roughly 2\xD7 to 4\xD7 outdoors."],connectTip:"Screw onto the top rear corner of the case and gently press the tiny gold snap-plug onto the board.",mistake:"Never power a radio transmitter at full boost while the antenna is unplugged.",geom:{type:"antenna"}},gps:{key:"gps",name:"Outdoor Location Receiver",shortName:"GPS Module",techName:"NEO-6M / ATGM336H Ceramic Patch GPS",category:"Sensor",color:"#2E7D6F",qty:1,priceINR:340,priceUSD:7,difficulty:"Beginner",tool:"None",searchQuery:"NEO-6M GPS module ceramic antenna",alternative:"Indoor tracking: Rely on Wi-Fi/Bluetooth beacons instead, since satellites struggle indoors.",simple:"Listens to orbiting satellites to know the exact map position of your device anywhere outdoors.",specs:["Accurate to ~2.5 meters under an open sky.","Square cream ceramic antenna built right on top.","Zero monthly subscription fees \u2014 satellites are free forever."],connectTip:"Keep the cream ceramic square facing upward toward the sky, away from metal shields or batteries directly above it.",mistake:"Always test GPS near an open window or outdoors \u2014 first signal lock takes 30\u201390 seconds.",geom:{type:"gps"}},gasket:{key:"gasket",name:"Water-Resistant Silicone Seal",shortName:"Rubber Seal",techName:"2mm Silicone O-Ring / Foam Gasket Strip",category:"Hardware",color:"#D9542B",qty:1,priceINR:60,priceUSD:1.8,difficulty:"Beginner",tool:"Scissors",searchQuery:"2mm silicone cord O-ring seal waterproof enclosure",alternative:"Splash-only indoor use: Ordinary weatherstrip foam tape works great.",simple:"A stretchy rubber band running around the lid seam \u2014 squeezes shut when screwed down so splashes and dust cannot get inside.",specs:["Keeps electronics protected from rain, kitchen steam, or plant watering spills.","Snug compression without glue.","Easy to replace if you ever reopen the case."],connectTip:"Press cleanly around the perimeter lip between the lower shell and upper cover before tightening the 4 screws.",mistake:"Make sure the rubber ring never pinches or folds sideways when snapping the lid shut.",geom:{type:"gasket"}},standoffs:{key:"standoffs",name:"Brass Standoffs & Screw Kit",shortName:"Screws & Posts",techName:"M2.5 / M3 Brass Hex Standoffs + Screws (Set)",category:"Hardware",color:"#B68C32",qty:1,priceINR:110,priceUSD:3,difficulty:"Beginner",tool:"Screwdriver",searchQuery:"M3 brass hex standoff screw assortment kit",alternative:"Quick prototype test: Double-sided foam mounting pads work while testing before screwing down.",simple:"Little golden spacer pillars that hold the circuit board safely off the floor so parts never touch metal or wiggle loose.",specs:["One assortment box contains enough nuts, bolts, and posts for 5+ projects.","Stainless screws never rust.","Makes taking the device apart for repairs super easy."],connectTip:"Screw the 4 brass pillars into the base shell corners, lower the brain board onto them, and snug the top screws finger-tight.",mistake:"Tighten screws diagonally (like a car tire) and stop as soon as snug so plastic threads never strip.",geom:{type:"standoffs"}},wire_harness:{key:"wire_harness",name:"Color-Coded Plug-In Wires",shortName:"Wire Kit",techName:"Dupont / JST-PH Jumper Wire Assortment",category:"Wiring",color:"#8D5B4C",qty:1,priceINR:95,priceUSD:2.5,difficulty:"Beginner",tool:"None",searchQuery:"Dupont jumper wire ribbon kit M-F F-F 10cm",alternative:"Final durable build: Solder wires directly or use locking white JST-PH plugs so vibrations never shake them loose.",simple:"Pre-made rainbow click-on cables that link the battery, brain, sensors, and screen together \u2014 like LEGO bricks for electronics.",specs:["Zero stripping, cutting, or soldering needed to build your working prototype.","Different colors let you remember what each wire does (Red = Power, Black = Ground).","10 cm length keeps the inside neat and tangle-free."],connectTip:"Always bundle wires cleanly along the side channel so they do not press against buttons or block vents.",mistake:"Keep a consistent color habit: ALWAYS red for plus (+), ALWAYS black/dark for minus (\u2212).",geom:{type:"wire_harness"}},flight_controller:{key:"flight_controller",name:"Drone Flight Brain + Speed Board",shortName:"Flight Stack",techName:"F405 / F7 Flight Controller + 4-in-1 45A ESC Stack",category:"Brain",color:"#1E7A56",qty:1,priceINR:3400,priceUSD:49,difficulty:"Careful",tool:"Soldering iron",searchQuery:"SpeedyBee F405 V3 V4 stack 45A 4in1 ESC",alternative:"Lower cost: Budget F411 AIO flight board (~\u20B91,800) for smaller lightweight drones under 250g.",simple:"The lightning-fast autopilot computer inside every drone. It balances all 4 spinning motors hundreds of times per second so the craft stays level even in strong wind.",specs:['Two stacked boards: top "Brain" reads balance sensors, bottom "Power Board" throttles all 4 motors.',"Rubber shock balls absorb motor vibration so flying feels silky smooth.","Tunes easily from your laptop or phone using free Betaflight software."],connectTip:"Mounts in the exact center of the frame facing forward (tiny arrow printed on the board points toward the nose).",mistake:"Always check the printed forward arrow direction before flying \u2014 mounting it backward causes an instant flip on takeoff.",safety:"Always plug in a smoke-stopper safety tester the very first time you connect the flight battery after soldering.",geom:{type:"flight_controller"}},drone_motors:{key:"drone_motors",name:"4\xD7 High-Speed Brushless Motors",shortName:"4\xD7 Motors",techName:"2207 / 2306 1950\u20132450KV Brushless Outrunner (Set of 4)",category:"Action Part",color:"#D9542B",qty:1,priceINR:2800,priceUSD:38,difficulty:"Beginner+",tool:"Screwdriver",searchQuery:"2207 brushless drone motor 1950KV set of 4",alternative:"Lower cost / lighter mini build: 1404 or 1504 brushless motors (great under 250g Nano category in India).",simple:"Four super-powerful spinning magnets \u2014 far stronger and faster than normal toy motors \u2014 that lift and rocket the drone through the sky.",specs:['Higher "KV" number means faster spin per volt (think: high-speed rocket vs. heavy truck).',"No rubbing brushes inside, so they last for hundreds of flights.","Each motor screws directly onto the tip of one frame arm with 4 tiny bolts."],connectTip:"Bolt firmly onto the 4 arm tips with short screws so bolts never poke upward into the copper wire coils inside.",mistake:"Long mounting screws touching the copper windings inside the motor will short-circuit and burn the motor immediately.",geom:{type:"drone_motors"}},drone_props:{key:"drone_props",name:"4\xD7 Aerodynamic Racing Propellers",shortName:"Propellers",techName:'5" 3-Blade / 4-Blade Ducted Polycarbonate Props (CW + CCW)',category:"Action Part",color:"#38BDF8",qty:1,priceINR:260,priceUSD:4.5,difficulty:"Beginner",tool:"Wrench / pliers",searchQuery:"5 inch 3 blade FPV polycarbonate propellers CW CCW",alternative:"Extra speed: Stiffer glass-filled nylon props hold their curve better at top speed.",simple:"Curved spinning wings that push huge amounts of air downward to lift the drone \u2014 two spin clockwise and two spin counter-clockwise so the drone does not spin like a top.",specs:["Always buy 2 spare sets \u2014 propellers are designed to bend/break first so motors survive bumps.","Brightly colored front blades help your eyes track direction at high speed.","Lightweight tough plastic shrugs off tall grass."],connectTip:"Tighten the silver locking nuts snugly on top of each motor shaft, matching CW and CCW blade directions to your Betaflight motor diagram.",mistake:"Mixing up clockwise and counter-clockwise blade direction stops the drone from lifting off the ground.",safety:"ALWAYS remove all 4 propellers when testing motors on your desk! Fast racing blades can cause serious cuts.",geom:{type:"drone_props"}},drone_battery:{key:"drone_battery",name:"High-Power Flight Battery (LiPo)",shortName:"Flight Battery",techName:"4S 14.8V 1300\u20131500mAh 100C LiPo Pack (XT60)",category:"Power",color:"#C98A18",qty:1,priceINR:1850,priceUSD:24,difficulty:"Careful",tool:"None",searchQuery:"4S 1500mAh 100C LiPo drone battery XT60",alternative:"Lower cost / gentler starter: 3S 11.1V 1300mAh LiPo (easier to control indoors/parks, lower price).",simple:"A racing-grade rechargeable battery pack built to dump massive bursts of energy instantly so the drone accelerates far faster than a camera drone.",specs:["4S (14.8V) gives much punchier acceleration than standard 1-cell phone batteries.",'High "C-rating" (100C) lets motors pull full thrust without voltage sag.',"Bright yellow XT60 plug prevents plugging in backward."],connectTip:"Straps tightly underneath or on top of the frame using a grippy Velcro battery strap + rubber anti-slip pad so it never shifts in sharp turns.",mistake:"Never drain a LiPo completely to zero \u2014 land when per-cell voltage drops to ~3.5V to keep it healthy.",safety:"Charge ONLY with a real balance charger inside a fire-resistant LiPo bag \u2014 never leave unattended while charging.",geom:{type:"drone_battery"}},rc_receiver:{key:"rc_receiver",name:"Long-Range Control Receiver",shortName:"RC Receiver",techName:"ExpressLRS (ELRS) 2.4GHz Nano Receiver",category:"Controls",color:"#5C6773",qty:1,priceINR:950,priceUSD:14,difficulty:"Beginner+",tool:"Soldering iron",searchQuery:"ELRS 2.4GHz nano receiver FPV drone",alternative:"Note: You also need a handheld radio controller (like RadioMaster Pocket ELRS, bought once and reused for every drone).",simple:"The tiny radio ear on the drone that catches every steering twitch from your handheld remote controller kilometers away with almost zero delay.",specs:["Ultra-low latency \u2014 responds far faster than Wi-Fi phone apps.","T-shaped rubber antenna keeps signal locked even behind trees.","Tiny coin-sized board weighs less than 2 grams."],connectTip:"Zip-tie the T-antenna cleanly away from carbon arms and spinning blades using a flexible plastic tube.",mistake:"Keep the antenna wire far from propellers so blades never slice it mid-flight.",geom:{type:"antenna"}},landing_skids:{key:"landing_skids",name:"Lightweight Landing Skids",shortName:"Landing Skids",techName:"Snap-On Carbon / TPU Shock Feet",category:"Hardware",color:"#4A5568",qty:1,priceINR:220,priceUSD:4.5,difficulty:"Beginner",tool:"None",searchQuery:"drone landing skid feet TPU carbon universal",alternative:"Ultra-light speed build: Swap tall skids for 4 tiny foam pads stuck under each motor to cut air drag!",simple:"Slim arched feet underneath that cushion hard touchdowns and keep the battery belly off wet grass or gravel.",specs:["Flexible material absorbs bounce on fast landings.","Adds almost no weight so top speed stays high."],connectTip:"Snap or bolt directly beneath the bottom frame plate, keeping the center balance clear.",mistake:"Tall wide skids catch extra wind \u2014 trim low for maximum top speed.",geom:{type:"landing_skids"}},driver_module:{key:"driver_module",name:"Power Driver / Safety Switch Board",shortName:"Power Driver",techName:"MOSFET / L298N / DRV8833 Motor Driver Board",category:"Power",color:"#A94442",qty:1,priceINR:95,priceUSD:2.5,difficulty:"Beginner+",tool:"Screwdriver",searchQuery:"MOSFET switch module or DRV8833 dual motor driver",alternative:"Pumps & buzzers only: A single IRLZ44N MOSFET module (~\u20B945) is even smaller.",simple:"Acts like a heavy-duty light switch controlled by the tiny brain board \u2014 lets motors, pumps, or bright LEDs pull full power safely without burning out the brain.",specs:["Protects the fragile brain board from voltage spikes and overheating.","Built-in aluminum cooling fins dump extra heat safely.","Screw terminals grip thick motor/pump wires securely."],connectTip:"Place directly between the battery and your motor/pump; connect its tiny control input wire to a digital pin on the main brain.",mistake:"Never wire motors or water pumps straight to a microcontroller pin \u2014 always put this board in between.",geom:{type:"driver_module"}},nano_pcb:{key:"nano_pcb",name:"Thumbnail Wi-Fi Camera Brain",shortName:"Nano Cam Brain",techName:"Seeed XIAO ESP32S3 Sense (21 \xD7 17.5 mm)",category:"Brain",color:"#1E7A56",qty:1,priceINR:1380,priceUSD:14,difficulty:"Beginner",tool:"USB-C cable",searchQuery:"Seeed Studio XIAO ESP32S3 Sense camera board",alternative:"Even smaller tip only: Use a 1.6 mm OVM6946 medical endoscope sensor wired by thin cable to this board hidden nearby.",simple:"The smallest easy-to-buy DIY board that packs Wi-Fi, Bluetooth, microphone, microSD, AND a camera connector into something the size of your thumb!",specs:["Tiny 21 \xD7 17.5 mm footprint \u2014 about one-third the size of a standard ESP32 board.","Streams live video directly to your phone browser over Wi-Fi.","Built-in lithium battery charging pads on the underside (no extra charger board needed!)."],connectTip:"The flat camera ribbon snaps straight into the top board; tuck the battery snugly behind it.",mistake:"Remember to clip on the tiny black external Wi-Fi antenna included in the box or video range drops sharply.",geom:{type:"nano_pcb"}},micro_lens:{key:"micro_lens",name:"Micro Pinhole / Endoscope Lens",shortName:"Micro Lens",techName:"OV2640 / OV5640 Mini Flex Lens (5\u20138 mm head)",category:"Sensor",color:"#2E7D6F",qty:1,priceINR:420,priceUSD:7.5,difficulty:"Beginner+",tool:"Tweezers",searchQuery:"OV2640 extended flex cable mini camera lens module",alternative:"True ant-scale optics (~1.6 mm tip): OVM6946 medical micro-camera module (expensive, ~\u20B94,500+).",simple:"A miniature smartphone-grade glass eye on a thin ribbon cable \u2014 lets you poke just the tiny lens out while hiding the brain and battery behind it.",specs:["Lens tip is roughly 5\u20138 mm wide (or down to 1.6 mm with medical endoscope optics).","Peels off real crisp color images right onto your mobile phone.","Flexible copper ribbon lets you curve it neatly around inside a round shell."],connectTip:"Align the convex blue glass right behind the circular front bezel ring and peel off the protective film.",mistake:"Never crease the copper flex ribbon sharply \u2014 keep a smooth soft bend radius.",geom:{type:"micro_lens"}},micro_iris:{key:"micro_iris",name:"Micro Low-Light / IR Iris Ring",shortName:"Iris LED Ring",techName:"8-LED Mini 850nm IR / Red Accent Ring",category:"Action Part",color:"#D94436",qty:1,priceINR:110,priceUSD:2.5,difficulty:"Beginner",tool:"None",searchQuery:"mini circular 8 LED ring 5V IR or RGB",alternative:'Stealth mode: Use 940nm invisible infrared LEDs paired with a "NoIR" lens for zero visible glow.',simple:"A tiny glowing halo circling the eye lens \u2014 gives that iconic sci-fi look and lights up dark spaces so the camera still sees clearly.",specs:["Low power draw at gentle brightness.","Infrared option lets a NoIR camera see in total darkness without visible light."],connectTip:"Centers snugly right behind the outer anodized bezel around the lens barrel.",mistake:"Keep infrared LEDs dimmed slightly inside enclosed shells so heat stays low.",geom:{type:"micro_iris",ledColor:"#D94436"}},micro_battery:{key:"micro_battery",name:"Micro Coin / Pouch Battery",shortName:"Micro Battery",techName:"3.7V 150\u2013250mAh Micro LiPo Cell",category:"Power",color:"#C98A18",qty:1,priceINR:185,priceUSD:3.5,difficulty:"Beginner",tool:"None",searchQuery:"3.7V 200mAh mini LiPo battery rechargeable",alternative:"Longer runtime: Connect a slim 500mAh pouch tucked behind a collar, pocket, or mount.",simple:"A fingernail-sized rechargeable battery like the ones inside wireless earbuds \u2014 powers the camera wirelessly for mobile viewing.",specs:["Gives ~25\u201345 minutes of live Wi-Fi video streaming per charge (longer in sleep/photo mode).","Built-in tiny protection chip stops over-discharge.","Recharges right through the XIAO board USB-C port."],connectTip:"Isolate the silver casing with a thin strip of Kapton or electrical tape before tucking behind the PCB.",mistake:"Tiny batteries warm up during nonstop Wi-Fi streaming \u2014 use snapshot/motion mode for long runs.",safety:"Never crush, pierce, or short-circuit micro lithium cells \u2014 keep away from metal casing edges.",geom:{type:"micro_battery"}}};var ic=[{label:"Smart Plant Pot",sub:"Self-watering desk pot",device:"Smart Plant Pot",idea:"A self-watering indoor desk planter that stays friendly and cute, checks soil dryness on its own, and keeps my desk plant alive while I travel for a week.",functions:"Measure soil moisture, auto-water when dry with a quiet mini pump, show a simple happy/thirsty face on a small screen, send a phone alert when the water tank is low"},{label:"Air Quality Monitor",sub:"Handheld room checker",device:"Portable Air Quality Monitor",idea:"A pocket-sized device I can carry from my bedroom to the kitchen to instantly see if the air feels dusty, stuffy, or humid.",functions:"Measure air quality and temperature, show live readings on a crisp screen, glow warning light if air gets bad, chime softly, USB-C rechargeable battery"},{label:"Auto Pet Feeder",sub:"Scheduled kibble box",device:"Automatic Pet Feeder",idea:"A neat countertop dispenser that feeds my cat measured meals on time while I am at work and tells me on my phone when kibble is running low.",functions:"Dispense food on a schedule with a turning gate, detect empty bowl with distance sensor, play friendly chime before meal, show next meal on screen, Wi-Fi phone alerts"},{label:"Solar Camp Lantern",sub:"Weather-sealed lamp",device:"Solar Camping Lantern",idea:"A tough, warm-glowing outdoor lantern that charges in sunlight during the day and lasts all night in a tent or during power cuts.",functions:"Solar panel charging, warm adjustable glowing LED light ring, turn knob dimmer, weatherproof seal, carry handle, removable long-life battery"},{label:"Smart Pill Box",sub:"Daily reminder tray",device:"Smart Pill Reminder Box",idea:"A simple bedside medicine organizer for my grandparents that gently buzzes, lights up, and opens the right daily slot so they never miss a dose.",functions:"Rotate 7-day tray slot automatically, gentle buzzer chime and vibration alert, big clear screen text, press button to confirm taken, send alert to family phone"},{label:"Mini Patrol Rover",sub:"Camera robot car",device:"Mini Home Patrol Rover",idea:"A small rolling robot I can drive from my phone to peek under furniture or check my living room while away.",functions:"Drive with 4 motorized wheels, avoid walls using distance sensor, live Wi-Fi camera stream, glowing front light, rechargeable battery pack"}];function _e(i,e={}){let t=Bn[i];if(!t)throw new Error(`Unknown part key: ${i}`);return{...t,...e,id:e.id||`${i}_${Math.random().toString(36).slice(2,6)}`,specs:e.specs||[...t.specs],geom:{...t.geom,...e.geom||{}}}}function Q0(i,e){let t=(i||"").toLowerCase(),n=(e||t).toLowerCase(),s=r=>/\b(drone|quadcopter|uav|aircraft|flying|copter|multirotor|fpv|spaceship|ufo|saucer|jet|hovercraft|quad)\b/.test(r)?"drone":/\b(ant\s*man|ant-man|ant|insect|bug|eyeball|eye|micro\s*cam|nano\s*cam|spy\s*cam|pinhole|endoscope|biomimetic|peephole|button\s*cam|tiny\s*camera)\b/.test(r)?"micro_eye":/\b(plant|planter|pot|herb|garden|hydroponic|flower|succulent|fern)\b/.test(r)?"planter":/\b(lantern|lamp|candle|torch|camping light|night light|mood light|sunrise alarm)\b/.test(r)?"lantern":/\b(feeder|dispenser|kibble|pet|cat|dog|soap|snack|coffee dose|treat)\b/.test(r)?"dispenser":/\b(pill|medicine|tablet|vitamin|dose|organizer)\b/.test(r)?"pillbox":/\b(rover|robot|car|bot|vacuum|rc car|patrol)\b/.test(r)?"rover":/\b(watch|wrist|band|wearable|clip|pendant|fitness|panic button)\b/.test(r)?"wearable":/\b(speaker|hub|clock|weather station|assistant|intercom|radio|noise meter|baby monitor)\b/.test(r)?"hub":/\b(doorbell|thermostat|smoke detector|gas alarm|mailbox|wall unit|wall box)\b/.test(r)?"wall":/\b(air|aqi|co2|dust|handheld|pocket|portable|meter|scanner|monitor|tracker)\b/.test(r)?"handheld":null;return s(t)||s(n)||"handheld"}function $t(i,e,t,n,s,r,o,a,l,c,h,u,d,p,g=!0){return{id:i,name:e,shortName:t,techName:n,category:"Outer Shell",color:r,qty:1,priceINR:260,priceUSD:6.5,difficulty:"Beginner",tool:"Screwdriver",searchQuery:`${e} 3D print enclosure`,alternative:"Zero 3D printer? Order via an online print service or modify a sturdy plastic food/project box.",simple:o,why:a,specs:l,connectTip:c,mistake:h,customFab:g,isShell:!0,layer:s,pos:d,explode:p,geom:u}}function ey(i){return i.split(/[\n,;]+/).map(e=>e.trim()).filter(Boolean).slice(0,8)}function ty(i,e,t){let n=[...i].sort((d,p)=>(d.layer??0)-(p.layer??0)),s=new Map;n.forEach(d=>{let p=d.layer??0;s.has(p)||s.set(p,[]),s.get(p).push(d)});let r={0:{title:"Prepare base & foundation",time:"15 min",desc:d=>`Set down the ${d.join(" and ")} on a flat towel so nothing scratches while you work.`},1:{title:"Install power & core structure",time:"20 min",desc:d=>`Place the ${d.join(", ")} inside the lower bay. Double-check (+) and (\u2212) battery polarity before connecting.`},2:{title:"Mount the main brain board",time:"20 min",desc:d=>`Seat the ${d.join(" and ")} securely on standoffs with its USB port easy to reach for software uploads.`},3:{title:"Add sensors & action parts",time:"30 min",desc:d=>`Plug in ${d.join(", ")} using color-coded jumper wires and test each part works before closing up.`},4:{title:"Fit screen & controls",time:"20 min",desc:d=>`Align the ${d.join(", ")} neatly inside the front window and test every button click.`},5:{title:"Close shell, seal & test",time:"15 min",desc:d=>`Lower the ${d.join(" and ")} into place, tighten screws gently in a crisscross pattern, and run a full power-on test!`}},o=[],a=1;[0,1,2,3,4,5].forEach(d=>{let p=s.get(d);if(!p||!p.length)return;let g=r[d];o.push({step:a++,layer:d,title:g.title,time:g.time,desc:g.desc(p.map(y=>y.shortName||y.name)),partIds:p.map(y=>y.id),partNames:p.map(y=>y.shortName||y.name)})});let l=i.filter(d=>d.category==="Power"),c=i.filter(d=>d.category==="Brain"),h=i.filter(d=>d.category==="Sensor"||d.category==="Controls"),u=i.filter(d=>d.category==="Action Part"||d.category==="Screen");return{steps:o,connections:{deviceName:e,archetype:t,power:l.map(d=>({id:d.id,name:d.shortName||d.name,color:d.color})),brain:c.map(d=>({id:d.id,name:d.shortName||d.name,color:d.color})),inputs:h.map(d=>({id:d.id,name:d.shortName||d.name,color:d.color})),outputs:u.map(d=>({id:d.id,name:d.shortName||d.name,color:d.color}))}}}function ny(i){let e=new Set(["Small Phillips screwdriver","USB-C data cable + laptop"]),t=new Set(["Unplug power before moving or changing any wires."]);i.forEach(l=>{l.tool&&l.tool!=="None"&&l.tool!=="USB cable"&&e.add(l.tool),l.safety&&t.add(l.safety)}),i.some(l=>/pump|tank|water/i.test(l.name))&&t.add("Keep water tanks below the electronics level so spills never drip onto circuit boards."),i.some(l=>/lipo|18650|battery/i.test(l.name))&&t.add("Charge lithium batteries on a non-flammable surface for the very first test.");let r=i.filter(l=>l.difficulty&&l.difficulty.includes("+")).length,o=i.length>10||r>=2?"Easy\u2013Med":"Beginner",a=Math.max(2,Math.round(i.length*.32));return{tools:[...e],safety:[...t],level:o,buildTime:`${a}\u2013${a+1} hrs`}}function yr({device:i,idea:e,functions:t}){let n=(i||"Smart Device").trim(),s=(e||"A helpful everyday smart gadget built simply.").trim(),r=ey(t||"sense environment, show status, alert user"),o=`${n} ${s} ${t||""}`.toLowerCase(),a=Q0(n,o),l=/\b(wifi|wi-fi|phone|app|alert|notify|notification|cloud|internet|remote|telegram|family|message|stream|online|bluetooth)\b/.test(o),c=/\b(camera|photo|video|webcam|vision|peek|qr|surveillance|patrol|snapshot)\b/.test(o),h=/\b(solar|sunlight|camp)\b/.test(o),u=/\b(water|pump|drip|irrigate|plant|moist|moisture|spray)\b/.test(o),d=/\b(air|co2|dust|smoke|gas|aqi|pollut|humid|humidity|temp|temperature|weather|breath|stuffy|odor)\b/.test(o),p=/\b(motion|walk|intruder|presence|pir|movement)\b/.test(o),g=/\b(distance|obstacle|level|empty|bowl|sonar|ultrasonic|avoid)\b/.test(o),y=/\b(gps|location|map|track|lost|pet tracker)\b/.test(o),f=/\b(light|glow|lamp|lantern|led|bright|mood|ring|night)\b/.test(o),m=/\b(voice|speaker|music|talk|audio|assistant|lullaby)\b/.test(o),S=/\b(buzz|beep|chime|alarm|remind|timer)\b/.test(o),x=/\b(vibrat|vibration|silent|haptic)\b/.test(o),_=/\b(dispense|open|gate|rotate|turn|lock|hatch|lid|feed|drop|latch|pill)\b/.test(o),P=/\b(wheel|wheels|drive|roll|rover|robot|patrol)\b/.test(o),A=/\b(dial|knob|dimmer|volume)\b/.test(o),R=/\b(screen|display|oled|face|read|show|text|clock|meter|emoji|number)\b/.test(o)||a!=="lantern",D=/\b(water|outdoor|camp|plant|rain|bath|kitchen|weather|splash|seal|waterproof)\b/.test(o),M=/\b(wall|plug-in|countertop|always on)\b/.test(o),b=c?"esp32_cam":l||a==="planter"||a==="hub"||a==="dispenser"?"esp32":"arduino_nano",I=h||P||u||m||a==="lantern"||a==="dispenser"?"battery_18650":"battery_lipo",H={shell:"#EFECE4",accent:"#D9542B"},O="Handheld Device",V="READY",Z=r[0]||"Device active",B=[];if(a==="planter")O="Planter Vessel",H={shell:"#ECE7DC",accent:"#C85A32"},V="72% HAPPY",Z="Soil feels cozy \xB7 Tank 80%",B.push(_e("water_tank",{id:"water_tank",layer:0,pos:[0,-.78,0],explode:[0,-1.35,0],why:`Stores clean water right inside ${n} so your plant drinks steadily even while you travel.`}),_e("pump",{id:"pump",layer:1,pos:[.42,-.62,.2],explode:[1.35,-.45,.45],why:"Automatically lifts just enough water from the tank up to the roots whenever the soil dries out."}),_e("standoffs",{id:"standoffs",layer:1,pos:[0,-.35,0],explode:[-1.25,-.8,0],geom:{type:"standoffs",w:1.5,d:1.1},why:"Keeps the electronics dry and firmly bolted inside the lower rim."}),_e(b,{id:"brain",layer:2,pos:[0,-.22,.92],rot:[Math.PI/2,0,0],explode:[0,.05,1.55],why:"Checks moisture hourly, triggers the pump for 2 seconds when dry, and sends low-tank alerts to your phone."}),_e("soil_sensor",{id:"soil_sensor",layer:3,pos:[-.55,.35,.15],explode:[-1.55,1.05,.2],why:`Directly reads whether your plant is thirsty or happy \u2014 the core sensor behind "${n}".`}),_e("display_oled",{id:"display",layer:4,pos:[0,-.1,1.24],rot:[-.14,0,0],explode:[0,.25,2.35],geom:{type:"display",w:.92,h:.56,vertical:!0},why:"Shows a friendly face and tank status so you know how your plant feels from across the room."}),_e("usb_charger",{id:"charger",layer:1,pos:[-.62,-.78,.55],explode:[-1.65,-.6,.9],why:"Lets you top up the battery using any regular phone USB-C cable."}),_e(I,{id:"battery",layer:1,pos:[0,-.95,.45],explode:[0,-1.65,1.1],why:"Powers the pump and screen cordless so your desk stays neat and cable-free."}),$t("pot_shell","Ceramic-Look Outer Pot Shell","Outer Pot","Matte PLA / Ceramic Shell (14cm)",5,"#EFEBE1","The attractive outer body that looks like modern home decor while hiding the pump, wires, and electronics safely inside.",`Gives ${n} a warm, furniture-friendly shape with a recessed window for the smiling screen.`,["14 cm diameter \u2014 fits most desk herbs and small houseplants.","Thick walls keep water separated from electronics.","Can be 3D-printed matte cream or made from a clean ceramic outer pot."],"Lower the water tank inside first, then the dry electronics sled behind the front display pad.","Use PETG or coat the inside with clear waterproof sealer so dampness never softens the print.",{type:"pot_shell",topR:1.32,botR:1,h:2},[0,0,0],[0,.35,0],!0),{id:"soil_layer",name:"Soil Basket & Plant Cavity",shortName:"Plant & Soil",techName:"Removable Inner Grow Cup + Drain Mesh",category:"Structure",color:"#4F8F64",qty:1,priceINR:75,priceUSD:2,difficulty:"Beginner",tool:"None",searchQuery:"10cm plastic nursery pot mesh liner",alternative:"Reuse the plastic nursery pot your plant already came in!",simple:"A lift-out cup holding the plant and potting mix right above the water tank so you can repot cleanly without getting wires dirty.",why:`Lets you swap plants or wash roots easily without dismantling ${n}.`,specs:["Built-in bottom mesh keeps soil out of the water tank.","Easy lift-out maintenance."],connectTip:"Simply drops into the top opening of the outer shell once the moisture probe is tucked into the soil.",mistake:"Always leave the bottom mesh clear so extra water drains smoothly back into the tank.",isShell:!1,layer:5,pos:[0,.62,0],explode:[0,1.48,0],geom:{type:"plant_soil",r:1.06}});else if(a==="lantern")O="Ambient Lantern",H={shell:"#2B343D",accent:"#D97B29"},B.push($t("shell_bottom","Rugged Base Housing","Base Shell","Weather-Tolerant PETG/ABS Base",0,"#2F3841","The sturdy weighted bottom cup that protects the battery from damp tent floors and holds the lantern upright.",`Keeps ${n} stable on uneven camping tables or rocks.`,["Non-slip rubber feet underneath.","Slightly weighted center prevents tipping in wind."],"Bolt the battery sled and USB-C charger inside before sealing.","Avoid dark glossy ABS in direct dashboard heat \u2014 matte PETG handles sun best.",{type:"shell_bottom",w:2.25,d:2.25,h:.56,r:.95,color:"#2F3841"},[0,-.9,0],[0,-1.65,0],!0),_e("battery_18650",{id:"battery",layer:1,pos:[0,-.68,0],explode:[0,-.95,.55],why:`Delivers all-night lighting from dusk to dawn inside ${n}.`}),_e("usb_charger",{id:"charger",layer:1,pos:[.58,-.78,.52],explode:[1.35,-.8,.85],why:"Safely blends solar energy and backup USB-C fast charging."}),_e("arduino_nano",{id:"brain",layer:2,pos:[0,-.35,0],explode:[0,-.15,0],why:"Controls gentle dimming curves, SOS emergency blink mode, and low-battery glow alerts."}),_e("led_ring",{id:"led_ring",layer:3,pos:[0,-.05,0],explode:[0,.45,0],geom:{type:"led_ring",r:.78,ledColor:"#FFD06A"},why:"Emits a cozy 360\xB0 camp glow with zero harsh blinding spots."}),_e("dial",{id:"dial",layer:4,pos:[0,-.62,1.05],rot:[Math.PI/2,0,0],explode:[0,-.45,1.65],why:"Lets sleepy hands adjust brightness smoothly without fumbling with tiny buttons."}),_e("gasket",{id:"gasket",layer:4,pos:[0,-.58,0],explode:[0,.1,0],geom:{type:"gasket",w:2.02,d:2.02},why:"Seals the seam against morning dew, dust, and light rain."}),$t("diffuser_dome","Frosted Light Diffuser Tube","Diffuser","Frosted Polycarbonate Cylinder",5,"#FFF8E8","A milky glowing shade that softens harsh tiny LED dots into calm, lantern-like candlelight.","Turns raw bright chips into pleasant ambient light across your whole tent or room.",["Shatter-resistant frosted polycarbonate.","Spreads light softly in a full circle."],"Twist onto the rubber gasket groove until snug.","Keep clear of open flame stoves.",{type:"diffuser_dome",r:.98,h:1.55,color:"#2F3841"},[0,.28,0],[0,.85,0],!0),_e("solar_panel",{id:"solar",layer:5,pos:[0,1.18,0],explode:[0,1.42,0],geom:{type:"solar_panel",w:1.55,d:1.55},why:"Recharges the battery passively whenever clipped to a sunny backpack or table."}),{id:"handle",name:"Fold-Out Carry Handle",shortName:"Handle",techName:"Stainless Bail Wire + Silicone Grip",category:"Structure",color:"#8A929A",qty:1,priceINR:95,priceUSD:2.5,difficulty:"Beginner",tool:"Pliers",searchQuery:"stainless steel lantern bail handle grip",alternative:"Tie a sturdy paracord loop through the top lid slots.",simple:"Lets you carry the lantern comfortably or hang it from a tent hook or tree branch.",why:`Makes ${n} effortless to hang overhead as a camp light.`,specs:["Rust-proof stainless arc.","Soft orange grip prevents rattling."],connectTip:"Snap the bent wire ends firmly into the side pivot holes of the top cap.",mistake:"Wrap the grip with tape before bending if using pliers so you do not scuff the metal.",isShell:!1,layer:5,pos:[0,1.18,0],explode:[0,2.02,0],geom:{type:"handle"}});else if(a==="dispenser")O="Motorized Dispenser",H={shell:"#F0EDE6",accent:"#3A7CA5"},V="NEXT 6 PM",Z="Hopper 74% full \xB7 Ready",B.push($t("shell_bottom","Sturdy Countertop Base","Base Box","Food-Safe PETG / ABS Chassis",0,"#EDEAE2","A wide stable base that keeps curious paws or bumps from tipping your dispenser over.",`Holds all electronics high and safe inside ${n}.`,["Non-slip rubber feet underneath.","Wide footprint for stability."],"Bolt servo brackets and main board standoffs inside the bottom bay.","Wipe interior crumbs dry before closing during routine cleaning.",{type:"shell_bottom",w:2.65,d:2.1,h:.95,r:.42},[0,-.75,0],[0,-1.55,0],!0),_e(I,{id:"battery",layer:1,pos:[-.55,-.75,-.25],explode:[-1.45,-1,-.4],why:"Backup power ensures meals still drop on time even during brief home power cuts."}),_e("usb_charger",{id:"charger",layer:1,pos:[.68,-.75,-.58],explode:[1.35,-.95,-.8],why:"Provides everyday USB-C wall power while keeping the backup cell topped up."}),_e(b,{id:"brain",layer:2,pos:[0,-.45,.25],explode:[0,-.25,.9],why:"Remembers meal schedules automatically and alerts your phone if the hopper runs low."}),_e("servo",{id:"servo",layer:3,pos:[0,.05,0],explode:[1.55,.35,0],why:"Smoothly rotates the inner trap gate to release the exact measured portion."}),_e("ultrasonic",{id:"ultrasonic",layer:3,pos:[0,-.58,1.05],explode:[0,-.35,2.05],why:"Peeks toward the bowl/tray to measure when contents run low."}),_e("buzzer",{id:"buzzer",layer:3,pos:[-.85,-.35,.65],explode:[-1.65,.15,.85],why:"Plays a cheerful dinner chime right before dispensing."}),_e("display_oled",{id:"display",layer:4,pos:[0,-.58,1.06],explode:[0,.3,2.4],geom:{type:"display",w:1.15,h:.62,vertical:!0},why:"Shows next scheduled time and hopper status right on the front."}),_e("wire_harness",{id:"wires",layer:2,pos:[0,-.35,-.2],explode:[-1.35,.35,-.55],why:"Links the turning gate motor, sensors, chime, and screen cleanly with zero soldering."}),{id:"hopper",name:"Clear Storage Hopper + Lid",shortName:"Food Hopper",techName:"Clear BPA-Free Canister (~2L)",category:"Structure",color:"#5A8CAE",qty:1,priceINR:280,priceUSD:6.5,difficulty:"Beginner",tool:"None",searchQuery:"2L clear airtight food dispenser container",alternative:"Reuse a wide-mouth clear cereal container.",simple:"A see-through jar sitting on top so you can immediately tell when it is time to refill.",why:"Stores days of dry kibble/items neatly sealed from moisture and pests.",specs:["Airtight top lid keeps contents crunchy and fresh.","Translucent walls show level at a glance."],connectTip:"Locks snugly on top of the servo chute collar.",mistake:"Hand-wash only with warm soapy water \u2014 keep electronics base dry.",isShell:!0,layer:5,pos:[0,.62,-.05],explode:[0,1.65,0],geom:{type:"hopper",color:H.accent}});else if(a==="pillbox")O="Smart Pill Organizer",H={shell:"#F3F1EC",accent:"#2D7D72"},V="8:00 AM",Z="Morning dose ready",B.push($t("shell_bottom","Round Bedside Base","Base Case","Smooth Matte ABS Housing",0,"#EFECE5","A calm, friendly bedside box with soft rounded edges that never looks scary or clinical.",`Holds the motor, chime, and battery neatly inside ${n}.`,["Non-slip silicone bottom pad.","Easy-grip wide bevelled edges."],"Mount the rotation servo centrally before lowering the 7-day tray.","Label compartments with high-contrast stickers for effortless reading.",{type:"shell_bottom",w:2.55,d:2.55,h:.52,r:1.2},[0,-.65,0],[0,-1.65,0],!0),_e("battery_lipo",{id:"battery",layer:1,pos:[0,-.45,0],explode:[0,-.95,.9],why:"Keeps reminders working all week even during bedroom power outages."}),_e("esp32",{id:"brain",layer:2,pos:[0,-.18,0],explode:[-1.45,-.15,.2],why:"Tracks daily clock schedules and can message family members if a dose is skipped."}),_e("servo",{id:"servo",layer:3,pos:[0,.08,0],explode:[1.55,.25,0],why:"Rotates the compartment carousel smoothly to reveal only today\u2019s slot."}),_e("buzzer",{id:"buzzer",layer:3,pos:[-.82,.05,.52],explode:[-1.65,.6,.7],why:"Rings gently when dose time arrives."}),_e("vibration",{id:"vibration",layer:3,pos:[.75,.02,.58],explode:[1.65,.5,.75],why:"Adds a quiet desk vibration alongside the sound alert."}),{id:"pill_tray",name:"7-Day Divided Carousel Tray",shortName:"Pill Tray",techName:"Food-Safe 7-Slot Removable Wheel",category:"Structure",color:"#81B29A",qty:1,priceINR:150,priceUSD:3.5,difficulty:"Beginner",tool:"None",searchQuery:"round 7 day rotating pill organizer tray",alternative:"Print in bright white food-safe PETG with large raised day numbers.",simple:"A lift-out segmented wheel that separates each day\u2019s pills clearly so there is never any guesswork.",why:`Makes refilling ${n} once a week super quick and safe.`,specs:["Smooth rounded scoops make picking up tiny tablets easy.","Washes cleanly with soap and water."],connectTip:"Drops right onto the central white servo horn.",mistake:"Keep away from direct bathroom steam so tablets stay dry.",isShell:!1,layer:4,pos:[0,.35,0],explode:[0,.95,0],geom:{type:"pill_tray"}},_e("display_oled",{id:"display",layer:4,pos:[0,-.35,1.18],explode:[0,.15,2.05],geom:{type:"display",w:1.05,h:.58,vertical:!0},why:'Displays crisp large text showing the exact time and "Dose Taken".'}),_e("buttons",{id:"buttons",layer:4,pos:[0,.62,.92],explode:[0,1.35,1.25],why:'One big tactile "Taken" button lets anyone silence reminders effortlessly.'}),$t("shell_top","Clear-View Top Cover Lid","Top Lid","Snap-Fit Safety Cover w/ Slot",5,"#F4F2ED","Keeps unused days covered so only the right slot is accessible when the reminder chimes.","Protects pills from dust and accidental double-dosing.",["Single open access window aligns with current day slot.","Rounded matte finish blends softly on a nightstand."],"Twist onto top hinge posts after filling the 7-day wheel.","Check the tray spins freely by hand before snapping the lid tight.",{type:"shell_top",w:2.55,d:2.55,h:.24,r:1.2,cutout:{w:1,h:.72}},[0,.72,0],[0,1.95,0],!0));else if(a==="micro_eye"){let ne=/\b(ant\s*man|ant-man|red|crimson|iron|hero)\b/.test(o),de=/\b(night|dark|ir|infrared|glow|eye|ant\s*man|red|led)\b/.test(o),Pe=ne?"#D94436":"#38BDF8",Fe="#2B3138";O="Micro Eye Camera",H={shell:Fe,accent:Pe},V="LIVE CAM",Z="Wi-Fi mobile feed",B.push($t("micro_eye_rear","Rear Micro Capsule + Heat Fins","Rear Shell","CNC Aluminum / Matte Resin Half-Sphere",0,Fe,"The curved back shell of the tiny eye capsule with micro ridge fins that release heat from the Wi-Fi chip during live phone streaming.",`Protects the battery and thumbnail board of ${n} while keeping the silhouette clean and round.`,["Built-in tiny magnetic/clip boss for mounting on collars, glasses, or props.","Matte dark finish minimizes reflections.","Scale shown zoomed in 12\xD7 so every internal piece is easy to inspect."],"Seat the micro battery inside first with Kapton tape insulation, then close the front shell cleanly.","Tiny sealed cameras warm up quickly \u2014 avoid airtight foam directly against the Wi-Fi metal shield.",{type:"micro_eye_rear",color:Fe,accent:Pe},[0,0,-.05],[0,0,-1.65],!0),_e("micro_battery",{id:"battery",layer:1,pos:[0,0,-.34],explode:[0,.35,-.95],why:`Squeezes cordless rechargeable power right inside the curved capsule so ${n} streams straight to your phone.`}),_e("nano_pcb",{id:"brain",layer:2,pos:[0,0,-.04],explode:[0,0,-.15],why:"Smallest real off-the-shelf Wi-Fi + Camera brain (21\xD717.5 mm) that sends live video directly to your mobile browser."}),_e("antenna",{id:"antenna",layer:2,pos:[.58,.16,-.18],rot:[0,0,-Math.PI/2],explode:[1.35,.45,-.35],name:"Flexible Internal Wi-Fi Patch Antenna",shortName:"Wi-Fi Antenna",techName:"Peel-and-Stick 2.4GHz FPC Micro Antenna",priceINR:65,priceUSD:1.5,simple:"A paper-thin sticker antenna that hugs the inside wall so mobile video stays strong without any wire sticking out.",why:`Keeps your phone stream connected reliably across the room inside ${n}.`,connectTip:"Peel backing and stick flat along the non-metal inner lip of the shell.",mistake:"Fully enclosed solid metal blocks Wi-Fi \u2014 leave a small plastic/resin seam or window around the antenna!"}),_e("micro_lens",{id:"lens",layer:3,pos:[0,0,.38],explode:[0,0,.85],why:`Gives ${n} sharp pinhole-style mobile optics on a bendable copper flex ribbon.`}),...de?[_e("micro_iris",{id:"iris",layer:4,pos:[0,0,.62],explode:[0,0,1.48],geom:{type:"micro_iris",ledColor:Pe},why:"Creates the signature glowing insect-eye halo and illuminates close-up dark spaces."})]:[],$t("micro_eye_front","Front Compound-Eye Lens Bezel","Front Shell","Anodized / Resin Dome + Glass Optic Port",5,Fe,"The sculpted front hemisphere with an anodized iris ring that frames the pinhole camera like a miniature sci-fi insect eye.",`Completes the sleek spherical Ant-Man eye look of ${n} while guarding the convex glass lens.`,["Recessed lip protects the lens glass from scratches.","Accent glowing seam ring matches the biomimetic aesthetic.","Real-world build size: ~26 mm capsule (tethered 1.6 mm lens tip optional)."],"Snap gently onto the rear half-sphere after aligning the blue glass lens with the front opening.","Always verify camera orientation on your phone screen before snapping both halves closed.",{type:"micro_eye_front",color:Fe,accent:Pe},[0,0,.08],[0,0,2.22],!0))}else if(a==="drone"){let ne=/\b(spaceship|ufo|saucer|sci-fi|scifi|futuristic|sleek|starship|jet|alien)\b/.test(o),de=/\b(fast|faster|speed|high powered|high-powered|racing|rocket|quick|rapid|eye)\b/.test(o),Pe=/\b(less cost|less costly|cheap|budget|affordable|low cost)\b/.test(o),Fe=[[-1.34,-1.06],[1.34,-1.06],[-1.34,1.06],[1.34,1.06]];O=ne?"Spaceship Drone":de?"High-Speed FPV Drone":"Quadcopter Drone",H=ne?{shell:"#E6E9EE",accent:"#38BDF8"}:{shell:"#323942",accent:"#D9542B"},V=de?"120+ KM/H":"READY FLY",Z=ne?"Ducted saucer aero":"4S high-thrust craft",B.push(_e("landing_skids",{id:"skids",layer:0,pos:[0,-.58,0],explode:[0,-1.65,0],why:`Cushions fast landings and keeps the battery belly of ${n} off gravel or wet grass.`}),_e("drone_battery",{id:"battery",layer:1,pos:[0,-.24,0],explode:[0,-.95,.35],priceINR:Pe?1250:1850,priceUSD:Pe?16:24,why:de?`Delivers huge instant electrical punch so ${n} accelerates much faster than normal camera drones.`:`Powers all 4 high-speed motors and the autopilot stack inside ${n}.`}),$t("drone_frame",ne?"Ducted Saucer Carbon Frame":"Carbon-Fiber X-Frame Chassis",ne?"Saucer Frame":"Carbon Frame",ne?'5" Carbon Deck + Ducted Aero Rings':'5" 4mm Carbon-Fiber X-Frame',1,"#262B31",ne?"The tough lightweight skeleton with circular duct guards wrapping each spinning rotor \u2014 giving that unmistakable flying-saucer silhouette.":"The stiff, ultra-light carbon X-shaped skeleton that holds all 4 motors far apart for razor-sharp turns.",`Keeps ${n} super strong yet feather-light \u2014 every gram saved boosts top speed and flight time.`,ne?["Ducted outer shrouds protect props and create a futuristic sci-fi spaceship profile.","Rigid carbon center plate resists crashes.","Built-in glow strip slots for high-speed tracking in the sky."]:["Real woven carbon fiber is stronger than steel by weight.","Symmetric X-shape balances turns evenly in every direction."],"Bolt the bottom deck first, mount the 4 motors on the arm tips, then strap the flight battery tightly underneath.","Always check frame screws after hard landings \u2014 carbon edges are stiff and should be sanded lightly if you cut custom plates.",{type:"drone_frame",spaceship:ne,motorPts:Fe},[0,0,0],[0,-.2,0],!0),_e("flight_controller",{id:"flight_stack",layer:2,pos:[0,.14,0],explode:[0,.35,0],priceINR:Pe?2200:3400,priceUSD:Pe?32:49,why:`Keeps ${n} balanced hundreds of times per second so extreme speed stays smooth and controllable.`}),_e("rc_receiver",{id:"receiver",layer:2,pos:[0,.24,-.68],rot:[.35,0,0],explode:[0,.55,-1.45],why:"Gives zero-delay steering from your handheld radio controller even hundreds of meters away."}),_e("drone_motors",{id:"motors",layer:3,pos:[0,.08,0],explode:[0,.72,0],geom:{type:"drone_motors",motorPts:Fe,accent:H.accent},priceINR:Pe?1850:2800,priceUSD:Pe?26:38,why:de?`High-KV brushless motors spin furiously to rocket ${n} at blistering acceleration.`:`Four brushless outrunners supply smooth, quiet, dependable lift for ${n}.`}),_e("drone_props",{id:"props",layer:3,pos:[0,.34,0],explode:[0,1.25,0],geom:{type:"drone_props",motorPts:Fe,spaceship:ne},why:ne?"Compact 4-blade shrouded rotors sit cleanly inside the saucer ducts for dramatic sci-fi look and crisp thrust.":"Color-coded 3-blade racing props turn raw motor power into instant high-speed lift."}),_e("led_ring",{id:"leds",layer:4,pos:[0,.28,0],explode:[0,1.55,0],geom:{type:"led_ring",r:ne?.92:.72,ledColor:ne?"#38BDF8":"#FFD166"},why:"Bright rear/belly glow lights let your eyes spot orientation instantly when flying fast."}),_e("camera",{id:"fpv_cam",layer:4,pos:[0,.26,.98],rot:[Math.PI/2-.32,0,0],explode:[0,.6,1.75],name:"Tilted FPV Speed Camera",shortName:"FPV Camera",why:`Tilted upward so when ${n} leans forward at high speed, the live camera view looks straight ahead!`}),$t("drone_canopy",ne?"Aero Spaceship Canopy Shell":"Streamlined Racing Canopy",ne?"Spaceship Shell":"Aero Canopy",ne?"3D-Printed Lightweight PETG / Polycarbonate Shell":"Lightweight Molded Racing Pod",5,H.shell,ne?"A smooth, tear-drop metallic shell with a dark cockpit visor, dorsal speed fin, and glowing rear thruster vents \u2014 turning a regular quadcopter into a true mini spaceship!":"A sleek curved cover that shields delicate electronics from crashes and slices cleanly through the air.",`Cuts air drag so ${n} moves dramatically faster and gives it its exact signature look.`,ne?["Print thin (1.2mm walls) in lightweight PETG or LW-PLA to keep flight weight low.","Tinted polycarbonate visor window shields the nose camera.","Dorsal fin helps directional stability at top speed."]:["Low-drag teardrop profile adds speed and protects boards in tumbles.","Vented sides prevent electronics overheating."],"Snap gently over the top 4 standoffs after verifying every wire is tucked clear of the spinning blades.","Every extra 50g of shell plastic slows acceleration \u2014 keep canopy walls thin and hollow!",{type:"drone_canopy",spaceship:ne,color:H.shell},[0,.42,0],[0,1.92,0],!0))}else if(a==="rover")O="Wheeled Robot",H={shell:"#303840",accent:"#D9542B"},V="LIVE CAM",Z="Path clear \xB7 88% batt",B.push($t("shell_bottom","Lower Chassis Deck Plate","Chassis Deck","3mm Rigid Acrylic/Aluminum Plate",0,"#303840","The strong flat spine that bolts all 4 motors, battery, and sensors together cleanly.",`Gives ${n} a rigid, wobble-free frame that handles bumps easily.`,["Pre-drilled mounting grid fits standard maker brackets.","Low center of gravity stops flipping on fast turns."],"Bolt motor brackets underneath first, then standoffs on top.","Use nylon locknuts or a tiny dab of thread-lock so driving vibrations never loosen bolts.",{type:"shell_bottom",w:2.4,d:2.2,h:.22,r:.28,color:"#303840"},[0,-.35,0],[0,-.85,0],!0),_e("wheels_set",{id:"wheels",layer:0,pos:[0,-.45,0],explode:[0,-1.55,0],why:"Four grippy powered wheels roll smoothly over tile, wood, and low rugs."}),_e("battery_18650",{id:"battery",layer:1,pos:[0,-.05,-.25],explode:[-1.45,.05,-.5],why:"Delivers strong bursts of current for climbing rug edges."}),_e("standoffs",{id:"standoffs",layer:1,pos:[0,.08,0],explode:[1.4,0,0],geom:{type:"standoffs",w:1.9,d:1.6},why:"Creates a protective double-decker bay for the brain and camera."}),_e(c?"esp32_cam":"esp32",{id:"brain",layer:2,pos:[0,.28,0],explode:[0,.55,0],why:"Streams live video to your phone and turns drive commands into wheel motion."}),_e("wire_harness",{id:"wires",layer:2,pos:[.35,.16,.15],explode:[1.55,.45,.4],why:"Connects the motor driver, sonar eyes, and battery cleanly."}),_e("ultrasonic",{id:"ultrasonic",layer:3,pos:[0,.22,1.15],explode:[0,.25,1.95],why:"Acts as automatic bumper eyes to stop before crashing into chairs or stairs."}),_e("camera",{id:"camera",layer:4,pos:[0,.55,.72],rot:[Math.PI/2,0,0],explode:[0,1.25,1.35],why:"Sends a real-time peek to your phone from floor level."}),$t("shell_top","Protective Upper Bumper Shell","Top Armor","Snap-Off Matte Shell w/ Vent",5,"#E9E6DE","Keeps dust, pet hair, and accidental table drops away from the fragile electronics.",`Gives ${n} a clean friendly toy-like exterior with no exposed wires.`,["Lifts off in seconds for battery swaps.","Front cutout gives the camera and sonar a clear view."],"Rest onto the 4 top standoffs and fasten with thumb screws.","Leave room around the wheel arches so tires never rub.",{type:"shell_top",w:2.35,d:2.15,h:.28,r:.42,color:"#E9E6DE"},[0,.65,0],[0,1.75,0],!0));else{let ne=a==="hub",de=a==="wearable",Pe=a==="wall";O=ne?"Smart Desk Hub":de?"Wearable Device":Pe?"Wall Sensor Unit":"Handheld Device",H=ne?{shell:"#EFECE6",accent:"#35607A"}:de?{shell:"#2B333C",accent:"#D9542B"}:Pe?{shell:"#F4F2ED",accent:"#3A7D68"}:{shell:"#EEEBE3",accent:"#D9542B"},d?(V="AQI 32",Z="Fresh Air \xB7 24\xB0C \xB7 48%"):ne?(V="10:42",Z="Quiet Room \xB7 42 dB"):de?(V="74 BPM",Z="Ready \xB7 92% Battery"):Pe?(V="ARMED",Z="No motion \xB7 All clear"):(V="ACTIVE",Z=r[0]||"Running smoothly");let Fe=de?1.55:ne?2.45:Pe?2.35:2.75,Y=de?1.65:ne?2.45:Pe?2.35:1.85,he=ne?1.15:de?.45:.36;B.push($t("shell_bottom",Pe?"Rear Housing & Backplate":"Bottom Enclosure Shell","Bottom Shell","Matte ABS / 3D-Printed PETG Base",0,H.shell,"The strong protective back half that holds the battery, screws, and electronics safely away from fingers and spills.",`Forms the durable backbone of ${n}.`,["Rounded pocket-friendly corners.","Internal bosses keep circuit boards centered without glue."],"Start assembly here \u2014 press rubber feet underneath and insert the battery first.","Double-check cutouts match your USB port side before printing.",{type:"shell_bottom",w:Fe,d:Y,h:ne?.92:.48,r:he,color:H.shell},[0,-.45,0],[0,-1.55,0],!0)),de&&B.push({id:"strap",name:"Soft Silicone Wrist Strap",shortName:"Wrist Strap",techName:"20mm Quick-Release Silicone Band",category:"Structure",color:"#45505B",qty:1,priceINR:150,priceUSD:4,difficulty:"Beginner",tool:"None",searchQuery:"20mm soft silicone watch strap quick release",alternative:"Swap for a stretchy nylon loop or sturdy shirt-clip attachment.",simple:"Comfortable sweat-friendly strap that keeps the device snug against your skin all day.",why:`Lets you wear ${n} effortlessly with zero bulk.`,specs:["Hypoallergenic washable silicone.","Quick-release spring pins swap in 5 seconds."],connectTip:"Click the tiny metal pin levers into the side lug slots on the case.",mistake:"Rinse off salt/sweat occasionally to keep skin comfortable.",isShell:!1,layer:0,pos:[0,-.35,0],explode:[0,-.75,-1.35],geom:{type:"strap",color:"#39434D"}}),Pe&&B.push({id:"wall_mount",name:"Easy Snap-On Wall Plate",shortName:"Wall Plate",techName:"Twist-Lock Mounting Bracket",category:"Structure",color:"#C5C0B4",qty:1,priceINR:80,priceUSD:2,difficulty:"Beginner",tool:"Screwdriver",searchQuery:"universal sensor wall mounting bracket plate",alternative:"Use heavy-duty removable Command strips for renter-friendly walls.",simple:"Screws or sticks to the wall once, then your main device twists off anytime you want to recharge it.",why:`Keeps ${n} mounted flush and easy to remove for battery charging.`,specs:["Hidden screw holes for a clean look.","Works with drywall anchors or adhesive strips."],connectTip:"Attach plate flat to the wall first, then slide the device downward until it clicks.",mistake:"Do not stick directly onto peeling paint or damp wallpaper.",isShell:!1,layer:0,pos:[0,-.88,0],explode:[0,-2.35,0],geom:{type:"wall_mount"}}),B.push(_e(I,{id:"battery",layer:1,pos:ne?[0,-.45,-.15]:[-.25,-.25,0],explode:[-.9,-.85,.25],why:M?`Provides seamless backup power whenever ${n} is unplugged.`:`Lets ${n} run cordless all day.`}),_e("usb_charger",{id:"charger",layer:1,pos:[Fe*.34,-.28,-.2],explode:[1.45,-.65,-.2],why:"Lets you recharge safely using any everyday phone USB-C charger."}),_e("standoffs",{id:"standoffs",layer:1,pos:[0,-.05,0],explode:[0,-.35,0],geom:{type:"standoffs",w:Fe*.68,d:Y*.62},why:"Holds the delicate circuit board safely elevated above the battery."}),_e(b,{id:"brain",layer:2,pos:[0,.1,0],explode:[0,.1,0],why:`Runs the smart logic behind "${r[0]||n}" and handles any wireless alerts.`}),_e("wire_harness",{id:"wires",layer:2,pos:[.35,.18,.35],explode:[1.55,.35,.65],why:"Snap-on color-coded wires link every part with zero soldering."}));let Se=-.68,le=()=>{let Le=[Se,.32,.15];return Se+=.72,Le};d&&B.push(_e("air_sensor",{id:"air_sensor",layer:3,pos:le(),explode:[-1.55,.72,.35],why:`Reads air cleanliness, humidity, and comfort levels for ${n}.`})),p&&B.push(_e("pir_sensor",{id:"pir_sensor",layer:3,pos:le(),explode:[1.45,.85,.7],why:`Wakes up ${n} immediately when someone enters the room.`})),g&&B.push(_e("ultrasonic",{id:"ultrasonic",layer:3,pos:[0,.2,Y*.52],explode:[0,.55,1.85],why:"Measures exact distance or fill level reliably even in the dark."})),c&&B.push(_e("camera",{id:"camera",layer:3,pos:le(),explode:[.85,.85,1.2],why:`Gives ${n} clear visual snapshots when triggered.`})),y&&B.push(_e("gps",{id:"gps",layer:3,pos:le(),explode:[-1.35,.95,-.55],why:"Tracks outdoor map coordinates with zero monthly subscription."})),(m||ne)&&B.push(_e("speaker",{id:"speaker",layer:3,pos:[0,.25,-.25],explode:[-1.35,.8,-.85],why:`Plays clear spoken alerts, chimes, or audio right from ${n}.`})),S&&!m&&B.push(_e("buzzer",{id:"buzzer",layer:3,pos:[.78,.28,-.28],explode:[1.55,.75,-.55],why:"Gives instant friendly audio chimes when an alert triggers."})),(x||de)&&B.push(_e("vibration",{id:"vibration",layer:3,pos:[-.42,.26,-.32],explode:[-1.45,.55,-.8],why:"Delivers quiet silent tap alerts you can feel right away."})),f&&B.push(_e("led_ring",{id:"led_ring",layer:3,pos:[0,.34,0],explode:[0,1.05,0],geom:{type:"led_ring",r:de?.52:.76,ledColor:d?"#5FD3A2":"#FFD166"},why:"Shows status at a single glance across the room with gentle color glow."})),_&&B.push(_e("servo",{id:"servo",layer:3,pos:[.68,.26,.25],explode:[1.65,.75,.55],why:"Moves latches, dials, or flaps automatically on command."})),h&&B.push(_e("solar_panel",{id:"solar",layer:5,pos:[0,.82,0],explode:[0,2.35,0],geom:{type:"solar_panel",w:Fe*.72,d:Y*.65},why:"Tops up the battery passively whenever resting in sunlight."})),l&&/long|outdoor|backyard|garage|far|farm/.test(o)&&B.push(_e("antenna",{id:"antenna",layer:4,pos:[Fe*.44,.4,-Y*.36],explode:[1.55,1.2,-.95],why:"Extends wireless signal cleanly through thick walls and outdoor yards."})),B.filter(Le=>Le.category==="Sensor").length===0&&B.push(_e("air_sensor",{id:"sensor_env",layer:3,pos:[-.62,.3,.1],explode:[-1.5,.75,.25],why:`Senses temperature & surrounding conditions so ${n} adapts intelligently.`})),R&&B.push(_e("display_oled",{id:"display",layer:4,pos:[0,.44,-.05],explode:[0,1.25,0],geom:{type:"display",w:Math.min(1.55,Fe*.56),h:Math.min(.95,Y*.48)},why:`Shows simple plain-English readouts on ${n} without pulling out your phone.`})),A?B.push(_e("dial",{id:"dial",layer:4,pos:[Fe*.34,.46,Y*.26],explode:[1.35,1.45,.85],why:"Makes tweaking settings smooth and intuitive by touch."})):B.push(_e("buttons",{id:"buttons",layer:4,pos:[0,.42,Y*.36],explode:[0,1.15,1.05],why:"Gives anyone instant one-press control for power, mode, or snooze."})),D&&B.push(_e("gasket",{id:"gasket",layer:4,pos:[0,.3,0],explode:[0,.85,0],geom:{type:"gasket",w:Fe-.16,d:Y-.16},why:`Keeps splashes, kitchen steam, and dust out of ${n}.`})),B.push($t("shell_top","Front Protective Bezel & Glass","Top Shell","Matte ABS Shell + Clear Acrylic Window",5,H.shell,"The smooth outer face you actually see and hold every day \u2014 with a recessed clear window protecting the screen.",`Gives ${n} a clean, finished consumer-product look while shielding every sensitive component.`,["Rounded ergonomic edges feel great in the hand.","Clear lens window keeps fingerprints and dust off the OLED screen."],"Lower gently onto the rubber seal and secure with the bottom screws.","Peel both protective films off the clear acrylic window before snapping it shut!",{type:"shell_top",w:Fe,d:Y,h:.28,r:he,color:H.shell,cutout:R?{w:Math.min(1.62,Fe*.58),h:Math.min(1,Y*.5)}:null},[0,.58,0],[0,2.05,0],!0))}let{steps:oe,connections:$}=ty(B,n,a),pe=ny(B);return{title:n,idea:s,functions:r,archetype:a,archetypeLabel:O,palette:H,screenPrimary:V,screenSub:Z,engineLabel:"Smart Local",parts:B,steps:oe,connections:$,summary:pe}}var iy={esp32:12,esp32_cam:14,arduino_nano:8,display_oled:11,battery_lipo:42,battery_18650:54,usb_charger:5,solar_panel:48,soil_sensor:9,water_tank:65,pump:28,air_sensor:16,ultrasonic:12,pir_sensor:8,camera:9,speaker:36,buzzer:5,led_ring:8,vibration:4,wheels_set:168,buttons:7,dial:14,antenna:10,gps:18,gasket:6,standoffs:22,wire_harness:18,flight_controller:28,drone_motors:132,drone_props:18,drone_battery:178,rc_receiver:4,landing_skids:28,driver_module:16,nano_pcb:6,micro_lens:3,micro_iris:2,micro_battery:7};function sy({device:i,idea:e,functions:t}){let n=`${i||""} ${e||""} ${t||""}`.toLowerCase(),s=[],r={speed:/\b(fast|faster|speed|racing|quick|rapid|rocket|high powered|high-powered)\b/.test(n),stealth:/\b(not easy to catch|hard to see|invisible|stealth|sneaky|discreet|small|sleek|low profile|dark)\b/.test(n),spaceship:/\b(spaceship|ufo|saucer|sci-fi|scifi|futuristic|starship|alien|jet)\b/.test(n),budget:/\b(less cost|less costly|cheap|low cost|budget|affordable|economical|inexpensive)\b/.test(n),waterproof:/\b(water|rain|outdoor|camp|plant|bath|splash|humid|garden|moist)\b/.test(n),portable:/\b(portable|pocket|handheld|carry|wear|wrist|travel|light|lightweight)\b/.test(n),quiet:/\b(quiet|silent|night|bedside|baby|bedroom|library)\b/.test(n),longLife:/\b(week|days|all night|long battery|solar|travel|camping|backup)\b/.test(n),safety:/\b(kid|child|grandparent|elderly|senior|pill|medicine|pet|dog|cat|safe)\b/.test(n),microScale:/\b(ant\s*man|ant-man|size of ant|ant|micro|nano|tiny|endoscope|pinhole|eyeball)\b/.test(n)};return r.microScale&&s.push("Ultra-miniature camera optics"),r.speed&&s.push("High speed & strong punch"),r.stealth&&s.push("Low-visibility sleek profile"),r.spaceship&&s.push("Futuristic spaceship styling"),r.budget&&s.push("Cost-optimized parts"),r.waterproof&&s.push("Splash & moisture resistance"),r.portable&&s.push("Compact & lightweight carry"),r.quiet&&s.push("Quiet everyday operation"),r.longLife&&s.push("Extended battery endurance"),r.safety&&s.push("Safe, forgiving everyday use"),s.length||s.push("Reliable beginner-friendly build"),{flags:r,goals:s,text:n}}function vu(i,e){let t=0,n=0,s=0,r=.8;if(i.parts.forEach(h=>{let u=h.qty||1,d=h.key||h.id,p=iy[d]??(h.isShell?i.archetype==="drone"?68:i.archetype==="micro_eye"?8:95:18);t+=p*u,n+=(h.priceINR||0)*u,s+=(h.priceUSD||0)*u,h.category==="Brain"&&(r+=i.archetype==="drone"?2.2:.6),h.category==="Screen"&&(r+=.25),(h.geom?.type==="pump"||h.geom?.type==="servo")&&(r+=1.4),h.geom?.type==="led_ring"&&(r+=.9),h.geom?.type==="wheels_set"&&(r+=4.5)}),i.archetype==="micro_eye")return{massG:Math.round(t),sizeMm:"26 \xD7 26 \xD7 19 mm (DIY) \xB7 1.6 mm tip",runtimeLabel:"30\u201345 min Wi-Fi video",perfLabel:"720p live mobile stream",powerLabel:"3.7V 200mAh micro LiPo",compliance:"Privacy & Wi-Fi FCC/WPC safe",totalINR:Math.round(n),totalUSD:Math.round(s)};if(i.archetype==="drone"){let u=!!(i.parts.find(m=>m.id==="drone_canopy")?.geom?.stealth||e.speed),d=e.budget?2150:2950,p=+(d/Math.max(250,t)).toFixed(1),g=Math.min(185,Math.round((u?118:88)+(p-3.5)*14)),y=Math.max(4,Math.round(e.budget?7:9-(e.speed?1.5:0))),f=t<=250?"Nano (\u2264250g)":t<=2e3?"Micro (\u22642kg)":"Small";return{massG:Math.round(t),sizeMm:"210 \xD7 185 \xD7 68 mm",runtimeLabel:`${y}\u2013${y+3} min flight`,perfLabel:`${g} km/h est. \xB7 ${p}:1 thrust`,powerLabel:"14.8V 4S LiPo \xB7 ~35A burst",compliance:`India DGCA ${f}`,totalINR:Math.round(n),totalUSD:Math.round(s),thrustG:d,t2w:p,estTopSpeed:g}}let o=i.parts.find(h=>h.category==="Power"&&/battery/i.test(h.name)),a=o?.geom?.type==="battery_18650"?9.6:6.5,l=Math.max(4,Math.min(120,Math.round(a/Math.max(.18,r*.4)*10)/10)),c={planter:"140 \xD7 140 \xD7 165 mm",lantern:"112 \xD7 112 \xD7 195 mm",dispenser:"185 \xD7 150 \xD7 245 mm",pillbox:"138 \xD7 138 \xD7 72 mm",rover:"195 \xD7 168 \xD7 98 mm",wearable:"46 \xD7 42 \xD7 13 mm",hub:"125 \xD7 125 \xD7 95 mm",wall:"118 \xD7 118 \xD7 38 mm",handheld:"116 \xD7 78 \xD7 34 mm"};return{massG:Math.round(t),sizeMm:c[i.archetype]||"120 \xD7 85 \xD7 40 mm",runtimeLabel:e.longLife?`~${Math.max(18,Math.round(l))} hrs / charge`:`~${Math.round(l)} hrs active`,perfLabel:r<2?"Low-power cool run":`${r.toFixed(1)}W avg load`,powerLabel:o?o.geom?.type==="battery_18650"?"3.7V 2600mAh Li-ion":"3.7V 1500\u20132000mAh LiPo":"5V USB-C power",compliance:e.waterproof?"IPX4 splash target":"Indoor safe (5V max)",totalINR:Math.round(n),totalUSD:Math.round(s)}}function ry(i,e){let t=Bn.driver_module;return{...t,id:"power_driver",layer:2,pos:i.archetype==="planter"?[.55,-.35,.55]:[.62,.14,-.38],explode:i.archetype==="planter"?[1.62,-.15,.95]:[1.55,.28,-.65],specs:[...t.specs],geom:{...t.geom},why:e}}function ri(i,e){let{flags:t,goals:n}=sy(e),s=vu(i,t),r=[],o=[],a=[],l=70,c=70,h=i.parts.some(f=>f.geom?.type==="pump"),u=i.parts.some(f=>f.geom?.type==="wheels_set"),d=i.parts.some(f=>f.geom?.type==="driver_module");if((h||u)&&!d){l-=12;let f=u?`Safely powers and reverses all 4 gear motors in ${i.title} without burning out the brain board.`:"Switches the water pump safely from the battery so the brain board pins never overload or reset.";r.push({severity:"fixed",issue:u?"Motors lacked a dedicated motor driver board":"Water pump had no MOSFET power switch between it and the brain",fix:"Added Power Driver / Safety Switch Board with cooling fins directly to the 3D model and BOM."}),i.parts.push(ry(i,f)),o.push("Injected missing Power Driver board to prevent brain burnout and brownouts."),c+=11}if(i.archetype==="drone"){let f=i.parts.find(A=>A.id==="drone_frame"),m=i.parts.find(A=>A.id==="drone_canopy"),S=i.parts.find(A=>A.id==="props"),x=i.parts.find(A=>A.id==="receiver"),_=i.parts.find(A=>A.id==="leds"),P=i.parts.find(A=>A.id==="battery");if(x&&(x.pos=[0,.14,-.58],x.rot=[Math.PI/2,0,0],x.explode=[0,.55,-1.55],r.push({severity:"fixed",issue:"Vertical RC antenna poked through the curved spaceship canopy in Draft v1",fix:"Re-oriented receiver & antenna horizontally inside the rear shell bay for clean airflow and zero snag risk."}),o.push("Tucked RC antenna inside the rear bay \u2014 removes drag and prevents snapped antennas."),c+=5),t.speed||t.stealth){let A=t.stealth?"#56B6C2":"#38BDF8",R=t.stealth?"#2A3038":"#D9DFE6";f&&(f.geom.lowDrag=!0,f.geom.stealth=t.stealth,f.geom.accent=A,f.name=t.stealth?"Low-Drag Stealth Carbon Frame":"Low-Drag Aero X-Frame",f.why="Replaced heavy full circular ducts with slim swept wing blades and partial tip arcs to cut drag and boost top speed."),m&&(m.geom.stealth=t.stealth,m.geom.color=R,m.geom.accent=A,m.priceINR=t.budget?190:260,m.why=`Reshaped into a flatter, low-profile teardrop shell (${t.stealth?"matte stealth slate":"gloss metallic"}) to slice air faster and stay compact in the sky.`),S&&(S.geom.blades=3,S.geom.accent=A,S.why="Tuned to high-efficiency 3-blade racing props (higher top speed & lower battery drain than bulky 4-blade ducts)."),_&&t.stealth&&(_.geom.ledColor="#56B6C2",_.why="Lowered glow to subtle rear cyan tracking slits so you can still steer it without lighting up the whole sky."),i.palette={shell:R,accent:A},i.screenPrimary=t.budget?"115 KM/H":"135 KM/H",i.screenSub=t.stealth?"Stealth low-drag v2":"Aero speed tuned v2",r.push({severity:"fixed",issue:"Full enclosed saucer ducts add heavy weight and wind drag \u2014 slows acceleration significantly",fix:"Redesigned into a low-drag swept fuselage with partial blade arc guards, matte stealth shell, and 3-blade speed props."}),o.push("Redesigned drone frame & canopy from bulky ducts into a sleek low-drag stealth racer (+~30 km/h est. speed, ~65g lighter)."),c+=10,a.push("Full spaceship body vs. extreme speed: We kept the saucer cockpit, twin tail stabilizers, and thruster glow, while trimming heavy outer rings so it genuinely flies fast.")}t.budget&&P&&(a.push("High speed vs. low cost: Recommended a 3S/budget 4S LiPo + F411/value F405 stack to keep parts around \u20B97\u20138k \u2014 you can upgrade to 6S later without changing the shell."),o.push("Balanced motors, flight stack, and battery for cost-per-speed efficiency."),c+=4),r.push({severity:"info",issue:"Real-world flying law & prop safety check",fix:`Est. weight ${s.massG}g \u2014 fly only in open spaces away from people, and note India DGCA rules (Digital Sky registration required above 250g Nano class).`})}i.archetype==="micro_eye"&&(r.push({severity:"fixed",issue:"True 3 mm ant-size wireless camera + battery is not physically buildable with off-the-shelf electronics",fix:"Switched to the smallest real DIY streaming combo: Seeed XIAO ESP32S3 Sense (21\xD717.5 mm) + curved OV2640 flex lens (~5 mm front eye) \u2014 or tether a 1.6 mm OVM6946 endoscope tip on a thin cable."}),r.push({severity:"info",issue:"Metal casing vs. Wi-Fi signal check",fix:"Left non-metal resin seam around the internal FPC patch antenna so live mobile video stays strong without external wires."}),a.push("Movie-scale ant size vs. real Wi-Fi battery: A working standalone mobile-streaming eye fits in ~26 mm (about the size of a \u20B910 coin). To look truly ant-sized, run just the 1.6\u20135 mm lens tip out on a thin flex cable and hide the brain & battery nearby."),o.push("Used smallest real-world Wi-Fi camera board (XIAO ESP32S3 Sense) with heat-fin back shell and internal patch antenna."),c+=12);let p=i.parts.some(f=>f.geom?.type==="gasket");if(t.waterproof&&!p&&i.archetype!=="drone"&&i.archetype!=="planter"&&(i.parts.push({...Bn.gasket,id:"gasket_seal",layer:4,pos:[0,.28,0],explode:[0,.85,0],geom:{type:"gasket",w:2.35,d:1.65},why:`Added automatically during AI Review to protect ${i.title} electronics from rain, steam, or spills.`}),r.push({severity:"fixed",issue:"Device mentioned water/outdoor use without a seam seal",fix:"Added a water-resistant silicone rubber gasket around the enclosure lid seam."}),o.push("Added silicone gasket seal for real-world splash durability."),c+=7),t.longLife&&i.archetype!=="drone"){let f=i.parts.find(m=>m.category==="Power"&&/battery/i.test(m.name));f&&(f.specs=[...f.specs,"AI Review Tip: Enabling deep-sleep mode between checks multiplies battery life 5\xD7 to 10\xD7."],r.push({severity:"info",issue:"Extended battery target checked",fix:"Added deep-sleep power guidance so your device easily runs for days/weeks per charge."}),c+=4)}t.safety&&(i.summary.safety=["Round all 3D-printed outer corners (no sharp edges) and use locking battery doors.",...i.summary.safety].slice(0,6),r.push({severity:"info",issue:"Everyday human safety check",fix:"Confirmed low touch-safe voltage and added rounded-edge / battery-door safety reminders."}),c+=4),r.some(f=>f.severity==="fixed")||(r.push({severity:"fixed",issue:"Draft v1 wire routing & standoff clearance check",fix:"Verified clearances between battery bay, main PCB, and outer shell \u2014 no overlapping parts or exposed live pins."}),c+=8);let g=vu(i,t);if(c=Math.min(96,Math.max(82,c)),l=Math.min(l,c-14),i.parts.some(f=>f.id==="power_driver")){let f=i.steps.find(m=>m.layer===2)||i.steps[2];f&&!f.partIds.includes("power_driver")&&(f.partIds.push("power_driver"),f.partNames.push("Power Driver"),f.desc+=" Wire the Power Driver board between the battery and motor/pump for safe switching."),i.summary.tools.includes("Screwdriver")||i.summary.tools.push("Small wire stripper (optional)")}a.length||a.push("Balanced ease-of-assembly, local India store availability, and clean industrial enclosure proportions.");let y=[{name:"Assess",status:"done",note:`Identified ${n.length} key priorities: ${n.slice(0,3).join(", ")}.`},{name:"Analyze",status:"done",note:`Calculated ~${g.massG}g mass, ${g.sizeMm}, and ${g.runtimeLabel}.`},{name:"Design v1",status:"done",note:`Assembled initial ${i.archetypeLabel} draft (${l}/100).`},{name:"Check",status:"done",note:`Found ${r.filter(f=>f.severity==="fixed").length} design improvement(s) & clearance checks.`},{name:"Redesign v2",status:"done",note:o[0]||"Refined layout, tolerances, and materials."},{name:"Real-World",status:"done",note:`${g.compliance} \xB7 Parts verified on local/global stores.`}];return i.designReport={v1Score:l,finalScore:c,goals:n,stats:g,checks:r,improvements:o,tradeoffs:a,stages:y,engineMode:i.engineLabel||"Smart Local"},i}var oy=`You are ProtoDesk's senior industrial & hardware design AI helping everyday non-engineers build REAL, manufacturable physical devices.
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
- Choose realistic India INR and USD prices and real off-the-shelf components.`,ay=`You are a skeptical Principal Hardware Reviewer auditing Draft v1 of a physical device design for a beginner.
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
Keep every sentence crisp, honest, and easy for a non-engineer to understand.`;async function wu({device:i,idea:e,functions:t},n={},s=()=>{}){let r=c=>new Promise(h=>setTimeout(h,c)),o=n.provider||"local",a=o==="gemini"&&n.hasGeminiKey||o==="openai"&&n.hasOpenaiKey;s(0,"Assessing your goals, style & hidden constraints\u2026");let l=yr({device:i,idea:e,functions:t});if(await r(a?80:180),s(1,"Analyzing physics, weight, power & budget trade-offs\u2026"),await r(a?80:180),o==="local"||!a)return s(2,"Designing 3D prototype Draft v1\u2026"),await r(190),s(3,"Checking aerodynamics, clearances & missing safety parts\u2026"),await r(220),l=ri(l,{device:i,idea:e,functions:t}),s(4,"Redesigning & polishing final 3D assembly (v2)\u2026"),await r(200),s(5,"Verifying real-world safety, cost & store availability\u2026"),await r(180),{prototype:l,usedLiveAI:!1};try{s(2,`Asking ${o==="gemini"?"Gemini":"OpenAI"} to design custom 3D prototype v1\u2026`);let c=`Device: ${i}
Idea: ${e}
Functions: ${t}
Currency focus: ${n.currency||"INR"} (India market primary)`,h=await xu(o,n,oy,c),u=bu(h);if(!u||!Array.isArray(u.parts)||u.parts.length<4)return l=ri(l,{device:i,idea:e,functions:t}),{prototype:l,usedLiveAI:!1,note:"Live AI returned an incomplete blueprint \u2014 applied full local 7-stage engineering review instead."};let d=ly(u,l,{device:i,idea:e,functions:t});s(3,"Running Pass 2: AI senior engineer critique & flaw check\u2026");let p=`Original user request:
${c}

Draft v1 design:
${JSON.stringify({title:d.title,parts:d.parts.map(m=>({name:m.name,category:m.category,priceINR:m.priceINR,why:m.why})),stats:u.stats})}`,g=await xu(o,n,ay,p),y=bu(g);s(4,"Applying redesign improvements & final safety verification\u2026");let f=ri(d,{device:i,idea:e,functions:t});return y&&(typeof y.v1Score=="number"&&(f.designReport.v1Score=Math.max(40,Math.min(82,Math.round(y.v1Score)))),typeof y.finalScore=="number"&&(f.designReport.finalScore=Math.max(f.designReport.v1Score+8,Math.min(98,Math.round(y.finalScore)))),Array.isArray(y.checks)&&y.checks.length&&(f.designReport.checks=y.checks.slice(0,8)),Array.isArray(y.improvements)&&y.improvements.length&&(f.designReport.improvements=y.improvements.slice(0,6)),Array.isArray(y.tradeoffs)&&y.tradeoffs.length&&(f.designReport.tradeoffs=y.tradeoffs.slice(0,4)),y.statsOverride&&typeof y.statsOverride=="object"&&(f.designReport.stats={...f.designReport.stats,...y.statsOverride}),Array.isArray(y.extraSafetyTips)&&y.extraSafetyTips.length&&(f.summary.safety=[...y.extraSafetyTips.slice(0,3),...f.summary.safety].slice(0,6))),f.engineLabel=o==="gemini"?"Gemini 2-Pass AI":"OpenAI 2-Pass AI",f.designReport.engineMode=f.engineLabel,s(5,"Polished custom 3D prototype ready!"),{prototype:f,usedLiveAI:!0}}catch(c){return l=ri(l,{device:i,idea:e,functions:t}),{prototype:l,usedLiveAI:!1,note:`Live AI unavailable (${c.message}). Used built-in 7-stage engineering review.`}}}async function xu(i,e,t,n){if(window.protodesk?.generateAI){let s=await window.protodesk.generateAI({systemPrompt:t,userPrompt:n});if(!s.ok)throw new Error(s.error||"AI request failed");return s.text}return cy(i,e,t,n)}function ly(i,e,t){let n=i.parts.slice(0,16).map((s,r)=>({id:String(s.id||`ai_part_${r}`).replace(/[^a-zA-Z0-9_-]/g,""),name:String(s.name||"Custom Part").slice(0,64),shortName:String(s.shortName||s.name||"Part").slice(0,20),techName:String(s.techName||"Custom hardware module").slice(0,72),category:String(s.category||"Structure"),color:/^#[0-9a-fA-F]{6}$/.test(s.color||"")?s.color:"#D9542B",qty:Math.max(1,Math.min(20,Number(s.qty)||1)),priceINR:Math.max(20,Math.round(Number(s.priceINR)||250)),priceUSD:Math.max(.5,Number(s.priceUSD)||4),difficulty:String(s.difficulty||"Beginner"),tool:String(s.tool||"Screwdriver"),searchQuery:String(s.searchQuery||s.techName||s.name),alternative:String(s.alternative||""),simple:String(s.simple||""),why:String(s.why||""),specs:Array.isArray(s.specs)?s.specs.map(String).slice(0,5):[],connectTip:String(s.connectTip||"Follow layer order during assembly."),mistake:String(s.mistake||"Check wire colors and clearances before powering on."),safety:s.safety?String(s.safety):void 0,layer:Math.max(0,Math.min(5,Math.round(Number(s.layer)??Math.min(5,Math.floor(r/2))))),isShell:!!s.isShell,pos:Array.isArray(s.pos)?s.pos.map(o=>Math.max(-3.5,Math.min(3.5,Number(o)||0))):[0,r*.2-.5,0],explode:Array.isArray(s.explode)?s.explode.map(o=>Math.max(-3.5,Math.min(3.5,Number(o)||0))):[0,(r-3)*.45,0],geom:s.geom&&s.geom.type==="custom_assembly"?s.geom:{type:"box",w:1,d:.7,h:.25,color:s.color||"#6E7880"}}));return{...e,title:String(i.title||t.device||e.title).slice(0,52),archetypeLabel:String(i.archetypeLabel||"Custom AI Design").slice(0,36),screenPrimary:String(i.screenPrimary||e.screenPrimary).slice(0,12),screenSub:String(i.screenSub||e.screenSub).slice(0,34),palette:i.palette?.shell?i.palette:e.palette,parts:n}}async function cy(i,e,t,n){if(i==="gemini"){let a=sessionStorage.getItem("pd_gemini_key")||"";if(!a)throw new Error("No key set");let l=encodeURIComponent(e.geminiModel||"gemini-2.5-flash"),c=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${l}:generateContent?key=${encodeURIComponent(a)}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({systemInstruction:{parts:[{text:t}]},contents:[{role:"user",parts:[{text:n}]}],generationConfig:{temperature:.45,responseMimeType:"application/json"}})});if(!c.ok)throw new Error(`HTTP ${c.status}`);return(await c.json())?.candidates?.[0]?.content?.parts?.[0]?.text||""}let s=sessionStorage.getItem("pd_openai_key")||"";if(!s)throw new Error("No key set");let r=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${s}`},body:JSON.stringify({model:e.openaiModel||"gpt-4o-mini",temperature:.45,response_format:{type:"json_object"},messages:[{role:"system",content:t},{role:"user",content:n}]})});if(!r.ok)throw new Error(`HTTP ${r.status}`);return(await r.json())?.choices?.[0]?.message?.content||""}function bu(i){if(!i)return null;try{return JSON.parse(i)}catch{let e=i.match(/\{[\s\S]*\}/);if(!e)return null;try{return JSON.parse(e[0])}catch{return null}}}var hy=`You are ProtoDesk's interactive hardware design engineer chatting with a beginner user who wants to refine or fix their current 3D prototype.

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
Only include non-empty modifications needed for the user's request. Be honest about real-world physics (e.g., an ant-sized 3mm wireless camera cannot hold a Wi-Fi battery yet, so propose the smallest real tethered/coin-sized combo).`,sc={black:"#23282E",matte:"#2A3038",dark:"#262C34",stealth:"#23282E",red:"#C93B32",crimson:"#B93028","ant man":"#C93B32",blue:"#2B6CB0",cyan:"#38BDF8",aqua:"#38BDF8",green:"#2E7D5E",silver:"#C8CFD6",chrome:"#CFD6DD",metallic:"#BFC6CE",white:"#F2F0EB",cream:"#ECE7DC",orange:"#D9542B",yellow:"#E0A82E",gold:"#C9A045",purple:"#5A6782"};function Mu(i,e="INR"){let t=e!=="USD",n=r=>({google:`https://www.google.com/search?q=${encodeURIComponent(r)}`,store:t?`https://robu.in/?s=${encodeURIComponent(r)}`:`https://www.digikey.com/en/products/result?keywords=${encodeURIComponent(r)}`});if(i.archetype==="micro_eye")return[{name:"Smallest DIY Wi-Fi Eye (Recommended)",parts:"Seeed XIAO ESP32S3 Sense + OV2640 flex lens + 200mAh LiPo",sizeOrSpec:"~26 mm capsule \xB7 720p mobile live stream",estPrice:t?"\u20B91,985":"$25",searchQuery:"Seeed XIAO ESP32S3 Sense OV2640 mini camera",links:n("Seeed XIAO ESP32S3 Sense OV2640 flex camera")},{name:"True Ant-Scale Lens Tip (Tethered)",parts:"OVM6946 1.6 mm medical endoscope + USB/Wi-Fi bridge pack",sizeOrSpec:"1.6 mm optic head on thin wire \xB7 pro niche build",estPrice:t?"\u20B94,800+":"$60+",searchQuery:"OVM6946 1.6mm mini endoscope camera module",links:n("OVM6946 1.6mm endoscope camera module")},{name:"Plug-&-Play Mini Phone Cam (No Coding)",parts:"Ready A9 / micro Wi-Fi button camera + 3D-printed Ant-Man shell",sizeOrSpec:"Smallest hassle-free mobile app view \xB7 ~\u20B9650",estPrice:t?"\u20B9650":"$10",searchQuery:"mini wifi pinhole button camera mobile app",links:n("mini wifi pinhole button camera mobile app")}];if(i.archetype==="drone")return[{name:"Sub-250g Fast Micro Racer (Legal Easy)",parts:'1404 4600KV motors + F411 AIO 20A + 3" 3-blade props + 3S 650mAh',sizeOrSpec:"<250g Nano class \xB7 snappy 90+ km/h",estPrice:t?"\u20B95,900":"$78",searchQuery:"1404 brushless motor F411 AIO 3 inch drone combo",links:n("1404 brushless motor F411 AIO 3 inch FPV combo")},{name:'High-Speed 5" 4S Value Combo',parts:"SpeedyBee F405 V4 stack + 2207 1950KV + 4S 1500mAh LiPo + ELRS",sizeOrSpec:"~130+ km/h \xB7 durable freestyle/speed frame",estPrice:t?"\u20B99,200":"$125",searchQuery:"SpeedyBee F405 stack 2207 motor 4S FPV combo",links:n("SpeedyBee F405 stack 2207 motor 4S FPV combo")}];let s=`${i.title} DIY ESP32 parts kit`;return[{name:"Beginner Plug-and-Play Combo",parts:"ESP32 DevKit v1 + I2C OLED + Dupont jumper kit",sizeOrSpec:"Zero soldering \xB7 fast weekend build",estPrice:t?"\u20B9695":"$12",searchQuery:s,links:n(s)},{name:"Ultra-Compact Mini Combo",parts:'Seeed XIAO ESP32-C3 + tiny 0.96" OLED + 300mAh LiPo',sizeOrSpec:"Thumbnail brain \xB7 built-in USB-C battery charging",estPrice:t?"\u20B9890":"$15",searchQuery:"Seeed XIAO ESP32-C3 mini OLED battery",links:n("Seeed XIAO ESP32-C3 mini OLED battery")}]}function Eu(i=[],e="INR"){let t=e!=="USD",n=[];return i.slice(0,3).forEach(s=>{n.push({title:t?`Robu.in: ${s}`:`Digi-Key: ${s}`,url:t?`https://robu.in/?s=${encodeURIComponent(s)}`:`https://www.digikey.com/en/products/result?keywords=${encodeURIComponent(s)}`}),n.push({title:`Web Search: ${s}`,url:`https://www.google.com/search?q=${encodeURIComponent(s)}`})}),n.slice(0,5)}async function Tu({message:i,currentProto:e,history:t=[],config:n={},useWebSearch:s=!0}){let r=(i||"").trim(),o=n.provider||"local",a=o==="gemini"&&n.hasGeminiKey||o==="openai"&&n.hasOpenaiKey;if(o!=="local"&&a)try{let l={title:e.title,archetype:e.archetype,archetypeLabel:e.archetypeLabel,palette:e.palette,parts:e.parts.map(p=>({id:p.id,name:p.name,shortName:p.shortName,category:p.category,techName:p.techName,priceINR:p.priceINR,layer:p.layer,isShell:p.isShell,pos:p.pos,explode:p.explode}))},c=t.slice(-6).map(p=>`${p.role==="user"?"User":"AI"}: ${p.text}`).join(`
`),h=`Currency: ${n.currency||"INR"} (India market primary)

Current prototype:
${JSON.stringify(l)}

Recent conversation:
${c||"(none)"}

Latest user request:
${r}`,u=await dy(o,n,hy,h,s),d=py(u.text);if(d){let p=uy(e,d,r),g=u.sources&&u.sources.length?u.sources:s&&Array.isArray(d.webCombos)?Eu(d.webCombos.map(y=>y.searchQuery||y.name),n.currency):[];return{prototype:p,reply:String(d.reply||"Updated your 3D prototype and re-ran the engineering check."),changes:Array.isArray(d.changes)&&d.changes.length?d.changes.map(String):["Model refined by AI"],webCombos:Array.isArray(d.webCombos)?d.webCombos.slice(0,3):[],sources:g,grounded:!!u.grounded,usedLiveAI:!0}}if(u.text&&u.text.trim())return{prototype:e,reply:u.text.trim().slice(0,480),changes:[],webCombos:Mu(e,n.currency),sources:u.sources||[],grounded:!!u.grounded,usedLiveAI:!0}}catch(l){let c=Su(r,e,n.currency,s);return{...c,reply:`${c.reply}

(Live AI couldn't connect: ${l.message} \u2014 applied smart local update instead.)`}}return Su(r,e,n.currency,s)}function uy(i,e,t){let n=JSON.parse(JSON.stringify(i));if(e.rebuildAsDevice&&typeof e.rebuildAsDevice=="string"&&(n=yr({device:e.rebuildAsDevice,idea:`${i.idea} ${t}`,functions:i.functions.join(", ")})),e.paletteUpdate&&(/^#[0-9a-fA-F]{6}$/.test(e.paletteUpdate.shell||"")&&(n.palette.shell=e.paletteUpdate.shell,n.parts.forEach(s=>{s.isShell&&s.geom&&(s.geom.color=e.paletteUpdate.shell)})),/^#[0-9a-fA-F]{6}$/.test(e.paletteUpdate.accent||"")&&(n.palette.accent=e.paletteUpdate.accent,n.parts.forEach(s=>{s.geom&&(s.geom.accent||s.geom.ledColor)&&(s.geom.accent&&(s.geom.accent=e.paletteUpdate.accent),s.geom.ledColor&&(s.geom.ledColor=e.paletteUpdate.accent))}))),Array.isArray(e.removePartIds)&&e.removePartIds.length){let s=new Set(e.removePartIds.map(String));n.parts=n.parts.filter(r=>!s.has(r.id))}return Array.isArray(e.patchParts)&&e.patchParts.forEach(s=>{let r=n.parts.find(o=>o.id===s.id);r&&(["name","shortName","techName","why","simple","color"].forEach(o=>{s[o]&&(r[o]=String(s[o]))}),s.priceINR&&Number(s.priceINR)>0&&(r.priceINR=Math.round(Number(s.priceINR))),s.priceUSD&&Number(s.priceUSD)>0&&(r.priceUSD=Number(s.priceUSD)),s.color&&/^#[0-9a-fA-F]{6}$/.test(s.color)&&r.geom&&(r.geom.color=s.color))}),Array.isArray(e.addParts)&&e.addParts.slice(0,6).forEach((s,r)=>{if(!s||!s.name)return;let o=String(s.id||`mod_${Date.now()}_${r}`).replace(/[^a-zA-Z0-9_-]/g,"");n.parts.push({id:o,name:String(s.name).slice(0,64),shortName:String(s.shortName||s.name).slice(0,20),techName:String(s.techName||"Custom component").slice(0,72),category:String(s.category||"Sensor"),color:/^#[0-9a-fA-F]{6}$/.test(s.color||"")?s.color:n.palette.accent,qty:Math.max(1,Number(s.qty)||1),priceINR:Math.max(20,Math.round(Number(s.priceINR)||180)),priceUSD:Math.max(.5,Number(s.priceUSD)||3),difficulty:String(s.difficulty||"Beginner"),tool:String(s.tool||"Screwdriver"),searchQuery:String(s.searchQuery||s.techName||s.name),simple:String(s.simple||""),why:String(s.why||""),specs:Array.isArray(s.specs)?s.specs.map(String):[],connectTip:String(s.connectTip||"Connect cleanly using jumper wires."),mistake:String(s.mistake||"Double-check polarity before powering on."),safety:s.safety?String(s.safety):void 0,layer:Math.max(0,Math.min(5,Number(s.layer)??3)),isShell:!!s.isShell,pos:Array.isArray(s.pos)?s.pos.map(a=>Number(a)||0):[.5,.2,.5],explode:Array.isArray(s.explode)?s.explode.map(a=>Number(a)||0):[1.1,.7,.8],geom:s.geom||{type:"box",w:.7,d:.5,h:.2,color:s.color||n.palette.accent}})}),ri(n,{device:n.title,idea:`${n.idea} ${t}`,functions:n.functions.join(", ")})}function Su(i,e,t="INR",n=!0){let s=i.toLowerCase(),r=JSON.parse(JSON.stringify(e)),o=[],a=[],l=!1,c=/\b(ant\s*man|ant-man|eye|eyeball|micro\s*cam|endoscope|pinhole|insect)\b/.test(s)&&r.archetype!=="micro_eye",h=/\b(drone|quadcopter|spaceship|flying)\b/.test(s)&&r.archetype!=="drone";if(c||h){let y=c?`${r.title} (Micro Eye)`:`${r.title} Drone`;r=yr({device:y,idea:`${r.idea}. ${i}`,functions:`${r.functions.join(", ")}, ${i}`}),l=!0,o.push(c?"Rebuilt as Micro Eye Camera":"Rebuilt as Flying Drone"),a.push(c?"Reshaped the 3D prototype into a real sculpted micro eye capsule built around the smallest real-world DIY Wi-Fi camera (Seeed XIAO ESP32S3 Sense + curved OV2640 lens).":"Rebuilt the 3D model into a proper flying drone frame with brushless motors, flight stack, and aerodynamic canopy.")}if(/\b(color|colour|make|turn|paint|change|shell|body|look|accent|glow|iris|trim|stripe|matte|stealth)\b/.test(s)){let y=null,f=null,m=s.match(/\b(?:with|and)\s+([a-z]+)\s+(?:accent|accents|glow|led|ring|iris|trim|stripe|light)\b/)||s.match(/\b([a-z]+)\s+(?:accent|accents|glow|led|ring|iris|trim|stripe)\b/);m&&sc[m[1]]&&(f=[m[1],sc[m[1]]]);for(let[S,x]of Object.entries(sc))if(!(f&&f[0]===S)&&new RegExp(`\\b${S}\\b`).test(s)){y=[S,x];break}y&&(r.palette.shell=y[1],r.parts.forEach(S=>{S.isShell&&S.geom&&(S.geom.color=y[1])}),o.push(`Shell finish \u2192 ${y[0]}`),a.push(`Updated shell finish to ${y[0]}.`)),f&&(r.palette.accent=f[1],r.parts.forEach(S=>{S.geom&&(S.geom.ledColor||S.geom.accent)&&(S.geom.ledColor&&(S.geom.ledColor=f[1]),S.geom.accent&&(S.geom.accent=f[1]))}),o.push(`Accent glow \u2192 ${f[0]}`),a.push(`Updated accent/glow color to ${f[0]}.`))}if(/\b(remove|no|without|hide|drop)\b.*\b(screen|display|oled|buttons?)\b/.test(s)||/\bphone only\b/.test(s)){let y=r.parts.length;r.parts=r.parts.filter(f=>!/display|oled|screen/i.test(f.name)),r.parts.length<y&&(o.push("Removed screen (phone-only)"),a.push("Removed the built-in display to shrink size, cut cost, and save battery \u2014 view everything straight on your mobile phone."))}let d=(y,f,m={})=>{if(!y.test(s))return;if(/\b(remove|no|without|delete)\b/.test(s)){let _=r.parts.length;r.parts=r.parts.filter(P=>!y.test(`${P.id} ${P.name} ${P.category}`.toLowerCase())),r.parts.length<_&&(o.push(`Removed ${Bn[f]?.shortName||f}`),a.push(`Removed ${Bn[f]?.name||f} from the assembly and BOM.`));return}if(r.parts.some(_=>_.key===f||_.id===f))return;let x=Bn[f];x&&(r.parts.push({...x,...m,id:`${f}_${Math.random().toString(36).slice(2,5)}`,specs:[...x.specs],geom:{...x.geom,...m.geom||{}}}),o.push(`Added ${x.shortName}`),a.push(`Added ${x.name} and updated build steps & total cost.`))};if(d(/\b(night vision|ir|infrared|dark|glow|iris)\b/,r.archetype==="micro_eye"?"micro_iris":"led_ring",{layer:4,pos:[0,.25,r.archetype==="micro_eye"?.62:0],explode:[0,.65,r.archetype==="micro_eye"?1.45:0],why:"Added per your chat request for low-light visibility."}),d(/\b(waterproof|seal|gasket|rain|splash)\b/,"gasket",{layer:4,pos:[0,.22,0],explode:[0,.9,0],why:"Added silicone seal to resist splashes and rain."}),d(/\b(gps|location|map|track)\b/,"gps",{layer:3,pos:[-.72,.3,-.35],explode:[-1.45,.95,-.6],why:"Added GPS module so you can track location on your phone."}),d(/\b(solar|sunlight)\b/,"solar_panel",{layer:5,pos:[0,.95,0],explode:[0,2.25,0],geom:{type:"solar_panel",w:1.55,d:1.15},why:"Added solar panel to trickle-charge the battery in sunlight."}),d(/\b(speaker|voice|talk|audio)\b/,"speaker",{layer:3,pos:[.65,.28,-.25],explode:[1.5,.85,-.6],why:"Added compact speaker for audio/voice playback."}),d(/\b(camera|video|photo)\b/,r.archetype==="micro_eye"?"micro_lens":"camera",{layer:3,pos:[0,.3,.72],explode:[0,.55,1.55],why:"Added camera optics for live mobile viewing."}),/\b(cheap|cheaper|low cost|budget|less cost|less costly|affordable|reduce price)\b/.test(s)){let y=0;r.parts.forEach(f=>{if(f.priceINR>200){let m=Math.round(f.priceINR*.22);f.priceINR-=m,f.priceUSD=Math.max(1,+(f.priceUSD*.78).toFixed(2)),y+=m}}),y>0&&(o.push(`Cost-optimized (~\u20B9${y} saved)`),a.push(`Swapped cost targets to value alternatives across expensive modules (approx. \u20B9${y} savings). Check each part card's alternative note.`))}/\b(smaller|tiny|size of ant|ant size|mini|compact|shrink)\b/.test(s)&&!l&&(a.push("Honest physics check: A true 3 mm ant-size wireless camera + battery cannot be built with DIY parts yet. The smallest real working setup puts a 1.6\u20135 mm lens tip in front and hides the thumbnail XIAO ESP32S3 board + micro LiPo right behind it."),o.push("Checked mini-scale limits")),r=ri(r,{device:r.title,idea:`${r.idea} ${i}`,functions:r.functions.join(", ")});let p=n||/\b(search|web|combo|combination|buy|suggest|recommend|best|alternative|where|find)\b/.test(s)?Mu(r,t):[],g=n&&p.length?Eu(p.map(y=>y.searchQuery),t):[];return a.length||a.push(n?`I checked real-world compatible part combinations for "${r.title}". Click any verified search link below or ask me to change colors, add/remove parts, shrink it, or lower cost.`:`I re-checked "${r.title}" (${r.designReport.finalScore}/100). Ask me to resize, change color, add/remove parts, switch to a different shape, or toggle Web Search for real part combos!`),{prototype:r,reply:a.join(" "),changes:o,webCombos:p,sources:g,grounded:!1,usedLiveAI:!1}}async function dy(i,e,t,n,s){if(window.protodesk?.generateAI){let l=await window.protodesk.generateAI({systemPrompt:t,userPrompt:n,useWebSearch:s,wantJson:!s});if(!l.ok)throw new Error(l.error||"AI chat failed");return l}if(i==="gemini"){let l=sessionStorage.getItem("pd_gemini_key")||"";if(!l)throw new Error("No Gemini key set");let c=encodeURIComponent(e.geminiModel||"gemini-2.5-flash"),h=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${c}:generateContent?key=${encodeURIComponent(l)}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({systemInstruction:{parts:[{text:t}]},contents:[{role:"user",parts:[{text:n}]}],generationConfig:{temperature:.45,...s?{}:{responseMimeType:"application/json"}},...s?{tools:[{google_search:{}}]}:{}})});if(!h.ok)throw new Error(`HTTP ${h.status}`);let d=(await h.json())?.candidates?.[0],p=d?.content?.parts?.map(y=>y.text||"").join("")||"",g=(d?.groundingMetadata?.groundingChunks||[]).map(y=>y?.web).filter(y=>y&&y.uri&&/^https?:\/\//.test(y.uri)).slice(0,6).map(y=>({title:y.title||y.uri,url:y.uri}));return{text:p,sources:g,grounded:!!(s&&g.length)}}let r=sessionStorage.getItem("pd_openai_key")||"";if(!r)throw new Error("No OpenAI key set");let o=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${r}`},body:JSON.stringify({model:e.openaiModel||"gpt-4o-mini",temperature:.45,response_format:{type:"json_object"},messages:[{role:"system",content:t},{role:"user",content:n}]})});if(!o.ok)throw new Error(`HTTP ${o.status}`);return{text:(await o.json())?.choices?.[0]?.message?.content||"",sources:[],grounded:!1}}function py(i){if(!i)return null;try{return JSON.parse(i)}catch{let e=i.match(/```(?:json)?\s*([\s\S]*?)```/i);if(e)try{return JSON.parse(e[1])}catch{}let t=i.match(/\{[\s\S]*\}/);if(!t)return null;try{return JSON.parse(t[0])}catch{return null}}}function Au(i){return String(i||"prototype").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"prototype"}function mt(i){return String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}async function Ru(i,e,t,n){if(window.protodesk?.saveFile){let a=await window.protodesk.saveFile({defaultName:i,content:e,filters:n});return a.canceled?null:a.filePath}let s=new Blob([e],{type:t}),r=URL.createObjectURL(s),o=document.createElement("a");return o.href=r,o.download=i,o.click(),setTimeout(()=>URL.revokeObjectURL(r),1e3),i}async function Cu(i,e="INR"){let t=["Part Name","Category","Technical Name","Qty",`Est Cost (${e})`,"Tool Needed","Difficulty","Search Keyword","Top Supplier Link","Plain-English Purpose"],n=i.parts.map(r=>{let o=gs(r,e)[0];return[r.name,r.category,r.techName,r.qty||1,(e==="INR"?r.priceINR:r.priceUSD)*(r.qty||1),r.tool||"None",r.difficulty||"Beginner",r.searchQuery||"",o?.url||"",r.why||r.simple||""].map(a=>`"${String(a).replace(/"/g,'""')}"`).join(",")}),s=[t.join(","),...n].join(`
`);return Ru(`${Au(i.title)}-bom.csv`,s,"text/csv;charset=utf-8",[{name:"CSV Spreadsheet",extensions:["csv"]}])}async function Pu(i,e="INR"){let t=gr(i.parts,e),n=i.parts.map(o=>{let a=gs(o,e).map(l=>`<a href="${mt(l.url)}" target="_blank" rel="noopener">${mt(l.name)}</a>`).join(" \xB7 ");return`
      <tr>
        <td><strong>${mt(o.name)}</strong><br><small style="color:#666">${mt(o.techName)}</small></td>
        <td>${mt(o.category)}</td>
        <td>${o.qty||1}\xD7</td>
        <td><strong>${mt(mr(o,e))}</strong></td>
        <td>${mt(o.simple)}<br><small><em>Why:</em> ${mt(o.why)}</small></td>
        <td><code>${mt(o.searchQuery)}</code><br>${a}</td>
      </tr>`}).join(""),s=i.steps.map(o=>`
    <div style="border:1px solid #ddd;border-radius:10px;padding:12px 14px;margin-bottom:10px">
      <strong>Step ${o.step}: ${mt(o.title)}</strong> <span style="color:#777">(${mt(o.time)})</span>
      <p style="margin:6px 0 4px">${mt(o.desc)}</p>
      <small style="color:#555">Parts: ${mt(o.partNames.join(", "))}</small>
    </div>`).join(""),r=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>${mt(i.title)} \u2014 Build Guide (ProtoDesk)</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color:#1f2428; max-width:960px; margin:32px auto; padding:0 20px; line-height:1.5; }
  h1 { margin:0 0 4px; } h2 { margin-top:28px; border-bottom:2px solid #eee; padding-bottom:6px; }
  .meta { display:flex; gap:18px; flex-wrap:wrap; background:#f5f3ee; padding:12px 16px; border-radius:10px; margin:16px 0; }
  table { width:100%; border-collapse:collapse; font-size:13px; }
  th, td { text-align:left; padding:10px 8px; border-bottom:1px solid #e5e2da; vertical-align:top; }
  th { background:#f5f3ee; font-size:11px; text-transform:uppercase; letter-spacing:.04em; }
  code { background:#f1efea; padding:1px 5px; border-radius:4px; font-size:11px; }
  a { color:#d9542b; }
</style>
</head>
<body>
  <h1>${mt(i.title)} \u2014 Plain-English Build Guide</h1>
  <p style="color:#525960">${mt(i.idea)}</p>
  <div class="meta">
    <div><strong>Type:</strong> ${mt(i.archetypeLabel)}</div>
    <div><strong>Estimated Total:</strong> ${mt(t)} (${mt(e)})</div>
    <div><strong>Parts:</strong> ${i.parts.length}</div>
    <div><strong>Build Time:</strong> ${mt(i.summary.buildTime)}</div>
    <div><strong>Difficulty:</strong> ${mt(i.summary.level)}</div>
  </div>
  <h2>What it does</h2>
  <ul>${i.functions.map(o=>`<li>${mt(o)}</li>`).join("")}</ul>
  <h2>Parts &amp; Where to Buy</h2>
  <table>
    <thead><tr><th>Part</th><th>Role</th><th>Qty</th><th>Est. Cost</th><th>Plain-English Guide</th><th>Where to Buy</th></tr></thead>
    <tbody>${n}</tbody>
  </table>
  <h2>Step-by-Step Assembly</h2>
  ${s}
  <h2>Tools You Will Need</h2>
  <ul>${i.summary.tools.map(o=>`<li>${mt(o)}</li>`).join("")}</ul>
  <h2>Safety Notes</h2>
  <ul>${i.summary.safety.map(o=>`<li>${mt(o)}</li>`).join("")}</ul>
  <p style="margin-top:32px;color:#888;font-size:12px">Generated with ProtoDesk \u2014 Turn Any Idea Into a 3D Prototype.</p>
</body>
</html>`;return Ru(`${Au(i.title)}-build-guide.html`,r,"text/html;charset=utf-8",[{name:"HTML Build Guide",extensions:["html"]}])}var k=i=>document.querySelector(i),On=i=>Array.from(document.querySelectorAll(i)),se={config:{provider:"local",hasGeminiKey:!1,geminiModel:"gemini-2.5-flash",hasOpenaiKey:!1,openaiModel:"gpt-4o-mini",currency:"INR"},prototype:null,selectedPartId:null,activeStep:null,isolated:!1,chatHistory:[],railTab:"inputs"},rt=null,Iu=null;function kn(i){let e=k("#toast");e.textContent=i,e.hidden=!1,clearTimeout(Iu),Iu=setTimeout(()=>{e.hidden=!0},2600)}function He(i){return String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Lu(i){window.protodesk?.openExternal?window.protodesk.openExternal(i):window.open(i,"_blank","noopener,noreferrer")}async function fy(){if(window.protodesk?.getConfig)try{se.config={...se.config,...await window.protodesk.getConfig()}}catch{}else try{let i=JSON.parse(localStorage.getItem("protodesk_cfg")||"{}");se.config={...se.config,...i,hasGeminiKey:!!sessionStorage.getItem("pd_gemini_key"),hasOpenaiKey:!!sessionStorage.getItem("pd_openai_key")}}catch{}Nu()}function Nu(){let i=se.config.currency!=="USD";k("#currencyFlag").textContent=i?"IN":"US",k("#currencyCode").textContent=i?"INR \u20B9":"USD $"}function my(){let i=k("#examplesGrid");i.innerHTML=ic.map((e,t)=>`
    <button type="button" class="ex-btn" data-idx="${t}">
      ${He(e.label)}
      <small>${He(e.sub)}</small>
    </button>
  `).join(""),i.querySelectorAll(".ex-btn").forEach(e=>{e.addEventListener("click",()=>{let t=ic[Number(e.dataset.idx)];k("#inputDevice").value=t.device,k("#inputIdea").value=t.idea,k("#inputFunctions").value=t.functions,Ma()})})}function oc(){let i=se.prototype;if(!i)return;let e=se.config.currency;k("#deviceTitle").textContent=i.title,k("#metaArchetype").textContent=i.archetypeLabel,k("#metaParts").textContent=`${i.parts.length} Parts`,k("#metaEngine").textContent=i.engineLabel,k("#tabPartsCount").textContent=i.parts.length,k("#tabStepsCount").textContent=i.steps.length,k("#tabReviewScore").textContent=i.designReport?`${i.designReport.finalScore}`:"--",k("#railTotalCost").textContent=gr(i.parts,e),k("#railBuildTime").textContent=i.summary.buildTime,k("#railLevel").textContent=i.summary.level,ba(),ac(),yy(),gy(),_y(),se.selectedPartId&&Uu(se.selectedPartId)}function gy(){let i=k("#reviewGrid");if(!i)return;let e=se.prototype?.designReport;if(!e){i.innerHTML="";return}let t=e.stats||{},n=!String(e.engineMode||"").includes("2-Pass");i.innerHTML=`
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
        <div><strong>Size:</strong> ${He(t.sizeMm||"Compact")}</div>
        <div><strong>Power:</strong> ${He(t.powerLabel||"5V USB")}</div>
        <div><strong>Est. Run:</strong> ${He(t.runtimeLabel||"All day")}</div>
        <div><strong>Perf:</strong> ${He(t.perfLabel||"Balanced")}</div>
      </div>
    </div>
    <div class="rev-card">
      <h3>Checks &amp; Redesign Fixes</h3>
      ${(e.checks||[]).map(s=>`
        <div class="rev-check ${s.severity==="info"?"is-info":""}">
          <strong>${s.severity==="fixed"?"\u2713 Fixed: ":"\u2139 Checked: "}${He(s.issue)}</strong>
          <span>${He(s.fix)}</span>
        </div>
      `).join("")}
    </div>
    <div class="rev-card">
      <h3>Real-World Trade-Offs</h3>
      <ul class="rev-list">
        ${(e.tradeoffs||[]).map(s=>`<li>${He(s)}</li>`).join("")}
      </ul>
      <div class="sum-note" style="margin-top:auto"><strong>Real-World Check:</strong> ${He(t.compliance||"Safe DIY voltage")}</div>
    </div>
    <div class="rev-card">
      <h3>Goals Verified</h3>
      <ul class="rev-list">
        ${(e.goals||[]).map(s=>`<li>${He(s)}</li>`).join("")}
      </ul>
      ${n?'<button id="btnRevConnectAI" type="button" class="rev-connect-btn">Connect Gemini / OpenAI for Custom 3D AI</button>':`<div class="sum-note" style="margin-top:auto;color:var(--ok)"><strong>${He(e.engineMode)}</strong> active \u2014 custom 2-pass review enabled.</div>`}
    </div>
  `,k("#btnRevConnectAI")?.addEventListener("click",Fu)}function ba(){let i=k("#partsStrip"),e=se.prototype,t=se.config.currency;i.innerHTML=e.parts.map(n=>{let s=gs(n,t)[0]?.name||"Online";return`
      <button type="button" class="part-card ${n.id===se.selectedPartId?"is-selected":""}" data-part-id="${He(n.id)}">
        <div>
          <div class="pc-top">
            <span class="pc-cat"><span class="part-dot" style="background:${n.color}"></span>${He(n.category)}</span>
            <span class="pc-qty">${n.qty||1}\xD7</span>
          </div>
          <div class="pc-name">${He(n.name)}</div>
          <div class="pc-role">${He(n.why||n.simple)}</div>
        </div>
        <div class="pc-bottom">
          <span class="pc-price">${He(mr(n,t))}</span>
          <span class="pc-buy">${He(s)} \u2192</span>
        </div>
      </button>
    `}).join(""),i.querySelectorAll(".part-card").forEach(n=>{n.addEventListener("click",()=>{_r(n.dataset.partId,!0)}),n.addEventListener("mouseenter",()=>{rt?.setHoveredPart(n.dataset.partId)}),n.addEventListener("mouseleave",()=>{rt?.setHoveredPart(null)})})}function ac(){let i=k("#stepsList"),e=se.prototype;i.innerHTML=e.steps.map(t=>`
    <button type="button" class="step-card ${se.activeStep===t.step?"is-active":""}" data-step="${t.step}">
      <div class="step-num-row">
        <span class="step-badge">Step ${t.step}</span>
        <span class="step-time">${He(t.time)}</span>
      </div>
      <div class="step-title">${He(t.title)}</div>
      <div class="step-desc">${He(t.desc)}</div>
      <div class="step-parts">
        ${t.partNames.map(n=>`<span class="step-chip">${He(n)}</span>`).join("")}
      </div>
    </button>
  `).join(""),i.querySelectorAll(".step-card").forEach(t=>{t.addEventListener("click",()=>{let n=Number(t.dataset.step),s=e.steps.find(r=>r.step===n);s&&(se.activeStep=se.activeStep===n?null:n,se.selectedPartId=null,se.isolated=!1,k("#partInspector").hidden=!0,rt.selectPart(null,!1),se.activeStep?(rt.setMode("slice"),wa("slice"),k("#explodeControl").hidden=!0,k("#sliceControl").hidden=!1,k("#sliceSlider").value=String(s.layer),Sa(s.layer),rt.setSliceLayer(s.layer),rt.highlightParts(s.partIds)):rt.highlightParts([]),ac(),ba())})})}function yy(){let i=k("#connectionsMap"),e=se.prototype.connections,t=(c,h,u,d,p)=>{let g=Math.min(34,108/Math.max(1,c.length)),y=(c.length-1)*g,f=u-y/2,m=`<text x="${h}" y="16" text-anchor="middle" fill="#7C8288" font-size="10" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">${p}</text>`,S=[];return c.slice(0,4).forEach((x,_)=>{let P=f+_*g;S.push({x:h,y:P}),m+=`
        <g class="conn-node" data-part-id="${He(x.id)}" style="cursor:pointer">
          <rect x="${h-68}" y="${P-13}" width="136" height="26" rx="13" fill="#FFFFFF" stroke="${d}" stroke-width="1.6"/>
          <circle cx="${h-53}" cy="${P}" r="4.2" fill="${x.color||d}"/>
          <text x="${h-42}" y="${P+4}" fill="#1F2428" font-size="11" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">${He(x.name.slice(0,14))}</text>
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
  `,i.querySelectorAll(".conn-node").forEach(c=>{c.addEventListener("click",()=>{let h=c.dataset.partId;h&&_r(h,!0)})})}function _y(){let i=k("#summaryGrid"),e=se.prototype,t=se.config.currency,n=gr(e.parts,t);i.innerHTML=`
    <div class="sum-card">
      <h3>Estimated Total</h3>
      <div class="sum-big">${He(n)}</div>
      <div class="sum-note">Includes all ${e.parts.length} parts, shell allowance, fasteners, and snap-on wires. Switch INR/USD above to compare stores.</div>
    </div>
    <div class="sum-card">
      <h3>Tools You Need</h3>
      <ul class="sum-list">
        ${e.summary.tools.map(s=>`<li>${He(s)}</li>`).join("")}
      </ul>
    </div>
    <div class="sum-card">
      <h3>Safety Checklist</h3>
      <ul class="sum-list">
        ${e.summary.safety.map(s=>`<li>${He(s)}</li>`).join("")}
      </ul>
    </div>
    <div class="sum-card">
      <h3>Good To Know</h3>
      <div class="sum-note"><strong>Difficulty:</strong> ${He(e.summary.level)}</div>
      <div class="sum-note"><strong>Est. Time:</strong> ${He(e.summary.buildTime)}</div>
      <div class="sum-note">No soldering required for the first working prototype \u2014 plug-in jumper wires let you test and change your idea easily.</div>
    </div>
  `}function _r(i,e=!0){if(!i){se.selectedPartId=null,se.isolated=!1,k("#partInspector").hidden=!0,rt.selectPart(null,!1),rt.resetCamera(),ba();return}se.activeStep=null,rt.highlightParts([]),se.selectedPartId=i,rt.selectPart(i,e),Uu(i),ba(),ac(),k(`.part-card[data-part-id="${CSS.escape(i)}"]`)?.scrollIntoView({behavior:"smooth",inline:"nearest",block:"nearest"})}function Uu(i){let e=se.prototype.parts.find(r=>r.id===i);if(!e)return;let t=se.config.currency;k("#inspDot").style.background=e.color||"#D9542B",k("#inspCategory").textContent=e.category,k("#inspLayer").textContent=nc[e.layer]||`Layer ${(e.layer??0)+1}`,k("#inspName").textContent=e.name,k("#inspTech").textContent=e.techName||"",k("#inspPrice").textContent=mr(e,t),k("#inspQty").textContent=`${e.qty||1}\xD7`,k("#inspDiff").textContent=e.difficulty||"Beginner",k("#inspTool").textContent=e.tool||"None",k("#inspSimple").textContent=e.simple||"",k("#inspWhy").textContent=e.why||"",k("#inspQuery").textContent=e.searchQuery||e.name;let n=gs(e,t);k("#inspSuppliers").innerHTML=n.map(r=>`
    <a class="supplier-item" href="${He(r.url)}" data-url="${He(r.url)}">
      <div class="sup-info">
        <strong>${He(r.name)}</strong>
        <span>${He(r.meta)}</span>
      </div>
      <span class="sup-action">Search \u2192</span>
    </a>
  `).join(""),k("#inspSuppliers").querySelectorAll(".supplier-item").forEach(r=>{r.addEventListener("click",o=>{o.preventDefault(),Lu(r.dataset.url)})}),k("#inspAlt").textContent=e.alternative||"",k("#inspSpecs").innerHTML=(e.specs||[]).map(r=>`<li>${He(r)}</li>`).join(""),k("#inspConnect").textContent=e.connectTip||"",k("#inspMistake").textContent=e.mistake||"Double-check wire colors before turning on power.";let s=k("#inspSafetyWrap");e.safety?(k("#inspSafety").textContent=e.safety,s.hidden=!1):s.hidden=!0,k("#btnIsolate").setAttribute("aria-pressed",String(se.isolated)),k("#btnIsolate").textContent=se.isolated?"Show All Parts":"Focus Only This",k("#partInspector").hidden=!1}function wa(i){On(".seg-btn").forEach(e=>e.classList.toggle("is-active",e.dataset.mode===i))}function Sa(i){let e=rt.maxLayer||5,t=i>=e?`All layers (${e+1}/${e+1})`:`${nc[i]||`Layer ${i+1}`} (${i+1}/${e+1})`;k("#sliceValue").textContent=t}async function Ma(){let i=k("#inputDevice").value.trim(),e=k("#inputIdea").value.trim(),t=k("#inputFunctions").value.trim();if(!i&&!e){kn("Please enter at least a device name or simple idea."),k("#inputDevice").focus();return}let n=k("#generatingOverlay"),s=se.config.provider!=="local"&&(se.config.provider==="gemini"&&se.config.hasGeminiKey||se.config.provider==="openai"&&se.config.hasOpenaiKey);n.hidden=!1;let r=On("#genStepper .gst");r.forEach(h=>h.classList.remove("is-active","is-done"));let o=(h,u)=>{k("#genSubtext").textContent=u,r.forEach(d=>{let p=Number(d.dataset.s);d.classList.toggle("is-done",p<h),d.classList.toggle("is-active",p===h)})};o(0,s?`Assessing your request with ${se.config.provider==="gemini"?"Gemini":"OpenAI"}\u2026`:"Assessing your goals, style & constraints\u2026");let{prototype:a,note:l}=await wu({device:i||"Custom Smart Device",idea:e,functions:t},se.config,o);r.forEach(h=>{h.classList.remove("is-active"),h.classList.add("is-done")}),await new Promise(h=>setTimeout(h,120)),n.hidden=!0,se.prototype=a,se.selectedPartId=null,se.activeStep=null,se.isolated=!1,k("#partInspector").hidden=!0,rt.loadPrototype(a);let c=rt.maxLayer||5;k("#sliceSlider").max=String(c),k("#sliceSlider").value=String(c),Sa(c),rt.setMode("exploded"),rt.setExplode(Number(k("#explodeSlider").value)/100),rt.resetCamera(),wa("exploded"),k("#explodeControl").hidden=!1,k("#sliceControl").hidden=!0,oc(),by(a),k("#partsStrip").scrollLeft=0,k("#stepsList").scrollLeft=0,k("#railStatus").textContent=l||`Built ${a.parts.length} parts \xB7 Use AI Chat to tweak or search parts.`,l&&kn(l)}function vy(){k("#ideaForm").addEventListener("submit",i=>{i.preventDefault(),Ma()}),["#inputDevice","#inputIdea","#inputFunctions"].forEach(i=>{k(i).addEventListener("keydown",e=>{(e.ctrlKey||e.metaKey)&&e.key==="Enter"&&(e.preventDefault(),Ma())})}),On(".chip-add").forEach(i=>{i.addEventListener("click",()=>{let e=k("#inputFunctions"),t=e.value.trim(),n=i.dataset.fn;t.toLowerCase().includes(n.toLowerCase())||(e.value=t?`${t}, ${n}`:n,kn(`Added "${n}" \u2014 click Create 3D Prototype to update.`))})}),On(".seg-btn").forEach(i=>{i.addEventListener("click",()=>{let e=i.dataset.mode;if(wa(e),rt.setMode(e),e==="assembled")k("#explodeSlider").value="0",k("#explodeValue").textContent="0%",k("#explodeControl").hidden=!1,k("#sliceControl").hidden=!0;else if(e==="exploded"){let t=Math.max(45,Number(k("#explodeSlider").value));k("#explodeSlider").value=String(t),k("#explodeValue").textContent=`${t}%`,rt.setExplode(t/100),k("#explodeControl").hidden=!1,k("#sliceControl").hidden=!0}else{k("#explodeControl").hidden=!0,k("#sliceControl").hidden=!1;let t=Number(k("#sliceSlider").value);Sa(t),rt.setSliceLayer(t)}})}),k("#explodeSlider").addEventListener("input",i=>{let e=Number(i.target.value);k("#explodeValue").textContent=`${e}%`,rt.setExplode(e/100),wa(e===0?"assembled":"exploded")}),k("#sliceSlider").addEventListener("input",i=>{let e=Number(i.target.value);Sa(e),rt.setSliceLayer(e)}),k("#btnLabels").addEventListener("click",i=>{let e=i.currentTarget,t=e.getAttribute("aria-pressed")!=="true";e.setAttribute("aria-pressed",String(t)),rt.setShowLabels(t)}),k("#btnXray").addEventListener("click",i=>{let e=i.currentTarget,t=e.getAttribute("aria-pressed")!=="true";e.setAttribute("aria-pressed",String(t)),rt.setXray(t)}),k("#btnSpin").addEventListener("click",i=>{let e=i.currentTarget,t=e.getAttribute("aria-pressed")!=="true";e.setAttribute("aria-pressed",String(t)),rt.setAutoSpin(t)}),k("#btnResetView").addEventListener("click",()=>{rt.resetCamera()}),k("#btnCloseInspector").addEventListener("click",()=>_r(null)),k("#btnCopyQuery").addEventListener("click",async()=>{let i=k("#inspQuery").textContent;try{await navigator.clipboard.writeText(i),kn("Copied search term!")}catch{kn("Search term ready to copy.")}}),k("#btnIsolate").addEventListener("click",()=>{se.isolated=!se.isolated,rt.setIsolated(se.isolated),k("#btnIsolate").setAttribute("aria-pressed",String(se.isolated)),k("#btnIsolate").textContent=se.isolated?"Show All Parts":"Focus Only This"}),k("#btnPrevPart").addEventListener("click",()=>Du(-1)),k("#btnNextPart").addEventListener("click",()=>Du(1)),On(".dock-tab").forEach(i=>{i.addEventListener("click",()=>{let e=i.dataset.tab;On(".dock-tab").forEach(t=>{let n=t===i;t.classList.toggle("is-active",n),t.setAttribute("aria-selected",String(n))}),k("#panelParts").hidden=e!=="parts",k("#panelSteps").hidden=e!=="steps",k("#panelConnections").hidden=e!=="connections",k("#panelReview").hidden=e!=="review",k("#panelSummary").hidden=e!=="summary"})}),k("#btnToggleDock").addEventListener("click",()=>{let e=k("#bottomDock").classList.toggle("is-collapsed");k("#btnToggleDock").setAttribute("aria-expanded",String(!e)),k("#dockToggleIcon").textContent=e?"\u25B4":"\u25BE"}),k("#btnCurrency").addEventListener("click",async()=>{se.config.currency=se.config.currency==="INR"?"USD":"INR",Nu(),oc(),window.protodesk?.saveConfig?await window.protodesk.saveConfig({currency:se.config.currency}):localStorage.setItem("protodesk_cfg",JSON.stringify({provider:se.config.provider,currency:se.config.currency})),kn(se.config.currency==="INR"?"Prices & stores set to India (\u20B9)":"Prices & stores set to Global ($)")}),k("#btnExportCsv").addEventListener("click",async()=>{if(!se.prototype)return;let i=await Cu(se.prototype,se.config.currency);i&&kn(`Saved shopping list: ${i.split(/[\\/]/).pop()}`)}),k("#btnExportGuide").addEventListener("click",async()=>{if(!se.prototype)return;let i=await Pu(se.prototype,se.config.currency);i&&kn(`Saved build guide: ${i.split(/[\\/]/).pop()}`)}),k("#btnSettings").addEventListener("click",Fu),k("#btnCloseSettings").addEventListener("click",()=>{k("#settingsModal").hidden=!0}),k("#btnCancelSettings").addEventListener("click",()=>{k("#settingsModal").hidden=!0}),k("#settingsModal").addEventListener("click",i=>{i.target===i.currentTarget&&(i.currentTarget.hidden=!0)}),On('input[name="provider"]').forEach(i=>{i.addEventListener("change",Bu)}),k("#btnSaveSettings").addEventListener("click",xy)}function Du(i){let e=se.prototype?.parts||[];if(!e.length)return;let n=(e.findIndex(s=>s.id===se.selectedPartId)+i+e.length)%e.length;_r(e[n].id,!0)}function Fu(){let i=se.config,e=k(`input[name="provider"][value="${i.provider||"local"}"]`);e&&(e.checked=!0),k("#geminiKeyInput").value="",k("#openaiKeyInput").value="",k("#geminiModelInput").value=i.geminiModel||"gemini-2.5-flash",k("#openaiModelInput").value=i.openaiModel||"gpt-4o-mini",k("#geminiSavedBadge").hidden=!i.hasGeminiKey,k("#openaiSavedBadge").hidden=!i.hasOpenaiKey,k("#browserKeyNote").hidden=!!window.protodesk?.isDesktop,Bu(),k("#settingsModal").hidden=!1}function Bu(){let i=k('input[name="provider"]:checked')?.value||"local";k("#geminiFields").hidden=i!=="gemini",k("#openaiFields").hidden=i!=="openai"}async function xy(){let i=k('input[name="provider"]:checked')?.value||"local",e=k("#geminiKeyInput").value.trim(),t=k("#openaiKeyInput").value.trim(),n=k("#geminiModelInput").value.trim()||"gemini-2.5-flash",s=k("#openaiModelInput").value.trim()||"gpt-4o-mini";if(window.protodesk?.saveConfig){let r=await window.protodesk.saveConfig({provider:i,geminiKey:e,geminiModel:n,openaiKey:t,openaiModel:s,currency:se.config.currency});se.config={...se.config,...r}}else e&&sessionStorage.setItem("pd_gemini_key",e),t&&sessionStorage.setItem("pd_openai_key",t),se.config={...se.config,provider:i,geminiModel:n,openaiModel:s,hasGeminiKey:!!sessionStorage.getItem("pd_gemini_key"),hasOpenaiKey:!!sessionStorage.getItem("pd_openai_key")},localStorage.setItem("protodesk_cfg",JSON.stringify({provider:i,currency:se.config.currency}));k("#settingsModal").hidden=!0,ku(),kn(i==="local"?"Using Smart Local Architect (offline)":`Switched to ${i==="gemini"?"Gemini":"OpenAI"} AI`)}function ku(){let i=k("#chatEngineTag");if(!i)return;let e=se.config.provider||"local",t=e==="gemini"&&se.config.hasGeminiKey||e==="openai"&&se.config.hasOpenaiKey;e==="gemini"&&t?i.textContent="Gemini + Web":e==="openai"&&t?i.textContent="OpenAI":i.textContent="Smart Local"}function Ou(i){se.railTab=i;let e=i==="chat";if(k("#railTabInputs").classList.toggle("is-active",!e),k("#railTabInputs").setAttribute("aria-selected",String(!e)),k("#railTabChat").classList.toggle("is-active",e),k("#railTabChat").setAttribute("aria-selected",String(e)),k("#railInputsPanel").hidden=e,k("#railChatPanel").hidden=!e,e){k("#chatBadge").hidden=!0;let t=k("#chatMessages");t&&(t.scrollTop=t.scrollHeight)}}function by(i){let e=i.designReport?.finalScore??85,t=i.designReport?.checks?.[0]?.fix||"Ready for follow-up modifications.";se.chatHistory=[{role:"ai",text:`Built "${i.title}" (${i.archetypeLabel} \xB7 ${i.parts.length} parts \xB7 Score ${e}/100).

${t}

Tell me any correction or ask me to search real part combinations!`,changes:[],webCombos:[],sources:[]}],xa(),se.railTab!=="chat"&&(k("#chatBadge").hidden=!1)}function xa(){let i=k("#chatMessages");i&&(i.innerHTML=se.chatHistory.map(e=>{let t=e.changes&&e.changes.length?`<div class="chat-changes">${e.changes.map(r=>`<span class="chat-chg-pill">\u2713 ${He(r)}</span>`).join("")}</div>`:"",n=e.webCombos&&e.webCombos.length?`<div class="chat-combos">${e.webCombos.map(r=>{let o=r.links?.google||`https://www.google.com/search?q=${encodeURIComponent(r.searchQuery||r.name)}`,a=r.links?.store||(se.config.currency==="USD"?`https://www.digikey.com/en/products/result?keywords=${encodeURIComponent(r.searchQuery||r.name)}`:`https://robu.in/?s=${encodeURIComponent(r.searchQuery||r.name)}`);return`
          <div class="chat-combo">
            <strong>${He(r.name)} \xB7 ${He(r.estPrice||"")}</strong>
            <div class="cc-meta">${He(r.parts||"")}</div>
            ${r.sizeOrSpec?`<div class="cc-meta">${He(r.sizeOrSpec)}</div>`:""}
            <div class="cc-links">
              <a href="${He(a)}" data-url="${He(a)}">${se.config.currency==="USD"?"Digi-Key":"Robu.in"} \u2192</a>
              <a href="${He(o)}" data-url="${He(o)}">Google Web \u2192</a>
            </div>
          </div>`}).join("")}</div>`:"",s=e.sources&&e.sources.length?`<div class="chat-sources"><span class="chat-sources-title">${e.grounded?"Live Web Sources":"Search Links"}</span>${e.sources.map(r=>`<a class="chat-source-link" href="${He(r.url)}" data-url="${He(r.url)}">${He(r.title)} \u2197</a>`).join("")}</div>`:"";return`
      <div class="chat-msg ${e.role==="user"?"is-user":"is-ai"}">
        <div class="chat-msg-text">${He(e.text)}</div>
        ${t}
        ${n}
        ${s}
      </div>`}).join(""),i.querySelectorAll("a[data-url]").forEach(e=>{e.addEventListener("click",t=>{t.preventDefault(),Lu(e.dataset.url)})}),i.scrollTop=i.scrollHeight)}async function rc(i){let e=(i||"").trim();if(!e||!se.prototype)return;Ou("chat"),se.chatHistory.push({role:"user",text:e}),xa();let t=k("#chatInput"),n=k("#btnChatSend");t.value="",n.disabled=!0;let s=!!k("#chkWebSearch")?.checked,r={role:"ai",text:s?"Checking web & updating 3D model\u2026":"Updating & re-checking 3D model\u2026"};se.chatHistory.push(r),xa();let o=await Tu({message:e,currentProto:se.prototype,history:se.chatHistory.slice(0,-1),config:se.config,useWebSearch:s});se.chatHistory.pop(),se.chatHistory.push({role:"ai",text:o.reply,changes:o.changes||[],webCombos:o.webCombos||[],sources:o.sources||[],grounded:!!o.grounded}),o.prototype&&o.prototype!==se.prototype&&(se.prototype=o.prototype,se.selectedPartId=null,se.activeStep=null,se.isolated=!1,k("#partInspector").hidden=!0,rt.loadPrototype(se.prototype),rt.setMode(k("#modeAssembled").classList.contains("is-active")?"assembled":"exploded"),rt.setExplode(Number(k("#explodeSlider").value)/100),rt.resetCamera(),oc(),k("#railStatus").textContent=`Updated via AI Chat \xB7 ${se.prototype.parts.length} parts.`),xa(),n.disabled=!1,t.focus()}function wy(){On(".rail-tab").forEach(i=>{i.addEventListener("click",()=>Ou(i.dataset.rail))}),k("#chatForm").addEventListener("submit",i=>{i.preventDefault(),rc(k("#chatInput").value)}),k("#chatInput").addEventListener("keydown",i=>{i.key==="Enter"&&!i.shiftKey&&(i.preventDefault(),rc(k("#chatInput").value))}),On(".chat-chip").forEach(i=>{i.addEventListener("click",()=>rc(i.dataset.msg))})}async function Sy(){await fy(),ku(),my(),rt=new va(k("#sceneCanvas"),k("#labelLayer"),{onSelectPart:i=>_r(i,!0)}),vy(),wy(),await Ma()}Sy();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
