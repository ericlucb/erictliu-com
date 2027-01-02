var pl=Object.defineProperty;var jn=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var zr=(i,t)=>{for(var e in t)pl(i,e,{get:t[e],enumerable:!0})};function Jn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ge[i&255]+ge[i>>8&255]+ge[i>>16&255]+ge[i>>24&255]+"-"+ge[t&255]+ge[t>>8&255]+"-"+ge[t>>16&15|64]+ge[t>>24&255]+"-"+ge[e&63|128]+ge[e>>8&255]+"-"+ge[e>>16&255]+ge[e>>24&255]+ge[n&255]+ge[n>>8&255]+ge[n>>16&255]+ge[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function Wo(i,t){return(i%t+t)%t}function vl(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function bl(i,t,e){return i!==t?(e-i)/(t-i):0}function Ki(i,t,e){return(1-e)*i+e*t}function _l(i,t,e,n){return Ki(i,t,1-Math.exp(-e*n))}function yl(i,t=1){return t-Math.abs(Wo(i,t*2)-t)}function wl(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ml(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Sl(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Al(i,t){return i+Math.random()*(t-i)}function El(i){return i*(.5-Math.random())}function Tl(i){i!==void 0&&(jr=i);let t=jr+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rl(i){return i*ha}function Cl(i){return i*fa}function Pl(i){return(i&i-1)===0&&i!==0}function Ll(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Dl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Il(i,t,e,n,s){let o=Math.cos,c=Math.sin,r=o(e/2),a=c(e/2),l=o((t+n)/2),f=c((t+n)/2),d=o((t-n)/2),h=c((t-n)/2),p=o((n-t)/2),m=c((n-t)/2);switch(s){case"XYX":i.set(r*f,a*d,a*h,r*l);break;case"YZY":i.set(a*h,r*f,a*d,r*l);break;case"ZXZ":i.set(a*d,a*h,r*f,r*l);break;case"XZX":i.set(r*f,a*m,a*p,r*l);break;case"YXY":i.set(a*p,r*f,a*m,r*l);break;case"ZYZ":i.set(a*m,a*p,r*f,r*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dt(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function da(i){i in Yr||(Yr[i]=!0,console.warn(i))}function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function _o(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function wo(i,t,e,n,s){for(let o=0,c=i.length-3;o<=c;o+=3){Yn.fromArray(i,o);let r=s.x*Math.abs(Yn.x)+s.y*Math.abs(Yn.y)+s.z*Math.abs(Yn.z),a=t.dot(Yn),l=e.dot(Yn),f=n.dot(Yn);if(Math.max(-Math.max(a,l,f),Math.min(a,l,f))>r)return!1}return!0}function Ao(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Wl(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let a=0;a<256;++a){let l=a-127;l<-27?(n[a]=0,n[a|256]=32768,s[a]=24,s[a|256]=24):l<-14?(n[a]=1024>>-l-14,n[a|256]=1024>>-l-14|32768,s[a]=-l-1,s[a|256]=-l-1):l<=15?(n[a]=l+15<<10,n[a|256]=l+15<<10|32768,s[a]=13,s[a|256]=13):l<128?(n[a]=31744,n[a|256]=64512,s[a]=24,s[a|256]=24):(n[a]=31744,n[a|256]=64512,s[a]=13,s[a|256]=13)}let o=new Uint32Array(2048),c=new Uint32Array(64),r=new Uint32Array(64);for(let a=1;a<1024;++a){let l=a<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,o[a]=l|f}for(let a=1024;a<2048;++a)o[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)c[a]=a<<23;c[31]=1199570944,c[32]=2147483648;for(let a=33;a<63;++a)c[a]=2147483648+(a-32<<23);c[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(r[a]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:o,exponentTable:c,offsetTable:r}}function ql(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=ve(i,-65504,65504),dn.floatView[0]=i;let t=dn.uint32View[0],e=t>>23&511;return dn.baseTable[e]+((t&8388607)>>dn.shiftTable[e])}function Xl(i){let t=i>>10;return dn.uint32View[0]=dn.mantissaTable[dn.offsetTable[t]+(i&1023)]+dn.exponentTable[t],dn.floatView[0]}function jl(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ce(i){let t={};for(let e=0;e<i.length;e++){let n=jl(i[e]);for(let s in n)t[s]=n[s]}return t}function As(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Cd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ra,Ji,Si,Eo,Zn,Pn,Ds,Vo,aa,ca,ml,Ri,go,Or,Es,Ts,xo,Br,Vr,Hr,Ho,fn,Go,gl,la,To,Gr,Wr,qr,xl,Rs,gs,Xr,Cs,ge,jr,ha,fa,qo,Pe,gt,vo,Yr,Kr,Jr,xs,Nl,We,gi,Ro,Fl,Ps,kl,En,Tn,Be,B,yo,Zr,$e,ln,qe,vs,xi,vi,bi,wn,Mn,$n,ji,bs,_s,Yn,Ul,$i,Mo,Qn,re,_i,Xe,zl,Ol,Sn,ys,Ne,Qr,ta,Zi,Co,Bl,ea,yi,hn,ws,Yi,Vl,Hl,na,ia,sa,oa,Gl,wi,So,Ei,ua,An,Ms,Wt,xe,dn,Xo,Qt,Ss,we,$l,Yl,Kl,Jl,Zl,Ql,th,eh,nh,ih,sh,oh,rh,ah,ch,lh,hh,fh,dh,uh,ph,mh,gh,xh,vh,bh,_h,yh,wh,Mh,Sh,Ah,Eh,Th,Rh,Ch,Ph,Lh,Dh,Ih,Nh,Fh,kh,Uh,zh,Oh,Bh,Vh,Hh,Gh,Wh,qh,Xh,jh,$h,Yh,Kh,Jh,Zh,Qh,tf,ef,nf,sf,of,rf,af,cf,lf,hf,ff,df,uf,pf,mf,gf,xf,vf,bf,_f,yf,wf,Mf,Sf,Af,Ef,Tf,Rf,Cf,Pf,Lf,Df,If,Nf,Ff,kf,Uf,zf,Of,Bf,Vf,Hf,Gf,Wf,qf,Xf,jf,$f,Yf,Kf,Jf,Zf,Qf,td,ed,nd,id,sd,od,rd,ad,cd,ld,hd,fd,dd,ud,pd,md,gd,xd,vd,bd,_d,yd,wd,Md,Sd,Ad,Ed,Td,_t,ct,Po,Kn,Mi,w0,Ls,Rd,M0,S0,A0,ti,ye,Rn,Cn,Ti,Lo,Do,Io,Ye,ei,No,Fo,ko,Qi,ni,Uo,zo,Pd,Oo,jo,Ld,$o,Dd,Id,Nd,Fd,kd,Ud,zd,Bo,Ht,E0,pa=jn(()=>{ra=300,Ji=1e3,Si=1001,Eo=1002,Zn=1003,Pn=1006,Ds=1008,Vo=1009,aa=1014,ca=1015,ml=1020,Ri=1023,go=1026,Or=1027,Es=2300,Ts=2301,xo=2302,Br=2400,Vr=2401,Hr=2402,Ho="",fn="srgb",Go="srgb-linear",gl="display-p3",la="display-p3-linear",To="linear",Gr="srgb",Wr="rec709",qr="p3",xl=515,Rs=35044,gs=2e3,Xr=2001,Cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let o=0,c=s.length;o<c;o++)s[o].call(this,t);t.target=null}}},ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jr=1234567,ha=Math.PI/180,fa=180/Math.PI;qo={DEG2RAD:ha,RAD2DEG:fa,generateUUID:Jn,clamp:ve,euclideanModulo:Wo,mapLinear:vl,inverseLerp:bl,lerp:Ki,damp:_l,pingpong:yl,smoothstep:wl,smootherstep:Ml,randInt:Sl,randFloat:Al,randFloatSpread:El,seededRandom:Tl,degToRad:Rl,radToDeg:Cl,isPowerOfTwo:Pl,ceilPowerOfTwo:Ll,floorPowerOfTwo:Dl,setQuaternionFromProperEuler:Il,normalize:Dt,denormalize:je},Pe=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,c=this.y-t.y;return this.x=o*n-c*s+t.x,this.y=o*s+c*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gt=class i{constructor(t,e,n,s,o,c,r,a,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,c,r,a,l)}set(t,e,n,s,o,c,r,a,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=r,f[3]=e,f[4]=o,f[5]=a,f[6]=n,f[7]=c,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,o=this.elements,c=n[0],r=n[3],a=n[6],l=n[1],f=n[4],d=n[7],h=n[2],p=n[5],m=n[8],v=s[0],u=s[3],g=s[6],x=s[1],T=s[4],w=s[7],S=s[2],b=s[5],y=s[8];return o[0]=c*v+r*x+a*S,o[3]=c*u+r*T+a*b,o[6]=c*g+r*w+a*y,o[1]=l*v+f*x+d*S,o[4]=l*u+f*T+d*b,o[7]=l*g+f*w+d*y,o[2]=h*v+p*x+m*S,o[5]=h*u+p*T+m*b,o[8]=h*g+p*w+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],c=t[4],r=t[5],a=t[6],l=t[7],f=t[8];return e*c*f-e*r*l-n*o*f+n*r*a+s*o*l-s*c*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],c=t[4],r=t[5],a=t[6],l=t[7],f=t[8],d=f*c-r*l,h=r*a-f*o,p=l*o-c*a,m=e*d+n*h+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=d*v,t[1]=(s*l-f*n)*v,t[2]=(r*n-s*c)*v,t[3]=h*v,t[4]=(f*e-s*a)*v,t[5]=(s*o-r*e)*v,t[6]=p*v,t[7]=(n*a-l*e)*v,t[8]=(c*e-n*o)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,c,r){let a=Math.cos(o),l=Math.sin(o);return this.set(n*a,n*l,-n*(a*c+l*r)+c+t,-s*l,s*a,-s*(-l*c+a*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(vo.makeScale(t,e)),this}rotate(t){return this.premultiply(vo.makeRotation(-t)),this}translate(t,e){return this.premultiply(vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vo=new gt;Yr={};Kr=new gt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Jr=new gt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),xs={[Go]:{transfer:To,primaries:Wr,toReference:i=>i,fromReference:i=>i},[fn]:{transfer:Gr,primaries:Wr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[la]:{transfer:To,primaries:qr,toReference:i=>i.applyMatrix3(Jr),fromReference:i=>i.applyMatrix3(Kr)},[gl]:{transfer:Gr,primaries:qr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Jr),fromReference:i=>i.applyMatrix3(Kr).convertLinearToSRGB()}},Nl=new Set([Go,la]),We={enabled:!0,_workingColorSpace:Go,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Nl.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=xs[t].toReference,s=xs[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return xs[i].primaries},getTransfer:function(i){return i===Ho?To:xs[i].transfer}};Ro=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{gi===void 0&&(gi=$r("canvas")),gi.width=t.width,gi.height=t.height;let n=gi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=gi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let c=0;c<o.length;c++)o[c]=Ai(o[c]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fl=0,Ps=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fl++}),this.uuid=Jn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let c=0,r=s.length;c<r;c++)s[c].isDataTexture?o.push(_o(s[c].image)):o.push(_o(s[c]))}else o=_o(s);n.url=o}return e||(t.images[this.uuid]=n),n}};kl=0,En=class i extends Cs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Si,s=Si,o=Pn,c=Ds,r=Ri,a=Vo,l=i.DEFAULT_ANISOTROPY,f=Ho){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kl++}),this.uuid=Jn(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=c,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=a,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ra)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ji:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ji:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=ra;En.DEFAULT_ANISOTROPY=1;Tn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,o=this.w,c=t.elements;return this.x=c[0]*e+c[4]*n+c[8]*s+c[12]*o,this.y=c[1]*e+c[5]*n+c[9]*s+c[13]*o,this.z=c[2]*e+c[6]*n+c[10]*s+c[14]*o,this.w=c[3]*e+c[7]*n+c[11]*s+c[15]*o,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o,a=t.elements,l=a[0],f=a[4],d=a[8],h=a[1],p=a[5],m=a[9],v=a[2],u=a[6],g=a[10];if(Math.abs(f-h)<.01&&Math.abs(d-v)<.01&&Math.abs(m-u)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+v)<.1&&Math.abs(m+u)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,w=(p+1)/2,S=(g+1)/2,b=(f+h)/4,y=(d+v)/4,_=(m+u)/4;return T>w&&T>S?T<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(T),s=b/n,o=y/n):w>S?w<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(w),n=b/s,o=_/s):S<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(S),n=y/o,s=_/o),this.set(n,s,o,e),this}let x=Math.sqrt((u-m)*(u-m)+(d-v)*(d-v)+(h-f)*(h-f));return Math.abs(x)<.001&&(x=1),this.x=(u-m)/x,this.y=(d-v)/x,this.z=(h-f)/x,this.w=Math.acos((l+p+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Be=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,c,r){let a=n[s+0],l=n[s+1],f=n[s+2],d=n[s+3],h=o[c+0],p=o[c+1],m=o[c+2],v=o[c+3];if(r===0){t[e+0]=a,t[e+1]=l,t[e+2]=f,t[e+3]=d;return}if(r===1){t[e+0]=h,t[e+1]=p,t[e+2]=m,t[e+3]=v;return}if(d!==v||a!==h||l!==p||f!==m){let u=1-r,g=a*h+l*p+f*m+d*v,x=g>=0?1:-1,T=1-g*g;if(T>Number.EPSILON){let S=Math.sqrt(T),b=Math.atan2(S,g*x);u=Math.sin(u*b)/S,r=Math.sin(r*b)/S}let w=r*x;if(a=a*u+h*w,l=l*u+p*w,f=f*u+m*w,d=d*u+v*w,u===1-r){let S=1/Math.sqrt(a*a+l*l+f*f+d*d);a*=S,l*=S,f*=S,d*=S}}t[e]=a,t[e+1]=l,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,c){let r=n[s],a=n[s+1],l=n[s+2],f=n[s+3],d=o[c],h=o[c+1],p=o[c+2],m=o[c+3];return t[e]=r*m+f*d+a*p-l*h,t[e+1]=a*m+f*h+l*d-r*p,t[e+2]=l*m+f*p+r*h-a*d,t[e+3]=f*m-r*d-a*h-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,o=t._z,c=t._order,r=Math.cos,a=Math.sin,l=r(n/2),f=r(s/2),d=r(o/2),h=a(n/2),p=a(s/2),m=a(o/2);switch(c){case"XYZ":this._x=h*f*d+l*p*m,this._y=l*p*d-h*f*m,this._z=l*f*m+h*p*d,this._w=l*f*d-h*p*m;break;case"YXZ":this._x=h*f*d+l*p*m,this._y=l*p*d-h*f*m,this._z=l*f*m-h*p*d,this._w=l*f*d+h*p*m;break;case"ZXY":this._x=h*f*d-l*p*m,this._y=l*p*d+h*f*m,this._z=l*f*m+h*p*d,this._w=l*f*d-h*p*m;break;case"ZYX":this._x=h*f*d-l*p*m,this._y=l*p*d+h*f*m,this._z=l*f*m-h*p*d,this._w=l*f*d+h*p*m;break;case"YZX":this._x=h*f*d+l*p*m,this._y=l*p*d+h*f*m,this._z=l*f*m-h*p*d,this._w=l*f*d-h*p*m;break;case"XZY":this._x=h*f*d-l*p*m,this._y=l*p*d-h*f*m,this._z=l*f*m+h*p*d,this._w=l*f*d+h*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],o=e[8],c=e[1],r=e[5],a=e[9],l=e[2],f=e[6],d=e[10],h=n+r+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-a)*p,this._y=(o-l)*p,this._z=(c-s)*p}else if(n>r&&n>d){let p=2*Math.sqrt(1+n-r-d);this._w=(f-a)/p,this._x=.25*p,this._y=(s+c)/p,this._z=(o+l)/p}else if(r>d){let p=2*Math.sqrt(1+r-n-d);this._w=(o-l)/p,this._x=(s+c)/p,this._y=.25*p,this._z=(a+f)/p}else{let p=2*Math.sqrt(1+d-n-r);this._w=(c-s)/p,this._x=(o+l)/p,this._y=(a+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,o=t._z,c=t._w,r=e._x,a=e._y,l=e._z,f=e._w;return this._x=n*f+c*r+s*l-o*a,this._y=s*f+c*a+o*r-n*l,this._z=o*f+c*l+n*a-s*r,this._w=c*f-n*r-s*a-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,o=this._z,c=this._w,r=c*t._w+n*t._x+s*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=c,this._x=n,this._y=s,this._z=o,this;let a=1-r*r;if(a<=Number.EPSILON){let p=1-e;return this._w=p*c+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*o+e*this._z,this.normalize(),this}let l=Math.sqrt(a),f=Math.atan2(l,r),d=Math.sin((1-e)*f)/l,h=Math.sin(e*f)/l;return this._w=c*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=o*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zr.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,o=t.elements,c=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*c,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*c,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*c,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,o=t.x,c=t.y,r=t.z,a=t.w,l=2*(c*s-r*n),f=2*(r*e-o*s),d=2*(o*n-c*e);return this.x=e+a*l+c*d-r*f,this.y=n+a*f+r*l-o*d,this.z=s+a*d+o*f-c*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,o=t.z,c=e.x,r=e.y,a=e.z;return this.x=s*a-o*r,this.y=o*c-n*a,this.z=n*r-s*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yo.copy(this).projectOnVector(t),this.sub(yo)}reflect(t){return this.sub(yo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yo=new B,Zr=new Be,$e=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let c=0,r=o.count;c<r;c++)t.isMesh===!0?t.getVertexPosition(c,qe):qe.fromBufferAttribute(o,c),qe.applyMatrix4(t.matrixWorld),this.expandByPoint(qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vs.copy(n.boundingBox)),vs.applyMatrix4(t.matrixWorld),this.union(vs)}let s=t.children;for(let o=0,c=s.length;o<c;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,qe),qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ji),bs.subVectors(this.max,ji),xi.subVectors(t.a,ji),vi.subVectors(t.b,ji),bi.subVectors(t.c,ji),wn.subVectors(vi,xi),Mn.subVectors(bi,vi),$n.subVectors(xi,bi);let e=[0,-wn.z,wn.y,0,-Mn.z,Mn.y,0,-$n.z,$n.y,wn.z,0,-wn.x,Mn.z,0,-Mn.x,$n.z,0,-$n.x,-wn.y,wn.x,0,-Mn.y,Mn.x,0,-$n.y,$n.x,0];return!wo(e,xi,vi,bi,bs)||(e=[1,0,0,0,1,0,0,0,1],!wo(e,xi,vi,bi,bs))?!1:(_s.crossVectors(wn,Mn),e=[_s.x,_s.y,_s.z],wo(e,xi,vi,bi,bs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ln=[new B,new B,new B,new B,new B,new B,new B,new B],qe=new B,vs=new $e,xi=new B,vi=new B,bi=new B,wn=new B,Mn=new B,$n=new B,ji=new B,bs=new B,_s=new B,Yn=new B;Ul=new $e,$i=new B,Mo=new B,Qn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ul.setFromPoints(t).getCenter(n);let s=0;for(let o=0,c=t.length;o<c;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$i.subVectors(t,this.center);let e=$i.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($i,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($i.copy(t.center).add(Mo)),this.expandByPoint($i.copy(t.center).sub(Mo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},re=class i{constructor(t,e,n,s,o,c,r,a,l,f,d,h,p,m,v,u){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,c,r,a,l,f,d,h,p,m,v,u)}set(t,e,n,s,o,c,r,a,l,f,d,h,p,m,v,u){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=o,g[5]=c,g[9]=r,g[13]=a,g[2]=l,g[6]=f,g[10]=d,g[14]=h,g[3]=p,g[7]=m,g[11]=v,g[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/_i.setFromMatrixColumn(t,0).length(),o=1/_i.setFromMatrixColumn(t,1).length(),c=1/_i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*c,e[9]=n[9]*c,e[10]=n[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,o=t.z,c=Math.cos(n),r=Math.sin(n),a=Math.cos(s),l=Math.sin(s),f=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){let h=c*f,p=c*d,m=r*f,v=r*d;e[0]=a*f,e[4]=-a*d,e[8]=l,e[1]=p+m*l,e[5]=h-v*l,e[9]=-r*a,e[2]=v-h*l,e[6]=m+p*l,e[10]=c*a}else if(t.order==="YXZ"){let h=a*f,p=a*d,m=l*f,v=l*d;e[0]=h+v*r,e[4]=m*r-p,e[8]=c*l,e[1]=c*d,e[5]=c*f,e[9]=-r,e[2]=p*r-m,e[6]=v+h*r,e[10]=c*a}else if(t.order==="ZXY"){let h=a*f,p=a*d,m=l*f,v=l*d;e[0]=h-v*r,e[4]=-c*d,e[8]=m+p*r,e[1]=p+m*r,e[5]=c*f,e[9]=v-h*r,e[2]=-c*l,e[6]=r,e[10]=c*a}else if(t.order==="ZYX"){let h=c*f,p=c*d,m=r*f,v=r*d;e[0]=a*f,e[4]=m*l-p,e[8]=h*l+v,e[1]=a*d,e[5]=v*l+h,e[9]=p*l-m,e[2]=-l,e[6]=r*a,e[10]=c*a}else if(t.order==="YZX"){let h=c*a,p=c*l,m=r*a,v=r*l;e[0]=a*f,e[4]=v-h*d,e[8]=m*d+p,e[1]=d,e[5]=c*f,e[9]=-r*f,e[2]=-l*f,e[6]=p*d+m,e[10]=h-v*d}else if(t.order==="XZY"){let h=c*a,p=c*l,m=r*a,v=r*l;e[0]=a*f,e[4]=-d,e[8]=l*f,e[1]=h*d+v,e[5]=c*f,e[9]=p*d-m,e[2]=m*d-p,e[6]=r*f,e[10]=v*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zl,t,Ol)}lookAt(t,e,n){let s=this.elements;return Ne.subVectors(t,e),Ne.lengthSq()===0&&(Ne.z=1),Ne.normalize(),Sn.crossVectors(n,Ne),Sn.lengthSq()===0&&(Math.abs(n.z)===1?Ne.x+=1e-4:Ne.z+=1e-4,Ne.normalize(),Sn.crossVectors(n,Ne)),Sn.normalize(),ys.crossVectors(Ne,Sn),s[0]=Sn.x,s[4]=ys.x,s[8]=Ne.x,s[1]=Sn.y,s[5]=ys.y,s[9]=Ne.y,s[2]=Sn.z,s[6]=ys.z,s[10]=Ne.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,o=this.elements,c=n[0],r=n[4],a=n[8],l=n[12],f=n[1],d=n[5],h=n[9],p=n[13],m=n[2],v=n[6],u=n[10],g=n[14],x=n[3],T=n[7],w=n[11],S=n[15],b=s[0],y=s[4],_=s[8],A=s[12],R=s[1],D=s[5],E=s[9],I=s[13],P=s[2],M=s[6],L=s[10],C=s[14],N=s[3],F=s[7],k=s[11],z=s[15];return o[0]=c*b+r*R+a*P+l*N,o[4]=c*y+r*D+a*M+l*F,o[8]=c*_+r*E+a*L+l*k,o[12]=c*A+r*I+a*C+l*z,o[1]=f*b+d*R+h*P+p*N,o[5]=f*y+d*D+h*M+p*F,o[9]=f*_+d*E+h*L+p*k,o[13]=f*A+d*I+h*C+p*z,o[2]=m*b+v*R+u*P+g*N,o[6]=m*y+v*D+u*M+g*F,o[10]=m*_+v*E+u*L+g*k,o[14]=m*A+v*I+u*C+g*z,o[3]=x*b+T*R+w*P+S*N,o[7]=x*y+T*D+w*M+S*F,o[11]=x*_+T*E+w*L+S*k,o[15]=x*A+T*I+w*C+S*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],c=t[1],r=t[5],a=t[9],l=t[13],f=t[2],d=t[6],h=t[10],p=t[14],m=t[3],v=t[7],u=t[11],g=t[15];return m*(+o*a*d-s*l*d-o*r*h+n*l*h+s*r*p-n*a*p)+v*(+e*a*p-e*l*h+o*c*h-s*c*p+s*l*f-o*a*f)+u*(+e*l*d-e*r*p-o*c*d+n*c*p+o*r*f-n*l*f)+g*(-s*r*f-e*a*d+e*r*h+s*c*d-n*c*h+n*a*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],c=t[4],r=t[5],a=t[6],l=t[7],f=t[8],d=t[9],h=t[10],p=t[11],m=t[12],v=t[13],u=t[14],g=t[15],x=d*u*l-v*h*l+v*a*p-r*u*p-d*a*g+r*h*g,T=m*h*l-f*u*l-m*a*p+c*u*p+f*a*g-c*h*g,w=f*v*l-m*d*l+m*r*p-c*v*p-f*r*g+c*d*g,S=m*d*a-f*v*a-m*r*h+c*v*h+f*r*u-c*d*u,b=e*x+n*T+s*w+o*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/b;return t[0]=x*y,t[1]=(v*h*o-d*u*o-v*s*p+n*u*p+d*s*g-n*h*g)*y,t[2]=(r*u*o-v*a*o+v*s*l-n*u*l-r*s*g+n*a*g)*y,t[3]=(d*a*o-r*h*o-d*s*l+n*h*l+r*s*p-n*a*p)*y,t[4]=T*y,t[5]=(f*u*o-m*h*o+m*s*p-e*u*p-f*s*g+e*h*g)*y,t[6]=(m*a*o-c*u*o-m*s*l+e*u*l+c*s*g-e*a*g)*y,t[7]=(c*h*o-f*a*o+f*s*l-e*h*l-c*s*p+e*a*p)*y,t[8]=w*y,t[9]=(m*d*o-f*v*o-m*n*p+e*v*p+f*n*g-e*d*g)*y,t[10]=(c*v*o-m*r*o+m*n*l-e*v*l-c*n*g+e*r*g)*y,t[11]=(f*r*o-c*d*o-f*n*l+e*d*l+c*n*p-e*r*p)*y,t[12]=S*y,t[13]=(f*v*s-m*d*s+m*n*h-e*v*h-f*n*u+e*d*u)*y,t[14]=(m*r*s-c*v*s-m*n*a+e*v*a+c*n*u-e*r*u)*y,t[15]=(c*d*s-f*r*s+f*n*a-e*d*a-c*n*h+e*r*h)*y,this}scale(t){let e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),o=1-n,c=t.x,r=t.y,a=t.z,l=o*c,f=o*r;return this.set(l*c+n,l*r-s*a,l*a+s*r,0,l*r+s*a,f*r+n,f*a-s*c,0,l*a-s*r,f*a+s*c,o*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,c){return this.set(1,n,o,0,t,1,c,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,o=e._x,c=e._y,r=e._z,a=e._w,l=o+o,f=c+c,d=r+r,h=o*l,p=o*f,m=o*d,v=c*f,u=c*d,g=r*d,x=a*l,T=a*f,w=a*d,S=n.x,b=n.y,y=n.z;return s[0]=(1-(v+g))*S,s[1]=(p+w)*S,s[2]=(m-T)*S,s[3]=0,s[4]=(p-w)*b,s[5]=(1-(h+g))*b,s[6]=(u+x)*b,s[7]=0,s[8]=(m+T)*y,s[9]=(u-x)*y,s[10]=(1-(h+v))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,o=_i.set(s[0],s[1],s[2]).length(),c=_i.set(s[4],s[5],s[6]).length(),r=_i.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Xe.copy(this);let l=1/o,f=1/c,d=1/r;return Xe.elements[0]*=l,Xe.elements[1]*=l,Xe.elements[2]*=l,Xe.elements[4]*=f,Xe.elements[5]*=f,Xe.elements[6]*=f,Xe.elements[8]*=d,Xe.elements[9]*=d,Xe.elements[10]*=d,e.setFromRotationMatrix(Xe),n.x=o,n.y=c,n.z=r,this}makePerspective(t,e,n,s,o,c,r=gs){let a=this.elements,l=2*o/(e-t),f=2*o/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s),p,m;if(r===gs)p=-(c+o)/(c-o),m=-2*c*o/(c-o);else if(r===Xr)p=-c/(c-o),m=-c*o/(c-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return a[0]=l,a[4]=0,a[8]=d,a[12]=0,a[1]=0,a[5]=f,a[9]=h,a[13]=0,a[2]=0,a[6]=0,a[10]=p,a[14]=m,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,s,o,c,r=gs){let a=this.elements,l=1/(e-t),f=1/(n-s),d=1/(c-o),h=(e+t)*l,p=(n+s)*f,m,v;if(r===gs)m=(c+o)*d,v=-2*d;else if(r===Xr)m=o*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return a[0]=2*l,a[4]=0,a[8]=0,a[12]=-h,a[1]=0,a[5]=2*f,a[9]=0,a[13]=-p,a[2]=0,a[6]=0,a[10]=v,a[14]=-m,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_i=new B,Xe=new re,zl=new B(0,0,0),Ol=new B(1,1,1),Sn=new B,ys=new B,Ne=new B,Qr=new re,ta=new Be,Zi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,o=s[0],c=s[4],r=s[8],a=s[1],l=s[5],f=s[9],d=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-c,o)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-c,l)):(this._y=0,this._z=Math.atan2(a,o));break;case"ZYX":this._y=Math.asin(-ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(a,o)):(this._x=0,this._z=Math.atan2(-c,l));break;case"YZX":this._z=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qr,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ta.setFromEuler(this),this.setFromQuaternion(ta,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";Co=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bl=0,ea=new B,yi=new Be,hn=new re,ws=new B,Yi=new B,Vl=new B,Hl=new Be,na=new B(1,0,0),ia=new B(0,1,0),sa=new B(0,0,1),oa={type:"added"},Gl={type:"removed"},wi={type:"childadded",child:null},So={type:"childremoved",child:null},Ei=class i extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bl++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Zi,n=new Be,s=new B(1,1,1);function o(){n.setFromEuler(e,!1)}function c(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new gt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yi.setFromAxisAngle(t,e),this.quaternion.multiply(yi),this}rotateOnWorldAxis(t,e){return yi.setFromAxisAngle(t,e),this.quaternion.premultiply(yi),this}rotateX(t){return this.rotateOnAxis(na,t)}rotateY(t){return this.rotateOnAxis(ia,t)}rotateZ(t){return this.rotateOnAxis(sa,t)}translateOnAxis(t,e){return ea.copy(t).applyQuaternion(this.quaternion),this.position.add(ea.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(na,t)}translateY(t){return this.translateOnAxis(ia,t)}translateZ(t){return this.translateOnAxis(sa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ws.copy(t):ws.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(Yi,ws,this.up):hn.lookAt(ws,Yi,this.up),this.quaternion.setFromRotationMatrix(hn),s&&(hn.extractRotation(s.matrixWorld),yi.setFromRotationMatrix(hn),this.quaternion.premultiply(yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oa),wi.child=t,this.dispatchEvent(wi),wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gl),So.child=t,this.dispatchEvent(So),So.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oa),wi.child=t,this.dispatchEvent(wi),wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let c=this.children[n].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,t,Vl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,Hl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let o=e[n];(o.matrixWorldAutoUpdate===!0||t===!0)&&o.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let o=0,c=s.length;o<c;o++){let r=s[o];r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(r,a){return r[a.uuid]===void 0&&(r[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let a=r.shapes;if(Array.isArray(a))for(let l=0,f=a.length;l<f;l++){let d=a[l];o(t.shapes,d)}else o(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let a=0,l=this.material.length;a<l;a++)r.push(o(t.materials,this.material[a]));s.material=r}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){let a=this.animations[r];s.animations.push(o(t.animations,a))}}if(e){let r=c(t.geometries),a=c(t.materials),l=c(t.textures),f=c(t.images),d=c(t.shapes),h=c(t.skeletons),p=c(t.animations),m=c(t.nodes);r.length>0&&(n.geometries=r),a.length>0&&(n.materials=a),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function c(r){let a=[];for(let l in r){let f=r[l];delete f.metadata,a.push(f)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ei.DEFAULT_UP=new B(0,1,0);Ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ua={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},Ms={h:0,s:0,l:0};Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,We.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=We.workingColorSpace){return this.r=t,this.g=e,this.b=n,We.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=We.workingColorSpace){if(t=Wo(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+e):n+e-n*e,c=2*n-o;this.r=Ao(c,o,t+1/3),this.g=Ao(c,o,t),this.b=Ao(c,o,t-1/3)}return We.toWorkingColorSpace(this,s),this}setStyle(t,e=fn){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,c=s[1],r=s[2];switch(c){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],c=o.length;if(c===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=ua[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=bo(t.r),this.g=bo(t.g),this.b=bo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return We.fromWorkingColorSpace(xe.copy(this),t),Math.round(ve(xe.r*255,0,255))*65536+Math.round(ve(xe.g*255,0,255))*256+Math.round(ve(xe.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=We.workingColorSpace){We.fromWorkingColorSpace(xe.copy(this),e);let n=xe.r,s=xe.g,o=xe.b,c=Math.max(n,s,o),r=Math.min(n,s,o),a,l,f=(r+c)/2;if(r===c)a=0,l=0;else{let d=c-r;switch(l=f<=.5?d/(c+r):d/(2-c-r),c){case n:a=(s-o)/d+(s<o?6:0);break;case s:a=(o-n)/d+2;break;case o:a=(n-s)/d+4;break}a/=6}return t.h=a,t.s=l,t.l=f,t}getRGB(t,e=We.workingColorSpace){return We.fromWorkingColorSpace(xe.copy(this),e),t.r=xe.r,t.g=xe.g,t.b=xe.b,t}getStyle(t=fn){We.fromWorkingColorSpace(xe.copy(this),t);let e=xe.r,n=xe.g,s=xe.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(An),this.setHSL(An.h+t,An.s+e,An.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(An),t.getHSL(Ms);let n=Ki(An.h,Ms.h,e),s=Ki(An.s,Ms.s,e),o=Ki(An.l,Ms.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xe=new Wt;Wt.NAMES=ua;dn=Wl();Xo={toHalfFloat:ql,fromHalfFloat:Xl},Qt=new B,Ss=new Pe,we=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rs,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ca,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return da("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ss.fromBufferAttribute(this,e),Ss.applyMatrix3(t),this.setXY(e,Ss.x,Ss.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qt.fromBufferAttribute(this,e),Qt.applyMatrix3(t),this.setXYZ(e,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qt.fromBufferAttribute(this,e),Qt.applyMatrix4(t),this.setXYZ(e,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qt.fromBufferAttribute(this,e),Qt.applyNormalMatrix(t),this.setXYZ(e,Qt.x,Qt.y,Qt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qt.fromBufferAttribute(this,e),Qt.transformDirection(t),this.setXYZ(e,Qt.x,Qt.y,Qt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=je(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Dt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=je(e,this.array)),e}setX(t,e){return this.normalized&&(e=Dt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=je(e,this.array)),e}setY(t,e){return this.normalized&&(e=Dt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=je(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Dt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=je(e,this.array)),e}setW(t,e){return this.normalized&&(e=Dt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Dt(e,this.array),n=Dt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Dt(e,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Dt(e,this.array),n=Dt(n,this.array),s=Dt(s,this.array),o=Dt(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rs&&(t.usage=this.usage),t}};$l=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yl=`#ifdef USE_ALPHAHASH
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
#endif`,Kl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ql=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,th=`#ifdef USE_AOMAP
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
#endif`,eh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nh=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,ih=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,sh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,oh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ah=`#ifdef USE_IRIDESCENCE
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
#endif`,ch=`#ifdef USE_BUMPMAP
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
#endif`,lh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ph=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,gh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,xh=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,vh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bh=`vec3 transformedNormal = objectNormal;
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
#endif`,_h=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ah=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Eh=`#ifdef USE_ENVMAP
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
#endif`,Th=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rh=`#ifdef USE_ENVMAP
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
#endif`,Ch=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ph=`#ifdef USE_ENVMAP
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
#endif`,Lh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ih=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fh=`#ifdef USE_GRADIENTMAP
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
}`,kh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Oh=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Bh=`#ifdef USE_ENVMAP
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
#endif`,Vh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qh=`PhysicalMaterial material;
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
#endif`,Xh=`struct PhysicalMaterial {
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
}`,jh=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,$h=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ef=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sf=`#if defined( USE_POINTS_UV )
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
#endif`,of=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,af=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,hf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,ff=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,df=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xf=`#ifdef USE_NORMALMAP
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
#endif`,vf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_f=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Sf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Af=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ef=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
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
		return shadow;
	}
#endif`,Lf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Df=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,If=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Nf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ff=`#ifdef USE_SKINNING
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
#endif`,kf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uf=`#ifdef USE_SKINNING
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
#endif`,zf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Of=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vf=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hf=`#ifdef USE_TRANSMISSION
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
#endif`,Gf=`#ifdef USE_TRANSMISSION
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
#endif`,Wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$f=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yf=`uniform sampler2D t2D;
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
}`,Kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,td=`#include <common>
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
}`,ed=`#if DEPTH_PACKING == 3200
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
	#endif
}`,nd=`#define DISTANCE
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
}`,id=`#define DISTANCE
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
}`,sd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,od=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rd=`uniform float scale;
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
}`,ad=`uniform vec3 diffuse;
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
}`,cd=`#include <common>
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
}`,ld=`uniform vec3 diffuse;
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
}`,hd=`#define LAMBERT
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
}`,fd=`#define LAMBERT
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
}`,dd=`#define MATCAP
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
}`,ud=`#define MATCAP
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
}`,pd=`#define NORMAL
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
}`,md=`#define NORMAL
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
}`,gd=`#define PHONG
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
}`,xd=`#define PHONG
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
}`,vd=`#define STANDARD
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
}`,bd=`#define STANDARD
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
}`,_d=`#define TOON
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
}`,yd=`#define TOON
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
}`,wd=`uniform float size;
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
}`,Md=`uniform vec3 diffuse;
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
}`,Sd=`#include <common>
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
}`,Ad=`uniform vec3 color;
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
}`,Ed=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Td=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:$l,alphahash_pars_fragment:Yl,alphamap_fragment:Kl,alphamap_pars_fragment:Jl,alphatest_fragment:Zl,alphatest_pars_fragment:Ql,aomap_fragment:th,aomap_pars_fragment:eh,batching_pars_vertex:nh,batching_vertex:ih,begin_vertex:sh,beginnormal_vertex:oh,bsdfs:rh,iridescence_fragment:ah,bumpmap_pars_fragment:ch,clipping_planes_fragment:lh,clipping_planes_pars_fragment:hh,clipping_planes_pars_vertex:fh,clipping_planes_vertex:dh,color_fragment:uh,color_pars_fragment:ph,color_pars_vertex:mh,color_vertex:gh,common:xh,cube_uv_reflection_fragment:vh,defaultnormal_vertex:bh,displacementmap_pars_vertex:_h,displacementmap_vertex:yh,emissivemap_fragment:wh,emissivemap_pars_fragment:Mh,colorspace_fragment:Sh,colorspace_pars_fragment:Ah,envmap_fragment:Eh,envmap_common_pars_fragment:Th,envmap_pars_fragment:Rh,envmap_pars_vertex:Ch,envmap_physical_pars_fragment:Bh,envmap_vertex:Ph,fog_vertex:Lh,fog_pars_vertex:Dh,fog_fragment:Ih,fog_pars_fragment:Nh,gradientmap_pars_fragment:Fh,lightmap_pars_fragment:kh,lights_lambert_fragment:Uh,lights_lambert_pars_fragment:zh,lights_pars_begin:Oh,lights_toon_fragment:Vh,lights_toon_pars_fragment:Hh,lights_phong_fragment:Gh,lights_phong_pars_fragment:Wh,lights_physical_fragment:qh,lights_physical_pars_fragment:Xh,lights_fragment_begin:jh,lights_fragment_maps:$h,lights_fragment_end:Yh,logdepthbuf_fragment:Kh,logdepthbuf_pars_fragment:Jh,logdepthbuf_pars_vertex:Zh,logdepthbuf_vertex:Qh,map_fragment:tf,map_pars_fragment:ef,map_particle_fragment:nf,map_particle_pars_fragment:sf,metalnessmap_fragment:of,metalnessmap_pars_fragment:rf,morphinstance_vertex:af,morphcolor_vertex:cf,morphnormal_vertex:lf,morphtarget_pars_vertex:hf,morphtarget_vertex:ff,normal_fragment_begin:df,normal_fragment_maps:uf,normal_pars_fragment:pf,normal_pars_vertex:mf,normal_vertex:gf,normalmap_pars_fragment:xf,clearcoat_normal_fragment_begin:vf,clearcoat_normal_fragment_maps:bf,clearcoat_pars_fragment:_f,iridescence_pars_fragment:yf,opaque_fragment:wf,packing:Mf,premultiplied_alpha_fragment:Sf,project_vertex:Af,dithering_fragment:Ef,dithering_pars_fragment:Tf,roughnessmap_fragment:Rf,roughnessmap_pars_fragment:Cf,shadowmap_pars_fragment:Pf,shadowmap_pars_vertex:Lf,shadowmap_vertex:Df,shadowmask_pars_fragment:If,skinbase_vertex:Nf,skinning_pars_vertex:Ff,skinning_vertex:kf,skinnormal_vertex:Uf,specularmap_fragment:zf,specularmap_pars_fragment:Of,tonemapping_fragment:Bf,tonemapping_pars_fragment:Vf,transmission_fragment:Hf,transmission_pars_fragment:Gf,uv_pars_fragment:Wf,uv_pars_vertex:qf,uv_vertex:Xf,worldpos_vertex:jf,background_vert:$f,background_frag:Yf,backgroundCube_vert:Kf,backgroundCube_frag:Jf,cube_vert:Zf,cube_frag:Qf,depth_vert:td,depth_frag:ed,distanceRGBA_vert:nd,distanceRGBA_frag:id,equirect_vert:sd,equirect_frag:od,linedashed_vert:rd,linedashed_frag:ad,meshbasic_vert:cd,meshbasic_frag:ld,meshlambert_vert:hd,meshlambert_frag:fd,meshmatcap_vert:dd,meshmatcap_frag:ud,meshnormal_vert:pd,meshnormal_frag:md,meshphong_vert:gd,meshphong_frag:xd,meshphysical_vert:vd,meshphysical_frag:bd,meshtoon_vert:_d,meshtoon_frag:yd,points_vert:wd,points_frag:Md,shadow_vert:Sd,shadow_frag:Ad,sprite_vert:Ed,sprite_frag:Td},ct={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Po={basic:{uniforms:Ce([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Ce([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Wt(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Ce([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Ce([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Ce([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Wt(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Ce([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Ce([ct.points,ct.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Ce([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Ce([ct.common,ct.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Ce([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Ce([ct.sprite,ct.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:Ce([ct.common,ct.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:Ce([ct.lights,ct.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Po.physical={uniforms:Ce([Po.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};Kn=(1+Math.sqrt(5))/2,Mi=1/Kn,w0=[new B(-Kn,Mi,0),new B(Kn,Mi,0),new B(-Mi,0,Kn),new B(Mi,0,Kn),new B(0,Kn,-Mi),new B(0,Kn,Mi),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Ls=class extends En{constructor(t,e,n,s,o,c,r,a,l,f){if(f=f!==void 0?f:go,f!==go&&f!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===go&&(n=aa),n===void 0&&f===Or&&(n=ml),super(null,s,o,c,r,a,f,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:Zn,this.minFilter=a!==void 0?a:Zn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Rd=new Ls(1,1);Rd.compareFunction=xl;M0=new Float32Array(16),S0=new Float32Array(9),A0=new Float32Array(4),ti=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rs,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return da("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ye=new B,Rn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=je(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Dt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Dt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Dt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Dt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Dt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=je(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=je(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=je(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=je(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Dt(e,this.array),n=Dt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Dt(e,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Dt(e,this.array),n=Dt(n,this.array),s=Dt(s,this.array),o=Dt(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Cn=class extends En{constructor(t=null,e=1,n=1,s,o,c,r,a,l=Zn,f=Zn,d,h){super(null,c,r,a,l,f,s,o,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};Ti=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],o=e[n-1];n:{t:{let c;e:{i:if(!(t<s)){for(let r=n+2;;){if(s===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(o=s,s=e[++n],t<s)break t}c=e.length;break e}if(!(t>=o)){let r=e[1];t<r&&(n=2,o=r);for(let a=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=o,o=e[--n-1],t>=o)break t}c=n,n=0;break e}break n}for(;n<c;){let r=n+c>>>1;t<e[r]?c=r:n=r+1}if(s=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s;for(let c=0;c!==s;++c)e[c]=n[o+c];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lo=class extends Ti{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Br,endingEnd:Br}}intervalChanged_(t,e,n){let s=this.parameterPositions,o=t-2,c=t+1,r=s[o],a=s[c];if(r===void 0)switch(this.getSettings_().endingStart){case Vr:o=t,r=2*e-n;break;case Hr:o=s.length-2,r=e+s[o]-s[o+1];break;default:o=t,r=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Vr:c=t,a=2*n-e;break;case Hr:c=1,a=n+s[1]-s[0];break;default:c=t-1,a=e}let l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-r),this._weightNext=l/(a-n),this._offsetPrev=o*f,this._offsetNext=c*f}interpolate_(t,e,n,s){let o=this.resultBuffer,c=this.sampleValues,r=this.valueSize,a=t*r,l=a-r,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),v=m*m,u=v*m,g=-h*u+2*h*v-h*m,x=(1+h)*u+(-1.5-2*h)*v+(-.5+h)*m+1,T=(-1-p)*u+(1.5+p)*v+.5*m,w=p*u-p*v;for(let S=0;S!==r;++S)o[S]=g*c[f+S]+x*c[l+S]+T*c[a+S]+w*c[d+S];return o}},Do=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let o=this.resultBuffer,c=this.sampleValues,r=this.valueSize,a=t*r,l=a-r,f=(n-e)/(s-e),d=1-f;for(let h=0;h!==r;++h)o[h]=c[l+h]*d+c[a+h]*f;return o}},Io=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ye=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=As(e,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:As(t.times,Array),values:As(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Es:e=this.InterpolantFactoryMethodDiscrete;break;case Ts:e=this.InterpolantFactoryMethodLinear;break;case xo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Es;case this.InterpolantFactoryMethodLinear:return Ts;case this.InterpolantFactoryMethodSmooth:return xo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,o=0,c=s-1;for(;o!==s&&n[o]<t;)++o;for(;c!==-1&&n[c]>e;)--c;if(++c,o!==0||c!==s){o>=c&&(c=Math.max(c,1),o=c-1);let r=this.getValueSize();this.times=n.slice(o,c),this.values=this.values.slice(o*r,c*r)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let r=0;r!==o;r++){let a=n[r];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,a),t=!1;break}if(c!==null&&c>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,a,c),t=!1;break}c=a}if(s!==void 0&&Cd(s))for(let r=0,a=s.length;r!==a;++r){let l=s[r];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xo,o=t.length-1,c=1;for(let r=1;r<o;++r){let a=!1,l=t[r],f=t[r+1];if(l!==f&&(r!==1||l!==t[0]))if(s)a=!0;else{let d=r*n,h=d-n,p=d+n;for(let m=0;m!==n;++m){let v=e[d+m];if(v!==e[h+m]||v!==e[p+m]){a=!0;break}}}if(a){if(r!==c){t[c]=t[r];let d=r*n,h=c*n;for(let p=0;p!==n;++p)e[h+p]=e[d+p]}++c}}if(o>0){t[c]=t[o];for(let r=o*n,a=c*n,l=0;l!==n;++l)e[a+l]=e[r+l];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ye.prototype.TimeBufferType=Float32Array;Ye.prototype.ValueBufferType=Float32Array;Ye.prototype.DefaultInterpolation=Ts;ei=class extends Ye{};ei.prototype.ValueTypeName="bool";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=Es;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;No=class extends Ye{};No.prototype.ValueTypeName="color";Fo=class extends Ye{};Fo.prototype.ValueTypeName="number";ko=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let o=this.resultBuffer,c=this.sampleValues,r=this.valueSize,a=(n-e)/(s-e),l=t*r;for(let f=l+r;l!==f;l+=4)Be.slerpFlat(o,0,c,l-r,c,l,a);return o}},Qi=class extends Ye{InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}};Qi.prototype.ValueTypeName="quaternion";Qi.prototype.DefaultInterpolation=Ts;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;ni=class extends Ye{};ni.prototype.ValueTypeName="string";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Es;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;Uo=class extends Ye{};Uo.prototype.ValueTypeName="vector";zo=class{constructor(t,e,n){let s=this,o=!1,c=0,r=0,a,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){r++,o===!1&&s.onStart!==void 0&&s.onStart(f,c,r),o=!0},this.itemEnd=function(f){c++,s.onProgress!==void 0&&s.onProgress(f,c,r),c===r&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return a?a(f):f},this.setURLModifier=function(f){return a=f,this},this.addHandler=function(f,d){return l.push(f,d),this},this.removeHandler=function(f){let d=l.indexOf(f);return d!==-1&&l.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=l.length;d<h;d+=2){let p=l[d],m=l[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return m}return null}}},Pd=new zo,Oo=class{constructor(t){this.manager=t!==void 0?t:Pd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Oo.DEFAULT_MATERIAL_NAME="__DEFAULT";jo="\\[\\]\\.:\\/",Ld=new RegExp("["+jo+"]","g"),$o="[^"+jo+"]",Dd="[^"+jo.replace("\\.","")+"]",Id=/((?:WC+[\/:])*)/.source.replace("WC",$o),Nd=/(WCOD+)?/.source.replace("WCOD",Dd),Fd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$o),kd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$o),Ud=new RegExp("^"+Id+Nd+Fd+kd+"$"),zd=["material","materials","bones","map"],Bo=class{constructor(t,e,n){let s=n||Ht.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ht=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ld,"")}static parseTrackName(t){let e=Ud.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);zd.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(o){for(let c=0;c<o.length;c++){let r=o[c];if(r.name===e||r.uuid===e)return r;let a=n(r.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,o=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let c=t[s];if(c===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let r=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?r=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}a=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=o}else c.fromArray!==void 0&&c.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(a=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=Bo;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];E0=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"164"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="164")});var Ct=jn(()=>{pa()});var Hs,Zo,gu,oi,Ln,qm,Gs=jn(()=>{Hs=`#ifndef FULL_NIGHT
#define FULL_NIGHT
float fullNight(float at_){ return smoothstep(.31,.43,at_)*(1.-smoothstep(.62,.70,at_)); }
float sunGone(float at_){ return smoothstep(.19,.262,at_)*(1.-smoothstep(.62,.70,at_)); }
float atDusk(float at_){ return smoothstep(.19,.262,at_)*(1.-smoothstep(.29,.40,at_)); }
#endif
`,Zo=Math.hypot(.468,.662,.587),gu=[.468/Zo,.662/Zo,.587/Zo],oi={wall:.545,at:[[2.2,3.4555],[5.93,3.4195]],half:[.43,.6]},Ln=i=>{let t=String(+i.toFixed(4));return/\./.test(t)?t:t+"."},qm=`
float sunLaid(vec3 p, vec3 n){
  const vec3 s=vec3(${gu.map(Ln).join(",")}); float t=(${Ln(oi.wall)}-p.z)/s.z, face=max(dot(n,s),0.)/s.y; if(t<2.||p.y>2.4||face<.02) return 0.;
  vec2 h=p.xy+s.xy*t; vec2 d=h-(h.x<4.?vec2(${oi.at[0].map(Ln).join(",")}):vec2(${oi.at[1].map(Ln).join(",")})); if(abs(d.x)>.6||abs(d.y)>.75||h.x>4.&&p.y<.30) return 0.;
  float soft=.010+.0075*t, v=clamp(d.y/${Ln(2*oi.half[1])}+.5,0.,1.), side=${Ln(oi.half[0])}-.085*v*v+.007*sin(d.y*15.+h.x);
  float on=(1.-smoothstep(side-soft*1.2,side+soft*1.2,abs(d.x)))*(1.-smoothstep(${Ln(oi.half[1])}-soft,${Ln(oi.half[1])}+soft,abs(d.y)));
  float bar=max(1.-smoothstep(.010,.016+soft,abs(d.x)),1.-smoothstep(.010,.016+soft,abs(d.y-.028)));
  return on*(1.-.78*bar)*min(face,1.2); }

vec3 sunTaken(vec3 c, float on){ float l=dot(c,vec3(.2126,.7152,.0722)); return c*(1.+on*mix(vec3(4.0,2.75,1.25),vec3(1.05,.72,.20),smoothstep(.03,.42,l))); }
`});var De,qs,Dn,er=jn(()=>{De={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,yaw:1,lies:.3,at:-.86},rod:{len:2.6,butt:.175,rest:.66,hang:.32}},qs={f:-1.21,r:-.865,halfF:.568,halfR:.824},Dn={creel:{f:-.05,r:-(De.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}}});var Ua={};zr(Ua,{MeshoptDecoder:()=>Du});var Du,za=jn(()=>{Du=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(e)?r(t):r(i),o,c=WebAssembly.instantiate(s,{}).then(function(g){o=g.instance,o.exports.__wasm_call_ctors()});function r(g){for(var x=new Uint8Array(g.length),T=0;T<g.length;++T){var w=g.charCodeAt(T);x[T]=w>96?w-97:w>64?w-39:w+4}for(var S=0,T=0;T<g.length;++T)x[S++]=x[T]<60?n[x[T]]:(x[T]-60)*64+x[++T];return x.buffer.slice(0,S)}function a(g,x,T,w,S,b,y){var _=g.exports.sbrk,A=w+3&-4,R=_(A*S),D=_(b.length),E=new Uint8Array(g.exports.memory.buffer);E.set(b,D);var I=x(R,w,S,D,b.length);if(I==0&&y&&y(R,A,S),T.set(E.subarray(R,R+w*S)),_(R-_(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},f={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],h=0;function p(g){var x={object:new Worker(g),pending:0,requests:{}};return x.object.onmessage=function(T){var w=T.data;x.pending-=w.count,x.requests[w.id][w.action](w.value),delete x.requests[w.id]},x}function m(g){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+u.name+";"+a.toString()+u.toString(),T=new Blob([x],{type:"text/javascript"}),w=URL.createObjectURL(T),S=d.length;S<g;++S)d[S]=p(w);for(var S=g;S<d.length;++S)d[S].object.postMessage({});d.length=g,URL.revokeObjectURL(w)}function v(g,x,T,w,S){for(var b=d[0],y=1;y<d.length;++y)d[y].pending<b.pending&&(b=d[y]);return new Promise(function(_,A){var R=new Uint8Array(T),D=++h;b.pending+=g,b.requests[D]={resolve:_,reject:A},b.object.postMessage({id:D,count:g,size:x,source:R,mode:w,filter:S},[R.buffer])})}function u(g){var x=g.data;self.ready.then(function(T){if(!x.id)return self.close();try{var w=new Uint8Array(x.count*x.size);a(T,T.exports[x.mode],w,x.count,x.size,x.source,T.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:w},[w.buffer])}catch(S){self.postMessage({id:x.id,count:x.count,action:"reject",value:S})}})}return{ready:c,supported:!0,useWorkers:function(g){m(g)},decodeVertexBuffer:function(g,x,T,w,S){a(o,o.exports.meshopt_decodeVertexBuffer,g,x,T,w,o.exports[l[S]])},decodeIndexBuffer:function(g,x,T,w){a(o,o.exports.meshopt_decodeIndexBuffer,g,x,T,w)},decodeIndexSequence:function(g,x,T,w){a(o,o.exports.meshopt_decodeIndexSequence,g,x,T,w)},decodeGltfBuffer:function(g,x,T,w,S,b){a(o,o.exports[f[S]],g,x,T,w,o.exports[l[b]])},decodeGltfBufferAsync:function(g,x,T,w,S){return d.length>0?v(g,x,T,f[w],l[S]):c.then(function(){var b=new Uint8Array(g*x);return a(o,o.exports[f[w]],b,g,x,T,o.exports[l[S]]),b})}}})()});var Oa={};zr(Oa,{MeshoptDecoder:()=>Ve});function Fe(i){if(!i)throw new Error("Assertion failed")}function js(i){return(i&1)!==0?~(i>>>1):i>>>1}function ie(i,t){for(let e=i.length-1;e>0;e--)i[e]=i[e-1];i[0]=t}var Ve,Ba=jn(()=>{Ve={};Ve.supported=!0;Ve.ready=Promise.resolve();Ve.decodeVertexBuffer=(i,t,e,n,s)=>{Fe(n[0]===160||n[0]===161);let o=n[0]&15,c=Math.min(8192/e&-16,256),r=new Uint8Array(c*e),a=o===0?e:e+e/4,l=n.length-a,f=n.slice(l,l+e),d=o===0?null:n.slice(l+e,l+a),h=1,p=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let v=0;v<t;v+=c){let u=Math.min(t-v,c),g=(u+15&-16)>>>4,x=(g+3&-4)>>>2,T=h;h+=o===0?0:e/4,r.fill(0);for(let w=0;w<e;w++){let S=w*u,b=o===0?0:n[T+(w>>>2)]>>>((w&3)<<1)&3;if(b===2)continue;if(b===3){r.set(n.subarray(h,h+u),S),h+=u;continue}let y=h;h+=x;for(let _=0;_<g;_++){let A=n[y+(_>>>2)]>>>((_&3)<<1)&3,R=p[o===0?0:b+1][A],D=S+(_<<4);if(R!==0)if(R===1){let E=h;h+=2;for(let I=0;I<16;I++){let P=I&7,M=n[E+(I>>>3)]>>>P&1;M===1&&(M=n[h++]),r[D+I]=M}}else if(R===2){let E=h;h+=4;for(let I=0;I<16;I++){let P=6-((I&3)<<1),M=n[E+(I>>>2)]>>>P&3;M===3&&(M=n[h++]),r[D+I]=M}}else if(R===4){let E=h;h+=8;for(let I=0;I<16;I++){let P=4-((I&1)<<2),M=n[E+(I>>>1)]>>>P&15;M===15&&(M=n[h++]),r[D+I]=M}}else r.set(n.subarray(h,h+16),D),h+=16}}for(let w=0;w<u;w++){let S=v+w;for(let b=0;b<e;b+=4){let y=o===0?0:d[b>>>2]&3;if(Fe(y!==3),y===0)for(let _=b;_<b+4;_++){let A=js(r[_*u+w]),R=f[_]+A&255,D=S*e+_;i[D]=f[_]=R}else if(y===1)for(let _=b;_<b+4;_+=2){let A=js(r[_*u+w]+(r[(_+1)*u+w]<<8)),R=f[_]+(f[_+1]<<8);R=R+A&65535;let D=S*e+_;i[D]=f[_]=R&255,i[D+1]=f[_+1]=R>>>8}else if(y===2){let _=b,A=r[_*u+w]+(r[(_+1)*u+w]<<8)+(r[(_+2)*u+w]<<16)+(r[(_+3)*u+w]<<24),R=f[_]+(f[_+1]<<8)+(f[_+2]<<16)+(f[_+3]<<24),D=d[b>>>2]>>>4;R=R^(A>>>D|A<<32-D);let E=S*e+_;i[E]=f[_]=R&255,i[E+1]=f[_+1]=R>>>8&255,i[E+2]=f[_+2]=R>>>16&255,i[E+3]=f[_+3]=R>>>24}}}}let m=Math.max(a,o===0?32:24);if(Fe(h==n.length-m),s==="OCTAHEDRAL"){Fe(e===4||e===8);let v=e===4?new Int8Array(i.buffer):new Int16Array(i.buffer),u=e===4?127:32767;for(let g=0;g<4*t;g+=4){let x=v[g+0],T=v[g+1],w=v[g+2];x/=w,T/=w;let S=1-Math.abs(x)-Math.abs(T),b=Math.max(-S,0);x-=x>=0?b:-b,T-=T>=0?b:-b;let y=u/Math.hypot(x,T,S);v[g+0]=Math.round(x*y),v[g+1]=Math.round(T*y),v[g+2]=Math.round(S*y)}}else if(s==="QUATERNION"){Fe(e===8);let v=new Int16Array(i.buffer);for(let u=0;u<4*t;u+=4){let g=v[u+3],x=g&3,T=Math.SQRT1_2/(g|3),w=v[u+0]*T,S=v[u+1]*T,b=v[u+2]*T,y=Math.sqrt(Math.max(0,1-w**2-S**2-b**2));v[u+(x+1)%4]=Math.round(w*32767),v[u+(x+2)%4]=Math.round(S*32767),v[u+(x+3)%4]=Math.round(b*32767),v[u+(x+0)%4]=Math.round(y*32767)}}else if(s==="EXPONENTIAL"){Fe((e&3)===0);let v=new Int32Array(i.buffer),u=new Float32Array(i.buffer);for(let g=0;g<e*t/4;g++){let x=v[g],T=x>>24,w=x<<8>>8;u[g]=2**T*w}}else if(s==="COLOR"){Fe(e===4||e===8);let v=(1<<e*2)-1,u=e===4?new Uint8Array(i.buffer):new Uint16Array(i.buffer,0,t*4),g=e===4?new Int8Array(i.buffer):new Int16Array(i.buffer,0,t*4);for(let x=0;x<t*4;x+=4){let T=u[x+0],w=g[x+1],S=g[x+2],b=u[x+3],_=(1<<31-Math.clz32(b)+1)-1,A=T+w-S,R=T+S,D=T-w-S,E=b&_>>1;E=E<<1|E&1;let I=v/_;u[x+0]=Math.round(A*I),u[x+1]=Math.round(R*I),u[x+2]=Math.round(D*I),u[x+3]=Math.round(E*I)}}};Ve.decodeIndexBuffer=(i,t,e,n)=>{Fe(n[0]===225),Fe(t%3===0),Fe(e===2||e===4);let s;e===2?s=new Uint16Array(i.buffer):s=new Uint32Array(i.buffer);let o=t/3,c=1,r=c+o,a=n.length-16;function l(){let u=0;for(let g=0;;g+=7){let x=n[r++];if(u|=(x&127)<<g,x<128)return u}}let f=0,d=0,h=new Uint32Array(32),p=new Uint32Array(16);function m(u){return d+=js(u)}let v=0;for(let u=0;u<o;u++){let g=n[c++],x=g>>>4,T=g&15;if(x<15){let w=h[(x<<1)+0],S=h[(x<<1)+1],b=-1;if(T===0)b=f++,ie(p,b);else if(T<13)b=p[T];else if(T===13)b=--d,ie(p,b);else if(T===14)b=++d,ie(p,b);else if(T===15){let y=l();b=m(y),ie(p,b)}ie(h,S),ie(h,b),ie(h,b),ie(h,w),s[v++]=w,s[v++]=S,s[v++]=b}else{let w=-1,S=-1,b=-1;if(T<14){let y=n[a+T],_=y>>>4,A=y&15;w=f++,_===0?S=f++:S=p[_-1],A===0?b=f++:b=p[A-1],ie(p,w),_===0&&ie(p,S),A===0&&ie(p,b)}else{let y=n[r++];y===0&&(f=0);let _=y>>>4,A=y&15;T===14?w=f++:w=m(l()),_===0?S=f++:_===15?S=m(l()):S=p[_-1],A===0?b=f++:A===15?b=m(l()):b=p[A-1],ie(p,w),(_===0||_===15)&&ie(p,S),(A===0||A===15)&&ie(p,b)}ie(h,w),ie(h,S),ie(h,S),ie(h,b),ie(h,b),ie(h,w),s[v++]=w,s[v++]=S,s[v++]=b}}};Ve.decodeIndexSequence=(i,t,e,n)=>{Fe(n[0]===209),Fe(e===2||e===4);let s;e===2?s=new Uint16Array(i.buffer):s=new Uint32Array(i.buffer);let o=1;function c(){let a=0;for(let l=0;;l+=7){let f=n[o++];if(a|=(f&127)<<l,f<128)return a}}let r=new Uint32Array(2);for(let a=0;a<t;a++){let l=c(),f=l&1,d=js(l>>>1);s[a]=r[f]+=d}};Ve.decodeGltfBuffer=(i,t,e,n,s,o)=>{let c={ATTRIBUTES:Ve.decodeVertexBuffer,TRIANGLES:Ve.decodeIndexBuffer,INDICES:Ve.decodeIndexSequence};Fe(c[s]!==void 0),c[s](i,t,e,n,o)};Ve.decodeGltfBufferAsync=(i,t,e,n,s)=>{let o=new Uint8Array(i*t);return Ve.decodeGltfBuffer(o,i,t,e,n,s),Promise.resolve(o)}});var Kp,Kc=jn(()=>{Ct();Kp=2*Math.PI});Ct();function Li(i,t,e){let n=(t-i.x0)/i.cw-.5,s=(e-i.z0)/i.ch-.5;if(n<-1||s<-1||n>i.N||s>i.N)return 0;let o=Math.min(i.N-2,Math.max(0,Math.floor(n))),c=Math.min(i.N-2,Math.max(0,Math.floor(s))),r=Math.min(1,Math.max(0,n-o)),a=Math.min(1,Math.max(0,s-c)),l=i.h,f=i.N,d=l[c*f+o]*(1-r)+l[c*f+o+1]*r,h=l[(c+1)*f+o]*(1-r)+l[(c+1)*f+o+1]*r;return d*(1-a)+h*a}Ct();var su=i=>Math.min(1,Math.max(0,i));function pn(i){let t=su(i);return t*t*(3-2*t)}function ks(i,t){let e=Math.sqrt(Math.min((i-10.75)**2+(t-15.08)**2,(i+8.9)**2+(t+18.1)**2)),n=.57*Math.sin(.63*i+.42*t)+.43*Math.sin(1.37*t-.89*i+1.6);return 1-pn((e-1.16)/1.81)*(1-.68*pn((n-.22)/.69))}function ga(i,t){let e=pn((t-13.55)/1.67),n=10.6-.29*pn((t-11.45)/2.75)+.06*e;return Math.abs(i-n)-(.27+.13*e)}function xa(i,t){return Math.max(11.85-t,t-15.66,ga(i,t))}function ou(i,t){let e=i<10.45?1.7:4.4,n=pn((t-12.2)/.9);return ga(i,t)+n*(.085*Math.sin(2.7*t+e)+.045*Math.sin(6.1*t+2.3*e))-.4*pn((t-14.05)/1.05)}function Us(i,t){return pn((t-11.65)/1.3)*pn((15.7-t)/.45)*(1-pn(ou(i,t)/.31))}var te={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},ru=`
const vec2 pierCentre=vec2(${te.centre}), pierAxis=vec2(${te.axis});
vec2 pierFrame(vec2 p){
  return vec2(dot(pierAxis,p),dot(vec2(-pierAxis.y,pierAxis.x),p));
}
vec2 pierFoot(vec2 q){
  float pair=step(1.26,abs(q.x));
  return vec2(abs(q.x)-${te.end[0]}*pair,abs(q.y)-mix(${te.middle},${te.end[1]},pair));
}
float mooringFoot(vec2 q){
  return length((q-vec2(${te.mooring}))*.76);
}
`,au=ru+`

float pierContact(vec2 p,float torn){
  vec2 d=p-pierCentre;
  if(dot(d,d)>10.24)return 0.;
  vec2 q=pierFrame(d),foot=pierFoot(q);
  foot.x*=mix(1.,.64,step(1.26,abs(q.x)));
  float nearPost=1.-smoothstep(.087,.239,min(length(foot),mooringFoot(q)));
  float off=length(max(abs(q)-vec2(2.42,.31),0.)), covered=1.-smoothstep(.024,.46,off);
  float k=.012+2.*torn, cut=1.-smoothstep(-k,k,off-.13-.05*sin(q.x*5.3+1.7*sin(q.x*2.9))-.022*sin(q.x*17.+2.*sin(q.y*13.))); covered=mix(cut*.85,covered,smoothstep(.012,.04,torn));
  vec2 eye=cameraPosition.xz-pierCentre;
  return min(1.,.39*covered+.76*nearPost)*(1.-smoothstep(64.,676.,dot(eye,eye)));
}


vec3 pierStones(vec3 bed,vec2 p,float lit,float e,vec2 sun){
  sun=normalize(sun+1e-5); vec2 way=vec2(.88*sun.x+.47*sun.y,.88*sun.y-.47*sun.x);
  for(int i=0;i<3;i++){
    vec3 s=i==0?vec3(-10.20,-20.55,.170):i==1?vec3(-10.62,-20.28,.085):vec3(-9.86,-21.12,.115);
    vec2 d=p-s.xy; if(dot(d,d)>.36)continue;
    d=vec2(.88*d.x+.47*d.y,(.88*d.y-.47*d.x)*1.45); float a=atan(d.y,d.x),r=s.z*(1.+.13*sin(2.*a+s.x*7.)+.08*sin(3.*a+s.y*3.)),k=e+.006;
    vec2 u=d+way*.62*s.z; float under=1.-smoothstep(-k,k,length(u*vec2(.86,1.05))-r);
    bed*=1.-vec3(.32,.27,.22)*under*mix(.4,1.,lit);
    float on=1.-smoothstep(-k,k,length(d)-r),side=smoothstep(-k,k,dot(d,way)+.14*s.z+.10*s.z*sin((d.y*way.x-d.x*way.y)/s.z*5.));
    bed=mix(bed,mix(bed*vec3(.76,.82,.88),bed*mix(vec3(1.04,1.09,1.12),vec3(1.75,1.58,1.46),lit),side),on*.88);
  }
  return bed;
}

float pierHollow(vec2 p){
  vec2 d=p-pierCentre,eye=cameraPosition.xz-pierCentre;
  if(dot(d,d)>10.24||dot(eye,eye)>72.)return 0.;
  vec2 q=pierFrame(d),foot=pierFoot(q);
  foot.x*=mix(1.,.64,step(1.26,abs(q.x)));
  float off=min(length(foot),mooringFoot(q)),wide=.205+.045*sin(q.x*23.+q.y*17.);
  return (.62*(1.-smoothstep(.080,wide,off))+.38*(1.-smoothstep(.086,.118,off)))*(1.-smoothstep(20.,72.,dot(eye,eye)));
}
`,va=`float sandCove(vec2 q){
  float radius=min(length(q-vec2(10.75,15.08)),length(q+vec2(8.9,18.1)));
  float bare=.57*sin(.63*q.x+.42*q.y)+.43*sin(1.37*q.y-.89*q.x+1.6);
  return 1.-smoothstep(1.16,2.97,radius)*(1.-.68*smoothstep(.22,.91,bare));
}
`,Um=`${va}float turfRag(vec2 q){ return .30*(gpNoise(q*11.+3.)-.5)+.16*(gpNoise(q*29.+11.)-.5); }
float turfLip(vec2 q,float y){
  float h=y-.02; if(h>.115)return 9.;
  float d=max(0.,(.5-groundMask(coastPoint(q)).a)*16.); if(d>1.64&&h>.025)return 9.;
  float inset=mix(d,max(h*24.,0.),.36);
  return smoothstep(-.27,.27,inset-.10-.43*sandCove(q))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5)+turfRag(q);
}
float turfRim(vec2 q,float y,float some){ return smoothstep(.46,.60,turfLip(q,y)+.10*(some-.5)); }
`;var zm=`
${au}
uniform float uSea, uBankTime; uniform vec4 uBankLight;
${va}
float shoreHash(vec2 p){ vec3 q=fract(p.xyx*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }

float lapN(float a,float y,float per){ float n=gpNoise(vec2(a,y)), w=.5*smoothstep(.40*per,.50*per,abs(a)); if(w>0.) n=mix(n,gpNoise(vec2(a-sign(a)*per,y)),w); return n; }
float lapNo(float a,float o,float y,float per){ float n=gpNoise(vec2(a+o,y)), w=.5*smoothstep(.40*per,.50*per,abs(a)); if(w>0.) n=mix(n,gpNoise(vec2(a-sign(a)*per+o,y)),w); return n; }



vec3 ashSand(vec3 c){ float l=dot(c,vec3(.30,.55,.15)); return mix(c,vec3(l)*vec3(1.07,1.0,.84)*1.12,.78); }
vec3 laidSand(vec2 q,float way,float in_,float px){

  float turn_=in_+.16*abs(sin(way*.95+2.*gpNoise(q*.6+17.)))+.10*(gpNoise(q*2.1+29.)-.5); vec2 pull=vec2(way*1.45+1.1*gpNoise(q*1.1),turn_*2.5+.95*gpNoise(q*1.7+3.)); float w=clamp(3.2*px,.004,.30), hair=gpNoise(q*39.+pull)-.5, fine=1.-smoothstep(.002,.009,px);
  float a=.72*gpNoise(pull)+.28*gpNoise(q*7.3+5.)+.05*hair*fine, b=.66*gpNoise(pull*vec2(1.6,2.2)+9.)+.34*gpNoise(q*10.7+31.)+.10*hair*fine, r=gpNoise(pull*vec2(.8,1.3)+23.)+.06*hair*fine;
  vec3 c=mix(vec3(.560,.520,.452),vec3(.700,.664,.588),smoothstep(.5-w,.5+w,a)); c=mix(c,vec3(.640,.618,.576),.60*smoothstep(.62-w,.62+w,r)); c=mix(c,vec3(.765,.735,.668),.70*smoothstep(.66-w,.66+w,b));

  float bend=1.-smoothstep(.0045,.0075,px); if(bend>.01) for(int k=0;k<(px>.0030?1:3);k++){ float f=float(k),lane=in_*mix(13.,29.,f*.5)+2.6*gpNoise(q*2.3+f*9.)+f*.37,row=floor(lane),at=way*mix(3.1,5.7,f*.5)+shoreHash(vec2(row,f))*17.+.3*gpNoise(q*5.+f),cell=floor(at),has=shoreHash(vec2(cell+f*7.,row)); if(has<.74)continue;
    float u=abs(fract(at)-.5)*2./(.45+.5*fract(has*7.)),body=.23*max(0.,1.-u*u)*(.6+.8*gpNoise(vec2(at*9.,row))),off=abs(fract(lane)-.5+.24*(gpNoise(vec2(at*2.3,row+f))-.5)),k_=.9*px*mix(13.,29.,f*.5)+.012; float on_=smoothstep(-k_,k_,body-off)*step(.004,body);
    vec3 pull_=has<.84?c*vec3(.86,.85,.84):has<.91?c*vec3(.95,.93,.91):c*vec3(1.12,1.12,1.10); c=mix(c,pull_,.85*bend*on_); }

  float seen_=1.-smoothstep(.0007,.0019,px); if(seen_>.01){ vec2 g=q/.0085,cell=floor(g); float has=shoreHash(cell),r=length(fract(g)-.5-.5*(vec2(shoreHash(cell+7.3),shoreHash(cell+13.9))-.5)),k_=.5*px/.0085+.04; if(has>.80)c*=mix(1.,has>.93?1.22:.70,seen_*(1.-smoothstep(.20-k_,.20+k_,r))); }
  c*=1.+.07*(gpNoise(q*57.+pull)-.5)*(1.-smoothstep(.0025,.0060,px));
  return ashSand(c*(1.+.09*hair*fine));
}




vec4 beachStones(vec2 q,float px,float rise){
  vec4 o=vec4(0.); float strand=1.-smoothstep(.010,.055,rise+.012*(gpNoise(q*2.1+5.)-.5)), few=max(smoothstep(.41,.58,gpNoise(q*.83+41.)),.85*strand*smoothstep(.30,.55,gpNoise(q*.37+11.))); if(px>.009||few<.02)return o;
  float along_=atan(q.y+1.,q.x-10.)+1.5708; vec2 g=q/.115,c0=floor(g); float k=max(.0005,.6*px);
  for(int j=0;j<=1;j++)for(int i=0;i<=1;i++){ vec2 c=c0+vec2(float(i),float(j))-step(fract(g),vec2(.5)), h=vec2(shoreHash(c+3.1),shoreHash(c+17.7)); float has=shoreHash(c+29.3); if(has>.32*few)continue;
    float lies_=step(.35,shoreHash(c+71.3))*strand, turn=mix(6.283*shoreHash(c+57.1),along_+.5*(shoreHash(c+57.1)-.5),lies_),size=mix(.006,.021,h.x*h.y+.25*h.x)*mix(.80,1.30,strand),co=cos(turn),si=sin(turn); vec2 d=q-(c+.5+.5*(h-.5))*.115; vec2 e=vec2(co*d.x+si*d.y,co*d.y-si*d.x)*vec2(.78,1.15);
    vec2 s=d+vec2(.866,.5)*size*.26; vec2 f=vec2(co*s.x+si*s.y,co*s.y-si*s.x)*vec2(.78,1.15); float round_=size*(1.+.13*sin(2.*atan(e.y,e.x)+turn)+.07*sin(3.*atan(e.y,e.x)+5.*turn));
    float body=1.-smoothstep(round_-k,round_+k,length(e)),cast_=1.-smoothstep(size*1.02-2.5*k-.0015,size*1.02+2.5*k+.0015,length(f)),lit=smoothstep(-.50*size-k,.40*size+k,dot(d,vec2(.866,.5))+size*.50+.10*size*sin(turn+9.*d.x/size));
    float kind_=fract(h.y*13.7); vec3 tone=(kind_<.34?vec3(.640,.628,.600):kind_<.58?vec3(.500,.500,.500):kind_<.86?vec3(.800,.770,.705):vec3(.860,.840,.800))*(.92+.16*h.x)*mix(vec3(.74,.72,.80),vec3(1.08),lit); float shell=step(.90,fract(has*91.7))*step(.0085,size)*(1.-strand); if(shell>.5){ float rib=abs(fract(atan(e.y,e.x+size*.8)*5.)-.5); tone=mix(vec3(.930,.850,.740),vec3(.890,.700,.610),h.y)*mix(vec3(.86,.83,.88),vec3(1.05),lit)*(1.-.22*smoothstep(.16,.30,rib)*(1.-smoothstep(.0008,.0022,px))); } if(cast_*(1.-body)>o.a)o=vec4(vec3(.330,.215,.150),cast_*.48*(1.-body)); o=mix(o,vec4(tone,1.),body); }
  return o*(1.-smoothstep(.0045,.009,px));
}


vec4 sandBits(vec2 q,float px){
  vec4 o=vec4(0.); if(px>.012)return o; vec2 g=q/.11,c0=floor(g); float k=max(.0004,.5*px);
  for(int j=0;j<=1;j++)for(int i=0;i<=1;i++){ vec2 c=c0+vec2(float(i),float(j))-step(fract(g),vec2(.5)); float has=shoreHash(c+83.1); if(has>.34*smoothstep(.20,.60,gpNoise(q*.9+61.)))continue;
    vec2 h=vec2(shoreHash(c+5.3),shoreHash(c+9.7)), d=q-(c+.5+.6*(h-.5))*.11; float shell=step(.72,fract(has*53.9)), sz=mix(.009,.020,h.x*h.x)*(1.+.3*shell), tu=6.283*h.y, co=cos(tu), si=sin(tu); vec2 e=vec2(co*d.x+si*d.y,co*d.y-si*d.x)/vec2(1.,mix(.62,.86,fract(h.x*7.3)));
    float body=1.-smoothstep(sz-k,sz+k,length(e)+(shell>.5?.35*sz*smoothstep(-.2*sz,.6*sz,-e.y):0.)), ribs=shell*(.5+.5*cos(atan(e.x,e.y+.6*sz)*14.)), cast_=(1.-smoothstep(sz-k,sz+1.8*k+.0012,length(d+vec2(.866,.5)*sz*.45)))*(1.-body), lit=smoothstep(-sz,sz,dot(d,vec2(.866,.5))+.3*sz);
    vec3 tone=shell>.5?mix(vec3(.90,.88,.84),vec3(.78,.75,.70),.35*ribs):(fract(has*31.7)<.6?vec3(.86,.83,.76):vec3(.66,.65,.63));
    float a_=max(body,.30*cast_); if(a_>o.a)o=vec4(mix(vec3(.50,.48,.46),tone*mix(.82,1.06,lit),body/max(a_,.001)),a_); }
  o.a*=1.-smoothstep(.007,.012,px); return o;
}
const vec2 STEPS_FROM=vec2(15.9,-18.93), STEPS_ALONG=vec2(1.,0.); const float STEPS_BOW=-.012;

vec3 trodden(vec2 q,float px){
  vec2 o=q-STEPS_FROM; float s=dot(o,STEPS_ALONG); if(s<-.2||s>3.9||px>.012)return vec3(1.); float t=dot(o,vec2(-STEPS_ALONG.y,STEPS_ALONG.x))-STEPS_BOW*s*(3.7-s), n=floor(s/.53+.5), side=mod(n,2.)*2.-1.; vec2 a=vec2(s-n*.53,t-side*.075); a.y-=side*.12*a.x;
  float k=.0012+.8*px, waist=.040+.012*smoothstep(-.02,.09,a.x)-.010*(1.-smoothstep(.0,.05,abs(a.x+.03))), r=length(vec2(max(abs(a.x)-.085,0.),a.y))-waist+.010*(gpNoise(q*31.)-.5);
  float in_=1.-smoothstep(-k,k,r), lit=smoothstep(-k,k,dot(a,vec2(dot(STEPS_ALONG,vec2(.866,.5)),dot(vec2(-STEPS_ALONG.y,STEPS_ALONG.x),vec2(.866,.5))))+.012), rim=(1.-smoothstep(.007-k,.007+k,abs(r-.006)))*(1.-in_)*(1.-lit);
  return mix(mix(vec3(1.),vec3(1.12,1.12,1.10),rim),mix(vec3(.88,.85,.85),vec3(.63,.59,.61),lit),in_);
}



float roundN(float a,float y,float per){ return mix(gpNoise(vec2(a,y)),gpNoise(vec2(a-sign(a)*per,y)),.5*smoothstep(.40*per,.50*per,abs(a))); }
float roundS(float a,float o,float per){ return mix(sin(a+o),sin(a-sign(a)*per+o),.5*smoothstep(.40*per,.50*per,abs(a))); }
vec4 letFall(vec2 q,float along,float off,float px){
  vec4 o=vec4(0.); float k=max(.0008,.6*px),here=smoothstep(.50,.56,roundN(along*.33,23.,51.8363)+.30*(1.-smoothstep(1.5,4.5,abs(along-24.)))),fade=1.-smoothstep(.014,.026,px); if(fade<.01)return o;

  vec2 qx=dFdx(q),qy=dFdy(q),a_=vec2(-(q.y+1.),q.x-10.); a_*=25./dot(a_,a_); float dt=qx.x*qy.y-qx.y*qy.x; vec2 g_=vec2(dFdx(off)*qy.y-dFdy(off)*qx.y,dFdy(off)*qx.x-dFdx(off)*qy.x)/(abs(dt)<1e-12?1e-12:dt); float kt=a_.x*g_.y-a_.y*g_.x; if(abs(kt)<.25)return o;
  if(here>.01&&off<.62)for(int j=0;j<3;j++){ float f=float(j),N_=floor(157.0796/(.21+.10*f)+.5),step_=157.0796/N_,n=floor(along/step_),m_=mod(n,N_),h=shoreHash(vec2(m_,31.+f)),g=shoreHash(vec2(m_,47.+f)),t=shoreHash(vec2(m_,59.+f));
    vec2 d=vec2(along-(n+.5+.36*(g-.5))*step_,off-.22-.12*(roundN(along*.7,3.,109.956)-.5)-.10*(t-.5)); d=vec2(g_.y*d.x-a_.y*d.y,a_.x*d.y-g_.x*d.x)/kt; float turn=2.6*(t-.5),co=cos(turn),si=sin(turn); vec2 e=vec2(co*d.x+si*d.y,co*d.y-si*d.x);
    if(j<2||g>.55){ float size=mix(.010,.030,g*g*g),
     a=atan(e.y*1.5,e.x),r=length(e*vec2(.80,1.35))-size*(1.+.10*sin(2.*a+7.*t)+.06*sin(3.*a+19.*h)),body=1.-smoothstep(-k,k,r),shade_=1.-smoothstep(-2.5*k-.0015,2.5*k+.0015,length((e+vec2(.34,-.24)*size)*vec2(.80,1.25))-1.10*size),lit=smoothstep(-.55*size-k,.45*size+k,dot(e,vec2(.8,-.6))+.30*size+.12*size*sin(5.*a));
      if(shade_*.45*(1.-body)>o.a)o=vec4(vec3(.330,.215,.150),shade_*.45); float kd_=fract(t*7.3+h*3.1); vec3 st_=kd_<.40?mix(vec3(.470,.395,.300),vec3(.590,.465,.320),t):kd_<.70?vec3(.500,.495,.480):kd_<.88?vec3(.400,.405,.420):vec3(.640,.560,.450); o=mix(o,vec4(st_*mix(vec3(.62,.60,.68),vec3(1.08),lit),1.),body); }

  }
  return vec4(o.rgb,o.a*fade);
}
vec3 paintBank(vec3 c,vec3 p,float px){
  float h=p.y-.02;
  if(h>.115||h<-.10)return c;
  vec2 q=p.xz;
  float d=max(0.,(.5-groundMask(coastPoint(q)).a)*16.);
  if(d>1.64 && h>.025)return c;
  vec2 warp=vec2(q.x+.37*q.y,q.y-.26*q.x);
  vec4 pool=texture2D(uGardenBrush,warp*vec2(.28,.4));
  vec4 pebble=texture2D(uGardenBrush,warp.yx*vec2(.69,.94)+pool.g*.13);
  float grit=.388+.45*(pebble.r-.5);
  float silt=smoothstep(.23,.76,.55*pool.r+.25*grit+.2*pebble.g);
  float erosion=.58*(pool.g-.5)+.266*(pebble.r-.5)+.24*(grit-.5);
  float inset=mix(d,max(h*24.,0.),.36);
  float cove=sandCove(q);
  float dry=smoothstep(.04,.51,inset+erosion);
  float reach=.10+.43*cove;
  float grass=smoothstep(-.27,.27,inset-reach+.69*erosion+.26*(pool.r-.5));
  float light=1.+.25*(pool.g-.5)+.18*(grit-.5)+.21*(pebble.g-.5);
  vec3 wet=mix(vec3(.108,.106,.094),vec3(.280,.268,.232),silt);
  vec3 sand=mix(vec3(.455,.428,.370),vec3(.655,.626,.556),silt);
  vec3 moss=mix(c*vec3(.74,.80,.66),c*vec3(.90,.94,.80),silt);
  vec3 clay=mix(mix(wet,sand,.78),sand,dry*(.30+.70*cove));

  float lowSun_=smoothstep(.04,.12,uHourAt)*(1.-smoothstep(.19,.25,uHourAt))+smoothstep(.70,.78,uHourAt)*(1.-smoothstep(.90,.96,uHourAt));
  clay=mix(clay,vec3(dot(clay,vec3(.30,.55,.15)))*vec3(1.04,.98,1.00),.80*lowSun_)*(1.-.12*lowSun_);
  vec3 bank=mix(clay,moss,grass)*light+vec3(.155,.139,.062)*(pebble.b+.34*pebble.a);
  vec3 turf=mix(c*vec3(.68,.81,.76),c,smoothstep(.03,.085,h));
  vec3 shore=mix(bank,turf,grass*smoothstep(.14,.70,inset));


  vec3 beach=c; float calm=(1.-smoothstep(.022,.075,px))*mix(.62,.94,cove);


  float stand=(1.-smoothstep(9.,20.,distance(cameraPosition.xz,q)))*(1.-smoothstep(2.6,4.6,cameraPosition.y-p.y)), rise=p.y-uSea, round_=atan(q.y+1.,q.x-10.)*25.; calm=mix(calm,.97,stand*step(.01,calm));
  if(calm>.01){
    float line=max(.022,px*2.2), skin=dirtSkin(q+.10*vec2(gpNoise(q*4.3),gpNoise(q*4.3+17.)))+.09*(pebble.r-.5);
    beach=ashSand(mix(vec3(.600,.565,.495),vec3(.760,.728,.660),smoothstep(.50-line,.50+line,skin)))*(.93+.14*pool.r);
    beach=mix(mix(vec3(.285,.268,.232),vec3(.372,.352,.308),smoothstep(.46-line,.46+line,skin)),beach,max(smoothstep(.10,.62,cove),.62*stand));
    float tide=.21+.10*(gpNoise(q*1.9)-.5)+.05*(pool.g-.5), damp_=1.-smoothstep(tide-.05-px,tide+.05+px,inset);
    damp_*=1.-stand; beach*=mix(vec3(1.),vec3(.64,.65,.66),damp_);
    if(stand>.0){ vec4 lies=beachStones(q,px,rise); lies.a*=smoothstep(.003,.007,rise); vec4 bits_=sandBits(q,px); bits_.a*=smoothstep(.002,.005,rise); vec3 laid_=laidSand(q,round_,inset,px); float sw_=.5*smoothstep(73.83,78.54,abs(round_)); if(sw_>.001)laid_=mix(laid_,laidSand(q,round_-sign(round_)*157.0796,inset,px),sw_);      /* (read from both ends of the way round where it turns over, at the west: its pulls had been cut there on a line, roundN) */ beach=mix(beach,mix(mix(laid_*trodden(q,px),bits_.rgb,bits_.a),lies.rgb,lies.a),stand); }

    float lip=smoothstep(-.27,.27,inset-reach+.16*(pool.r-.5))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5)+.045*(pebble.g-.5)+min(0.,.30*(gpNoise(q*11.+3.)-.5)+.16*(gpNoise(q*29.+11.)-.5))*(1.-smoothstep(.008,.03,px));


    float wave_=gpNoise(q*.42+63.)+.25*(gpNoise(q*1.3+2.)-.5), bk_=1.-smoothstep(.22,.42,wave_), wn_=smoothstep(.30,.75,wave_), lipT_=lip; lip-=.42*bk_*(1.-smoothstep(.92,1.25,lip));

    if(stand>.0&&q.y>11.65&&q.y<15.7&&q.x>9.&&q.x<12.)lip-=stand*(1.-smoothstep(.75,1.45,d))*1.1*smoothstep(-.01,.07,walkEdge(q));
    lip+=stand*(.10*(gpNoise(q*23.+4.)-.5)+.06*(gpNoise(q*57.+9.)-.5));
    float bare=lip;

    if(stand>.0&&lip>.14&&lip<.86)lip-=stand*(.19*max(sodLay(vec2(.81*q.x-.59*q.y,.59*q.x+.81*q.y)/.038+5.7,.05+px/.038),.8*sodLay(vec2(.45*q.x+.89*q.y,-.89*q.x+.45*q.y)/.029+2.9,.05+px/.029))-.085);
    float lw=mix(2.*line,max(.010,2.2*px),stand), sw_=max(lw,.03*stand)+.025*stand, sward=smoothstep(.50-sw_,.50+sw_,lip), under=smoothstep(.22,.50,mix(bare,lip,.25))*(1.-sward);

    float reach_=.36-.16*gpNoise(q*1.7+3.)+.05*(gpNoise(q*11.)-.5); under=mix(under,smoothstep(reach_-lw,reach_+lw,mix(bare,lip,.10))*(1.-sward)*1.15,stand);

    float kept=mix(1.,smoothstep(.60,.70,gpNoise(q*1.05+51.)+.20*(gpNoise(q*3.7)-.5)),stand); under*=mix(1.,.05+.95*kept,stand);
    beach*=1.-mix(vec3(.30,.27,.30),vec3(.40,.44,.38),stand)*under*(1.-.6*damp_);
    if(stand>.0&&sward<.99&&bare>.06){

      float crumb=.5*gpNoise(q*9.)+.5*gpNoise(q*23.+3.), high=kept*smoothstep(.36,.68,gpNoise(q*.95+13.))*(1.-smoothstep(.05,.22,dot(footTraffic(q),vec2(.5)))), face=high*smoothstep(-.012-2.*px,.012+2.*px,bare-mix(.46,.27,high)+.22*(crumb-.5));
      float hang=roundN(round_*13.+2.4*gpNoise(q*3.1),bare*5.,2042.04), root=(1.-smoothstep(.012,.050+1.2*px,abs(hang-.5)))*smoothstep(.15,.24,bare)*step(.42,gpNoise(q*1.7+21.));
      vec3 earth=mix(vec3(.200,.142,.078),vec3(.330,.232,.128),smoothstep(.49-3.*px,.51+3.*px,crumb))*(1.-.40*smoothstep(.40-lw,.40+lw,bare));
      beach=mix(beach,earth,stand*.90*face); beach=mix(beach,mix(vec3(.330,.225,.130),vec3(.120,.075,.045),step(.55,gpNoise(q*5.+2.))),stand*.62*root*high); }

    beach=mix(beach,c*mix(vec3(.60,.70,.56),vec3(.76,.82,.66),smoothstep(.50,.42,bare)),stand*.94*smoothstep(.396-lw,.396+lw,bare)*(1.-sward));

    if(stand>.0&&bare>.20&&sward<.99){ float tf_=0.,hd_=0.; for(int k=0;k<2;k++){ float sz=k==0?.055:.095; vec2 g=q/sz+float(k)*7.3,cl=floor(g); float hs=shoreHash(cl+float(k)*3.1),want=smoothstep(.20,.48,bare)*(k==0?.80:.55); if(hs>want)continue;
      vec2 o=fract(g)-.5-.5*(vec2(shoreHash(cl+5.7),shoreHash(cl+9.1))-.5); float a_=atan(o.y,o.x),rr=(.16+.16*fract(hs*17.3))*(1.+.45*pow(abs(sin(a_*3.5+hs*20.)),3.)*.9),d_=length(o),k_=.7*px/sz+.02;
      float in_=1.-smoothstep(rr-k_,rr+k_,d_); if(in_>tf_){ tf_=in_; hd_=1.-smoothstep(.0,rr*.6,d_); } }
      beach=mix(beach,c*mix(vec3(.66,.74,.60),vec3(.86,.90,.72),1.-hd_)*vec3(1.,1.,.96),stand*.92*tf_); }


    if(stand>.0&&lipT_<.62&&p.y>.024){ vec2 g_=mat2(.83,-.56,.56,.83)*(q+.30*vec2(gpNoise(q*1.3+5.),gpNoise(q*1.3+19.)))*4.76, c_=floor(g_); float hs_=fract(sin(dot(c_,vec2(27.13,61.71)))*43758.55);
      vec2 o_=fract(g_)-.5-.45*(fract(hs_*vec2(13.7,29.3))-.5); float on_=step(hs_,.80*smoothstep(-.34-.50*wn_,.40,lipT_+.12*(gpNoise(q*1.9+7.)-.5))*smoothstep(mix(.050,.024,wn_),mix(.075,.040,wn_),p.y)), r_=.25+.06*fract(hs_*7.1), l_=length(o_)+.10*(gpNoise(q*31.)-.5), k_=.02+1.2*px*4.76;
      float earth_=on_*(1.-smoothstep(r_+.02-k_,r_+.10+k_,l_)), heart_=on_*(1.-smoothstep(.0,r_,l_)), foot_=on_*(1.-smoothstep(r_,r_+.24,length(o_-vec2(-.06,.05))));
      beach*=1.-.22*stand*foot_*(1.-earth_);
      beach=mix(beach,mix(vec3(.300,.262,.178),vec3(.205,.176,.118),heart_)*(.92+.16*pool.r),.85*stand*earth_); }




    vec2 ring_=normalize(q-vec2(10.,-1.)+1e-6);
    float wb_=(1.-smoothstep(.030,.075+.5*px,abs(inset-.25-.07*(gpNoise(ring_*22.5+11.)-.5))))*smoothstep(.60,.74,gpNoise(ring_*8.+29.))*(1.-smoothstep(.016,.028,px));
    if(wb_>.01){ vec2 l_=vec2(atan(q.y+1.,q.x-10.)*29.937045,1.6*inset);
      beach*=mix(vec3(1.),vec3(.90,.87,.82),.30*wb_*stand*smoothstep(.30,.62,gpNoise(q*4.+3.)));
      for(int k=0;k<8;k++){ int m_=k-4*(k/4); float f=float(k/4); vec2 ij_=vec2(float(m_-2*(m_/2)),float(m_/2)), cz=vec2(.15+.07*f,.10+.03*f), g=l_/cz+f*5.3, cl=floor(g)-step(fract(g),vec2(.5))+ij_; vec2 nm_=vec2(mod(cl.x,f<.5?1254.:855.),cl.y); float hs=shoreHash(nm_+19.+f*4.); if(hs>wb_*(f<.5?.24:.14))continue;
        vec2 o=(g-cl-.5-.5*(vec2(shoreHash(nm_+2.3),shoreHash(nm_+6.1))-.5))*cz; float rx=mix(.040,.075,fract(hs*23.1))*(1.+.35*f), ry=rx*mix(.50,.78,fract(hs*7.7));
        float e_=length(o/vec2(rx,ry))+.34*(gpNoise(q*31.+hs*9.)-.5)+.16*(gpNoise(q*73.+hs*3.)-.5), k_=1.2*px/ry+.06;
        float on_=1.-smoothstep(1.-k_,1.+k_,e_), foot_=(1.-smoothstep(1.,1.45+k_,e_))*(1.-on_);
        float mt_=gpNoise(q*57.+hs*5.), kd=fract(hs*13.1); vec3 wc=mix(kd<.6?vec3(.430,.385,.300):vec3(.375,.335,.250),vec3(.250,.215,.150),.75*smoothstep(.40,.80,mt_)); wc*=.90+.22*smoothstep(.35,.75,gpNoise(q*110.+hs*2.))*(1.-smoothstep(.004,.012,px));      /* (matted: the weed's own light and dark in it, seen near to) */
        wc=mix(wc,vec3(.780,.760,.700),step(.86,gpNoise(q*168.+hs*11.))*(1.-smoothstep(.004,.010,px))*.8);
        beach*=1.-.06*foot_*stand; beach=mix(beach,mix(beach,wc*(.94+.12*gpNoise(q*23.)),.70),.80*on_*stand); } }


    vec3 young=mix(mix(beach,c*vec3(.62,.66,.48),.42),c,smoothstep(.58,1.02,lipT_+.10*(gpNoise(q*6.1+13.)-.5)));

    young*=mix(vec3(1.),vec3(1.30,1.20,.92),stand*(1.-smoothstep(.575-lw,.575+lw,lip+.06*(gpNoise(q*13.)-.5)))*smoothstep(.46,.50+3.*px,gpNoise(q*1.3+27.)));
    beach=mix(beach,vec3(dot(beach,vec3(.30,.55,.15)))*vec3(1.04,.98,1.00),.80*lowSun_)*(1.-.12*lowSun_);
    young=mix(young,vec3(dot(young,vec3(.30,.55,.15)))*vec3(1.04,.98,1.00),.50*lowSun_*(1.-smoothstep(.58,1.02,lip)))*(1.-.08*lowSun_*(1.-smoothstep(.58,1.02,lip)));
    shore=mix(shore,mix(beach,young,sward),calm);
  }
  if(q.y>11.65 && q.y<15.7 && q.x>9. && q.x<12.){


    vec2 tr=footTraffic(q);
    float worn=smoothstep(.075,.57,dot(tr,vec2(.84,.16))+.36*tr.x*erosion);
    vec3 damp=mix(wet,sand,.24)*light+vec3(.148,.122,.077)*pebble.b;
    damp=mix(damp,beach,calm);
    vec3 trail=mix(damp,c,smoothstep(-.03,.65,inset+.31*erosion*(1.-.75*calm)-.10*calm));
    shore=mix(shore,trail,worn);
  }

  if(stand>.0&&rise<.043){ float rk=.0003+.045*px, under_=1.-smoothstep(-rk,rk,rise+.0030-.0045*gpNoise(q*3.1+7.)), wet_=1.-smoothstep(.002,.034,rise+.016*(gpNoise(q*1.9)-.5));



    float bow=abs(roundS(round_*.86,1.7*gpNoise(q*.55+5.),135.088)), mark=.0040+.0045*bow+.0018*(gpNoise(q*7.)-.5), reached=1.-smoothstep(mark-rk,mark+rk,rise), before=1.-smoothstep(-rk,rk,rise-mark-.0040-.0060*abs(sin(round_*.61+2.+1.3*gpNoise(q*.4))));


    float dryUp_=mark*(1.15+.50*gpNoise(q*1.7+3.))+.0025*(gpNoise(q*6.3)-.5), wetS_=(1.-smoothstep(.0,dryUp_,rise))*(1.-under_)*stand;
    shore=mix(shore,mix(ashSand(vec3(.590,.556,.490)),vec3(.470,.445,.400),.80*lowSun_),.30*wetS_);
    shore*=1.-(vec3(.04,.04,.035)*wet_+vec3(.22,.26,.32)*wetS_*(.55+.45*(1.-smoothstep(.0,mark,rise))))*stand*(1.-under_);
    { float damp_=(1.-smoothstep(.035,.115+.05*(roundN(round_*.7,5.,109.956)-.5),inset+.020*(gpNoise(q*4.7)-.5)))*step(.0,rise); shore*=1.-vec3(.15,.15,.14)*damp_*(1.-reached)*stand*(1.-under_); }

    if(rise>-.006){ vec4 let_=letFall(q,round_,inset,px); shore=mix(shore,let_.rgb,let_.a*stand); }
    float slant=1.-abs(normalize(cameraPosition-p).y), shine=reached*(1.-smoothstep(.001,mark,rise))*(1.-under_)*stand;
    shore=mix(shore,vec3(.350,.390,.375),shine*(.02+.26*slant*slant*slant));
    shore=mix(shore,shore*vec3(1.03,1.05,1.08)+vec3(.022,.026,.030)*(1.-uBankLight.w),wetS_*(1.-smoothstep(.0,mark*1.4,rise))*(.18+.42*slant*slant));
    shore=mix(shore,vec3(.400,.352,.222)*(.90+.20*pool.r),stand*.92*under_); }



  { float gold_=smoothstep(.04,.12,uHourAt)*(1.-smoothstep(.19,.25,uHourAt)), sandy_=1.-smoothstep(.030,.080,shore.g-shore.r);      /* (all of it but the turf's green: the pale bands are near neutral, and lay peach) */
    shore*=mix(vec3(1.),vec3(.90,.96,1.24),gold_*sandy_);


    shore*=1.-.28*gold_*sandy_*smoothstep(.36,.62,dot(shore,vec3(.30,.55,.15))); }
  c=shore*(1.-vec3(.48,.42,.34)*pierContact(q,px));
  float above=(p.y-uSea)*25.;
  float crest=sin(1.53*uBankTime+.52+.82*sin(.74*q.x-.57*q.y)+1.08*(pool.g-.5));




  float line=.040+.060*crest+.010*(gpNoise(q*.9+3.)-.5);
  float aA=max(fwidth(above),1e-4), half_=.026, hw=max(half_,.55*aA);
  float film=(1.-smoothstep(hw-.5*aA,hw+.5*aA,abs(above-line)))*min(1.,2.*half_/aA);
  float gaps=smoothstep(.30,.52,gpNoise(q*vec2(1.1,1.1)+vec2(.11,-.07)*uBankTime+5.)+.18*crest);
  float lap=1.-smoothstep(line-.02,line+1.60+.60*(gpNoise(q*.7+8.)-.5),above), by=1.-smoothstep(9.,20.,distance(cameraPosition.xz,q));
  float slantF=1.-abs(normalize(cameraPosition-p).y);
  vec3 dryC=c;
  c=mix(c,c*vec3(.78,.78,.80),lap*smoothstep(-.02,.0,above)*(1.-by));
  c=mix(c,mix(c,uBankLight.w>.5?uBankLight.rgb*.6:vec3(.62,.70,.74),.5),lap*(1.-by)*(.05+.20*slantF*slantF)*(1.-smoothstep(.0,.35,above-line)));
  vec3 foamC=min(vec3(1.),dryC*vec3(1.42,1.44,1.46)+.02);
  c=mix(c,foamC,(1.-by)*film*.90*gaps);



  if(by>.0&&abs(above+.04)<.34&&px<.05){
    float way=atan(q.y+1.,q.x-10.)*25., beat=(1.53*uBankTime+.52+.82*sin(.74*q.x-.57*q.y))/6.2832+.10, id=floor(beat), g=fract(beat);      /* (on the lake's own lap, water.js's swash, so the front rides the water's edge: on a clock of its own it lay a few centimetres up the sand, still, a chalk line) */
    float reach=.070+.130*lapN(way*.33,id*1.7+.3,51.8363), was=.070+.130*lapN(way*.33,(id-1.)*1.7+.3,51.8363);      /* (2 Jan, the lead: the front runs in and out where one sees it, a hand and more up the sand and back, slow and calm) */      /* (lapN: the way turns over on the west beach, z -1, and the swash was cut there on a line) */
    float run_=smoothstep(0.,.22,g)*(1.-smoothstep(.22,1.,g)), front=-.015+(reach+.015)*run_+.012*(lapN(way*6.,id,942.478)-.5);

    float top_=max(reach*smoothstep(0.,.22,g),was*(1.-smoothstep(.30,1.,g)))+.012+.05*(lapN(way*.8,7.,125.664)-.5)+.025*(gpNoise(q*7.3)-.5)+.012*(gpNoise(q*23.)-.5), wet=1.-smoothstep(top_-.022-.6*px,top_+.010+.6*px,above);      /* (and wet all the way under: the lake is clear there, and dry-looking sand under it put the edge out on the water) */
    c*=mix(vec3(1.),vec3(.86,.82,.77),wet*by);      /* (wet sand goes deeper and richer, not grey: neutral, beside the dry it read lilac) */      /* (wide here and narrow there, its top let go softly: of one width it was a ribbon) */

    float sheet=1.-smoothstep(front-.010-.6*px,front+.002+.6*px,above), deep_=clamp((front-above)/max(front+.06,.06),0.,1.);      /* (thicker toward the lake, as far as the lake: stopped short of it, the sand between read dry and the lace stood apart from the water) */
    c=mix(c,c*mix(vec3(.88,.92,.95),vec3(.80,.78,.78),uBankLight.w)+mix(.05*vec3(.45,.62,.72),.10*uBankLight.rgb,uBankLight.w),      /* (at the hours the grade warms the sand after this: blue under it came out a grey ribbon) */ by*sheet*mix(.12,.55,deep_*(2.-deep_))*(1.-.50*uBankLight.w));      /* (2 Jan, Eric: the lip was dirty: the skin clear, the sand through it a little deeper and cooler, not a blue-grey strip) */      /* (water, running on into the lake's own colour: as a shade of the sand it read as sand, and the lace on it as a chalk line up the beach) */      /* (a skin, no more: blue and dark, at the warm hour it was a grey ribbon drawn along the shore) */
    float fresh=smoothstep(front-.004,front+.012,above)*(1.-smoothstep(reach*smoothstep(0.,.22,g)-.01,reach*smoothstep(0.,.22,g)+.01,above))*smoothstep(.20,.32,g)*(1.-smoothstep(.45,1.,g));
    c=mix(c,c*vec3(.92,.95,.99)+vec3(.026,.034,.040),by*.75*fresh);

    float back_=front-above, dep=clamp(front+.008,.012,.10),      /* (as deep as the run is high, down to the lake's edge: below it the water hides it; shorter, the lace stood apart up the sand) */ x=clamp(back_/dep,0.,1.), alive=(1.-.75*smoothstep(.35,1.,g))*smoothstep(-.006,.0,back_)*(1.-smoothstep(.75*dep,dep,back_));      /* (as deep as it likes: of one depth all along, its back was a ruled line) */
    if(alive>.0&&px<.045){

      vec2 cg=vec2(way*37.9998,back_*88.+id*5.3+.05*uBankTime); cg+=.65*vec2(lapNo(cg.x*.45,3.,cg.y*.45+3.,2686.05),lapNo(cg.x*.45,11.,cg.y*.45+11.,2686.05))-.27;
      float aa=.004+fwidth(back_*88.)*.02;
      float mass=lapNo(cg.x*.22,id*2.1,cg.y*.38+id*2.1,1313.18)+.6*lapNo(cg.x*.9,7.,cg.y*.9+7.,5372.1)-.30, keep=smoothstep(.20+.30*x+.12*smoothstep(.006,.02,px)-aa,.28+.30*x+.12*smoothstep(.006,.02,px)+aa,mass);      /* (where the pixels are coarse, as on a phone, less of the mass: thick there, it was a sheet of bubbles) */


      vec2 tg=cg; tg.y+=1.4*(lapNo(tg.x*.10,17.,tg.y*.10+17.,596.9)-.5);
      float n1=lapNo(tg.x*.16,23.,tg.y*.42+23.,955.04), n2=lapNo(tg.x*.34,31.,tg.y*.80+31.,2029.5);
      float n4=lapNo(tg.x*.19,53.,tg.y*.47+53.,1134.1), n3=lapNo(tg.x*.70,41.,tg.y*1.6+41.,4178.3), ft=max(fwidth(tg.x)+fwidth(tg.y),1e-5);

      float s1=max(fwidth(n1)/(ft*.42),.55), s4=max(fwidth(n4)/(ft*.47),.55), s2=max(fwidth(n2)/(ft*.80),.55), s3=max(fwidth(n3)/(ft*1.6),.55);
      float r1=min(abs(n1-.5)/s1,abs(n4-.5)/s4), r2=abs(n2-.5)/s2, r3=abs(n3-.5)/s3, a1=fwidth(r1)+.002, a2=fwidth(r2)+.002, a3=fwidth(r3)+.002, w1=mix(.040,.016,x), w2=mix(.026,.010,x), w3=mix(.016,.007,x);
      w1=max(w1,.85*a1); float c2=min(1.,w2/(.6*a2)), c3=min(1.,w3/(.6*a3)); w2=max(w2,.6*a2); w3=max(w3,.6*a3);
      float line1=1.-smoothstep(w1-a1,w1+a1,r1), line2=c2*(1.-smoothstep(w2-a2,w2+a2,r2))*smoothstep(.40,.15,r1), line3=c3*(1.-smoothstep(w3-a3,w3+a3,r3))*smoothstep(.36,.12,min(r1,r2));

      float seg_=smoothstep(.22,.50,lapNo(cg.x*.12,61.,cg.y*.15+id*1.7+61.,716.28)); line1*=mix(.20,1.,seg_); line2*=mix(.35,1.,seg_);
      float thread=max(max(line1,.78*line2),.50*line3)*smoothstep(.10+.25*x,.30+.25*x,mass+.20), dot_=0.;
      float edge_=1.-smoothstep(.0,.004+px,back_);


      float gap_=smoothstep(.42,.62,lapN(way*2.3,id*2.9,361.283)+.30*(lapN(way*7.9,id*1.3+4.,1241.24)-.5)), rim_=1.-smoothstep(.0,.0022+.7*px,back_);
      float foam=max(thread*mix(.86,.0,x)*(1.-smoothstep(.45,.85,x))*mix(.55,1.,gap_),.90*rim_*gap_*(.75+.25*smoothstep(.35,.60,lapNo(cg.x*.5,9.,cg.y*.2+9.,2984.5))));
      c=mix(c,mix(vec3(.905,.900,.850),uBankLight.rgb,.45*uBankLight.w),by*alive*foam*(1.-smoothstep(.022,.045,px))*(1.-.45*smoothstep(.002,.014,px)));
    }
  }
  return c*(1.-vec3(.56,.52,.44)*pierHollow(q));
}
`;var Mt=.05,ut=800,$t=720,fe=-12,be=-20,{smoothstep:qt}=qo,ya=.34;function Di(i,t){return(t===2?.1:.16)*Math.sin(.38*i+t*2.1)+.05*Math.sin(i*1.05+.7)}function ba(i,t){return t===1?.34+.07*Math.sin(i*.5+1):t===2?.68+.09*Math.sin(.45*i+2):.52+.1*Math.sin(.42*i+.4)}var ee=1.75,ii=i=>(i-fe)/Mt-.5,si=i=>(i-be)/Mt-.5;function cu(i,t,e,n,s){let{a:o,b:c,u:r,v:a,len:l,s0:f}=i,d=o+l*r,h=c+l*a,p=Math.max(0,Math.floor(ii(Math.min(o,d)-ee))),m=Math.min(ut-1,Math.ceil(ii(Math.max(o,d)+ee))),v=Math.max(0,Math.floor(si(Math.min(c,h)-ee))),u=Math.min($t-1,Math.ceil(si(Math.max(c,h)+ee)));for(let g=v;g<=u;g++){let x=be+(g+.5)*Mt-c;for(let T=p,w=g*ut+p;T<=m;T++,w++){let S=fe+(T+.5)*Mt-o,b=Math.max(0,Math.min(l,S*r+x*a)),y=S-b*r,_=x-b*a,A=y*y+_*_;A>=t[w]||(t[w]===ee*ee&&s.push(w),t[w]=A,e[w]=x*r-S*a<0?-1:1,n[w]=f+b)}}}function _a(i,t,e,n,s){let o=Math.max(e,Math.min(n,i[t]));i[t]=Math.round(i[t]+(o-i[t])*s)}function lu(i,t,e,n,s,o,c){let r=e-Di(n,s),a=n*10,l=Math.min(c[0].length-1,Math.floor(a)),f=Math.min(c[0].length-1,l+1),d=c[r<0?0:1],h=d[l]+(d[f]-d[l])*(a-l)-Math.abs(r)+.038+.045*Math.sin(2.3*n+(r<0?1.7:4.1)+s)+.03*Math.sin(3.9*n+(r<0?0:2.6)),p=qt(n,0,.5)*(1-qt(n,o-2.4,o-.8))*(1-qt(Math.abs(e),1.35,1.7));if(p<=0)return;let m=qt(h,-.18,.33),v=qt(h,.12,.5),u=255*.66*m,g=255*.84*Math.sqrt(m);_a(i,2*t,u*(1-.22*v),u+255*.34*v,p),_a(i,2*t+1,g*(1-.1*v),g+255*(.16*v+.24*qt(h,-.6,-.1)*(1-m)),p)}function hu(i,t,e,n){let s=Math.ceil(e*10)+1,o=[new Float32Array(s),new Float32Array(s)],c=24,r=1.2/c;for(let a=0,l=0;a<s;a++){let f=Math.min(e-1e-4,a*.1);for(;l<t.length-1&&f>=t[l].s0+t[l].len;)l++;let d=t[l],h=f-d.s0,p=Di(f,n);for(let m=0;m<2;m++)for(let v=0;v<c;v++){let u=p+(m?1:-1)*(v+.5)*r,g=2*(Math.round(si(d.b+h*d.v+u*d.u))*ut+Math.round(ii(d.a+h*d.u-u*d.v)));.69*i[g]+.31*i[g+1]>255*ya&&(o[m][a]+=r)}}return o.map(a=>a.map((l,f)=>{let d=0,h=0;for(let p=-24;p<=24;p++){let m=Math.exp(-p*p/160);d+=m*a[Math.max(0,Math.min(s-1,f+p))],h+=m}return d/h}))}function fu(i,t){let e=new Float32Array(ut*$t).fill(ee*ee),n=new Float32Array(ut*$t),s=new Float32Array(ut*$t);for(let o of[0,2]){let c=0,r=t[o],a=[],l=r.slice(1).map(([d,h],p)=>{let[m,v]=r[p],u=Math.hypot(d-m,h-v),g=c;return c+=u,{a:m,b:v,u:(d-m)/u,v:(h-v)/u,len:u,s0:g}}),f=hu(i,l,c,o);for(let d of l)cu(d,e,n,s,a);for(let d of a){let h=Math.sqrt(e[d]);e[d]=ee*ee,(h<1.1||i[2*d+1])&&lu(i,d,n[d]*h,s[d],o,c,f)}}}function Yo(i){let t=367,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=new Float32Array(ut*$t*2);function s(h,p,m,v,u){let g=(h-fe)/Mt-.5,x=(p-be)/Mt-.5;for(let T=Math.max(0,Math.ceil(x-11));T<=Math.min($t-1,x+11);T++)for(let w=Math.max(0,Math.ceil(g-11));w<=Math.min(ut-1,g+11);w++){let S=(w-g)*Mt,b=(T-x)*Mt,y=S*m+b*v,_=b*m-S*v,A=1-y*y*20-_*_*64,R=1-y*y*3.45-_*_*5.4,D=2*(T*ut+w);A>0&&(n[D]+=u*A*A),R>0&&(n[D+1]+=u*R*R)}}for(let[h,p]of i.entries()){let m=0,v=p.slice(1).map(([x,T],w)=>{let[S,b]=p[w],y=x-S,_=T-b,A=Math.hypot(y,_);return m+=A,{x:S,z:b,u:y/A,v:_/A,start:m-A,end:m}}),u=[132,48,138][h],g=[4.3,3.1,1.35][h];for(let x=0;x<u;x++){let T=x%9===0,w=(e()+e()+e()-1.5)*.78+(T?(x%2?1:-1)*1.13:0),S=6.283*e(),b=.51+.21*e(),y=x%2?1:-1,_=0,A=m-e()**2*g;for(let R=e()*b;R<A;R+=b+.11*(e()-.5)){for(;R>v[_].end;)_++;let D=v[_],E=R-D.start,I=h===1?0:1-qt(R,.15,2.2),P=ba(R,h)+.3*I,M=w+.19*Math.sin(S+R*1.12)+.13*(e()-.5),L=Di(R,h)+P*M+y*(.068+.042*e()),C=D.x+E*D.u-L*D.v,N=D.z+E*D.v+L*D.u;s(C,N,D.u,D.v,(T?.72:1)*(1-qt(R,A-.85,A))),y=-y}}if(h===0){for(let[x,T,w]of[[3.2,1.6,1],[7.9,2.1,-1],[12.6,1.4,1],[17.5,1.9,-1],[22.8,1.5,1]])if(!(x+T>m-1))for(let S=0;S<16;S++){let b=0,y=S%2?1:-1,_=.1*(e()-.5);for(let A=x+.3*e();A<x+T;A+=.55+.1*e()){for(;A>v[b].end;)b++;let R=v[b],D=A-R.start,E=Math.sin(Math.PI*(A-x)/T),I=Di(A,h)+w*(.5*ba(A,h)+.12+.42*E+_)+y*.07;s(R.x+D*R.u-I*R.v,R.z+D*R.v+I*R.u,R.u,R.v,.34*E),y=-y}}}}let o=new Uint8Array(n.length);for(let h=0;h<n.length;h+=2)n[h+1]&&(o[h]=Math.round(255*(1-Math.exp(-.154*n[h]))),o[h+1]=Math.round(255*(1-Math.exp(-.027*n[h+1]))));fu(o,i);for(let h=Math.floor((11-be)/Mt);h<$t;h++){let p=be+(h+.5)*Mt;for(let m=Math.floor((9-fe)/Mt);m<(12-fe)/Mt;m++){let v=fe+(m+.5)*Mt,u=Us(v,p);if(!u)continue;let g=2*(h*ut+m);o[g]=Math.max(o[g],Math.round(255*.73*u)),o[g+1]=Math.max(o[g+1],Math.round(255*.84*Math.sqrt(u)))}}{let h=i[1],p=0,m=0;for(let v=1;v<h.length;v++)p+=Math.hypot(h[v][0]-h[v-1][0],h[v][1]-h[v-1][1]);for(let v=1;v<h.length;v++){let[u,g]=h[v-1],x=Math.hypot(h[v][0]-u,h[v][1]-g),T=(h[v][0]-u)/x,w=(h[v][1]-g)/x,S=(y,_,A)=>Math.max(0,Math.floor((Math.min(y,y+A*x)-1-_)/Mt)),b=(y,_,A,R)=>Math.min(R-1,Math.ceil((Math.max(y,y+A*x)+1-_)/Mt));for(let y=S(g,be,w);y<=b(g,be,w,$t);y++)for(let _=S(u,fe,T);_<=b(u,fe,T,ut);_++){let A=fe+(_+.5)*Mt-u,R=be+(y+.5)*Mt-g,D=Math.max(0,Math.min(x,A*T+R*w)),E=R*T-A*w,I=A*T+R*w-D,P=m+D,M=Math.hypot(E-Di(P,1),I),L=(1-qt(M,.04,.27+.05*Math.sin(P*.9+1)+.03*Math.sin(P*2.7)))*(1-qt(P,p-2.5,p-1.9));if(L<=0)continue;let C=2*(y*ut+_);o[C]=Math.max(o[C],Math.round(255*.66*L)),o[C+1]=Math.max(o[C+1],Math.round(255*.84*Math.sqrt(L)))}m+=x}}wa(i,(h,p)=>{o[2*h]=Math.max(o[2*h],Math.round(255*.66*p)),o[2*h+1]=Math.max(o[2*h+1],Math.round(255*.84*Math.sqrt(p)))}),n=null;let c=du(o,i),r=new Cn(c,ut,$t,Ri);r.minFilter=r.magFilter=Pn,r.needsUpdate=!0;let a=new Tn(fe,be,Mt*ut,Mt*$t);function l(h,p,m=0){let v=(h-fe)/Mt-.5,u=(p-be)/Mt-.5,g=Math.floor(v),x=Math.floor(u);if(g<0||x<0||g>=ut-1||x>=$t-1)return 0;let T=(x*ut+g)*2+m,w=T+2*ut;return((o[T]*(1-v+g)+o[T+2]*(v-g))*(1-u+x)+(o[w]*(1-v+g)+o[w+2]*(v-g))*(u-x))/255}function f(h,p){let m=Math.max(0,Math.min(ut-1.001,(h-fe)/Mt-.5)),v=Math.max(0,Math.min($t-1.001,(p-be)/Mt-.5)),u=Math.floor(m),g=Math.floor(v),x=4*(g*ut+u)+2,T=x+4*ut,w=m-u,S=v-g;return(((c[x]*(1-w)+c[x+4]*w)*(1-S)+(c[T]*(1-w)+c[T+4]*w)*S)/255-.5)*2*ts}function d(h){for(let p=1;p<$t-2;p++)for(let m=1,v=4*(p*ut+1)+2;m<ut-2;m++,v+=4){let u=c[v]-127.5,g=c[v+4]-127.5,x=c[v+4*ut]-127.5;if(u<0==g<0&&u<0==x<0)continue;let T=u<0!=g<0,w=T?u/(u-g):u/(u-x),S=fe+(m+.5+(T?w:0))*Mt,b=be+(p+.5+(T?0:w))*Mt,y=f(S+.05,b)-f(S-.05,b),_=f(S,b+.05)-f(S,b-.05),A=Math.hypot(y,_);A>.02&&h(S,b,y/A,_/A)}}return{texture:r,frame:a,sample:l,edge:f,rims:d}}var ts=.36,zs=(i,t)=>{let e=Math.imul(i,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function Ke(i,t){let e=Math.floor(i),n=Math.floor(t),s=qt(i-e,0,1),o=qt(t-n,0,1),c=(r,a,l)=>r+(a-r)*l;return c(c(zs(e,n),zs(e+1,n),s),c(zs(e,n+1),zs(e+1,n+1),s),o)}function du(i,t){let e=ut*$t,n=new Uint8Array(e),s=u=>.69*i[2*u]+.31*i[2*u+1]-255*ya;for(let u=0;u<e;u++)n[u]=s(u)>0?1:0;let o=new Uint8Array(e);for(let u=0;u<e;u++){if(!i[2*u+1]||o[u])continue;let g=n[u],x=[u];o[u]=1;let T=!1;for(let w=0;w<x.length;w++)for(let S of[-1,1,-ut,ut]){let b=x[w]+S;if(!(b<0||b>=e)){if(!i[2*b+1]){T=!0;continue}!o[b]&&n[b]===g&&(o[b]=1,x.push(b))}}if(x.length<(g?160:60)&&(g||!T))for(let w of x)n[w]=2+(g?0:1)}let c=Math.fround(ts+.3),r=Math.fround((c/Mt)**2),a=new Float32Array(e).fill(r),l=Math.ceil(c/Mt),f=u=>n[u]===1||n[u]===3,d=[];for(let u=2;u<$t-2;u++)for(let g=2,x=u*ut+2;g<ut-2;g++,x++)if(!(!i[2*x+1]&&!i[2*x+3]&&!i[2*(x+ut)+1]))for(let T of[1,ut]){if(f(x)===f(x+T))continue;let w=Math.abs(s(x)),S=Math.abs(s(x+T)),b=n[x]<2&&n[x+T]<2?w/Math.max(w+S,1e-6):.5,y=g+(T===1?b:0),_=u+(T===1?0:b);for(let A=Math.max(2,Math.ceil(_-l));A<=Math.min($t-3,_+l);A++){let R=(A-_)*(A-_),D=Math.sqrt(Math.max(0,l*l-R));for(let E=Math.max(2,Math.ceil(y-D)),I=A*ut+E;E<=Math.min(ut-3,y+D);E++,I++){let P=(E-y)*(E-y)+R;P<a[I]&&(a[I]===r&&d.push(I),a[I]=P)}}}for(let u=0;u<e;u++){let g=a[u]===r?c:Math.sqrt(a[u])*Mt;a[u]=f(u)?g:-g}let{ways:h,bench:p}=pu(t),m=a.slice();for(let u=0;u<2;u++)for(let[g,x,T]of[[a,m,1],[m,a,ut]])for(let w of d)x[w]=.375*g[w]+.25*(g[w-T]+g[w+T])+.0625*(g[w-2*T]+g[w+2*T]);for(let u of d)p[u]>-9&&(a[u]=.06*a[u]+.94*p[u]);for(let u of d){let g=fe+(u%ut+.5)*Mt,x=be+(Math.floor(u/ut)+.5)*Mt;Math.abs(a[u])<c-.02&&(a[u]+=(p[u]>-9?.55:1)*(.115*(Ke(g*1.55+3,x*1.55)-.5)+.085*(Ke(g*3.7,x*3.7+9)-.5)+.045*(Ke(g*7.3+5,x*7.3)-.5))-(p[u]>-9?.25:1)*(.045+.15*qt(Ke(g*.83+17,x*.83+5),.44,.7))-(p[u]>-9?.13:.05)*qt(Ke(g*1.9+31,x*1.9+11),.48,.86)+(p[u]>-9?.35:1)*(.05+.15*(Ke(g*.31+41,x*.31+7)-.5+.45*(Ke(g*.67+13,x*.67+29)-.5)))),p[u]>-9&&(a[u]=Math.max(a[u],p[u]-.045))}{let u=t[0],g=[];for(let x=1;x<u.length;x++){let[T,w]=u[x-1],[S,b]=u[x];Math.max(w,b)>7.9&&Math.min(w,b)<13.7&&g.push([T,w,S-T,b-w])}for(let x of d){let T=fe+(x%ut+.5)*Mt,w=be+(Math.floor(x/ut)+.5)*Mt;if(w<7.9||w>13.7||T<9.2||T>11.8)continue;let S=9;for(let[y,_,A,R]of g){let D=Math.max(0,Math.min(1,((T-y)*A+(w-_)*R)/(A*A+R*R)));S=Math.min(S,Math.hypot(T-y-A*D,w-_-R*D))}let b=qt(w,7.9,8.5)*(1-qt(w,13.3,13.7));b>0&&(a[x]=Math.max(a[x],(.26+.025*Math.sin(w*5.1)-S)*b-(1-b)*9))}}wa(t,(u,g,x,T)=>{a[u]=T?a[u]+(x-a[u])*T:Math.max(a[u],x)});let v=new Uint8Array(4*e);for(let u=0;u<e;u++)v[4*u]=i[2*u],v[4*u+1]=i[2*u+1],v[4*u+2]=Math.round(255*Math.max(0,Math.min(1,.5+a[u]/(2*ts)))),v[4*u+3]=h[u];return v}function wa(i,t){let e=(r,a,l,f,d)=>{for(let h=Math.ceil(si(l));h<=si(f);h++)for(let p=Math.ceil(ii(r));p<=ii(a);p++)d(h*ut+p,fe+(p+.5)*Mt,be+(h+.5)*Mt)};e(.9,4.6,-2.8,.1,(r,a,l)=>{let f=.6436*a-.7654*(l+1)-2.23,d=.7654*a+.6436*(l+1);if(d<1.02||d>3)return;let h=Math.min(.67-.33*qt(d,1.36,2.45)+.035*Math.sin(5.3*d+(f<0?1.2:4))-Math.abs(f),2.95-d);h>-.3&&t(r,qt(h,-.16,.16),h,0)});let n=i[2],s=0,o=n.reduce((r,[a,l],f)=>f?r+Math.hypot(a-n[f-1][0],l-n[f-1][1]):0,0),c=new Map;for(let r=1;r<n.length;r++){let[a,l]=n[r-1],f=Math.hypot(n[r][0]-a,n[r][1]-l),d=(n[r][0]-a)/f,h=(n[r][1]-l)/f;s+f>o-4.2&&e(Math.min(a,a+f*d)-1.1,Math.max(a,a+f*d)+1.1,Math.min(l,l+f*h)-1.1,Math.max(l,l+f*h)+1.1,(p,m,v)=>{let u=m-a,g=v-l,x=Math.max(0,Math.min(f,u*d+g*h)),T=Math.hypot(u-x*d,g-x*h),w=c.get(p);T<1.1&&!(w&&w[0]<=T)&&c.set(p,[T,s+x,g*d-u*h])}),s+=f}for(let[r,[a,l,f]]of c){let d=qt(l,o-4,o-3);if(d>0){let h=.37+.03*Math.sin(2.1*l)+.02*Math.sin(5.3*l+(f<0?1:3))-a;t(r,d*qt(h,-.16,.16),h,d)}}}var uu=(i,t)=>(.245+.055*Math.sin(i*.9+1)+.02*Math.sin(i*2.7))*(1-.54*qt(i,t-10,t-3.6));function pu(i){let t=new Float32Array(ut*$t).fill(ee*ee),e=new Uint8Array(ut*$t),n=new Float32Array(ut*$t).fill(-10),s=new Float32Array(2*ut*$t);for(let[o,c]of i.entries()){let r=0,a=c.reduce((l,[f,d],h)=>h?l+Math.hypot(f-c[h-1][0],d-c[h-1][1]):0,0);for(let l=1;l<c.length;l++){let[f,d]=c[l-1],h=Math.hypot(c[l][0]-f,c[l][1]-d),p=(c[l][0]-f)/h,m=(c[l][1]-d)/h,v=f+h*p,u=d+h*m,g=[p*p-m*m,2*p*m],x=Math.max(0,Math.floor(ii(Math.min(f,v)-ee))),T=Math.min(ut-1,Math.ceil(ii(Math.max(f,v)+ee))),w=Math.max(0,Math.floor(si(Math.min(d,u)-ee))),S=Math.min($t-1,Math.ceil(si(Math.max(d,u)+ee)));for(let b=w;b<=S;b++)for(let y=x,_=b*ut+x;y<=T;y++,_++){let A=fe+(y+.5)*Mt-f,R=be+(b+.5)*Mt-d,D=Math.max(0,Math.min(h,A*p+R*m)),E=(A-D*p)**2+(R-D*m)**2;if(E<ee*ee){let I=((1-E/(ee*ee))/(E+.03))**2*(o===1?qt(r+D,.3,2.8):1);s[2*_]+=I*g[0],s[2*_+1]+=I*g[1]}if(E<t[_]){t[_]=E;let I=r+D;n[_]=o===1&&I>.9?uu(I,a)-Math.hypot(R*p-A*m-Di(I,1),A*p+R*m-D+Math.max(0,I-a+2.6)):-10}}r+=h}}for(let o=0;o<e.length;o++)(s[2*o]||s[2*o+1])&&(e[o]=Math.round((.5*Math.atan2(s[2*o+1],s[2*o])/Math.PI+1)%1*255));return{ways:e,bench:n}}Ct();var Ma=`
#ifndef GARDEN_BRUSH
#define GARDEN_BRUSH
uniform sampler2D uGardenBrush;
#endif
`;Ct();var Os=(i,t,e)=>{let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1274126177)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},Bs=(i,t,e)=>{let n=Math.floor(i),s=Math.floor(t),o=i-n,c=t-s,r=o*o*(3-2*o),a=c*c*(3-2*c),l=(f,d,h)=>f+(d-f)*h;return l(l(Os(n,s,e),Os(n+1,s,e),r),l(Os(n,s+1,e),Os(n+1,s+1,e),r),a)};function Ko(i,t){let e=.7*Bs(.16*i+.077*t,.16*t-.077*i,1)+.22*Bs(.61*i-.34*t,.61*t+.34*i,2)+.08*Bs(.9*i+1.25*t,.9*t-1.25*i,3);return[Math.min(1,Math.max(0,(e-.5)*1.8+.5)),Bs(.31*i-.2*t,.31*t+.2*i,4)]}var Ii=[25.7,-.95,3.85],Sa=[[24.14,-1.56,.13],[24.47,-1.93,.1],[24.33,-1.27,.08],[24.66,-1.58,.07],[23.93,-1.97,.06],[23.72,.12,.1],[23.9,-.05,.08],[23.5,-.05,.06],[23.92,.31,.05],[25.02,1.02,.09],[24.86,.9,.07],[25.27,.86,.05]],Aa={r:Ii[2]+.2+.12+.01,slope:1.7*(1-.62)-.01};function mu(i,t){let e=i-Ii[0],n=t-Ii[1],s=(.8*e+.6*n)/1.9,o=.8*n-.6*e,c=Math.atan2(o,s),r=(p,m,v)=>v*Math.exp(-(((c-p)/m)**2)),a=Ii[2]+.2*Math.sin(7*c+.4)+.12*Math.sin(13*c+2)-r(1.62,.2,1.05)-r(.72,.34,.85)-r(2.8,.22,.8),l=Math.hypot(s,o)-a,f=-1/0;for(let p=0;p<Sa.length;p++){let[m,v,u]=Sa[p],g=i-m,x=t-v;f=Math.max(f,u*(1+.18*Math.sin(3*Math.atan2(x,g)+2*p))-Math.hypot(g,x))}let d=Math.min(1,r(1.62,.2,1)+r(.72,.34,1)+r(2.8,.22,1)),h=1.7*(1-.62*d);return Math.max(h*l,.75*f)}function Jo(i,t){let e=.866*i+.5*t,n=.866*t-.5*i,s=n+1.5*Math.sin(.13*e+.6)+.5*Math.sin(.41*e+.25*n),o=Math.round(s/8.4),c=Math.abs(s-8.4*o),r=Math.min(1.5,c-1.7-.62*Math.sin(.17*e+2.1*o+.9)),a=i-Ii[0],l=t-Ii[1],f=Math.hypot((.8*a+.6*l)/1.9,.8*l-.6*a)-Aa.r;return .5+.5*Math.max(-1.5,f>0&&Aa.slope*f>r+1e-6?r:Math.min(r,mu(i,t)))}function Vs(i,t){let e=Math.min(1,Math.max(0,(Jo(i,t)-.4)/.2));return e*e*(3-2*e)}var Gt=2.25;function Ea(i,t){return .215*(.7+.5*Ko(i,t)[0])*(.85+.15*Vs(i,t))}var Ta=1.02;Gs();var Ws=1.25,Qo=.307;Ct();var xu=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],vu=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),tr=new Set(xu.filter(i=>!vu.has(i))),bu=[...tr].map(i=>{let t="LOOK_"+i.toUpperCase();return`#ifndef ${t}
#define ${t}
#endif
`}).join("");Ct();Ct();var{sin:Zm,cos:Qm,PI:_u,abs:t1,min:e1,max:n1}=Math;var i1=_u*2;var Ra=`
float bnHash(vec2 p){ vec3 q=fract(p.xyx*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float bnNoise(vec2 p){ vec2 i=floor(p),u=fract(p); u=u*u*(3.-2.*u); return mix(mix(bnHash(i),bnHash(i+vec2(1.,0.)),u.x),mix(bnHash(i+vec2(0.,1.)),bnHash(i+1.),u.x),u.y); }
`;var{sin:l1,cos:h1,tan:f1,abs:d1,min:u1,max:p1}=Math;var m1=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([i,t])=>({y:-.1575,z:i,w:t,t:.0605,l:1.0776})),g1=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((i,t)=>({...i,l:1.063-.004*t}));var ne={at:[26.8,-2.3],along:[.789,.615],front:[-.615,.789],feet:[[-.8925,-.208],[.8925,-.208],[-.8925,.514],[.8925,.514]],scuff:{z:.92,along:.62,front:.24}},yu=.45,wu=.66;var nn=i=>i.toFixed(4),Ca=`
float benchWear(vec2 p){
  vec2 d=p-vec2(${ne.at.map(nn)}); vec2 q=vec2(dot(d,vec2(${ne.along.map(nn)})),dot(d,vec2(${ne.front.map(nn)})));
  float w=0.;${ne.feet.map(([i,t])=>` w=max(w,${nn(yu)}*(1.-smoothstep(.05,.13,length(q-vec2(${nn(i)},${nn(t)})))));`).join("")}
  return max(w,${nn(wu)}*(1.-smoothstep(.35,1.,length(vec2(q.x/${nn(ne.scuff.along)},(q.y-${nn(ne.scuff.z)})/${nn(ne.scuff.front)})))));
}
`;var x1=Ra+`

float bnCut(float at,float v){ float w=max(fwidth(v)*.75,.006); return smoothstep(at-w,at+w,v); }
vec3 benchOak(vec4 o,vec4 h,vec3 n,float sun){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz));
  if(id>89.5){

    float rust=smoothstep(.42,.70,bnNoise(vec2(cos(o.z),sin(o.z))*o.y*160.+id*7.)),rim=smoothstep(.0165,.0195,o.y),rr=clamp(o.y/.0185,0.,1.);
    float lit=smoothstep(-.15,.95,dot(normalize(n),normalize(vec3(.45,.80,.35))));
    vec3 c=mix(vec3(.170,.162,.152),vec3(.185,.118,.080),.55*rust); c*=.46+.95*lit;

    vec2 ra=vec2(cos(o.z),sin(o.z))*o.y; float bloom=smoothstep(.52,.70,.6*bnNoise(ra*95.+id*3.)+.4*bnNoise(ra*310.+id)+.20*smoothstep(.60,1.,rr)-.10);
    c=mix(c,vec3(.180,.112,.074)*(.62+.70*lit),bloom*.80);

    float pit=smoothstep(.66,.80,bnNoise(ra*900.+id*5.))*(1.-smoothstep(.0012,.0030,px)); c*=1.-.45*pit;
    return mix(c,vec3(.040,.026,.016),.55*rim);
  }
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0015,.0045,endd),arris=max(h.x-abs(o.y),h.y-abs(o.z)); arris=min(arris,max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));



  float slat_=step(3.5,id)*step(id,6.5);
  vec2 heart=mix(h.xy*vec2((own.x-.5)*2.2,own.y>.5?1.3+own.x:-1.3-own.x),h.xy*vec2((own.x-.5)*1.2,-2.5-.6*own.x),slat_),q=o.yz-heart-.014*vec2(bnNoise(vec2(o.x*1.9+id,1.))-.5,bnNoise(vec2(o.x*1.6,id+4.))-.5);
  float r=length(q),space=(.0125+.0050*own.y)*(1.-.52*slat_),turn=r/space+1.1*bnNoise(vec2(r*55.,id*3.))+.5*bnNoise(vec2(o.x*2.3,r*30.+id)),ring=pow(.5+.5*sin(6.2832*turn),2.2)*(1.-smoothstep(.30,.95,fwidth(turn)));


  float twd=max(fwidth(turn),1e-4),tfr=fract(turn+.5*bnNoise(vec2(o.x*1.3,id*2.))),band=(1.-smoothstep(.27-.7*twd,.27+.7*twd,tfr))*smoothstep(-.7*twd,.7*twd,tfr-.01)*(1.-smoothstep(.22,.60,twd));
  float s=o.y+o.z*1.37+id*.37,coarse=smoothstep(.20,.80,bnNoise(vec2(o.x*2.6+id*5.,s*33.))),fibre=bnNoise(vec2(o.x*8.5,s*135.)),broad=bnNoise(vec2(o.x*1.1+id*2.,s*13.)); coarse=mix(coarse,.5,end); fibre=mix(fibre,bnNoise(o.yz*340.+id),end); broad=mix(broad,.6,end);


  float pull=.60*bnNoise(vec2(o.x*.75+id*5.,s*44.))+.40*bnNoise(vec2(o.x*1.9+id*2.,s*104.)),close=1.-smoothstep(.0028,.0095,length(fwidth(o.yz))),grain=.5+.5*sin(6.2832*turn);
  float laid=mix(mix(mix(.62,1.,bnCut(.43,pull)),1.42,bnCut(.58,pull)),1.08,.50*slat_);
  laid=mix(laid,1.06,.34*close*step(id,6.5)*(1.-slat_));
  laid=mix(laid,1.04,.62*step(id,6.5));
  float cutEnd=mix(mix(.74,1.04,bnCut(.34,grain)),1.26,bnCut(.80,grain)*bnCut(.45,bnNoise(o.yz*38.+id))); laid=mix(laid,cutEnd,end);
  vec3 c=mix(vec3(.098,.0600,.0325),vec3(.152,.0920,.0400),sun),drawn=c*laid*.88*mix(vec3(.96,.98,1.08),vec3(1.05,1.,.92),bnCut(.43,pull));
  c*=.66+.36*coarse+.34*mix(broad,.5,.75*step(id,6.5));
  c=mix(c,c*vec3(1.16,.96,.78),smoothstep(.45,.85,bnNoise(vec2(o.x*.9+id*3.,s*7.))));
  c=mix(c,drawn,close);

  float lane=s*31.+.45*bnNoise(vec2(o.x*3.1,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),at=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.34*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-at));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/31.,w=.0017*gone; c*=1.-.80*step(.66,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0006+px*.8,slit))/(1.+px*140.);
  if(end>.01){ vec3 e=c*1.12; float a=atan(q.y,q.x); for(int k=0;k<5;k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=.0014*smoothstep(.0,.05,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-.70*(1.-smoothstep(open_,open_+.0006+px*.7,off))*step(.35,bnNoise(vec2(r*17.,f*9.+id))); } e*=.80+.34*bnNoise(o.yz*210.+id); c=mix(c,mix(e,drawn*min(vec3(1.),e/max(c*1.12,vec3(.0001))),close*.75),end); }

  float open=smoothstep(.30,.85,n.y),silver=mix(smoothstep(.40,.76,fibre*.5+coarse*.5),.85*bnCut(.52,.6*pull+.4*bnNoise(vec2(o.x*1.7+id,s*49.))),close)*(.26+.50*open)*(1.-.60*close);
  c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(1.42,1.34,1.22),silver*.62);


  float sky_=smoothstep(.55,.92,n.y)*(1.-end),gr=dot(c,vec3(.3,.6,.1)),ends_=smoothstep(.35,.90,abs(o.x)/max(h.z,.01));
  float bd_=step(id,6.5); vec3 grey=vec3(.372,.352,.318)*(.80+(.26-.12*slat_-.13*bd_*(1.-slat_))*coarse+.06*slat_+.065*bd_*(1.-slat_)+.22*(fibre-.5)+(.10-.06*bd_)*(broad-.5))*(1.-.30*ring)*mix(vec3(1.),vec3(.80,.66,.52),1.-bnCut(.40,pull));
  c=mix(c,grey,sky_*(.58+.20*mix(smoothstep(.35,.65,broad),.5,.75*bd_)+.14*ends_));
  c=mix(c,grey*.92,(1.-sky_)*(1.-end)*smoothstep(-.35,.15,n.y)*(.40+.18*sun)*(.75+.5*smoothstep(.35,.65,broad)));

  if(n.y>.5&&ends_>.01&&!(id<3.5&&abs(o.y)/h.x>.55&&(id<2.5||o.y<0.)&&n.y<.9)){      /* (none on a face down into a joint) */ vec2 lp=vec2(o.x/.046,(o.y+id*.37)/.030); vec2 lc=floor(lp); float lh=bnHash(lc+id*1.3),la=atan(fract(lp.y)-.5,fract(lp.x)-.5);
    vec2 ld=(fract(lp)-.5-(vec2(bnHash(lc+7.1),bnHash(lc+3.3))-.5)*.30)*vec2(.046,.030); float rr=.0060+.0075*bnHash(lc+11.),lobe=rr*(1.+.07*sin(la*5.+lh*20.)+.05*sin(la*11.+lh*7.)+.10*(bnNoise(ld*700.+lc)-.5)),dl=length(ld);
    float cr=step(1.-.50*smoothstep(.78,.97,abs(o.x)/max(h.z,.01)),lh)*(1.-smoothstep(lobe-.0006-px*.6,lobe+px*.6,dl))*(1.-end);
    vec3 lic=mix(vec3(.380,.410,.330),vec3(.480,.505,.420),smoothstep(lobe*.45,lobe,dl))*(.92+.16*bnNoise(ld*1400.)); lic*=1.-.55*step(.82,bnHash(floor(ld*900.)+lc))*(1.-smoothstep(0.,lobe*.6,dl));
    float far_=1.-smoothstep(.0012,.0040,px); c=mix(c,lic,cr*.78*far_); c=mix(c,mix(c,vec3(.44,.46,.40),.22),sky_*ends_*(1.-far_)*.6); }
  float rub=1.-smoothstep(.0035,.0130+.011*bnNoise(vec2(o.x*13.,s*9.+id)),arris),bare=.30+.70*smoothstep(.20,.80,bnNoise(vec2(o.x*4.5+id*9.,s*4.))+.10*(coarse-.5));

  rub*=.25+.75*smoothstep(.80,.98,h.w);

  float gapSide=id<2.5?1.:id<3.5?step(o.y,0.):0.,gapF=gapSide*smoothstep(.50,.62,abs(o.y)/h.x)*(1.-smoothstep(.78,.94,n.y));      /* (over the rounded edge as well: its honey had been the pale line) */
  rub*=1.-gapF;
  c=mix(c,vec3(.318,.222,.108)*(.72+.40*coarse+.24*(fibre-.5)),rub*bare*mix(.84,.84*bnCut(.42,rub*bare+.25*(pull-.5)),close));
  c=mix(c,c*vec3(.90,.86,.82)*mix(.92,.60,smoothstep(.70,.05,n.y)),gapF);



  if(id<3.5&&n.y>.5){ float dl=abs(o.x)-.872,du=id>2.5?min(abs(o.y+.048),abs(o.y-.046)):abs(o.y),r=length(vec2(dl*.42,du))+.006*(bnNoise(o.xy*60.)-.5),spread=.040+.012*bnNoise(vec2(o.x*7.,id));
    float stain=1.-smoothstep(spread*.55,spread,r),edge=stain*smoothstep(spread*.35,spread*.85,r); c=mix(c,c*vec3(.52,.50,.53),.58*stain); c=mix(c,vec3(.250,.128,.060),.62*edge); float bleed=(1.-smoothstep(.012,.028,length(vec2(dl*.55,du))))*smoothstep(.0105,.0135,length(vec2(dl,du))); c=mix(c,vec3(.200,.098,.042),.55*bleed); }

  c=mix(c,c*vec3(.66,.60,.54),.75*end);
  float worn_=0.;
  if(id<3.5){ float place=(1.-smoothstep(.60,.96,abs(o.x)))*(.64+.36*exp(-pow((abs(o.x)-.46)/.22,2.))),board=id>2.5?1.:id>1.5?.78:.46,front=id>2.5?.62+.38*smoothstep(-h.x,h.x*.8,o.y):1.;
    float sat=place*board*front*smoothstep(.55,.90,n.y); worn_=smoothstep(.08,.70,sat);

    float g_=dot(c,vec3(.3,.6,.1)); c=mix(c,mix(c,vec3(g_)*vec3(1.56,1.44,1.24)+vec3(.044,.034,.018),.55),worn_); }


  if(end<.99){ float fr=fract(turn),fw=max(fwidth(turn),1e-4),dm=min(fr,1.-fr)*px/fw*(1.+.5*(bnNoise(vec2(o.x*5.,turn))-.5)),      /* (how far from the ring's edge in metres: a line a millimetre wide however shallow the face cuts the ring; measured in rings, a flat-sawn top had drawn it a finger wide and soft) */
      seatB=step(id,3.5),lw=.00045+.00030*slat_+.00040*seatB,late=1.-smoothstep(lw,lw+px*.9,dm),keep=(1.-smoothstep(.22,.50,fw))*mix(1.,smoothstep(6.,22.,fw/max(px,1e-6)),slat_);      /* (and on a slat none where its face runs along a ring, the rings spread wide: there a line had drawn the ring's outline, an eye) */
    c*=1.-(.50+.12*slat_+.10*seatB)*late*keep*(1.-end)*(1.-.45*worn_);

    float side2=sign(fr-.5)*sign(dot(n,normalize(vec3(.45,.80,.35)))+.2),lip=(1.-smoothstep(.0012,.0012+px*1.2,dm))*(1.-late);
    c*=1.+.16*side2*lip*keep*(1.-end)*(1.-.55*worn_); }


  if(id<6.5){ float fb=1.-smoothstep(.22,.60,twd); c*=1.-(.30+.10*slat_)*(band-.27*fb)*(1.-end)*(1.-.45*worn_); }


  if(id<6.5&&end<.5&&((id<3.5&&n.y>.6)||(slat_>.5&&o.z>h.y-.003))){ float ln=o.y/.0085+id*.71,lc3=floor(ln),hk=bnHash(vec2(lc3,id*1.3+.2)),cx=(bnHash(vec2(lc3+5.,id))*2.-1.)*h.z*.80,hl=.075+.225*bnHash(vec2(lc3+9.,id+1.)),
      tt=(o.x-cx)/hl,wd=.0014*pow(max(0.,1.-tt*tt),.6)*step(.70,hk),ctr=(lc3+.5+.30*(bnNoise(vec2(o.x*5.5,lc3+id*3.))-.5))*.0085,dd=abs(o.y+id*.71*.0085-ctr);
    c=mix(c,vec3(.060,.048,.038),.86*(1.-smoothstep(wd,wd+px*.8+.0001,dd))*step(.00004,wd)*(1.-.5*worn_)); }

  if(id<6.5){ float toEnd=h.z-abs(o.x),lane2=(o.y+o.z*.6)*38.+id*3.1,cl=floor(lane2),side_=step(0.,o.x),hh=bnHash(vec2(cl,id+side_*7.)),len=.025+.10*bnHash(vec2(cl+3.,id+side_)),
      wob=(fract(lane2)-.5-.22*(bnNoise(vec2(o.x*9.,cl))-.5))/38.,open_=.0017*(1.-smoothstep(0.,len*1.5,toEnd))*step(.42,hh),aa=px*.7+.0002;      /* (V1090: wider and longer, more of them: at a metre they had not read) */
    c*=1.-.80*(1.-smoothstep(open_,open_+aa,abs(wob)))*step(.00005,open_)*(1.-end);

    vec2 qa=o.yz-heart; float ang=atan(qa.y,qa.x)/6.2832*7.+id*1.7+side_*3.3,ca=floor(ang),hc=bnHash(vec2(ca,id+side_*5.)),ad=abs(fract(ang)-.5-.25*(bnNoise(vec2(length(qa)*60.,ca))-.5))*length(qa)*6.2832/7.;
    float rimw=smoothstep(.35,1.,length(qa)/max(length(heart)+max(h.x,h.y),.01)),wc=.0009*rimw*step(.45,hc);
    c*=1.-.78*end*(1.-smoothstep(wc,wc+px*.8+.0002,ad))*step(.00005,wc); }

  float open2=smoothstep(.80,.98,h.w),edge2=1.-smoothstep(.0015,.0095,arris);
  c=mix(c,c*1.26+vec3(.018,.016,.012),edge2*open2*(.35+.35*smoothstep(.3,.7,bnNoise(vec2(o.x*4.1+id,s*3.))))*(1.-.6*end)*smoothstep(-.3,.3,n.y+.4));

  c=mix(c,c*vec3(.56,.52,.48),(1.-smoothstep(.0020,.0110,arris))*(1.-open2)*(1.-end));

  if(id>3.5&&id<6.5&&o.z>h.y-.003){ float dl=abs(o.x)-.8797,yb=id<5.5?(abs(o.y-.055)<abs(o.y+.055)?.055:-.055):0.,dy=o.y-yb,r=length(vec2(dl,dy))+.004*(bnNoise(o.xy*70.)-.5);
    float spread=.024+.006*bnNoise(vec2(o.x*7.,id)),halo=(1.-smoothstep(spread*.55,spread,r))*smoothstep(.0150,.0185,r); c=mix(c,c*vec3(.62,.56,.52),.45*halo);
    float run=-dy-.016,wide=.0045*(1.-smoothstep(0.,.10,run))+.0008,wander_=dl-.0025*(bnNoise(vec2(o.y*30.,id))-.5),streak=step(0.,run)*(1.-smoothstep(wide*.5,wide,abs(wander_)))*(1.-smoothstep(.02,.11,run));
    c=mix(c,c*vec3(.70,.55,.44),.55*streak); }


  if(id>10.5&&id<14.5){ float up=h.z-o.x+.022*(bnNoise(vec2(o.y*40.+o.z*40.,id))-.5),damp=1.-smoothstep(.13,.30,up),tide=damp*smoothstep(.20,.29,up);
    c=mix(c,c*vec3(.50,.50,.42)+vec3(.006,.010,.002),.85*damp); c*=1.-.18*tide; c*=1.-.30*(1.-smoothstep(.04,.16,up)); }
  float low=smoothstep(-.60,-1.02,(id>10.5&&id<14.5)?-.23-(o.x+h.z)*.92:0.),moss=smoothstep(.46,.72,bnNoise(vec2(o.x*21.,s*17.))*.6+bnNoise(vec2(o.x*70.,s*61.))*.4+.22*low+.10*(1.-h.w));
  c=mix(c,vec3(.090,.098,.030)*(.7+.6*fibre),moss*(.10*(1.-close)+.52*low+.30*(1.-h.w)));
  return c*mix(.34,1.,smoothstep(.2,1.,h.w));
}


float benchEdge(vec4 o,vec4 h){
  float id=floor(o.w+.5); if(id>16.5||h.w<.5)return 0.;
  float px=length(fwidth(o.xyz)),w=max(.0095,px*.62),top=id<3.5?h.y+o.z:id<6.5?h.x-o.y:9.,side=id<6.5?h.z-o.x:h.x-o.y;
  if(id>6.5&&id<8.5&&o.z<.02)side=9.;
  float broken=.35+.65*smoothstep(.20,.80,bnNoise(vec2(o.x*3.1+id*7.,id*3.1+o.y*4.))),far=smoothstep(.004,.030,px);
  float v=id<6.5?w:min(w,h.x*.62);
  float joint=(id<2.5?1.:id<3.5?step(o.y,0.):0.)*smoothstep(.50,.62,abs(o.y)/h.x);
  return (1.-joint)*max(1.-smoothstep(w*.45,w,top),.85*(1.-smoothstep(v*.45,v,side)))*mix(broken*(1.-smoothstep(.006,.019,min(max(h.x-abs(o.y),h.y-abs(o.z)),max(h.z-abs(o.x),min(h.x-abs(o.y),h.y-abs(o.z)))))),.68,far);
}
`;var Fi=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],Pa=[3.215,3.375],Ni=[3.24,3.296],Mu=.112;var Le=i=>i.toFixed(4),La=({foot:i,lean:t})=>`vec2(${Le(i[0])}, ${Le(i[2])}) + vec2(${Le(t[0])}, ${Le(t[1])}) * (p.y - ${Le(i[1])})`,b1=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 p) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${La(Fi[1])} : ${La(Fi[0])}); float r = length(d), up = p.y - (second > .5 ? ${Le(Fi[1].ground)} : ${Le(Fi[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${Le(Mu)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${Le(Pa[0])}, p.y) * step(p.y, ${Le(Pa[1])}) * smoothstep(.081, .085, r);
  if (inLash > .5) {
    float lay = sin((turn * 44. + p.y * 58.) * 6.2831853), seen = 1. - smoothstep(.0022, .0060, px);
    return c * vec3(.965, .92, .84) * (1. + seen * (.20 * lay - .10));
  }

  float h = p.y + second * 3.7, sway = wRound(vec2(turn * 4., h * 1.3), 4.), t = turn + .012 * (sway - .5), dab = .66 * wRound(vec2(t * 15., h * 2.1), 15.) + .34 * wRound(vec2(t * 34., h * 4.6 + 9.), 34.), hair = mix(.5, wRound(vec2(t * 96., h * 9.), 96.), 1. - smoothstep(.0012, .0045, px));
  float t2 = t + .013; vec2 out_ = d / max(r, .001); float edge = .66 * wRound(vec2(t2 * 15., h * 2.1), 15.) + .34 * wRound(vec2(t2 * 34., h * 4.6 + 9.), 34.) - dab, faces = dot(out_, vec2(.866, .500));
  float soft = .012 + 8. * px, cleft = 1. - smoothstep(.375 - soft, .375 + soft, dab), pale = smoothstep(.54 - 2. * soft, .54 + 2. * soft, dab);
  vec3 k = c; float lum = dot(k, vec3(.3, .55, .15));
  k = mix(k * vec3(.80, .66, .52), vec3(lum) * vec3(.98, .90, .78), .22 + .34 * pale + .30 * (sway - .3)); k *= mix(.82, 1.17, pale) * (1. + .16 * (hair - .5)); k = mix(k, k * vec3(.46, .40, .46), .80 * cleft);
  k *= 1. + clamp(2.6 * edge * dot(vec2(-out_.y, out_.x), vec2(.866, .500)), -.20, .24); k *= mix(vec3(.76, .79, .92), vec3(1.12, 1.03, .90), smoothstep(-.45, .65, faces));
  k *= 1. - .42 * exp(-max(${Le(Ni[0])} - p.y, 0.) / .016) * step(p.y, ${Le((Ni[0]+Ni[1])/2)}) - .20 * exp(-max(p.y - ${Le(Ni[1])}, 0.) / .007) * step(${Le((Ni[0]+Ni[1])/2)}, p.y);
  k = mix(k, vec3(lum) * vec3(1.42, 1.22, .94), .62 * smoothstep(3.40, 3.56, p.y + .10 * (dab - .5)));

  float g1 = wRound(vec2(t * 26. + .8 * sway, h * 1.7 + 5.), 26.), g2 = wRound(vec2(t * 58., h * 2.9 + 21.), 58.), fine = 1. - smoothstep(.0016, .0052, px), wide = max(.0007, .55 * px);
  float s1 = abs(fract(g1 * 3.) - .5) * .0072, s2 = abs(g2 - .5) * .0100, ink = max(1. - smoothstep(wide * .5, wide * 1.7, s1), .75 * (1. - smoothstep(wide * .5, wide * 1.6, s2)));
  k *= 1. - .30 * fine * ink * (.45 + .55 * smoothstep(.25, .6, wRound(vec2(t * 9., h * 5.), 9.))); k *= 1. + .13 * fine * smoothstep(.62, .80, g2) * pale;

  float col = floor(round_ * 9.), row = floor(p.y / .83 + .5 * mod(col, 2.)); vec2 id = vec2(col + 11. * second, row);
  float some = wHash(id + 3.1), where = wHash(id + 7.7), len = .13 + .24 * wHash(id + 1.3), along = fract(p.y / .83 + .5 * mod(col, 2.)), taper = clamp(1. - abs(along - .5) / len, 0., 1.);
  float off = ((fract(round_ * 9.) - .28 - .44 * where) / 9. + .0040 * sin(p.y * 19. + 40. * some)) * 6.2831853 * .078, half_ = .0034 * sqrt(taper) * step(.42, some);
  float w = max(px * .7, .0004), split = (1. - smoothstep(half_ - w, half_ + w, abs(off))) * step(.0003, half_) * min(1., half_ / w), lip = (1. - smoothstep(0., .003 + w, abs(off - half_ - .002))) * step(.0003, half_);
  k *= 1. + .16 * lip; k *= 1. - .74 * split;

  float lee = smoothstep(-.1, .9, dot(d / max(r, .001), normalize(vec2(-.55, -.83)))), patch_ = .62 * wRound(vec2(turn * 7., h * 9.), 7.) + .22 * wRound(vec2(turn * 21., h * 26.), 21.);
  float damp = 1. - smoothstep(.10, .62, up + .20 * (sway - .5) + .10 * (patch_ - .4)); k *= mix(vec3(1.), vec3(.36, .36, .28), damp);
  k = mix(k, vec3(.060, .078, .018) * (.6 + 1.1 * patch_), .75 * damp * smoothstep(.34, .60, patch_ + .18 * lee));

  float top_ = smoothstep(.70, .90, abs(normalize(cross(dx, dy)).y)) * step(3.3, p.y);
  float ring = .5 + .5 * sin(r * 460. + 2. * sin(turn * 6.2831853 * 3.)), ray = smoothstep(.93, .99, cos(turn * 6.2831853 * 5. + 9. * r)) * smoothstep(.006, .03, r);
  k = mix(k, vec3(lum) * vec3(.74, .69, .60) * (1. + (.26 * ring - .13) * (1. - smoothstep(.0012, .003, px))) * (1. - .6 * ray), top_);
  return clamp(k, 0., 1.);
}
`;Ct();er();async function es(i,t="",e=1/0,n=s=>new Promise(o=>setTimeout(o,1e3*s))){for(let s=2,o=1;;o++,s=Math.min(60,2*s)){try{return await i()}catch(c){if(o>=e)throw c;o===1&&console.warn(`${t||"a file"} did not come, and is asked for again`,c)}await n(s)}}Gs();var mn={x:42.45,z:-12.6},T1={x0:mn.x-4.5,x1:mn.x+9.5,z0:mn.z-12,z1:mn.z+12},Da=De.log.len/2,ki={f:.42,r:.32,w:.28},nr={f:2.6,r:.15,w:.45},ir=i=>`vec2(${i.f.toFixed(3)}, ${i.r.toFixed(3)})`,R1=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${mn.x.toFixed(3)}, ${mn.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Da).toFixed(3)}), vec2(0.0, ${Da.toFixed(3)})) - ${(De.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${ir(Dn.creel)}), dKit = length(q - ${ir(Dn.kit)});
  float dPath = stationSeg(q, vec2(${ki.f}, 0.0), vec2(${nr.f}, ${nr.r})) - ${nr.w};
  vec2 rug = abs(q - ${ir(qs)}) - vec2(${qs.halfF}, ${qs.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${ki.f}, ${-ki.r}), vec2(${ki.f}, ${ki.r})) - ${ki.w},
              min(dRug,min(dCreel - ${(De.creel.w/2+.02).toFixed(3)}, dKit - ${(De.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`;er();var Su=[{at:[[4.3,-.45],[5.55,-3.2],[7.4,-6.15],[9.05,-7.55]],half:.42,most:.54},{at:[[9.26,-7.75],[11.4,-7.32],[13.58,-6.88]],half:.5,most:.48},{at:[[23.3,-.45],[25.05,-1.3],[26.15,-1.58]],half:.42,most:.54}],yt=i=>i.toFixed(3),Au=([i,t])=>`d_=min(d_,trailSeg(q_,vec2(${yt(i[0])},${yt(i[1])}),vec2(${yt(t[0])},${yt(t[1])})));`,Eu=({at:i,half:t,most:e})=>{let n=i.slice(1).map((c,r)=>Au([i[r],c])).join(""),s=i[0],o=i[i.length-1];return`  { float d_=1e3;${n} float e_=min(length(p-vec2(${yt(s[0])},${yt(s[1])})),length(p-vec2(${yt(o[0])},${yt(o[1])})));
    float w_=${yt(t)}*(.70+.60*gpNoise(p*.70+17.)); float c_=1.-smoothstep(0.,w_,d_+.06*(gpNoise(p*8.5+3.)-.5));
    w=max(w,${yt(e)}*c_*smoothstep(.05,1.,e_)*(.32+.68*smoothstep(.28,.70,gpNoise(p*.95+11.)+.35*(gpNoise(p*2.8+4.)-.5)))); }`},Na=Ca+`
float trailSeg(vec2 p,vec2 a,vec2 b){ vec2 ab=b-a; float t=clamp(dot(p-a,ab)/dot(ab,ab),0.,1.); return length(p-a-ab*t); }
float lawnWear(vec2 p){
  float w=benchWear(p);
  { vec2 d_=p-vec2(${ne.at.map(yt)}), r_=vec2(dot(d_,vec2(${ne.along.map(yt)})),dot(d_,vec2(${ne.front.map(yt)})));
    w=max(w,.50*(1.-smoothstep(.85,2.1,length(vec2(r_.x/${yt(ne.scuff.along)},(r_.y-${yt(ne.scuff.z)})/${yt(ne.scuff.front)}))+.35*(gpNoise(p*3.1+8.)-.5)))); }
  vec2 q_=p+.28*vec2(gpNoise(p*.55+31.)-.5,gpNoise(p*.55+47.)-.5)+.07*vec2(gpNoise(p*2.3+5.)-.5,gpNoise(p*2.3+13.)-.5);
${Su.map(Eu).join(`
`)}
  return w;
}
`,Fa=`
float sitBox(vec2 q,vec2 h,float r){ vec2 d=abs(q)-h; return length(max(d,0.))+min(max(d.x,d.y),0.)-r; }
float lawnSit(vec2 p){ float o=0.;
  { vec2 d=p-vec2(${yt(ne.at[0])},${yt(ne.at[1])}); vec2 q=vec2(dot(d,vec2(${yt(ne.along[0])},${yt(ne.along[1])})),dot(d,vec2(${yt(ne.front[0])},${yt(ne.front[1])}))-.17);
    float e=sitBox(q,vec2(.98,.24),.06); if(e<.70)o=max(o,.78*(1.-smoothstep(-.22,.62,e))); }
  { vec2 d=p-vec2(${yt(mn.x)},${yt(mn.z)}); float r=clamp(d.y,${yt(-De.log.len/2)},${yt(De.log.len/2)}), e=length(vec2(d.x,d.y-r))-${yt(De.log.r)};
    if(e<.60)o=max(o,.72*(1.-smoothstep(-.10,.50,e)));
    vec2 c=d-vec2(${yt(Dn.creel.f)},${yt(Dn.creel.r)}); e=sitBox(c,vec2(${yt(De.creel.w/2-.04)},${yt(De.creel.d/2-.04)}),.04); if(e<.45)o=max(o,.62*(1.-smoothstep(-.08,.38,e)));
    c=d-vec2(${yt(Dn.kit.f)},${yt(Dn.kit.r)}); e=sitBox(c,vec2(${yt(De.kit.w/2-.05)},${yt(De.kit.d/2-.05)}),.05); if(e<.50)o=max(o,.62*(1.-smoothstep(-.08,.42,e))); }
${Fi.map(i=>`  { float e=length(p-vec2(${yt(i.foot[0])},${yt(i.foot[2])}))-.055; if(e<.40)o=max(o,.50*(1.-smoothstep(-.02,.34,e))); }`).join(`
`)}
  return o; }
`;var j1=tr.has("ground"),Tu=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],Ru=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],Cu=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function sr(i){let t=[];for(let e=0;e+1<i.length;e++){let n=i[Math.max(e-1,0)],s=i[e],o=i[e+1],c=i[Math.min(e+2,i.length-1)],r=Math.max(1,Math.ceil(Math.hypot(o[0]-s[0],o[1]-s[1])/.8));for(let a=0;a<r;a++){let l=a/r,f=l*l,d=f*l;t.push([0,1].map(h=>.5*(2*s[h]+(-n[h]+o[h])*l+(2*n[h]-5*s[h]+4*o[h]-c[h])*f+(-n[h]+3*s[h]-3*o[h]+c[h])*d)))}}return t.push(i[i.length-1]),t}var In=sr(Tu),ns=sr(Cu),Xs=sr(Ru);var Pu={x:[3.04,6.36],z:[.8,1.62]},Lu={x:[.44,1.3],z:[.8,1.35]},ka=({x:i,z:t})=>`min(min(h_.x-(${i[0].toFixed(2)}),${i[1].toFixed(2)}-h_.x),min(${t[1].toFixed(2)}-h_.y,h_.y-${(t[0]-.4).toFixed(2)}))`,$1=Ma+`
#define WALK_REACH ${(2*ts).toFixed(3)}
uniform vec2 uTreeFoot; uniform vec4 uStoneFrame; uniform vec2 uStoneHalf;
uniform sampler2D uGround; uniform vec4 uGroundBox; uniform float uLateSun,uHourAt;
${Hs}
uniform sampler2D uTurf;



float sodLay(vec2 p,float soft){
  vec2 i=floor(p),f=fract(p)-.5;
  vec3 h=fract(sin(vec3(dot(i,vec2(12.71,31.17)),dot(i,vec2(26.95,18.33)),dot(i,vec2(41.92,37.19))))*43758.55);
  float a=(h.x-.5)*2.6,ca=cos(a),sa=sin(a);
  f-=(h.yz-.5)*.26; f=vec2(ca*f.x-sa*f.y,sa*f.x+ca*f.y);
  float t=clamp((f.y+.44)/.88,0.,1.),bend=(h.y-.5)*.34*t*t;
  return (1.-smoothstep(-soft,soft,abs(f.x-bend)-.150*(1.-t)*(.75+.5*h.z)))*(.30+.70*t)*(.72+.28*h.x);
}
float gpNoise(vec2 p);


float bedLine(vec2 p){ vec2 h_=vec2(.6436*p.x-.7654*(p.y+1.),.7654*p.x+.6436*(p.y+1.)); return max(${ka(Pu)},${ka(Lu)})-(.08+.05*(gpNoise(h_*4.7+19.)-.5)+.025*(gpNoise(h_*13.+3.)-.5)); }
float bedBand(vec2 p,float b){ return b-(.13+.05*(gpNoise(p*9.3+27.)-.5)); }
vec3 bedEarth(vec3 c,vec2 p){ float b_=bedLine(p); if(b_<-.05)return c;
  float l_=dot(c,vec3(.2126,.7152,.0722)), cr_=gpNoise(p*52.+5.)*.6+.4*gpNoise(p*130.+9.), cl_=smoothstep(.58,.78,gpNoise(p*27.+41.))*gpNoise(p*71.+2.);
  float in_=smoothstep(-.026,.006,b_+.022*(cr_-.5))*(1.-.40*smoothstep(-.012,.04,bedBand(p,b_)+.02*(cr_-.5)));
  return mix(c,l_*vec3(1.36,.88,.58)*(.40+.52*cr_)*(1.+1.1*cl_),in_); }
${Na}${Fa}#ifndef TURF_VIBE
#define TURF_VIBE 1.
#endif




float turfMassFrom(float here,vec2 p,float soft){
  vec2 q=vec2(.80*p.x+.60*p.y,.80*p.y-.60*p.x);
  float v=here+.15*(gpNoise(q*vec2(1.1,2.3))-.5)+.09*(gpNoise(q*vec2(4.1,8.3)+3.)-.5);


  float crown_=1.-smoothstep(3.9,6.8,distance(p,vec2(25.7,-.95))), wide_=soft+.26*(1.-crown_);
  return 1.-(1.-smoothstep(.5-wide_,.5+wide_,v))*mix(.26,.94,crown_)*(1.-.62*uLateSun);
}
float turfMass(vec2 p,float soft){ return turfMassFrom(texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw).a,p,soft); }

uniform float uBladeUp;
float turfAloftAt(vec2 p,float y,float s){ vec2 out_=max(abs(cameraPosition.xz-uGroundBox.xy-.5*uGroundBox.zw)-.5*uGroundBox.zw,0.); float eye=(cameraPosition.y-texture2D(uTurf,(cameraPosition.xz-uGroundBox.xy)/uGroundBox.zw).r)/s, r=(cameraPosition.y-y)/max(distance(cameraPosition,vec3(p.x,y,p.y)),.01); return smoothstep(1.85,4.2,eye)*mix(mix(.30,1.,smoothstep(4.2,8.5,eye)),1.,smoothstep(.25,.80,r))*mix(1.,mix(.78,1.,smoothstep(4.2,7.5,eye)),smoothstep(.55,.95,r))*(1.-smoothstep(8.,40.,length(out_))); }
float turfAloft(vec2 p,float y){ return turfAloftAt(p,y,1.); }

float bladeAloft(){ vec2 out_=max(abs(cameraPosition.xz-uGroundBox.xy-.5*uGroundBox.zw)-.5*uGroundBox.zw,0.); float eye=cameraPosition.y-texture2D(uTurf,(cameraPosition.xz-uGroundBox.xy)/uGroundBox.zw).r; return smoothstep(1.85*uBladeUp,9.5*uBladeUp,eye)*(1.-smoothstep(8.,40.,length(out_))); }


uniform sampler2D uSodTile;
vec2 sod(vec2 p,float w){


  float leaf_=1.-smoothstep(.009,.032,w), dabs_=smoothstep(.007,.016,w)*(1.-smoothstep(.026,.10,w)), lod=log2(max(w,1e-5)*${(.52*1024/Ws).toFixed(1)}); vec2 got=vec2(0.);
  if(leaf_>.01){
    vec3 a=textureLod(uSodTile,vec2(${Math.sin(Gt).toFixed(4)}*p.x-(${Math.cos(Gt).toFixed(4)})*p.y,${Math.cos(Gt).toFixed(4)}*p.x+${Math.sin(Gt).toFixed(4)}*p.y)/${Ws.toFixed(2)},lod).rgb;
    got=leaf_*(a.rb-vec2(${Qo.toFixed(3)},.5));
  }
  if(dabs_>.01){ float bend=gpNoise(p*.31+4.), some=smoothstep(.26,.60,gpNoise(p*.62+vec2(23.,7.))); vec2 b=p+1.9*(bend-.5)*vec2(${Math.sin(Gt+.3).toFixed(4)},${(-Math.cos(Gt+.3)).toFixed(4)});
    got.x+=.80*dabs_*(.35+.65*some)*(textureLod(uSodTile,vec2(${Math.sin(Gt+.3).toFixed(4)}*b.x-(${Math.cos(Gt+.3).toFixed(4)})*b.y,${Math.cos(Gt+.3).toFixed(4)}*b.x+${Math.sin(Gt+.3).toFixed(4)}*b.y)/${(Ws*4.3).toFixed(2)}+.11,lod-2.1).r-${Qo.toFixed(3)}); }
  return got;
}

float byDay(){ return 1.-smoothstep(.015,.085,uHourAt)+smoothstep(.90,.985,uHourAt); }

float standing(vec2 p){ return (1.-smoothstep(.15,.24,uHourAt)+smoothstep(.62,.74,uHourAt))*smoothstep(3.9,6.8,distance(p,vec2(25.7,-.95))); }
float greenSun(vec2 p){ return byDay()*smoothstep(3.9,6.8,distance(p,vec2(25.7,-.95))); }

vec3 poolSun(vec3 c,float day_){ return c*mix(1.,clamp(pow(.215/max(dot(c,vec3(.2126,.7152,.0722)),.02),.75),.70,1.6),day_); }


vec3 turfGreens(vec2 p){ float v=.76*gpNoise(p*.235+vec2(11.3,4.7))+.24*gpNoise(p*.61+vec2(3.,19.)); return mix(vec3(.90,.95,.96),vec3(1.05,1.02,.92),smoothstep(.30,.68,v)); }
vec3 turfSecond(vec2 p,float m){ return mix(mix(vec3(1.),mix(vec3(.66,.82,.96),vec3(.80,.89,.86),greenSun(p)),m*smoothstep(.47,.61,gpNoise(p*.155+vec2(2.6,5.1))+.10*(gpNoise(p*.9+3.)-.5))),turfGreens(p),standing(p)); }


vec3 campDusk(vec2 p,vec3 c){ float dusk_=atDusk(uHourAt); if(dusk_<.003)return c; float far_=length((p-vec2(42.45,-12.6))*vec2(1.,.62)); if(far_>7.)return c;
  return c/(1.+7.5*dusk_*(1.-smoothstep(3.2,6.4,far_+1.6*(gpNoise(p*.9+15.)-.5)))*mix(.40*turfMass(p,.10),dot(c,vec3(.2126,.7152,.0722)),.35)); }

float duskLoose(vec2 p){ return smoothstep(.27,.55,gpNoise(vec2(dot(p,vec2(${Math.cos(Gt).toFixed(3)},${Math.sin(Gt).toFixed(3)}))*.55,dot(p,vec2(${(-Math.sin(Gt)).toFixed(3)},${Math.cos(Gt).toFixed(3)}))*1.35)+27.)); }
vec3 sodDusk(vec2 p,vec3 c){ float dusk_=atDusk(uHourAt); if(dusk_<.003||c.g<c.r)return c; float l=dot(c,vec3(.2126,.7152,.0722)), loose=duskLoose(p), deep_=1.-smoothstep(.05,.20,l);
  return mix(c*(1.+dusk_*deep_*(.72+.55*loose)*smoothstep(.008,.034,l)),vec3(.34,.33,.44)*(.35+3.*l),.26*dusk_*loose*smoothstep(.040,.085,l)*deep_); }
vec3 turfAir(vec2 p,float m){ float rim=smoothstep(.42,.92,length((p-vec2(14.,-1.))*vec2(.0357,.0588)))*(1.-.75*fullNight(uHourAt)); return mix(mix(vec3(.93,.945,.90),vec3(1.,.97,.86),greenSun(p)),mix(mix(vec3(1.34,1.34,1.72),vec3(1.12,1.08,1.16),greenSun(p)),mix(vec3(.96,1.03,1.48),vec3(.94,.96,.96),greenSun(p)),m),rim); }
#ifndef TURF_THIN
#define TURF_THIN 0.
#endif

vec2 bankLie(vec2 p){ vec2 e=(p-vec2(14.,-1.))*vec2(.0357,.0588); vec2 q=vec2(atan(e.y,e.x),length(e))*22.; q=vec2(q.x-.35*q.y,1.45*q.y); return vec2(${Math.sin(Gt).toFixed(4)}*q.x+(${Math.cos(Gt).toFixed(4)})*q.y,${Math.sin(Gt).toFixed(4)}*q.y-(${Math.cos(Gt).toFixed(4)})*q.x); }
float walkEdge(vec2 p);



vec3 bladeMass(vec2 p,float w){
  vec2 ax_=vec2(${Math.cos(Gt).toFixed(4)},${Math.sin(Gt).toFixed(4)}), q_=vec2(dot(p,ax_),dot(p,vec2(-ax_.y,ax_.x))+.95*gpNoise(p*.40+vec2(9.,2.))+.16*gpNoise(p*1.9+vec2(4.,17.)));
  float a1_=1.-smoothstep(.040,.11,w), a3_=1.-smoothstep(.016,.055,w), a4_=1.-smoothstep(.010,.032,w);
  float t1_=gpNoise(p*6.8+vec2(3.,11.)), lee_=gpNoise(p*6.8+vec2(3.,11.)-ax_*.45);
  float s1_=gpNoise(q_*vec2(7.,28.)+vec2(5.,29.)), s2_=gpNoise(q_*vec2(11.,46.)+vec2(31.,2.)), k_=gpNoise(p*.85+vec2(13.,7.));
  float lit_=a3_*smoothstep(.52,.86,s1_)+.7*a4_*smoothstep(.55,.88,s2_), deep_=a3_*(1.-smoothstep(.12,.42,s1_));
  float v_=.5+a1_*(.40*(t1_-.5)+.45*(t1_-lee_))+.75*lit_-.50*deep_+.24*(k_-.5)-.12*(a3_+.7*a4_)+.05*a3_;
  return mix(vec3(.68,.80,.90),vec3(1.34,1.28,.98),clamp(v_,0.,1.));
}
vec3 turfMasses(vec3 c,vec2 p,float worn,float w,vec4 lawn){
  float k=(1.-smoothstep(.55,.90,worn))*(1.-smoothstep(.55,1.9,w))*(1.-smoothstep(58.,86.,distance(cameraPosition.xz,p))); if(k<.01)return c;
  float m=turfMassFrom(lawn.a,p,.045+.16*min(w,1.)); float day_=greenSun(p); m=mix(m,1.,.82*day_);


  float close_=1.-smoothstep(.007,.017,w), edge_=TURF_THIN*smoothstep(.62,.78,length((p-vec2(14.,-1.))*vec2(.0357,.0588)))*(1.-smoothstep(.60,.80,abs(dot(normalize(p-vec2(14.,-1.)+1e-4),vec2(${Math.cos(Gt).toFixed(4)},${Math.sin(Gt).toFixed(4)}))))); vec2 leaf=vec2(0.);
  if(edge_<.99)leaf=sod(p,w); if(edge_>.01)leaf=mix(leaf,sod(bankLie(p),w),edge_); leaf.x*=1.-mix(.55,.78,TURF_THIN)*close_;
  float bm_=max(bladeAloft(),.85*smoothstep(.022,.070,w));
  leaf.x*=(1.-.80*turfAloft(p,lawn.r))*(1.-bm_);

  leaf.x*=1.+mix(1.25,.62,close_)*day_;
  leaf.x*=1.-.72*standing(p)*smoothstep(.10,.50,lawn.g)*(1.-smoothstep(.45,.80,worn))*(1.-smoothstep(.10,.34,w));
  leaf.x*=1.-.50*smoothstep(-.80,-.30,walkEdge(p)+.10*(gpNoise(p*3.1+41.)-.5));
  vec3 brush=1.+leaf.x*mix(vec3(1.55,1.30,.92),vec3(1.75,1.35,.70),m)+leaf.y*vec3(.10,.02,-.10);
  brush*=mix(vec3(1.),bladeMass(p,w),bm_*(1.-smoothstep(.45,.80,worn)));
  return c*mix(vec3(1.),mix(vec3(.33,.53,.50),vec3(1.33,1.39,.88)*mix(1.,.77,day_),m)*turfSecond(p,m)*turfAir(p,m)*max(brush,.12),k);
}
vec3 turfDepth(vec3 c,vec2 p,float worn,float pixel){
  vec4 lawn=texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw);
  float aloft_=bladeAloft();
  float sod_=smoothstep(-.34,-.06,walkEdge(p)); worn*=sod_;
  c=poolSun(c,greenSun(p)*(1.-smoothstep(.10,.40,worn)));
  c=turfMasses(c,p,worn,pixel,lawn);
  float under=.90*smoothstep(-.45,.25,lawn.g)*smoothstep(.045,.20,lawn.r)*mix(1.-smoothstep(3.,13.,distance(cameraPosition.xz,p)),1.,.84*(1.-smoothstep(.045,.160,pixel)))*(1.-.72*smoothstep(.06,.34,worn))*(1.-.65*aloft_);
  c*=mix(vec3(1.),mix(mix(vec3(.46,.54,.50),vec3(.38,.47,.45),TURF_THIN),vec3(.58,.63,.60),smoothstep(.004,.010,pixel)),(1.-.72*smoothstep(.50,.80,length((p-vec2(14.,-1.))*vec2(.0357,.0588))))*standing(p)*mix(.85,1.,TURF_THIN)*smoothstep(-.12,.08,lawn.g)*(1.-smoothstep(.0095,.026,pixel))*(1.-smoothstep(.02,.20,worn))*(1.-aloft_));
  c*=1.-.50*fullNight(uHourAt)*smoothstep(-.12,.08,lawn.g)*(1.-smoothstep(.0095,.026,pixel))*(1.-smoothstep(.02,.20,worn))*(1.-aloft_)*(1.-.60*smoothstep(-.60,-.20,walkEdge(p)));
  return c*mix(vec3(1.),mix(vec3(.35,.49,.56),vec3(.74,.79,.54),greenSun(p))-TURF_THIN*vec3(.08,.12,.11),under);
}
float gpNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.99,78.23)))*43758.55), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.99,78.23)))*43758.55), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.99,78.23)))*43758.55), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.99,78.23)))*43758.55); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }


vec2 coastPoint(vec2 xz){ return xz-.5*uGroundBox.zw/vec2(textureSize(uGround,0)); }
vec4 groundMask(vec2 xz){ return texture2D(uGround, (xz - uGroundBox.xy) / uGroundBox.zw); }


uniform sampler2D uTread;
uniform sampler2D uWalkStones; uniform vec4 uWalkStoneBox;
uniform sampler2D uBedTile;
uniform vec4 uTreadFrame;
vec2 footTraffic(vec2 p){
  return texture2D(uTread,(p-uTreadFrame.xy)/uTreadFrame.zw).rg;
}
float pathEarth(vec2 traffic,float h){
  float wear=dot(traffic,vec2(.69,.31));
  float tooth=(h-.5)*.31*smoothstep(.025,.23,wear);
  return smoothstep(.120,.585,wear+tooth);
}


float groundBladeScale(vec2 root,float camDist,out float footSink,out float bladeWidth){
  float k=1.;
  float narrow=.5;
  footSink=0.;
  if(groundMask(root).r>.004){
    vec2 tr=footTraffic(root);
    float pressure=dot(tr,vec2(.33,.67));
    float seed=fract(sin(dot(root,vec2(91.7,47.3)))*15731.7);
    float keep=1.-smoothstep(.19,.63,pressure+.14*(tr.x-.35));
    float pressed=smoothstep(.0,.61,sqrt(pressure)*(.89+.21*seed));
    narrow+=.27*pressed;
    k=step(seed,keep)*mix(1.,.074+.076*seed,pressed);

    footSink=-.069*smoothstep(.23,.69,pressure);
  }
  #ifdef LOOK_LAWN
  k*=mix(1.,.89,smoothstep(45.,110.,camDist));
  #endif


  vec2 offset=root-uTreeFoot;
  float d2=dot(offset,offset);
  if(d2<7.3){
    float fringe=fract(sin(dot(root,vec2(41.35,37.12)))*8311.5);
    k*=mix(.30+.30*fringe,1.,smoothstep(.79,3.76+2.73*fringe,d2));
  }
  k*=1.+.105*smoothstep(24.,72.,camDist);
  bladeWidth=mix(1.,k,narrow);


  k*=1.-.50*smoothstep(60.,112.,camDist);
  return k;
}


vec3 gardenContact(vec3 c,vec2 p) {
  if(uStoneHalf.x>.01&&p.x> -9.&&p.x<4.&&p.y<-.45&&p.y> -10.){
    vec2 axis=uStoneFrame.zw, delta=p-uStoneFrame.xy;
    vec2 q=vec2(dot(delta,axis),dot(delta,vec2(-axis.y,axis.x)));


    bool rear=q.y< -5.;
    if(rear)q+=vec2(.763,9.422);
    vec2 size=rear?vec2(.896,.284):uStoneHalf;
    vec2 edge=abs(q)-size;
    if(max(edge.x,edge.y)<.36){
      vec4 tooth=texture2D(uGardenBrush,q*vec2(2.63,3.04));
      float gap=length(max(edge+.037,vec2(0.)))-.037;
      float dirt=1.-smoothstep(.021,.237,gap+.115*(tooth.r-.5));
      float soft=1.-smoothstep(.0,.215,gap);
      float tight=1.-smoothstep(.0,.062,gap);
      float apex=1.-smoothstep(-.006,.019,gap);
      vec3 flecks=mix(vec3(.123,.073,.039),vec3(.337,.293,.181),tooth.g);

      if(rear){ c=mix(c,flecks,dirt*(.27+.55*tooth.b)); c*=1.+.39*dirt*(tooth.g-.5); c*=1.-.39*soft; }
      c*=1.-(rear?.5:.30)*tight;
      return c*(1.-.426*apex);
    }
  }
  if (p.x<8.4||p.x>28.2||p.y>-.8||p.y< -8.8)return c;
  vec2 d;
  if(p.x>25.1){
    vec2 b=p-vec2(26.71,-2.185);
    d=abs(abs(vec2(dot(b,vec2(.788,.6157)),dot(b,vec2(.6157,-.788))))-vec2(.883,.351))-vec2(.065,.058);
  }else if(p.x<14.66&&p.y< -6.68){
    d=vec2(length(p-(p.x<11.?vec2(8.956,-8.255):vec2(14.102,-7.162)))-.068,0.);
  }else return c;
  d=max(d,vec2(0.));
  float r=dot(d,d), at_=distance(cameraPosition.xz,p);
  if(at_<20.)r*=mix(.35+1.9*gpNoise(p*11.),1.,smoothstep(9.,20.,at_));
  float dark=.5*(1.-smoothstep(.0,.008,r))+.29*(1.-smoothstep(.0003,.095,r));
  return c*(1.-dark*vec3(.96,1.,.83));
}

float earthLaid=0., earthSun=1.; float strawFine=0.;


float treadHeight(vec2 p,vec2 way){ return .64*gpNoise(vec2(dot(p,way)*.85,dot(p,vec2(-way.y,way.x))*2.2)+7.)+.36*gpNoise(p*3.1+2.); }
vec3 trodEarth(vec2 p,float rim,float pressure,vec4 wash,vec4 crumbs){
  vec2 ray=vec2(.866,.500), way=p.x<0.?vec2(.12,.99):p.x>11.6&&p.y<4.?vec2(.99,-.10):normalize(mix(vec2(.80,.60),vec2(.10,1.),smoothstep(1.,6.,p.y)));
  float h=treadHeight(p,way), away=treadHeight(p+ray*.15,way)-h, core=smoothstep(.20,.95,pressure+.12*(wash.r-.5));

  vec3 earth=mix(vec3(.430,.262,.130),vec3(.735,.508,.272),smoothstep(.18,.78,.48*core+.34*(1.-h)+.16*crumbs.r))*(.93+.14*wash.r);
  earth*=1.+clamp(-1.90*away,-.24,.19)*mix(.30,1.,earthSun);

  earth*=mix(vec3(1.),vec3(1.22,1.13,.96),earthSun*smoothstep(.42,.72,gpNoise(p*.62+vec2(3.,11.))));
  earth*=mix(vec3(.68,.65,.66),vec3(1.),smoothstep(.46,.88,rim+.14*(crumbs.g-.5)));

  float creep=1.-smoothstep(.58,.94,rim+.16*(crumbs.g-.5));
  if(creep>.01){ float mound=gpNoise(p*2.3+40.); creep*=smoothstep(.64,.84,mound+.10*(crumbs.r-.5));
    if(creep>.01){ float lit=clamp(.55-2.8*(gpNoise((p+ray*.07)*2.3+40.)-mound),0.,1.)*mix(.55,1.,earthSun), nap=smoothstep(.22,.80,.55*gpNoise(p*23.+5.)+.45*gpNoise(p*57.));
      earth=mix(earth,mix(vec3(.098,.128,.030),vec3(.300,.330,.074),.52*lit+.48*nap)*mix(.72,1.,smoothstep(.15,.70,creep)),.88*smoothstep(.08,.62,creep)); } }
  return earth;
}



vec3 earthEye=vec3(0.,1.,0.);
float earthHigh=1.;
vec3 pathLots(vec2 p){ vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }

#ifndef WORN_TRAIL
#define WORN_TRAIL 1.
#endif
float walkEdge(vec2 p){ return (texture2D(uTread,(p-uTreadFrame.xy)/uTreadFrame.zw).b-.5)*WALK_REACH+WORN_TRAIL*(.060*(gpNoise(p*6.5+vec2(61.,17.))-.5)+.035*(gpNoise(p*15.+vec2(9.,44.))-.5)); }
#ifndef WALK_ROAD
#define WALK_ROAD 1.
#endif
float wornBand(vec2 p){ float r_=(texture2D(uTread,(p-uTreadFrame.xy)/uTreadFrame.zw).b-.5)*WALK_REACH; return WORN_TRAIL*smoothstep(-.35,-.02,r_+.04*(gpNoise(p*2.2+5.)-.5))*smoothstep(-.36,-.33,r_); }
vec2 walkWay(vec2 p){ float a=3.14159265*texture2D(uTread,(p-uTreadFrame.xy)/uTreadFrame.zw).a; return vec2(cos(a),sin(a)); }

vec3 walkPull(vec2 p,float size,float seed,float hair,float px,float stray){
  vec2 c=floor(p/size), mid=(c+.5)*size; vec3 h=pathLots(c+seed); vec2 way=walkWay(mid), d=p-mid-(h.xy-.5)*.24*size;
  float a=(h.z-.5)*stray, u=way.x*cos(a)-way.y*sin(a), v=way.x*sin(a)+way.y*cos(a); vec2 q=vec2(dot(d,vec2(u,v)),dot(d,vec2(-v,u)))/size;
  float t=q.x/.44, wide=(.034+.060*h.x)*sqrt(max(0.,1.-t*t))*(1.+.5*stray*sin(9.*t+6.*h.y)), k=.7*px/size+.004;
  float side=q.y+.09*stray*sin(4.*t+9.*h.z), dry=smoothstep(-.35,.95,t), streak=gpNoise(vec2(side*58.+17.*h.x,t*1.6+9.*h.y));
  return vec3(smoothstep(-k,k,wide-abs(side)+.05*hair)*smoothstep(-.10-6.*k,.10+6.*k,streak+.30-1.05*dry*dry),dot(d,vec2(.866,.5))/size,h.x*.61+h.z*.39);
}

vec2 walkSweep(vec2 p,float size,float seed,float hair,float px){
  vec2 c=floor(p/size), mid=(c+.5)*size; vec3 h=pathLots(c+seed); vec2 way=walkWay(mid), d=(p-mid)/size; float a=(h.z-.5)*.16, u=way.x*cos(a)-way.y*sin(a), v=way.x*sin(a)+way.y*cos(a); vec2 q=vec2(dot(d,vec2(u,v)),dot(d,vec2(-v,u)));
  float slot=floor(q.y/.155); if(slot<-2.||slot>1.)return vec2(0.); vec3 g=pathLots(c+seed+7.*slot+31.); float t=(q.x-(g.x-.5)*.18)/(.20+.09*g.y); if(abs(t)>1.)return vec2(0.);
  float side=q.y-(slot+.5)*.155-(g.z-.5)*.08+.007*sin(2.6*t+6.*g.x), wide=(.011+.017*g.y)*sqrt(1.-t*t), k=.7*px/size+.0015, dry=abs(t), streak=gpNoise(vec2(side*190.+17.*g.x,t*2.2+9.*g.z));
  return vec2(smoothstep(-k,k,wide-abs(side)+.012*hair)*smoothstep(-.12,.12,streak+.34-1.0*dry*dry),fract(g.x*7.+g.z*3.)); }

vec4 walkGrit(vec2 p,float cell,float some,float seed,float px){
  vec2 c=floor(p/cell); vec3 h=pathLots(c+seed); if(h.z>some)return vec4(0.); vec3 g=pathLots(c+seed+71.3);
  float r=cell*mix(.075,.185,g.x*g.x), co=cos(6.283*g.y), si=sin(6.283*g.y), k=.75*px; vec2 d=p-(c+.5+(h.xy-.5)*.40)*cell, e=vec2(co*d.x+si*d.y,co*d.y-si*d.x)*vec2(.80,1.22), s=d+vec2(.866,.5)*r*.46, f=vec2(co*s.x+si*s.y,co*s.y-si*s.x)*vec2(.84,1.20);
  float w=atan(e.y,e.x), round_=r*(1.+.12*cos(2.*w+6.*g.z)+.08*cos(3.*w+9.*h.x)), body=1.-smoothstep(round_-k,round_+k,length(e)), cast_=1.-smoothstep(r-k,r+k,length(f)), off=length(d-vec2(.866,.5)*r*.40), lit=1.-smoothstep(r*1.02-k,r*1.02+k,off), top=1.-smoothstep(r*.52-k,r*.52+k,length(d-vec2(.866,.5)*r*.30)+.10*r*sin(4.*w));
  vec3 stone=g.z<.40?vec3(.700,.560,.380):g.z<.64?vec3(.580,.510,.420):g.z<.86?vec3(.610,.440,.310):vec3(.450,.430,.420);
  return mix(vec4(vec3(.300,.190,.130),.52*cast_),vec4(stone*mix(vec3(.62,.58,.62),vec3(1.02,.99,.93),lit)*(1.+.13*top),1.),body);
}



const vec3 EARTH_GOLD=vec3(1.15,1.08,.84);
vec3 walkShade(vec2 p){ return mix(vec3(.670,.615,.705),vec3(1.),max(turfMass(p,.09),smoothstep(58.,86.,distance(cameraPosition.xz,p)))); }
vec3 walkEarth(vec2 p,float in_,float px,vec2 out_){
  vec4 brush=texture2D(uGardenBrush,vec2(p.x+.46*p.y,p.y-.42*p.x)*.83); float fine=1.-smoothstep(.004,.014,px), hair=fine*(brush.g-.5)+.4*(brush.r-.5), by_=1.-smoothstep(.008,.026,px);

  float sway=gpNoise(p*1.15+7.), inward=in_+.11*(sway-.5)+.030*hair, dry_=gpNoise(p*1.9+19.)+.12*hair;
  vec3 c=mix(vec3(.455,.300,.205),vec3(.655,.425,.232),smoothstep(-.01,.13,inward+.05*(dry_-.5))); c=mix(c,vec3(.640,.395,.285),.65*smoothstep(.52,.68,gpNoise(p*1.45+43.)+.10*hair));
  c=mix(c,vec3(.800,.590,.340),smoothstep(.09,.25,inward)*mix(.25,.95,smoothstep(.36,.60,dry_)));

  float dab=gpNoise(p*vec2(6.3,7.1)+29.)+.16*hair; c*=mix(vec3(1.),vec3(.865,.830,.830),(1.-smoothstep(.26,.46,dab))*by_); c*=mix(vec3(1.),vec3(1.10,1.085,1.04),smoothstep(.54,.74,dab)*by_);
  { float crumb=gpNoise(p*19.+3.)+.5*(gpNoise(p*47.+9.)-.5)+.12*hair, close_=1.-smoothstep(.005,.016,px); c*=mix(vec3(1.),vec3(.925,.900,.900),(1.-smoothstep(.22,.42,crumb))*close_); c*=mix(vec3(1.),vec3(1.05,1.043,1.025),smoothstep(.58,.76,crumb)*close_); }

  if(by_>.01){ vec2 cell=floor(p/.46), mid=(cell+.5)*.46; vec3 h=pathLots(cell+151.); vec2 way=walkWay(mid), d=p-mid-(h.xy-.5)*.12, q=vec2(dot(d,way)/.100,dot(d,vec2(-way.y,way.x))/.045); float r2=dot(q,q)*(1.+.35*(dab-.5));
    if(h.z<.42&&r2<2.6){ float hollow=1.-smoothstep(.25,1.15,r2), slope=dot(d,vec2(.866,.5))/.10; c*=1.+by_*smoothstep(.02,.08,in_)*(-.20*hollow*(1.+.8*slope)+.12*smoothstep(.7,1.2,r2)*(1.-smoothstep(1.3,2.4,r2))*clamp(-slope+.3,0.,1.)); } }

  float here=smoothstep(.40,.52,gpNoise(p*1.55+61.)+.10*hair), aside=1.-smoothstep(.05,.17,in_), few=max(here*mix(.80,1.,aside),mix(.34,.55,aside));
  if(by_>.01){ float mid_=by_*smoothstep(.04,.11,in_); vec2 l=walkSweep(p+.07,1.30,71.,hair,px), n=walkSweep(p+vec2(.71,.58),1.17,23.,hair,px); c*=mix(vec3(1.),l.y>.30?vec3(1.12,1.12,1.10):vec3(.94,.925,.925),l.x*mid_); c*=mix(vec3(1.),n.y>.40?vec3(1.11,1.11,1.09):vec3(.945,.93,.93),n.x*mid_); }
  if(by_*few>.01){ vec3 b=walkPull(p+.13,.135,19.,hair,px,.6); few*=.62;
     c*=mix(vec3(1.),b.z>.48?vec3(1.15,1.13,1.08):vec3(.830,.790,.815),b.x*by_*few); }

  float tread=smoothstep(.235,.285,in_+.17*(gpNoise(p*1.3+71.)-.5)+.05*(gpNoise(p*5.1+3.)-.5)+.03*hair)*smoothstep(.19,.38,gpNoise(p*.83+29.)+.10*hair); c=mix(c,vec3(.850,.655,.405),.55*tread);
  vec2 low_=(p-vec2(10.42,7.38))*mat2(.86,-.51,.51,.86)*vec2(1.9,3.7); float dip=length(low_)+.75*(gpNoise(p*3.4+7.)-.5)+.25*(gpNoise(p*9.+2.)-.5)+.12*hair; if(dip<1.2){ float in2=1.-smoothstep(.50,.88,dip); c*=mix(vec3(1.),vec3(1.10,1.09,1.06),(1.-smoothstep(1.02,1.16,dip))*(1.-in2)); c*=mix(vec3(1.),vec3(.760,.725,.755),in2)*(1.-.10*(1.-smoothstep(.10,.50,dip))); }

  c*=mix(vec3(1.),vec3(1.07,1.05,.99),earthSun*smoothstep(.44,.64,gpNoise(p*.62+vec2(3.,11.))+.12*hair));

  if(px<.013){ float seen=1.-smoothstep(.007,.013,px); vec4 k=walkGrit(p+.31,.135,.42*aside*smoothstep(.02,.05,in_),113.,px); c=mix(c,vec3(.660,.450,.262)*(.28+1.35*k.g),k.a*seen*.92);
    vec4 b=walkGrit(p+vec2(.13,.07),.29,.15*smoothstep(.06,.13,in_),211.,px); c=mix(c,vec3(.760,.590,.410)*(.42+1.02*b.g),b.a*seen*.85); }

  if(px<.0085){ float big=1.-smoothstep(.0045,.0085,px); vec4 g=walkGrit(p,.066,.05+.16*few*aside,5.,px); g.a*=big; c=mix(c,mix(c*(.35+1.15*g.g),g.rgb,.35),g.a); }
  if(px<.0042){ float small=1.-smoothstep(.0022,.0042,px); vec4 g=walkGrit(p+.017,.024,.06+.20*few,31.,px); g.a*=small; c=mix(c,c*(.45+1.10*g.g),g.a*.92);
    c*=1.+small*(.10*(brush.a-.12)+.13*(gpNoise(p*vec2(170.,190.))-.5)); }
  return c*walkShade(p);
}



#ifndef SAND_DAY
#define SAND_DAY vec3(.712,.588,.322)
#endif
vec3 earthLate(vec3 e,vec2 p,float bleach){ float patch_=gpNoise(p*.95+vec2(17.,5.))+.35*(gpNoise(p*2.7+33.)-.5);
  vec3 warm=vec3(.88,.71,.60)*mix(vec3(.86,.83,.84),vec3(1.08,1.07,1.04),smoothstep(.30,.72,patch_));

  float low_=smoothstep(.04,.12,uHourAt)*(1.-smoothstep(.26,.32,uHourAt))+smoothstep(.70,.78,uHourAt)*(1.-smoothstep(.90,.96,uHourAt));
  vec3 own=e*mix(warm,vec3(1.),smoothstep(58.,86.,distance(cameraPosition.xz,p)));

  own=mix(own,vec3(.70,.575,.375)*(.78+.44*clamp(dot(e,vec3(.30,.55,.15))/.48,0.,1.4)),bleach*(1.-.55*(1.-smoothstep(.30,.72,patch_))));
  own=mix(own,vec3(dot(own,vec3(.30,.55,.15)))*vec3(1.04,.96,1.02),.48*low_)*(1.-low_*(.12+.10*(1.-smoothstep(.30,.72,patch_))));

  { float big_=gpNoise(p*.21+vec2(5.,29.)), l_=clamp(dot(e,vec3(.30,.55,.15))/.50,.30,1.5); float dmp_=smoothstep(.62,.90,gpNoise(p*.62+vec2(41.,3.))+.30*(gpNoise(p*1.9+8.)-.5)); vec3 sandAt_=mix(vec3(.40,.33,.19),SAND_DAY,max(byDay(),.5*smoothstep(.04,.10,uHourAt)*(1.-smoothstep(.17,.24,uHourAt))));
    own=mix(own,sandAt_*(.93+.12*big_)*mix(vec3(1.),vec3(.88,.85,.81),.55*dmp_)*min(pow(l_,mix(.10,l_<1.?.12:.30,byDay())),1.10),1.);
  }
  own=mix(own,vec3(dot(own,vec3(.30,.55,.15)))*vec3(1.04,.96,1.02),.48*low_)*(1.-low_*(.12+.10*(1.-smoothstep(.30,.72,patch_))));

  own*=mix(vec3(1.),vec3(1.12,1.02,.84),earthSun*smoothstep(.06,.11,uHourAt)*(1.-smoothstep(.19,.25,uHourAt)));
  return own*mix(vec3(1.),vec3(.80,.60,.50),fullNight(uHourAt)); }



float vergeLots(vec2 p){ vec2 c=floor(p/.62); vec3 h=pathLots(c+307.); if(h.z<.78)return 0.; float d=length(p-(c+.5+(h.xy-.5)*.56)*.62)*(1.+.5*(gpNoise(p*21.)-.5)); return .17*(1.-smoothstep(.02,.13,d)); }
float vergeAt(vec2 p,float edge){ edge+=vergeLots(p); float end_=1.-smoothstep(.35,1.35,length(p-vec2(23.7,-.65)));
  return smoothstep(mix(.040-mix(.09,.23,smoothstep(.32,.68,gpNoise(p*.83+47.))),-.022,end_),mix(.095,.070,end_),edge+.05*(gpNoise(p*3.3+8.)-.5)); }

float stonePress(vec2 p){
  float k=0.; vec2 cell=(p-uWalkStoneBox.xy)/.05-.5;
  for(int i=0;i<4;i++){ vec2 c=floor(cell)+vec2(i-2*(i/2),i/2)+.5; vec4 st=texture2D(uWalkStones,c*.05/uWalkStoneBox.zw); if(st.b>0.){ float r=st.b*.20, d=length(p-uWalkStoneBox.xy-c*.05-(st.rg*2.-1.)*.40); k=max(k,1.-smoothstep(r*.85,r+.34,d)); } }
  return k;
}
float vergeBare(vec2 p,float worn){ return worn+.62*(.66*gpNoise(p*9.)+.34*gpNoise(p*27.+4.)-.5); }

vec3 walkNear(vec3 turf,vec2 p,float edge,float px,out float soil){
  soil=0.; if(edge<-.30)return turf;


  { float rag_=smoothstep(.007,.020,px); if(rag_>.0){ edge+=rag_*(.085*(gpNoise(p*8.1+31.)-.5)+.045*(gpNoise(p*19.3+7.)-.5)+.05*(gpNoise(p*2.9+53.)-.5));

    vec2 q_=(p-uTreadFrame.xy)/uTreadFrame.zw, e_=vec2(.05)/uTreadFrame.zw; float b_=texture2D(uTread,q_).b; vec2 g_=vec2(texture2D(uTread,q_+vec2(e_.x,0.)).b-b_,texture2D(uTread,q_+vec2(0.,e_.y)).b-b_), n_=g_/max(length(g_),1e-6);
    float al_=dot(p,vec2(-n_.y,n_.x)), tip_=gpNoise(vec2(al_*mix(31.,17.,smoothstep(.012,.030,px)),dot(p,n_)*2.+7.))*(.55+.45*gpNoise(p*4.3+11.));
    edge-=rag_*.11*tip_*tip_; } }
  float press_=stonePress(p);
  turf*=1.-.22*smoothstep(-.27,-.06,edge)*(1.-smoothstep(.010,.030,px))*(1.-press_);
  turf*=mix(vec3(1.),vec3(1.30,1.14,.82),press_*press_);
  { float g_=byDay()*wornBand(p), l_=dot(turf,vec3(.2126,.7152,.0722)); turf*=mix(vec3(1.),vec3(1.06,1.05,1.03),.55*g_); turf*=mix(vec3(1.),vec3(1.12,1.10,1.06),WORN_TRAIL*byDay()*max(g_,.8*smoothstep(.04,.40,vergeAt(p,edge)))); }
  turf*=mix(vec3(1.),vec3(.80,.87,.94),.85*smoothstep(-.34,-.12,edge));
  float worn=vergeAt(p,edge); if(worn<.01)return turf;
  float fine=1.-smoothstep(.008,.026,px), k=.16+5.*px; vec2 e=vec2(.07,0.), g=vec2(walkEdge(p+e.xy)-walkEdge(p-e.xy),walkEdge(p+e.yx)-walkEdge(p-e.yx))/.14, out_=g/max(length(g),.05); float sun=dot(out_,vec2(.866,.500));

  float bare=mix(worn-.13,vergeBare(p,worn),fine)+fine*.16*(gpNoise(p*61.)-.5); soil=smoothstep(.5-k,.5+k,bare);
  turf*=mix(vec3(1.),vec3(1.30,1.12,.80),.75*worn*(1.-worn*.4)*(1.-.85*byDay()));
  if(soil<.004)return turf;
  turf=mix(turf,vec3(.215,.180,.085)*walkShade(p),mix(.88,.22+.38*smoothstep(.30,.75,gpNoise(p*1.7+23.)+.25*(gpNoise(p*6.3)-.5)),1.-byDay())*(1.-.75*byDay())*smoothstep(.14,.46,soil));
  float high=fine>.01?smoothstep(.5-k,.5+k,vergeBare(p+vec2(.0208,.0120),worn)):soil, lots=gpNoise(p*1.9+13.);
  vec3 c=walkEarth(p,edge,px,out_);

  float lip=4.*soil*(1.-soil); c=mix(c,vec3(.250,.165,.120),.50*lip*fine*smoothstep(.20,.60,lots));
  float shade=max(.85*clamp(1.6*(soil-high),0.,1.)*fine,(1.-smoothstep(.0,.05+.11*lots,edge+.030*(gpNoise(p*9.+3.)-.5)))*mix(.30,.92,smoothstep(.30,-.35,sun)));

  float low_=smoothstep(.06,.14,uHourAt)*(1.-smoothstep(.27,.32,uHourAt))+smoothstep(.72,.80,uHourAt)*(1.-smoothstep(.90,.96,uHourAt));
  if(low_>.01){ float reach_=low_*smoothstep(.10,-.45,sun)*(.12+.20*lots), finger_=.16*(gpNoise(p*vec2(9.3,8.1)+21.)-.5)+.07*(gpNoise(p*27.+5.)-.5);
    shade=max(shade,.80*low_*(1.-smoothstep(reach_*.55,reach_,edge+finger_))*earthSun); }
  shade=max(shade,.62*fine*(1.-smoothstep(.45,1.,soil))*smoothstep(.10,.55,gpNoise(p*2.3+17.))); c*=mix(vec3(1.),vec3(.600,.565,.735),shade*mix(.45,1.,earthSun));
  float mid_=smoothstep(.05,.27,edge+.10*(gpNoise(p*1.3+91.)-.5));
  vec3 bare_=earthLate(c,p,mid_*.85);
  bare_*=mix(1.,mix(.94,1.04,smoothstep(.02,.24,edge+.06*(gpNoise(p*.9+3.)-.5))),WORN_TRAIL*byDay());
  bare_*=mix(vec3(1.),vec3(.80,.77,.74),.70*byDay()*smoothstep(.80,.98,press_));


  if(WALK_ROAD>0.){ bare_*=mix(1.,.95+.08*gpNoise(p*.55+33.)+.03*(gpNoise(p*2.1+7.)-.5),WALK_ROAD);

    { float cl_=1.-smoothstep(.006,.020,px), mid2_=smoothstep(.08,.30,edge), al_=dot(p,vec2(-out_.y,out_.x)), ac_=dot(p,out_);
      float crumb_=.55*gpNoise(p*38.+3.)+.45*gpNoise(p*91.+11.)-.5, hand_=gpNoise(p*4.6+19.)-.5;
      float scuff_=smoothstep(.70,.86,gpNoise(vec2(al_*2.2,ac_*11.)+41.))*smoothstep(.40,.70,gpNoise(p*.9+5.));
      bare_*=1.+cl_*(.11*crumb_*(1.-.45*mid2_)+.07*hand_)+.04*hand_*(1.-cl_);
      bare_*=mix(vec3(1.),vec3(1.06,1.05,1.03),.55*scuff_*cl_)*(1.+.025*mid2_*cl_); }
    float nigh_=1.-smoothstep(.012,.032,px), gr_=WALK_ROAD*nigh_*smoothstep(.80,.88,gpNoise(p*vec2(53.,47.))+.10*(gpNoise(p*9.)-.5))*mix(.30,1.,1.-smoothstep(.08,.22,edge));
    bare_*=mix(vec3(1.),gpNoise(p*31.+7.)>.5?vec3(1.10,1.09,1.07):vec3(.82,.81,.82),.60*gr_);


    if(nigh_>.01){ float flock_=smoothstep(.35,.75,gpNoise(p*2.6+61.)); for(int k_=0;k_<2;k_++){ float sz_=k_==0?.075:.17; vec2 c_=floor(p/sz_), q_=p/sz_-c_; vec3 h_=pathLots(c_+float(73+k_*29)); float dens_=mix(.30,.75,1.-smoothstep(.04,.20,edge))*mix(.35,1.,flock_); if(h_.z>dens_*(k_==0?.85:.30+.55*flock_))continue;
      vec2 o_=q_-(.25+.5*h_.xy); float r_=k_==0?.08+.20*fract(h_.z*11.3)*fract(h_.y*5.9):.12+.12*fract(h_.z*5.1), a_=6.283*fract(h_.y*3.1); o_=vec2(cos(a_)*o_.x-sin(a_)*o_.y,sin(a_)*o_.x+cos(a_)*o_.y);
      float d_=length(o_*vec2(1.,1.25+.45*fract(h_.x*3.7)))/r_*(1.+.30*(gpNoise((q_+c_)*9.+h_.xy*17.)-.5));
      float sunk_=fract(h_.x*13.)<.40?smoothstep(-.70,.30,dot(o_/r_,vec2(.70,-.70))):1.;
      float st_=(1.-smoothstep(.62,1.,d_))*sunk_, up_=clamp(dot(o_/r_,vec2(-.55,-.65)),-1.,1.), sh_=(1.-smoothstep(.55,1.08,length((o_-vec2(.24,.20)*r_)/r_)))*(1.-st_);
      vec3 tone_=mix(bare_*vec3(1.02,1.04,1.10),vec3(.70,.68,.64),fract(h_.y*7.7)<.25?.70:.40)*(.84+.40*up_)*mix(.82,1.,smoothstep(-.20,.60,up_+.4*(1.-d_)));
      bare_=mix(bare_,bare_*.80,.62*sh_*nigh_);
      bare_=mix(bare_,tone_,st_*nigh_); } } }



  { float d_=byDay(), cl2_=1.-smoothstep(.008,.022,px), band_=1.-smoothstep(.015,.085,edge+.025*(gpNoise(p*7.+3.)-.5)), mid3_=smoothstep(.13,.30,edge+.07*(gpNoise(p*1.2+19.)-.5));
    bare_*=mix(vec3(1.),vec3(1.055,1.050,1.035),.85*d_*mid3_);
    bare_*=mix(1.,.90+.10*smoothstep(.35,.65,gpNoise(p*14.+7.)),d_*band_*cl2_);
    if(cl2_*band_*d_>.01){ for(int k2=0;k2<2;k2++){ float sz2=k2==0?.045:.085; vec2 c2=floor(p/sz2), q2=p/sz2-c2; vec3 h2=pathLots(c2+float(211+k2*37)); if(h2.z>(k2==0?.75:.45)*band_)continue;
      vec2 o2=q2-(.25+.5*h2.xy); float r2=k2==0?.14+.16*fract(h2.z*9.1):.16+.12*fract(h2.z*4.3), d2=length(o2*vec2(1.,1.2+.4*fract(h2.x*5.3)))/r2*(1.+.35*(gpNoise((q2+c2)*7.+h2.xy*13.)-.5));
      float body2=1.-smoothstep(.70,1.,d2), top2=clamp(dot(o2/r2,vec2(-.60,-.62)),-1.,1.), sh2=(1.-smoothstep(.75,1.25,length((o2-vec2(.30,.22)*r2)/r2)))*(1.-body2);
      bare_=mix(bare_,bare_*.74,.65*sh2*cl2_); bare_=mix(bare_,bare_*vec3(.96,.93,.90)*mix(.66,1.12,smoothstep(-.4,.6,top2)),body2*cl2_); } }
    float g3=smoothstep(.74,.86,gpNoise(p*vec2(83.,79.))+.25*(gpNoise(p*11.)-.5)+.12*band_-.10*mid3_)*(1.-smoothstep(.004,.012,px))*d_;
    bare_*=mix(vec3(1.),gpNoise(p*47.+3.)>.5?vec3(1.12,1.11,1.08):vec3(.74,.73,.75),.70*g3); }
  { float sc_=WORN_TRAIL*byDay()*(1.-smoothstep(.0,.10,edge))*smoothstep(.55,.80,gpNoise(p*vec2(23.,19.))+.35*(gpNoise(p*61.)-.5))*(1.-smoothstep(.016,.040,px)); bare_=mix(bare_,turf,.45*sc_); }
  return mix(turf,bare_,soil);
}
float dirtSkin(vec2 p){ return .66*gpNoise(p*vec2(1.7,2.1))+.34*gpNoise(p*4.9+5.); }

vec3 lawnWorn(vec3 c,vec2 p,float px){ float w_=lawnWear(p); if(w_<.004)return c;
  float s_=.78*smoothstep(.60,1.,w_+.34*(gpNoise(p*23.+5.)-.5)+.16*(gpNoise(p*67.)-.5))*(1.-smoothstep(.075,.170,px));
  vec3 g_=c; c*=mix(vec3(1.),vec3(1.17,1.11,.93),smoothstep(0.,.55,w_)*(.50+.50*gpNoise(p*5.1+9.)));
  return s_>.002?mix(c,mix(walkEarth(p,.02+.06*w_,px,vec2(0.,1.)),g_*vec3(.78,.60,.40),.45),s_):c; }
vec3 groundDirt(vec3 c,vec2 xz,float footprint){
  c=lawnWorn(bedEarth(c,xz),xz,footprint);
  { float o_=lawnSit(xz); if(o_>.002) c*=mix(vec3(1.),vec3(.50,.56,.68),o_); }
  if(groundMask(xz).r<.004)return c;

  float far=smoothstep(.075,.170,footprint); vec3 close=c; float bared=0.;
  if(far<1.){ close=walkNear(c,xz,walkEdge(xz),footprint,bared); if(far<=0.){ earthLaid=bared; return close; } }
  vec2 tr=footTraffic(xz);
  if(tr.y<.002)return mix(close,c,far);
  vec2 paper=vec2(xz.x+.46*xz.y,xz.y-.42*xz.x);
  vec4 wash=texture2D(uGardenBrush,paper*vec2(.24,.41));
  vec4 crumbs=texture2D(uGardenBrush,paper.yx*vec2(.71,.86)+.13*wash.r);

  float nap=.5+.25*(crumbs.r-.5), high=.388+.45*(wash.r-.5);

  float calm=1.-smoothstep(.12,.50,footprint);
  float soil=pathEarth(tr,high), trod=pathEarth(tr,.5);
  float pressure=dot(tr,vec2(.7,.3));
  float broken=(crumbs.r-.5)*.88+(crumbs.g-.5)*.46+.39*(nap-.5);
  float middle=4.*soil*(1.-soil);


  soil=clamp(soil+middle*broken+.53*middle*(wash.b-crumbs.b),0.,1.);

  float line=max(.018,footprint*2.2), rim=trod+1.9*trod*(1.-trod)*(.70*(gpNoise(xz*vec2(1.5,1.9)+31.)-.5)+.40*(crumbs.r-.5)+.24*(crumbs.g-.5)+.20*(wash.b-crumbs.b));
  soil=mix(soil,smoothstep(.45-2.*line,.45+2.*line,rim),.90*calm);
  float dust=smoothstep(.36,.82,pressure+.16*(wash.r-.5));
  float bank=gpNoise(xz*vec2(2.6,3.9));
  float clay=smoothstep(.30,.69,.67*wash.r+.33*bank);
  vec3 pigment=mix(vec3(.55,.325,.172),vec3(.80,.545,.282),clay);
  float dry=smoothstep(.3291,.5709,bank+.19*(crumbs.g-.5));
  pigment=mix(pigment,vec3(.91,.665,.372),dry*dust*.50);
  pigment*=EARTH_GOLD;
  vec3 e=mix(vec3(.522,.365,.142),pigment,.76);
  e*=.83+.245*dust+.23*(wash.g-.5)+.14*(bank-.5);
  e+=vec3(.215,.17,.101)*(crumbs.a+.54*wash.b)+vec3(.21,.15,.08)*crumbs.b;


  float matting=smoothstep(.025,.52,tr.y+.09*broken);
  vec3 turf=c*mix(1.,.61+.78*nap,matting);
  vec3 straw=mix(turf,vec3(.54,.373,.105),.51+.32*(wash.r-.5));
  turf=mix(turf,straw,matting*(.74+.23*broken));
  turf+=vec3(.23,.155,.051)*matting*(crumbs.a+wash.b);


  float tuft=smoothstep(.30,.67,crumbs.b+.57*wash.b+.32*nap);
  turf=mix(turf,c*vec3(.86,.96,.87),tuft*matting);

  turf=mix(turf,mix(c,c*vec3(1.16,1.04,.80)+vec3(.020,.012,.0),smoothstep(.01,.30,trod+.12*(crumbs.g-.5))),.86*calm);
  e=mix(e,mix(turf,e,mix(.74,1.,calm)),1.-dust);


  vec3 sprouts=mix(c*vec3(.66,.84,.65),vec3(.45,.478,.098),crumbs.g);
  e=mix(e,sprouts,tuft*(1.-dust)*.79*(1.-calm));
  e*=1.-.23*middle*smoothstep(.33,.83,bank+.23*broken);

  if(calm>.01){ e=mix(e,trodEarth(xz,rim,pressure,wash,crumbs)*walkShade(xz),calm*smoothstep(.20,.60,soil)); }
  earthLaid=mix(bared,soil,far);
  return mix(close,mix(turf,earthLate(e,xz,0.),soil*(1.-.16*fullNight(uHourAt))),far);
}

vec3 groundPaint(vec3 c, vec2 xz){
  vec4 g = groundMask(xz);
  vec2 fromTrunk=xz-uTreeFoot;
  float r2=dot(fromTrunk,fromTrunk);
  if(r2<5.2) {
    float shade=1.-smoothstep(.56,2.48+1.23*gpNoise(xz*4.),r2);
    c=mix(c,vec3(.25,.205,.078)*(.8+.46*gpNoise(xz*9.)),shade*.39);
  }
  if (g.r > .004) {
    vec2 tr=footTraffic(xz);
    float straw=smoothstep(.055,.65,tr.y)*strawFine;
    float l=dot(c,vec3(.2126,.7152,.0722));
    c=mix(c,vec3(1.35*l+.095,1.02*l+.035,.46*l+.016),straw*.79);
  }
  #ifdef LOOK_PATCH

  float pv = (g.b - 0.5) * 2.0;
  c *= 1.0 + 0.42 * pv;
  c *= mix(vec3(1.0), pv < 0.0 ? vec3(0.90, 0.98, 1.14) : vec3(1.04, 1.01, 0.90), abs(pv));
  #endif

  float yellow_=c.r/max(c.g,.001); c.r=mix(c.r,c.g*(.68+.30*(yellow_-.68)),step(.68,yellow_)*smoothstep(1.04,.92,yellow_)*(1.-smoothstep(58.,86.,length(cameraPosition.xz-xz))));



  { float hue_=gpNoise(xz*.24+vec2(3.,11.))+.40*(gpNoise(xz*.61+vec2(27.,5.))-.5), k_=TURF_VIBE*mix(.45,1.,byDay())*(1.-fullNight(uHourAt)), l_=dot(c,vec3(.2126,.7152,.0722));
    c=mix(c,(l_*1.12+.035)*vec3(1.10,1.13,.50),.50*k_*smoothstep(.52,.82,hue_)*smoothstep(.16,.34,l_)); c=mix(c,l_*vec3(.62,1.06,.78),.34*k_*(1.-smoothstep(.12,.50,hue_))); }
  return c;
}
`;Ct();Ct();Ct();var Va="e8492946",Je={value:null},is=12,Iu=["D","L","1","2","3"],Ys=255,Nu=16,$s=new B(.84,.242,.485).normalize();function Fu(i,t){let e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=([c,r])=>new Uint8Array(t,4+e+c,r),o={};for(let[c,r]of Object.entries(n)){let a=new Uint8Array(r.count*is);i.decodeVertexBuffer(a,r.count,is,s(r.at));let l=new DataView(a.buffer),f=new Float32Array(r.count*3),d=[];for(let p=0;p<r.count;p++){for(let v=0;v<3;v++)f[p*3+v]=r.box[v][0]+l.getUint16(p*is+2*v,!0)/65535*r.box[v][1];let m=a.subarray(p*is+6,p*is+12);d.push([m[0]/254,m[1]/254,m[2]===Ys?Ys:m[2]/254,m[3],m[4],m[5]])}let h={};for(let p of Iu){let m=r.levels[p+"n"];if(!m){h[p]=new Uint16Array(0);continue}let v=new Uint8Array(m*2);i.decodeIndexBuffer(v,m,2,s(r.levels[p])),h[p]=new Uint16Array(v.buffer)}(o[r.kind]??=[]).push({name:c,pos:f,paint:d,levels:h,groups:r.groups.map(p=>new B(...p))})}return o}var ku=i=>{let t=new B(1,0,0).addScaledVector(i,-i.x);return t.lengthSq()<1e-4&&t.set(0,0,1).addScaledVector(i,-i.z),t.normalize(),[t,i.clone().cross(t)]};function gn({put:i,faces:t},e,n,s,o,{joint:c,flex:r,own:a,light:l,turn:f,stretch:d=1,tone:h=null,levels:p=null}){let[m,v]=ku(s),u=m.clone().multiplyScalar(Math.cos(f)).addScaledVector(v,Math.sin(f)),g=u.clone().cross(s);Ha({put:i,faces:t},e,(x,T,w)=>n.clone().addScaledVector(u,x*o).addScaledVector(s,T*o*d).addScaledVector(g,w*o),(x,T)=>u.clone().multiplyScalar(x).addScaledVector(g,T),x=>h(u.clone().multiplyScalar(x.x).addScaledVector(s,x.y).addScaledVector(g,x.z)),()=>({joint:c,flex:r,own:a}),p??[l?"L":"D","1","2","3"])}function Ui({put:i,faces:t},e,n,s,o,c,r,a,l,f,d=null,h=null){let p=new B(0,1,0).cross(s);Ha({put:i,faces:t},e,(m,v,u)=>n.clone().addScaledVector(s,u*o).addScaledVector(p,m*r).setY(n.y+v*c),null,()=>a,h??(m=>({joint:null,own:l,flex:.35*m})),d??(f?["D","1","2"]:["D","1"]))}function Ha({put:i,faces:t},e,n,s,o,c,r){let a=new Int32Array(e.pos.length/3).fill(-1),l=e.pos,f=d=>{if(a[d]>=0)return a[d];let[h,p,m,v,u,g]=e.paint[d],x=l[3*d],T=l[3*d+1],w=l[3*d+2],S=m;if(S===Ys){let y=s?.(x,w);S=y&&y.lengthSq()>1e-8?.5+.5*y.normalize().dot($s):.5}let b={...c(p),u:h,t:p,side:S,form:v,tint:u===Ys?o(g!==255?e.groups[g]:null):u};return a[d]=i(n(x,T,w),b)};r.forEach((d,h)=>{let p=t[h===0?0:+d];for(let m of e.levels[d])p.push(f(m))})}var Ga=(i,t,e,n)=>s=>{let o=t.dot($s)*.55-s.dot($s)*e*.55+s.dot($s)*.3+.3*(n()-.5);return Nu+i*4+(o>.2?0:o>-.1?1:2)};async function Ks(i="./flowers/",t=Va){try{let{MeshoptDecoder:e}=await es(()=>Promise.resolve().then(()=>(za(),Ua)),"the meadow heads' reader"),n=typeof WebAssembly=="object"&&e.supported?e:(await es(()=>Promise.resolve().then(()=>(Ba(),Oa)),"the meadow heads' reader")).MeshoptDecoder,s=await es(()=>fetch(i+"heads.bin?v="+t).then(o=>{if(!o.ok)throw new Error("heads.bin "+o.status);return o.arrayBuffer()}),"the meadow heads");await n.ready,Je.value=Fu(n,s)}catch(e){console.warn("the meadow's heads stay as they were drawn:",e)}return Je.value}typeof window<"u"&&typeof fetch=="function"&&!/[?&]heads=0/.test(location.search)&&await Ks();var{sin:zt,cos:Kt,min:os,max:Js,sqrt:Uu,abs:or,PI:Nn,round:rr}=Math,ae=2*Nn,zi=i=>os(1,Js(0,i)),He=(i,t,e)=>i+(t-i)*e,zu=0,ke=1,de=2,Fn=3,Ue=4,Ze=5,Qe=6,ar=7,Ou=10,Zs=.25,Me=new B(.84,.242,.485).normalize(),Bu=new B(0,1,0),Ot=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Yt=(i,t,e,n,s,o,c)=>i.clone().addScaledVector(t,e).addScaledVector(n,s).addScaledVector(o,c),ri=i=>{let t=new B(0,1,0).addScaledVector(i,-i.y);return t.lengthSq()<1e-4&&t.set(1,0,0).addScaledVector(i,-i.x),t.normalize(),[t,i.clone().cross(t)]};function Wa(i,t,e=!1){let n=(_,...A)=>{for(let R of _)t[R].push(...A)};function s(_,A,R,D,E,I,P,M,L){let C=A.clone().cross(R),N=(L()-.5)*.3,F=(O,U,W,j)=>i(Yt(_,R,D*O,C,E*U,A,D*(I*O-P*O*O)+(W?-.1*E:.05*E*or(U))),{...M,u:W||(e?.085:0),t:O,side:j}),k=F(.1,0,1,.5),z=F(.78,-1,0,0),V=F(.945,-.62+N,0,.12),H=F(.975,.52+N,0,.84),q=F(.83,.98,0,1);if(!e){let O=F(.64,.03,1,.5),U=F(1.02,-.06+1.4*N,0,.5);n([0],O,k,z,O,z,V,O,V,U,O,U,H,O,H,q,O,q,k)}return n(e?[0]:[1],k,z,V,k,V,H,k,H,q),e&&n([1],k,z,H,k,H,q),[V,H]}function o(_,A,R,{form:D=ke,petals:E=12,tint:I=0,joint:P,flex:M,own:L,rand:C,droop:N=.4,heart:F=.36,lift:k=D===Fn?.34:.16}){let[z,V]=ri(A),H={form:D,joint:P,flex:M,own:L},q=[],O=C()*ae,U=$=>{let Q=A.dot(Me)*.55+$.dot(Me)*.75+.42*(C()-.5);return Q>.3?0:Q>-.16?1:2};for(let $=0;$<E;$++){let Q=O+($+.34*(C()-.5))/E*ae,G=z.clone().multiplyScalar(Kt(Q)).addScaledVector(V,zt(Q)),Z=R*(.82+.22*C()),rt=R*zt(Nn/E)*(D===Fn?.92:.84)*(.84+.24*C());q.push(s(_,A,G,Z,rt,k,N*(.55+.9*C()),{...H,tint:I*3+U(G)},C))}let W=i(_.clone().addScaledVector(A,.02*R),{...H,tint:I*3+1,u:1,t:.45,side:.5}),j=E>9?2:1;for(let $=0;$<E;$+=j)n([2],W,q[$][0],q[($+j)%E][0]);let K=[0,.25,.5,.75].map($=>q[rr(E*$)][0]);n([3],K[0],K[1],K[2],K[0],K[2],K[3]),a(_,A,z,V,R,F,O,H,C),l(_,A,z,V,R*.24,R*.34,H)}function c(_,A,R,{joint:D,flex:E,own:I,rand:P,heart:M=.34,day:L=()=>1,shut:C=0}){let[N,F]=ri(A),k=e?8:12,z={form:ke,tint:16,joint:D,flex:E,own:I},V=P()*ae,H=(W,j)=>i(W,{...z,...j,u:L(W)}),q=H(_.clone().addScaledVector(A,.05*R),{t:.5,side:.5}),O=[];for(let W=0;W<k;W++){let j=W/k*ae,K=Kt(j),$=zt(j),Q=N.clone().multiplyScalar(K).addScaledVector(F,$),G=1.09/Kt(Nn/k);O.push(H(Yt(_,Q,R*G*(1-.4*C),A,R*(.8*C-(1-C)*(.2+.17*zt(j*2+V)+.12*(P()-.5))),F,0),{t:.5+.5*$*G/1.19,side:.5+.5*K*G/1.19}))}for(let W=0;W<k;W++)n([0],q,O[W],O[(W+1)%k]);let U=k/4;for(let W=0;W<4;W++)n([1],q,O[W*U],O[W*U+U/2|0],q,O[W*U+U/2|0],O[(W+1)*U%k]);n([2,3],O[0],O[U],O[2*U],O[0],O[2*U],O[3*U]),a(_,A,N,F,R,M,V,z,P,9),l(_,A,N,F,R*.24,R*.34,z)}function r(_,A,R,{joint:D,flex:E,own:I,rand:P}){let M=Je.value?.geranium,L=M?.[Math.floor(I*7.31*M.length)%M.length],C=!L;L&&gn({put:i,faces:t},L,_,A.clone().lerp(Bu,.6).normalize(),R,{joint:D,flex:E,own:I,light:!1,turn:I*41.3,levels:["D"],tone:z=>{let V=z?z.normalize().dot(Me):0;return V>-.3?22:V>-.7?23:24}});let N=e?8:12,F={form:ke,tint:17,joint:D,flex:E,own:I},k=P()*ae;for(let z of[A,A.clone().negate()]){let[V,H]=ri(z),q=i(_.clone().addScaledVector(z,(z===A?.6:.34)*R),{...F,u:1,t:.5,side:.5}),O=(K,$)=>Array.from({length:N},(Q,G)=>{let Z=k+G/N*ae,rt=Kt(Z),lt=zt(Z),ft=K/1.19*.5;return i(Yt(_,V,R*K*rt,H,R*K*lt,z,R*$),{...F,u:0,t:.5+ft*lt,side:.5+ft*rt})}),U=O(C?1.12:.96,-.04),W=e?null:O(.62,z===A?.42:.24);for(let K=0;K<N;K++){let $=(K+1)%N;C&&(W?n([0],q,W[K],W[$],W[K],U[K],U[$],W[K],U[$],W[$]):n([0],q,U[K],U[$]))}let j=N/4;for(let K=0;K<4;K++)n([1,2],q,U[K*j],U[(K+1)*j%N]);z===A&&n([3],U[0],U[j],U[2*j],U[0],U[2*j],U[3*j])}}function a(_,A,R,D,E,I,P,M,L,C=6,N=0){let F={...M,form:Ue,tint:N},k=e?C:8,z=E*I,V=z*.7,H=Me.clone().addScaledVector(A,-A.dot(Me)).normalize(),q=[],O=i(Yt(_,A,V*(e?.8:1.02),R,0,D,0),{...F,u:1,t:1,side:.62});for(let[j,K,$]of e?[[1,.26,0]]:[[1,.1,0],[.7,.8,.72]]){let Q=[];q.push(Q);for(let G=0;G<k;G++){let Z=P+(G+(j<1?.5:0))/k*ae,rt=R.clone().multiplyScalar(Kt(Z)).addScaledVector(D,zt(Z));Q.push(i(Yt(_,rt,z*j*(.94+.12*L()),A,V*K,D,0),{...F,u:.5+.5*Kt(Z),t:$,side:.5+.5*rt.dot(H)}))}}let[U,W]=q;for(let j=0;j<k;j++){let K=U[j],$=U[(j+1)%k];if(e)n([0],O,K,$);else{let Q=W[j],G=W[(j+k-1)%k];n([0],K,$,Q,K,Q,G,O,G,Q)}}for(let j=0;j<k;j+=2)n([1],O,U[j],U[(j+2)%k]);n([2],U[0],U[k>>2],U[k>>1],U[0],U[k>>1],U[3*k>>2])}function l(_,A,R,D,E,I,P){let M={...P,form:Qe,tint:0},L=i(_.clone().addScaledVector(A,-I),{...M,u:1,t:0,side:.5}),C=[];for(let N=0;N<5;N++){let F=N/5*ae;C.push(i(Yt(_,R,E*Kt(F),D,E*zt(F),A,-.02*E),{...M,u:0,t:1,side:N%2}))}for(let N=0;N<5;N++)n([0],L,C[N],C[(N+1)%5]);n([1],L,C[0],C[2],L,C[2],C[4])}function f(_,A,R,{tint:D=0,joint:E,flex:I,own:P,rand:M,lobes:L=4}){let[C,N]=ri(A),F={form:de,joint:E,flex:I,own:P,tint:D},k=M()*ae,z=[],V=e&&D<3?3:4,H=L*V,q=i(_.clone().addScaledVector(A,-.34*R),{...F,u:1,t:0,side:.5});for(let U=0;U<H;U++){let W=U/H*L,j=Math.floor(W),K=W-j,$=k+W/L*ae,Q=R*[1,.86,1.1,.92][j%4]*He(.7,1,Js(0,zt(Nn*K))**.5),G=C.clone().multiplyScalar(Kt($)).addScaledVector(N,zt($));z.push(i(Yt(_,G,Q,A,R*(.16+.3*zt(Nn*K))-.2*Q*(j===2?1:0),N,0),{...F,u:0,t:1,side:.5+.5*G.dot(Me)}))}for(let U=0;U<H;U++)n([0],q,z[U],z[(U+1)%H]);let O=[0,1,2,3,4,5].map(U=>z[rr(U*H/6)%H]);for(let U=0;U<6;U++)n([1],q,O[U],O[(U+1)%6]);n([2],O[0],O[2],O[4],O[0],O[4],O[5]),n([3],O[0],O[2],O[4])}function d(_,A,R,{joint:D,flex:E,own:I,rand:P,day:M=()=>1}){let[L,C]=ri(A),N={form:de,tint:6,joint:D,flex:E,own:I},F=P()*ae,k=(O,U)=>i(O,{...N,...U,u:M(O)}),z=6,V=1.09/Kt(Nn/z),H=k(_.clone().addScaledVector(A,-.16*R),{t:.5,side:.5}),q=[];for(let O=0;O<z;O++){let U=F+O/z*ae,W=Kt(U),j=zt(U);q.push(k(Yt(_,L,R*V*W,C,R*V*j,A,R*(.1+.16*(P()-.5))),{t:.5+.5*j*V/1.19,side:.5+.5*W*V/1.19}))}for(let O=0;O<z;O++)n([0],H,q[O],q[(O+1)%z]);n([1],q[0],q[1],q[3],q[1],q[2],q[3],q[0],q[3],q[4],q[0],q[4],q[5]),n([2],q[0],q[2],q[4],q[0],q[4],q[5]),n([3],q[0],q[2],q[4])}function h(_,A,R,{form:D=ke,tint:E=0,joint:I,flex:P,own:M}){let[L,C]=ri(A),N=(O,U,W,j,K)=>[0,1,2].map($=>{let Q=$/3*ae;return i(Yt(_,L,W*Kt(Q),C,W*zt(Q),A,U),{form:O,tint:K,joint:I,flex:P,own:M,u:.5*($%2),t:j,side:$/2})}),F=E*3+1,k=i(_.clone(),{form:Qe,tint:0,joint:I,flex:P,own:M,u:1,t:0,side:.5}),z=N(Qe,.9*R,.52*R,1,0),V=N(D,.8*R,.46*R,.3,F),H=N(D,1.7*R,.4*R,.9,F),q=i(_.clone().addScaledVector(A,2.25*R),{form:D,tint:F,joint:I,flex:P,own:M,u:.2,t:1,side:.5});for(let O=0;O<3;O++){let U=(O+1)%3;n([0],k,z[O],z[U],V[O],V[U],H[U],V[O],H[U],H[O],H[O],H[U],q)}n([1],k,z[0],z[1],V[0],V[1],q),n([2],V[0],V[1],q)}function p(_,A,R,D,{flex:E,rand:I,joint:P=_,own:M=0,bend:L=.55,belly:C=.42,fold:N=.34,mixes:F=[0,1,2,0,1,2,3],face:k=null}){let z=new B(A.x,0,A.z);z.lengthSq()<1e-6&&z.set(.7,0,.7),z.normalize();let V=new B(0,1,0).cross(z).normalize(),H=[],q=e?[.24,.62]:[.2,C+.04,.66,.85],O=(I()-.5)*.5,U={form:Ze,joint:P,flex:E,own:M},W=Y=>_.clone().addScaledVector(A,R*Y).addScaledVector(z,R*.1*L*Y*Y).add(new B(0,-R*L*Y*Y*Y,0)),j=Y=>D*zt(Nn*Y**(Math.log(.5)/Math.log(C)))**.85,K=Y=>{let J=W(os(1,Y+.05)).sub(W(Js(0,Y-.05))).normalize(),it=J.clone().cross(V).negate();return(k?it.dot(k)<0:it.y<0)&&it.negate(),it.addScaledVector(V,O).normalize()},$=[-1,1].map(Y=>K(.5).addScaledVector(V,-Y*N*1.5).normalize().dot(Me)),Q=($[0]>$[1]?0:1)+2*F[Math.floor(I()*F.length)],G=(Y,J,it,st)=>i(Y,{...U,tint:Q,u:J,t:it,side:st}),Z=G(_,1,0,.5),rt=G(W(1),.55,1,.5);e||I();for(let Y of q){let J=W(Y),it=K(Y),st=j(Y)*(.93+.14*I()),ht=V.clone().addScaledVector(it,-V.dot(it)).normalize();H.push([G(Yt(J,ht,-st,it,st*N,A,0),0,Y,0),G(J,1,Y,.5),G(Yt(J,ht,st,it,st*N,A,0),0,Y,1)])}let[lt,...ft]=H,at=H.at(-1);n([0],Z,lt[0],lt[1],Z,lt[1],lt[2]);let ot=lt;for(let Y of ft)n([0],ot[0],Y[0],Y[1],ot[0],Y[1],ot[1],ot[1],Y[1],Y[2],ot[1],Y[2],ot[2]),ot=Y;n([0],at[0],rt,at[1],at[1],rt,at[2]);let tt=H[e?0:1];n([1],Z,tt[0],tt[1],Z,tt[1],tt[2],tt[0],rt,tt[1],tt[1],rt,tt[2]),n([2],Z,tt[0],rt,Z,rt,tt[2]),n([3],Z,tt[0],rt)}let m=(_,A,R,D)=>{A!==R&&R!==D&&A!==D&&n(_,A,R,D)},v=(_,A,R)=>{let D=0,E=0;for(;D<A.length-1||E<R.length-1;)E===R.length-1||D<A.length-1&&A[D+1][1]<=R[E+1][1]?(m(_,A[D][0],A[D+1][0],R[E][0]),D++):(m(_,A[D][0],R[E+1][0],R[E][0]),E++)},u=[[.34,-.2],[1.098,-.1],[1.098,.2],[1.098,.5],[.5,.93]],g=[[.34,-.2],[1.098,-.1],[1.098,.5],[.5,.93]];function x(_,A,R,D,{flex:E,rand:I,joint:P=_,own:M=0,bend:L=.3,cup:C=.24,mixes:N=[0,1,2],face:F=null,plain:k=!1,day:z=1,kin:V=0}){let H=new B(A.x,0,A.z);H.lengthSq()<1e-6&&H.set(.7,0,.7),H.normalize();let q=e||k,O=q?g:u,U=I()*ae,W=(I()-.5)*.7,j=Y=>_.clone().addScaledVector(A,R*Y).addScaledVector(H,R*.1*L*Y*or(Y)).add(new B(0,-R*L*Js(0,Y)**2.4,0)),K=j(.7).sub(j(.2)).normalize(),$=(F||new B(0,1,0)).clone();$.addScaledVector(K,-$.dot(K)).normalize().addScaledVector(K.clone().cross($),W).normalize();let Q=$.clone().cross(K).normalize(),G=16+(Yt($,Q,.8,$,0,$,0).dot(Me)>Yt($,Q,-.8,$,0,$,0).dot(Me)?0:1)+2*N[Math.floor(I()*N.length)],Z={form:Ze,tint:G,joint:P,flex:E,own:M,kin:V},rt=(Y,J)=>i(Yt(j(J),Q,Y*D,$,D*(C*Y*Y+.075*zt(J*8+U+2*Y)*or(Y)),A,0),{...Z,u:z,t:(J+.2)/1.25,side:.5+.455*Y}),lt=rt(0,0),ft=rt(0,1.05),at=(q?[.45]:[.3,.64]).map(Y=>[rt(0,Y),Y]),ot=[-1,1].map(Y=>O.map(([J,it])=>[rt(Y*J,it),it]));for(let Y=q?10:18;Y--;)I();q||(I(),I());let tt=Q.clone().cross(A).dot($)>0;ot.forEach((Y,J)=>{let it=Y.length-1,st=[[lt,-.3],...at,[ft,1.05]],ht=dt=>[[lt,-.3],...dt,[ft,1.05]],vt=(dt,et,nt)=>J>0===tt?v(dt,et,nt):v(dt,nt,et);vt([0],ht(Y),st);let mt=[[lt,-.3],[ft,1.05]];vt([1],ht(q?Y:[Y[0],Y[1],Y[3],Y[4]]),mt),vt([2],ht(e?[Y[it-1]]:[Y[1],Y[it-1]]),mt),k||vt([3],ht([Y[it-1]]),mt)})}let T=[[1.02,.16],[1.09,.42],[1.09,.74],[.76,1.05]],w=[[1.02,.16],[1.09,.72],[.76,1.05]];function S(_,A,R,{tint:D,petals:E=6,open:I=.6,joint:P,flex:M,own:L,rand:C}){let[N,F]=ri(A),k={form:Fn,joint:P,flex:M,own:L},z=C()*ae,V=[],H=He(.82,.46,I),q=He(.8,.96,I),O=Nn/E*1.34;for(let $=0;$<E;$++){let Q=z+($+.22*(C()-.5))/E*ae,G=.9+.18*C(),Z=C()*ae,rt=N.clone().multiplyScalar(Kt(Q)).addScaledVector(F,zt(Q)),lt=A.dot(Me)*.55-rt.dot(Me)*H+rt.dot(Me)*.35+.34*(C()-.5),ft={...k,tint:16+D*3+(lt>.26?0:lt>-.1?1:2)},at=(et,nt,Tt)=>{let Lt=Q+et*O*(1-.1*nt),Rt=N.clone().multiplyScalar(Kt(Lt)).addScaledVector(F,zt(Lt)),oe=R*q*G*nt;return i(Yt(_,Rt,oe,A,R*(H*nt*nt+.075*et*zi(nt*1.6)+.045*zt(et*5+Z)*nt-.1*zi(nt-.8)),F,0),{...ft,u:Tt,t:nt/1.1,side:.5+.455*et})},ot=e?w:T,tt=at(0,.05,1),Y=et=>ot.map(([nt,Tt])=>[at(et*nt,Tt,0),Tt]),J=Y(-1),it=Y(1),st=[at(0,1.08,0),1.2],ht=e?[]:[[at(.02,.62,1),.62]],vt=[tt,0],mt=[vt,...ht,st];v([0],[vt,...it,st],mt),v([0],mt,[vt,...J,st]);for(let et=e?12:24;et--;)C();let dt=e?[0,1,2]:[0,2,3];v([1],[vt,...dt.map(et=>it[et]),st],[vt,st]),v([1],[vt,st],[vt,...dt.map(et=>J[et]),st]),V.push([J[dt.at(-2)][0],it[dt.at(-2)][0],st[0]])}let U=i(_.clone().addScaledVector(A,.02*R),{...k,tint:16+D*3+1,u:1,t:.4,side:.5});for(let[$,Q,G]of V)n([2],U,$,Q,$,G,Q);let W=[0,.25,.5,.75].map($=>V[rr(E*$)%E][2]);n([3],W[0],W[1],W[2],W[0],W[2],W[3]),a(_.clone().addScaledVector(A,.05*R),A,N,F,R,.215,z,k,C,6,1);let j=e?7:15,K={...k,form:Ue,tint:1,u:1};for(let $=0;$<j;$++){let Q=z+($+.5*C())/j*ae,G=N.clone().multiplyScalar(Kt(Q)).addScaledVector(F,zt(Q)),Z=A.clone().cross(G),rt=R*(.31+.085*($%2)+.03*C()),lt=R*(e?.04:.03),ft=Yt(_,G,rt,A,R*.17,G,0),at={...K,t:1,side:C()<.3?.2:.8};n([0],i(Yt(ft,G,-lt,Z,0,G,0),at),i(Yt(ft,Z,lt,G,.5*lt,G,0),at),i(Yt(ft,Z,-lt,G,.5*lt,G,0),at))}l(_,A,N,F,R*.2,R*.26,k)}function b(_,A,R,D,{flex:E,rand:I,own:P=0,over:M=.9,mixes:L=[1]}){let C=new B(A.x,0,A.z).normalize(),N=new B(0,1,0).cross(C),F=e?4:7,k=(N.dot(Me)<0?1:0)+2*L[Math.floor(I()*L.length)],z=[],V=(I()-.5)*.5;for(let O=0;O<=F;O++){let U=O/F,W=_.clone().addScaledVector(A,R*U).addScaledVector(C,R*.34*M*U*U).add(new B(0,-R*.52*M*U**2.6,0)),j=D*os(1,.6+1.2*U)*(1-U**1.7),K={form:Ze,tint:k,joint:null,flex:E*U**1.3,own:P,t:U},$=N.clone().addScaledVector(C,V*U).normalize();z.push(O===F?[i(W,{...K,u:.5,side:.5})]:[i(Yt(W,$,-j,N,0,new B(0,1,0),j*.35),{...K,u:0,side:0}),i(W,{...K,u:1,side:.5}),i(Yt(W,$,j,N,0,new B(0,1,0),j*.35),{...K,u:0,side:1})])}let H=(O,U,W,j)=>{W.length===1?j?n(O,U[0],W[0],U[1],U[1],W[0],U[2]):n(O,U[0],W[0],U[2]):j?n(O,U[0],W[0],W[1],U[0],W[1],U[1],U[1],W[1],W[2],U[1],W[2],U[2]):n(O,U[0],W[0],W[2],U[0],W[2],U[2])};for(let O=0;O<F;O++)H([0],z[O],z[O+1],!0);let q=z[F>>1];{let O=z[0];for(let U of e?[1,2,3,4]:[2,3,4,5,7])H([1],O,z[U]),O=z[U]}H([2],z[0],q),H([2],q,z[F])}function y(_,A,R,D=0,E=!0){let I=null,P=_.map((L,C)=>{let N=C/(_.length-1),F={form:zu,tint:D,flex:A(L),own:R(N),t:N,side:.5};return[i(L,{...F,u:0}),i(L,{...F,u:1})]}),M=(L,C,N)=>n(L,C[0],C[1],N[0],N[0],C[1],N[1]);for(let L of P)I&&M([0],I,L),I=L;if(P.length>3){let L=P[P.length>>1],C=e?[1]:[1,2];M(C,P[0],L),M(C,L,I),e&&M([2],P[0],I)}else M(E?[1,2]:[1],P[0],I);E&&M([3],P[0],I)}return{head:o,disc:c,ball:r,bloom:S,round3:f,coin:d,bud:h,leaf:p,broad:x,blade:b,stalk:y,put:i,faces:t,face:n}}var ss=(i,t,e,n)=>Array.from({length:n+1},(s,o)=>{let c=o/n,r=1-c;return i.clone().multiplyScalar(r*r).addScaledVector(t,2*r*c).addScaledVector(e,c*c)});function qa(i,{root:t,kind:e,H:n,seed:s,heads:o=0,lean:c=[0,0],light:r=!1,leaves:a=6,tall:l=!1,big:f=1,tint:d=s&1,sunward:h=0,look:p=null,nest:m=0}){let v=m?C=>zi(.5+((C.y-t.y)/n-m)*2.2):()=>1,u=e===Ou;u&&(e=de);let g=Ot(s),x=g()*ae,T=C=>zi((C.y-t.y)/n)**1.35,w=(C,N,F)=>new B(t.x+c[0]*F/n+N*Kt(C),t.y+F,t.z+c[1]*F/n+N*zt(C)),S=o||(e===ke?7+Math.floor(g()*4):e===de?13+Math.floor(g()*5):3),b=e===ke?.034*f*(.94+.12*g()):e===de?(u?.019:.0155)*f:.033*f,y=r?2:3,_=[],A=u?.2:e===de?.19:l?.118:.235,R=b*(e===ke?1.42:e===de?1.45:2.4);for(let C=0;_.length<S&&C<260;C++){let N=_.length/S,F=n*(He(1,u?.8:e===de?.6:l?.46:.66,N**1.1)-.06*g()),k=x+_.length*2.39996+(g()-.5)*1.5,z=n*A*(_.length?.35+.65*Uu(N)*(.55+.6*g()):.1*g())*(1+C/400),V=w(k,z,F);_.every(H=>H.p.distanceTo(V)>R*(C>150?.8:1))&&_.push({p:V,a:k,r:z,k:N})}let D=l?[w(0,0,-.03),w(x+2,n*.05,n*.45),w(x,n*.03,n*.88)]:null,E=C=>{let N=1-C,[F,k,z]=D;return F.clone().multiplyScalar(N*N).addScaledVector(k,2*N*C).addScaledVector(z,C*C)},I=w(x,.012,n*(e===de?.3:.36)),P=w(0,0,-.03);l?i.stalk(ss(...D,r?4:6),T,C=>He(1.15,.55,C),0):i.stalk(ss(P,w(x+2,.01,n*.18),I,r?2:3),T,C=>He(1,.78,C),0);let M=[I,w(x+1.9,n*.045,n*.5),w(x+4.1,n*.055,n*.58)];for(let C=1;C<3&&!l;C++)i.stalk(ss(M[C-1],M[C-1].clone().lerp(M[C],.5).add(new B(.004,.006,-.003)),M[C],2),T,()=>.7,0,C<2);for(let[C,{p:N,a:F,r:k,k:z}]of _.entries()){let V=m&&l&&C%4===2,H=m&&l&&(C===0&&s%2===0||C%7===4),q=g(),O=e===de?.3+.6*g():(.16+.42*zi(k/(n*.2)))*(.6+.8*g()),U=F+(g()-.5)*1.5,W=(V?p.clone().applyAxisAngle(new B(0,1,0),(g()<.5?-1:1)*(.85+.4*g())).setY(.35):new B(Kt(U)*zt(O),Kt(O),zt(U)*zt(O)).addScaledVector(Me,h).addScaledVector(p||Me,p?.35+.5*g():0)).normalize(),j=N.clone().addScaledVector(W,-b*(e===de?.5:.34)),K=l?E(zi((j.y-t.y)/n-.1-.9*k/n)):M.reduce((G,Z)=>Z.y<j.y-n*.1&&Z.distanceTo(j)<G.distanceTo(j)?Z:G,M[0]),$=K.clone().lerp(j,.55).addScaledVector(W,(l?-.3:-.16)*K.distanceTo(j));$.y=os($.y,j.y-.004),i.stalk(ss(K,$,j,y),T,G=>He(.62,e===de?.4:.5,G),1,_.length<4||z<.35);let Q={joint:j,flex:T(j),own:q,rand:g,day:v};e===de&&m?i.coin(N,W,b*(.9+.4*g()),Q):e===de?i.round3(N,W,b*(.8+.45*g()),{...Q,tint:(g()<.3?1:g()<.22?2:0)+(u?3:0),lobes:g()<.5?3:u?5:4}):l?i.disc(N,W,b*(.82+.3*g()),{...Q,shut:H?.62:0}):i.head(N,W,b*(.86+.2*g()),e===ke?{...Q,petals:11+Math.floor(g()*3)}:{...Q,form:Fn,tint:d,petals:8,heart:.22,droop:.3})}if(e!==de&&!m)for(let C=0;C<(e===ke?2:1);C++){let N=null,F=b*1.3;for(let q=0;q<7;q++){let O=x+C*3.1+q*.9,U=w(O,n*(.22+.07*g()),n*(.62+.26*g())),W=M[C],j=os(..._.flatMap(K=>[.45,.75,1].map($=>W.clone().lerp(U,$).distanceTo(K.p))));j>F&&(F=j,N={a:O,p:U,from:W})}if(!N)continue;let{a:k,p:z,from:V}=N,H=new B(Kt(k)*.45,.85,zt(k)*.45).normalize();_.push({p:z}),i.stalk(ss(V,V.clone().lerp(z,.55).addScaledVector(H,-.02),z,2),T,()=>.66,1,!1),i.bud(z,H,b*.27,{form:e,tint:e===Fn?d:0,joint:z,flex:T(z),own:g()})}let L=e===Fn?4:a;for(let C=0;C<L;C++){let N=C/(L-1),F=n*He(.05,.46,N**1.1),k=x+.7+C*2.2+(g()-.5)*.7,z=He(1.05,.8,N)+.35*(g()-.5),V=n*He(.42,.24,N)*(.86+.3*g()),H=w(x+2,.006,F),q=new B(Kt(k)*Kt(z),zt(z),zt(k)*Kt(z));i.leaf(H,q,V,V*He(.105,.135,g()),{flex:T(H),rand:g,own:g(),bend:He(.42,.22,N)*(.6+.8*g())})}}var X=i=>`vec3(${[16,8,0].map(e=>{let n=(i>>e&255)/255;return(n<=.04045?n/12.92:((n+.055)/1.055)**2.4).toFixed(4)})})`,Xa=`
float cutAt(float a,float x){return clamp((x-a)/max(fwidth(x),.0001)+.5,0.,1.);}
float cutKin=0.;
float cutLeft=1.;

float leafCut(float X,float Y,float own,float ph){
  float a=abs(X),s=clamp((Y+.16)/1.19,.0001,.9999),w=2.377*sqrt(s)*pow(1.-s,.80)*(1.-.42*clamp((s-.62)/.38,0.,1.)); w*=.985+.045*sin(Y*11.+ph+sign(X)*1.7)+.018*sin(Y*27.-ph*2.+X);
  float d=min(w-a,(Y+.42*a+.015)*2.1);
  if(fract(own*11.3)>.75){ float q=.30+.45*fract(own*5.7),e=fract(own*3.1)<.5?-1.:1.; vec2 v=vec2(X-e*(1.02-.35*q*q),(Y-q)*2.1); d=min(d,length(v)-.24-.045*sin(atan(v.y,v.x)*7.+ph)); }
  if(fract(own*23.9)>.80){ vec2 v=vec2(X-.42*sin(ph*3.),(Y-.55)*2.1); d=min(d,length(v)-.13-.03*sin(atan(v.y,v.x)*3.+ph)); }
  return d;
}

float mantleCut(float X,float Y,float own,float ph){
  vec2 v=vec2(X*.75,Y-.44); float ang=atan(v.x,v.y),r=.58*(.92+.08*sqrt(abs(cos(ang*4.5+.3*sin(ph)))))+.008*sin(ang*63.+ph);
  float d=r-length(v); if(Y<.26)d=min(d,abs(X*.75)-.006-.06*(.26-Y)); return d;
}

float petalCut(float X,float Y,float own,float ph){
  float b=clamp((Y-.58)/.46,0.,1.),w=(.80+.20*sin(clamp(Y/.58,0.,1.)*1.5708))*sqrt(max(0.,1.-pow(b,2.4)));
  return min(w-abs(X)+.025*sin(Y*9.+ph)*b,(1.02-.055*exp(-X*X*26.)+.012*sin(X*6.+ph)-Y)*1.6);
}


float greenWide(float kind,float s){ s=clamp(s,.0001,.9999); return kind<.5?2.72*pow(s,.6)*pow(1.-s,.9):kind<1.5?2.13*sqrt(s)*pow(1.-s,.6):1.83*pow(s,.35)*pow(1.-s,.8); }
vec3 greenPaper(float tint,float u,float t,float side,float own,float under){
  float kind=floor(tint/8.+.01),m=tint-8.*kind,ph=own*6.2832+m,X=(side-.5)*2.2,Y=t; vec3 c;
  vec3 lit=m<.5?${X(13292122)}:m<1.5?${X(10271808)}:m<2.5?${X(8170600)}:m<3.5?${X(14077796)}:m<4.5?${X(6985278)}:m<5.5?${X(4220986)}:m<6.5?${X(12372816)}:${X(13688988)};
  vec3 mid=m<.5?${X(10269760)}:m<1.5?${X(6261820)}:m<2.5?${X(4158552)}:m<3.5?${X(10659914)}:m<4.5?${X(3893830)}:m<5.5?${X(2378304)}:m<6.5?${X(8167998)}:${X(9222802)};
  vec3 low=m<.5?${X(5406792)}:m<1.5?${X(3104328)}:m<2.5?${X(2380870)}:m<3.5?${X(5929546)}:m<4.5?${X(2050626)}:m<5.5?${X(1389616)}:m<6.5?${X(4157512)}:${X(4882544)};
  if(kind>2.5){

    float s=abs(side-.5)*2.,px=max(fwidth(side)*14.4,fwidth(t)*3.2)*1.1+.0001; cutLeft=clamp((.46*(1.-s*s)-t)/max(fwidth(t),.0001)+.5,0.,1.); c=low*.55;
    for(int i=0;i<6;i++){
      float k=float(i),o=k*.41+own*7.,q=side*(6.6+.35*k)+o,id=floor(q),r=fract(id*.618+k*.27+own*3.1),e0=abs((id+.5-o)/(6.6+.35*k)-.5)*2.,l=(t-(.50-.11*k)-.20*(r-.3)+.44*e0*e0*e0+.05)/(.22+.14*fract(r*7.)),lean_=(fract(r*13.)-.5)*1.5,x=(fract(q)-.5)*2.+lean_*(l-.35);
      float w=greenWide(0.,l*.92+.02)*(.52+.20*fract(r*5.))*step(0.,l)*step(l,1.)*step(e0,.80),d=w-abs(x),e=clamp(d/px+.5,0.,1.)*step(.0001,w),turn=x*(r<.5?1.:-1.);
      vec3 g=r<.40?low:r<.80?mix(low,mid,.65):mid; g=mix(g,r>.72?lit:mid,.85*clamp((turn+.55*(l-.55)-.08*sin(l*9.+r*20.))/px+.5,0.,1.)*step(.30,r));
      g=mix(g,lit,.55*clamp((.07-d)/px+.5,0.,1.)*step(0.,turn)*step(.35,r)*clamp(1.5-px*4.,0.,1.)); g*=.60+.10*k; c=mix(c,g,e); cutLeft=max(cutLeft,e);
    }
    c*=mix(vec3(.45,.55,.62),vec3(1.),clamp((t-.16-.05*sin(side*19.+ph))/max(fwidth(t),.0001)+.5,0.,1.)); return c;
  }
  float a=abs(X),w=greenWide(kind,Y),tooth=.030*sin(Y*23.+ph)+.022*sin(Y*47.-ph*2.+X*5.),near=clamp(2.-fwidth(X)*15.,0.,1.),d;
  if(kind>1.5){

    float N=13.,q=(Y-.13*a)*N+(X>0.?.5:0.),f=abs(fract(q)-.5),id=floor(q),px=max(fwidth(Y)*N,fwidth(X)*1.6)+.0001,r=fract(id*.618+own*5.),full=sqrt(max(0.,1.-pow(a/max(w*(.88+.12*r),.02),2.2)));
    d=min((.475*full-f)/px,8.); float blur=clamp(px*1.6-.6,0.,1.); d=mix(d,(w*.82-a)/max(fwidth(X),.0001),blur); d=max(d,(.045*(1.1-Y)-a)/max(fwidth(X),.0001)); cutLeft=clamp(d+.5,0.,1.)*step(.004,Y);
    float up=(fract(q)-.5); c=mix(mid,X>0.?mix(mid,lit,.75):low,step(.30,r)*.9); c=mix(c,lit,.8*clamp((up-.10+tooth)/px+.5,0.,1.)*step(-.15,X)*(1.-blur)); c=mix(c,low,.9*clamp((-up-.16+tooth)/px+.5,0.,1.)*step(X,.2)*(1.-blur)); c=mix(c,mix(lit,mid,.3),1.-cutAt(.050*(1.05-Y),a));
  }else{
    w*=1.+.030*sin(Y*13.+ph+sign(X))+.014*sin(Y*31.-ph); d=min(w-a,min(Y,1.-Y)*4.); cutLeft=cutAt(0.,d);
    float rib=X+.07*sin(Y*3.2+ph)*Y;
    c=mix(low,mid,cutAt(-.30+.22*sin(Y*4.+ph)+2.*tooth,rib+.35*(Y-.5)));
    c=mix(c,lit,cutAt(.02+tooth,rib)*cutAt(.10+.16*sin(ph*3.)+2.*tooth,Y)*(1.-cutAt(.80+.16*sin(ph*5.)+tooth,Y+.28*a)));
    c=mix(c,mid,.8*step(.45,fract(own*7.3))*cutAt(.30,X)*(1.-cutAt(.16+.05*sin(X*9.+ph),abs(Y-.35-.3*fract(own*3.7)-.2*X))));
    float vein=kind<.5?abs(fract(rib/max(w,.05)*2.6+.25)-.5):abs(fract((Y-.34*a)*6.+(X>0.?.5:0.))-.5);
    c=mix(c,c*.72,.42*near*(1.-cutAt(kind<.5?.10:.07,vein))*cutAt(.10,Y)*(1.-cutAt(.86+tooth,Y))*cutAt(.10,a));
    c=mix(c,mix(lit,${X(15133629)},.42),.85*clamp(2.2-fwidth(X)*9.,0.,1.)*(1.-cutAt(.075*(1.10-Y),abs(rib))));
    c=mix(c,mix(lit,${X(15659204)},.30),.75*(1.-cutAt(.085+tooth,d))*cutAt(.05,X)*step(.35,fract(own*5.1)));
  }
  vec3 back=mix(mix(mid,lit,.55),vec3(dot(lit,vec3(.3,.6,.1)))*vec3(1.,1.06,.66),.34); back=mix(back,mid,.55*(1.-cutAt(-.05+tooth,X))); back=mix(back,lit*1.15,(1.-cutAt(.07*(1.1-Y),a))*.8); c=mix(c,back,under*.92);
  c*=mix(vec3(.44,.56,.56),vec3(1.),cutAt(.46+.10*sin(X*3.+ph)+tooth,u)); c*=mix(vec3(.52,.62,.72),vec3(1.),cutAt(.17+.05*sin(X*4.-ph)+tooth,u)); return c;
}

vec3 nestled(vec3 c,vec2 p,float u,float own){ return c*mix(vec3(.44,.47,.66),vec3(1.),cutAt(.5+.05*sin(p.x*11.+own*20.),u)); }

vec3 goldPaper(vec2 p,float own,float under){
  float px=max(length(dFdx(p)),length(dFdy(p)))+.0001,n=fract(own*5.3)<.5?4.:5.; vec3 c=${X(12742428)}; cutLeft=clamp((.30-length(p))/px+.5,0.,1.);
  for(int i=0;i<5;i++){
    float k=float(i); if(k>n-.5)break; float h=fract(k*.618+own*7.),a=(k+.22*(h-.5))/n*6.2831853+own*9.,z=(n<4.5?.47:.44)*(1.+.12*(h-.5)); vec2 q=p-(.98-z)*vec2(cos(a),sin(a)); float d=z-length(q),e=clamp(d/px+.5,0.,1.),lit=.5+.45*(p.x*.7+p.y*.5)+.5*(h-.5);
    vec3 g=lit>.62?${X(16170821)}:lit>.36?${X(15705392)}:${X(14715430)};
    g=mix(g,g*vec3(.84,.68,.52),clamp((.30+.08*sin(q.x*17.+h*9.)-length(p))/px+.5,0.,1.)); g=mix(g,${X(16505990)},.7*clamp((.055-d)/px+.5,0.,1.)*step(.40,lit)*step(.45,length(p))*clamp(1.6-px*10.,0.,1.));
    c=mix(c,${X(12084508)},clamp((d+.05)/px+.5,0.,1.)*(1.-e)*.75*step(.5,k)*cutLeft); c=mix(c,g,e); cutLeft=max(cutLeft,e);
  }
  c=mix(c,${X(10112792)},clamp((.10-length(p))/px+.5,0.,1.)); return mix(c,c*vec3(.80,.66,.52),under);
}

vec3 discPaper(vec2 p,float own,float under){
  float r=length(p),a=atan(p.y,p.x)/6.2831853+.5,px=max(length(dFdx(p)),length(dFdy(p)))+.0001,n=floor(11.5+2.4*fract(own*7.3)); vec3 c=${X(6968750)}; cutLeft=clamp((.42-r)/px+.5,0.,1.);
  for(int i=0;i<2;i++){
    float k=float(i),q=a*n+.5*k+own*3.,id=mod(floor(q),n),h=fract(id*.618+own*5.+k*.37),f=fract(q)-.5+.10*(h-.5),x=sin(f*6.2831853/n)*r,L=(.84+.16*fract(h*7.))*(k<.5?.94:1.),s=r/L,b=max(0.,(s-.62)/.38),w=(k<.5?.185:.200)*(.50+.50*min(1.,s/.62))*sqrt(max(0.,1.-b*b));
    float d=w-abs(x)-.012*step(.8,s)*sin(x*70.+h*20.),e=clamp(d/px+.5,0.,1.)*step(.0001,w),top_=.5+.5*p.x/max(r,.01)+.5*(h-.5);
    vec3 g=k<.5?${X(8350660)}:top_>.62?${X(12366060)}:top_>.28?${X(10851551)}:${X(9206223)};
    g=mix(g,g*vec3(.76,.70,.86),.85*clamp((.52+.10*sin(x*40.+h*9.)-s)/px*1.+.5,0.,1.)); g=mix(g,g*vec3(.84,.80,.92),clamp((-x-.02)/px+.5,0.,1.)*step(.5,k)*.8);
    g=mix(g,${X(15328248)},(k<.5?.35:.85)*clamp((.030-d)/px+.5,0.,1.)*step(.55,s)*clamp(1.6-px*14.,0.,1.)); c=mix(c,g,e); cutLeft=max(cutLeft,e);
  }
  return mix(c,mix(c,${X(8352692)},.65)*.88,under);
}

vec3 ballPaper(vec2 p,float own){
  float px=max(length(dFdx(p)),length(dFdy(p)))+.0001; vec3 c=${X(11022904)}; cutLeft=clamp((.58-length(p))/px+.5,0.,1.);
  for(int i=0;i<9;i++){
    float k=float(i),h=fract(k*.618+own*7.),a=k*.8976+own*6.+.35*h,far=k<6.5?.66:.22; if(k>6.5) a=k*3.1416+own*9.;
    vec2 q=p-far*vec2(cos(a),sin(a)); float r=length(q),b=atan(q.y,q.x)+h*6.,five=abs(cos(2.5*b)),R=(.35+.06*h)*(.66+.34*sqrt(five)),d=R-r,e=clamp(d/px+.5,0.,1.),lit=.5+.40*(p.y-p.x*.5)+.45*(h-.5);
    vec3 g=lit>.62?${X(16751250)}*1.30:lit>.34?${X(15882844)}*1.22:${X(13384262)}*1.12;
    g=mix(g,g*vec3(.78,.50,.55),clamp((.085-r)/px+.5,0.,1.)); g=mix(g,g*vec3(.80,.62,.66),clamp((.024-five*r)/px+.5,0.,1.)*step(.10,r)); g=mix(g,${X(16759990)},.75*clamp((.026-d)/px+.5,0.,1.)*step(.36,lit)*clamp(1.6-px*14.,0.,1.));
    c=mix(c,${X(11022904)},clamp((d+.035)/px+.5,0.,1.)*(1.-e)*.7*cutLeft); c=mix(c,g,e); cutLeft=max(cutLeft,e);
  }
  return c;
}



float laceMin=0.;
float segD(vec2 p,vec2 a,vec2 b,float w){ vec2 pa=p-a,ba=b-a; float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); return max(w*(1.-.40*h),laceMin)-length(pa-ba*h); }
float laceCut(vec2 p,float ph){
  float d=segD(p,vec2(0.,-.05),vec2(.01*sin(ph),.30),.017);
  for(int a=0;a<3;a++){
    float A=float(a)-1.,ang=A*(.58+.08*sin(ph*2.+A))+.06*sin(ph+A*2.),L=a==1?.70:.52*(.92+.16*fract(ph*.37+A)); vec2 o=vec2(.01*sin(ph),.30),dir=vec2(sin(ang),cos(ang)),nor=vec2(dir.y,-dir.x),e=o+dir*L;
    d=max(d,segD(p,o,e,.013));
    for(int i=0;i<3;i++){
      float k=float(i),f=.24+.25*k,sg=mod(k+float(a),2.)<.5?1.:-1.,l=L*(.50-.12*k)*(.90+.20*fract(ph*1.7+k*.61+A)); vec2 b=o+dir*L*f,n=nor*sg,m=b+(n*.78+dir*.62)*l*.42;
      d=max(d,segD(p,b,m,.012)); d=max(d,segD(p,m,m+(n*.45+dir*.90)*l*.58,.010)); d=max(d,segD(p,m,m+(n*.96+dir*.28)*l*.50,.009));
    }
    d=max(d,segD(p,e,e+(dir+nor*.55)*.10,.009)); d=max(d,segD(p,e,e+dir*.12,.010)); d=max(d,segD(p,e,e+(dir-nor*.55)*.10,.009));
  }
  return d;
}
vec3 lacePaper(float t,float side,float own,float under){
  vec2 p=vec2((side-.5)*.84,t); float ph=own*6.2832,px=max(fwidth(p.x),fwidth(p.y))+.0001; laceMin=px*.75; float d=laceCut(p,ph); cutLeft=clamp(d/px+.5,0.,1.);
  vec3 c=mix(${X(5796708)},${X(9809306)},clamp(.25+.55*t+.35*(fract(own*7.1)-.5),0.,1.));
  c=mix(c,${X(11847090)},.35*clamp(1.-d/max(.006,px*2.),0.,1.)*clamp(2.-px*60.,0.,1.));
  return mix(c,${X(10465956)},.45*under);
}
vec3 cutPaper(float form,float tint,float u,float t,float side,float own,float under){
  vec3 c; float s=abs(side-.5)*2.;

  float brush=sin(side*23.+tint*5.+own*6.3)*.5+sin(t*7.+side*11.+own*9.)*.5;
  if(form<.5){
    c=mix(mix(${X(6719818)},${X(10007142)},cutAt(.52,side)),mix(${X(6978124)},${X(10398572)},cutAt(.52,side)),min(tint,1.));
    if(tint>1.5)c=mix(${X(2112034)},${X(4153132)},cutAt(.52,side));
    if(tint>2.5)c=mix(${X(6191977)},${X(10467750)},cutAt(.52,side));
  }else if(form>.5&&form<1.5&&tint>16.5){
    return ballPaper((vec2(side,t)-.5)*2.38,own);
  }else if(form>.5&&form<1.5&&tint>15.5){
    return nestled(discPaper((vec2(side,t)-.5)*2.38,own,under),vec2(side,t),u,own);
  }else if(form>1.5&&form<2.5&&tint>5.5){
    return nestled(goldPaper((vec2(side,t)-.5)*2.38,own,under),vec2(side,t),u,own);
  }else if(form<3.5&&(form<1.5||form>2.5)){
    float full=step(15.5,tint),third=mod(tint-16.*full,3.),set=floor((tint-16.*full)/3.+.01);
    vec3 lit,mid,deep,rim;
    if(form<1.5){lit=${X(12563436)};mid=${X(10983135)};deep=${X(8481990)};rim=${X(15130872)};}
    else if(set<.5){lit=${X(15776964)};mid=${X(14851245)};deep=${X(13070219)};rim=${X(16507872)};}
    else if(set>1.5&&set<2.5){lit=${X(16747658)};mid=${X(15752806)};deep=${X(12992080)};rim=${X(16762560)};}
    else if(set>2.5&&set<3.5){lit=${X(16298664)};mid=${X(15502738)};deep=${X(13198458)};rim=${X(16768207)};}
    else if(set>3.5){lit=${X(16762044)};mid=${X(15966623)};deep=${X(13596032)};rim=${X(16770785)};}
    else{lit=${X(16183516)};mid=${X(14867659)};deep=${X(12172221)};rim=${X(16776174)};}
    if(form>2.5&&full<.5&&set>.5&&set<1.5){lit=${X(16774354)};mid=${X(16444356)};deep=${X(14667684)};rim=${X(16776170)};}
    vec3 body=third<.5?lit:third<1.5?mid:deep,low=third<.5?mid:third<1.5?deep:deep*.80;
    if(full>.5){

      float X=(side-.5)*2.2,Y=t*1.1,ph=own*6.2832+tint,rimmed=petalCut(X,Y,own,ph),tooth=.045*sin(X*9.+ph)+.030*sin(X*21.-ph*2.)+.02*sin(Y*17.+ph);
      cutLeft=cutAt(0.,rimmed);
      vec3 root=set<.5?${X(11818620)}:set<1.5?${X(12829585)}:set<2.5?${X(10497092)}:set<3.5?${X(12144492)}:${X(12608850)};
      c=mix(body,low,.72*(1.-cutAt(.10+1.6*tooth,X+.55*(Y-.35))));
      c=mix(c,rim,.55*cutAt(.62+tooth,Y)*cutAt(.02+2.*tooth,X)*(1.-cutAt(.74+tooth,X)));
      c=mix(c,low,.42*(1.-cutAt(.085,abs(fract(X*2.6+.12*sin(Y*5.+ph))-.5)))*cutAt(.34,Y)*(1.-cutAt(.80+3.*tooth,Y))*clamp(1.6-fwidth(X)*28.,0.,1.));
      c=mix(c,mix(low,deep,.6)*vec3(.90,.88,.97),.92*(1.-cutAt(-.24+.13*sin(Y*4.+ph)+tooth,X))*(1.-cutAt(.93+tooth,Y)));
      c=mix(c,root,.88*(1.-cutAt(.37+.10*cos(X*3.)+2.2*tooth,Y)));
      c=mix(c,rim,.80*(1.-cutAt(.050+.6*tooth,rimmed))*cutAt(.55,Y));
      vec3 outer=mix(mix(mid,low,.35),deep,.55*(1.-cutAt(.44+2.*tooth,Y))); outer=mix(outer,lit,.55*cutAt(.12+tooth,X)*cutAt(.52+tooth,Y));
      return mix(c,outer,under)*(1.+.03*brush);
    }
    c=mix(body,low,.75*(1.-cutAt(.52-.24*s*s+.07*brush,t)));
    c=mix(c,low,.30*cutAt(.58,side)*(1.-cutAt(.70,side))*(1.-cutAt(.84,t)));
    c=mix(c,rim,(1.-cutAt(.155+.05*brush,u))*step(.00001,fwidth(u))*(third>1.5?.62:.90));
  }else if(form<2.5){
    vec3 body=tint<.5?${X(15642160)}:tint<1.5?${X(15046186)}:${X(15909452)};
    float red=step(2.5,tint); if(red>.5)body=tint<3.5?${X(15362640)}:tint<4.5?${X(14241855)}:${X(16095868)};
    c=mix(body,body*mix(vec3(.86,.69,.52),vec3(.80,.60,.62),red),1.-cutAt(.34+.05*brush,side));
    c=mix(c,mix(${X(16308856)},${X(16758683)},red),cutAt(.60+.05*brush,side)*(1.-cutAt(.66-.5*s*s,t)));
    c=mix(c,mix(${X(13861154)},${X(12731452)},red),.8*(1.-cutAt(.10+.04*brush,u)));
  }else if(form<4.5&&tint>.5){
    c=mix(${X(1380906)},${X(4077654)},cutAt(.50+.08*brush,side)*cutAt(.35,t));
    c=mix(c,${X(6972552)},cutAt(.86,side)*cutAt(.80,t)*.6);
  }else if(form<4.5){
    c=mix(${X(14265124)},${X(15517508)},cutAt(.52+.06*brush,side)*cutAt(.30,t));
    c=mix(${X(11566879)},c,cutAt(.24+.07*sin(u*23.+own*5.),t));
    c=mix(${X(8738586)},c,cutAt(.54+.13*sin(u*37.+own*9.),t+.80*side));
  }else if(form<5.5&&tint>15.5){


    float green=tint-16.,sun=mod(green,2.)<.5?1.:-1.,mixt=floor(green*.5+.01),X=(side-.5)*2.2,Y=t*1.25-.2,ph=own*6.2832+green,kin_=step(.5,cutKin),rimmed=kin_>.5?mantleCut(X,Y,own,ph):leafCut(X,Y,own,ph); cutLeft=cutAt(0.,rimmed);
    vec3 mid=mixt<.5?${X(10531896)}:mixt<1.5?${X(6458416)}:mixt<2.5?${X(7509560)}:mixt<3.5?${X(11055182)}:mixt<4.5?${X(3826752)}:mixt<5.5?${X(2245690)}:${X(7641146)};
    vec3 light_=mixt<.5?${X(13684812)}:mixt<1.5?${X(10402360)}:mixt<2.5?${X(11716170)}:mixt<3.5?${X(13945962)}:mixt<4.5?${X(6590524)}:mixt<5.5?${X(3957814)}:${X(12504134)};
    vec3 low=mixt<.5?${X(5209162)}:mixt<1.5?${X(2906694)}:mixt<2.5?${X(3432522)}:mixt<3.5?${X(5929548)}:mixt<4.5?${X(1853504)}:mixt<5.5?${X(1191980)}:${X(3829320)};
    if(mixt>6.5){ mid=${X(11847756)}*1.35; light_=${X(14540912)}*1.45; low=${X(7182908)}*1.15; }
    float a=sun*X,wave=.13*sin(Y*5.3+ph)+.06*sin(Y*11.+X*4.+ph*2.1),tooth=.022*sin(Y*31.+ph)+.018*sin(X*27.-ph*1.7);
    c=mix(mid,mix(mid,light_,.62),cutAt(.02+wave+tooth,a*.80+.75*(Y-.44)));
    vec2 at_=vec2(a-.36-.10*sin(ph*3.),(Y-.40-.16*cos(ph))*1.45); float blot=length(at_)+.10*sin(atan(at_.y,at_.x)*3.+ph)+tooth;
    c=mix(c,light_,(1.-cutAt(.27+.07*sin(ph*5.),blot))*step(.25,fract(own*7.3)));
    c=mix(c,low,cutAt(.40+.8*wave+tooth,-a*.75-.60*(Y-.30))*.92);
    c=mix(c,low,.80*step(.5,fract(own*3.7))*(1.-cutAt(.30,length(vec2((a+.72)*.9,(Y-.74)*1.1))+.05*sin(Y*13.+ph)+tooth)));
    c=mix(c,low,.80*(1.-cutAt(.10+.05*sin(X*8.+ph)+tooth,length(vec2(X*.55,Y+.02)))));
    float near=clamp(1.9-fwidth(Y)*32.,0.,1.),vein=abs(fract((Y-.42*pow(abs(X),1.3))*3.4+.35+.18*sign(X))-.5),dark_=step(3.5,mixt)*step(mixt,5.5);
    vec3 line_=mix(mix(light_,${X(14673588)},.30),light_*1.25,dark_); if(mixt>6.5)line_=${X(6261302)};
    if(kin_>.5){
      vec2 v=vec2(X*.75,Y-.44); float ang=atan(v.x,v.y),l=length(v)/.58,lobe=abs(cos(ang*4.5)),out_=clamp(l*1.5-.15,0.,1.);
      c=mix(c,mix(c,low,.7),.45*(1.-cutAt(.28,lobe))*out_); c=mix(c,mix(c,light_,.55),.50*cutAt(.80,lobe)*out_*step(0.,sun*v.x+.2));
      float vn=abs(fract(ang*4.5/3.14159+.5)-.5)*2.; c=mix(c,mix(line_,light_,.4),.45*clamp(2.2-fwidth(Y)*17.,0.,1.)*(1.-cutAt(.035*(1.1-l),1.-vn))*cutAt(.06,l)*(1.-cutAt(.86,l)));
    }else{
    c=mix(c,line_,.85*clamp(2.2-fwidth(Y)*17.,0.,1.)*(1.-cutAt(.060*(1.06-Y)+.004*sin(Y*23.+ph),abs(X+.05*sin(Y*3.+ph)*Y)))*cutAt(-.01,Y));
    c=mix(c,line_,.42*near*(1.-cutAt(.045*(1.-.75*abs(X)),vein))*(1.-cutAt(.72+.1*sin(Y*9.+ph),abs(X)))*cutAt(.05,abs(X)));
    }
    c=mix(c,mix(line_,light_,.3),(1.-cutAt(.045,rimmed))*step(.45,fract(own*5.1))*cutAt(-.25+wave,a)*(dark_>.5?.55:.80));
    vec3 pale=mix(mix(mid,light_,.30),vec3(dot(mid,vec3(.3,.5,.2)))*vec3(1.,1.08,.70),.15); pale=mix(pale,low,.5*cutAt(.10+wave,-a));
    if(mixt>3.5&&mixt<5.5)pale=mix(light_*(mixt<4.5?1.30:1.55),mid,.55*cutAt(.10+wave,-a));
    return mix(c,pale,under*.85)*(1.+.03*brush)*mix(vec3(.46,.54,.44),vec3(1.),cutAt(.5+.12*sin(X*3.+ph),u));
  }else if(form<5.5){

    float sun=mod(tint,2.)<.5?1.-side:side,mixt=floor(tint*.5+.01);
    vec3 lit=mixt<.5?${X(11584580)}:mixt<1.5?${X(9482296)}:mixt<2.5?${X(11978834)}:mixt<3.5?${X(12895324)}:mixt<4.5?${X(6590012)}:mixt<5.5?${X(3956276)}:mixt<6.5?${X(9415738)}:${X(12962736)},dark=mixt<.5?${X(4881480)}:mixt<1.5?${X(3366986)}:mixt<2.5?${X(5932624)}:mixt<3.5?${X(7113292)}:mixt<4.5?${X(2050112)}:mixt<5.5?${X(1323052)}:mixt<6.5?${X(6261811)}:${X(8292976)};
    float half_=cutAt(.5+.05*sin(t*9.+tint),sun),hair=abs(fract(side*7.+.35*t)-.5);
    c=mix(dark,lit,half_);
    c=mix(c,c*vec3(.80,.86,.84),.62*(1.-cutAt(.10,hair))*cutAt(.10,t)*(1.-cutAt(.80+.12*brush,t)));
    c=mix(c,mix(c*1.35,${X(14081175)},half_*.8),1.-cutAt(.065,u));
    c=mix(c,${X(12767104)},cutAt(.955,u)*(1.-cutAt(.86,t)));
    if(mixt>6.5){
      float e_=abs(u-.5)*2.,near_=clamp(2.-fwidth(u)*12.,0.,1.); c=mix(c,${X(15001300)},.50*cutAt(.80,max(e_,t*t))*near_);
      vec2 g_=floor(vec2(u*7.,t*11.)+own*37.); float grain_=step(.90,fract(g_.x*.6180+g_.y*.7549+g_.x*g_.y*.1213))*cutAt(.15,t)*(1.-cutAt(.70,e_))*near_; c=mix(c,${X(14271642)},.70*grain_);
      c=mix(c,c*vec3(.60,.64,.62),under);
    }
  }else if(form>6.5){
    return greenPaper(tint,u,t,side,own,under);
  }else if(tint>3.5){
    return lacePaper(t,side,own,under);
  }else{
    c=tint>2.5?mix(${X(5994086)},${X(10138271)},cutAt(.5,side))*mix(.88,1.,cutAt(.30,t)):tint>1.5?mix(${X(11050624)},${X(14472116)},cutAt(.5,side)):tint>.5?mix(${X(5400143)},${X(9280638)},cutAt(.5,side))*mix(.86,1.,cutAt(.25,t)):mix(${X(3955252)},${X(6718015)},cutAt(.5,side));
  }
  return c*(1.+.045*brush);
}
`;Ct();var{sin:ce,cos:Xt,PI:as,abs:Vu,min:$a}=Math,pt=2*as,cr=(i,t,e)=>i+(t-i)*e,rs=de,ai=16,xt=0,Se=1,lr=2,Bt=3,Oi=4,zn=5,At=6,ci=7,tn=8,kn=9,hr=10,Ya=["white","periwinkle","coral","buttercup","harebell","scabious","poppy","spike","clover","yarrow","thrift"],Un=(i,t)=>{let e=Je.value?.[i];return e?e[Math.floor(t()*e.length)]:null},Hu=3,le=new B(.84,.242,.485).normalize(),ja=[{petals:[6,6],wide:.385,rise:.4,curl:.2,notch:.05,wave:.035,heart:.27,reach:.96},{petals:[5,5],wide:.49,rise:.42,curl:.18,notch:.03,wave:.03,heart:.19,reach:.95},{petals:[5,5],wide:.6,rise:.62,curl:.12,notch:.01,wave:.06,heart:.2,reach:.9},{petals:[5,5],wide:.62,rise:.98,curl:.05,notch:0,wave:.02,heart:.25,reach:.9}],Gu=[[-.6,.36],[0,.4],[.6,.36]],Wu=[[-1,.68],[0,.71],[1,.68]],qu=[[-.95,.82],[-.74,.93],[-.38,1],[0,1.01],[.38,1],[.74,.93],[.95,.82]];function Qs(i,t,e,n,{kind:s,open:o=1,joint:c,flex:r,own:a,rand:l,light:f=!1}){let d=s===Bt?o>.7&&Un("butter",l):(s===xt||s===Se)&&o>.3&&Un(s===xt?"white":"blue",l);if(d){gn(i,d,t,e,n,{joint:c,flex:r,own:a,light:f,turn:l()*pt,tone:Ga(s,e,cr(1.5,ja[s].rise,o),l)});return}let{put:h,faces:p}=i,m=ja[s],v=(P,...M)=>{for(let L of P)p[L].push(...M)},u=new B(0,1,0).addScaledVector(e,-e.y);u.lengthSq()<1e-4&&u.set(1,0,0).addScaledVector(e,-e.x),u.normalize();let g=e.clone().cross(u),x=m.petals[l()<.3?1:0],T=l()*pt,w=[],S={joint:c,flex:r,own:a},b=m.petals[0]/x,y=cr(1.5,m.rise,o),_=cr(.62,m.reach,o),A=P=>{let M=e.dot(le)*.55-P.dot(le)*y*.55+P.dot(le)*.3+.3*(l()-.5);return M>.2?0:M>-.1?1:2};for(let P=0;P<x;P++){let M=T+(P+.2*(l()-.5))/x*pt,L=u.clone().multiplyScalar(Xt(M)).addScaledVector(g,ce(M)),C=e.clone().cross(L),N=n*_*(.9+.2*l()),F=n*m.wide*b*(.9+.2*l()),k=y*(.8+.4*l()),z=m.curl*(.3+1.4*l()),V=l()*pt,H=.1*(l()-.5),q={...S,form:rs,tint:ai+s*4+A(L)},O=([$,Q],G)=>{let Z=G?0:m.wave*ce($*4.1+V)*Q,rt=Q>.9&&$===0?m.notch*(.4+1.2*Vu(ce(V))):0,lt=N*(Q-rt)*(1+.4*Z);return h(t.clone().addScaledVector(L,lt*(1-.06*$*$)).addScaledVector(C,F*($+H*Q)*(1-.12*(1-o))).addScaledVector(e,n*(k*Q-z*Q*Q*Q+.13*$*$*Q+.05*$*Q+(G?-.045:1.6*Z*Q))),{...q,u:G,t:Q,side:.5+.5*$})},U=O([0,.08],1),W=Gu.map(($,Q)=>O($,Q===1?1:0)),j=Wu.map(($,Q)=>O($,Q===1?1:0)),K=qu.map($=>O($,0));v([0],U,W[0],W[1],U,W[1],W[2]);for(let $ of[0,1])v([0],W[$],j[$],j[$+1],W[$],j[$+1],W[$+1]);for(let $ of[0,1])v([0],j[0],K[$],K[$+1],j[2],K[4+$],K[5+$]);v([0],j[0],K[2],j[1],j[1],K[4],j[2],j[1],K[2],K[3],j[1],K[3],K[4]),v([1],U,j[0],K[1],U,K[1],K[2],U,K[2],K[4],U,K[4],K[5],U,K[5],j[2]),w.push([K[0],K[2],K[4],K[6]])}let R=h(t.clone().addScaledVector(e,.06*n),{...S,form:rs,tint:ai+s*4+1,u:1,t:.3,side:.5});for(let[P,M,L,C]of w)v([2],R,P,M,R,M,L,R,L,C);let D=[0,1,2,3].map(P=>{let M=T+P*as/2;return h(t.clone().addScaledVector(e,y*.5*n).addScaledVector(u,1.1*_*n*Xt(M)).addScaledVector(g,1.1*_*n*ce(M)),{...S,form:rs,tint:ai+s*4+Hu,u:1,t:.5,side:.5})});v([3],D[0],D[1],D[2],D[0],D[2],D[3]),E(),I();function E(){let P=n*m.heart*(.92+.16*l()),M={...S,form:Ue,tint:8+s},L=f?5:6,C=t.clone().addScaledVector(e,(.02+1.05*y*m.heart)*n),N=(f?[[1,.16,0]]:[[1,.08,0],[.72,.62,.6]]).map(([V,H,q])=>Array.from({length:L},(O,U)=>{let W=T+(U+(V<1?.5:0))/L*pt,j=u.clone().multiplyScalar(Xt(W)).addScaledVector(g,ce(W));return h(C.clone().addScaledVector(j,P*V*(.9+.2*l())).addScaledVector(e,P*H),{...M,u:.5+.5*Xt(W),t:q,side:.5+.5*j.dot(le)})})),F=h(C.clone().addScaledVector(e,P*.74),{...M,u:.5,t:1,side:.6}),[k,z]=N;for(let V=0;V<L;V++){let H=(V+1)%L;if(f){v([0],F,k[V],k[H]);continue}let q=z[V],O=z[(V+L-1)%L];v([0],k[V],k[H],q,k[V],q,O,F,O,q)}for(let V=2;V<L;V++)v([1],k[0],k[V-1],k[V]);v([2],k[0],k[2],k[4]);for(let V=0;V<(f?5:8);V++){let H=T+(V+.6*l())/(f?5:8)*pt,q=u.clone().multiplyScalar(Xt(H)).addScaledVector(g,ce(H)),O=e.clone().cross(q),U=n*.036,W=C.clone().addScaledVector(q,P*(1.28+.34*l())).addScaledVector(e,n*(.06+.14*y+.05*l())),j={...M,u:.5,t:1,side:l()};v([0],h(W.clone().addScaledVector(q,-U),j),h(W.clone().addScaledVector(O,U).addScaledVector(q,.6*U),j),h(W.clone().addScaledVector(O,-U).addScaledVector(q,.6*U),j))}}function I(){let P={...S,form:Qe,tint:0},M=h(t.clone().addScaledVector(e,-.26*n),{...P,u:1,t:0,side:.5}),L=Array.from({length:5},(C,N)=>{let F=T+N/5*pt;return h(t.clone().addScaledVector(u,.17*n*Xt(F)).addScaledVector(g,.17*n*ce(F)).addScaledVector(e,-.02*n),{...P,u:0,t:.5,side:N%2})});for(let C=0;C<5;C++){let N=(C+1)%5,F=T+(C+.5)/5*pt,k=.5*n*_;f||v([0],M,L[C],L[N]),v([0],L[C],h(t.clone().addScaledVector(u,k*Xt(F)).addScaledVector(g,k*ce(F)).addScaledVector(e,n*((f?.28:.42)*y-(f?.11:.07))),{...P,u:0,t:1,side:C%2}),L[N])}v([1],M,L[0],L[2],M,L[2],L[4])}}var Xu=[[0,.16],[.22,.52],[.36,.34],[.56,1],[.7,.56],[.84,.74]],ju=[[0,.5],[.34,1],[.7,.72]];function li({put:i,faces:t},e,n,s,o,c,r,a){let l=a()*pt,f=c===Se;for(let d=0;d<r;d++){let h=l+(d+.5*(a()-.5))/r*pt,p=Xt(h),m=ce(h),v=c===xt||c===Bt,u=f?o*(.8+.3*a()):o*(v?.3+.12*a():.64+.2*a()),g=u*(f?.55+.35*a():v?1.5+.4*a():1+.3*a()),x=f?.006+.0025*a():v?.015+.005*a():.026+.009*a(),T=.012+.014*a(),w={form:Ze,tint:12+(d&1),joint:null,own:a()};if(c===tn){let D=new B(e+(.018+.02*a())*p,n+.012+.022*a(),s+(.018+.02*a())*m),E=.011+.004*a(),I={form:Ze,tint:12+(d&1),joint:null,own:a(),flex:.25},P=a()*pt;for(let M=0;M<3;M++){let L=new B(Xt(P+M*2.09),.22,ce(P+M*2.09)).normalize(),C=new B(-L.z,0,L.x),N=(O,U)=>i(D.clone().addScaledVector(L,E*O).addScaledVector(C,E*.42*U).add(new B(0,.12*E*O*O,0)),{...I,u:.5+.5*U,t:O,side:.5+.3*U+.2*L.dot(le)}),F=N(0,0),k=N(.35,-.95),z=N(.35,.95),V=N(.74,-.8),H=N(.74,.8),q=N(1,0);t[0].push(F,k,z,k,V,H,k,H,z,V,q,H),t[1].push(F,V,H)}continue}let S=Un(f?"narrow":c===At||c===kn?"feather":"lobed",a);if(S){let D=c===At||c===kn;Ui({put:i,faces:t},S,new B(e+T*p,n-.01,s+T*m),new B(p,0,m),D?g*.8:g,D?u*.5:u,D?.42*g*.8:x,w.tint,w.own,!1,["D"]);continue}let b=(D,E,I)=>i(new B(e+T*p+p*g*D**1.4-m*I*E,n-.01+u*D*(1.25-(f?.3:.55)*D*D)+(E?.1*I:0),s+T*m+m*g*D**1.4+p*I*E),{...w,flex:.35*D,u:E?.2:1,t:D,side:.5+.5*E}),y=(f?ju:Xu).map(([D,E])=>[b(D,-1,x*E),b(D,0,0),b(D,1,x*E)]),_=b(1,0,0),A=y.at(-1),R=y[f?1:3];for(let D=1;D<y.length;D++){let E=y[D-1],I=y[D];for(let P of[0,1])t[0].push(E[P],I[P],I[P+1],E[P],I[P+1],E[P+1])}t[0].push(A[0],_,A[1],A[1],_,A[2]),t[1].push(y[0][1],R[0],R[2],R[0],_,R[2]),d<2&&t[2].push(y[0][1],R[0],R[2],R[0],_,R[2])}}var fr=(i,t,e,n,s,o,c)=>(r,a,l,f=0,d=0)=>Array.from({length:l},(h,p)=>{let m=c+(p+f)/l*pt,v=n.clone().multiplyScalar(Xt(m)).addScaledVector(s,ce(m));return i(t.clone().addScaledVector(e,r).addScaledVector(v,a),{...o,u:.5+.5*Xt(m),t:d,side:.5+.5*v.dot(le)})}),hi=i=>{let t=new B(1,0,0).addScaledVector(i,-i.x);return t.lengthSq()<1e-4&&t.set(0,0,1).addScaledVector(i,-i.z),t.normalize(),[t,i.clone().cross(t)]};function Ka(i,t,e,n,{joint:s,flex:o,own:c,rand:r,light:a=!1}){{let E=Un("bell",r);if(E){gn(i,E,t,new B(e.x,0,e.z).normalize().multiplyScalar(1.1).add(new B(0,-1,0)).normalize(),n,{joint:s,flex:o,own:c,light:a,turn:r()*pt});return}}let{put:l,faces:f}=i,d=(E,...I)=>{for(let P of E)f[P].push(...I)},h=new B(e.x,0,e.z).normalize().multiplyScalar(1.1).add(new B(0,-1,0)).normalize(),[p,m]=hi(h),v={joint:s,flex:o,own:c,form:Ue,tint:8+Oi},u=fr(l,t,h,p,m,v,r()*pt),g=n*1.35,x=l(t,{...v,u:.5,t:0,side:.5}),T=(E,I)=>{for(let P=0;P<I.length;P++)d(E,x,I[P],I[(P+1)%I.length])},w=(E,I,P)=>{let M=I.length;for(let L=0;L<M;L++){let C=(L+1)%M;d(E,I[L],P[L],P[C],I[L],P[C],I[C])}},S=u(g*.4,n*.58,a?5:10,0,.45),b=Array.from({length:a?5:10},(E,I)=>u(g*(I%2?.9:1.02),n*(I%2?.8:1.02),a?5:10,0,I%2?.8:1)[I]),y=u(g*.1,n*.4,a?5:10,0,.3);T([0],y),w([0],y,S),w([0],S,b);let _=u(g*.1,n*.4,5,0,.3),A=u(g*.45,n*.62,5,0,.5),R=u(g,n*.95,5,.5,1);T([1],_),w([1],_,A),w([1],A,R),T([2],u(g,n*.7,3,0,.8));let D=E=>[l(t.clone().addScaledVector(E,-n*.6).addScaledVector(h,g),{...v,u:.5,t:.9,side:.5}),l(t.clone().addScaledVector(E,n*.6).addScaledVector(h,g),{...v,u:.5,t:.9,side:.5}),x];d([3],...D(p),...D(m))}function Ja(i,t,e,n,{joint:s,flex:o,own:c,rand:r,light:a=!1}){{let D=Un("scab",r);if(D){gn(i,D,t,e.clone().lerp(new B(0,1,0),.4).normalize(),n,{joint:s,flex:o,own:c,light:a,turn:r()*pt});return}}let{put:l,faces:f}=i,d=(D,...E)=>{for(let I of D)f[I].push(...E)},h=e.clone().lerp(new B(0,1,0),.4).normalize(),[p,m]=hi(h),v=r()*pt,u={joint:s,flex:o,own:c,form:Ue,tint:8+zn},g=fr(l,t,h,p,m,u,v),x=l(t.clone().addScaledVector(h,n*.32),{...u,u:.5,t:.95,side:.6}),T=(D,E)=>{for(let I=0;I<E.length;I++)d(D,x,E[I],E[(I+1)%E.length])},w=(D,E,I)=>{let P=E.length;for(let M=0;M<P;M++){let L=(M+1)%P;d(D,E[M],I[M],I[L],E[M],I[L],E[L])}},S=a?6:8,b=g(-n*.08,n*.3,S,0,0),y=g(n*.06,n*.66,S,.5,.55),_=g(n*.22,n*.44,S,0,.8);w([0],b,y),w([0],y,_),T([0],_);for(let D=0;D<9;D++){let E=v+(D+.3*r())/9*pt,I=p.clone().multiplyScalar(Xt(E)).addScaledVector(m,ce(E)),P=h.clone().cross(I),M=t.clone().addScaledVector(I,n*.58).addScaledVector(h,n*.05),L={...u,u:r(),t:.7,side:.5+.5*I.dot(le)};if(a&&D%3===2)continue;let C=(H,q,O)=>l(M.clone().addScaledVector(P,H*n).addScaledVector(I,q*n).addScaledVector(h,-.05*q*n),{...L,t:O}),N=C(-.16,0,.7),F=C(.16,0,.7),k=C(-.24,.26,.9),z=C(.24,.26,.9),V=C(0,.44,1);d(D%2?[0]:[0,1],N,F,z,N,z,k,k,z,V)}let A=g(0,n*.78,5,0,.5);T([1],A),T([2],g(0,n*.8,3,0,.6));let R=D=>[l(t.clone().addScaledVector(D,-n*.9),{...u,u:.5,t:.7,side:.5}),l(t.clone().addScaledVector(D,n*.9),{...u,u:.5,t:.7,side:.5}),x];d([3],...R(p),...R(m))}function to(i,t,e,n,{joint:s,flex:o,own:c,rand:r,light:a=!1}){{let P=Un("poppy",r);if(P){gn(i,P,t,e.clone().lerp(new B(0,1,0),.5).normalize(),n,{joint:s,flex:o,own:c,light:a,turn:r()*pt});return}}let{put:l,faces:f}=i,d=(P,...M)=>{for(let L of P)f[L].push(...M)},h=e.clone().lerp(new B(0,1,0),.5).normalize(),[p,m]=hi(h),v=r()*pt,u={joint:s,flex:o,own:c,form:Ue,tint:8+At},g={joint:s,flex:o,own:c,form:Qe,tint:0},x=P=>p.clone().multiplyScalar(Xt(P)).addScaledVector(m,ce(P)),T=(P,M,L,C,N)=>l(t.clone().addScaledVector(x(P),M*n).addScaledVector(h,L*n),C),w=(P,M,L,C,N,F)=>{let k=F?.1:.02,z=F?.62:.48,V=Array.from({length:N},()=>.07*(r()-.5)),H=[];C.forEach((q,O)=>{let U=[];for(let W=0;W<N;W++){let j=N>1?-1+2*W/(N-1):0,K=$a(1,.3+1.4*q)*(1-.06*q),$=M+j*L*.5*K,Q=O===C.length-1,G=k+z*q*q+(Q?V[W]+.06:0)-.05*j*j*q,Z=Q?.96:1,rt=x($);U.push(l(t.clone().addScaledVector(rt,q*Z*n).addScaledVector(h,G*n),{...u,u:.5+.5*j,t:O===0?.3:.62+.38*q,side:.5+.5*rt.dot(le)+.15*(F?1:0)}))}H.push(U)});for(let q=1;q<H.length;q++)for(let O=1;O<N;O++)d(P,H[q-1][O-1],H[q][O-1],H[q][O],H[q-1][O-1],H[q][O],H[q-1][O])};for(let P=0;P<4;P++){let M=v+P*as/2+.18*(r()-.5),L=P%2===1,C=(L?1.95:2.15)*(.94+.12*r());w([0],M,C,a?[.14,.55,1]:[.12,.4,.72,1],a?3:5,L),w([1],M,C,[.16,1],3,L)}let S=a?5:6,b=Array.from({length:S},(P,M)=>T(v+M/S*pt,.17,.08,{...g,u:.5,t:.3,side:.5+.5*x(v+M/S*pt).dot(le)})),y=Array.from({length:S},(P,M)=>T(v+(M+.5)/S*pt,.15,.25,{...g,u:.5,t:.7,side:.6+.4*x(v+(M+.5)/S*pt).dot(le)})),_=T(0,0,.32,{...u,u:.5,t:.05,side:.5});for(let P=0;P<S;P++){let M=(P+1)%S;d([0,1],b[P],y[P],b[M]),d([0],y[P],y[M],b[M])}for(let P=0;P<S;P++){let M=(P+1)%S;d([0,1],y[P],_,y[M])}if(!a)for(let P=0;P<12;P++){let M=v+(P+.5*r())/12*pt,L=x(M),C=h.clone().cross(L),N=t.clone().addScaledVector(L,.18*n).addScaledVector(h,.1*n);d([0],l(N.clone().addScaledVector(C,-.025*n),{...u,u:.5,t:.02,side:.4}),l(N.clone().addScaledVector(C,.025*n),{...u,u:.5,t:.02,side:.4}),l(N.clone().addScaledVector(L,.13*n).addScaledVector(h,.14*n),{...u,u:.5,t:.1,side:.6}))}let A=T(0,0,-.16,{...g,u:.5,t:.1,side:.4}),R=Array.from({length:4},(P,M)=>T(v+(M+.5)/4*pt,.16,.02,{...g,u:.5,t:.5,side:.5}));for(let P=0;P<4;P++)d([0],A,R[(P+1)%4],R[P]);let D=l(t.clone().addScaledVector(h,.22*n),{...u,u:.5,t:.1,side:.7}),E=Array.from({length:5},(P,M)=>T(v+M/5*pt,.85,.3,{...u,u:.5,t:.9,side:.5+.5*x(v+M/5*pt).dot(le)}));for(let P=0;P<5;P++)d([2],D,E[P],E[(P+1)%5]);let I=P=>[l(t.clone().addScaledVector(P,-.8*n),{...u,u:.5,t:.9,side:.5}),l(t.clone().addScaledVector(P,.8*n),{...u,u:.5,t:.9,side:.5}),l(t.clone().addScaledVector(h,.4*n),{...u,u:.5,t:.7,side:.5})];d([3],...I(p),...I(m))}function Za(i,t,e,n,{joint:s,flex:o,own:c,light:r=!1,crack:a=!1,beside:l=!1}){let{put:f,faces:d}=i,h=(E,...I)=>{for(let P of E)d[P].push(...I)},p=new B(e.x*.45,1,e.z*.45).normalize(),[m,v]=hi(p),u={joint:s,flex:o,own:c,form:Qe,tint:3},g={joint:s,flex:o,own:c,form:Ue,tint:8+At},x=r?4:6,T=n*1.05,w=n*.2,S=(E,I,P,M=0)=>Array.from({length:x},(L,C)=>{let N=(C+M)/x*pt,F=m.clone().multiplyScalar(Xt(N)).addScaledVector(v,ce(N));return f(t.clone().addScaledVector(p,T*E).addScaledVector(F,w*I),{...P,u:.5+.5*Xt(N),t:P===g?.55+.4*E:E,side:.62+.38*F.dot(le)})}),b=a?.34:0,y=a?[S(0,.55,u),S(.1,.86,g,.5),S(.3,.95,g),S(.34,1,u,.5),S(.62,.78,u),S(.86,.34,u,.5)]:[S(0,.55,u),S(.2,.96,u,.5),S(.48,.86,u),S(.76,.44,u,.5)],_=f(t.clone().addScaledVector(p,T*(1+.15*b)),{...u,u:.5,t:1,side:.5+.5*p.dot(le)});for(let E=1;E<y.length;E++)for(let I=0;I<x;I++){let P=(I+1)%x,M=y[E-1],L=y[E];h([0],M[I],L[I],L[P],M[I],L[P],M[P])}for(let E=0;E<x;E++)h([0],y.at(-1)[E],_,y.at(-1)[(E+1)%x]);let A=f(t.clone().addScaledVector(m,-w),{...u,u:0,t:.3,side:.4}),R=f(t.clone().addScaledVector(m,w),{...u,u:1,t:.3,side:.6}),D=f(t.clone().addScaledVector(p,T),{...u,u:.5,t:1,side:.5});h(l?[1,2]:[1,2,3],A,R,D)}function Qa(i,t,e,n,{kind:s,joint:o,flex:c,own:r,light:a=!1,beside:l=!1}){let{put:f,faces:d}=i,h=(D,...E)=>{for(let I of D)d[I].push(...E)},p=e.clone().lerp(new B(0,1,0),.75).normalize(),[m,v]=hi(p),u=a?4:6,g={joint:o,flex:c,own:r,form:Qe,tint:1},x=D=>m.clone().multiplyScalar(Xt(D)).addScaledVector(v,ce(D)),T=(D,E,I,P=0,M=g)=>Array.from({length:u},(L,C)=>{let N=(C+P)/u*pt,F=x(N);return f(t.clone().addScaledVector(p,D*n).addScaledVector(F,E*n),{...M,u:.5+.5*Xt(N),t:I,side:.55+.4*F.dot(le)})}),w=(D,E,I)=>{let P=f(t.clone().addScaledVector(p,I*n),{...D,u:.5,t:1,side:.6}),M=[0,1,2,3].map(C=>{let N=x(C/4*pt);return f(t.clone().addScaledVector(N,E*n),{...D,u:.5+.5*Xt(C/4*pt),t:.3,side:.5+.4*N.dot(le)})}),L=C=>[M[C],M[(C+1)%4],P];h([1],...L(0),...L(1),...L(2),...L(3)),h([2],...L(0),...L(1),...L(2)),l||h([3],...L(0),...L(2))},S=(D,E)=>{for(let I=0;I<u;I++){let P=(I+1)%u;h([0],D[I],E[I],E[P],D[I],E[P],D[P])}};if(s===At){let D={...g,tint:3},E=[T(0,.2,.02,0,D),T(.1,.075,.1,.5,D),T(.9,.08,.45,0,D),T(1.75,.06,.85,.5,D)],I=f(t.clone().addScaledVector(p,2*n),{...D,u:.5,t:1,side:.6});for(let P=1;P<E.length;P++)S(E[P-1],E[P]);for(let P=0;P<u;P++)h([0],E[3][P],I,E[3][(P+1)%u]);w(D,.09,2);return}let b={joint:o,flex:c,own:r,form:Qe,tint:0},y=[T(0,.34,.2,0,b),T(.18,.26,.6,.5,b)],_=f(t.clone().addScaledVector(p,.28*n),{...b,u:.5,t:1,side:.6});S(y[0],y[1]);for(let D=0;D<u;D++)h([0],y[1][D],_,y[1][(D+1)%u]);let A=D=>D-Math.floor(D),R={joint:o,flex:c,own:r,form:Qe,tint:2};for(let D=0;D<(a?3:5);D++){let E=(D*1.3+r*6.3)%pt,I=x(E),P=p.clone().cross(I),M=t.clone().addScaledVector(I,.3*n).addScaledVector(p,.04*n),L=.8+.4*A(D*.618+r),C=M.clone().addScaledVector(I,.42*L*n).addScaledVector(p,-.18*L*n),N=M.clone().addScaledVector(I,.62*L*n).addScaledVector(p,-.8*L*n),F=f(M.clone().addScaledVector(P,-.08*n),{...R,u:0,t:.2,side:.2}),k=f(M.clone().addScaledVector(P,.08*n),{...R,u:1,t:.2,side:.8}),z=f(C.clone().addScaledVector(P,-.07*n),{...R,u:0,t:.6,side:.3}),V=f(C.clone().addScaledVector(P,.07*n),{...R,u:1,t:.6,side:.7});h([0],F,k,V,F,V,z,z,V,f(N,{...R,u:.5,t:.95,side:.5}))}w(b,.34,.28)}function tc(i,t,e,n,s,o,{own:c,light:r=!1}){let{put:a,faces:l}=i,f={joint:null,flex:0,own:c,form:Ue,tint:8+At},d=new B(Xt(o),0,ce(o)),h=new B(-ce(o),0,Xt(o)),p=s*.72,m=s*.5,v=(y,_,A)=>a(new B(t,e,n).addScaledVector(d,p*y).addScaledVector(h,m*_*(.35+.65*Math.sin($a(1,y*1.15)*as*.5+.2))).add(new B(0,A*s,0)),{...f,u:.5+.5*_,t:.55+.45*y,side:.3+.2*_}),u=v(0,0,.02),g=v(.5,-1,.22),x=v(.55,0,.02),T=v(.5,1,.3),w=v(.95,-.8,.16),S=v(1,.1,.2),b=v(.92,.9,.1);for(let y of r?[0]:[0,1]){let _=l[y];y===0&&!r?_.push(u,g,x,u,x,T,g,w,S,g,S,x,x,S,b,x,b,T):_.push(u,g,S,u,S,T)}}var $u={[tn]:["clover",1.15,.85],[kn]:["yarrow",.35,.95],[hr]:["thrift",1,.9]};function cs(i,t,e,n,{kind:s,joint:o,flex:c,own:r,rand:a,light:l=!1}){let[f,d,h]=$u[s],p=e.clone().lerp(new B(0,1,0),h).normalize();{let P=Un(f,a);if(P){gn(i,P,t,p,n,{joint:o,flex:c,own:r,light:l,turn:a()*pt});return}}let{put:m,faces:v}=i,u=(P,...M)=>{for(let L of P)v[L].push(...M)},[g,x]=hi(p),T=a()*pt,w={joint:o,flex:c,own:r,form:Ue,tint:8+s},S=fr(m,t,p,g,x,w,T),b=m(t.clone().addScaledVector(p,n*d),{...w,u:.3,t:.6,side:.6}),y=(P,M)=>{for(let L=0;L<M.length;L++)u(P,b,M[L],M[(L+1)%M.length])},_=(P,M,L)=>{let C=M.length;for(let N=0;N<C;N++){let F=(N+1)%C;u(P,M[N],L[N],L[F],M[N],L[F],M[F])}},A=l?5:8,R=[S(0,n*.45,A,0,.2),S(n*d*.45,n*.85,A,.5,.5),S(n*d*.85,n*.55,A,0,.8)];_([0],R[0],R[1]),_([0],R[1],R[2]),y([0],R[2]);for(let P=0;P<(l?8:24);P++){let M=T+P*2.39996,L=(P+.5)/(l?8:24),C=g.clone().multiplyScalar(Xt(M)).addScaledVector(x,ce(M)),N=p.clone().cross(C),F=t.clone().addScaledVector(C,n*.8*Math.sin(as*(.15+.7*L))).addScaledVector(p,n*d*L),k={...w,u:.2,side:.5+.5*C.dot(le)};u([0],m(F.clone().addScaledVector(N,-.09*n),{...k,t:0}),m(F.clone().addScaledVector(N,.09*n),{...k,t:0}),m(F.clone().addScaledVector(C,.22*n).addScaledVector(p,.12*n),{...k,t:1}))}let D=S(n*d*.5,n*.9,4,0,.6),E=m(t,{...w,u:.3,t:.3,side:.5});for(let P=0;P<4;P++)u([1],E,D[(P+1)%4],D[P]);y([1],D),y([2],S(n*d*.5,n*.9,3,0,.6));let I=P=>[m(t.clone().addScaledVector(P,-n*.8).addScaledVector(p,n*d*.5),{...w,u:.3,t:.7,side:.5}),m(t.clone().addScaledVector(P,n*.8).addScaledVector(p,n*d*.5),{...w,u:.3,t:.7,side:.5}),b];u([3],...I(g),...I(x))}function ec(i,t,e,n,{joint:s,flex:o,own:c,rand:r,light:a=!1}){{let E=Un("spike",r);if(E){gn(i,E,t,e.clone().lerp(new B(0,1,0),.8).normalize(),n,{joint:s,flex:o,own:c,light:a,turn:r()*pt,stretch:(4.6+1.4*r())/5.3});return}}let{put:l,faces:f}=i,d=(E,...I)=>{for(let P of E)f[P].push(...I)},h=e.clone().lerp(new B(0,1,0),.8).normalize(),[p,m]=hi(h),v=n*(4.6+1.4*r()),u=n*.44,g={joint:s,flex:o,own:c,form:Ue,tint:8+ci},x={joint:s,flex:o,own:c,form:Qe,tint:0},T=r()*pt,w=E=>p.clone().multiplyScalar(Xt(E)).addScaledVector(m,ce(E)),S=(E,I)=>{let P=[0,1].map(M=>Array.from({length:I},(L,C)=>l(t.clone().addScaledVector(h,v*M).addScaledVector(w(T+C/I*pt),u*.16*(1-.6*M)),{...x,u:.5,t:M,side:.5+.5*w(T+C/I*pt).dot(le)})));for(let M=0;M<I;M++){let L=(M+1)%I;d(E,P[0][M],P[1][M],P[1][L],P[0][M],P[1][L],P[0][L])}},b=(E,I,P,M,L)=>{let C=w(P),N=h.clone().cross(C),F=t.clone().addScaledVector(h,v*I).addScaledVector(C,u*.14),k=.5+.5*C.dot(le),z=l(F.clone().addScaledVector(N,-.3*M),{...x,u:.5,t:.2,side:k}),V=l(F.clone().addScaledVector(N,.3*M),{...x,u:.5,t:.2,side:k}),H=F.clone().addScaledVector(C,.55*M).addScaledVector(h,.1*M),q=l(H,{...x,u:.5,t:.6,side:k});if(d(E,z,V,q),!L){d(E,z,V,l(H.clone().addScaledVector(C,.45*M).addScaledVector(h,.35*M),{...g,u:.5,t:.5,side:k}));return}let O=l(H.clone().addScaledVector(C,.55*M).addScaledVector(h,.55*M),{...g,u:.5,t:.95,side:k+.1}),U=l(H.clone().addScaledVector(N,-.55*M).addScaledVector(C,.7*M).addScaledVector(h,-.3*M),{...g,u:0,t:.7,side:k}),W=l(H.clone().addScaledVector(N,.55*M).addScaledVector(C,.7*M).addScaledVector(h,-.3*M),{...g,u:1,t:.7,side:k}),j=l(H,{...g,u:.5,t:.45,side:k});d(E,z,O,V,j,U,W)},y=(E,I,P)=>{for(let M=0;M<I;M++){let L=.06+.9*M/(I-1),C=u*(2.3-1.2*L)*(.92+.16*r()),N=L<.72;for(let F=0;F<P;F++)b(E,L,T+(F+M%2*.5)/P*pt+.3*(r()-.5),C,N)}};S([0],3),y([0],a?5:8,a?4:5),S([1],3),y([1],4,3);let _=(E,I,P,M=0)=>Array.from({length:P},(L,C)=>l(t.clone().addScaledVector(h,v*E).addScaledVector(w(T+(C+M)/P*pt),u*I),{...g,u:.5,t:.6,side:.5+.5*w(T+(C+M)/P*pt).dot(le)})),A=[_(0,.7,3),_(.85,.5,3,.5)],R=l(t.clone().addScaledVector(h,v*1.02),{...g,u:.5,t:.9,side:.7});for(let E=0;E<3;E++){let I=(E+1)%3;d([2],A[0][E],A[1][E],A[1][I],A[0][E],A[1][I],A[0][I],A[1][E],A[1][I],R)}let D=E=>[l(t.clone().addScaledVector(E,-u),{...g,u:.5,t:.4,side:.5}),l(t.clone().addScaledVector(E,u),{...g,u:.5,t:.4,side:.5}),l(t.clone().addScaledVector(h,v),{...g,u:.5,t:.9,side:.5})];d([3],...D(p),...D(m))}var wt=i=>`vec3(${[16,8,0].map(e=>{let n=(i>>e&255)/255;return(n<=.04045?n/12.92:((n+.055)/1.055)**2.4).toFixed(4)})})`,xn=(...i)=>i.slice(0,-1).map((t,e)=>`k<${e}.5?${wt(t)}:`).join("")+wt(i.at(-1)),nc=`
vec3 meadowHead(float form,float tint,float u,float t,float side,float own,float under){
  float ph=own*6.2832+tint;
  if(form>3.5){
    float k=tint-8.; vec3 mid=${xn(16231196,16372826,15773760,13025852,6983398,12101346,15644704,8673484)}, lit=${xn(16766030,16773280,16767370,15262830,10929402,15459068,16569430,12096750)}, low=${xn(14449682,14722353,12937768,9083438,4086958,8417456,13143058,4466814)};
    if(k>7.5){
      float fine=clamp(1.7-fwidth(t)*9.,0.,1.),lit_=.55+.45*side;
      if(k<8.5){ vec3 c=mix(${wt(14257332)},${wt(12075902)},smoothstep(.10,.95,t)); c=mix(c,${wt(15316687)},.40*smoothstep(.75,1.,t)*lit_*fine); c*=mix(.80,1.06,lit_); return mix(c,${wt(10123368)},.70*step(.8,u)); }
      if(k<9.5){
        vec2 p=vec2(u-.5,t-.5)*2.; float a_=own*6.2832,cl=1.-length(p)/.34;
        for(int j=0;j<6;j++){ float b=a_+float(j)*1.0472+.3*sin(float(j)*2.3+a_); vec2 cc=vec2(cos(b),sin(b))*(.52+.08*sin(float(j)*1.9+a_)); cl=max(cl,1.-length(p-cc)/(.30+.05*cos(float(j)*1.7+a_))); }
        vec2 q=p*7.5+vec2(own*13.,own*7.),ce=floor(q); float hs=fract(dot(ce,vec2(.6180339,.4142136))+own*3.7),hs2=fract(hs*7.13+.31); vec2 f_=fract(q)-.5-(vec2(hs,hs2)-.5)*.42;
        float d_=length(f_),rad=.43*(.80+.34*hs2)*step(.09,hs),px=max(fwidth(q.x),fwidth(q.y))+.0001,far_=clamp(px*2.2-.5,0.,1.),pc=fwidth(cl)+.0001;
        float flor=mix(clamp((rad-d_)/px+.5,0.,1.),.58,far_),clus=mix(clamp(cl/pc+.5,0.,1.),clamp(cl*3.+.5,0.,1.)*.8,clamp(pc*6.-.5,0.,1.)); cutLeft=flor*clus;
        vec3 c=mix(${wt(15196879)},${wt(16513521)},lit_); c=mix(c,${wt(15260066)},.70*(1.-smoothstep(.08,.17,d_))*(1.-far_)); c=mix(c,mix(${wt(12433824)},${wt(14473151)},lit_),.28*smoothstep(rad*.60,rad,d_)*(1.-far_)); c=mix(c,mix(${wt(14077872)},${wt(15722966)},lit_),far_*.6); return c*mix(.86,1.,lit_); }
      vec3 c=mix(${wt(13201550)},${wt(15975376)},smoothstep(.0,.90,t)); c=mix(c,${wt(16508138)},.30*smoothstep(.8,1.,t)*lit_); return c*mix(.80,1.05,lit_);
    }
    if(k>5.5&&k<6.5){

      float X=(u-.5)*2.,fine=clamp(1.7-fwidth(X)*14.,0.,1.);
      if(t<.06) return mix(${wt(12024340)},${wt(15912024)},clamp(side,0.,1.)*smoothstep(.0,.05,t));
      vec3 c=mix(low,mid,smoothstep(.06,.72,t+.12*side)); c=mix(c,low*.86,.35*(1.-side)*(1.-smoothstep(.30,.80,t)));
      c=mix(c,lit,smoothstep(.50,.98,t)*(.10+.50*side));

      c=mix(c,${wt(14710798)},.62*(1.-smoothstep(.10,.44+.06*sin(X*5.+ph),t))*(1.-under));
      c=mix(c,${wt(13141018)},.55*(1.-smoothstep(.15,.62,t))*under);
      c=mix(c,c*.72,.45*(1.-smoothstep(.16,.60,t))*(1.-side)*(1.-under));
      float seam=1.-smoothstep(.0,mix(.09,.20,1.-fine),min(u,1.-u)); c*=1.-(.12*fine+.16)*seam*smoothstep(.25,.6,t);
      float line=abs(fract(X*6.5+.40*t*t+.15*sin(ph))-.5); c*=1.-.075*fine*(1.-smoothstep(.0,.11,line))*smoothstep(.12,.40,t)*(1.-smoothstep(.90,1.,t));
      float sheen=exp(-pow((t-.60-.14*X*X-.05*sin(ph))*4.6,2.)); c=mix(c,${wt(16770458)},.18*sheen*(.25+.75*side)*fine);
      c=mix(c,${wt(16770190)},.30*smoothstep(.86,1.,t)*(.10+.90*side));
      return mix(c,mix(c,${wt(15912814)},.22*smoothstep(.40,.90,t))*mix(.80,.98,smoothstep(.2,.9,t))*mix(.80,1.,clamp(side,0.,1.)),under);
    }
    if(k<.5){
      float r_=(1.-t)*8.+.25*sin(u*11.+ph),a_=u*13.+.5*floor(r_),fine=clamp(2.2-fwidth(r_)*2.2,0.,1.); vec2 q_=fract(vec2(r_,a_))-.5; float bead=1.-smoothstep(.16,.44,length(q_*vec2(1.,1.25)));
      vec3 c=mix(low,mid,.45+.55*side); c=mix(c,mix(mid,lit,side),bead*fine*.85); c=mix(c,low*.72,(1.-bead)*.40*fine); c=mix(c,${wt(15909426)},.30); c=mix(c,${wt(13154358)},.45*smoothstep(.80,1.,t));
      return mix(mix(low,mid,cutAt(.18+.10*sin(u*31.+ph),t+.35*side)),c,fine);
    }
    if(k>.5&&k<1.5){

      float r_=(1.-t)*8.+.35*sin(u*17.+ph),a_=u*19.+.5*floor(r_)+.22*sin(floor(r_)*2.3+ph),fine=clamp(2.2-fwidth(r_)*2.2,0.,1.); vec2 q_=fract(vec2(r_,a_))-.5; float d_=length(q_*vec2(1.,1.1))*(1.+.25*sin(floor(a_)*1.7+floor(r_)*2.9));
      vec3 c=mix(${wt(3021404)},${wt(4861574)},.3+.7*side); c=mix(c,mix(${wt(6044838)},${wt(9070802)},side),.85*(1.-smoothstep(.18,.42,d_))*fine); c=mix(c,${wt(13616366)},.75*(1.-smoothstep(.04,.13,d_))*fine*(.4+.6*side));
      return mix(mix(${wt(3810416)},${wt(6966448)},.25+.5*side),c,fine);
    }
    if(k>3.5)return mix(low,mix(mid,lit,cutAt(.55+.12*sin(u*19.+ph),side)),cutAt(.48+.10*sin(u*27.+ph),t));
    vec3 c=mix(low,mid,cutAt(.18+.10*sin(u*31.+ph),t+.35*side)); return mix(c,lit,cutAt(.72+.10*sin(u*23.+ph),t*.62+.50*side));
  }

  tint-=${ai}.; ph-=${ai}.; float k=floor(tint*.25+.01),tone=mod(tint,4.);
  vec3 lit=${xn(16051418,7443694,16751480,16769098)}, mid=${xn(15327174,5929686,16352611,16172584)}, low=${xn(13482901,4150962,14706251,14260760)}, root=${xn(12889732,3819668,12536380,11567640)}, rim=${xn(16380900,10926324,16760992,16773280)}, mean=${xn(16314590,6980818,16156258,16043064)};
  if(tone>2.5)return mean;
  vec3 body=tone<.5?lit:tone<1.5?mix(lit,mid,k<.5?.45:.7):k<.5?mix(mid,low,.40):mix(mid,low,.82),c=body;
  float X=(side-.5)*2.,tooth=.030*sin(X*9.+ph)+.018*sin(X*23.-ph*2.),fine=clamp(1.7-fwidth(X)*14.,0.,1.);
  float Z=t+.16*X*X;
  c=mix(c,mix(body,low,.72),1.-smoothstep(.14,.80,Z));
  c=mix(c,mix(body,low,.85),.30*(1.-smoothstep(-.10,.10,t-.46-.10*cos(X*5.+ph)-2.*tooth)));
  c=mix(c,root,(k<.5?.20:.50)*(1.-smoothstep(-.09,.09,t-.27-.05*cos(X*8.-ph)-tooth)));
  c=mix(c,mix(body,low,.80),.60*(1.-cutAt(-.62+.10*sin(t*6.+ph)+tooth,X))*(1.-smoothstep(.80,.98,Z)));
  c=mix(c,low,.20*fine*(1.-smoothstep(.02,.11*(1.2-t),abs(fract(X*1.9+.10*sin(t*5.+ph)+.5)-.5)))*smoothstep(.15,.30,t)*(1.-smoothstep(.62,.90,t)));
  c=mix(c,rim,.45*smoothstep(.55,.72,Z)*(1.-smoothstep(.14,.40,abs(X-.25*sin(ph)))));
  c=mix(c,rim,.75*cutAt(.945+.5*tooth,Z)*fine);


  float cupL=mix(.90,1.06,smoothstep(.05,.85,abs(X)))*mix(1.,.95,step(.5,k)*(1.-smoothstep(.2,.9,abs(X))));
  c*=mix(1.,cupL,fine*smoothstep(.10,.30,t));
  float mr=X+.05*sin(t*6.+ph),ribW=.045+.03*t;
  c=mix(c,mix(body,low,.62),(k<.5?.0:.32)*fine*(1.-smoothstep(.0,ribW,abs(mr-.035)))*smoothstep(.16,.34,t)*(1.-smoothstep(.78,.95,t)));
  c=mix(c,rim,.30*fine*(1.-smoothstep(.0,ribW,abs(mr+.040)))*smoothstep(.20,.38,t)*(1.-smoothstep(.70,.92,t))*(tone<1.5?1.:.5));
  float vn=abs(fract(X*(2.6+1.6*t)*(k<.5?1.:1.4)+.3*sin(ph)+.5)-.5)*(k<.5?3.:1.),fv=clamp(2.2-fwidth(X*(2.6+1.6*t))*9.,0.,1.);
  c=mix(c,mix(body,low,.45),.16*fv*fine*(1.-smoothstep(.0,.10,vn))*smoothstep(.22,.40,t)*(1.-smoothstep(.85,.98,t)));
  float sheen=exp(-pow((X-.38*sin(ph+1.3))*2.3,2.))*smoothstep(.34,.60,t)*(1.-smoothstep(.82,.97,t));
  c=mix(c,rim,(k>2.5&&k<3.5?.10:.20)*sheen*(tone<.5?1.:tone<1.5?.55:.25)*fine);
  float thin=smoothstep(.70,1.,max(abs(X)*.92,Z));
  c=mix(c,mix(rim,lit,.4)*1.04,.32*thin*(tone>1.5?1.:tone>.5?.6:.35));
  if(k<.5) c=mix(c,mix(body,low,.35),.14*fine*(1.-smoothstep(.0,.16,abs(X+.06*sin(t*7.+ph))))*smoothstep(.22,.42,t)*(1.-smoothstep(.70,.90,t)));
  if(k<.5){ float rc=clamp((1.02-.34*X*X-t)/max(fwidth(t),.0001)+.5,0.,1.); cutLeft=min(cutLeft,mix(1.,rc,clamp(1.8-fwidth(X)*2.5,0.,1.))); }
  if(k>2.5&&k<3.5){ float g=(1.-smoothstep(.0,.24,abs(t-.55-.10*X-.4*tooth)))*(1.-smoothstep(.10,.65,abs(X+.18*sin(ph))))*fine; c=mix(c,${wt(16774860)},(tone<.5?.42:tone<1.5?.18:0.)*smoothstep(0.,1.,g)); }
  vec3 back=mix(mix(mid,low,.42),${wt(10135648)},.45*(1.-smoothstep(.10,.55,t))); back=mix(back,low,.45*(1.-cutAt(.10,abs(X)))*fine); back=mix(back,mid,.6*cutAt(.66+tooth,t)); if(k<.5) back=mix(back,${wt(13208212)},.55*smoothstep(.55,.95,t)*fine);
  back=mix(back,mix(lit,rim,.5),.30*(tone>1.5?1.:tone>.5?.5:.15)*(.4+.6*smoothstep(.3,.9,t)));
  c=mix(c,back,under);
  if(k>.5&&k<1.5){
    float n_=5.+floor(fract(ph*.61)*2.99),q_=fract((X*.5+.5)*n_+.5*fract(ph*.37)),tri=pow(1.-abs(2.*q_-1.),.75);
    float edge=.70+.28*tri+.012*sin(X*67.+ph*3.)+.008*sin(X*131.-ph),cut=clamp((edge-t)/max(fwidth(t),.0001)+.5,0.,1.);
    cutLeft=min(cutLeft,mix(1.,cut,clamp(2.6-fwidth(X*n_)*1.2,0.,1.)));
    c=mix(c,mix(rim,${wt(12898554)},.5),.28*(1.-under)*fine*smoothstep(.18,.42,t)*(1.-smoothstep(.50,.78,t))*(1.-smoothstep(.2,.9,abs(X))));
    c=mix(c,${wt(4149160)},.22*fine*(1.-smoothstep(.0,.10,abs(fract(X*n_*.5+.25)-.5)))*smoothstep(.30,.55,t)*(1.-smoothstep(.74,.86,t)));
  }
  return mix(c,mean,smoothstep(.16,.42,fwidth(t)));
}
`;Ct();var ic=`
float stalkCrest(vec2 at){
  float over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=dot(at,uGustDir.xy)-uGustDir.z;
  float crest = .5 + .5 * sin(.400 * run + 1.35 * sin(.19 * over + .6 * sin(.05 * run)) + .8 * sin(.083 * over - .021 * uGustDir.z + 1.7));
  return crest*crest*(1.5-.5*crest);
}
`;var{min:oc,max:rc,round:vn,hypot:ug}=Math,On=i=>oc(1,rc(0,i));var Yu=.17;var sc=(i,t)=>({root:[i.x,i.z],sway:i.sway,flex:t.flex,own:t.own,joint:t.joint.toArray()});function dr(i,t,e=!1,n=!0){let s=[],o=[],c=[],r=[],a=[],l=[],f=[],d=[],h=[],p=[],m=[],v=[],u=[[],[],[],[]],g=w=>rc(-127,oc(127,vn(127*w))),x=null,T=(w,S)=>{s.push(w.x,w.y,w.z),o.push(x.x,x.z),c.push(vn(65535*On(S.u)),vn(65535*On(S.t))),r.push(vn(65535*On(S.flex))),a.push(S.form+8*(S.tint||0)),l.push(vn(255*On(x.sway))),f.push(vn(255*On(S.form?S.side:S.u))),h.push(vn(255*On(x.lawn??0)),x.lawn===void 0?0:vn(255*On(1-(w.y-x.y)/Yu)),x.lawn===void 0?0:255,vn(255*On(S.kin??0)));let b=S.joint;return b?d.push(g((w.x-b.x)/Zs),g((w.y-b.y)/Zs),g((w.z-b.z)/Zs),g(S.own)):d.push(0,0,0,g(S.own)),s.length/3-1};for(let w of t){x=w;let S=[[],[],[],[]],b=Wa(T,S,e&&n);b.put=T,b.faces=S;let y=(_,A)=>{let R=b[_];b[_]=(D,E,I,P)=>{p.push({x:D.x,y:D.y,z:D.z,height:D.y-(w.soil??w.y),size:I,kind:A(P),up:E.toArray(),place:w.where||i,...sc(w,P)}),R(D,E,I,P)}};y("head",_=>_.form===void 0||_.form===ke?"aster":"daisy"),y("disc",()=>"aster"),y("ball",()=>"geranium"),y("coin",()=>"gold"),y("bloom",()=>"anemone"),y("round3",_=>_.tint>2?"ember":"gold"),b.noteHead=(_,A,R,D,E)=>p.push({x:_.x,y:_.y,z:_.z,height:_.y-(w.soil??w.y),size:R,kind:Ya[D],up:A.toArray(),place:w.where||i,...sc(w,E)}),w.draw(b),v.push(S.map((_,A)=>{let R=u[A].length;for(let D of _)u[A].push(D);return[R,_.length]}))}for(let w of[0,1,2,3]){let S=m.length;for(let b of u[w])m.push(b);for(let b of v)b[w][0]+=S}return{at:s,root:o,uv:c,flex:r,form:a,wind:l,tone:f,head:d,turf:h,flowers:p,index:m,runs:v}}var Ku=`uniform vec3 uGustDir; attribute vec2 _flower_root; attribute float _flower_flex,flowerForm,flowerWind,flowerTone; attribute vec4 flowerHead,flowerTurf; varying vec4 vFlowerTurf; flat varying float vFlowerForm; varying float vFlowerTone,vFlowerOwn; varying vec2 vFlowerUV;
#ifdef SHADE_AT_POINTS
flat varying float vCutDeep;
#endif
`+ic;var Ju=`
  float bits=floor(vFlowerForm+.5), kind_=mod(bits,8.), shade;
  #ifdef SHADE_AT_POINTS
  if(vCutDeep>.5) shade=vShade; else
  #endif
  shade=meadowShadow();
  vec2 ft=clamp(vFlowerUV,0.,1.);
  cutKin=vFlowerTurf.w;
  bool head_=(kind_>1.5&&kind_<2.5&&bits>127.5)||(kind_>3.5&&kind_<4.5&&bits>63.5);
  vec3 cut_=head_?meadowHead(kind_,floor(bits/8.),ft.x,ft.y,clamp(vFlowerTone,0.,1.),vFlowerOwn,gl_FrontFacing?0.:1.):cutPaper(kind_,floor(bits/8.),ft.x,ft.y,clamp(vFlowerTone,0.,1.),vFlowerOwn,gl_FrontFacing?0.:1.);


  if(kind_>4.5&&!head_) cut_=mix(cut_,vec3(.672,1.171,.269)*max(dot(cut_,vec3(.2126,.7152,.0722)),.075),.36*vFlowerTurf.z);
  float deep_=vFlowerTurf.x*(1.-(head_?.86*(1.-smoothstep(.55,.85,cut_.b/max(cut_.r,.01))):.40)*(1.-smoothstep(.015,.085,uHourAt)+smoothstep(.90,.985,uHourAt))*smoothstep(3.9,6.8,distance(vEntryRest,vec2(25.7,-.95))));
  cut_*=head_?mix(vec3(1.),vec3(.68,.70,.82),deep_):mix(vec3(1.),vec3(.62,.80,.94),deep_)*mix(vec3(1.),vec3(.46,.60,.46),vFlowerTurf.y);
  float own_=1.-clamp(fwidth(ft.x)*.7-.4,0.,1.);
  if(kind_<.5) cut_=mix(cut_,vec3(.66,1.18,.22)*(.25+.12*step(.52,clamp(vFlowerTone,0.,1.))),.94*vFlowerTurf.z*max(1.-.85*own_,vFlowerTurf.y))*(1.-.30*deep_)*mix(1.,.62,vFlowerTurf.y*vFlowerTurf.z)*mix(1.,.94,own_*vFlowerTurf.z)+vec3(.040,.046,.030)*own_*smoothstep(.30,.50,abs(ft.x-.5));
  cut_=mix(cut_,kind_<.5||(kind_>4.5&&!head_)?vec3(.155,.270,.062):vec3(.44,.40,.23),(kind_<.5||(kind_>4.5&&!head_)?.85:.12)*vFlowerTurf.z*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));
  if(kind_<.5) cutLeft=min(cutLeft,smoothstep(.12,.85,1./max(fwidth(ft.x),.001)));
  if(head_||kind_<.5){ vec2 to_=vEntryRest-cameraPosition.xz; float far_=length(to_),thru_=smoothstep(.15,.85,dot(to_/max(far_,.01),vec2(.866,.500)))*shade*(1.-smoothstep(2.,5.,far_));
    if(!head_){ cut_+=vec3(.10,.11,.07)*thru_*smoothstep(.22,.48,abs(ft.x-.5))*(1.-smoothstep(1.,2.5,far_)); } else {
    cut_=mix(cut_,cut_*vec3(1.20,1.10,.90)+vec3(.045,.030,0.),thru_*(gl_FrontFacing?.50:.90)); } }
  vec3 day_=sceneTurfLight(shade)*sceneTurfTint(shade); if(head_)day_=mix(day_,sceneTurfLight(1.)*sceneTurfTint(1.)*vec3(.66,.68,.80),.85*(1.-shade)*(1.-smoothstep(.20,.27,uHourAt)+smoothstep(.74,.82,uHourAt)));
  if(head_){ float nt_=smoothstep(.25,.32,uHourAt)*(1.-smoothstep(.70,.77,uHourAt)); cut_=mix(cut_,vec3(dot(cut_,vec3(.2126,.7152,.0722)))*vec3(.80,.90,1.05),.70*nt_)*(1.-.66*nt_); }
  vec3 lit_=cut_*day_;
  if(head_){ float kk_=floor(bits/8.+.001)-(kind_>3.5?8.:16.),warm_=(1.-smoothstep(.22,.50,cut_.b/max(cut_.r,.01)))*(step(abs(kk_-${At}.),.5)+step(abs(kk_-${Bt}.),.5)),eve_=smoothstep(.15,.25,uHourAt)*(1.-smoothstep(.80,.90,uHourAt)); vec3 amb_=cut_*vec3(.94,1.08,.50); float lv_=dot(lit_,vec3(.2126,.7152,.0722)); amb_*=lv_/max(dot(amb_,vec3(.2126,.7152,.0722)),.001); amb_=max(vec3(lv_)+(amb_-vec3(lv_))*2.6,0.); amb_*=lv_/max(dot(amb_,vec3(.2126,.7152,.0722)),.001); lit_=mix(lit_,amb_,warm_*eve_*(.80-.30*smoothstep(.32,.45,uHourAt)*(1.-smoothstep(.62,.75,uHourAt)))); }
  diffuseColor=vec4(lit_,1.);
  if(cutLeft<.02)discard; diffuseColor.a=cutLeft;      // (the samples take the edge: alpha to coverage)`,Zu=Xa+nc;Ct();Ct();var{sin:ls,cos:eo,PI:ur,max:ac,sqrt:Qu}=Math,hs=2*ur;function lc(i){let t=[],e=i()*hs,n=(o,c,r)=>{let a=Qu(1-c*c);t.push([a*eo(o),c,a*ls(o),r])};n(e,.9+.08*i(),.68+.13*i());let s=6+Math.floor(i()*1.99);for(let o=0;o<s;o++)n(e+(o+.7*(i()-.5))/s*hs,-.02+.32*i(),.8+.18*i());for(let o=0;o<4;o++)n(e+.6+(o+.8*(i()-.5))/4*hs,.48+.24*i(),.77+.11*i());for(let o=0;o<2;o++)n(i()*hs,.05+.8*i(),.9+.06*i());return t}function tp(i,t,e,n,s=15){let o=0,c=0,r=0;for(let[a,l,f,d]of i){let h=ac(0,(a*t+l*e+f*n)/d);o+=h**s,h>c?(r=c,c=h):h>r&&(r=h)}return[o**(-1/s),ac(0,1-(c-r)/c/.1)]}var cc=-.06;function hc(i,t,e,n,s,o){let c=(l,f,d)=>{let h=eo(f)*eo(l),p=ls(f),m=eo(f)*ls(l),[v,u]=tp(i,h,p,m),g=1+.012*ls(9*h+5*p+i[0][3]*40)*ls(7*m-8*p+i[1][3]*50);s(h*v*g,p*v*g,m*v*g,u,d)};for(let l=0;l<e;l++)for(let f=0;f<t;f++)c((f+l%2*.5)/t*hs,cc+(ur/2-cc)*l/e,l);c(0,ur/2,e);for(let l=0;l+1<e;l++)for(let f=0;f<t;f++){let d=(f+1)%t,h=n+l*t;l%2?o.push(h+f,h+t+f,h+t+d,h+f,h+t+d,h+d):o.push(h+f,h+t+f,h+d,h+d,h+t+f,h+t+d)}let r=n+(e-1)*t,a=n+e*t;for(let l=0;l<t;l++)o.push(r+l,a,r+(l+1)%t)}Gs();var{sin:Ge,cos:Ae,PI:ep,hypot:ue,abs:no,max:fs}=Math,_e=2*ep,np=(i,t,e)=>{let n=Math.min(1,fs(0,(e-i)/(t-i)));return n*n*(3-2*n)},Ft=[10,-1];var pc=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],ip=.008,sp=Math.atan2(-.34,-.94),fc=9,op=8,Nt=28,pr=[[23.886,19.629,.046,.6],[23.818,19.572,.038,2.2]];function dc(i,t){if(pc.some(([s,o,c])=>ue(i-s,t-o)<c))return 0;let e=i-te.centre[0],n=t-te.centre[1];return no(e*te.axis[0]+n*te.axis[1])<3.4&&no(n*te.axis[0]-e*te.axis[1])<.95?0:1}var rp=i=>i>.115?"great":i>.06?"lesser":i>=.022?"small":"grit";function mc(i,t,e=()=>!1,n=!1,s=null,o=null){let c=7610,r=()=>{c=c+1831565813|0;let M=Math.imul(c^c>>>15,1|c);return M=M+Math.imul(M^M>>>7,61|M)^M,((M^M>>>14)>>>0)/4294967296},a=[],l=[],f=[],d=[],h=[],p=[],m=[],v=[],u=[],g=(M,L)=>{let C=i(M,L);return C??null},x=0,T=0,w=0,S=0,b=pr.every(([M,L])=>{let C=g(M,L);return C!==null&&C>t-.03&&C<t+.15});function y(M,L,C,N,F=.72,k=!1,z=!1){let V=g(M,L),H=r()*.3,q=.62+.28*r(),O=.56+.34*r(),U=(x*.618034+.21)%1,W=lc(r);if(b&&!z&&C<.06&&S<2&&pr.some(([tt,Y])=>ue(M-tt,L-Y)<6)&&++S||V===null||V<t-.34||V>t+.3||e(M,L,C)||!z&&!dc(M,L)||m.some(([tt,Y,J])=>ue(M-tt,L-Y)<F*(C+J)))return!1;m.push([M,L,C]);let j=w++;if(k)return x++,!0;let K=C>.115,$=C>.06,Q=K?n?26:34:$?n?12:22:n||C<.022?8:12,G=K?n?7:11:$?n?5:7:n||C<.022?3:5,Z=Ae(N),rt=Ge(N),lt=a.length/3,ft=!K&&C>.05&&!z&&no(V-t)<ip,at=C>.13&&!z||ft?new Array(Nt).fill(0):null,ot=(tt,Y,J,it)=>{let st=C*tt,ht=C*q*J,vt=M+Z*st-rt*ht,mt=L+rt*st+Z*ht,dt=V-(z?.3:ft?.36:.24)*C+C*O*(Y+H*tt*.5);if(a.push(vt,dt,mt),at){let et=Math.round((Math.atan2(mt-L,vt-M)/_e+1)*Nt)%Nt;at[et]=Math.max(at[et],ue(vt-M,mt-L))}l.push(C),f.push(U,it),d.push(dt-(g(vt,mt)??V))};if(o){let tt=o[rp(C)][n?"p":"d"],Y=tt[(j*7+(j>>4))%tt.length],{pos:J,nrm:it,edge:st,crack:ht}=Y;Y.hi??=J.reduce((et,nt,Tt)=>Tt%3===1?Math.max(et,nt):et,-9);let vt=O*Y.hi;K&&vt>.62&&(O*=.62/vt),O*Y.hi>.45&&(H=Math.min(H,.08));let mt=$?Y.soft??=ap(Y):{pos:J,nrm:it},dt=V-(z?.3:ft?.36:.24)*C;for(let et=0;et<st.length;et++){let nt=et*3,Tt=1-np(t+.002,t+.03,dt+C*O*(J[nt+1]+H*J[nt]*.5)),Lt=it[nt]+(mt.nrm[nt]-it[nt])*Tt,Rt=it[nt+1]+(mt.nrm[nt+1]-it[nt+1])*Tt,oe=it[nt+2]+(mt.nrm[nt+2]-it[nt+2])*Tt;ot(J[nt]+(mt.pos[nt]-J[nt])*Tt,J[nt+1]+(mt.pos[nt+1]-J[nt+1])*Tt,J[nt+2]+(mt.pos[nt+2]-J[nt+2])*Tt,st[et]*(1-.75*Tt));let Re=Lt/C-Rt*H*.5/C,en=Rt/(C*O),Oe=oe/(C*q),cn=ue(Re,en,Oe)||1;v.push((Z*Re-rt*Oe)/cn,en/cn,(rt*Re+Z*Oe)/cn),u.push(ht[et]*(1-.85*Tt))}for(let et of Y.index)h.push(lt+et)}else{hc(W,Q,G,lt,ot,h);for(let tt=lt;tt<a.length/3;tt++)v.push(0,1,0),u.push(0)}if(ft){let tt=a.length/3,Y=Math.atan2(L-Ft[1],M-Ft[0]);for(let J=0;J<Nt;J++)at[J]||(at[J]=(at[(J+Nt-1)%Nt]+at[(J+1)%Nt])/2||C*.8);for(let J=0;J<2;J++)for(let it=0;it<Nt;it++){let st=it/Nt*_e,ht=fs(0,-(Ae(st)*.866+Ge(st)*.5)),vt=J?at[it]*(.62+.3*Math.min(1,2.5*ht))+.42*C*ht:at[it]*.5,mt=Ae(st-Y),dt=J&&mt>0?fs(vt,vt+(at[it]*.92+.03-vt)*Math.min(1,3*mt)):vt,et=M+Ae(st)*dt,nt=L+Ge(st)*dt;a.push(et,(g(et,nt)??V)+.003,nt),l.push(C),f.push(-3-.4*mt,J),d.push(ht),v.push(0,1,0),u.push(0)}for(let J=0;J<Nt;J++){let it=tt+J,st=tt+(J+1)%Nt;p.push(it,st,it+Nt,st,st+Nt,it+Nt)}}else if(at){let tt=a.length/3,Y=Math.atan2(L-Ft[1],M-Ft[0]);for(let J=0;J<Nt;J++)at[J]||(at[J]=(at[(J+Nt-1)%Nt]+at[(J+1)%Nt])/2||C*.8);for(let J=0;J<4;J++)for(let it=0;it<Nt;it++){let st=it/Nt*_e,ht=[-.6,0,.5,1][J],vt=fs(0,-(Ae(st)*.866+Ge(st)*.5)),mt=at[it]*(J?.96:.66)+fs(0,ht)*(.022+.1*C+.42*C*vt),dt=M+Ae(st)*mt,et=L+Ge(st)*mt,nt=g(dt,et)??V;a.push(dt,nt+.0045,et),l.push(C),f.push(-1.5-.49*Ae(st-Y),ht),d.push(vt),v.push(0,1,0),u.push(Ae(st-sp))}for(let J=0;J<3;J++)for(let it=0;it<Nt;it++){let st=tt+J*Nt+it,ht=tt+J*Nt+(it+1)%Nt;p.push(st,ht,st+Nt,ht,ht+Nt,st+Nt)}}return x++,K&&T++,!0}let _=M=>{let L=Ae(M),C=Ge(M),N=12,F=12;for(;F<60;){let k=g(Ft[0]+L*F,Ft[1]+C*F);if(k===null||k<t)break;N=F,F+=.4}if(F>=60)return null;for(let k=0;k<9;k++){let z=(N+F)/2,V=g(Ft[0]+L*z,Ft[1]+C*z);V!==null&&V>=t?N=z:F=z}return[Ft[0]+L*N,Ft[1]+C*N]},A=s?[-1,1].map(M=>Math.atan2(s.z+M*3.1-Ft[1],s.x+1.4-Ft[0])):[],R=M=>A.slice(0,2).some(L=>no(Math.atan2(Ge(M-L),Ae(M-L)))<.26);for(let M=0;M<fc;M++){let L=(M+.5+.62*(r()-.5))/fc*_e;(!s||!R(L))&&A.push(L)}for(let M of A){let L=_(M),C=_(M+.015);if(!L||!C)continue;let N=ue(C[0]-L[0],C[1]-L[1])||1,F=[(C[0]-L[0])/N,(C[1]-L[1])/N],k=[F[1],-F[0]],z=Math.atan2(F[1],F[0]),V=(U,W)=>[L[0]+F[0]*U+k[0]*W,L[1]+F[1]*U+k[1]*W],H=.135+.055*r(),q=r()<.5?-1:1,O=-.2+.2*r();if(y(...V(0,O),H,z+.8*(r()-.5))){y(...V(q*H*(1.34+.3*r()),O+.02+.16*r()),H*(.62+.22*r()),z+1.4*(r()-.5)),y(...V(-q*H*(1.2+.4*r()),O+.12+.18*r()),H*(.4+.2*r()),r()*_e),r()<.75&&y(...V(q*H*(1.9+.8*r()),.1+.4*r()),H*(.38+.22*r()),r()*_e),r()<.6&&y(...V(-q*H*(2.6+1.6*r()),.28+.5*r()),H*(.45+.25*r()),r()*_e);for(let U=0;U<4;U++){let W=(r()+r()+r()-1.5)*1.5;y(...V(W,.02+.6*r()),.022+.042*r()*r()+.012*r(),r()*_e,.9,n&&U%2>0)}}}let D=0;for(let[M,L,C]of m.filter(([,,N])=>N>.13))for(let N=0;N<op;N++){let F=r()*_e,k=C*(.86+.75*r()),z=.009+.012*r(),V=M+Ae(F)*k,H=L+Ge(F)*k,q=r()*_e,O=x,U=n&&N%2>0;y(V,H,z,q,.3,U)&&(m.pop(),x=O,U||D++)}{let M=m.length?A.map(L=>Math.atan2(Ge(L),Ae(L))).sort((L,C)=>L-C):[];M.forEach((L,C)=>{let N=M[C+1]??M[0]+_e,F=_(L),k=_(N),z=_((L+N)/2);if(!F||!k||!z||ue(F[0]-z[0],F[1]-z[1])+ue(k[0]-z[0],k[1]-z[1])<11)return;let V=(W,j,K,$)=>{let Q=L+(N-L)*W,G=_(Q),Z=_(Q+.015),rt=r()*_e;if(!G||!Z||R(Q))return!1;let lt=ue(Z[0]-G[0],Z[1]-G[1])||1;return y(G[0]+(Z[1]-G[1])/lt*K,G[1]-(Z[0]-G[0])/lt*K,j,rt,$)},H=.5+.12*(r()-.5),q=.078+.034*r(),O=-.16+.16*r(),U=q/ue(F[0]-k[0],F[1]-k[1]);V(H,q,O,.72),V(H+1.5*U,q*(.52+.2*r()),O+.05,.72),V(H-1.3*U,q*(.34+.16*r()),O+.1+.1*r(),.72);for(let W of[.24])V(W+.08*(r()-.5),.04+.03*r(),-.18+.3*r(),1)})}let E=(M,L)=>m.filter(([C,N])=>ue(M-C,L-N)<4),I=(M,L)=>E(M,L).length<13&&E(M,L).every(([C,N])=>E(C,N).length<14);for(let[M,L]of pc){let C=Math.atan2(L-Ft[1],M-Ft[0]);for(let N=0;N<4;N++){let F=N%3?1:-1,k=F*(.75+1.7*r()*r()),z=_(C+k/20),V=.026+.03*r(),H=-.16+.46*r(),q=r()*_e;if(z){let O=ue(z[0]-Ft[0],z[1]-Ft[1]),U=z[0]+(z[0]-Ft[0])/O*H,W=z[1]+(z[1]-Ft[1])/O*H;I(U,W)&&y(U,W,V,q,1.1,n&&N%2>0,!0)}}}for(let[M,L,C]of[[-1.93,-.1,.135],[-1.918,.06,.082],[-1.944,.17,.05]]){let N=_(M),F=r()*_e;N&&y(N[0]+Ae(M)*L,N[1]+Ge(M)*L,C,F)}let P=0;if(o){let M=9311,L=()=>{M=M+1831565813|0;let F=Math.imul(M^M>>>15,1|M);return F=F+Math.imul(F^F>>>7,61|F)^F,((F^F>>>14)>>>0)/4294967296},C=o.small[n?"p":"d"],N=o.grit[n?"p":"d"];for(let F of A){let k=_(F),z=_(F+.015);if(!k||!z)continue;let V=ue(z[0]-k[0],z[1]-k[1])||1,H=[(z[0]-k[0])/V,(z[1]-k[1])/V],q=[H[1],-H[0]],O=L()<.5?-1:1,U=-.16+.2*L(),W=O*(.75+.6*L()),j=[k[0]+q[0]*U+H[0]*W,k[1]+q[1]*U+H[1]*W],K=[];for(let $=0;$<40&&K.length<(n?7:10);$++){let Q=K.length<3,G=Q?.032+.018*L():.014+.012*L(),Z=L()*_e,rt=(Q?.1:.26)*Math.sqrt(L()),lt=j[0]+Ae(Z)*rt*1.4,ft=j[1]+Ge(Z)*rt,at=g(lt,ft);if(at===null||at>t+.035||at<t+.003||e(lt,ft,G)||!dc(lt,ft)||K.some(([dt,et,nt])=>ue(lt-dt,ft-et)<.92*(G+nt))||m.some(([dt,et,nt])=>ue(lt-dt,ft-et)<G+nt))continue;K.push([lt,ft,G]);let ot=Q?C:N,tt=ot[(P*5+3)%ot.length],Y=L()*_e,J=Ae(Y),it=Ge(Y),st=.6+.25*L(),ht=.58+.24*L(),vt=(P*.414214+.63)%1,mt=a.length/3;for(let dt=0;dt<tt.edge.length;dt++){let et=tt.pos[dt*3],nt=tt.pos[dt*3+1],Tt=tt.pos[dt*3+2],Lt=G*et,Rt=G*st*Tt,oe=lt+J*Lt-it*Rt,Re=ft+it*Lt+J*Rt,en=at-.34*G+G*ht*nt;a.push(oe,en,Re),l.push(G),f.push(vt,tt.edge[dt]),d.push(en-(g(oe,Re)??at));let Oe=tt.nrm[dt*3]/G,cn=tt.nrm[dt*3+1]/(G*ht),pi=tt.nrm[dt*3+2]/(G*st),mi=ue(Oe,cn,pi)||1;v.push((J*Oe-it*pi)/mi,cn/mi,(it*Oe+J*pi)/mi),u.push(tt.crack[dt])}for(let dt of tt.index)h.push(mt+dt);P++}}}if(b)for(let[M,L,C,N]of pr)y(M,L,C,N,.5,!1,!0);return{pos:a,girth:l,worn:f,foot:d,crack:u,index:h,skirts:p,nrm:v,stones:x,boulders:T,grit:D,lain:m,pebbles:P,made:!!o}}function ap({pos:i,index:t}){let e=i.length/3,n=new Map,s=new Int32Array(e);for(let d=0;d<e;d++){let h=`${Math.round(i[d*3]*2e3)},${Math.round(i[d*3+1]*2e3)},${Math.round(i[d*3+2]*2e3)}`;n.has(h)||n.set(h,d),s[d]=n.get(h)}let o=Array.from({length:e},()=>new Set),c=new Map,r=new Uint8Array(e);for(let d=0;d<t.length;d+=3)for(let h=0;h<3;h++){let p=s[t[d+h]],m=s[t[d+(h+1)%3]];if(p!==m){o[p].add(m),o[m].add(p);let v=Math.min(p,m)*e+Math.max(p,m);c.set(v,(c.get(v)??0)+1)}}for(let[d,h]of c)h===1&&(r[Math.floor(d/e)]=1,r[d%e]=1);let a=Float64Array.from(i);for(let d=0;d<16;d++){let h=d%2?-.53:.5,p=Float64Array.from(a);for(let m=0;m<e;m++){if(s[m]!==m||!o[m].size||r[m])continue;let v=0,u=0,g=0;for(let T of o[m])v+=a[T*3],u+=a[T*3+1],g+=a[T*3+2];let x=o[m].size;p[m*3]+=h*(v/x-a[m*3]),p[m*3+1]+=h*(u/x-a[m*3+1]),p[m*3+2]+=h*(g/x-a[m*3+2])}a=p}let l=new Float32Array(e*3),f=new Float32Array(e*3);for(let d=0;d<e;d++)for(let h=0;h<3;h++)l[d*3+h]=a[s[d]*3+h];for(let d=0;d<t.length;d+=3){let[h,p,m]=[t[d],t[d+1],t[d+2]].map(_=>s[_]*3),v=a[p]-a[h],u=a[p+1]-a[h+1],g=a[p+2]-a[h+2],x=a[m]-a[h],T=a[m+1]-a[h+1],w=a[m+2]-a[h+2],S=u*w-g*T,b=g*x-v*w,y=v*T-u*x;for(let _ of[h,p,m])f[_]+=S,f[_+1]+=b,f[_+2]+=y}for(let d=0;d<e;d++){let h=s[d]*3,p=ue(f[h],f[h+1],f[h+2])||1;f[d*3]=f[h]/p,f[d*3+1]=f[h+1]/p,f[d*3+2]=f[h+2]/p}return{pos:l,nrm:f}}var uc=["pos","girth","worn","foot","crack","index","skirts","nrm"],gc=i=>{let t={...i};for(let e of uc)t[e]=Float64Array.from(i[e]);return{out:t,transfer:uc.map(e=>t[e].buffer)}};var mr=[{id:"front",x:[1.683,2.775],y:[.09,2.09],z:[.472,.548],out:.145,hinge:[1.683,.699],side:1,paint:"WEB_HM_home_paint_8",frame:"WEB_HM_home_paint_13",frameUV:(i,t)=>[.1+.8*t,i*4],wall:.394,cased:.1,wains:[.38,.43],inTo:[2.25,-1.3],outTo:[2.25,2.7],nearOut:1.3},{id:"rear",x:[.916,2.016],y:[.25,2.25],z:[-7.59,-7.505],out:.131,bare:!0,stand:.102,hinge:[.916,-7.727],side:-1,paint:"WEB_HM_home_paint_9",frame:"WEB_HM_home_garden_27",frameUV:(i,t,e)=>[.129+.675*i/e,.607+.139*t],tint:[1.4,.9,.48],wall:-7.432,wains:[-7.445,-7.38],inTo:[1.47,-6.3],outTo:[1.47,-9.8],nearOut:2.4}],Rg=mr[0];for(let i of mr)i.inner=(i.side>0?i.z[0]:i.z[1])+i.side*i.out;for(let i of mr)i.at=[(i.x[0]+i.x[1])/2,.88,i.hinge[1]+i.side*-.08];var gr={x:[-4.904,7.916],z:[-7.783,.758],top:8.42};var Cg=typeof matchMedia=="function"&&matchMedia("(hover: none) and (pointer: coarse)").matches;var{abs:Bi,min:he,max:fi,sqrt:xc}=Math,cp={x:2.229,z:1.014,w:1.4,d:.62},io=cp;function Ie(i,t,e,n){let s=fi(Bi(i)-e,0),o=fi(Bi(t)-n,0);return xc(s*s+o*o)}function lp(i,t){let{x:[e,n],z:[s,o]}=gr,c=Ie(i-(e+n)*.5,t-(s+o)*.5,(n-e)*.5,(o-s)*.5),r=Ie(i-io.x,t-io.z,io.w*.5+.045,io.d*.5+.048),a=Ie(i-1.466,t+8.19,.94,.54),l=.02+Ie(i-1.466,t+8.395,.918,.295),f=he(Bi(i+1.921),Bi(i-5.838)),d=.074+Ie(f,t-.927,.524,.208);return he(c,r,a,l,d)}function hp(i,t,e,n){if(!n||i<-9||i>-2||e<-11||e>-5)return 0;let s=n[0]*i+n[8]*e+n[12]-1.466,o=n[2]*i+n[10]*e+n[14]+8.38,c=he(1,Ie(s,o,1.04,.485)/.53);return he(0,.026-(t+n[13]))*(1-c*c*(3-2*c))}function vc(i,t,e,n,s,o,c,r){if(t>=.6)return hp(i,t,e,n);let a=s(i,e);if(a>=.25)return 0;let l=a-t,f=he(1,(.25-a)/.1),d=f*f*(3-2*f);if(o){let h=1-.54*d;for(let p=c;p<c+2;p++){let m=o.getX(p),v=o.getZ(p),u=o.getY(p);(m*r.x)**2+(v*r.z)**2>.11**2||o.setXYZ(p,m*h,u+he(0,-.016/r.y-u)*d,v*h)}}return(l-fi(.012,he(.023,l)))*d}function bn(i,t,e,n){let s=1/0;if(e&&i>-16&&i<14&&t>-19&&t<14&&(s=lp(e[0]*i+e[8]*t+e[12],e[2]*i+e[10]*t+e[14])),t>6&&t<22&&i>4&&i<17&&(s=he(s,.96*fi(0,xa(i,t)))),t<-10&&i<0&&i>-17){let o=i+7.86,c=t+19.78;s=he(s,Ie(.849*o+.529*c,.529*o-.849*c,.622,2.778))}if(i>18&&i<35&&t>-10&&t<6){let o=i-26.71,c=t+2.185,r=Bi(.788*o+.6157*c),a=Bi(.6157*o-.788*c);s=he(s,Ie(r-.882,a-.338,.112,.111),.249+Ie(r,a,.954,.37))}if(i>2&&i<21&&t>-15&&t<0&&(s=he(s,Ie(i-8.956,t+8.255,.109,.105),Ie(i-14.102,t+7.162,.109,.105))),n&&i>34){let o=i-n.x,c=t-n.z;s=he(s,Ie(o,c,.27,.75),Ie(o-n.rug.f,c-n.rug.r,n.rug.halfF+.03,n.rug.halfR+.03),Ie(o-n.creel.f,c-n.creel.r,.34,.34))}return s}function xr(i,t){return .5+.31*Math.sin(2.32*i+2.83*t+.41*Math.sin(1.1*t-.3*i))+.19*Math.sin(4.17*i-5.16*t)}function bc(i,t,e,n,s){let o=i.attributes.position,c=i.attributes._height??i.attributes._height4,r=n?.tex?.image,a=n?.uniforms.uGroundBox.value,l=r?.data,f=r?.width,d=r?.height,h=t.x,p=t.z;return(m,v,u,g,x,T=0)=>{let w=bn(m,u,e,s),S=1/0;if(l&&v<.6){let I=(m-a.x)*f/a.z-1,P=(u-a.y)*d/a.w-1,M=Math.floor(I),L=Math.floor(P),C=I-M,N=P-L;if(M>=0&&M<f-1&&L>=0&&L<d-1){let F=4*(M+L*f)+3,k=F+4*f,z=l[F]+(l[F+4]-l[F])*C,V=l[k]+(l[k+4]-l[k])*C,H=8-(z+(V-z)*N)*(16/255);if(H<2.3){if(H<.044)return 0;let q=ks(m,u),O=xr(m,u),U=.075+.403*q-(.6-.36*q)*O,W=H-U;if(W<.133)return 0;w=he(w,W*(.85+.15*he(1,W/.75))),S=.22+.205*O+.54*H}else w=he(w,H)}}if(w<.035)return 0;if(w>5.84||(w-.39)*T>.68)return 32767;let b=0,y=0;for(let I=g;I<g+x;I++){let P=o.getX(I)*h,M=o.getZ(I)*p;b=fi(b,P*P+M*M),y=fi(y,c.getX(I))}let _=xc(b),A=.367*y,R=w-.022,D=_+A,E=R<D?R/D:(R-A)/fi(1e-4,_);return S<1/0&&(y>S&&(E=he(E,S/y)),y*he(1,E)<.115)||E<.081?0:he(32767,Math.floor(E*(32767/8)))}}var{sin:It,cos:jt,PI:ro,hypot:so,atan2:fp,min:ao,max:ds,abs:vr}=Math,Jt=2*ro,dp=(i,t,e)=>i+(t-i)*e,sn=new B(.84,.242,.485).normalize(),up=.12,pp=.03,Pt=(i,t,e)=>vr(It(i*12.9898+t*78.233+e*37.719)*43758.5453%1),br=(i,t)=>{let e=ks(i,t),n=xr(i,t);return .075+.403*e-(.6-.36*e)*n+.133},_r=(i,t)=>(e,n)=>{let s=i(e,n),o=.12;if(s==null)return-1;let c=(i(e+o,n)-i(e-o,n))/(2*o),r=(i(e,n+o)-i(e,n-o))/(2*o);return(s-t)/ds(.02,so(c,r))};function mp(i,t,e,n=()=>!1,s=!1){let o=[],c=_r(i,t),r=(d,h,p)=>{let m=c(d,h);return m>up+p&&m<br(d,h)-pp-.5*p&&Us(d,h)<.15},a=(d,h)=>{let p=d-te.centre[0],m=h-te.centre[1];return!(vr(p*te.axis[0]+m*te.axis[1])<3.6&&vr(m*te.axis[0]-p*te.axis[1])<1.2)},l=(d,h,p)=>r(d,h,p)&&a(d,h)&&!n(d,h,p+.05)&&o.every(m=>so(m.x-d,m.z-h)>m.R+p+.05)&&e.every(([m,v,u])=>so(m-d,v-h)>u*.95+p*.35);for(let[d,h,p]of e){if(p<.03||Pt(d,h,1)>.75)continue;let m=fp(Ft[1]-h,Ft[0]-d)+1.1*(Pt(d,h,2)-.5),v=Pt(d,h,3)<.4?"cushion":"rosette",u=v==="cushion"?.02+.016*Pt(d,h,4):.016+.012*Pt(d,h,4),g=p*.95+u*.7+.02*Pt(d,h,9),x=d+jt(m)*g,T=h+It(m)*g;for(let S=0;S<8&&!r(x,T,u);S++)g+=.04,x=d+jt(m)*g,T=h+It(m)*g;if(!l(x,T,u))continue;o.push({x,z:T,R:u,form:v,lee:!0});let w=s?Pt(d,h,5)<.5?1:0:1+Math.floor(3*Pt(d,h,5));for(let S=0;S<w;S++){let b=Pt(d+S,h,6),y=b<.3?"cushion":b<.7?"rosette":"sprig",_=y==="cushion"?.016+.012*Pt(d,h+S,7):y==="rosette"?.012+.01*Pt(d,h+S,7):.008+.005*Pt(d,h+S,7);if(s&&y==="sprig")continue;let A=m+(S%2?1:-1)*(.35+.55*Pt(d,h,10+S)),R=g+(.02+.07*Pt(d,h,14+S)),D=d+jt(A)*R,E=h+It(A)*R;l(D,E,_)&&o.push({x:D,z:E,R:_,form:y,lee:!0})}}let f=1400;for(let d=0;d<f;d++){let h=(d+.8*(Pt(d,0,9)-.5))/f*Jt,p=jt(h),m=It(h),v=.5+.5*It(h*23+1.3)*It(h*7.1+.4),u=null;for(let g=8;g<60;g+=.05){let x=i(Ft[0]+p*g,Ft[1]+m*g);if(x==null)break;if(x<t){u=g;break}}if(u!==null){if(It(h*5+.9)>.15&&Pt(d,0,31)<(s?.07:.15)*(.2+1.6*v)){let g=.022+.006*Pt(d,0,32);for(let x=.9;x>.2;x-=.04){let T=Ft[0]+p*(u-x),w=Ft[1]+m*(u-x);if(l(T,w,g)&&o.every(S=>S.form!=="poppy"||so(S.x-T,S.z-w)>1.5)&&o.filter(S=>S.form==="poppy").length<3){o.push({x:T,z:w,R:g,form:"poppy",lee:!1});break}}}for(let[g,x]of[.15,.23,.32,.43,.56].entries()){if(Pt(d,g,10)>(s?.12:.32)*(.3+1.4*v))continue;let T=Pt(d,g,11)<.22?2+(Pt(d,g,12)<.4?1:0):1,w=x+.06*(Pt(d,g,13)-.5);for(let S=0;S<T;S++){let b=Pt(d*5+g,S,14),y=b<.45?"sprig":b<.8?"rosette":"cushion",_=y==="sprig"?.009+.006*Pt(d,S,15):y==="rosette"?.015+.013*Pt(d,S,15):.018+.018*Pt(d,S,15);if(s&&y==="sprig")continue;let A=S?.07+.08*Pt(d,S,16):0,R=Jt*Pt(d,S,17),D=Ft[0]+p*(u-w)+jt(R)*A,E=Ft[1]+m*(u-w)+It(R)*A;l(D,E,_)&&o.push({x:D,z:E,R:_,form:y,lee:!1})}}}}return o}function gp(i,t,e,n,s,{joint:o,flex:c,own:r,light:a}){let{put:l,faces:f}=i,d=new B().crossVectors(e,Math.abs(e.y)<.9?new B(0,1,0):new B(1,0,0)).normalize(),h=new B().crossVectors(e,d),p=r*Jt,m=5,v=T=>d.clone().multiplyScalar(jt(T)).addScaledVector(h,It(T)),u={joint:o,flex:c,own:r,form:Ue,tint:8+s},g=l(t.clone().addScaledVector(e,.06*n),{...u,u:.5,t:1,side:.6});for(let T=0;T<m;T++){let w=p+T/m*Jt,S=v(w),b=v(w+ro/2),y=S.dot(sn)>.25?0:S.dot(sn)>-.25?1:2,_={joint:o,flex:c,own:r,form:rs,tint:ai+s*4+y,side:.5+.45*S.dot(sn)},A=P=>t.clone().addScaledVector(S,P*n).addScaledVector(e,.22*n*P*P),R=l(A(.18),{..._,u:.5,t:.05}),D=l(A(.62).addScaledVector(b,-.34*n),{..._,u:0,t:.55}),E=l(A(.62).addScaledVector(b,.34*n),{..._,u:1,t:.55}),I=l(A(1),{..._,u:.5,t:1});f[0].push(R,D,I,R,I,E),!a&&T%2===0&&f[1].push(R,D,I)}let x=[0,1,2].map(T=>l(t.clone().addScaledVector(v(p+T/3*Jt+.5),.2*n),{...u,u:.5,t:.4,side:.5}));f[0].push(x[0],x[1],g,x[1],x[2],g,x[2],x[0],g)}function yr(i,t,e,n,s,o,c,r,a,l){let f=new B(t+o[0],e+s,n+o[1]),d=new B(t+.35*o[0],e+.55*s,n+.35*o[1]),h=[0,.33,.66,1].map(v=>{let u=1-v;return new B(t,e,n).multiplyScalar(u*u).addScaledVector(d,2*u*v).addScaledVector(f,v*v)}),p=v=>.45*ao(1,ds(0,(v.y-e)/s))**1.35;i.stalk(h,p,v=>.5*(1-.45*v),0,!1);let m=new B(.35*sn.x+2*o[0]/s,1,.35*sn.z+2*o[1]/s).normalize();gp(i,f,m,r,c,{joint:f.clone(),flex:.45,own:a,light:l})}function xp(i,t,e,n,s){let{put:o,faces:c}=i,r=t.R,a=r*(.4+.14*n()),l=n()*Jt,f=n()*Jt,d=n(),h=b=>1+.13*It(3*b+l)+.07*It(5*b+f),p=(b,y)=>{let _=y*h(b),A=ds(0,1-_*_);return new B(t.x+jt(b)*_*r,e-.004+a*Math.sqrt(A),t.z+It(b)*_*r)},m=(b,y)=>({form:Ze,tint:15,joint:null,flex:.04,own:d,u:.5,t:y,side:.5+.45*b.dot(sn)}),v=s?6:8,u=[.92,.55].map(b=>Array.from({length:v},(y,_)=>o(p(_/v*Jt+l,b),{...m(new B(0,-1,0),.3),side:.08}))),g=o(p(0,0),{...m(new B(0,-1,0),.3),side:.1});for(let b=0;b<v;b++){let y=(b+1)%v;c[0].push(u[0][b],u[1][b],u[1][y],u[0][b],u[1][y],u[0][y],u[1][b],g,u[1][y])}let x=s?[[8,.55,1.08,.2],[5,.2,.68,.24]]:[[13,.58,1.1,.17],[9,.32,.82,.2],[5,.05,.5,.24]];for(let[b,y,_,A]of x)for(let R=0;R<b;R++){let D=(R+.5*n())/b*Jt+l*(y+1),E=p(D,y),I=p(D,_*(.9+.2*n())),P=I.clone().sub(E),M=P.length(),L=new B(-It(D),0,jt(D)).multiplyScalar(A*r*(.8+.4*n()));oo(i,E,P.clone().normalize(),M,L.length(),{rise:.1*M,cup:.5,own:d,flex:.04,light:!0})}let T=(b,y)=>{let _=Array.from({length:b},(R,D)=>o(p(D/b*Jt+l,1),m(new B(jt(D/b*Jt+l),.6,It(D/b*Jt+l)).normalize(),.2))),A=o(p(0,0),m(new B(0,1,0),1));for(let R=0;R<b;R++)c[y].push(_[R],A,_[(R+1)%b])};T(6,1),T(3,2);{let b=[0,2.1,4.2].map(y=>o(p(l+y,1),m(new B(0,1,0),.5)));c[3].push(...b)}let w=n()<.25?0:1+Math.floor(n()*(s?2:4)),S=Pt(t.x,t.z,21)<.55?xt:lr;if(S===lr&&Pt(t.x,t.z,23)<.67&&w){for(let b=0;b<(s||w<4?1:2);b++){let y=n()*Jt,_=.35*r*Math.sqrt(n()),A=t.x+jt(y)*_,R=t.z+It(y)*_,D=a*.6+.05+.045*n(),E=[.01*jt(y),.01*It(y)],I=new B(A+E[0],e+D,R+E[1]),P=new B(A+.3*E[0],e+.5*D,R+.3*E[1]),M=[0,.33,.66,1].map(L=>{let C=1-L;return new B(A,e+.5*a,R).multiplyScalar(C*C).addScaledVector(P,2*C*L).addScaledVector(I,L*L)});i.stalk(M,L=>.45*ao(1,ds(0,(L.y-e)/D))**1.35,L=>.42*(1-.35*L),0,!1),cs(i,I,new B(E[0]*20,1,E[1]*20).normalize(),.0085+.0025*n(),{kind:hr,joint:I.clone(),flex:.45,own:n(),rand:n,light:s})}return}for(let b=0;b<w;b++){let y=n()*Jt,_=.45*r*Math.sqrt(n()),A=t.x+jt(y)*_,R=t.z+It(y)*_,D=a*(1-(_/r)**2)+r*(.45+.5*n())+.006;yr(i,A,e+.6*a,R,D-.6*a,[.006*jt(y),.006*It(y)],S,.0052+.002*n(),n(),s)}}function oo(i,t,e,n,s,{rise:o=0,cup:c=.45,own:r=0,flex:a=.03,light:l=!1,levels:f=[0]}={}){let{put:d,faces:h}=i,p=new B(-e.z,0,e.x),m=l?[[0,.22,.2],[.55,1,1],[.88,.62,.7]]:[[0,.2,.2],[.28,.7,.7],[.56,1,1],[.8,.86,.85],[.94,.5,.5]],v={form:Ze,tint:15,joint:null,flex:a,own:r},u=e.dot(sn),g=(S,b,y)=>d(t.clone().addScaledVector(e,S*n).addScaledVector(p,b*s).add(new B(0,y,0)),{...v,u:.5+.5*b,t:S,side:.5+.22*b+.22*u}),x=S=>o*Math.sin(ro*ao(1,S*1.1)),T=m.map(([S,b,y])=>[g(S,-b,x(S)+c*y*s),g(S,0,x(S)),g(S,b,x(S)+c*y*s)]),w=g(1,0,x(1)+.2*c*s);for(let S of f){let b=h[S];for(let R=1;R<T.length;R++){let[D,E,I]=T[R-1],[P,M,L]=T[R];b.push(D,E,M,D,M,P,E,I,L,E,L,M)}let[y,_,A]=T.at(-1);b.push(y,_,w,_,A,w)}}function vp(i,t,e,n,s){let{put:o,faces:c}=i,r=t.R,a=n(),l=n()*Jt,f=s?6:8+Math.floor(n()*3),d=new B(t.x,e+.0015,t.z),h=(m,v,u,g)=>{let x=new B(jt(m),0,It(m)),T=new B(-It(m),0,jt(m)),w={form:Ze,tint:15,joint:null,flex:.03,own:a},S=(R,D,E)=>o(d.clone().addScaledVector(x,R*v).addScaledVector(T,D*u).add(new B(0,E,0)),{...w,u:.5+.5*D,t:R,side:.5+.22*D+.22*x.dot(sn)}),b=S(0,0,0),y=S(.62,-1,.2*u),_=S(.62,1,.2*u),A=S(1,0,.05*u);for(let R of g)c[R].push(b,y,A,b,A,_)};for(let m=0;m<f;m++){let v=l+(m+.3*(n()-.5))/f*Jt,u=r*(.8+.3*n()),g=r*(.27+.07*n());oo(i,d,new B(jt(v),0,It(v)),u,g,{rise:r*(.06+.05*n()),cup:.4+.15*n(),own:a,light:s}),m%2===0&&h(v,u,g,[1])}let p=s?3:5;for(let m=0;m<p;m++){let v=l+(m+.5)/p*Jt;oo(i,d.clone().add(new B(0,.002,0)),new B(jt(v),0,It(v)),r*(.46+.12*n()),r*.22,{rise:r*.2,cup:.55,own:a,light:!0})}if(h(l,r,r*.5,[2]),h(l+ro,r,r*.5,[2]),h(l,r,r*.6,[3]),n()<.34){let m=n()<.6?1:2;for(let v=0;v<m;v++){let u=n()*Jt;yr(i,t.x+.02*r*jt(u),e,t.z+.02*r*It(u),.01+r*(.5+.6*n()),[.008*jt(u),.008*It(u)],Bt,.0052+.0016*n(),n(),s)}}}function bp(i,t,e,n,s){let o=t.R,c=s||n()>.34?1:2;li(i,t.x,e+.008,t.z,.04,At,3,n);let r=(l,f,d,h)=>{let p=new B(l+h[0],e+d,f+h[1]),m=new B(.4*sn.x+14*h[0],1,.4*sn.z+14*h[1]).normalize(),v=(.82+.18*n())*o,u=p.clone().addScaledVector(m,-.26*v),g=n(),x=new B(l+.4*h[0],e+.55*d,f+.4*h[1]),T=[0,.22,.45,.66,.84,1].map(S=>{let b=1-S;return new B(l,e-.01,f).multiplyScalar(b*b).addScaledVector(x,2*b*S).addScaledVector(u,S*S)});i.stalk(T,S=>.45*ao(1,ds(0,(S.y-e)/d))**1.35,S=>(.95+.2*n())*dp(.86,.46,S),3,!1);let w={joint:u,flex:.45,own:g};i.noteHead(p,m,v,At,w),to(i,p,m,v,{...w,rand:n,light:s})},a=n()*Jt;for(let l=0;l<c;l++){let f=a+l*(2.4+.6*n()),d=.01+.012*n();r(t.x+jt(f)*d,t.z+It(f)*d,(l?.042:.054)+.016*n(),[.016*jt(f),.016*It(f)])}}function _p(i,t,e,n,s){let{put:o,faces:c}=i,r=t.R,a=n(),l=n()*Jt;for(let f=0;f<3;f++){let d=l+f/3*Jt+.4*(n()-.5),h=new B(jt(d),.25,It(d)).normalize(),p=new B(t.x,e+.002,t.z);if(oo(i,p,h,r,.34*r,{rise:.12*r,cup:.5,own:a,flex:.05,light:!0}),f===0){let m=new B(-h.z,0,h.x),v={form:Ze,tint:15,joint:null,flex:.05,own:a,u:.5,side:.5},u=o(p,{...v,t:0}),g=o(p.clone().addScaledVector(h,.5*r).addScaledVector(m,-.3*r),{...v,t:.5}),x=o(p.clone().addScaledVector(h,r),{...v,t:1});c[1].push(u,g,x),c[2].push(u,g,x),c[3].push(u,g,x)}}n()<.34&&yr(i,t.x,e,t.z,.022+.018*n(),[.006,.004],Pt(t.x,t.z,22)<.5?xt:Bt,.0048+.0015*n(),n(),s)}function _c(i,t,e,n,s=!1){return mp(i,t,e,n,s).map((o,c)=>{let r=i(o.x,o.z),a=Ot(Math.round(o.x*7411+o.z*3907+c*131)&2147483647);return{x:o.x,y:r,z:o.z,sway:.35,shade:3,where:"sand",form:o.form,R:o.R,lee:o.lee,draw:l=>({cushion:xp,rosette:vp,sprig:_p,poppy:bp})[o.form](l,o,r,a,s)}})}var{min:Vg,max:Hg,floor:Gg}=Math,co={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655};var yc=[[8.96,-8.255,-.06,-.0118,1.1,.105],[14.095,-7.168,.0605,.0143,1.05,.105]],Wg=[-1.02,.725].map(i=>[co.mid[0]+co.along[0]*i,co.mid[1]+co.along[1]*i]);var{sin:Ee,cos:pe,max:me,min:Vt,PI:wp,hypot:Ut,sqrt:Mr,log:Tc}=Math,Hi=2*wp,se=(i,t,e)=>i+(t-i)*e,Rc=[{where:"line",from:[15.6,-1.2],to:[24.4,-4.6],heart:.34,wide:1.7,n:42,kinds:[xt,Se],seed:14,seen:[17,4.5]},{where:"bench",from:[25,6],to:[20,7],heart:.28,open:[.46,.72],wide:.74,n:26,kinds:[xt,tn],seed:455,seen:[25.2,.5]},{where:"walk",from:[13.45,4.4],to:[16.35,8.6],heart:.3,wide:.74,n:18,kinds:[Se,xt],seed:33,seen:[11.8,8.8]},{where:"shore",from:[37.4,-10.65],to:[31,-5.45],heart:.36,wide:1.25,n:28,kinds:[At,xt],seed:13,seen:[31,-1]},{where:"crest",from:[8.9,-6.6],to:[15.9,-5.6],heart:.55,wide:1.35,n:24,kinds:[xt,kn],seed:2,seen:[11,1]},{where:"far",from:[17.55,-9.6],to:[26.35,-8.2],heart:.62,wide:1.05,n:26,kinds:[Se,xt],seed:33,seen:[19,0]},{where:"cups",from:[22.4,3.9],to:[18.6,5.3],heart:.5,wide:.42,n:10,kinds:[Bt,zn],seed:14,thin:!0,seen:[25.2,.5]},{where:"pins",from:[26.2,3.4],to:[23.6,4.4],heart:.5,wide:.36,n:9,kinds:[zn,Bt],seed:1,thin:!0,seen:[25.2,.5]},{where:"bells",from:[15.4,4.2],to:[17.6,7.4],heart:.35,wide:.4,n:8,kinds:[Oi,zn],seed:10,thin:!0,seen:[11.8,8.8]},{where:"back",from:[-7.15,-12],to:[-2.25,-15],heart:.32,wide:.7,n:18,kinds:[Bt,xt],seed:270,seen:[-5.2,-8.8]}],Mp=new B(.1,0,.28),wc=[.866,.5],us={[xt]:.041,[Se]:.037,[tn]:.016,[kn]:.026,[Bt]:.027,[Oi]:.019,[zn]:.029,[At]:.036,[ci]:.016},Sp={[kn]:.04,[tn]:-.03,[Se]:.045,[Bt]:.026,[Oi]:.004,[zn]:.046,[At]:.06,[ci]:.05},Ap={[xt]:.82,[Se]:.86};var Ep=.072,Mc=.05,wr=(i,t,e)=>{let n=Vt(1,me(0,(e-i)/(t-i)));return n*n*(3-2*n)},lo=(i,t,e,n)=>{if(!i)return n;let s=wr(0,.61,Math.sqrt(.33*i.sample(t,e,0)+.67*i.sample(t,e,1))*.995);return me(n*(1-.888*s),i.edge(t,e)>-.16?Vt(n,Ep):0)},Tp=1.06,Rp=.3,Cp=(i,t,e)=>t>3&&(i<1||i<2&&t>5&&e<.5)?1.3:i<t*.55||e<.25?.98:.66;function Sc({from:i,to:t,heart:e,wide:n,n:s,kinds:o,seed:c,open:r,thin:a,small:l=1,clump:f=!1},d=()=>!0){if(f)return Pp({from:i,to:t,wide:n,n:s,kinds:o,seed:c,small:l},d);let h=Ot(c),p=[],m=Ut(t[0]-i[0],t[1]-i[1]),v=(t[0]-i[0])/m,u=(t[1]-i[1])/m,g=()=>Mr(-2*Tc(1-.98*h()))*pe(Hi*h()),x=(M,L)=>[i[0]+v*m*M-u*L,i[1]+u*m*M+v*L],T=[],w=s,S=(M,L,C,N)=>d(M,L)&&!T.some(F=>Ut(F[0]-M,F[1]-L)<(F[2]===C?1.05:4)*(F[3]+N)),b=(M,L,C,N)=>{let F=Vt(N,w),[k,z]=x(M,L),V=Vt(1,Math.abs(M-e)/(M<e?e:1-e)),H=h()*Hi,q=[];if(F<1||M<0||M>1||r&&M>r[0]&&M<r[1]||!d(k,z))return null;for(let U=0;U<F;U++){let W=l*us[C]*Cp(U,F,h())*(F===1?.8:1)*(.92+.16*h()),j=(U?se(.06,.135,(U-1)/me(1,F-2))*(.85+.3*h()):.02*h())*Vt(1,us[C]/.037);for(let K=0;K<14;K++){let $=H+U*2.4+.7*(h()-.5)+K*.9,Q=k+j*pe($),G=z+j*Ee($);if(S(Q,G,C,W)){T.push([Q,G,C,W]),q.push({x:Q,z:G,R:W,out:Vt(1,j/.15)});break}j+=.006*Vt(1,us[C]/.037)}}if(!q.length)return null;w-=q.length;let O={x:k,z,kind:C,k:V,stems:q};return p.push(O),O},y=h()<.5?-1:1,_=a?1:me(2,Math.round(.1*s)),A=me(3,Math.round(.24*s)),R=.1*n*g();w=s-_-A;let D=s>36?6:s>22?5:4;b(e,R,o[0],D+(h()<.5?1:0));for(let M of s>22?[-1,1]:[h()<.5?-1:1])for(let L=0;L<6&&!b(e+M*(.17+.14*h())/m,R-y*(.24+.16*h()),o[0],D-2+Math.floor(2*h()));L++);let E=M=>[e+(h()<e?-e:1-e)*se(.16,1,M),n*(.35+.5*h())*g()];for(let M=0;w>0&&M<40;M++){let L=p.some(V=>V.k>.6)?h():se(.55,.85,h()),[C,N]=E(L);if(Ut((C-e)*m,N-R)<.8)continue;let[k,z]=x(C,N);p.some(V=>Ut(V.x-k,V.z-z)<se(.42,1.1,h()))||b(C,N,o[0],w<5?w:3+Math.floor(se(3,1,L)*h()+.5))}w+=A;let I=null;for(let M=0;M<30&&w>_;M++){let L=I?I[0]+(.3+.3*h())/m*(h()<.5?-1:1):e+(h()-.3)*1.1/m,C=I?I[1]+y*.3*h():R+y*(.62+.25*h());b(L,C,o[1],Vt(5,w-_))&&!I&&(I=[L,C])}w+=_;let P=[...p];for(let M=0;M<90&&w>0;M++){let L=P[Math.floor(P.length*h()**1.6)],C=h()*Hi,N=.26+.75*h()**2,F=L.x+N*pe(C),k=L.z+N*Ee(C),z=((F-i[0])*v+(k-i[1])*u)/m,V=(k-i[1])*v-(F-i[0])*u;b(z,V,L.kind,1)}return p.sort((M,L)=>(M.x-L.x)*v+(M.z-L.z)*u)}function Pp({from:i,to:t,wide:e,n,kinds:s,seed:o,small:c},r){let a=Ot(o),l=Ut(t[0]-i[0],t[1]-i[1]),f=(t[0]-i[0])/l,d=(t[1]-i[1])/l,h=(i[0]+t[0])/2,p=(i[1]+t[1])/2,m=[],v=[],u=()=>Mr(-2*Tc(1-.98*a()))*pe(Hi*a()),g=a()<.5?-1:1,x=me(2,Math.round(.14*n)),T=(b,y,_,A)=>r(b,y)&&!m.some(R=>Ut(R[0]-b,R[1]-y)<(R[2]===_?1.05:2.2)*(R[3]+A)),w=n,S=(b,y,_,A,R)=>{let D=h+f*b-d*y,E=p+d*b+f*y,I=Vt(1,Ut(b/(.5*l),y/e)),P=[],M=a()*Hi;for(let L=0;L<Vt(A,w);L++){let C=(_===tn?1:c)*us[_]*(L?.8+.12*a():.96)*(.92+.16*a()),N=L?R*(.5+.5*a()):.01*a();for(let F=0;F<10;F++){let k=M+L*2.4+F*.9,z=D+N*pe(k),V=E+N*Ee(k);if(T(z,V,_,C)){m.push([z,V,_,C]),P.push({x:z,z:V,R:C,out:Vt(1,N/.12)});break}N+=.008}}P.length&&(w-=P.length,v.push({x:D,z:E,kind:_,k:I,stems:P}))};w=n-x;for(let b=0;b<160&&w>0;b++){let y=b<60?.35:.65;S(.5*l*y*u()*.7,e*y*u()*.6,s[0],4+Math.floor(3*a()),.05)}w+=x;for(let b=0;b<40&&w>0;b++)S(.5*l*.5*u()*.5,g*e*(.75+.25*a()),s[1],2+Math.floor(2*a()),.05);return v.sort((b,y)=>(b.x-y.x)*f+(b.z-y.z)*d)}var Ac=[29.7,-3.07],Ec=380,Lp=[[10.5,4.2,xt,Bt],[14.5,7.2,Bt,xt],[17.5,9.5,xt,Se],[23.5,10,Bt,xt],[27,7,tn,Bt],[31,9.5,xt,tn],[33.5,2.5,Se,xt],[11,-12,xt,Bt],[21.5,-11.5,Bt,xt],[34,-9,xt,tn],[-2,5,Bt,xt]];function Dp(i,t,e=.02,n=null,s=null){let o=_r(i,e),c=(v,u)=>t(v,u)&&o(v,u)>br(v,u)+.9,r=[],a=(v,u,g)=>{let x=g.to[0]-g.from[0],T=g.to[1]-g.from[1],w=x*x+T*T,S=Vt(1,me(0,((v-g.from[0])*x+(u-g.from[1])*T)/w));return Ut(v-g.from[0]-S*x,u-g.from[1]-S*T)-g.wide},l=(v,u)=>(.45+.55*Vs(v,u))*wr(.8,3.2,bn(v,u,n,s))*(.15+.85*wr(3,7.5,Ut(v-Ac[0],u-Ac[1]))),f=Ot(1062),d=.62,h=(v,u,g)=>c(v,u)&&!Rc.some(x=>a(v,u,x)<1.6)&&r.every(x=>Ut(x.at[0]-v,x.at[1]-u)>g),p=0,m=(v,u,g,x,T,w,S,b)=>{let y=[v-.5*S*pe(g),u-.5*S*Ee(g)],_=[v+.5*S*pe(g),u+.5*S*Ee(g)];if(!c(...y)||!c(..._))return!1;let A=0,R=0,D=9e9;for(let E of[In,ns])for(let[I,P]of E){let M=Ut(I-v,P-u);M<D&&(D=M,A=I,R=P)}return r.push({where:"meadow",from:y,to:_,heart:.35+.3*f(),wide:b,n:x,kinds:[T,w],seed:10620+r.length*37,seen:[A,R],clump:!0,small:1.25,at:[v,u]}),p+=x,!0};for(let[v,u,g,x]of Lp){let T=v,w=u;for(let I=0;I<12&&!h(T,w,3.5);I++)T=v+1.2*(f()-.5)*(1+I/4),w=u+1.2*(f()-.5)*(1+I/4);let S=l(T,w),b=d+.5*(f()-.5),y=Math.round(Vt(Ec-p,(g===Se?12:20)+16*Vt(1,S)*(.7+.3*f())));if(!h(T,w,3.5)||S<.12||y<12||!m(T,w,b,y,g,x,1+.7*f(),.32+.16*f()))continue;let _=1.8+1*f(),A=f()<.5?-1:1,R=T+A*_*pe(b),D=w+A*_*Ee(b),E=Math.round(Vt(Ec-p,7+4*f()));E>=7&&h(R,D,1.5)&&l(R,D)>.12&&m(R,D,b+.3*(f()-.5),E,g,x,.6+.4*f(),.24+.1*f())}return{drifts:r,stray:[]}}var Ip={where:"stray",seed:1061},Np=(i,t)=>i<(t<.75?.2:.02)?.08:i<(t<.75?.34:.08)?.48:se(.82,1,i*7.3%1);function Fp(i){for(let t=0;t<40;t++){let e=!1;if(i.forEach((n,s)=>{for(let o=0;o<s;o++){let c=i[o],r=1.02*(n.R+c.R),a=n.x-c.x,l=n.z-c.z,f=n.y-c.y,d=Ut(a,l),h=Mr(me(0,r*r-f*f));if(d>=h-1e-5)continue;let p=.5*(h-d),m=d>1e-6?a/d:1,v=d>1e-6?l/d:0;n.x+=p*m,n.z+=p*v,c.x-=p*m,c.z-=p*v,e=!0}}),!e)break}return i}var Cc=(i,t,e)=>(n,s)=>i(n,s)>Rp&&yc.every(([o,c])=>Ut(o-n,c-s)>.55)&&bn(n,s,t,e)>.16,kp=(i,t,e)=>(n,s)=>Cc(i,t,e)(n,s)&&[In,ns,Xs].every(o=>o.every(([c,r])=>Ut(c-n,r-s)>.78)),Vi={where:"edge",seed:989};function Up(i,t,e=!1){let n=Ot(98901),s=[],o=[],c=(l,f,d,h,p,m,v,u,g=h)=>{if(i.edge(l,f)>-.025||!t(l,f)||i.stones?.some(T=>Ut(T.x-l,T.z-f)<T.r+.05)||o.some(([T,w,S,b])=>Ut(T-l,w-f)<(S===d?m:(m+b)*.55)))return;let x=[];for(let T=0;T<h;T++){let w=p*(T?.8+.22*n():1)*(.9+.2*n()),S=T?.03+.025*n():.006*n();for(let b=0;b<14;b++){let y=T*2.4+b*.9+n(),_=l+S*pe(y),A=f+S*Ee(y);if(i.edge(_,A)<-.015&&x.every(R=>Ut(R.x-_,R.z-A)>1.05*(R.R+w))){x.push({x:_,z:A,R:w,out:Vt(1,S/.08)});break}S+=.007}}if(o.push([l,f,d,m]),!(!x.length||e&&v)){if(d===Bt){let T=i.edge(l,f),w=Vt(.12*Math.abs(Math.sin(l*91.7+f*47.3)*43758.5453%1),T>-.32?me(0,T+.31):.12),S=.02,b=i.edge(l+S,f)-i.edge(l-S,f),y=i.edge(l,f+S)-i.edge(l,f-S),_=Ut(b,y)||1,A=-w*b/_,R=-w*y/_;if(t(l+A,f+R)&&i.edge(l+A,f+R)<i.edge(l,f)){l+=A,f+=R;for(let D of x)D.x+=A,D.z+=R}}s.push({x:l,z:f,kind:d,k:0,stems:e?x.slice(0,g):x,seen:u})}},r=(l,f)=>{let d=9;for(let[h,p]of In)d=Vt(d,Ut(h-l,p-f));return d<1.6},a=(l,f)=>me(0,1-Ut(l-In[0][0],f-In[0][1])/9);return i.rims((l,f,d,h)=>{if(f>11.4||f<-15.8)return;let p=Ke(l*.55+7,f*.55+2),m=Ke(l*.16+40+3*d,f*.16-9+3*h),v=(r(l,f)?1.25:.62)*(1+.6*a(l,f)),u=m<.24?0:(.3+.7*Vt(1,me(0,(p-.34)/.3))**1.5)*v*1.12,g=[l+1.4*d,f+1.4*h],x=.45+1.25*Ke(l*.9+3,f*.9-5),T=Array.from({length:10},n),w=(b,y)=>x*(y?.03+.5*b**1.4:.03+.24*b**1.2),S=(b,y,_)=>[l-d*y-h*_*(b-.5),f-h*y+d*_*(b-.5)];if(T[0]<.1*u)for(let b=0,y=3+Math.floor(3.9*T[1]);b<y;b++)c(...S(n(),w(n(),!0),.7),xt,1,.022*(.72+.56*Math.abs(Math.sin(l*517.3+f*91.1+b*13.7)*7741.3%1)),.08,n()<.34&&e,g);if(T[2]<.03*u*u){let b=2+Math.floor(2.4*T[3]),y=n(),_=.12+.16*n();for(let A=0;A<b;A++)c(...S(y+.22*(n()-.5),_+.12*n(),1),Bt,3+Math.floor(3.9*n()),.02,.085,e&&A===b-1,g,3);T[3]>.45&&c(...S(y+(n()<.5?-.45:.45),.34+.4*n(),1),Bt,2+Math.floor(2.4*n()),.02,.1,e,g,2)}if(T[4]<.023*u)for(let b=0,y=2+(T[5]<.45?1:0);b<y;b++)c(...S(n(),.1+w(n(),n()>.45),.7),At,1,.046,.14,!1,g);T[7]<.01*u&&!o.some(([b,y,_])=>_===ci&&Ut(b-l,y-f)<6)&&c(...S(.5,w(T[8],!1),0),ci,1+(T[9]<.5?1:0),.016,.12,!1,g)}),s}function Pc(i,{light:t=!1,local:e=null,camp:n=null,drifts:s=Rc,walk:o=null,shore:c=null,sea:r=.02,spread:a=!0}={}){let l=kp(i,e,n),f=(m,v)=>({x:u,z:g,kind:x,stems:T,seen:w=m.seen},S)=>{let b=i(u,g),y=Ot(m.seed*131+S*977),_=1-Vs(u,g),A=Tp*(1+(Ta-1)*Vt(1,me(0,(bn(u,g,e,n)-.36)/.56)))*Ea(u,g),R=T.map(E=>{let I=lo(o,E.x,E.z,A),P=I/A,M=x===At&&m!==Vi?.018+.022*y():(Sp[x]??0)*(.35+.65*P)+se(.034,.003,T.length<2?.7:E.out)+.012*(y()-.5)+(y()<.16?.035*P:0),L=Math.sin(E.x*127.1+E.z*311.7)*43758.5453%1,C=Math.abs(L),N=m.clump?0:x===Bt&&y()<.3?.55*I*y():x===xt&&C<.28?.4*I*C/.28:0,F={x:E.x,y:i(E.x,E.z)+I+(m.clump?Mc*(.8+.2*Math.abs(L*7.13%1)):Vt((x===At&&m===Vi?.085:Mc)*(.55+.45*Math.abs(L*7.13%1)),M))-N,z:E.z,R:E.R*(.8+.2*P),out:E.out};return v.push(F),F}),D=y();return{x:u,y:b,z:g,sway:1,shade:3,where:m.where,lawn:_,draw:E=>{let I=m.clump?(P=>({...E,put:(M,L)=>E.put(M,{...L,kin:.5}),faces:[{push:()=>0},{push:(...M)=>(P[0].push(...M),P[1].push(...M))},P[2],P[3]]}))(E.faces):E;R.forEach(({x:P,y:M,z:L,R:C,out:N})=>{let F=Ut(w[0]-u,w[1]-g)||1,k=[(w[0]-u)/F,(w[1]-g)/F],z=y()*Hi,V=Ut(P-u,L-g)||1,H=(P-u)/V,q=(L-g)/V,O=y()<(m.clump?.06:.125),U=O?.1:m.clump?se(.85,1.25,y()):se(.3,.75,y()),W=O?1.7:se(.05,.35,y()),j=new B((.4*wc[0]+.6*k[0])*U+.6*N*H+pe(z)*W,1,(.4*wc[1]+.6*k[1])*U+.6*N*q+Ee(z)*W).addScaledVector(Mp,.6).normalize(),K=new B(P,M,L),$=K.clone().addScaledVector(j,-.26*C),Q=me(.05,M-b),G=.5,Z={joint:$,flex:G,own:D},rt=new B(u+.014*H*y(),b-.02,g+.014*q*y()),lt=(.1+.16*y())*Q*(y()<.5?-1:1),ft=.78+.22*y(),at=$.z-rt.z,ot=rt.x-$.x,tt=Ut(at,ot)||1,Y=new B(se(u,$.x,.3)+lt*at/tt,b+se(.5,.66,y())*Q,se(g,$.z,.3)+lt*ot/tt),J=x===At?new B($.x+.042*k[0]+.02*pe(z),b+.8*Q,$.z+.042*k[1]+.02*Ee(z)):Y,it=[0,.22,.45,.66,.84,1].map(et=>{let nt=1-et;return rt.clone().multiplyScalar(nt*nt).addScaledVector(J,2*nt*et).addScaledVector($,et*et)});E.stalk(it,et=>G*Vt(1,me(0,(et.y-b)/Q))**1.35,et=>ft*(x===At?1.3:1)*se(.86,.46,et),x===At?3:0,!1);let st=!m.clump&&(x===xt||x===At)&&Je.value?.[x===At?"feather":"oxstem"];if(st){let et=Ot(Math.round(P*7919+L*104729)&2147483647),nt=x===At?1.25:1,Tt=x===At;if(Q>.1)for(let[Lt,Rt]of x===At?[[2,1],[3,.95]]:[[2,1]]){let oe=it[Lt],Re=new B(pe(z+2.2*Lt),0,Ee(z+2.2*Lt)),en=G*Vt(1,me(0,(oe.y-b)/Q))**1.35,Oe=(Tt?.06:.046)*nt*Rt*(.85+.3*et());Ui(E,st[Math.floor(et()*st.length)],oe,Re,Oe,(Tt?.016:.01)*nt*Rt,Tt?.42*Oe:.011*nt*Rt,12+(Lt&1),et(),!1,["D"],()=>({joint:null,own:D,flex:en}))}}let ht=Math.abs(Math.sin(P*71.3+L*157.9)*24634.6345%1);if(m!==Vi&&!m.clump&&(x===At&&ht>.34&&ht<.6||x===xt&&ht>.74)){let et=ht*91,nt=new B(P+.06*pe(et),b+(x===At?.86:.78)*(M-b),L+.06*Ee(et)),Tt=new B(se(u,nt.x,.4),b+.5*(M-b),se(g,nt.z,.4));E.stalk([0,.25,.5,.75,1].map(Lt=>{let Rt=1-Lt;return new B(u,b-.02,g).multiplyScalar(Rt*Rt).addScaledVector(Tt,2*Rt*Lt).addScaledVector(nt,Lt*Lt)}),Lt=>G*Vt(1,me(0,(Lt.y-b)/Q))**1.35,Lt=>ft*(x===At?1.2:.9)*se(.8,.5,Lt),x===At?3:0,!1),Qa(E,nt,new B(.2*pe(et),1,.2*Ee(et)).normalize(),C*(x===xt?.9:1),{kind:x,joint:nt.clone(),flex:G*.9,own:D,light:t,beside:!0})}if(x===At&&ht<.34&&!m.clump){let et=ht*57,nt=new B(P+.055*pe(et),b+.62*(M-b),L+.055*Ee(et)),Tt=new B(se(u,nt.x,.4),b+.45*(M-b),se(g,nt.z,.4)),Lt=nt.clone().add(new B(0,.03,0)).addScaledVector(new B(pe(et),0,Ee(et)),.006);E.stalk([0,.25,.5,.75,1].map(Rt=>{let oe=1-Rt;return new B(u,b-.02,g).multiplyScalar(oe*oe).addScaledVector(Tt,2*oe*Rt).addScaledVector(Lt,Rt*Rt)}),Rt=>G*Vt(1,me(0,(Rt.y-b)/Q))**1.35,Rt=>ft*se(.8,.5,Rt),3,!1),Za(E,Lt,new B(pe(et),.2,Ee(et)).normalize(),C,{joint:Lt,flex:G*.9,own:D,light:t,crack:ht<.1,beside:!0})}if(x===At&&ht>.8&&m===Vi&&o){let et=P,nt=L;for(let Tt=0;Tt<12&&o.edge(et,nt)<.04;Tt++){let Rt=o.edge(et+.02,nt)-o.edge(et-.02,nt),oe=o.edge(et,nt+.02)-o.edge(et,nt-.02),Re=Ut(Rt,oe)||1;et+=.04*Rt/Re,nt+=.04*oe/Re}o.edge(et,nt)>=.04&&Ut(et-P,nt-L)<.45&&tc(E,et,i(et,nt)+.004,nt,C,ht*40,{own:D,light:t})}let vt={[Oi]:Ka,[zn]:Ja,[At]:to,[ci]:ec,[tn]:cs,[kn]:cs}[x];if(vt){E.noteHead(K,j,C,x,Z),vt(I,K,j,C,{...Z,kind:x,rand:y,light:t});return}let mt=Np(y(),C/us[x]),dt=C*(Ap[x]??1)*(x===xt&&mt<.3?.62:1);E.noteHead(K,j,dt,x,Z),Qs(I,K,j,dt,{kind:x,open:mt,...Z,rand:y,light:t})}),!m.clump&&(m!==Vi?li(E,u,b,g,A,x,T.length<2?2:T.length>4?5:4,y):x===At?li(E,u,b,g,lo(o,u,g,A)*1.3,x,4+(Math.abs(Math.sin(u*19.3+g*41.9)*3719.3%1)<.5?1:0),Ot(Math.round(u*6151+g*3067)&2147483647)):x===Bt?li(E,u,b,g,lo(o,u,g,A)*1.3,x,1+(y()<.5?1:0),y):x===xt&&Math.abs(Math.sin(u*33.1+g*71.7)*9631.7%1)<.7&&li(E,u,b,g,lo(o,u,g,A)*1.2,x,2+(Math.abs(Math.sin(u*13.7+g*29.3)*5413.1%1)<.5?1:0),Ot(Math.round(u*4099+g*8297)&2147483647)))}}},d=(m,v)=>{let u=[],g=v.map(f(m,u));return Fp(u),g},h=a?Dp(i,l,r,e,n):{drifts:[],stray:[]};return[...s.flatMap(m=>d(m,Sc(m,l))),...h.drifts.flatMap(m=>d(m,Sc(m,l))),...d(Ip,h.stray),...o?d(Vi,Up(o,Cc(i,e,n),t)):[],...c?_c(i,r,c,(m,v,u)=>bn(m,v,e,n)<u,t):[]]}Ct();Ct();var ho="0,1,2,1,3,2,2,3,4,3,5,4,4,5,6,5,7,6",Lc=[0,1,2,1,3,2,2,3,6],Dc=[2,3,6];var sx=new Float64Array(24);Ct();function Ic(i,t,e,n,s,o){let c=i.position,r=i._root3q,a=n.elements,l=c.array,f=r.array;if(!(l instanceof Int16Array&&c.normalized&&f instanceof Int16Array))return()=>null;let d=c.isInterleavedBufferAttribute?c.data.stride:c.itemSize,h=c.offset||0,p=e.x/32767,m=e.y/32767,v=e.z/32767,u=a[0]/32767,g=a[5]/32767,x=a[10]/32767,T=s<=2.04?[2.04]:[1,4,8];function w(S,b,y,_,A,R,D){for(let E=S;E<b;E++){let I=t[E],P=t[E+1];if(I===P)continue;let M=f[I*4+3]*(8/32767);if(!M)continue;let L=a[12]+f[I*4]*u,C=a[13]+f[I*4+1]*g,N=a[14]+f[I*4+2]*x,F=(f[4*I]+32768>>11)*32+(f[4*I+2]+32768>>11),k=y[F];if(!k){k=new Float64Array(2+T.length*4);for(let j=0;j<k.length;j+=2)k[j]=1/0,k[j+1]=-1/0;y[F]=k,k.number=_.push(k)-1}D[E-S]=k.number,A[0]=Math.min(A[0],L),A[2]=Math.min(A[2],N),R[0]=Math.max(R[0],L),R[2]=Math.max(R[2],N);let z=0,V=0,H=0,q=0,O=0,U=0;for(let j=I*d+h,K=P*d+h;j<K;j+=d){let $=l[j],Q=l[j+2];z=Math.min(z,$),V=Math.max(V,$),H=Math.min(H,Q),q=Math.max(q,Q);let G=l[j+1];O=Math.min(O,G),U=Math.max(U,G)}let W=m*Math.min(1,M);k[0]=Math.min(k[0],C+O*W),k[1]=Math.max(k[1],C+U*W);for(let j=0;j<T.length;j++){let K=Math.min(M,T[j]),$=2+j*4;k[$]=Math.min(k[$],L+z*p*K),k[$+1]=Math.max(k[$+1],L+V*p*K),k[$+2]=Math.min(k[$+2],N+H*v*K),k[$+3]=Math.max(k[$+3],N+q*v*K)}}}return(S,b)=>{let y=[],_=T.map(()=>[]),A=[1/0,0,1/0],R=[-1/0,0,-1/0],D=new Uint16Array(b-S);w(S,b,[],y,A,R,D);for(let E of y)for(let I=0;I<T.length;I++){let P=new $e,M=2+I*4;P.min.set(E[M]-.39,E[0]-.19,E[M+2]-.39),P.max.set(E[M+1]+.39,E[1]+.02,E[M+3]+.39),_[I].push(P)}return{min:A,max:R,groups:_,knobs:o,tileOf:D}}}var xx=new Qn;var zp=i=>i!==0&&(i&1)===0,Nc=(i,t)=>i?t?Math.max(2,i&-2):i|1:0,Fc=(i,t,e)=>(i===4||i===6)&&t.length===(i-2)*3&&e.startsWith(t.join()+",");function kc(i,t,e,n,s,o){if(i.getY(t+e-1)===i.getY(t)&&i.getX(t+e-1)===i.getX(t))return 0;let c=n+Math.min(i.getY(t),i.getY(t+1))*o.y-s;if(!(c>.05&&c<.8))return 0;for(let r=t;r<t+2;r++)i.setY(r,i.getY(r)-(c+.02)/o.y);return c}function Uc(i,t,e,n,s){let o=1/0,c=-1/0;for(let a=t;a<t+e;a++){let l=i.getY(a);l<o&&(o=l),l>c&&(c=l)}let r=n+o*s;return r>.03&&r<1&&(c-o)*s>.02?r+.02:0}function zc(i,t,e,n,s){if(!(n>.05&&n<1))return 0;let o=1/0,c=-1/0;for(let r=t;r<t+e;r++){let a=i.getY(r);a<o&&(o=a),a>c&&(c=a)}if(n+o*s>.06||(c-o)*s<.02)return 0;for(let r=t;r<t+e;r++)i.setY(r,i.getY(r)+n/s);return n}function Oc(i,t,e){let n=s=>Math.max(-32767,Math.min(32767,Math.round(s)));for(let s=0;s<t.length;s++){let o=3*(t[s]+e[s]-2),c=o+3,r=o-6,a=o-3,l=0,f=0;for(let h=0;h<3;h++){let p=i[o+h]+i[c+h]-i[r+h]-i[a+h],m=i[c+h]-i[o+h];l+=p*p/4,f+=m*m}let d=Math.min(.8,.9*Math.sqrt(f)/Math.max(1,Math.sqrt(l)));for(let h=0;h<3;h++){let p=(i[o+h]+i[c+h])/2,m=p+d*(p-(i[r+h]+i[a+h])/2),v=.03*(i[c+h]-i[o+h]);i[o+h]=n(m-v),i[c+h]=n(m+v)}}}var Op=.27,Bp=.23,Sr=.22;function Bc(i,t,e,n){let s=0,o=[0,0,0,0];for(let c=e;c<n;){if(!zp(t[c*4+3])){c++;continue}let r=c*3;c+=8;let a=0,l=0,f=!1,d=0,h=0,p=0,m=0,v=0,u=0;for(let S=0;S<4;S++){let b=r+S*6,y=i[b+3]-i[b],_=i[b+4]-i[b+1],A=i[b+5]-i[b+2],R=(i[b]+i[b+3])/2,D=(i[b+1]+i[b+4])/2,E=(i[b+2]+i[b+5])/2;o[S]=Math.sqrt(y*y+_*_+A*A),o[S]>l&&(l=o[S]),S&&(a+=Math.sqrt((R-m)**2+(D-v)**2+(E-u)**2),y*d+_*h+A*p<0&&(f=!0)),d=y,h=_,p=A,m=R,v=D,u=E}if(!a||!f&&l<=Op*a&&o[3]<=Sr*1.6*l)continue;s++;let g=Math.min(1,Bp*a/l),x=0,T=0,w=0;for(let S=0;S<4;S++){let b=r+S*6,y=(i[b+3]-i[b])*x+(i[b+4]-i[b+1])*T+(i[b+5]-i[b+2])*w<0?-1:1,_=y*.5*g*(S===3&&o[3]>Sr*l?Sr*l/o[3]:1);for(let A=0;A<3;A++){let R=(i[b+A]+i[b+A+3])/2,D=_*(i[b+A+3]-i[b+A]);i[b+A]=Math.round(R-D),i[b+A+3]=Math.round(R+D)}x=i[b+3]-i[b],T=i[b+4]-i[b+1],w=i[b+5]-i[b+2]}}return s}Ct();async function Vc(i,t,e,n){let s=new Uint32Array(i.count+1),o=new Uint16Array(i.count),c=0;for(let r=0;r<i.count;r++){r&&!(r&16383)&&await n();let a=i.getX(r);s[r+1]=s[r]+a,o[r]=Math.round(t.getX(r)*65535),(!e||o[r]<32768||o[r]===65535)&&(c+=a)}return{fileStart:s,bph:o,capacity:c}}function Hc(i){let t=i.position,e=i.color,n=i._height4;return!(Object.keys(i).length!==3||!t?.normalized||!e?.normalized||!n?.normalized||t.itemSize!==3||e.itemSize!==3||n.itemSize!==4||t.data?.stride!==4||e.data?.stride!==4||t.offset||e.offset||n.isInterleavedBufferAttribute||t.count!==e.count||t.count!==n.count||!(t.array instanceof Int16Array&&e.array instanceof Uint8Array&&n.array instanceof Uint8Array))}async function Gc(i,t,e,n,s=!1){let o=i.position,c=i.color,r=i._height4;if(!Hc(i))return null;let a=o.array,l=c.array,f=r.array,d=t.length-1,h=t[d],p=s||h===o.count,m=p?a:new Int16Array(3*h),v=p?l:new Uint8Array(4*h);function u(g,x){let T=3*t[g],w=4*t[g];for(let S=g;S<x;S++){let b=4*t[S+1];for(let y=4*e[S];w<b;y+=4)m[T++]=a[y],m[T++]=a[y+1],m[T++]=a[y+2],v[w++]=l[y],v[w++]=l[y+1],v[w++]=l[y+2],v[w++]=f[y]}}for(let g=0;g<d;g+=8192)g&&await n(),u(g,Math.min(g+8192,d));return{position:new we(m.subarray(0,3*h),3,!0),rgb:v.subarray(0,4*h),paint:Wc(v)}}function Wc(i){return(t,e,n)=>{let s=new ti(i.subarray(4*e,4*n),4);t.setAttribute("color",new Rn(s,3,0,!0)),t.setAttribute("_height4",new Rn(s,1,3,!0))}}var wx=typeof window<"u"&&new URLSearchParams(location.search).has("embed")&&window.parent!==window;var Vp=11,Tx=1<<Vp,Rx=1<<23,Hp=64,Cx=Hp+88;var Gp=32,Wp=Gp+128,qp=Wp+64,Xp=qp+48,Px=Xp+8;var Lx=255/720;var qc=32768;async function jp({attrs:i,patterns:t,tex:e,T:n,TM:s,scale:o,homeInverse:c,groundY:r,ground:a,footprint:l,half:f,maxWidth:d,breathe:h}){let p={attributes:i},m=new B,v=!!p.attributes.color,u=n.root.count,g=p.attributes.position.count,x={scale:o},T=Uint16Array.from({length:u},(G,Z)=>n.pat.getX(Z)),w=t.map(G=>G.join()===ho),S=t.map(G=>G.length/3),b=t.map(G=>G.join()===ho?f?Dc:Lc:G),y=bc(p,x.scale,c,a,l),_=f,{fileStart:A,bph:R,capacity:D}=await Vc(n.cnt,n.ph,_,h),E=new Int16Array(D*4),I=v?null:new Uint8Array(D*3),P=new Uint16Array(D),M=0,L=t.map(G=>Fc(Math.max(...G)+1,G,ho)),C=[],N=[],F=new Uint32Array(u+1),k=new Float32Array(u*3);for(let G=0;G<u;G++){(G&16383)===0&&G&&await h({type:"stage",stage:"expanding",frac:.6*G/u});let Z=Math.round(n.root.getX(G)*32767),rt=Math.round(n.root.getY(G)*32767),lt=Math.round(n.root.getZ(G)*32767);m.set(Z,rt,lt).divideScalar(32767).applyMatrix4(s),k[G*3]=m.x,k[G*3+1]=m.y,k[G*3+2]=m.z;let ft=A[G+1]-A[G],at=R[G];if(F[G]=M,R[G]=at===65535?0:at,_&&R[G]>=qc)continue;let ot=y(m.x,m.y,m.z,A[G],ft,R[G]/65535),tt=ot?ft:_?0:ft&1;if(!tt)continue;let Y=ot?vc(m.x,m.y,m.z,c,r,p.attributes.position,A[G],x.scale):0;ot&&!L[T[G]]&&(Y-=Uc(p.attributes.position,A[G],ft,m.y+Y-r(m.x,m.z),x.scale.y)),ot&&L[T[G]]&&(C.push(M),N.push(ft),kc(p.attributes.position,A[G],ft,m.y,r(m.x,m.z),x.scale)),ot&&(Y-=zc(p.attributes.position,A[G],ft,m.y+Y-r(m.x,m.z),x.scale.y));let J=rt+Math.round(Y*(32767/s.elements[5])),it=Nc(ot,ft===8&&w[T[G]]);for(let st=0;st<tt;st++){let ht=(M+st)*4;E[ht]=Z,E[ht+1]=J,E[ht+2]=lt,E[ht+3]=it,P[M+st]=at}if(I){let st=Math.round(n.col.getX(G)*255),ht=Math.round(n.col.getY(G)*255),vt=Math.round(n.col.getZ(G)*255);for(let mt=0;mt<tt;mt++)I[(M+mt)*3]=st,I[(M+mt)*3+1]=ht,I[(M+mt)*3+2]=vt}M+=tt}F[u]=M,A[u]!==g&&console.warn("meadow repack: vertex count mismatch",A[u],g);let z=G=>F[G+1]>F[G]&&E[F[G]*4+3]!==0,V={};{let G=new B,Z=new Be,rt=new B;s.decompose(G,Z,rt),Math.abs(Z.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),V.c=G.toArray(),V.h=rt.toArray()}p.attributes._height&&!p.attributes._height4&&(p.attributes._height4=p.attributes._height,delete p.attributes._height);let H={},q=G=>{let Z=G.isInterleavedBufferAttribute?G.data.array:G.array,rt=G.itemSize,lt=G.isInterleavedBufferAttribute?G.data.stride:rt,ft=G.isInterleavedBufferAttribute?G.offset:0,at=new Z.constructor(M*rt);for(let ot=0;ot<u;ot++){let tt=F[ot+1]-F[ot];if(!tt)continue;let Y=F[ot]*rt,J=A[ot]*lt+ft;for(let it=0;it<tt;it++,Y+=rt,J+=lt)for(let st=0;st<rt;st++)at[Y+st]=Z[J+st]}return new we(at,rt,G.normalized)},O=await Gc(p.attributes,F,A,h,!_);if(O){H.position=O.position,Oc(O.position.array,C,N);for(let G=0;G<u;G+=32768)Bc(O.position.array,E,F[G],F[Math.min(u,G+32768)]),await h()}else for(let[G,Z]of Object.entries(p.attributes))H[G]=M<g?q(Z):Z;_&&await h(),H._root3q=new we(E.subarray(0,M*4),4,!0),H._phase=new we(P.subarray(0,M),1,!0),I&&(H.color=new we(I.subarray(0,M*3),3,!0));let U=Ic(H,F,x.scale,s,d,null),W=e.bladeChunks&&e.bladeChunks.length?e.bladeChunks:[{bladeStart:0,bladeCount:u}],j=(G,Z)=>m.set(G[Z],G[Z+1],G[Z+2]).divideScalar(32767).applyMatrix4(s).toArray().map(Math.fround),K=(G,Z,rt)=>{if(!G.runs)return $(Z,rt);let lt=Math.ceil(G.bladeCount/4),ft=G.runs.slice(Math.floor((Z-G.bladeStart)/lt),Math.ceil((rt-G.bladeStart)/lt)),at=ft.map(tt=>j(tt,0)),ot=ft.map(tt=>j(tt,3));return{min:[0,1,2].map(tt=>Math.min(...at.map(Y=>Y[tt]))),max:[0,1,2].map(tt=>Math.max(...ot.map(Y=>Y[tt])))}};function $(G,Z){let rt=1/0,lt=1/0,ft=1/0,at=-1/0,ot=-1/0,tt=-1/0;for(let Y=G*3;Y<Z*3;Y+=3){let J=k[Y],it=k[Y+1],st=k[Y+2];rt=Math.min(rt,J),lt=Math.min(lt,it),ft=Math.min(ft,st),at=Math.max(at,J),ot=Math.max(ot,it),tt=Math.max(tt,st)}return{min:[rt,lt,ft],max:[at,ot,tt]}}let Q=[];for(let G=0;G<W.length;G++){let Z=W[G],rt=Z.bladeStart+Z.bladeCount,{min:lt,max:ft}=K(Z,Z.bladeStart,rt),at=Z.max?[0,1,2].map(J=>Math.max(Z.max[J]-ft[J],lt[J]-Z.min[J],0)):[1,1,1],ot=Math.ceil(Z.bladeCount/4),tt=_?F:A,Y=Z.bladeStart;for(;Y<rt;){let J=Y,it=0;for(;J<rt&&J-Y<ot;){let kt=tt[J+1]-tt[J];if(it+kt>65535)break;it+=kt,J++}J===Y&&(J=Y+1);let st=1048576,ht=U(Y,J),{tileOf:vt}=ht,mt=new Float64Array(J-Y),dt=0,et=0,nt=0;for(let kt=Y;kt<J;kt++)z(kt)&&(mt[dt++]=(vt[kt-Y]*65536+R[kt])*st+(kt-Y),et+=S[T[kt]]||0,nt+=b[T[kt]]?.length||0);mt.subarray(0,dt).sort();let Tt=new Uint16Array(et*3+nt),Lt=new Float32Array(dt),Rt=new Uint32Array(dt),oe=new Uint32Array(dt),Re=et*3,en=F[Y],Oe=F[J],cn=0,pi=0,mi=Re;ht.first=new Uint32Array(ht.groups[0].length+1).fill(dt),delete ht.tileOf;for(let kt=0;kt<dt;kt++){let Xi=Y+mt[kt]%st,ul=R[Xi];for(;pi<=vt[Xi-Y];)ht.first[pi++]=kt;let Fr=t[T[Xi]],kr=F[Xi]-en;for(let Xn=0;Xn<Fr.length;Xn++)Tt[cn++]=kr+Fr[Xn];Lt[kt]=Math.fround(ul/65535),Rt[kt]=cn;let Ur=b[T[Xi]];for(let Xn=0;Xn<Ur.length;Xn++)Tt[mi++]=kr+Ur[Xn];oe[kt]=mi}let{min:Ir,max:Nr}=K(Z,Y,J);for(let kt=0;kt<3;kt++)Ir[kt]-=at[kt],Nr[kt]+=at[kt];Q.push({vA:en,vB:Oe,index:Tt,min:Ir,max:Nr,lodR1:Lt,lodEnd:Rt,slimEnd:oe,whole:Re,cells:ht}),Y=J}await h({type:"stage",stage:"expanding",frac:.6+.4*(G+1)/W.length})}return{nb:u,nv:g,v:M,patterns:t.length,streams:H,packed:O,chunks:Q,rq:V}}var $p=i=>[...Object.values(i.attrs),...Object.values(i.T)].filter(Boolean).map(t=>t.array),jc=i=>[...new Set($p(i).map(t=>t.buffer))];var Yp=i=>i&&(i.isInterleavedBufferAttribute?{i:1,array:i.data.array,stride:i.data.stride,itemSize:i.itemSize,offset:i.offset,normalized:i.normalized}:{array:i.array,itemSize:i.itemSize,normalized:i.normalized}),Xc=i=>i&&(i.i?new Rn(new ti(i.array,i.stride),i.itemSize,i.offset,i.normalized):new we(i.array,i.itemSize,i.normalized)),Ar=(i,t)=>Object.fromEntries(Object.entries(i).map(([e,n])=>[e,t(n)]));async function $c(i,t,e){let n=structuredClone(i),s=n.ground&&{tex:{image:n.ground.image},uniforms:{uGroundBox:{value:new Tn(...n.ground.box)}}},o=await jp({attrs:Ar(n.attrs,Xc),patterns:n.patterns,tex:n.tex,T:Ar(n.T,Xc),TM:new re().fromArray(n.TM),scale:new B(...n.scale),homeInverse:n.homeInverse,groundY:n.grid?(f,d)=>t(n.grid,f,d):()=>0,ground:s,footprint:n.footprint,half:n.half,maxWidth:n.maxWidth,breathe:e});if(!o.packed)return null;let c=o.chunks.map(({cells:{groups:f,...d},...h})=>({...h,cells:{...d,groups:f.map(p=>Float64Array.from(p.flatMap(m=>[m.min.x,m.min.y,m.min.z,m.max.x,m.max.y,m.max.z])))}})),r={...o,streams:Ar(o.streams,Yp),packed:{rgb:o.packed.rgb},chunks:c},a=new Set,l=f=>{f?.buffer&&!a.has(f.buffer)&&a.add(f.buffer)};for(let f of Object.values(r.streams))l(f.array);l(r.packed.rgb);for(let f of c)for(let d of[f.index,f.lodR1,f.lodEnd,f.slimEnd,f.cells.first,...f.cells.groups])l(d);return{out:r,transfer:[...a]}}Ct();function Yc(i,t,e,n=320){let s=new Uint16Array(n*n*4),o=Xo.toHalfFloat;for(let c=0,r=0;c<n;c++)for(let a=0;a<n;a++){let l=i.x+(a+.5)/n*i.z,f=i.y+(c+.5)/n*i.w,d=t(l,f);s[r++]=o(d),s[r++]=o(d>-.06?Math.max(-.5,Math.min(1,e(l,f))):-.5),s[r++]=o(Ko(l,f)[0]),s[r++]=o(Jo(l,f))}return s}Ct();Ct();Ct();Kc();Ct();var{cos:Kx,sin:Jx,abs:Zx,PI:Qx}=Math,Jc=-1.921;var t2=new Wt,e2=new Wt;var{sin:fo,cos:Zc,min:Jp,max:Er,round:Qc,PI:Zp}=Math,Qp=i=>Jp(1,Er(0,i)),_n=(i,t,e)=>i+(t-i)*e,on=(i,t,e,n)=>Array.from({length:n+1},(s,o)=>{let c=o/n,r=1-c;return i.clone().multiplyScalar(r*r).addScaledVector(t,2*r*c).addScaledVector(e,c*c)}),yn=1,rn=4;function ps(i,t,e,n,s){let o=(p,m,v)=>new B(e.x+p,m,v).applyMatrix4(t),c=(p,m,v)=>new B(p,m,v).transformDirection(t),r=p=>Qp((p-e.rim)/.36)**1.35,a=p=>r(p.y-t.elements[13]);return{P:o,W:c,up:r,high:a,broad:(p,m,v,u,g,x={})=>i.broad(o(p,m,v),c(fo(u),-Zc(u),(x.out??.3)*(x.back?-1:1)),g,g*(x.wide??.46),{flex:x.flex??r(m),rand:n,own:n(),bend:.22,mixes:x.mixes,face:c(.7*fo(u)+.9*(n()-.5),.5+.55*n(),x.back?-1:1),plain:!!x.plain}),bloom:([p,m,v,u,g,x,T,w,S])=>{let b=c(u,g,x),y=o(p,m,v),_=y.clone().addScaledVector(b,-.26*T),A=o(p*.8,e.soil,.905+.05*n()),R=A.clone().lerp(_,.6).addScaledVector(b,-.03);R.y=Er(R.y,_n(A.y,_.y,.62)),i.stalk(on(A,R,_,s?2:4),a,D=>_n(1.05,.8,D),0),i.bloom(y,b,T,{tint:w,petals:5+Math.floor(n()*2.4),open:S,joint:_,flex:r(m),own:n(),rand:n})},bud:([p,m,v,u])=>{let g=c(p*1.1,.86,.42),x=o(p,m,v),T=o(p*.82,e.soil,.92);i.stalk(on(T,T.clone().lerp(x,.6).addScaledVector(g,.02),x,s?2:3),a,()=>.72,0,!1),i.bud(x,g,.0165,{form:Fn,tint:u,joint:x,flex:r(m),own:n()})},trail:([p,m,v],{long:u=[.092,.034],every:g=20,young:x=.68,old:T=[1,4,1,2]}={})=>{let w=e.deep||0,S=o(p,e.rim+.055,1.045+w),b=o(p+v,m,1.11+w+.1*Er(0,e.rim-.16-m)),y=on(S,o(p+.3*v,e.rim+.006,1.118+w),b,8),_=Qc((e.rim-m)*g)+2;i.stalk(on(o(p*.9,e.soil,.97),o(p,e.rim+.07,1+w),S,2),()=>.04,()=>.8,0,!1),i.stalk(y,()=>.05,A=>_n(.75,.45,A),0,!1);for(let A=0;A<=_;A++){let R=A/_,D=y[Qc(R*8)],E=A%2?1:-1,I=_n(...u,R)*(.82+.36*n()),P=A===_?.1:E*(.7+.45*n());i.broad(D.clone(),c(fo(P),-Zc(P),.22+.12*n()),I,I*.46,{flex:.05+.1*R,rand:n,own:n(),bend:.06,mixes:R>x?[0,3,0]:T,face:c(.4*fo(P),.35,1),plain:R>.34})}}}}var Bn={x:Jc,rim:.611,soil:.563},t0=[[.105,.79,1.09,.25,.85,.45,.066,rn,.85],[.27,.842,1.02,.62,.72,.32,.056,yn,.72],[-.375,.775,1.085,-.3,-.6,.76,.062,yn,.62],[-.215,.86,.98,-.45,.85,.25,.05,rn,.66],[-.08,.725,1.115,-.1,.6,.8,.054,yn,.8],[.42,.735,1.098,.5,.62,.6,.048,rn,.7]];function tl(i,t,e=!1){let n=Ot(4421),{P:s,W:o,high:c,broad:r,bloom:a,bud:l,trail:f}=ps(i,t,Bn,n,e),d=Bn.rim,h=e?8:11;for(let u=0;u<h;u++){let g=_n(-.47,.47,(u+.2+.6*n())/h),x=u%2;r(g,d+(x?.055:.01)+.028*n(),(x?.875:.955)+.03*n(),Zp-g*1.5+(n()-.5)*1.6,.094+.042*n(),{mixes:x?[5,4,5]:[4,5],plain:!0,out:.18,wide:.5})}let p=e?9:13;for(let u=0;u<p;u++){let g=_n(-.48,.48,(u+.15+.7*n())/p),x=u%3;r(g,d+[.105,.062,.024][x]+.03*n(),[.955,1.01,1.05][x]+.02*n(),g*2+(n()<.5?-1:1)*[1.8,1.1,.7][x]*(.5+.7*n()),_n(.04,.09,n()**.8),{mixes:[1,4,1,1,3,4],out:.25+.25*n(),plain:u%5!==0})}for(let[u,g,x,T,w,S]of[[-.18,.695,1.105,-.55,.128,6],[-.06,.665,1.115,.55,.108,1],[.215,.672,1.112,-.15,.116,6],[.405,.715,1.075,1.1,.104,3],[-.455,.69,1.07,-1.15,.094,6]])r(u,g,x,T,w,{mixes:[S],out:.42,plain:!0});let m=e?2:3;for(let u=0;u<m;u++){let g=_n(-.1,.46,(u+n())/m);r(g,d+.1+.09*n(),1+.03*n(),(n()-.5)*4,.04+.024*n(),{mixes:[1,3,1],out:.3,plain:!0})}t0.forEach(a),l([.02,.872,.985,rn]),l([-.3,.82,.99,yn]);let v=e?3:4;for(let u=0;u<v;u++){let g=u/(v-1);i.blade(s(.36+.06*n(),Bn.soil,.9+.06*n()),o(_n(-.1,.42,g),1,.1+.3*n()),.36+.1*n(),.0105+.004*n(),{flex:c(s(0,.86,0)),rand:n,own:n(),over:.55+.35*n(),mixes:[0,1,3]})}for(let u of[[-.445,.33,-.06],[.335,.47,.045],[.452,.322,.07]])f(u)}Ct();var{sin:Vn,cos:di,min:Gn,max:uo,abs:e0,PI:il}=Math,n0=2*il,el=i=>Gn(1,uo(0,i)),Zt=(i,t,e)=>i+(t-i)*e,nl=new B(.84,.242,.485).normalize(),Et=new B(0,1,0),Hn=0,Tr=1,i0=2,s0=3,an=0,St=1,Te=2,o0=3,bt=4,Gi=5,ze=6,r0=7,a0=[i=>2.72*i**.6*(1-i)**.9,i=>2.13*i**.5*(1-i)**.6,i=>1.83*i**.35*(1-i)**.8],Rr=(i,t,e,n)=>Array.from({length:n+1},(s,o)=>{let c=o/n,r=1-c;return i.clone().multiplyScalar(r*r).addScaledVector(t,2*r*c).addScaledVector(e,c*c)}),Cr=new Map;function c0(i,t){let e=i*16+t;if(Cr.has(e))return Cr.get(e);let n=a0[i],s=Array.from({length:t+1},(o,c)=>n(c/t)*1.07+.03);for(let o=0;o<40;o++)for(let c=1;c<60;c++){let r=c/60*t,a=Gn(t-1,Math.floor(r)),l=r-a,f=n(c/60)*1.06+.02-Zt(s[a],s[a+1],l);f>0&&(s[a]=Gn(1.098,s[a]+f*(1-l)),s[a+1]=Gn(1.098,s[a+1]+f*l))}return Cr.set(e,s),s}function ui(i,{out:t,rand:e,light:n=!1}){let s=Et.clone().cross(t).normalize(),o=(y,_=0)=>t.clone().multiplyScalar(di(y)).addScaledVector(s,Vn(y)).setY(_).normalize(),c=y=>y[Math.floor(e()*y.length)],r={y:0},a=y=>.9*el((y.y-r.y)/.5)**1.35;function l(y,_,A,R,D,{over:E=.8,mixes:I=[St],day:P=[.45,1],twist:M=(e()-.5)*.9,rows:L=0,far:C=!1,lie:N=null,flat:F=null,thin:k=!1}={}){let z=L||(n?3:5),V=(F||new B(A.x,0,A.z)).clone();V.lengthSq()<1e-6&&V.copy(t),V.normalize();let H=V.clone().cross(Et).normalize(),q=!k&&y===Hn&&R<.2&&e()<.22?(e()<.5?-1:1)*2.2:0,O=e(),U=c0(y,z),W=ot=>_.clone().addScaledVector(A,R*ot).addScaledVector(V,R*.3*E*ot*ot).addScaledVector(Et,-R*.55*E*ot**2.4),j=c(I),K=a(_);if(N){let ot=W(.6).sub(_).normalize(),tt=N.clone().addScaledVector(ot,-N.dot(ot)).normalize();H.copy(ot.cross(tt)).normalize()}let $=ot=>{let tt=W(Gn(1,ot+.04)).sub(W(uo(0,ot-.04))).normalize();return H.clone().applyAxisAngle(tt,M*(ot-.25)+q*el((ot-.1)*2.5))},Q=$(.5).dot(nl)>0?1:-1,G=(ot,tt,Y)=>i.put(W(tt).addScaledVector($(tt),ot*D).addScaledVector(Et,Y*D),{form:ar,tint:y*8+j,u:Zt(P[0],P[1],tt),t:tt,side:.5+.455*ot*Q,joint:_,flex:K,own:O}),Z=[],rt=[],lt=[];for(let ot=0;ot<=z;ot++){let tt=ot/z;Z.push(G(-U[ot],tt,.1)),rt.push(n||k||ot===0||ot===z?-1:G(0,tt,-.16)),lt.push(G(U[ot],tt,.1))}for(let ot=0;ot<z;ot++){let[tt,Y,J,it]=[Z[ot],lt[ot],Z[ot+1],lt[ot+1]],st=rt[ot],ht=rt[ot+1];n||k?i.face([0],tt,Y,J,J,Y,it):st<0?i.face([0],tt,ht,J,tt,Y,ht,Y,it,ht):ht<0?i.face([0],tt,st,J,st,it,J,st,Y,it):i.face([0],tt,st,J,J,st,ht,st,Y,ht,ht,Y,it)}let ft=z+1>>1,at=y===Hn?1:z>3?2:1;i.face([1],Z[0],lt[0],Z[at],Z[at],lt[0],lt[at]),at!==ft&&i.face([1],Z[at],lt[at],Z[ft],Z[ft],lt[at],lt[ft]),i.face([1],Z[ft],lt[ft],Z[z]),(!k||C)&&i.face([2],Z[at],lt[at],Z[z]),C&&(i.face([2],Z[0],lt[at],Z[at]),i.face([3],Z[at],lt[at],Z[z]))}function f(y,_,A,R,{mixes:D=[Gi,bt],back:E=.15,day:I=[.2,.9],low:P=!1}={}){p(y);let M=o(_),L=Et.clone().cross(M),C=c(D),N=e(),F=L.dot(nl)>0?1:-1,k=(U,W)=>{let j=y.clone().addScaledVector(L,U*A*.5*(1-.12*W*W)).addScaledVector(Et,W*R*(1-.1*U*U)-.04).addScaledVector(M,-E*R*W-.06*A*U*U+.16*A*(1-U*U)+.12*R*Vn(il*W)*(1-.5*U*U));return i.put(j,{form:ar,tint:s0*8+C,u:Zt(I[0],I[1],W),t:W,side:.5+.5*U*F,joint:null,flex:.5*a(j),own:N})},z=[-1,0,1],V=n||P?[0,1]:[0,.55,1],H=z.map(U=>V.map(W=>k(U,W)));for(let U=0;U<z.length-1;U++)for(let W=0;W<V.length-1;W++)i.face([0],H[U][W],H[U+1][W],H[U][W+1],H[U][W+1],H[U+1][W],H[U+1][W+1]);let q=z.length-1,O=V.length-1;i.face([1],H[0][0],H[q][0],H[0][O],H[0][O],H[q][0],H[q][O]),i.face([2,3],H[0][0],H[q][0],H[0][O],H[0][O],H[q][0],H[q][O])}function d(y,_,A,{n:R=n?4:7,mixes:D=[Gi,bt,bt],long:E=.13}={}){p(y);for(let I=0;I<R;I++){let P=((I+.2+.6*e())/R*2-1)*.46,M=P*2.4+(e()-.5)*1.2,L=.35+.8*e(),C=o(M).multiplyScalar(di(L)).addScaledVector(Et,Vn(L)),N=E*(.7+.7*e());l(e()<.5?Tr:Hn,y.clone().addScaledVector(s,P*_).addScaledVector(Et,A*(.62-1.1*P*P)+.05*(e()-.5)).addScaledVector(t,.03),C,N,N*(.24+.14*e()),{over:.5+.8*e(),mixes:D,day:[.3,1],rows:3,far:I%2===0})}}let h=(y,_=1.4,A=!1,R=0)=>i.stalk(y,a,D=>_*Zt(1,.45,D),R,A),p=y=>{r.y=y.y};function m(y,{H:_=.42,a:A=0,lean:R=.12,leaves:D=7,mixes:E=[ze,St,an],low:I=[bt,St],day:P=1}={}){p(y);let M=o(A),L=y.clone().addScaledVector(M,_*R).addScaledVector(Et,_*.86),C=y.clone().addScaledVector(M,-_*.04).addScaledVector(Et,_*.5),N=Rr(y.clone().addScaledVector(Et,-.03),C,L,n?3:5),F=z=>{let V=1-z;return N[0].clone().multiplyScalar(V*V).addScaledVector(C,2*V*z).addScaledVector(L,z*z)},k=e()*n0;h(N,1.9,!0);for(let z=0;z<D;z++){let V=z/(D-1),H=k+z*2.4+(e()-.5)*.5,q=o(H),O=q.dot(t),U=Zt(.55,1.25,V**1.4)+.2*(e()-.5),W=q.multiplyScalar(di(U)).addScaledVector(Et,Vn(U)),j=_*Zt(.62,.4,V)*(.85+.3*e())*(O<-.3?.85:1);l(Hn,F(Zt(.2,.98,V)),W,j,j*Zt(.125,.155,e()),{over:Zt(1.15,.45,V)*(.8+.4*e()),mixes:V<.34?I:E,day:[Zt(.15,.62,V)*P,Zt(.7,1.2,V)*P],twist:(e()-.5)*1.5,far:V>.3&&V<.75})}}function v(y,{H:_=.28,a:A=0,lean:R=.8,pairs:D=3,size:E=.062,mixes:I=[St,Te,bt],day:P=1}={}){p(y);let M=o(A),L=y.clone().addScaledVector(M,_*R).addScaledVector(Et,_*.92),C=y.clone().addScaledVector(M,_*R*.18).addScaledVector(Et,_*.78),N=y.clone().addScaledVector(Et,-.03),F=q=>{let O=1-q;return N.clone().multiplyScalar(O*O).addScaledVector(C,2*O*q).addScaledVector(L,q*q)};h(Rr(N,C,L,n?3:5),1.4);let k=Et.clone().addScaledVector(t,.9).normalize(),z=Et.clone().cross(M).normalize();for(let q=0;q<D;q++){let O=Zt(.38,.88,q/uo(1,D-1)),U=F(O),W=F(Gn(1,O+.05)).sub(F(O-.05)).normalize();for(let j of[-1,1]){let K=W.clone().multiplyScalar(.5).addScaledVector(z,j*(.75+.3*e())).addScaledVector(Et,.1*e()).normalize(),$=E*Zt(1.15,.8,O)*(.8+.4*e());l(Tr,U,K,$,$*.33,{over:.35,mixes:I,day:[.35*P+.25*O,(.6+.7*O)*P],twist:(e()-.5)*.5,rows:3,lie:k})}}let V=F(1).sub(F(.92)).normalize(),H=E*.95;l(Tr,L,V,H,H*.33,{over:.4,mixes:I,day:[.8*P,1.2*P],twist:0,rows:3,lie:k})}function u(y,{long:_=.3,a:A=0,spread:R=1.9,fronds:D=6,mixes:E=[St,bt],day:I=1}={}){p(y);for(let P=0;P<D;P++){let M=(P+.5)/D*2-1,L=A+M*R+.3*(e()-.5),C=1.3-.22*e0(M)+.25*(e()-.5),N=o(L).multiplyScalar(di(C)).addScaledVector(Et,Vn(C)),F=_*(.75+.4*e());l(i0,y.clone().addScaledVector(Et,-.01),N,F,F*.19,{over:.75+.35*e(),mixes:E,day:[.05,1.15*I],twist:(e()-.5)*.6,rows:n?3:4,far:P%2===0})}}function g(y,{size:_=1,a:A=0,leaves:R=7,large:D=0,dim:E=1,dark:I=[bt,St],front:P=[ze,St,St],round:M=!1}={}){p(y);let L={[an]:0,[St]:1,[Te]:2,[o0]:3,[bt]:4,[Gi]:5,[ze]:6,[r0]:2};for(let C=0;C<R;C++){let N=C/(R-1),F=A+(C%2?1:-1)*(.25+1.5*e())*Zt(1.1,.8,N),k=o(F),z=_*Zt(.29,.195,N)*(.85+.35*e())*(M?.9:1),V=_*Zt(.05,.19,N),H=y.clone().addScaledVector(k,V).addScaledVector(Et,z),q=C>=R-D,O=Gn(_*(q?.132:Zt(.085,.105,N))*(.75+.5*e()),(z-.03)/.72),U=y.clone().addScaledVector(k,V*.3).addScaledVector(s,.05*_*(e()-.5)).addScaledVector(Et,-.03);h(Rr(U,U.clone().lerp(H,.25).addScaledVector(Et,z*.5),H,n?2:4),1.05,!1,M?0:2),i.broad(H,k.clone().multiplyScalar(.75).addScaledVector(Et,M?Zt(-.16,-.02,N):Zt(-.45,-.3,N)).normalize(),M?O*.92:O,M?O*.69:O*.47,{flex:a(H),rand:e,own:e(),bend:M?.08:.24,cup:M?.4:.24,kin:M?1:0,mixes:(M?N<.45?[St,Te]:[Te,ze,St]:N<.45?I:P).map(W=>L[W]),face:(C%6===4&&!M?Et.clone().multiplyScalar(-.5):Et.clone()).addScaledVector(t,M?.3:C%6===4?-.8:q?.9:.5).addScaledVector(s,C%3===1?F>A?1.7:-1.7:.5*(e()-.5)),plain:N<.45,day:N<.3?.35:q?E:1})}}function x(y,{H:_=.3,a:A=0,n:R=4,mixes:D=[St,an,bt],day:E=1}={}){p(y);for(let I=0;I<R;I++){let P=A+(I/uo(1,R-1)*2-1)*1.7+.5*(e()-.5),M=1.32-.3*e(),L=o(P).multiplyScalar(di(M)).addScaledVector(Et,Vn(M)),C=_*(.8+.45*e());l(Hn,y.clone().addScaledVector(o(P),.015).addScaledVector(Et,-.02),L,C,.0105+.005*e(),{over:.35+.6*e(),mixes:D,day:[0,1.2*E],twist:(e()-.5)*1.6,thin:!0})}}function T(y,{H:_=.5,a:A=1.2,mixes:R=[bt],day:D=1,wide:E=.0085}={}){p(y);let I=o(A).multiplyScalar(.42).addScaledVector(Et,.9).normalize();l(Hn,y.clone().addScaledVector(Et,-.02),I,_,E,{over:1.25+.4*e(),mixes:R,day:[.1,1.2*D],twist:(e()-.5)*1.2,thin:!0,rows:n?5:8,far:!0})}function w(y,{w:_=.5,H:A=.4,n:R=8,deep:D=.3,mixes:E=[[Gi,bt],[St,Te,bt],[ze,an,St]]}={}){p(y);let I=n?Math.ceil(R*.6):R;for(let P=0;P<I;P++){let M=P/(I-1),L=Gn(2,Math.floor(M*3)),C=P%2?1:-1,N=C*_*(.1+.34*e()),F=-C*(.22+.5*e()),k=A*Zt(1.12,.66,M)*(.85+.3*e()),z=s.clone().multiplyScalar(Vn(F)).addScaledVector(t,.1+.22*M).addScaledVector(Et,di(F)).normalize();l(Hn,y.clone().addScaledVector(s,N).addScaledVector(t,D*(M-.5)).addScaledVector(Et,-.02),z,k,k*Zt(.052,.078,e()),{over:.28+.42*e(),mixes:E[L],day:[[.05,.45],[.05,.85],[.15,1.2]][L],twist:(e()-.5)*1.2,rows:n?3:5})}}let S=(y,_,A=.17)=>{f(y,0,_,A,{mixes:[bt],back:.1,day:[.1,1.1],low:!0}),d(y,_*.9,A*.8,{n:3,mixes:[bt,St],long:.1})};function b(y,_,{n:A=14,H:R=.21,mixes:D=[ze,an,St,ze]}={}){p(y);for(let E=0;E<A;E++){let I=((E+e())/A-.5)*_,P=(e()-.5)*3.4,M=1+.45*e(),L=o(P).multiplyScalar(di(M)).addScaledVector(Et,Vn(M));l(Hn,y.clone().addScaledVector(s,I).addScaledVector(t,(e()-.5)*.16).addScaledVector(Et,-.02),L,R*(.65+.8*e()),.006+.004*e(),{over:.4+.7*e(),mixes:D,day:[.1,1],thin:!0,rows:3})}}return{leaf:l,mass:f,rough:d,stem:h,lily:m,sprig:v,fern:u,hearts:g,blades:x,arc:T,cross:w,turf:b,foot:S,way:o,along:s}}var Pr=new B(0,1,0);var l0=[{x:3.34,z:1.08,draw(i,t){i.mass(t(.06,-.18),0,.52,.19),i.hearts(t(.14,.05),{size:.8,a:.1,leaves:6,round:!0}),i.hearts(t(-.19,.36),{size:.66,a:-.5,leaves:5,front:[St,Te],round:!0}),i.foot(t(-.12,.35),.24)}},{x:3.87,z:1.1,draw(i,t,e){i.mass(t(-.06,-.21),0,.6,.21,{mixes:[bt,St]}),i.mass(t(.2,-.09),.1,.52,.2,{mixes:[bt]}),i.lily(t(-.12,-.02),{H:.33,a:-.2,mixes:[St,ze]}),e(xt,-.04,.04,.27,.036),i.hearts(t(-.06,.11),{size:.96,a:-.1,leaves:9,large:1}),i.foot(t(0,.15),.56)}},{x:4.38,z:1.1,draw(i,t,e){i.mass(t(-.08,-.2),0,.62,.25,{mixes:[bt,St]}),i.mass(t(.06,0),0,.6,.21,{mixes:[bt,St]}),e(xt,.02,.05,.3,.04),i.hearts(t(-.22,.17),{size:.86,a:-.3,leaves:7}),i.hearts(t(.08,.19),{size:.78,a:.1,leaves:7,front:[St,ze]}),i.foot(t(0,.18),.6)}},{x:4.9,z:1.08,draw(i,t,e){i.mass(t(-.04,-.18),0,.64,.28,{mixes:[bt,St]}),i.mass(t(.14,-.02),.1,.58,.19,{mixes:[bt,St]}),i.lily(t(.15,.04),{H:.53,a:.2,leaves:8,mixes:[ze,an,St]}),e(Se,-.08,.02,.42,.044),e(Se,.04,.06,.34,.037),i.hearts(t(.1,.15),{size:1,a:.25,leaves:9,large:1,dim:.55}),i.hearts(t(-.17,.16),{size:.84,a:-.3,leaves:7}),i.foot(t(0,.18),.6)}},{x:5.66,z:1.03,draw(i,t){i.mass(t(-.24,-.1),0,.6,.22),i.mass(t(.24,-.1),.1,.56,.15,{mixes:[bt]}),i.hearts(t(.14,.04),{size:.7,a:.3,leaves:6,front:[St,Te],round:!0}),i.foot(t(0,.09),.9)}}],h0=[{x:.88,z:1.04,draw(i,t,e){i.mass(t(.06,-.18),0,.6,.2,{mixes:[bt,St]}),e(xt,-.12,.02,.25,.038),e(xt,.02,.06,.2,.033),i.foot(t(.04,-.02),.46)}}],f0=[{x:8.22,z:-3.05,turn:1,draw(i,t){i.mass(t(-.04,-.16),0,.72,.38),i.mass(t(.3,-.1),.1,.52,.23,{mixes:[bt]}),i.rough(t(0,-.12),.8,.4),i.lily(t(-.16,.02),{H:.36,a:-.3,leaves:6,mixes:[St,bt]}),i.cross(t(.04,.02),{w:.74,H:.46,n:7}),i.fern(t(.3,.14),{long:.36,a:.4}),i.hearts(t(-.02,.18),{size:.98,a:.1,leaves:8,large:1}),i.foot(t(0,.21),.8),i.turf(t(0,.34),.8,{H:.16})}},{x:8.18,z:-4.35,turn:1,draw(i,t){i.mass(t(0,-.12),0,.44,.2,{mixes:[bt]}),i.rough(t(0,-.1),.46,.22,{long:.11}),i.fern(t(.02,.06),{long:.36,a:.1}),i.foot(t(0,.09),.5),i.turf(t(0,.22),.5,{H:.15})}}],d0=[{x:.2,z:-8.44,turn:2,draw(i,t){i.mass(t(.04,-.08),0,.4,.2,{mixes:[bt]}),i.rough(t(.02,-.06),.42,.22,{long:.11}),i.fern(t(-.06,.06),{long:.3,a:-.3,fronds:5,mixes:[St,bt]}),i.hearts(t(.1,.06),{size:.62,a:.3,leaves:5,front:[St,Te]}),i.foot(t(0,-.02),.4),i.turf(t(0,.14),.44,{H:.15})}}];function sl(i,t,e){let n=(r,a)=>new B(r,0,a).transformDirection(i),s=n(0,1),o=n(1,0),c=new B;return[...l0,...h0,...f0,...d0].map(({x:r,z:a,turn:l,draw:f},d)=>{let[h,p]=l===2?[n(0,-1),n(-1,0)]:l?[n(1,0),n(0,-1)]:[s,o],m=(u,g)=>(c.set(...l===2?[r-u,0,a-g]:l?[r+g,0,a-u]:[r+u,0,a+g]).applyMatrix4(i),new B(c.x,t(c.x,c.z),c.z)),v=m(0,0);return{x:v.x,y:v.y,z:v.z,sway:.7,shade:2,where:"bank",draw(u){let g=4021+d*613,x=ui(u,{out:h,rand:Ot(g),light:e});f(x,m,(T,w,S,b,y)=>{let _=Ot(g*7+Math.round(w*1e3)),A=m(w*.7,S-.06),R=new B().copy(h).addScaledVector(Pr,.75+.3*_()).addScaledVector(p,1.6*w+.5*(_()-.5)).normalize(),D=m(w,S+.05);D.y+=b;let E=D.clone().addScaledVector(R,-.26*y),I=.5,P=_(),M={joint:E,flex:I,own:P},L=on(A.clone().addScaledVector(Pr,-.03),A.clone().lerp(E,.3).addScaledVector(Pr,.34*b).addScaledVector(p,.05*b*(_()-.5)),E,5);u.stalk(L,N=>I*Math.min(1,Math.max(0,(N.y-A.y)/b))**1.35,()=>.95,0,!1);let C=T===xt&&Je.value?.oxstem;if(C){let N=C[Math.floor(_()*C.length)],F=L[2].clone(),k=p.clone().multiplyScalar(_()<.5?-1:1).addScaledVector(h,.6).normalize();Ui(u,N,F,k,.05,.016,.012,12,_(),!1)}u.noteHead?.(D,R,y,T,M),Qs(u,D,R,y,{kind:T,open:1,...M,rand:_})})}}})}Ct();var Wi=new B(-.92,0,-.4).normalize(),ol=new B(0,1,0).cross(Wi),u0=[{x:28.66,z:-3.5,draw(i,t,e){i.mass(t(-.06,-.12),0,.46,.2),i.mass(t(.14,-.05),.2,.36,.13,{mixes:[bt]}),i.rough(t(0,-.1),.46,.23,{long:.11}),i.fern(t(-.17,0),{long:.33,a:-.5}),i.lily(t(.05,-.02),{H:.31,a:.2,leaves:6,mixes:[St,Te]}),e(-.02,.03,.33,5),i.hearts(t(.1,.12),{size:.66,a:.3,leaves:6,front:[St,Te]}),i.fern(t(-.02,.24),{long:.22,a:-.1,fronds:5,mixes:[St,bt]}),i.blades(t(.24,.2),{H:.2,n:4})}},{x:29.21,z:-4.1,draw(i,t){i.mass(t(0,-.05),-.5,.26,.12,{mixes:[bt]}),i.fern(t(.02,.02),{long:.26,a:-.8,fronds:5})}},{x:28.72,z:-2.78,draw(i,t){i.mass(t(0,-.04),.3,.24,.11,{mixes:[bt]}),i.hearts(t(0,.05),{size:.52,a:.2,leaves:5,front:[St,Te]}),i.blades(t(-.04,.16),{H:.17,n:3})}}],rl=(i,t)=>u0.map(({x:e,z:n,draw:s},o)=>{let c=(a,l)=>{let f=e+ol.x*a+Wi.x*l,d=n+ol.z*a+Wi.z*l;return new B(f,i(f,d),d)},r=c(0,0);return{x:r.x,y:r.y,z:r.z,sway:.45,shade:3,where:"tree",draw(a){let l=6151+o*409;s(ui(a,{out:Wi,rand:Ot(l),light:t}),c,(f,d,h,p)=>qa(a,{root:c(f,d),kind:ke,H:h,seed:l+7,heads:p,lean:[.07*Wi.x,.07*Wi.z],light:t,leaves:2}))}}});Ct();Ct();var{sin:Lr,cos:al,PI:qi}=Math,Wn=(i,t,e)=>i+(t-i)*e,ms={x:0,rim:1.111,soil:1.09,deep:.135},cl=[4.666,-7.025],Dr=i=>i.clone().multiply(new re().makeRotationY(qi).setPosition(cl[0],0,cl[1])),p0=[[-.43,1.405,.99,.06],[-.345,1.352,1.04,.05],[-.5,1.35,1.01,.046],[-.56,1.29,1.075,.034],[-.405,1.312,1.1,.042],[.43,1.372,.995,.057],[.51,1.322,1.045,.047],[.362,1.312,1.03,.038],[.3,1.262,1.085,.03]];function ll(i,t,e=!1){let n=Dr(t),s=Ot(2207),o=ms,{P:c,W:r,up:a,high:l,broad:f,trail:d}=ps(i,n,o,s,e),h=o.rim,p=ui(i,{out:r(0,0,1),rand:Ot(3119),light:e}),m=ui(i,{out:r(0,0,-1),rand:Ot(5227),light:e});for(let[w,S,b]of[[-.68,.46,.135],[-.36,.42,.15],[-.06,.36,.085],[.24,.38,.1],[.5,.38,.145],[.76,.3,.09]])p.mass(c(w,o.soil,.985),0,S,b,{mixes:w*w>.3?[bt]:[Gi,bt],day:[.2,1]});let v=(w,S,b,y,_,A,R=1)=>{let D=(s()-.5)*2.2,E=c(w,S,b),I=c(Wn(w,w<0?-.43:.43,.5),o.soil,.98);i.stalk(on(I,I.clone().lerp(E,.45).add(new B(0,.03,0)),E,e?2:3),l,()=>.85,2,!1),i.broad(E,r(Lr(D),-.3-.35*s(),_*al(D)*.8).normalize(),y,y*.6,{flex:a(S),rand:s,own:s(),bend:.22,mixes:A,face:r(.35*(s()-.5),.8,_*(.45+.55*s())),day:R})};for(let[w,S]of[[-.43,1],[.43,.92]]){let b=e?4:6;for(let _=0;_<b;_++){let A=(_+.5)/b*2-1;v(w+.2*A*S,h+(.15-.075*A*A)*S+.035*s(),.935+.03*s(),Wn(.066,.088,s()),-1,_%3===1?[4]:[7])}let y=e?5:8;for(let _=0;_<y;_++){let A=(_+.5)/y*2-1,R=_%2;v(w+.23*A*S,h+(R?.05:.125-.05*A*A)*S+.02*s(),R?1.15:1.065,Wn(.07,.1,s()),1,R?[6,1,2]:[1,4,6])}}for(let[w,S,b,y]of p0){let _=w<0?-.43:.43,A=c(w,S,b),R=c(Wn(w,_,.75),o.soil,.985),D=r((w-_)*2,1,.25).normalize(),E=A.clone().addScaledVector(D,-.5*y);i.stalk(on(R,R.clone().lerp(E,.6).addScaledVector(D,-.02),E,e?3:5),l,I=>Wn(1.15,.75,I),0),i.ball(A,r((w-_)*3+.3*(s()-.5),.85,b<1.02?-.55:.75).normalize(),y,{joint:E,flex:a(S),own:s(),rand:s})}for(let[w,S,b,y]of[[-.7,.5,.09,2],[-.5,-.4,.084,7],[-.27,-.6,.078,7],[-.18,.2,.066,6],[.17,.5,.082,7],[.25,-.3,.07,1],[.56,.5,.086,7],[.66,.3,.07,6]])f(w,h+.03,.9,S,b,{mixes:[y],out:.34,back:!0,wide:.5});let u=(w,S,b,y,_,A)=>i.leaf(w,S,b,y,{flex:a(_),rand:s,own:s(),bend:.34,belly:.5,fold:.22,mixes:A}),g=e?4:5;for(let w=0;w<g;w++){let S=Wn(-.86,-.66,w/(g-1))+.02*(s()-.5),b=.945+.09*s(),y=.13+.115*Lr(qi*(w+.5)/g)+.03*s(),_=c(S,o.soil,b),A=c(S+.28*(S+.75)+.02*(s()-.5),h+y,b+.04),R=on(_,_.clone().lerp(A,.5),A,e?2:3),D=s()*qi;i.stalk(R,l,()=>1.05,1,!1);for(let E=0;E<3;E++){let I=[.46,.74,.98][E],P=_.clone().lerp(A,I),M=P.y-n.elements[13];for(let L of[0,qi]){let C=D+E*qi/2+L;u(P,r(al(C),[.35,.7,1.2][E],Lr(C)).normalize(),[.112,.094,.066][E]*(.85+.3*s()),[.027,.0235,.0165][E],M,[2,2,2,4])}}}let x=e?9:12;for(let w=0;w<x;w++){let S=(w+.5)/x*2-1,b=w%3;f(-.06+.165*S,h+[.064,.05,.034][b]+.012*s(),[1.03,1.105,1.185][b],S*1.5+1.5*(s()-.5)+(b?0:qi*.8),Wn(.056,.09,s()),{mixes:[0,6,1,0,6],out:.55,wide:.44})}for(let[w,S,b,y,_]of[[-.28,.95,.4,-1.35,an],[.24,.94,.44,1.25,an],[.33,1,.38,1.35,bt],[-.6,1,.42,1.2,ze],[.62,.95,.4,-1.3,Te],[.2,.97,.34,1.45,bt]])m.arc(c(w,o.soil,S),{H:b,a:y,mixes:[_],wide:.0105});for(let w of[[.655,1.01,-.03],[.73,.9,.02],[.8,.965,.015],[.868,.86,.03]])d(w,{long:[.052,.026],every:52,young:.86,old:[4,1,4,2]});let T=e?6:7;for(let w=0;w<T;w++){let S=Wn(.62,.9,(w+s())/T);f(S,h+.024+.07*s(),1.05+.15*s(),(s()-.5)*3.4,.04+.018*s(),{mixes:[4,1,2],out:.4,plain:!0})}}var{PI:m0}=Math,po=(i,t,e)=>i+(t-i)*e,qn={x:5.838,rim:.568,soil:.52},g0=[[-.3,.77,1.08,-.35,.8,.5,.068,yn,.8],[-.405,.842,.96,-.3,.95,.12,.05,rn,.6],[-.04,.885,.95,.12,-.62,.78,.06,yn,.62],[.235,.775,1.085,.42,.78,.46,.066,rn,.8],[.345,.85,1.01,.58,.8,.2,.054,yn,.7],[-.17,.715,1.118,-.15,.55,.82,.052,rn,.75],[.11,.73,1.115,.2,.6,.78,.056,yn,.85],[.44,.74,1.092,.55,.65,.52,.046,rn,.65]],x0=[[.12,.872,.94,rn]],v0=[[-.43,.312,-.085],[-.3,.455,.03],[.075,.362,-.05],[.36,.33,.055],[.45,.41,.095]];function b0(i,t,e=!1){let n=Ot(8191),{broad:s,bloom:o,bud:c,trail:r}=ps(i,t,qn,n,e),a=e?11:14;for(let d=0;d<a;d++){let h=po(-.47,.47,(d+.2+.6*n())/a),p=d%2;s(h,qn.rim+(p?.06:.012)+.03*n(),(p?.875:.955)+.03*n(),m0-h*1.7+(n()-.5)*1.5,.098+.04*n(),{mixes:p?[5,5,4]:[5,4],plain:!0,out:.18,wide:.5})}let l=e?13:18;for(let d=0;d<l;d++){let h=po(-.48,.48,(d+.15+.7*n())/l),p=d%3;s(h,qn.rim+[.13,.075,.028][p]+.03*n(),[.955,1.01,1.05][p]+.02*n(),h*2.2+(n()<.5?-1:1)*[1.9,1.15,.7][p]*(.5+.7*n()),po(.04,.09,n()**.8),{mixes:[1,4,1,2,4,1],out:.25+.25*n(),plain:d%5!==0})}for(let[d,h,p,m,v,u]of[[-.415,.655,1.075,-1.05,.108,6],[-.225,.64,1.11,.2,.108,6],[-.12,.69,1.085,1.1,.096,2],[.03,.64,1.115,-.35,.106,1],[.215,.625,1.118,.25,.088,2],[.375,.635,1.105,.1,.1,1],[.44,.68,1.06,1.15,.118,6],[-.475,.622,1.045,-1.3,.104,5],[-.49,.64,.955,-1.6,.094,4]])s(d,h,p,m,v,{mixes:[u],out:.42,plain:!0});let f=e?3:4;for(let d=0;d<f;d++){let h=po(-.46,.46,(d+n())/f);s(h,qn.rim+.12+.13*n(),1+.03*n(),(n()-.5)*4,.04+.024*n(),{mixes:[1,3,1],out:.3,plain:!0})}g0.forEach(o),x0.forEach(c),v0.forEach(d=>r(d))}function hl(i,t){let e=new re().fromArray(i).invert(),n=[];{let s=new B(qn.x,qn.rim,.95).applyMatrix4(e);n.push({x:s.x,y:s.y,z:s.z,sway:.34,where:"box",soil:s.y-qn.rim+qn.soil,draw:o=>b0(o,e)})}n.push(...sl(e,t));{let s=new B(Bn.x,Bn.rim,.95).applyMatrix4(e),o=new B(0,ms.rim,.98).applyMatrix4(Dr(e));n.push({x:s.x,y:s.y,z:s.z,sway:.34,where:"left box",soil:s.y-Bn.rim+Bn.soil,draw:c=>tl(c,e)},{x:o.x,y:o.y,z:o.z,sway:.34,shade:3,where:"kitchen box",soil:o.y-ms.rim+ms.soil,draw:c=>ll(c,e)})}return n.push(...rl(t)),n}var fl=!1;var _0=null,dl=()=>_0||=Yo([In,ns,Xs]),mo=["at","root","uv","flex","form","wind","tone","head","turf","index"];self.onmessage=async({data:i})=>{if(i.type==="walk"){dl();return}if(i.type==="turf"){let t=null;try{let{box:[e,n,s,o],grid:c,local:r,camp:a}=i;t=Yc({x:e,y:n,z:s,w:o},c?(l,f)=>Li(c,l,f):()=>0,(l,f)=>bn(l,f,r,a))}catch(e){console.warn("turf map",e)}self.postMessage({turf:t},t?[t.buffer]:[]);return}if(i.type==="shore"){let t=null,e=[];try{let{grid:n,sea:s,local:o,camp:c,light:r,seat:a,rocks:l}=i,f=gc(mc(n?(d,h)=>Li(n,d,h):()=>0,s,(d,h,p)=>bn(d,h,o,c)<p,r,a,l));t={...f.out,sea:s},e=f.transfer}catch(n){console.warn("shore stones",n)}self.postMessage({shore:t},e);return}if(i.type==="corner"){try{let{grid:t,local:e,light:n,heads:s}=i;if(s&&!await Ks(s.base,s.tag))throw new Error("no heads");let o=hl(e,(a,l)=>Li(t,a,l)),c=dr("door_corner",o,n,fl),r={...c};for(let a of mo)r[a]=Float64Array.from(c[a]);self.postMessage({corner:{plants:o.map(({draw:a,...l})=>l),cut:r}},mo.map(a=>r[a].buffer))}catch(t){self.postMessage({corner:null,error:String(t?.message||t)})}return}if(i.type==="hello"){self.postMessage({hello:!0});return}if(i.type==="meadow"){let t=null,e=null;try{t=await $c(i.args,Li,n=>{n&&self.postMessage({progress:n})})}catch(n){e=String(n?.message||n)}t?self.postMessage({meadow:t.out},t.transfer):self.postMessage({meadow:null,error:e,back:i.args},jc(i.args));return}try{let{grid:t,light:e,heads:n,where:{stones:s,...o}}=i;if(n&&!await Ks(n.base,n.tag))throw new Error("no heads");let c=dl();s&&(c.stones=s);let r=Pc((f,d)=>Li(t,f,d),{light:e,...o,walk:c}),a=dr("meadow_drifts",r,e,!0),l={...a};for(let f of mo)l[f]=Float64Array.from(a[f]);self.postMessage({plants:r.map(({draw:f,...d})=>d),cut:l},mo.map(f=>l[f].buffer))}catch(t){self.postMessage({error:String(t?.message||t)})}};
