var el=Object.defineProperty;var Vn=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Tr=(i,t)=>{for(var e in t)el(i,e,{get:t[e],enumerable:!0})};function qn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(le[i&255]+le[i>>8&255]+le[i>>16&255]+le[i>>24&255]+"-"+le[t&255]+le[t>>8&255]+"-"+le[t>>16&15|64]+le[t>>24&255]+"-"+le[e&63|128]+le[e>>8&255]+"-"+le[e>>16&255]+le[e>>24&255]+le[n&255]+le[n>>8&255]+le[n>>16&255]+le[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function Uo(i,t){return(i%t+t)%t}function ol(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function rl(i,t,e){return i!==t?(e-i)/(t-i):0}function Xi(i,t,e){return(1-e)*i+e*t}function al(i,t,e,n){return Xi(i,t,1-Math.exp(-e*n))}function cl(i,t=1){return t-Math.abs(Uo(i,t*2)-t)}function ll(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function hl(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function fl(i,t){return i+Math.floor(Math.random()*(t-i+1))}function dl(i,t){return i+Math.random()*(t-i)}function ul(i){return i*(.5-Math.random())}function pl(i){i!==void 0&&(kr=i);let t=kr+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ml(i){return i*Qr}function gl(i){return i*ta}function xl(i){return(i&i-1)===0&&i!==0}function vl(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function bl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _l(i,t,e,n,s){let o=Math.cos,a=Math.sin,r=o(e/2),c=a(e/2),l=o((t+n)/2),h=a((t+n)/2),d=o((t-n)/2),f=a((t-n)/2),u=o((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(r*h,c*d,c*f,r*l);break;case"YZY":i.set(c*f,r*h,c*d,r*l);break;case"ZXZ":i.set(c*d,c*f,r*h,r*l);break;case"XZX":i.set(r*h,c*m,c*u,r*l);break;case"YXY":i.set(c*u,r*h,c*m,r*l);break;case"ZYZ":i.set(c*m,c*u,r*h,r*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function We(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Et(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ea(i){i in zr||(zr[i]=!0,console.warn(i))}function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function uo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function mo(i,t,e,n,s){for(let o=0,a=i.length-3;o<=a;o+=3){Gn.fromArray(i,o);let r=s.x*Math.abs(Gn.x)+s.y*Math.abs(Gn.y)+s.z*Math.abs(Gn.z),c=t.dot(Gn),l=e.dot(Gn),h=n.dot(Gn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>r)return!1}return!0}function vo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Ll(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let o=new Uint32Array(2048),a=new Uint32Array(64),r=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,o[c]=l|h}for(let c=1024;c<2048;++c)o[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(r[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:o,exponentTable:a,offsetTable:r}}function Dl(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=fe(i,-65504,65504),cn.floatView[0]=i;let t=cn.uint32View[0],e=t>>23&511;return cn.baseTable[e]+((t&8388607)>>cn.shiftTable[e])}function Il(i){let t=i>>10;return cn.uint32View[0]=cn.mantissaTable[cn.offsetTable[t]+(i&1023)]+cn.exponentTable[t],cn.floatView[0]}function Fl(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function we(i){let t={};for(let e=0;e<i.length;e++){let n=Fl(i[e]);for(let s in n)t[s]=n[s]}return t}function xs(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Yr,ji,bi,bo,Xn,Sn,Ss,Fo,Kr,Jr,nl,Mi,co,Rr,vs,bs,lo,Cr,Pr,Lr,No,an,ko,il,Zr,_o,Dr,Ir,Fr,sl,_s,cs,Nr,ys,le,kr,Qr,ta,zo,Me,gt,ho,zr,Or,Br,ls,yl,Ve,fi,yo,wl,ws,Ml,_n,yn,Fe,O,po,Vr,qe,on,He,hs,di,ui,pi,gn,xn,Hn,Gi,fs,ds,Gn,Sl,Wi,go,jn,Kt,mi,Ge,Al,El,vn,us,Te,Hr,Gr,$i,wo,Tl,Wr,gi,rn,ps,qi,Rl,Cl,qr,Xr,jr,$r,Pl,xi,xo,yi,na,bn,ms,zt,he,cn,Oo,Wt,gs,xe,Nl,kl,Ul,zl,Ol,Bl,Vl,Hl,Gl,Wl,ql,Xl,jl,$l,Yl,Kl,Jl,Zl,Ql,th,eh,nh,ih,sh,oh,rh,ah,ch,lh,hh,fh,dh,uh,ph,mh,gh,xh,vh,bh,_h,yh,wh,Mh,Sh,Ah,Eh,Th,Rh,Ch,Ph,Lh,Dh,Ih,Fh,Nh,kh,Uh,zh,Oh,Bh,Vh,Hh,Gh,Wh,qh,Xh,jh,$h,Yh,Kh,Jh,Zh,Qh,tf,ef,nf,sf,of,rf,af,cf,lf,hf,ff,df,uf,pf,mf,gf,xf,vf,bf,_f,yf,wf,Mf,Sf,Af,Ef,Tf,Rf,Cf,Pf,Lf,Df,If,Ff,Nf,kf,Uf,zf,Of,Bf,Vf,Hf,Gf,Wf,qf,Xf,jf,$f,Yf,Kf,Jf,Zf,Qf,td,ed,nd,id,sd,od,rd,ad,cd,ld,hd,fd,dd,ud,pd,bt,rt,Mo,Wn,vi,c0,Ms,md,l0,h0,f0,$n,ge,wn,Mn,wi,So,Ao,Eo,Xe,Yn,To,Ro,Co,Yi,Kn,Po,Lo,xd,Do,Bo,vd,Vo,bd,_d,yd,wd,Md,Sd,Ad,Io,Ft,d0,ia=Vn(()=>{Yr=300,ji=1e3,bi=1001,bo=1002,Xn=1003,Sn=1006,Ss=1008,Fo=1009,Kr=1014,Jr=1015,nl=1020,Mi=1023,co=1026,Rr=1027,vs=2300,bs=2301,lo=2302,Cr=2400,Pr=2401,Lr=2402,No="",an="srgb",ko="srgb-linear",il="display-p3",Zr="display-p3-linear",_o="linear",Dr="srgb",Ir="rec709",Fr="p3",sl=515,_s=35044,cs=2e3,Nr=2001,ys=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}},le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kr=1234567,Qr=Math.PI/180,ta=180/Math.PI;zo={DEG2RAD:Qr,RAD2DEG:ta,generateUUID:qn,clamp:fe,euclideanModulo:Uo,mapLinear:ol,inverseLerp:rl,lerp:Xi,damp:al,pingpong:cl,smoothstep:ll,smootherstep:hl,randInt:fl,randFloat:dl,randFloatSpread:ul,seededRandom:pl,degToRad:ml,radToDeg:gl,isPowerOfTwo:xl,ceilPowerOfTwo:vl,floorPowerOfTwo:bl,setQuaternionFromProperEuler:_l,normalize:Et,denormalize:We},Me=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*s+t.x,this.y=o*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gt=class i{constructor(t,e,n,s,o,a,r,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,c,l)}set(t,e,n,s,o,a,r,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=r,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],m=n[8],x=s[0],p=s[3],g=s[6],_=s[1],R=s[4],b=s[7],y=s[2],w=s[5],M=s[8];return o[0]=a*x+r*_+c*y,o[3]=a*p+r*R+c*w,o[6]=a*g+r*b+c*M,o[1]=l*x+h*_+d*y,o[4]=l*p+h*R+d*w,o[7]=l*g+h*b+d*M,o[2]=f*x+u*_+m*y,o[5]=f*p+u*R+m*w,o[8]=f*g+u*b+m*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*r*l-n*o*h+n*r*c+s*o*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],c=t[6],l=t[7],h=t[8],d=h*a-r*l,f=r*c-h*o,u=l*o-a*c,m=e*d+n*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(r*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*o-r*e)*x,t[6]=u*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*o)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,a,r){let c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*a+l*r)+a+t,-s*l,s*c,-s*(-l*a+c*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(ho.makeScale(t,e)),this}rotate(t){return this.premultiply(ho.makeRotation(-t)),this}translate(t,e){return this.premultiply(ho.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ho=new gt;zr={};Or=new gt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Br=new gt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ls={[ko]:{transfer:_o,primaries:Ir,toReference:i=>i,fromReference:i=>i},[an]:{transfer:Dr,primaries:Ir,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Zr]:{transfer:_o,primaries:Fr,toReference:i=>i.applyMatrix3(Br),fromReference:i=>i.applyMatrix3(Or)},[il]:{transfer:Dr,primaries:Fr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Br),fromReference:i=>i.applyMatrix3(Or).convertLinearToSRGB()}},yl=new Set([ko,Zr]),Ve={enabled:!0,_workingColorSpace:ko,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!yl.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=ls[t].toReference,s=ls[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return ls[i].primaries},getTransfer:function(i){return i===No?_o:ls[i].transfer}};yo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fi===void 0&&(fi=Ur("canvas")),fi.width=t.width,fi.height=t.height;let n=fi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=fi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=_i(o[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wl=0,ws=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wl++}),this.uuid=qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(uo(s[a].image)):o.push(uo(s[a]))}else o=uo(s);n.url=o}return e||(t.images[this.uuid]=n),n}};Ml=0,_n=class i extends ys{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bi,s=bi,o=Sn,a=Ss,r=Mi,c=Fo,l=i.DEFAULT_ANISOTROPY,h=No){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ml++}),this.uuid=qn(),this.name="",this.source=new ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yr)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ji:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ji:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Yr;_n.DEFAULT_ANISOTROPY=1;yn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*o,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],m=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(l+1)/2,b=(u+1)/2,y=(g+1)/2,w=(h+f)/4,M=(d+x)/4,v=(m+p)/4;return R>b&&R>y?R<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(R),s=w/n,o=M/n):b>y?b<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(b),n=w/s,o=v/s):y<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(y),n=M/o,s=v/o),this.set(n,s,o,e),this}let _=Math.sqrt((p-m)*(p-m)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(d-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+u+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,a,r){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=o[a+0],u=o[a+1],m=o[a+2],x=o[a+3];if(r===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(r===1){t[e+0]=f,t[e+1]=u,t[e+2]=m,t[e+3]=x;return}if(d!==x||c!==f||l!==u||h!==m){let p=1-r,g=c*f+l*u+h*m+d*x,_=g>=0?1:-1,R=1-g*g;if(R>Number.EPSILON){let y=Math.sqrt(R),w=Math.atan2(y,g*_);p=Math.sin(p*w)/y,r=Math.sin(r*w)/y}let b=r*_;if(c=c*p+f*b,l=l*p+u*b,h=h*p+m*b,d=d*p+x*b,p===1-r){let y=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=y,l*=y,h*=y,d*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,a){let r=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=o[a],f=o[a+1],u=o[a+2],m=o[a+3];return t[e]=r*m+h*d+c*u-l*f,t[e+1]=c*m+h*f+l*d-r*u,t[e+2]=l*m+h*u+r*f-c*d,t[e+3]=h*m-r*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,o=t._z,a=t._order,r=Math.cos,c=Math.sin,l=r(n/2),h=r(s/2),d=r(o/2),f=c(n/2),u=c(s/2),m=c(o/2);switch(a){case"XYZ":this._x=f*h*d+l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d+f*u*m;break;case"YZX":this._x=f*h*d+l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d-f*u*m;break;case"XZY":this._x=f*h*d-l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d+f*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],o=e[8],a=e[1],r=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+r+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(o-l)*u,this._z=(a-s)*u}else if(n>r&&n>d){let u=2*Math.sqrt(1+n-r-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(o+l)/u}else if(r>d){let u=2*Math.sqrt(1+r-n-d);this._w=(o-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-n-r);this._w=(a-s)/u,this._x=(o+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,o=t._z,a=t._w,r=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*r+s*l-o*c,this._y=s*h+a*c+o*r-n*l,this._z=o*h+a*l+n*c-s*r,this._w=a*h-n*r-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,o=this._z,a=this._w,r=a*t._w+n*t._x+s*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=s,this._z=o,this;let c=1-r*r;if(c<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*o+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,r),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=o*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vr.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,o=t.x,a=t.y,r=t.z,c=t.w,l=2*(a*s-r*n),h=2*(r*e-o*s),d=2*(o*n-a*e);return this.x=e+c*l+a*d-r*h,this.y=n+c*h+r*l-o*d,this.z=s+c*d+o*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,o=t.z,a=e.x,r=e.y,c=e.z;return this.x=s*c-o*r,this.y=o*a-n*c,this.z=n*r-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return po.copy(this).projectOnVector(t),this.sub(po)}reflect(t){return this.sub(po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},po=new O,Vr=new Fe,qe=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(He.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(He.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=He.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,He):He.fromBufferAttribute(o,a),He.applyMatrix4(t.matrixWorld),this.expandByPoint(He);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hs.copy(n.boundingBox)),hs.applyMatrix4(t.matrixWorld),this.union(hs)}let s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,He),He.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gi),fs.subVectors(this.max,Gi),di.subVectors(t.a,Gi),ui.subVectors(t.b,Gi),pi.subVectors(t.c,Gi),gn.subVectors(ui,di),xn.subVectors(pi,ui),Hn.subVectors(di,pi);let e=[0,-gn.z,gn.y,0,-xn.z,xn.y,0,-Hn.z,Hn.y,gn.z,0,-gn.x,xn.z,0,-xn.x,Hn.z,0,-Hn.x,-gn.y,gn.x,0,-xn.y,xn.x,0,-Hn.y,Hn.x,0];return!mo(e,di,ui,pi,fs)||(e=[1,0,0,0,1,0,0,0,1],!mo(e,di,ui,pi,fs))?!1:(ds.crossVectors(gn,xn),e=[ds.x,ds.y,ds.z],mo(e,di,ui,pi,fs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,He).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(He).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(on),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},on=[new O,new O,new O,new O,new O,new O,new O,new O],He=new O,hs=new qe,di=new O,ui=new O,pi=new O,gn=new O,xn=new O,Hn=new O,Gi=new O,fs=new O,ds=new O,Gn=new O;Sl=new qe,Wi=new O,go=new O,jn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sl.setFromPoints(t).getCenter(n);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wi.subVectors(t,this.center);let e=Wi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wi.copy(t.center).add(go)),this.expandByPoint(Wi.copy(t.center).sub(go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kt=class i{constructor(t,e,n,s,o,a,r,c,l,h,d,f,u,m,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,c,l,h,d,f,u,m,x,p)}set(t,e,n,s,o,a,r,c,l,h,d,f,u,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=o,g[5]=a,g[9]=r,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/mi.setFromMatrixColumn(t,0).length(),o=1/mi.setFromMatrixColumn(t,1).length(),a=1/mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,o=t.z,a=Math.cos(n),r=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){let f=a*h,u=a*d,m=r*h,x=r*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+m*l,e[5]=f-x*l,e[9]=-r*c,e[2]=x-f*l,e[6]=m+u*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,u=c*d,m=l*h,x=l*d;e[0]=f+x*r,e[4]=m*r-u,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-r,e[2]=u*r-m,e[6]=x+f*r,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,u=c*d,m=l*h,x=l*d;e[0]=f-x*r,e[4]=-a*d,e[8]=m+u*r,e[1]=u+m*r,e[5]=a*h,e[9]=x-f*r,e[2]=-a*l,e[6]=r,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,u=a*d,m=r*h,x=r*d;e[0]=c*h,e[4]=m*l-u,e[8]=f*l+x,e[1]=c*d,e[5]=x*l+f,e[9]=u*l-m,e[2]=-l,e[6]=r*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,u=a*l,m=r*c,x=r*l;e[0]=c*h,e[4]=x-f*d,e[8]=m*d+u,e[1]=d,e[5]=a*h,e[9]=-r*h,e[2]=-l*h,e[6]=u*d+m,e[10]=f-x*d}else if(t.order==="XZY"){let f=a*c,u=a*l,m=r*c,x=r*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+x,e[5]=a*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=r*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Al,t,El)}lookAt(t,e,n){let s=this.elements;return Te.subVectors(t,e),Te.lengthSq()===0&&(Te.z=1),Te.normalize(),vn.crossVectors(n,Te),vn.lengthSq()===0&&(Math.abs(n.z)===1?Te.x+=1e-4:Te.z+=1e-4,Te.normalize(),vn.crossVectors(n,Te)),vn.normalize(),us.crossVectors(Te,vn),s[0]=vn.x,s[4]=us.x,s[8]=Te.x,s[1]=vn.y,s[5]=us.y,s[9]=Te.y,s[2]=vn.z,s[6]=us.z,s[10]=Te.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],m=n[2],x=n[6],p=n[10],g=n[14],_=n[3],R=n[7],b=n[11],y=n[15],w=s[0],M=s[4],v=s[8],S=s[12],A=s[1],T=s[5],L=s[9],C=s[13],D=s[2],E=s[6],I=s[10],P=s[14],F=s[3],N=s[7],U=s[11],B=s[15];return o[0]=a*w+r*A+c*D+l*F,o[4]=a*M+r*T+c*E+l*N,o[8]=a*v+r*L+c*I+l*U,o[12]=a*S+r*C+c*P+l*B,o[1]=h*w+d*A+f*D+u*F,o[5]=h*M+d*T+f*E+u*N,o[9]=h*v+d*L+f*I+u*U,o[13]=h*S+d*C+f*P+u*B,o[2]=m*w+x*A+p*D+g*F,o[6]=m*M+x*T+p*E+g*N,o[10]=m*v+x*L+p*I+g*U,o[14]=m*S+x*C+p*P+g*B,o[3]=_*w+R*A+b*D+y*F,o[7]=_*M+R*T+b*E+y*N,o[11]=_*v+R*L+b*I+y*U,o[15]=_*S+R*C+b*P+y*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],a=t[1],r=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],m=t[3],x=t[7],p=t[11],g=t[15];return m*(+o*c*d-s*l*d-o*r*f+n*l*f+s*r*u-n*c*u)+x*(+e*c*u-e*l*f+o*a*f-s*a*u+s*l*h-o*c*h)+p*(+e*l*d-e*r*u-o*a*d+n*a*u+o*r*h-n*l*h)+g*(-s*r*h-e*c*d+e*r*f+s*a*d-n*a*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],m=t[12],x=t[13],p=t[14],g=t[15],_=d*p*l-x*f*l+x*c*u-r*p*u-d*c*g+r*f*g,R=m*f*l-h*p*l-m*c*u+a*p*u+h*c*g-a*f*g,b=h*x*l-m*d*l+m*r*u-a*x*u-h*r*g+a*d*g,y=m*d*c-h*x*c-m*r*f+a*x*f+h*r*p-a*d*p,w=e*_+n*R+s*b+o*y;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/w;return t[0]=_*M,t[1]=(x*f*o-d*p*o-x*s*u+n*p*u+d*s*g-n*f*g)*M,t[2]=(r*p*o-x*c*o+x*s*l-n*p*l-r*s*g+n*c*g)*M,t[3]=(d*c*o-r*f*o-d*s*l+n*f*l+r*s*u-n*c*u)*M,t[4]=R*M,t[5]=(h*p*o-m*f*o+m*s*u-e*p*u-h*s*g+e*f*g)*M,t[6]=(m*c*o-a*p*o-m*s*l+e*p*l+a*s*g-e*c*g)*M,t[7]=(a*f*o-h*c*o+h*s*l-e*f*l-a*s*u+e*c*u)*M,t[8]=b*M,t[9]=(m*d*o-h*x*o-m*n*u+e*x*u+h*n*g-e*d*g)*M,t[10]=(a*x*o-m*r*o+m*n*l-e*x*l-a*n*g+e*r*g)*M,t[11]=(h*r*o-a*d*o-h*n*l+e*d*l+a*n*u-e*r*u)*M,t[12]=y*M,t[13]=(h*x*s-m*d*s+m*n*f-e*x*f-h*n*p+e*d*p)*M,t[14]=(m*r*s-a*x*s-m*n*c+e*x*c+a*n*p-e*r*p)*M,t[15]=(a*d*s-h*r*s+h*n*c-e*d*c-a*n*f+e*r*f)*M,this}scale(t){let e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),o=1-n,a=t.x,r=t.y,c=t.z,l=o*a,h=o*r;return this.set(l*a+n,l*r-s*c,l*c+s*r,0,l*r+s*c,h*r+n,h*c-s*a,0,l*c-s*r,h*c+s*a,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,a){return this.set(1,n,o,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,o=e._x,a=e._y,r=e._z,c=e._w,l=o+o,h=a+a,d=r+r,f=o*l,u=o*h,m=o*d,x=a*h,p=a*d,g=r*d,_=c*l,R=c*h,b=c*d,y=n.x,w=n.y,M=n.z;return s[0]=(1-(x+g))*y,s[1]=(u+b)*y,s[2]=(m-R)*y,s[3]=0,s[4]=(u-b)*w,s[5]=(1-(f+g))*w,s[6]=(p+_)*w,s[7]=0,s[8]=(m+R)*M,s[9]=(p-_)*M,s[10]=(1-(f+x))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,o=mi.set(s[0],s[1],s[2]).length(),a=mi.set(s[4],s[5],s[6]).length(),r=mi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Ge.copy(this);let l=1/o,h=1/a,d=1/r;return Ge.elements[0]*=l,Ge.elements[1]*=l,Ge.elements[2]*=l,Ge.elements[4]*=h,Ge.elements[5]*=h,Ge.elements[6]*=h,Ge.elements[8]*=d,Ge.elements[9]*=d,Ge.elements[10]*=d,e.setFromRotationMatrix(Ge),n.x=o,n.y=a,n.z=r,this}makePerspective(t,e,n,s,o,a,r=cs){let c=this.elements,l=2*o/(e-t),h=2*o/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),u,m;if(r===cs)u=-(a+o)/(a-o),m=-2*a*o/(a-o);else if(r===Nr)u=-a/(a-o),m=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,a,r=cs){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(a-o),f=(e+t)*l,u=(n+s)*h,m,x;if(r===cs)m=(a+o)*d,x=-2*d;else if(r===Nr)m=o*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},mi=new O,Ge=new Kt,Al=new O(0,0,0),El=new O(1,1,1),vn=new O,us=new O,Te=new O,Hr=new Kt,Gr=new Fe,$i=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,o=s[0],a=s[4],r=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(r,u));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hr,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gr.setFromEuler(this),this.setFromQuaternion(Gr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";wo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tl=0,Wr=new O,gi=new Fe,rn=new Kt,ps=new O,qi=new O,Rl=new O,Cl=new Fe,qr=new O(1,0,0),Xr=new O(0,1,0),jr=new O(0,0,1),$r={type:"added"},Pl={type:"removed"},xi={type:"childadded",child:null},xo={type:"childremoved",child:null},yi=class i extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tl++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new $i,n=new Fe,s=new O(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new gt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.multiply(gi),this}rotateOnWorldAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.premultiply(gi),this}rotateX(t){return this.rotateOnAxis(qr,t)}rotateY(t){return this.rotateOnAxis(Xr,t)}rotateZ(t){return this.rotateOnAxis(jr,t)}translateOnAxis(t,e){return Wr.copy(t).applyQuaternion(this.quaternion),this.position.add(Wr.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qr,t)}translateY(t){return this.translateOnAxis(Xr,t)}translateZ(t){return this.translateOnAxis(jr,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ps.copy(t):ps.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(qi,ps,this.up):rn.lookAt(ps,qi,this.up),this.quaternion.setFromRotationMatrix(rn),s&&(rn.extractRotation(s.matrixWorld),gi.setFromRotationMatrix(rn),this.quaternion.premultiply(gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($r),xi.child=t,this.dispatchEvent(xi),xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pl),xo.child=t,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($r),xi.child=t,this.dispatchEvent(xi),xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,t,Rl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,Cl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let o=e[n];(o.matrixWorldAutoUpdate===!0||t===!0)&&o.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++){let r=s[o];r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(r,c){return r[c.uuid]===void 0&&(r[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let c=r.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];o(t.shapes,d)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let c=0,l=this.material.length;c<l;c++)r.push(o(t.materials,this.material[c]));s.material=r}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){let c=this.animations[r];s.animations.push(o(t.animations,c))}}if(e){let r=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),m=a(t.nodes);r.length>0&&(n.geometries=r),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(r){let c=[];for(let l in r){let h=r[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};yi.DEFAULT_UP=new O(0,1,0);yi.DEFAULT_MATRIX_AUTO_UPDATE=!0;yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;na={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},ms={h:0,s:0,l:0};zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ve.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ve.workingColorSpace){if(t=Uo(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=vo(a,o,t+1/3),this.g=vo(a,o,t),this.b=vo(a,o,t-1/3)}return Ve.toWorkingColorSpace(this,s),this}setStyle(t,e=an){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=na[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=fo(t.r),this.g=fo(t.g),this.b=fo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return Ve.fromWorkingColorSpace(he.copy(this),t),Math.round(fe(he.r*255,0,255))*65536+Math.round(fe(he.g*255,0,255))*256+Math.round(fe(he.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ve.workingColorSpace){Ve.fromWorkingColorSpace(he.copy(this),e);let n=he.r,s=he.g,o=he.b,a=Math.max(n,s,o),r=Math.min(n,s,o),c,l,h=(r+a)/2;if(r===a)c=0,l=0;else{let d=a-r;switch(l=h<=.5?d/(a+r):d/(2-a-r),a){case n:c=(s-o)/d+(s<o?6:0);break;case s:c=(o-n)/d+2;break;case o:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(he.copy(this),e),t.r=he.r,t.g=he.g,t.b=he.b,t}getStyle(t=an){Ve.fromWorkingColorSpace(he.copy(this),t);let e=he.r,n=he.g,s=he.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bn),this.setHSL(bn.h+t,bn.s+e,bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bn),t.getHSL(ms);let n=Xi(bn.h,ms.h,e),s=Xi(bn.s,ms.s,e),o=Xi(bn.l,ms.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},he=new zt;zt.NAMES=na;cn=Ll();Oo={toHalfFloat:Dl,fromHalfFloat:Il},Wt=new O,gs=new Me,xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_s,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Jr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return ea("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)gs.fromBufferAttribute(this,e),gs.applyMatrix3(t),this.setXY(e,gs.x,gs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Wt.fromBufferAttribute(this,e),Wt.applyMatrix3(t),this.setXYZ(e,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Wt.fromBufferAttribute(this,e),Wt.applyMatrix4(t),this.setXYZ(e,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Wt.fromBufferAttribute(this,e),Wt.applyNormalMatrix(t),this.setXYZ(e,Wt.x,Wt.y,Wt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Wt.fromBufferAttribute(this,e),Wt.transformDirection(t),this.setXYZ(e,Wt.x,Wt.y,Wt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=We(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Et(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=We(e,this.array)),e}setX(t,e){return this.normalized&&(e=Et(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=We(e,this.array)),e}setY(t,e){return this.normalized&&(e=Et(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=We(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Et(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=We(e,this.array)),e}setW(t,e){return this.normalized&&(e=Et(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Et(e,this.array),n=Et(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Et(e,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Et(e,this.array),n=Et(n,this.array),s=Et(s,this.array),o=Et(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_s&&(t.usage=this.usage),t}};Nl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kl=`#ifdef USE_ALPHAHASH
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
#endif`,Ul=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ol=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vl=`#ifdef USE_AOMAP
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
#endif`,Hl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gl=`#ifdef USE_BATCHING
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
#endif`,Wl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,ql=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$l=`#ifdef USE_IRIDESCENCE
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
#endif`,Yl=`#ifdef USE_BUMPMAP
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
#endif`,Kl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ql=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,th=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ih=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,sh=`#define PI 3.141592653589793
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
} // validated`,oh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rh=`vec3 transformedNormal = objectNormal;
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
#endif`,ah=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ch=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fh="gl_FragColor = linearToOutputTexel( gl_FragColor );",dh=`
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
}`,uh=`#ifdef USE_ENVMAP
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
#endif`,ph=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mh=`#ifdef USE_ENVMAP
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
#endif`,gh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xh=`#ifdef USE_ENVMAP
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
#endif`,vh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_h=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wh=`#ifdef USE_GRADIENTMAP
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
}`,Mh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ah=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eh=`uniform bool receiveShadow;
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
#endif`,Th=`#ifdef USE_ENVMAP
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
#endif`,Rh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ch=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ph=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dh=`PhysicalMaterial material;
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
#endif`,Ih=`struct PhysicalMaterial {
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
}`,Fh=`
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
#endif`,Nh=`#if defined( RE_IndirectDiffuse )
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
#endif`,kh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wh=`#if defined( USE_POINTS_UV )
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
#endif`,qh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$h=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yh=`#ifdef USE_MORPHNORMALS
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
#endif`,Kh=`#ifdef USE_MORPHTARGETS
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
#endif`,Jh=`#ifdef USE_MORPHTARGETS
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
#endif`,Zh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sf=`#ifdef USE_NORMALMAP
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
#endif`,of=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,af=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ff=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,df=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_f=`float getShadowMask() {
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
}`,yf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wf=`#ifdef USE_SKINNING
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
#endif`,Mf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sf=`#ifdef USE_SKINNING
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
#endif`,Af=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ef=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cf=`#ifdef USE_TRANSMISSION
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
#endif`,Pf=`#ifdef USE_TRANSMISSION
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
#endif`,Lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,If=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ff=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kf=`uniform sampler2D t2D;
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
}`,Uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vf=`#include <common>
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
}`,Hf=`#if DEPTH_PACKING == 3200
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
}`,Gf=`#define DISTANCE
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
}`,Wf=`#define DISTANCE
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
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jf=`uniform float scale;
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
}`,$f=`uniform vec3 diffuse;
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
}`,Yf=`#include <common>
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
}`,Kf=`uniform vec3 diffuse;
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
}`,Jf=`#define LAMBERT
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
}`,Zf=`#define LAMBERT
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
}`,Qf=`#define MATCAP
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
}`,td=`#define MATCAP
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
}`,ed=`#define NORMAL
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
}`,nd=`#define NORMAL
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
}`,id=`#define PHONG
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
}`,sd=`#define PHONG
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
}`,od=`#define STANDARD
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
}`,rd=`#define STANDARD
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
}`,ad=`#define TOON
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
}`,cd=`#define TOON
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
}`,ld=`uniform float size;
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
}`,hd=`uniform vec3 diffuse;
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
}`,fd=`#include <common>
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
}`,dd=`uniform vec3 color;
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
}`,ud=`uniform float rotation;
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
}`,pd=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:Nl,alphahash_pars_fragment:kl,alphamap_fragment:Ul,alphamap_pars_fragment:zl,alphatest_fragment:Ol,alphatest_pars_fragment:Bl,aomap_fragment:Vl,aomap_pars_fragment:Hl,batching_pars_vertex:Gl,batching_vertex:Wl,begin_vertex:ql,beginnormal_vertex:Xl,bsdfs:jl,iridescence_fragment:$l,bumpmap_pars_fragment:Yl,clipping_planes_fragment:Kl,clipping_planes_pars_fragment:Jl,clipping_planes_pars_vertex:Zl,clipping_planes_vertex:Ql,color_fragment:th,color_pars_fragment:eh,color_pars_vertex:nh,color_vertex:ih,common:sh,cube_uv_reflection_fragment:oh,defaultnormal_vertex:rh,displacementmap_pars_vertex:ah,displacementmap_vertex:ch,emissivemap_fragment:lh,emissivemap_pars_fragment:hh,colorspace_fragment:fh,colorspace_pars_fragment:dh,envmap_fragment:uh,envmap_common_pars_fragment:ph,envmap_pars_fragment:mh,envmap_pars_vertex:gh,envmap_physical_pars_fragment:Th,envmap_vertex:xh,fog_vertex:vh,fog_pars_vertex:bh,fog_fragment:_h,fog_pars_fragment:yh,gradientmap_pars_fragment:wh,lightmap_pars_fragment:Mh,lights_lambert_fragment:Sh,lights_lambert_pars_fragment:Ah,lights_pars_begin:Eh,lights_toon_fragment:Rh,lights_toon_pars_fragment:Ch,lights_phong_fragment:Ph,lights_phong_pars_fragment:Lh,lights_physical_fragment:Dh,lights_physical_pars_fragment:Ih,lights_fragment_begin:Fh,lights_fragment_maps:Nh,lights_fragment_end:kh,logdepthbuf_fragment:Uh,logdepthbuf_pars_fragment:zh,logdepthbuf_pars_vertex:Oh,logdepthbuf_vertex:Bh,map_fragment:Vh,map_pars_fragment:Hh,map_particle_fragment:Gh,map_particle_pars_fragment:Wh,metalnessmap_fragment:qh,metalnessmap_pars_fragment:Xh,morphinstance_vertex:jh,morphcolor_vertex:$h,morphnormal_vertex:Yh,morphtarget_pars_vertex:Kh,morphtarget_vertex:Jh,normal_fragment_begin:Zh,normal_fragment_maps:Qh,normal_pars_fragment:tf,normal_pars_vertex:ef,normal_vertex:nf,normalmap_pars_fragment:sf,clearcoat_normal_fragment_begin:of,clearcoat_normal_fragment_maps:rf,clearcoat_pars_fragment:af,iridescence_pars_fragment:cf,opaque_fragment:lf,packing:hf,premultiplied_alpha_fragment:ff,project_vertex:df,dithering_fragment:uf,dithering_pars_fragment:pf,roughnessmap_fragment:mf,roughnessmap_pars_fragment:gf,shadowmap_pars_fragment:xf,shadowmap_pars_vertex:vf,shadowmap_vertex:bf,shadowmask_pars_fragment:_f,skinbase_vertex:yf,skinning_pars_vertex:wf,skinning_vertex:Mf,skinnormal_vertex:Sf,specularmap_fragment:Af,specularmap_pars_fragment:Ef,tonemapping_fragment:Tf,tonemapping_pars_fragment:Rf,transmission_fragment:Cf,transmission_pars_fragment:Pf,uv_pars_fragment:Lf,uv_pars_vertex:Df,uv_vertex:If,worldpos_vertex:Ff,background_vert:Nf,background_frag:kf,backgroundCube_vert:Uf,backgroundCube_frag:zf,cube_vert:Of,cube_frag:Bf,depth_vert:Vf,depth_frag:Hf,distanceRGBA_vert:Gf,distanceRGBA_frag:Wf,equirect_vert:qf,equirect_frag:Xf,linedashed_vert:jf,linedashed_frag:$f,meshbasic_vert:Yf,meshbasic_frag:Kf,meshlambert_vert:Jf,meshlambert_frag:Zf,meshmatcap_vert:Qf,meshmatcap_frag:td,meshnormal_vert:ed,meshnormal_frag:nd,meshphong_vert:id,meshphong_frag:sd,meshphysical_vert:od,meshphysical_frag:rd,meshtoon_vert:ad,meshtoon_frag:cd,points_vert:ld,points_frag:hd,shadow_vert:fd,shadow_frag:dd,sprite_vert:ud,sprite_frag:pd},rt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Mo={basic:{uniforms:we([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:we([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new zt(0)}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:we([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:we([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:we([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new zt(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:we([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:we([rt.points,rt.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:we([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:we([rt.common,rt.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:we([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:we([rt.sprite,rt.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distanceRGBA:{uniforms:we([rt.common,rt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distanceRGBA_vert,fragmentShader:bt.distanceRGBA_frag},shadow:{uniforms:we([rt.lights,rt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Mo.physical={uniforms:we([Mo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};Wn=(1+Math.sqrt(5))/2,vi=1/Wn,c0=[new O(-Wn,vi,0),new O(Wn,vi,0),new O(-vi,0,Wn),new O(vi,0,Wn),new O(0,Wn,-vi),new O(0,Wn,vi),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Ms=class extends _n{constructor(t,e,n,s,o,a,r,c,l,h){if(h=h!==void 0?h:co,h!==co&&h!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===co&&(n=Kr),n===void 0&&h===Rr&&(n=nl),super(null,s,o,a,r,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:Xn,this.minFilter=c!==void 0?c:Xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},md=new Ms(1,1);md.compareFunction=sl;l0=new Float32Array(16),h0=new Float32Array(9),f0=new Float32Array(4),$n=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_s,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return ea("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ge=new O,wn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=We(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Et(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Et(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Et(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Et(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Et(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=We(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=We(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=We(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=We(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Et(e,this.array),n=Et(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Et(e,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Et(e,this.array),n=Et(n,this.array),s=Et(s,this.array),o=Et(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Mn=class extends _n{constructor(t=null,e=1,n=1,s,o,a,r,c,l=Xn,h=Xn,d,f){super(null,a,r,c,l,h,s,o,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};wi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],o=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let r=n+2;;){if(s===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(o=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=o)){let r=e[1];t<r&&(n=2,o=r);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=e[--n-1],t>=o)break t}a=n,n=0;break e}break n}for(;n<a;){let r=n+a>>>1;t<e[r]?a=r:n=r+1}if(s=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s;for(let a=0;a!==s;++a)e[a]=n[o+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},So=class extends wi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cr,endingEnd:Cr}}intervalChanged_(t,e,n){let s=this.parameterPositions,o=t-2,a=t+1,r=s[o],c=s[a];if(r===void 0)switch(this.getSettings_().endingStart){case Pr:o=t,r=2*e-n;break;case Lr:o=s.length-2,r=e+s[o]-s[o+1];break;default:o=t,r=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Pr:a=t,c=2*n-e;break;case Lr:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-r),this._weightNext=l/(c-n),this._offsetPrev=o*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let o=this.resultBuffer,a=this.sampleValues,r=this.valueSize,c=t*r,l=c-r,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,_=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,R=(-1-u)*p+(1.5+u)*x+.5*m,b=u*p-u*x;for(let y=0;y!==r;++y)o[y]=g*a[h+y]+_*a[l+y]+R*a[c+y]+b*a[d+y];return o}},Ao=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let o=this.resultBuffer,a=this.sampleValues,r=this.valueSize,c=t*r,l=c-r,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==r;++f)o[f]=a[l+f]*d+a[c+f]*h;return o}},Eo=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xs(e,this.TimeBufferType),this.values=xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xs(t.times,Array),values:xs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new So(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vs:e=this.InterpolantFactoryMethodDiscrete;break;case bs:e=this.InterpolantFactoryMethodLinear;break;case lo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return bs;case this.InterpolantFactoryMethodSmooth:return lo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,o=0,a=s-1;for(;o!==s&&n[o]<t;)++o;for(;a!==-1&&n[a]>e;)--a;if(++a,o!==0||a!==s){o>=a&&(a=Math.max(a,1),o=a-1);let r=this.getValueSize();this.times=n.slice(o,a),this.values=this.values.slice(o*r,a*r)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let r=0;r!==o;r++){let c=n[r];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,c,a),t=!1;break}a=c}if(s!==void 0&&gd(s))for(let r=0,c=s.length;r!==c;++r){let l=s[r];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===lo,o=t.length-1,a=1;for(let r=1;r<o;++r){let c=!1,l=t[r],h=t[r+1];if(l!==h&&(r!==1||l!==t[0]))if(s)c=!0;else{let d=r*n,f=d-n,u=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[f+m]||x!==e[u+m]){c=!0;break}}}if(c){if(r!==a){t[a]=t[r];let d=r*n,f=a*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++a}}if(o>0){t[a]=t[o];for(let r=o*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[r+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xe.prototype.TimeBufferType=Float32Array;Xe.prototype.ValueBufferType=Float32Array;Xe.prototype.DefaultInterpolation=bs;Yn=class extends Xe{};Yn.prototype.ValueTypeName="bool";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=vs;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;To=class extends Xe{};To.prototype.ValueTypeName="color";Ro=class extends Xe{};Ro.prototype.ValueTypeName="number";Co=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let o=this.resultBuffer,a=this.sampleValues,r=this.valueSize,c=(n-e)/(s-e),l=t*r;for(let h=l+r;l!==h;l+=4)Fe.slerpFlat(o,0,a,l-r,a,l,c);return o}},Yi=class extends Xe{InterpolantFactoryMethodLinear(t){return new Co(this.times,this.values,this.getValueSize(),t)}};Yi.prototype.ValueTypeName="quaternion";Yi.prototype.DefaultInterpolation=bs;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;Kn=class extends Xe{};Kn.prototype.ValueTypeName="string";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=vs;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;Po=class extends Xe{};Po.prototype.ValueTypeName="vector";Lo=class{constructor(t,e,n){let s=this,o=!1,a=0,r=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){r++,o===!1&&s.onStart!==void 0&&s.onStart(h,a,r),o=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,r),a===r&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let u=l[d],m=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null}}},xd=new Lo,Do=class{constructor(t){this.manager=t!==void 0?t:xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Do.DEFAULT_MATERIAL_NAME="__DEFAULT";Bo="\\[\\]\\.:\\/",vd=new RegExp("["+Bo+"]","g"),Vo="[^"+Bo+"]",bd="[^"+Bo.replace("\\.","")+"]",_d=/((?:WC+[\/:])*)/.source.replace("WC",Vo),yd=/(WCOD+)?/.source.replace("WCOD",bd),wd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vo),Md=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vo),Sd=new RegExp("^"+_d+yd+wd+Md+"$"),Ad=["material","materials","bones","map"],Io=class{constructor(t,e,n){let s=n||Ft.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ft=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vd,"")}static parseTrackName(t){let e=Sd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);Ad.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(o){for(let a=0;a<o.length;a++){let r=o[a];if(r.name===e||r.uuid===e)return r;let c=n(r.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,o=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let r=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?r=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Io;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];d0=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"164"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="164")});var At=Vn(()=>{ia()});var Is,Xo,iu,Qn,An,Cm,Fs=Vn(()=>{Is=`#ifndef FULL_NIGHT
#define FULL_NIGHT
float fullNight(float at_){ return smoothstep(.31,.43,at_)*(1.-smoothstep(.62,.70,at_)); }
float sunGone(float at_){ return smoothstep(.19,.262,at_)*(1.-smoothstep(.62,.70,at_)); }
float atDusk(float at_){ return smoothstep(.19,.262,at_)*(1.-smoothstep(.29,.40,at_)); }
#endif
`,Xo=Math.hypot(.468,.662,.587),iu=[.468/Xo,.662/Xo,.587/Xo],Qn={wall:.545,at:[[2.2,3.4555],[5.93,3.4195]],half:[.43,.6]},An=i=>{let t=String(+i.toFixed(4));return/\./.test(t)?t:t+"."},Cm=`
float sunLaid(vec3 p, vec3 n){
  const vec3 s=vec3(${iu.map(An).join(",")}); float t=(${An(Qn.wall)}-p.z)/s.z, face=max(dot(n,s),0.)/s.y; if(t<2.||p.y>2.4||face<.02) return 0.;
  vec2 h=p.xy+s.xy*t; vec2 d=h-(h.x<4.?vec2(${Qn.at[0].map(An).join(",")}):vec2(${Qn.at[1].map(An).join(",")})); if(abs(d.x)>.6||abs(d.y)>.75||h.x>4.&&p.y<.30) return 0.;
  float soft=.010+.0075*t, v=clamp(d.y/${An(2*Qn.half[1])}+.5,0.,1.), side=${An(Qn.half[0])}-.085*v*v+.007*sin(d.y*15.+h.x);
  float on=(1.-smoothstep(side-soft*1.2,side+soft*1.2,abs(d.x)))*(1.-smoothstep(${An(Qn.half[1])}-soft,${An(Qn.half[1])}+soft,abs(d.y)));
  float bar=max(1.-smoothstep(.010,.016+soft,abs(d.x)),1.-smoothstep(.010,.016+soft,abs(d.y-.028)));
  return on*(1.-.78*bar)*min(face,1.2); }

vec3 sunTaken(vec3 c, float on){ float l=dot(c,vec3(.2126,.7152,.0722)); return c*(1.+on*mix(vec3(4.0,2.75,1.25),vec3(1.05,.72,.20),smoothstep(.03,.42,l))); }
`});var Ae,ks,En,Yo=Vn(()=>{Ae={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,yaw:1,lies:.3,at:-.86},rod:{len:2.6,butt:.175,rest:.66,hang:.32}},ks={f:-1.21,r:-.865,halfF:.568,halfR:.824},En={creel:{f:-.05,r:-(Ae.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}}});var Ea={};Tr(Ea,{MeshoptDecoder:()=>bu});var bu,Ta=Vn(()=>{bu=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(e)?r(t):r(i),o,a=WebAssembly.instantiate(s,{}).then(function(g){o=g.instance,o.exports.__wasm_call_ctors()});function r(g){for(var _=new Uint8Array(g.length),R=0;R<g.length;++R){var b=g.charCodeAt(R);_[R]=b>96?b-97:b>64?b-39:b+4}for(var y=0,R=0;R<g.length;++R)_[y++]=_[R]<60?n[_[R]]:(_[R]-60)*64+_[++R];return _.buffer.slice(0,y)}function c(g,_,R,b,y,w,M){var v=g.exports.sbrk,S=b+3&-4,A=v(S*y),T=v(w.length),L=new Uint8Array(g.exports.memory.buffer);L.set(w,T);var C=_(A,b,y,T,w.length);if(C==0&&M&&M(A,S,y),R.set(L.subarray(A,A+b*y)),v(A-v(0)),C!=0)throw new Error("Malformed buffer data: "+C)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],f=0;function u(g){var _={object:new Worker(g),pending:0,requests:{}};return _.object.onmessage=function(R){var b=R.data;_.pending-=b.count,_.requests[b.id][b.action](b.value),delete _.requests[b.id]},_}function m(g){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+c.toString()+p.toString(),R=new Blob([_],{type:"text/javascript"}),b=URL.createObjectURL(R),y=d.length;y<g;++y)d[y]=u(b);for(var y=g;y<d.length;++y)d[y].object.postMessage({});d.length=g,URL.revokeObjectURL(b)}function x(g,_,R,b,y){for(var w=d[0],M=1;M<d.length;++M)d[M].pending<w.pending&&(w=d[M]);return new Promise(function(v,S){var A=new Uint8Array(R),T=++f;w.pending+=g,w.requests[T]={resolve:v,reject:S},w.object.postMessage({id:T,count:g,size:_,source:A,mode:b,filter:y},[A.buffer])})}function p(g){var _=g.data;self.ready.then(function(R){if(!_.id)return self.close();try{var b=new Uint8Array(_.count*_.size);c(R,R.exports[_.mode],b,_.count,_.size,_.source,R.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:b},[b.buffer])}catch(y){self.postMessage({id:_.id,count:_.count,action:"reject",value:y})}})}return{ready:a,supported:!0,useWorkers:function(g){m(g)},decodeVertexBuffer:function(g,_,R,b,y){c(o,o.exports.meshopt_decodeVertexBuffer,g,_,R,b,o.exports[l[y]])},decodeIndexBuffer:function(g,_,R,b){c(o,o.exports.meshopt_decodeIndexBuffer,g,_,R,b)},decodeIndexSequence:function(g,_,R,b){c(o,o.exports.meshopt_decodeIndexSequence,g,_,R,b)},decodeGltfBuffer:function(g,_,R,b,y,w){c(o,o.exports[h[y]],g,_,R,b,o.exports[l[w]])},decodeGltfBufferAsync:function(g,_,R,b,y){return d.length>0?x(g,_,R,h[b],l[y]):a.then(function(){var w=new Uint8Array(g*_);return c(o,o.exports[h[b]],w,g,_,R,o.exports[l[y]]),w})}}})()});var Ra={};Tr(Ra,{MeshoptDecoder:()=>Ne});function Re(i){if(!i)throw new Error("Assertion failed")}function Os(i){return(i&1)!==0?~(i>>>1):i>>>1}function $t(i,t){for(let e=i.length-1;e>0;e--)i[e]=i[e-1];i[0]=t}var Ne,Ca=Vn(()=>{Ne={};Ne.supported=!0;Ne.ready=Promise.resolve();Ne.decodeVertexBuffer=(i,t,e,n,s)=>{Re(n[0]===160||n[0]===161);let o=n[0]&15,a=Math.min(8192/e&-16,256),r=new Uint8Array(a*e),c=o===0?e:e+e/4,l=n.length-c,h=n.slice(l,l+e),d=o===0?null:n.slice(l+e,l+c),f=1,u=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let x=0;x<t;x+=a){let p=Math.min(t-x,a),g=(p+15&-16)>>>4,_=(g+3&-4)>>>2,R=f;f+=o===0?0:e/4,r.fill(0);for(let b=0;b<e;b++){let y=b*p,w=o===0?0:n[R+(b>>>2)]>>>((b&3)<<1)&3;if(w===2)continue;if(w===3){r.set(n.subarray(f,f+p),y),f+=p;continue}let M=f;f+=_;for(let v=0;v<g;v++){let S=n[M+(v>>>2)]>>>((v&3)<<1)&3,A=u[o===0?0:w+1][S],T=y+(v<<4);if(A!==0)if(A===1){let L=f;f+=2;for(let C=0;C<16;C++){let D=C&7,E=n[L+(C>>>3)]>>>D&1;E===1&&(E=n[f++]),r[T+C]=E}}else if(A===2){let L=f;f+=4;for(let C=0;C<16;C++){let D=6-((C&3)<<1),E=n[L+(C>>>2)]>>>D&3;E===3&&(E=n[f++]),r[T+C]=E}}else if(A===4){let L=f;f+=8;for(let C=0;C<16;C++){let D=4-((C&1)<<2),E=n[L+(C>>>1)]>>>D&15;E===15&&(E=n[f++]),r[T+C]=E}}else r.set(n.subarray(f,f+16),T),f+=16}}for(let b=0;b<p;b++){let y=x+b;for(let w=0;w<e;w+=4){let M=o===0?0:d[w>>>2]&3;if(Re(M!==3),M===0)for(let v=w;v<w+4;v++){let S=Os(r[v*p+b]),A=h[v]+S&255,T=y*e+v;i[T]=h[v]=A}else if(M===1)for(let v=w;v<w+4;v+=2){let S=Os(r[v*p+b]+(r[(v+1)*p+b]<<8)),A=h[v]+(h[v+1]<<8);A=A+S&65535;let T=y*e+v;i[T]=h[v]=A&255,i[T+1]=h[v+1]=A>>>8}else if(M===2){let v=w,S=r[v*p+b]+(r[(v+1)*p+b]<<8)+(r[(v+2)*p+b]<<16)+(r[(v+3)*p+b]<<24),A=h[v]+(h[v+1]<<8)+(h[v+2]<<16)+(h[v+3]<<24),T=d[w>>>2]>>>4;A=A^(S>>>T|S<<32-T);let L=y*e+v;i[L]=h[v]=A&255,i[L+1]=h[v+1]=A>>>8&255,i[L+2]=h[v+2]=A>>>16&255,i[L+3]=h[v+3]=A>>>24}}}}let m=Math.max(c,o===0?32:24);if(Re(f==n.length-m),s==="OCTAHEDRAL"){Re(e===4||e===8);let x=e===4?new Int8Array(i.buffer):new Int16Array(i.buffer),p=e===4?127:32767;for(let g=0;g<4*t;g+=4){let _=x[g+0],R=x[g+1],b=x[g+2];_/=b,R/=b;let y=1-Math.abs(_)-Math.abs(R),w=Math.max(-y,0);_-=_>=0?w:-w,R-=R>=0?w:-w;let M=p/Math.hypot(_,R,y);x[g+0]=Math.round(_*M),x[g+1]=Math.round(R*M),x[g+2]=Math.round(y*M)}}else if(s==="QUATERNION"){Re(e===8);let x=new Int16Array(i.buffer);for(let p=0;p<4*t;p+=4){let g=x[p+3],_=g&3,R=Math.SQRT1_2/(g|3),b=x[p+0]*R,y=x[p+1]*R,w=x[p+2]*R,M=Math.sqrt(Math.max(0,1-b**2-y**2-w**2));x[p+(_+1)%4]=Math.round(b*32767),x[p+(_+2)%4]=Math.round(y*32767),x[p+(_+3)%4]=Math.round(w*32767),x[p+(_+0)%4]=Math.round(M*32767)}}else if(s==="EXPONENTIAL"){Re((e&3)===0);let x=new Int32Array(i.buffer),p=new Float32Array(i.buffer);for(let g=0;g<e*t/4;g++){let _=x[g],R=_>>24,b=_<<8>>8;p[g]=2**R*b}}else if(s==="COLOR"){Re(e===4||e===8);let x=(1<<e*2)-1,p=e===4?new Uint8Array(i.buffer):new Uint16Array(i.buffer,0,t*4),g=e===4?new Int8Array(i.buffer):new Int16Array(i.buffer,0,t*4);for(let _=0;_<t*4;_+=4){let R=p[_+0],b=g[_+1],y=g[_+2],w=p[_+3],v=(1<<31-Math.clz32(w)+1)-1,S=R+b-y,A=R+y,T=R-b-y,L=w&v>>1;L=L<<1|L&1;let C=x/v;p[_+0]=Math.round(S*C),p[_+1]=Math.round(A*C),p[_+2]=Math.round(T*C),p[_+3]=Math.round(L*C)}}};Ne.decodeIndexBuffer=(i,t,e,n)=>{Re(n[0]===225),Re(t%3===0),Re(e===2||e===4);let s;e===2?s=new Uint16Array(i.buffer):s=new Uint32Array(i.buffer);let o=t/3,a=1,r=a+o,c=n.length-16;function l(){let p=0;for(let g=0;;g+=7){let _=n[r++];if(p|=(_&127)<<g,_<128)return p}}let h=0,d=0,f=new Uint32Array(32),u=new Uint32Array(16);function m(p){return d+=Os(p)}let x=0;for(let p=0;p<o;p++){let g=n[a++],_=g>>>4,R=g&15;if(_<15){let b=f[(_<<1)+0],y=f[(_<<1)+1],w=-1;if(R===0)w=h++,$t(u,w);else if(R<13)w=u[R];else if(R===13)w=--d,$t(u,w);else if(R===14)w=++d,$t(u,w);else if(R===15){let M=l();w=m(M),$t(u,w)}$t(f,y),$t(f,w),$t(f,w),$t(f,b),s[x++]=b,s[x++]=y,s[x++]=w}else{let b=-1,y=-1,w=-1;if(R<14){let M=n[c+R],v=M>>>4,S=M&15;b=h++,v===0?y=h++:y=u[v-1],S===0?w=h++:w=u[S-1],$t(u,b),v===0&&$t(u,y),S===0&&$t(u,w)}else{let M=n[r++];M===0&&(h=0);let v=M>>>4,S=M&15;R===14?b=h++:b=m(l()),v===0?y=h++:v===15?y=m(l()):y=u[v-1],S===0?w=h++:S===15?w=m(l()):w=u[S-1],$t(u,b),(v===0||v===15)&&$t(u,y),(S===0||S===15)&&$t(u,w)}$t(f,b),$t(f,y),$t(f,y),$t(f,w),$t(f,w),$t(f,b),s[x++]=b,s[x++]=y,s[x++]=w}}};Ne.decodeIndexSequence=(i,t,e,n)=>{Re(n[0]===209),Re(e===2||e===4);let s;e===2?s=new Uint16Array(i.buffer):s=new Uint32Array(i.buffer);let o=1;function a(){let c=0;for(let l=0;;l+=7){let h=n[o++];if(c|=(h&127)<<l,h<128)return c}}let r=new Uint32Array(2);for(let c=0;c<t;c++){let l=a(),h=l&1,d=Os(l>>>1);s[c]=r[h]+=d}};Ne.decodeGltfBuffer=(i,t,e,n,s,o)=>{let a={ATTRIBUTES:Ne.decodeVertexBuffer,TRIANGLES:Ne.decodeIndexBuffer,INDICES:Ne.decodeIndexSequence};Re(a[s]!==void 0),a[s](i,t,e,n,o)};Ne.decodeGltfBufferAsync=(i,t,e,n,s)=>{let o=new Uint8Array(i*t);return Ne.decodeGltfBuffer(o,i,t,e,n,s),Promise.resolve(o)}});var kp,Uc=Vn(()=>{At();kp=2*Math.PI});At();function Ei(i,t,e){let n=(t-i.x0)/i.cw-.5,s=(e-i.z0)/i.ch-.5;if(n<-1||s<-1||n>i.N||s>i.N)return 0;let o=Math.min(i.N-2,Math.max(0,Math.floor(n))),a=Math.min(i.N-2,Math.max(0,Math.floor(s))),r=Math.min(1,Math.max(0,n-o)),c=Math.min(1,Math.max(0,s-a)),l=i.h,h=i.N,d=l[a*h+o]*(1-r)+l[a*h+o+1]*r,f=l[(a+1)*h+o]*(1-r)+l[(a+1)*h+o+1]*r;return d*(1-c)+f*c}At();var qd=i=>Math.min(1,Math.max(0,i));function hn(i){let t=qd(i);return t*t*(3-2*t)}function Rs(i,t){let e=Math.sqrt(Math.min((i-10.75)**2+(t-15.08)**2,(i+8.9)**2+(t+18.1)**2)),n=.57*Math.sin(.63*i+.42*t)+.43*Math.sin(1.37*t-.89*i+1.6);return 1-hn((e-1.16)/1.81)*(1-.68*hn((n-.22)/.69))}function oa(i,t){let e=hn((t-13.55)/1.67),n=10.6-.29*hn((t-11.45)/2.75)+.06*e;return Math.abs(i-n)-(.27+.13*e)}function ra(i,t){return Math.max(11.85-t,t-15.66,oa(i,t))}function Xd(i,t){let e=i<10.45?1.7:4.4,n=hn((t-12.2)/.9);return oa(i,t)+n*(.085*Math.sin(2.7*t+e)+.045*Math.sin(6.1*t+2.3*e))-.4*hn((t-14.05)/1.05)}function Cs(i,t){return hn((t-11.65)/1.3)*hn((15.7-t)/.45)*(1-hn(Xd(i,t)/.31))}var qt={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},jd=`
const vec2 pierCentre=vec2(${qt.centre}), pierAxis=vec2(${qt.axis});
vec2 pierFrame(vec2 p){
  return vec2(dot(pierAxis,p),dot(vec2(-pierAxis.y,pierAxis.x),p));
}
vec2 pierFoot(vec2 q){
  float pair=step(1.26,abs(q.x));
  return vec2(abs(q.x)-${qt.end[0]}*pair,abs(q.y)-mix(${qt.middle},${qt.end[1]},pair));
}
float mooringFoot(vec2 q){
  return length((q-vec2(${qt.mooring}))*.76);
}
`,$d=jd+`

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
`,aa=`float sandCove(vec2 q){
  float radius=min(length(q-vec2(10.75,15.08)),length(q+vec2(8.9,18.1)));
  float bare=.57*sin(.63*q.x+.42*q.y)+.43*sin(1.37*q.y-.89*q.x+1.6);
  return 1.-smoothstep(1.16,2.97,radius)*(1.-.68*smoothstep(.22,.91,bare));
}
`,ym=`${aa}float turfRag(vec2 q){ return .30*(gpNoise(q*11.+3.)-.5)+.16*(gpNoise(q*29.+11.)-.5); }
float turfLip(vec2 q,float y){
  float h=y-.02; if(h>.115)return 9.;
  float d=max(0.,(.5-groundMask(coastPoint(q)).a)*16.); if(d>1.64&&h>.025)return 9.;
  float inset=mix(d,max(h*24.,0.),.36);
  return smoothstep(-.27,.27,inset-.10-.43*sandCove(q))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5)+turfRag(q);
}
float turfRim(vec2 q,float y,float some){ return smoothstep(.46,.60,turfLip(q,y)+.10*(some-.5)); }
`;var wm=`
${$d}
uniform float uSea, uBankTime; uniform vec4 uBankLight;
${aa}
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

    else{ float rx=.026+.022*t,ry=rx*(.55+.25*h),m_=length(e/vec2(rx,ry))+.30*(gpNoise(e*90.+t*7.)-.5)+.14*(gpNoise(e*230.+h*5.)-.5),kk=1.2*k/ry+.05,body=1.-smoothstep(1.-kk,1.+kk,m_);
      o=mix(o,vec4(mix(vec3(.400,.355,.270),vec3(.240,.205,.140),smoothstep(.40,.75,gpNoise(e*160.+h*3.))),1.),.88*body); } }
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
  vec3 moss=mix(vec3(.067,.129,.058),vec3(.275,.319,.085),silt);
  vec3 clay=mix(wet,sand,dry*(.30+.70*cove));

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
    float wb_=(1.-smoothstep(.030,.075+.5*px,abs(inset-.25-.07*(gpNoise(ring_*22.5+11.)-.5))))*smoothstep(.40,.56,gpNoise(ring_*8.+29.))*(1.-smoothstep(.016,.028,px));
    if(wb_>.01){ vec2 l_=vec2(atan(q.y+1.,q.x-10.)*29.937045,1.6*inset);
      beach*=mix(vec3(1.),vec3(.90,.87,.82),.70*wb_*stand*smoothstep(.30,.62,gpNoise(q*4.+3.)));
      for(int k=0;k<8;k++){ int m_=k-4*(k/4); float f=float(k/4); vec2 ij_=vec2(float(m_-2*(m_/2)),float(m_/2)), cz=vec2(.15+.07*f,.10+.03*f), g=l_/cz+f*5.3, cl=floor(g)-step(fract(g),vec2(.5))+ij_; vec2 nm_=vec2(mod(cl.x,f<.5?1254.:855.),cl.y); float hs=shoreHash(nm_+19.+f*4.); if(hs>wb_*(f<.5?.62:.42))continue;
        vec2 o=(g-cl-.5-.5*(vec2(shoreHash(nm_+2.3),shoreHash(nm_+6.1))-.5))*cz; float rx=mix(.040,.075,fract(hs*23.1))*(1.+.35*f), ry=rx*mix(.50,.78,fract(hs*7.7));
        float e_=length(o/vec2(rx,ry))+.34*(gpNoise(q*31.+hs*9.)-.5)+.16*(gpNoise(q*73.+hs*3.)-.5), k_=1.2*px/ry+.06;
        float on_=1.-smoothstep(1.-k_,1.+k_,e_), foot_=(1.-smoothstep(1.,1.45+k_,e_))*(1.-on_);
        float mt_=gpNoise(q*57.+hs*5.), kd=fract(hs*13.1); vec3 wc=mix(kd<.6?vec3(.430,.385,.300):vec3(.375,.335,.250),vec3(.250,.215,.150),.75*smoothstep(.40,.80,mt_)); wc*=.90+.22*smoothstep(.35,.75,gpNoise(q*110.+hs*2.))*(1.-smoothstep(.004,.012,px));      /* (matted: the weed's own light and dark in it, seen near to) */
        wc=mix(wc,vec3(.780,.760,.700),step(.86,gpNoise(q*168.+hs*11.))*(1.-smoothstep(.004,.010,px))*.8);
        beach*=1.-.16*foot_*stand; beach=mix(beach,wc*(.94+.12*gpNoise(q*23.)),.86*on_*stand); } }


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
    shore=mix(shore,mix(ashSand(vec3(.590,.556,.490)),vec3(.470,.445,.400),.80*lowSun_),.72*reached*stand*(1.-under_));
    shore*=1.-(vec3(.07,.07,.06)*wet_+vec3(.04,.05,.06)*before+vec3(.24,.28,.31)*reached)*stand*(1.-under_);
    { float damp_=(1.-smoothstep(.035,.115+.05*(roundN(round_*.7,5.,109.956)-.5),inset+.020*(gpNoise(q*4.7)-.5)))*step(.0,rise); shore*=1.-vec3(.15,.15,.14)*damp_*(1.-reached)*stand*(1.-under_); }

    if(rise>-.006){ vec4 let_=letFall(q,round_,inset,px); shore=mix(shore,let_.rgb,let_.a*stand); }
    float slant=1.-abs(normalize(cameraPosition-p).y), shine=reached*(1.-smoothstep(.001,mark,rise))*(1.-under_)*stand;
    shore=mix(shore,vec3(.350,.390,.375),shine*(.02+.26*slant*slant*slant)); shore=mix(shore,vec3(.400,.352,.222)*(.90+.20*pool.r),stand*.92*under_); }



  { float gold_=smoothstep(.04,.12,uHourAt)*(1.-smoothstep(.19,.25,uHourAt)), sandy_=1.-smoothstep(.030,.080,shore.g-shore.r);      /* (all of it but the turf's green: the pale bands are near neutral, and lay peach) */
    shore*=mix(vec3(1.),vec3(.90,.96,1.24),gold_*sandy_);


    shore*=1.-.28*gold_*sandy_*smoothstep(.36,.62,dot(shore,vec3(.30,.55,.15))); }
  c=shore*(1.-vec3(.48,.42,.34)*pierContact(q,px));
  float above=(p.y-uSea)*25.;
  float crest=sin(1.53*uBankTime+.52+.82*sin(.74*q.x-.57*q.y)+1.08*(pool.g-.5));
  float line=.021+.034*crest+.043*(pebble.r-.5);
  float film=1.-smoothstep(.0,.053+.50*px,abs(above-line));
  float flakes=smoothstep(.48,.84,pool.r+.34*crest+.47*(pebble.r-.5));
  float lap=1.-smoothstep(.0,.19,above), by=1.-smoothstep(9.,20.,distance(cameraPosition.xz,q));
  c=mix(c,vec3(.195,.241,.197),lap*.37*(1.-.86*by));
  c=mix(c,vec3(.81,.802,.697),(1.-by)*film*(.012+.28*flakes)/(1.+px*5.));



  if(by>.0&&abs(above+.04)<.34&&px<.05){
    float way=atan(q.y+1.,q.x-10.)*25., beat=(1.53*uBankTime+.52+.82*sin(.74*q.x-.57*q.y))/6.2832+.10, id=floor(beat), g=fract(beat);      /* (on the lake's own lap, water.js's swash, so the front rides the water's edge: on a clock of its own it lay a few centimetres up the sand, still, a chalk line) */
    float reach=.030+.060*lapN(way*.33,id*1.7+.3,51.8363), was=.030+.060*lapN(way*.33,(id-1.)*1.7+.3,51.8363);      /* (lapN: the way turns over on the west beach, z -1, and the swash was cut there on a line) */
    float run_=smoothstep(0.,.22,g)*(1.-smoothstep(.22,1.,g)), front=-.015+(reach+.015)*run_+.012*(lapN(way*6.,id,942.478)-.5);

    float top_=max(reach*smoothstep(0.,.22,g),was*(1.-smoothstep(.30,1.,g)))+.012+.05*(lapN(way*.8,7.,125.664)-.5)+.025*(gpNoise(q*7.3)-.5)+.012*(gpNoise(q*23.)-.5), wet=1.-smoothstep(top_-.022-.6*px,top_+.010+.6*px,above);      /* (and wet all the way under: the lake is clear there, and dry-looking sand under it put the edge out on the water) */
    c*=mix(vec3(1.),vec3(.80,.79,.79),wet*by);      /* (wide here and narrow there, its top let go softly: of one width it was a ribbon) */

    float sheet=1.-smoothstep(front-.010-.6*px,front+.002+.6*px,above), deep_=clamp((front-above)/max(front+.06,.06),0.,1.);      /* (thicker toward the lake, as far as the lake: stopped short of it, the sand between read dry and the lace stood apart from the water) */
    c=mix(c,c*mix(vec3(.60,.74,.84),vec3(.80,.78,.78),uBankLight.w)+mix(.05*vec3(.45,.62,.72),.10*uBankLight.rgb,uBankLight.w),      /* (at the hours the grade warms the sand after this: blue under it came out a grey ribbon) */ by*sheet*mix(.30,.92,deep_*(2.-deep_))*(1.-.50*uBankLight.w));      /* (water, running on into the lake's own colour: as a shade of the sand it read as sand, and the lace on it as a chalk line up the beach) */      /* (a skin, no more: blue and dark, at the warm hour it was a grey ribbon drawn along the shore) */
    float fresh=smoothstep(front-.004,front+.012,above)*(1.-smoothstep(reach*smoothstep(0.,.22,g)-.01,reach*smoothstep(0.,.22,g)+.01,above))*smoothstep(.20,.32,g)*(1.-smoothstep(.45,1.,g));
    c=mix(c,c*vec3(.92,.95,.99)+vec3(.026,.034,.040),by*.75*fresh);

    float back_=front-above, dep=clamp(front+.008,.012,.10),      /* (as deep as the run is high, down to the lake's edge: below it the water hides it; shorter, the lace stood apart up the sand) */ x=clamp(back_/dep,0.,1.), alive=(1.-.75*smoothstep(.35,1.,g))*smoothstep(-.006,.0,back_)*(1.-smoothstep(.75*dep,dep,back_));      /* (as deep as it likes: of one depth all along, its back was a ruled line) */
    if(alive>.0&&px<.045){

      vec2 cg=vec2(way*37.9998,back_*88.+id*5.3+.05*uBankTime); cg+=.65*vec2(lapNo(cg.x*.45,3.,cg.y*.45+3.,2686.05),lapNo(cg.x*.45,11.,cg.y*.45+11.,2686.05))-.27; vec2 ci=floor(cg), fc=fract(cg);      /* (5969 cells to a turn, named round it (mod), so the lace goes on over the turn) */      /* (bent: straight, the borders were paving) */ float f1=8., f2=8., h1=0.;
      for(int yy=-1;yy<=1;yy++) for(int xx=-1;xx<=1;xx++){ vec2 o=vec2(float(xx),float(yy)), w_=vec2(mod(ci.x+o.x,5969.),ci.y+o.y), r=o+vec2(shoreHash(w_),shoreHash(w_+vec2(19.,7.)))*.86+.07-fc; float sk=shoreHash(w_+vec2(5.,29.)); r*=vec2(.70+.60*sk,1.30-.60*sk); float d=dot(r,r);      /* (each hole drawn out its own way: all round and of a size they were bubble-wrap) */
        if(d<f1){ f2=f1; f1=d; h1=shoreHash(w_+vec2(id*3.,41.)); } else if(d<f2) f2=d; }


      f1=sqrt(f1); float rh=mix(.20,.56,h1*h1*h1)+.36*x*x+.24*(lapNo(cg.x*.16,5.,cg.y*.30+5.,955.04)-.45), aa=fwidth(f1)*1.2+.004, holed=smoothstep(rh-aa,rh+aa,f1);
      float mass=lapNo(cg.x*.22,id*2.1,cg.y*.38+id*2.1,1313.18)+.6*lapNo(cg.x*.9,7.,cg.y*.9+7.,5372.1)-.30, keep=smoothstep(.20+.30*x+.12*smoothstep(.006,.02,px)-aa,.28+.30*x+.12*smoothstep(.006,.02,px)+aa,mass);      /* (where the pixels are coarse, as on a phone, less of the mass: thick there, it was a sheet of bubbles) */
      float thread=holed*keep, dot_=0.;
      float edge_=1.-smoothstep(.0,.004+px,back_);
      float foam=max(max(thread*mix(.60,.34,x),dot_*.50),edge_*.55*smoothstep(.35,.65,lapN(way*3.4,id*2.9,534.071)));
      c=mix(c,mix(vec3(.905,.900,.850),uBankLight.rgb,.45*uBankLight.w),by*alive*foam*(1.-smoothstep(.022,.045,px)));
    }
  }
  return c*(1.-vec3(.56,.52,.44)*pierHollow(q));
}
`;var yt=.05,mt=800,Ot=720,se=-12,de=-20,{smoothstep:Ut}=zo,ha=.34;function Ti(i,t){return(t===2?.1:.16)*Math.sin(.38*i+t*2.1)+.05*Math.sin(i*1.05+.7)}function ca(i,t){return t===1?.34+.07*Math.sin(i*.5+1):t===2?.68+.09*Math.sin(.45*i+2):.52+.1*Math.sin(.42*i+.4)}var Xt=1.75,Jn=i=>(i-se)/yt-.5,Zn=i=>(i-de)/yt-.5;function Yd(i,t,e,n,s){let{a:o,b:a,u:r,v:c,len:l,s0:h}=i,d=o+l*r,f=a+l*c,u=Math.max(0,Math.floor(Jn(Math.min(o,d)-Xt))),m=Math.min(mt-1,Math.ceil(Jn(Math.max(o,d)+Xt))),x=Math.max(0,Math.floor(Zn(Math.min(a,f)-Xt))),p=Math.min(Ot-1,Math.ceil(Zn(Math.max(a,f)+Xt)));for(let g=x;g<=p;g++){let _=de+(g+.5)*yt-a;for(let R=u,b=g*mt+u;R<=m;R++,b++){let y=se+(R+.5)*yt-o,w=Math.max(0,Math.min(l,y*r+_*c)),M=y-w*r,v=_-w*c,S=M*M+v*v;S>=t[b]||(t[b]===Xt*Xt&&s.push(b),t[b]=S,e[b]=_*r-y*c<0?-1:1,n[b]=h+w)}}}function la(i,t,e,n,s){let o=Math.max(e,Math.min(n,i[t]));i[t]=Math.round(i[t]+(o-i[t])*s)}function Kd(i,t,e,n,s,o,a){let r=e-Ti(n,s),c=n*10,l=Math.min(a[0].length-1,Math.floor(c)),h=Math.min(a[0].length-1,l+1),d=a[r<0?0:1],f=d[l]+(d[h]-d[l])*(c-l)-Math.abs(r)+.038+.045*Math.sin(2.3*n+(r<0?1.7:4.1)+s)+.03*Math.sin(3.9*n+(r<0?0:2.6)),u=Ut(n,0,.5)*(1-Ut(n,o-2.4,o-.8))*(1-Ut(Math.abs(e),1.35,1.7));if(u<=0)return;let m=Ut(f,-.18,.33),x=Ut(f,.12,.5),p=255*.66*m,g=255*.84*Math.sqrt(m);la(i,2*t,p*(1-.22*x),p+255*.34*x,u),la(i,2*t+1,g*(1-.1*x),g+255*(.16*x+.24*Ut(f,-.6,-.1)*(1-m)),u)}function Jd(i,t,e,n){let s=Math.ceil(e*10)+1,o=[new Float32Array(s),new Float32Array(s)],a=24,r=1.2/a;for(let c=0,l=0;c<s;c++){let h=Math.min(e-1e-4,c*.1);for(;l<t.length-1&&h>=t[l].s0+t[l].len;)l++;let d=t[l],f=h-d.s0,u=Ti(h,n);for(let m=0;m<2;m++)for(let x=0;x<a;x++){let p=u+(m?1:-1)*(x+.5)*r,g=2*(Math.round(Zn(d.b+f*d.v+p*d.u))*mt+Math.round(Jn(d.a+f*d.u-p*d.v)));.69*i[g]+.31*i[g+1]>255*ha&&(o[m][c]+=r)}}return o.map(c=>c.map((l,h)=>{let d=0,f=0;for(let u=-24;u<=24;u++){let m=Math.exp(-u*u/160);d+=m*c[Math.max(0,Math.min(s-1,h+u))],f+=m}return d/f}))}function Zd(i,t){let e=new Float32Array(mt*Ot).fill(Xt*Xt),n=new Float32Array(mt*Ot),s=new Float32Array(mt*Ot);for(let o of[0,2]){let a=0,r=t[o],c=[],l=r.slice(1).map(([d,f],u)=>{let[m,x]=r[u],p=Math.hypot(d-m,f-x),g=a;return a+=p,{a:m,b:x,u:(d-m)/p,v:(f-x)/p,len:p,s0:g}}),h=Jd(i,l,a,o);for(let d of l)Yd(d,e,n,s,c);for(let d of c){let f=Math.sqrt(e[d]);e[d]=Xt*Xt,(f<1.1||i[2*d+1])&&Kd(i,d,n[d]*f,s[d],o,a,h)}}}function Ho(i){let t=367,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=new Float32Array(mt*Ot*2);function s(f,u,m,x,p){let g=(f-se)/yt-.5,_=(u-de)/yt-.5;for(let R=Math.max(0,Math.ceil(_-11));R<=Math.min(Ot-1,_+11);R++)for(let b=Math.max(0,Math.ceil(g-11));b<=Math.min(mt-1,g+11);b++){let y=(b-g)*yt,w=(R-_)*yt,M=y*m+w*x,v=w*m-y*x,S=1-M*M*20-v*v*64,A=1-M*M*3.45-v*v*5.4,T=2*(R*mt+b);S>0&&(n[T]+=p*S*S),A>0&&(n[T+1]+=p*A*A)}}for(let[f,u]of i.entries()){let m=0,x=u.slice(1).map(([_,R],b)=>{let[y,w]=u[b],M=_-y,v=R-w,S=Math.hypot(M,v);return m+=S,{x:y,z:w,u:M/S,v:v/S,start:m-S,end:m}}),p=[132,48,138][f],g=[4.3,3.1,1.35][f];for(let _=0;_<p;_++){let R=_%9===0,b=(e()+e()+e()-1.5)*.78+(R?(_%2?1:-1)*1.13:0),y=6.283*e(),w=.51+.21*e(),M=_%2?1:-1,v=0,S=m-e()**2*g;for(let A=e()*w;A<S;A+=w+.11*(e()-.5)){for(;A>x[v].end;)v++;let T=x[v],L=A-T.start,C=f===1?0:1-Ut(A,.15,2.2),D=ca(A,f)+.3*C,E=b+.19*Math.sin(y+A*1.12)+.13*(e()-.5),I=Ti(A,f)+D*E+M*(.068+.042*e()),P=T.x+L*T.u-I*T.v,F=T.z+L*T.v+I*T.u;s(P,F,T.u,T.v,(R?.72:1)*(1-Ut(A,S-.85,S))),M=-M}}if(f===0){for(let[_,R,b]of[[3.2,1.6,1],[7.9,2.1,-1],[12.6,1.4,1],[17.5,1.9,-1],[22.8,1.5,1]])if(!(_+R>m-1))for(let y=0;y<16;y++){let w=0,M=y%2?1:-1,v=.1*(e()-.5);for(let S=_+.3*e();S<_+R;S+=.55+.1*e()){for(;S>x[w].end;)w++;let A=x[w],T=S-A.start,L=Math.sin(Math.PI*(S-_)/R),C=Ti(S,f)+b*(.5*ca(S,f)+.12+.42*L+v)+M*.07;s(A.x+T*A.u-C*A.v,A.z+T*A.v+C*A.u,A.u,A.v,.34*L),M=-M}}}}let o=new Uint8Array(n.length);for(let f=0;f<n.length;f+=2)n[f+1]&&(o[f]=Math.round(255*(1-Math.exp(-.154*n[f]))),o[f+1]=Math.round(255*(1-Math.exp(-.027*n[f+1]))));Zd(o,i);for(let f=Math.floor((11-de)/yt);f<Ot;f++){let u=de+(f+.5)*yt;for(let m=Math.floor((9-se)/yt);m<(12-se)/yt;m++){let x=se+(m+.5)*yt,p=Cs(x,u);if(!p)continue;let g=2*(f*mt+m);o[g]=Math.max(o[g],Math.round(255*.73*p)),o[g+1]=Math.max(o[g+1],Math.round(255*.84*Math.sqrt(p)))}}{let f=i[1],u=0,m=0;for(let x=1;x<f.length;x++)u+=Math.hypot(f[x][0]-f[x-1][0],f[x][1]-f[x-1][1]);for(let x=1;x<f.length;x++){let[p,g]=f[x-1],_=Math.hypot(f[x][0]-p,f[x][1]-g),R=(f[x][0]-p)/_,b=(f[x][1]-g)/_,y=(M,v,S)=>Math.max(0,Math.floor((Math.min(M,M+S*_)-1-v)/yt)),w=(M,v,S,A)=>Math.min(A-1,Math.ceil((Math.max(M,M+S*_)+1-v)/yt));for(let M=y(g,de,b);M<=w(g,de,b,Ot);M++)for(let v=y(p,se,R);v<=w(p,se,R,mt);v++){let S=se+(v+.5)*yt-p,A=de+(M+.5)*yt-g,T=Math.max(0,Math.min(_,S*R+A*b)),L=A*R-S*b,C=S*R+A*b-T,D=m+T,E=Math.hypot(L-Ti(D,1),C),I=(1-Ut(E,.04,.27+.05*Math.sin(D*.9+1)+.03*Math.sin(D*2.7)))*(1-Ut(D,u-2.5,u-1.9));if(I<=0)continue;let P=2*(M*mt+v);o[P]=Math.max(o[P],Math.round(255*.66*I)),o[P+1]=Math.max(o[P+1],Math.round(255*.84*Math.sqrt(I)))}m+=_}}fa(i,(f,u)=>{o[2*f]=Math.max(o[2*f],Math.round(255*.66*u)),o[2*f+1]=Math.max(o[2*f+1],Math.round(255*.84*Math.sqrt(u)))}),n=null;let a=Qd(o,i),r=new Mn(a,mt,Ot,Mi);r.minFilter=r.magFilter=Sn,r.needsUpdate=!0;let c=new yn(se,de,yt*mt,yt*Ot);function l(f,u,m=0){let x=(f-se)/yt-.5,p=(u-de)/yt-.5,g=Math.floor(x),_=Math.floor(p);if(g<0||_<0||g>=mt-1||_>=Ot-1)return 0;let R=(_*mt+g)*2+m,b=R+2*mt;return((o[R]*(1-x+g)+o[R+2]*(x-g))*(1-p+_)+(o[b]*(1-x+g)+o[b+2]*(x-g))*(p-_))/255}function h(f,u){let m=Math.max(0,Math.min(mt-1.001,(f-se)/yt-.5)),x=Math.max(0,Math.min(Ot-1.001,(u-de)/yt-.5)),p=Math.floor(m),g=Math.floor(x),_=4*(g*mt+p)+2,R=_+4*mt,b=m-p,y=x-g;return(((a[_]*(1-b)+a[_+4]*b)*(1-y)+(a[R]*(1-b)+a[R+4]*b)*y)/255-.5)*2*Ki}function d(f){for(let u=1;u<Ot-2;u++)for(let m=1,x=4*(u*mt+1)+2;m<mt-2;m++,x+=4){let p=a[x]-127.5,g=a[x+4]-127.5,_=a[x+4*mt]-127.5;if(p<0==g<0&&p<0==_<0)continue;let R=p<0!=g<0,b=R?p/(p-g):p/(p-_),y=se+(m+.5+(R?b:0))*yt,w=de+(u+.5+(R?0:b))*yt,M=h(y+.05,w)-h(y-.05,w),v=h(y,w+.05)-h(y,w-.05),S=Math.hypot(M,v);S>.02&&f(y,w,M/S,v/S)}}return{texture:r,frame:c,sample:l,edge:h,rims:d}}var Ki=.36,Ps=(i,t)=>{let e=Math.imul(i,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function je(i,t){let e=Math.floor(i),n=Math.floor(t),s=Ut(i-e,0,1),o=Ut(t-n,0,1),a=(r,c,l)=>r+(c-r)*l;return a(a(Ps(e,n),Ps(e+1,n),s),a(Ps(e,n+1),Ps(e+1,n+1),s),o)}function Qd(i,t){let e=mt*Ot,n=new Uint8Array(e),s=p=>.69*i[2*p]+.31*i[2*p+1]-255*ha;for(let p=0;p<e;p++)n[p]=s(p)>0?1:0;let o=new Uint8Array(e);for(let p=0;p<e;p++){if(!i[2*p+1]||o[p])continue;let g=n[p],_=[p];o[p]=1;let R=!1;for(let b=0;b<_.length;b++)for(let y of[-1,1,-mt,mt]){let w=_[b]+y;if(!(w<0||w>=e)){if(!i[2*w+1]){R=!0;continue}!o[w]&&n[w]===g&&(o[w]=1,_.push(w))}}if(_.length<(g?160:60)&&(g||!R))for(let b of _)n[b]=2+(g?0:1)}let a=Math.fround(Ki+.3),r=Math.fround((a/yt)**2),c=new Float32Array(e).fill(r),l=Math.ceil(a/yt),h=p=>n[p]===1||n[p]===3,d=[];for(let p=2;p<Ot-2;p++)for(let g=2,_=p*mt+2;g<mt-2;g++,_++)if(!(!i[2*_+1]&&!i[2*_+3]&&!i[2*(_+mt)+1]))for(let R of[1,mt]){if(h(_)===h(_+R))continue;let b=Math.abs(s(_)),y=Math.abs(s(_+R)),w=n[_]<2&&n[_+R]<2?b/Math.max(b+y,1e-6):.5,M=g+(R===1?w:0),v=p+(R===1?0:w);for(let S=Math.max(2,Math.ceil(v-l));S<=Math.min(Ot-3,v+l);S++){let A=(S-v)*(S-v),T=Math.sqrt(Math.max(0,l*l-A));for(let L=Math.max(2,Math.ceil(M-T)),C=S*mt+L;L<=Math.min(mt-3,M+T);L++,C++){let D=(L-M)*(L-M)+A;D<c[C]&&(c[C]===r&&d.push(C),c[C]=D)}}}for(let p=0;p<e;p++){let g=c[p]===r?a:Math.sqrt(c[p])*yt;c[p]=h(p)?g:-g}let{ways:f,bench:u}=eu(t),m=c.slice();for(let p=0;p<2;p++)for(let[g,_,R]of[[c,m,1],[m,c,mt]])for(let b of d)_[b]=.375*g[b]+.25*(g[b-R]+g[b+R])+.0625*(g[b-2*R]+g[b+2*R]);for(let p of d)u[p]>-9&&(c[p]=.06*c[p]+.94*u[p]);for(let p of d){let g=se+(p%mt+.5)*yt,_=de+(Math.floor(p/mt)+.5)*yt;Math.abs(c[p])<a-.02&&(c[p]+=(u[p]>-9?.55:1)*(.115*(je(g*1.55+3,_*1.55)-.5)+.085*(je(g*3.7,_*3.7+9)-.5)+.045*(je(g*7.3+5,_*7.3)-.5))-(u[p]>-9?.25:1)*(.045+.15*Ut(je(g*.83+17,_*.83+5),.44,.7))-(u[p]>-9?.13:.05)*Ut(je(g*1.9+31,_*1.9+11),.48,.86)+(u[p]>-9?.35:1)*(.05+.15*(je(g*.31+41,_*.31+7)-.5+.45*(je(g*.67+13,_*.67+29)-.5)))),u[p]>-9&&(c[p]=Math.max(c[p],u[p]-.045))}{let p=t[0],g=[];for(let _=1;_<p.length;_++){let[R,b]=p[_-1],[y,w]=p[_];Math.max(b,w)>7.9&&Math.min(b,w)<13.7&&g.push([R,b,y-R,w-b])}for(let _ of d){let R=se+(_%mt+.5)*yt,b=de+(Math.floor(_/mt)+.5)*yt;if(b<7.9||b>13.7||R<9.2||R>11.8)continue;let y=9;for(let[M,v,S,A]of g){let T=Math.max(0,Math.min(1,((R-M)*S+(b-v)*A)/(S*S+A*A)));y=Math.min(y,Math.hypot(R-M-S*T,b-v-A*T))}let w=Ut(b,7.9,8.5)*(1-Ut(b,13.3,13.7));w>0&&(c[_]=Math.max(c[_],(.26+.025*Math.sin(b*5.1)-y)*w-(1-w)*9))}}fa(t,(p,g,_,R)=>{c[p]=R?c[p]+(_-c[p])*R:Math.max(c[p],_)});let x=new Uint8Array(4*e);for(let p=0;p<e;p++)x[4*p]=i[2*p],x[4*p+1]=i[2*p+1],x[4*p+2]=Math.round(255*Math.max(0,Math.min(1,.5+c[p]/(2*Ki)))),x[4*p+3]=f[p];return x}function fa(i,t){let e=(r,c,l,h,d)=>{for(let f=Math.ceil(Zn(l));f<=Zn(h);f++)for(let u=Math.ceil(Jn(r));u<=Jn(c);u++)d(f*mt+u,se+(u+.5)*yt,de+(f+.5)*yt)};e(.9,4.6,-2.8,.1,(r,c,l)=>{let h=.6436*c-.7654*(l+1)-2.23,d=.7654*c+.6436*(l+1);if(d<1.02||d>3)return;let f=Math.min(.67-.33*Ut(d,1.36,2.45)+.035*Math.sin(5.3*d+(h<0?1.2:4))-Math.abs(h),2.95-d);f>-.3&&t(r,Ut(f,-.16,.16),f,0)});let n=i[2],s=0,o=n.reduce((r,[c,l],h)=>h?r+Math.hypot(c-n[h-1][0],l-n[h-1][1]):0,0),a=new Map;for(let r=1;r<n.length;r++){let[c,l]=n[r-1],h=Math.hypot(n[r][0]-c,n[r][1]-l),d=(n[r][0]-c)/h,f=(n[r][1]-l)/h;s+h>o-4.2&&e(Math.min(c,c+h*d)-1.1,Math.max(c,c+h*d)+1.1,Math.min(l,l+h*f)-1.1,Math.max(l,l+h*f)+1.1,(u,m,x)=>{let p=m-c,g=x-l,_=Math.max(0,Math.min(h,p*d+g*f)),R=Math.hypot(p-_*d,g-_*f),b=a.get(u);R<1.1&&!(b&&b[0]<=R)&&a.set(u,[R,s+_,g*d-p*f])}),s+=h}for(let[r,[c,l,h]]of a){let d=Ut(l,o-4,o-3);if(d>0){let f=.37+.03*Math.sin(2.1*l)+.02*Math.sin(5.3*l+(h<0?1:3))-c;t(r,d*Ut(f,-.16,.16),f,d)}}}var tu=(i,t)=>(.245+.055*Math.sin(i*.9+1)+.02*Math.sin(i*2.7))*(1-.54*Ut(i,t-10,t-3.6));function eu(i){let t=new Float32Array(mt*Ot).fill(Xt*Xt),e=new Uint8Array(mt*Ot),n=new Float32Array(mt*Ot).fill(-10),s=new Float32Array(2*mt*Ot);for(let[o,a]of i.entries()){let r=0,c=a.reduce((l,[h,d],f)=>f?l+Math.hypot(h-a[f-1][0],d-a[f-1][1]):0,0);for(let l=1;l<a.length;l++){let[h,d]=a[l-1],f=Math.hypot(a[l][0]-h,a[l][1]-d),u=(a[l][0]-h)/f,m=(a[l][1]-d)/f,x=h+f*u,p=d+f*m,g=[u*u-m*m,2*u*m],_=Math.max(0,Math.floor(Jn(Math.min(h,x)-Xt))),R=Math.min(mt-1,Math.ceil(Jn(Math.max(h,x)+Xt))),b=Math.max(0,Math.floor(Zn(Math.min(d,p)-Xt))),y=Math.min(Ot-1,Math.ceil(Zn(Math.max(d,p)+Xt)));for(let w=b;w<=y;w++)for(let M=_,v=w*mt+_;M<=R;M++,v++){let S=se+(M+.5)*yt-h,A=de+(w+.5)*yt-d,T=Math.max(0,Math.min(f,S*u+A*m)),L=(S-T*u)**2+(A-T*m)**2;if(L<Xt*Xt){let C=((1-L/(Xt*Xt))/(L+.03))**2*(o===1?Ut(r+T,.3,2.8):1);s[2*v]+=C*g[0],s[2*v+1]+=C*g[1]}if(L<t[v]){t[v]=L;let C=r+T;n[v]=o===1&&C>.9?tu(C,c)-Math.hypot(A*u-S*m-Ti(C,1),S*u+A*m-T+Math.max(0,C-c+2.6)):-10}}r+=f}}for(let o=0;o<e.length;o++)(s[2*o]||s[2*o+1])&&(e[o]=Math.round((.5*Math.atan2(s[2*o+1],s[2*o])/Math.PI+1)%1*255));return{ways:e,bench:n}}At();var da=`
#ifndef GARDEN_BRUSH
#define GARDEN_BRUSH
uniform sampler2D uGardenBrush;
#endif
`;At();var Ls=(i,t,e)=>{let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1274126177)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},Ds=(i,t,e)=>{let n=Math.floor(i),s=Math.floor(t),o=i-n,a=t-s,r=o*o*(3-2*o),c=a*a*(3-2*a),l=(h,d,f)=>h+(d-h)*f;return l(l(Ls(n,s,e),Ls(n+1,s,e),r),l(Ls(n,s+1,e),Ls(n+1,s+1,e),r),c)};function Go(i,t){let e=.7*Ds(.16*i+.077*t,.16*t-.077*i,1)+.22*Ds(.61*i-.34*t,.61*t+.34*i,2)+.08*Ds(.9*i+1.25*t,.9*t-1.25*i,3);return[Math.min(1,Math.max(0,(e-.5)*1.8+.5)),Ds(.31*i-.2*t,.31*t+.2*i,4)]}var Ri=[25.7,-.95,3.85],ua=[[24.14,-1.56,.13],[24.47,-1.93,.1],[24.33,-1.27,.08],[24.66,-1.58,.07],[23.93,-1.97,.06],[23.72,.12,.1],[23.9,-.05,.08],[23.5,-.05,.06],[23.92,.31,.05],[25.02,1.02,.09],[24.86,.9,.07],[25.27,.86,.05]],pa={r:Ri[2]+.2+.12+.01,slope:1.7*(1-.62)-.01};function nu(i,t){let e=i-Ri[0],n=t-Ri[1],s=(.8*e+.6*n)/1.9,o=.8*n-.6*e,a=Math.atan2(o,s),r=(u,m,x)=>x*Math.exp(-(((a-u)/m)**2)),c=Ri[2]+.2*Math.sin(7*a+.4)+.12*Math.sin(13*a+2)-r(1.62,.2,1.05)-r(.72,.34,.85)-r(2.8,.22,.8),l=Math.hypot(s,o)-c,h=-1/0;for(let u=0;u<ua.length;u++){let[m,x,p]=ua[u],g=i-m,_=t-x;h=Math.max(h,p*(1+.18*Math.sin(3*Math.atan2(_,g)+2*u))-Math.hypot(g,_))}let d=Math.min(1,r(1.62,.2,1)+r(.72,.34,1)+r(2.8,.22,1)),f=1.7*(1-.62*d);return Math.max(f*l,.75*h)}function Wo(i,t){let e=.866*i+.5*t,n=.866*t-.5*i,s=n+1.5*Math.sin(.13*e+.6)+.5*Math.sin(.41*e+.25*n),o=Math.round(s/8.4),a=Math.abs(s-8.4*o),r=Math.min(1.5,a-1.7-.62*Math.sin(.17*e+2.1*o+.9)),c=i-Ri[0],l=t-Ri[1],h=Math.hypot((.8*c+.6*l)/1.9,.8*l-.6*c)-pa.r;return .5+.5*Math.max(-1.5,h>0&&pa.slope*h>r+1e-6?r:Math.min(r,nu(i,t)))}function qo(i,t){let e=Math.min(1,Math.max(0,(Wo(i,t)-.4)/.2));return e*e*(3-2*e)}var Bt=2.25;function ma(i,t){return .215*(.7+.5*Go(i,t)[0])*(.85+.15*qo(i,t))}var ga=1.02;Fs();var Ns=1.25,jo=.307;At();var su=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],ou=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),$o=new Set(su.filter(i=>!ou.has(i))),ru=[...$o].map(i=>{let t="LOOK_"+i.toUpperCase();return`#ifndef ${t}
#define ${t}
#endif
`}).join("");At();At();var{sin:km,cos:Um,PI:au,abs:zm,min:Om,max:Bm}=Math;var Vm=au*2;var xa=`
float bnHash(vec2 p){ vec3 q=fract(p.xyx*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float bnNoise(vec2 p){ vec2 i=floor(p),u=fract(p); u=u*u*(3.-2.*u); return mix(mix(bnHash(i),bnHash(i+vec2(1.,0.)),u.x),mix(bnHash(i+vec2(0.,1.)),bnHash(i+1.),u.x),u.y); }
`;var{sin:jm,cos:$m,tan:Ym,abs:Km,min:Jm,max:Zm}=Math;var Qm=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([i,t])=>({y:-.1575,z:i,w:t,t:.0605,l:1.0776})),t1=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((i,t)=>({...i,l:1.063-.004*t}));var jt={at:[26.8,-2.3],along:[.789,.615],front:[-.615,.789],feet:[[-.8925,-.208],[.8925,-.208],[-.8925,.514],[.8925,.514]],scuff:{z:.92,along:.62,front:.24}},cu=.45,lu=.66;var Je=i=>i.toFixed(4),va=`
float benchWear(vec2 p){
  vec2 d=p-vec2(${jt.at.map(Je)}); vec2 q=vec2(dot(d,vec2(${jt.along.map(Je)})),dot(d,vec2(${jt.front.map(Je)})));
  float w=0.;${jt.feet.map(([i,t])=>` w=max(w,${Je(cu)}*(1.-smoothstep(.05,.13,length(q-vec2(${Je(i)},${Je(t)})))));`).join("")}
  return max(w,${Je(lu)}*(1.-smoothstep(.35,1.,length(vec2(q.x/${Je(jt.scuff.along)},(q.y-${Je(jt.scuff.z)})/${Je(jt.scuff.front)})))));
}
`;var e1=xa+`

float bnCut(float at,float v){ float w=max(fwidth(v)*.75,.006); return smoothstep(at-w,at+w,v); }
vec3 benchOak(vec4 o,vec4 h,vec3 n,float sun){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz));
  if(id>89.5){

    float rust=smoothstep(.42,.70,bnNoise(vec2(cos(o.z),sin(o.z))*o.y*160.+id*7.)),rim=smoothstep(.0165,.0195,o.y),rr=clamp(o.y/.0185,0.,1.);
    float lit=smoothstep(-.15,.95,dot(normalize(n),normalize(vec3(.45,.80,.35))));
    vec3 c=mix(vec3(.205,.182,.158),vec3(.250,.130,.062),.60*rust); c*=.46+.95*lit;

    vec2 ra=vec2(cos(o.z),sin(o.z))*o.y; float bloom=smoothstep(.52,.70,.6*bnNoise(ra*95.+id*3.)+.4*bnNoise(ra*310.+id)+.20*smoothstep(.60,1.,rr)-.10);
    c=mix(c,vec3(.235,.128,.068)*(.62+.70*lit),bloom*.80);
    return mix(c,vec3(.040,.026,.016),.55*rim);
  }
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0015,.0045,endd),arris=max(h.x-abs(o.y),h.y-abs(o.z)); arris=min(arris,max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));



  float slat_=step(3.5,id)*step(id,6.5);
  vec2 heart=mix(h.xy*vec2((own.x-.5)*2.2,own.y>.5?1.3+own.x:-1.3-own.x),h.xy*vec2((own.x-.5)*1.2,-2.5-.6*own.x),slat_),q=o.yz-heart-.014*vec2(bnNoise(vec2(o.x*1.9+id,1.))-.5,bnNoise(vec2(o.x*1.6,id+4.))-.5);
  float r=length(q),space=(.0125+.0050*own.y)*(1.-.35*slat_),turn=r/space+1.1*bnNoise(vec2(r*55.,id*3.))+.5*bnNoise(vec2(o.x*2.3,r*30.+id)),ring=pow(.5+.5*sin(6.2832*turn),2.2)*(1.-smoothstep(.30,.95,fwidth(turn)));
  float s=o.y+o.z*1.37+id*.37,coarse=smoothstep(.20,.80,bnNoise(vec2(o.x*2.6+id*5.,s*33.))),fibre=bnNoise(vec2(o.x*8.5,s*135.)),broad=bnNoise(vec2(o.x*1.1+id*2.,s*13.)); coarse=mix(coarse,.5,end); fibre=mix(fibre,bnNoise(o.yz*340.+id),end); broad=mix(broad,.6,end);


  float pull=.60*bnNoise(vec2(o.x*.75+id*5.,s*44.))+.40*bnNoise(vec2(o.x*1.9+id*2.,s*104.)),close=1.-smoothstep(.0028,.0095,length(fwidth(o.yz))),grain=.5+.5*sin(6.2832*turn);
  float laid=mix(mix(mix(.62,1.,bnCut(.43,pull)),1.42,bnCut(.58,pull)),1.08,.50*slat_);
  laid=mix(laid,1.06,.34*close*step(id,6.5)*(1.-slat_));
  float cutEnd=mix(mix(.74,1.04,bnCut(.34,grain)),1.26,bnCut(.80,grain)*bnCut(.45,bnNoise(o.yz*38.+id))); laid=mix(laid,cutEnd,end);
  vec3 c=mix(vec3(.098,.0600,.0325),vec3(.152,.0920,.0400),sun),drawn=c*laid*.88*mix(vec3(.96,.98,1.08),vec3(1.05,1.,.92),bnCut(.43,pull));
  c*=.66+.36*coarse+.34*broad; c*=1.-.26*ring*(1.-.4*end)-.05; c*=1.-.30*(1.-end)*(1.-smoothstep(.26,.34,.7*bnNoise(vec2(o.x*1.9+id*2.,s*24.))+.3*bnNoise(vec2(o.x*4.1,s*57.+id))));
  c=mix(c,c*vec3(1.16,.96,.78),smoothstep(.45,.85,bnNoise(vec2(o.x*.9+id*3.,s*7.))));
  c=mix(c,drawn,close);

  float lane=s*31.+.45*bnNoise(vec2(o.x*3.1,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),at=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.34*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-at));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/31.,w=.0017*gone; c*=1.-.80*step(.66,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0006+px*.8,slit))/(1.+px*140.);
  if(end>.01){ vec3 e=c*1.12; float a=atan(q.y,q.x); for(int k=0;k<5;k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=.0014*smoothstep(.0,.05,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-.70*(1.-smoothstep(open_,open_+.0006+px*.7,off))*step(.35,bnNoise(vec2(r*17.,f*9.+id))); } e*=.80+.34*bnNoise(o.yz*210.+id); c=mix(c,mix(e,drawn*min(vec3(1.),e/max(c*1.12,vec3(.0001))),close*.75),end); }

  float open=smoothstep(.30,.85,n.y),silver=mix(smoothstep(.40,.76,fibre*.5+coarse*.5),.85*bnCut(.52,.6*pull+.4*bnNoise(vec2(o.x*1.7+id,s*49.))),close)*(.26+.50*open)*(1.-.60*close);
  c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(1.42,1.34,1.22),silver*.62);


  float sky_=smoothstep(.55,.92,n.y)*(1.-end),gr=dot(c,vec3(.3,.6,.1)),ends_=smoothstep(.35,.90,abs(o.x)/max(h.z,.01));
  vec3 grey=vec3(.372,.352,.318)*(.80+(.26-.12*slat_)*coarse+.06*slat_+.22*(fibre-.5)+.10*(broad-.5))*(1.-.30*ring)*mix(vec3(1.),vec3(.80,.66,.52),1.-bnCut(.40,pull));
  c=mix(c,grey,sky_*(.58+.20*smoothstep(.35,.65,broad)+.14*ends_));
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
  float worn_=0.;
  if(id<3.5){ float place=(1.-smoothstep(.60,.96,abs(o.x)))*(.64+.36*exp(-pow((abs(o.x)-.46)/.22,2.))),board=id>2.5?1.:id>1.5?.78:.46,front=id>2.5?.62+.38*smoothstep(-h.x,h.x*.8,o.y):1.;
    float sat=place*board*front*smoothstep(.55,.90,n.y); worn_=smoothstep(.08,.70,sat);

    float g_=dot(c,vec3(.3,.6,.1)); c=mix(c,mix(c,vec3(g_)*vec3(1.56,1.44,1.24)+vec3(.044,.034,.018),.55),worn_); }


  if(end<.99){ float fr=fract(turn),fw=max(fwidth(turn),1e-4),dm=min(fr,1.-fr)*px/fw*(1.+.5*(bnNoise(vec2(o.x*5.,turn))-.5)),      /* (how far from the ring's edge in metres: a line a millimetre wide however shallow the face cuts the ring; measured in rings, a flat-sawn top had drawn it a finger wide and soft) */
      late=1.-smoothstep(.00045+.00030*slat_,.00045+.00030*slat_+px*.9,dm),keep=(1.-smoothstep(.22,.50,fw))*mix(1.,smoothstep(6.,22.,fw/max(px,1e-6)),slat_);      /* (and on a slat none where its face runs along a ring, the rings spread wide: there a line had drawn the ring's outline, an eye) */
    c*=1.-(.50+.12*slat_)*late*keep*(1.-end)*(1.-.45*worn_);

    float side2=sign(fr-.5)*sign(dot(n,normalize(vec3(.45,.80,.35)))+.2),lip=(1.-smoothstep(.0012,.0012+px*1.2,dm))*(1.-late);
    c*=1.+.16*side2*lip*keep*(1.-end)*(1.-.55*worn_); }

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
`;var Pi=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],ba=[3.215,3.375],Ci=[3.24,3.296],hu=.112;var Se=i=>i.toFixed(4),_a=({foot:i,lean:t})=>`vec2(${Se(i[0])}, ${Se(i[2])}) + vec2(${Se(t[0])}, ${Se(t[1])}) * (p.y - ${Se(i[1])})`,i1=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 p) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${_a(Pi[1])} : ${_a(Pi[0])}); float r = length(d), up = p.y - (second > .5 ? ${Se(Pi[1].ground)} : ${Se(Pi[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${Se(hu)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${Se(ba[0])}, p.y) * step(p.y, ${Se(ba[1])}) * smoothstep(.081, .085, r);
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
  k *= 1. - .42 * exp(-max(${Se(Ci[0])} - p.y, 0.) / .016) * step(p.y, ${Se((Ci[0]+Ci[1])/2)}) - .20 * exp(-max(p.y - ${Se(Ci[1])}, 0.) / .007) * step(${Se((Ci[0]+Ci[1])/2)}, p.y);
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
`;At();Yo();async function Ji(i,t="",e=1/0,n=s=>new Promise(o=>setTimeout(o,1e3*s))){for(let s=2,o=1;;o++,s=Math.min(60,2*s)){try{return await i()}catch(a){if(o>=e)throw a;o===1&&console.warn(`${t||"a file"} did not come, and is asked for again`,a)}await n(s)}}Fs();var fn={x:42.45,z:-12.6},f1={x0:fn.x-4.5,x1:fn.x+9.5,z0:fn.z-12,z1:fn.z+12},ya=Ae.log.len/2,Li={f:.42,r:.32,w:.28},Ko={f:2.6,r:.15,w:.45},Jo=i=>`vec2(${i.f.toFixed(3)}, ${i.r.toFixed(3)})`,d1=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${fn.x.toFixed(3)}, ${fn.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-ya).toFixed(3)}), vec2(0.0, ${ya.toFixed(3)})) - ${(Ae.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Jo(En.creel)}), dKit = length(q - ${Jo(En.kit)});
  float dPath = stationSeg(q, vec2(${Li.f}, 0.0), vec2(${Ko.f}, ${Ko.r})) - ${Ko.w};
  vec2 rug = abs(q - ${Jo(ks)}) - vec2(${ks.halfF}, ${ks.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${Li.f}, ${-Li.r}), vec2(${Li.f}, ${Li.r})) - ${Li.w},
              min(dRug,min(dCreel - ${(Ae.creel.w/2+.02).toFixed(3)}, dKit - ${(Ae.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`;Yo();var fu=[{at:[[4.3,-.45],[5.55,-3.2],[7.4,-6.15],[9.05,-7.55]],half:.42,most:.54},{at:[[9.26,-7.75],[11.4,-7.32],[13.58,-6.88]],half:.5,most:.48},{at:[[23.3,-.45],[25.05,-1.3],[26.15,-1.58]],half:.42,most:.54}],_t=i=>i.toFixed(3),du=([i,t])=>`d_=min(d_,trailSeg(q_,vec2(${_t(i[0])},${_t(i[1])}),vec2(${_t(t[0])},${_t(t[1])})));`,uu=({at:i,half:t,most:e})=>{let n=i.slice(1).map((a,r)=>du([i[r],a])).join(""),s=i[0],o=i[i.length-1];return`  { float d_=1e3;${n} float e_=min(length(p-vec2(${_t(s[0])},${_t(s[1])})),length(p-vec2(${_t(o[0])},${_t(o[1])})));
    float w_=${_t(t)}*(.70+.60*gpNoise(p*.70+17.)); float c_=1.-smoothstep(0.,w_,d_+.06*(gpNoise(p*8.5+3.)-.5));
    w=max(w,${_t(e)}*c_*smoothstep(.05,1.,e_)*(.32+.68*smoothstep(.28,.70,gpNoise(p*.95+11.)+.35*(gpNoise(p*2.8+4.)-.5)))); }`},Ma=va+`
float trailSeg(vec2 p,vec2 a,vec2 b){ vec2 ab=b-a; float t=clamp(dot(p-a,ab)/dot(ab,ab),0.,1.); return length(p-a-ab*t); }
float lawnWear(vec2 p){
  float w=benchWear(p);
  { vec2 d_=p-vec2(${jt.at.map(_t)}), r_=vec2(dot(d_,vec2(${jt.along.map(_t)})),dot(d_,vec2(${jt.front.map(_t)})));
    w=max(w,.50*(1.-smoothstep(.85,2.1,length(vec2(r_.x/${_t(jt.scuff.along)},(r_.y-${_t(jt.scuff.z)})/${_t(jt.scuff.front)}))+.35*(gpNoise(p*3.1+8.)-.5)))); }
  vec2 q_=p+.28*vec2(gpNoise(p*.55+31.)-.5,gpNoise(p*.55+47.)-.5)+.07*vec2(gpNoise(p*2.3+5.)-.5,gpNoise(p*2.3+13.)-.5);
${fu.map(uu).join(`
`)}
  return w;
}
`,Sa=`
float sitBox(vec2 q,vec2 h,float r){ vec2 d=abs(q)-h; return length(max(d,0.))+min(max(d.x,d.y),0.)-r; }
float lawnSit(vec2 p){ float o=0.;
  { vec2 d=p-vec2(${_t(jt.at[0])},${_t(jt.at[1])}); vec2 q=vec2(dot(d,vec2(${_t(jt.along[0])},${_t(jt.along[1])})),dot(d,vec2(${_t(jt.front[0])},${_t(jt.front[1])}))-.17);
    float e=sitBox(q,vec2(.98,.24),.06); if(e<.70)o=max(o,.78*(1.-smoothstep(-.22,.62,e))); }
  { vec2 d=p-vec2(${_t(fn.x)},${_t(fn.z)}); float r=clamp(d.y,${_t(-Ae.log.len/2)},${_t(Ae.log.len/2)}), e=length(vec2(d.x,d.y-r))-${_t(Ae.log.r)};
    if(e<.60)o=max(o,.72*(1.-smoothstep(-.10,.50,e)));
    vec2 c=d-vec2(${_t(En.creel.f)},${_t(En.creel.r)}); e=sitBox(c,vec2(${_t(Ae.creel.w/2-.04)},${_t(Ae.creel.d/2-.04)}),.04); if(e<.45)o=max(o,.62*(1.-smoothstep(-.08,.38,e)));
    c=d-vec2(${_t(En.kit.f)},${_t(En.kit.r)}); e=sitBox(c,vec2(${_t(Ae.kit.w/2-.05)},${_t(Ae.kit.d/2-.05)}),.05); if(e<.50)o=max(o,.62*(1.-smoothstep(-.08,.42,e))); }
${Pi.map(i=>`  { float e=length(p-vec2(${_t(i.foot[0])},${_t(i.foot[2])}))-.055; if(e<.40)o=max(o,.50*(1.-smoothstep(-.02,.34,e))); }`).join(`
`)}
  return o; }
`;var L1=$o.has("ground"),pu=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],mu=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],gu=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function Zo(i){let t=[];for(let e=0;e+1<i.length;e++){let n=i[Math.max(e-1,0)],s=i[e],o=i[e+1],a=i[Math.min(e+2,i.length-1)],r=Math.max(1,Math.ceil(Math.hypot(o[0]-s[0],o[1]-s[1])/.8));for(let c=0;c<r;c++){let l=c/r,h=l*l,d=h*l;t.push([0,1].map(f=>.5*(2*s[f]+(-n[f]+o[f])*l+(2*n[f]-5*s[f]+4*o[f]-a[f])*h+(-n[f]+3*s[f]-3*o[f]+a[f])*d)))}}return t.push(i[i.length-1]),t}var ti=Zo(pu),Us=Zo(gu),zs=Zo(mu);var xu={x:[3.04,6.36],z:[.8,1.62]},vu={x:[.44,1.3],z:[.8,1.35]},Aa=({x:i,z:t})=>`min(min(h_.x-(${i[0].toFixed(2)}),${i[1].toFixed(2)}-h_.x),min(${t[1].toFixed(2)}-h_.y,h_.y-${(t[0]-.4).toFixed(2)}))`,D1=da+`
#define WALK_REACH ${(2*Ki).toFixed(3)}
uniform vec2 uTreeFoot; uniform vec4 uStoneFrame; uniform vec2 uStoneHalf;
uniform sampler2D uGround; uniform vec4 uGroundBox; uniform float uLateSun,uHourAt;
${Is}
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


float bedLine(vec2 p){ vec2 h_=vec2(.6436*p.x-.7654*(p.y+1.),.7654*p.x+.6436*(p.y+1.)); return max(${Aa(xu)},${Aa(vu)})-(.08+.05*(gpNoise(h_*4.7+19.)-.5)+.025*(gpNoise(h_*13.+3.)-.5)); }
float bedBand(vec2 p,float b){ return b-(.13+.05*(gpNoise(p*9.3+27.)-.5)); }
vec3 bedEarth(vec3 c,vec2 p){ float b_=bedLine(p); if(b_<-.05)return c;
  float l_=dot(c,vec3(.2126,.7152,.0722)), cr_=gpNoise(p*52.+5.)*.6+.4*gpNoise(p*130.+9.), cl_=smoothstep(.58,.78,gpNoise(p*27.+41.))*gpNoise(p*71.+2.);
  float in_=smoothstep(-.026,.006,b_+.022*(cr_-.5))*(1.-.40*smoothstep(-.012,.04,bedBand(p,b_)+.02*(cr_-.5)));
  return mix(c,l_*vec3(1.36,.88,.58)*(.40+.52*cr_)*(1.+1.1*cl_),in_); }
${Ma}${Sa}#ifndef TURF_VIBE
#define TURF_VIBE 1.
#endif




float turfMassFrom(float here,vec2 p,float soft){
  vec2 q=vec2(.80*p.x+.60*p.y,.80*p.y-.60*p.x);
  float v=here+.15*(gpNoise(q*vec2(1.1,2.3))-.5)+.09*(gpNoise(q*vec2(4.1,8.3)+3.)-.5);


  float crown_=1.-smoothstep(3.9,6.8,distance(p,vec2(25.7,-.95))), wide_=soft+.26*(1.-crown_);
  return 1.-(1.-smoothstep(.5-wide_,.5+wide_,v))*mix(.26,.94,crown_)*(1.-.62*uLateSun);
}
float turfMass(vec2 p,float soft){ return turfMassFrom(texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw).a,p,soft); }

float turfAloft(vec2 p,float y){ vec2 out_=max(abs(cameraPosition.xz-uGroundBox.xy-.5*uGroundBox.zw)-.5*uGroundBox.zw,0.); float eye=cameraPosition.y-texture2D(uTurf,(cameraPosition.xz-uGroundBox.xy)/uGroundBox.zw).r, r=(cameraPosition.y-y)/max(distance(cameraPosition,vec3(p.x,y,p.y)),.01); return smoothstep(1.85,4.2,eye)*mix(mix(.30,1.,smoothstep(4.2,8.5,eye)),1.,smoothstep(.25,.80,r))*mix(1.,mix(.78,1.,smoothstep(4.2,7.5,eye)),smoothstep(.55,.95,r))*(1.-smoothstep(8.,40.,length(out_))); }


uniform sampler2D uSodTile;
vec2 sod(vec2 p,float w){


  float leaf_=1.-smoothstep(.009,.032,w), dabs_=smoothstep(.007,.016,w)*(1.-smoothstep(.026,.10,w)), lod=log2(max(w,1e-5)*${(.52*1024/Ns).toFixed(1)}); vec2 got=vec2(0.);
  if(leaf_>.01){
    vec3 a=textureLod(uSodTile,vec2(${Math.sin(Bt).toFixed(4)}*p.x-(${Math.cos(Bt).toFixed(4)})*p.y,${Math.cos(Bt).toFixed(4)}*p.x+${Math.sin(Bt).toFixed(4)}*p.y)/${Ns.toFixed(2)},lod).rgb;
    got=leaf_*(a.rb-vec2(${jo.toFixed(3)},.5));
  }
  if(dabs_>.01){ float bend=gpNoise(p*.31+4.), some=smoothstep(.26,.60,gpNoise(p*.62+vec2(23.,7.))); vec2 b=p+1.9*(bend-.5)*vec2(${Math.sin(Bt+.3).toFixed(4)},${(-Math.cos(Bt+.3)).toFixed(4)});
    got.x+=.80*dabs_*(.35+.65*some)*(textureLod(uSodTile,vec2(${Math.sin(Bt+.3).toFixed(4)}*b.x-(${Math.cos(Bt+.3).toFixed(4)})*b.y,${Math.cos(Bt+.3).toFixed(4)}*b.x+${Math.sin(Bt+.3).toFixed(4)}*b.y)/${(Ns*4.3).toFixed(2)}+.11,lod-2.1).r-${jo.toFixed(3)}); }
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

float duskLoose(vec2 p){ return smoothstep(.27,.55,gpNoise(vec2(dot(p,vec2(${Math.cos(Bt).toFixed(3)},${Math.sin(Bt).toFixed(3)}))*.55,dot(p,vec2(${(-Math.sin(Bt)).toFixed(3)},${Math.cos(Bt).toFixed(3)}))*1.35)+27.)); }
vec3 sodDusk(vec2 p,vec3 c){ float dusk_=atDusk(uHourAt); if(dusk_<.003||c.g<c.r)return c; float l=dot(c,vec3(.2126,.7152,.0722)), loose=duskLoose(p), deep_=1.-smoothstep(.05,.20,l);
  return mix(c*(1.+dusk_*deep_*(.72+.55*loose)*smoothstep(.008,.034,l)),vec3(.34,.33,.44)*(.35+3.*l),.26*dusk_*loose*smoothstep(.040,.085,l)*deep_); }
vec3 turfAir(vec2 p,float m){ float rim=smoothstep(.42,.92,length((p-vec2(14.,-1.))*vec2(.0357,.0588)))*(1.-.75*fullNight(uHourAt)); return mix(mix(vec3(.93,.945,.90),vec3(1.,.97,.86),greenSun(p)),mix(mix(vec3(1.34,1.34,1.72),vec3(1.12,1.08,1.16),greenSun(p)),mix(vec3(.96,1.03,1.48),vec3(.94,.96,.96),greenSun(p)),m),rim); }
#ifndef TURF_THIN
#define TURF_THIN 0.
#endif

vec2 bankLie(vec2 p){ vec2 e=(p-vec2(14.,-1.))*vec2(.0357,.0588); vec2 q=vec2(atan(e.y,e.x),length(e))*22.; q=vec2(q.x-.35*q.y,1.45*q.y); return vec2(${Math.sin(Bt).toFixed(4)}*q.x+(${Math.cos(Bt).toFixed(4)})*q.y,${Math.sin(Bt).toFixed(4)}*q.y-(${Math.cos(Bt).toFixed(4)})*q.x); }
float walkEdge(vec2 p);
vec3 turfMasses(vec3 c,vec2 p,float worn,float w,vec4 lawn){
  float k=(1.-smoothstep(.55,.90,worn))*(1.-smoothstep(.55,1.9,w))*(1.-smoothstep(58.,86.,distance(cameraPosition.xz,p))); if(k<.01)return c;
  float m=turfMassFrom(lawn.a,p,.045+.16*min(w,1.)); float day_=greenSun(p); m=mix(m,1.,.82*day_);


  float close_=1.-smoothstep(.007,.017,w), edge_=TURF_THIN*smoothstep(.62,.78,length((p-vec2(14.,-1.))*vec2(.0357,.0588)))*(1.-smoothstep(.60,.80,abs(dot(normalize(p-vec2(14.,-1.)+1e-4),vec2(${Math.cos(Bt).toFixed(4)},${Math.sin(Bt).toFixed(4)}))))); vec2 leaf=vec2(0.);
  if(edge_<.99)leaf=sod(p,w); if(edge_>.01)leaf=mix(leaf,sod(bankLie(p),w),edge_); leaf.x*=1.-mix(.55,.78,TURF_THIN)*close_;
  leaf.x*=1.-.80*turfAloft(p,lawn.r);

  leaf.x*=1.+mix(1.25,.62,close_)*day_;
  leaf.x*=1.-.72*standing(p)*smoothstep(.10,.50,lawn.g)*(1.-smoothstep(.45,.80,worn))*(1.-smoothstep(.10,.34,w));
  leaf.x*=1.-.50*smoothstep(-.80,-.30,walkEdge(p)+.10*(gpNoise(p*3.1+41.)-.5));
  vec3 brush=1.+leaf.x*mix(vec3(1.55,1.30,.92),vec3(1.75,1.35,.70),m)+leaf.y*vec3(.10,.02,-.10);
  return c*mix(vec3(1.),mix(vec3(.33,.53,.50),vec3(1.33,1.39,.88)*mix(1.,.77,day_),m)*turfSecond(p,m)*turfAir(p,m)*max(brush,.12),k);
}
vec3 turfDepth(vec3 c,vec2 p,float worn,float pixel){
  vec4 lawn=texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw);
  float aloft_=turfAloft(p,lawn.r);
  float sod_=smoothstep(-.34,-.06,walkEdge(p)); worn*=sod_;
  c=poolSun(c,greenSun(p)*(1.-smoothstep(.10,.40,worn)));
  c=turfMasses(c,p,worn,pixel,lawn);
  float under=.90*smoothstep(-.45,.25,lawn.g)*smoothstep(.045,.20,lawn.r)*mix(1.-smoothstep(3.,13.,distance(cameraPosition.xz,p)),1.,.84*(1.-smoothstep(.045,.160,pixel)))*(1.-.72*smoothstep(.06,.34,worn))*(1.-.65*aloft_);
  c*=mix(vec3(1.),mix(mix(vec3(.46,.54,.50),vec3(.38,.47,.45),TURF_THIN),vec3(.58,.63,.60),smoothstep(.004,.010,pixel)),(1.-.72*smoothstep(.50,.80,length((p-vec2(14.,-1.))*vec2(.0357,.0588))))*standing(p)*mix(.85,1.,TURF_THIN)*smoothstep(-.12,.08,lawn.g)*(1.-smoothstep(.0095,.026,pixel))*(1.-smoothstep(.02,.20,worn))*(1.-aloft_));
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
`;At();At();At();var Pa="4a172213",$e={value:null},Zi=12,_u=["D","L","1","2","3"],Vs=255,yu=16,Bs=new O(.84,.242,.485).normalize();function wu(i,t){let e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=([a,r])=>new Uint8Array(t,4+e+a,r),o={};for(let[a,r]of Object.entries(n)){let c=new Uint8Array(r.count*Zi);i.decodeVertexBuffer(c,r.count,Zi,s(r.at));let l=new DataView(c.buffer),h=new Float32Array(r.count*3),d=[];for(let u=0;u<r.count;u++){for(let x=0;x<3;x++)h[u*3+x]=r.box[x][0]+l.getUint16(u*Zi+2*x,!0)/65535*r.box[x][1];let m=c.subarray(u*Zi+6,u*Zi+12);d.push([m[0]/254,m[1]/254,m[2]===Vs?Vs:m[2]/254,m[3],m[4],m[5]])}let f={};for(let u of _u){let m=r.levels[u+"n"];if(!m){f[u]=new Uint16Array(0);continue}let x=new Uint8Array(m*2);i.decodeIndexBuffer(x,m,2,s(r.levels[u])),f[u]=new Uint16Array(x.buffer)}(o[r.kind]??=[]).push({name:a,pos:h,paint:d,levels:f,groups:r.groups.map(u=>new O(...u))})}return o}var Mu=i=>{let t=new O(1,0,0).addScaledVector(i,-i.x);return t.lengthSq()<1e-4&&t.set(0,0,1).addScaledVector(i,-i.z),t.normalize(),[t,i.clone().cross(t)]};function Tn({put:i,faces:t},e,n,s,o,{joint:a,flex:r,own:c,light:l,turn:h,stretch:d=1,tone:f=null,levels:u=null}){let[m,x]=Mu(s),p=m.clone().multiplyScalar(Math.cos(h)).addScaledVector(x,Math.sin(h)),g=p.clone().cross(s);La({put:i,faces:t},e,(_,R,b)=>n.clone().addScaledVector(p,_*o).addScaledVector(s,R*o*d).addScaledVector(g,b*o),(_,R)=>p.clone().multiplyScalar(_).addScaledVector(g,R),_=>f(p.clone().multiplyScalar(_.x).addScaledVector(s,_.y).addScaledVector(g,_.z)),()=>({joint:a,flex:r,own:c}),u??[l?"L":"D","1","2","3"])}function Di({put:i,faces:t},e,n,s,o,a,r,c,l,h,d=null,f=null){let u=new O(0,1,0).cross(s);La({put:i,faces:t},e,(m,x,p)=>n.clone().addScaledVector(s,p*o).addScaledVector(u,m*r).setY(n.y+x*a),null,()=>c,f??(m=>({joint:null,own:l,flex:.35*m})),d??(h?["D","1","2"]:["D","1"]))}function La({put:i,faces:t},e,n,s,o,a,r){let c=new Int32Array(e.pos.length/3).fill(-1),l=e.pos,h=d=>{if(c[d]>=0)return c[d];let[f,u,m,x,p,g]=e.paint[d],_=l[3*d],R=l[3*d+1],b=l[3*d+2],y=m;if(y===Vs){let M=s?.(_,b);y=M&&M.lengthSq()>1e-8?.5+.5*M.normalize().dot(Bs):.5}let w={...a(u),u:f,t:u,side:y,form:x,tint:p===Vs?o(g!==255?e.groups[g]:null):p};return c[d]=i(n(_,R,b),w)};r.forEach((d,f)=>{let u=t[f===0?0:+d];for(let m of e.levels[d])u.push(h(m))})}var Da=(i,t,e,n)=>s=>{let o=t.dot(Bs)*.55-s.dot(Bs)*e*.55+s.dot(Bs)*.3+.3*(n()-.5);return yu+i*4+(o>.2?0:o>-.1?1:2)};async function Hs(i="./flowers/",t=Pa){try{let{MeshoptDecoder:e}=await Ji(()=>Promise.resolve().then(()=>(Ta(),Ea)),"the meadow heads' reader"),n=typeof WebAssembly=="object"&&e.supported?e:(await Ji(()=>Promise.resolve().then(()=>(Ca(),Ra)),"the meadow heads' reader")).MeshoptDecoder,s=await Ji(()=>fetch(i+"heads.bin?v="+t).then(o=>{if(!o.ok)throw new Error("heads.bin "+o.status);return o.arrayBuffer()}),"the meadow heads");await n.ready,$e.value=wu(n,s)}catch(e){console.warn("the meadow's heads stay as they were drawn:",e)}return $e.value}typeof window<"u"&&typeof fetch=="function"&&!/[?&]heads=0/.test(location.search)&&await Hs();var{sin:Dt,cos:Ht,min:ts,max:Gs,sqrt:Su,abs:Qo,PI:Rn,round:tr}=Math,Jt=2*Rn,Ii=i=>ts(1,Gs(0,i)),ke=(i,t,e)=>i+(t-i)*e,Au=0,Ce=1,oe=2,Cn=3,Ue=4,Ze=5,Ye=6,er=7,Eu=10,Ws=.25,ve=new O(.84,.242,.485).normalize(),Tu=new O(0,1,0),Nt=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Vt=(i,t,e,n,s,o,a)=>i.clone().addScaledVector(t,e).addScaledVector(n,s).addScaledVector(o,a),ei=i=>{let t=new O(0,1,0).addScaledVector(i,-i.y);return t.lengthSq()<1e-4&&t.set(1,0,0).addScaledVector(i,-i.x),t.normalize(),[t,i.clone().cross(t)]};function Ia(i,t,e=!1){let n=(v,...S)=>{for(let A of v)t[A].push(...S)};function s(v,S,A,T,L,C,D,E,I){let P=S.clone().cross(A),F=(I()-.5)*.3,N=(z,k,V,j)=>i(Vt(v,A,T*z,P,L*k,S,T*(C*z-D*z*z)+(V?-.1*L:.05*L*Qo(k))),{...E,u:V||(e?.085:0),t:z,side:j}),U=N(.1,0,1,.5),B=N(.78,-1,0,0),G=N(.945,-.62+F,0,.12),H=N(.975,.52+F,0,.84),W=N(.83,.98,0,1);if(!e){let z=N(.64,.03,1,.5),k=N(1.02,-.06+1.4*F,0,.5);n([0],z,U,B,z,B,G,z,G,k,z,k,H,z,H,W,z,W,U)}return n(e?[0]:[1],U,B,G,U,G,H,U,H,W),e&&n([1],U,B,H,U,H,W),[G,H]}function o(v,S,A,{form:T=Ce,petals:L=12,tint:C=0,joint:D,flex:E,own:I,rand:P,droop:F=.4,heart:N=.36,lift:U=T===Cn?.34:.16}){let[B,G]=ei(S),H={form:T,joint:D,flex:E,own:I},W=[],z=P()*Jt,k=$=>{let tt=S.dot(ve)*.55+$.dot(ve)*.75+.42*(P()-.5);return tt>.3?0:tt>-.16?1:2};for(let $=0;$<L;$++){let tt=z+($+.34*(P()-.5))/L*Jt,q=B.clone().multiplyScalar(Ht(tt)).addScaledVector(G,Dt(tt)),Z=A*(.82+.22*P()),st=A*Dt(Rn/L)*(T===Cn?.92:.84)*(.84+.24*P());W.push(s(v,S,q,Z,st,U,F*(.55+.9*P()),{...H,tint:C*3+k(q)},P))}let V=i(v.clone().addScaledVector(S,.02*A),{...H,tint:C*3+1,u:1,t:.45,side:.5}),j=L>9?2:1;for(let $=0;$<L;$+=j)n([2],V,W[$][0],W[($+j)%L][0]);let K=[0,.25,.5,.75].map($=>W[tr(L*$)][0]);n([3],K[0],K[1],K[2],K[0],K[2],K[3]),c(v,S,B,G,A,N,z,H,P),l(v,S,B,G,A*.24,A*.34,H)}function a(v,S,A,{joint:T,flex:L,own:C,rand:D,heart:E=.34,day:I=()=>1,shut:P=0}){let[F,N]=ei(S),U=e?8:12,B={form:Ce,tint:16,joint:T,flex:L,own:C},G=D()*Jt,H=(V,j)=>i(V,{...B,...j,u:I(V)}),W=H(v.clone().addScaledVector(S,.05*A),{t:.5,side:.5}),z=[];for(let V=0;V<U;V++){let j=V/U*Jt,K=Ht(j),$=Dt(j),tt=F.clone().multiplyScalar(K).addScaledVector(N,$),q=1.09/Ht(Rn/U);z.push(H(Vt(v,tt,A*q*(1-.4*P),S,A*(.8*P-(1-P)*(.2+.17*Dt(j*2+G)+.12*(D()-.5))),N,0),{t:.5+.5*$*q/1.19,side:.5+.5*K*q/1.19}))}for(let V=0;V<U;V++)n([0],W,z[V],z[(V+1)%U]);let k=U/4;for(let V=0;V<4;V++)n([1],W,z[V*k],z[V*k+k/2|0],W,z[V*k+k/2|0],z[(V+1)*k%U]);n([2,3],z[0],z[k],z[2*k],z[0],z[2*k],z[3*k]),c(v,S,F,N,A,E,G,B,D,9),l(v,S,F,N,A*.24,A*.34,B)}function r(v,S,A,{joint:T,flex:L,own:C,rand:D}){let E=$e.value?.geranium,I=E?.[Math.floor(C*7.31*E.length)%E.length],P=!I;I&&Tn({put:i,faces:t},I,v,S.clone().lerp(Tu,.6).normalize(),A,{joint:T,flex:L,own:C,light:!1,turn:C*41.3,levels:["D"],tone:B=>{let G=B?B.normalize().dot(ve):0;return G>-.3?22:G>-.7?23:24}});let F=e?8:12,N={form:Ce,tint:17,joint:T,flex:L,own:C},U=D()*Jt;for(let B of[S,S.clone().negate()]){let[G,H]=ei(B),W=i(v.clone().addScaledVector(B,(B===S?.6:.34)*A),{...N,u:1,t:.5,side:.5}),z=(K,$)=>Array.from({length:F},(tt,q)=>{let Z=U+q/F*Jt,st=Ht(Z),at=Dt(Z),dt=K/1.19*.5;return i(Vt(v,G,A*K*st,H,A*K*at,B,A*$),{...N,u:0,t:.5+dt*at,side:.5+dt*st})}),k=z(P?1.12:.96,-.04),V=e?null:z(.62,B===S?.42:.24);for(let K=0;K<F;K++){let $=(K+1)%F;P&&(V?n([0],W,V[K],V[$],V[K],k[K],k[$],V[K],k[$],V[$]):n([0],W,k[K],k[$]))}let j=F/4;for(let K=0;K<4;K++)n([1,2],W,k[K*j],k[(K+1)*j%F]);B===S&&n([3],k[0],k[j],k[2*j],k[0],k[2*j],k[3*j])}}function c(v,S,A,T,L,C,D,E,I,P=6,F=0){let N={...E,form:Ue,tint:F},U=e?P:8,B=L*C,G=B*.7,H=ve.clone().addScaledVector(S,-S.dot(ve)).normalize(),W=[],z=i(Vt(v,S,G*(e?.8:1.02),A,0,T,0),{...N,u:1,t:1,side:.62});for(let[j,K,$]of e?[[1,.26,0]]:[[1,.1,0],[.7,.8,.72]]){let tt=[];W.push(tt);for(let q=0;q<U;q++){let Z=D+(q+(j<1?.5:0))/U*Jt,st=A.clone().multiplyScalar(Ht(Z)).addScaledVector(T,Dt(Z));tt.push(i(Vt(v,st,B*j*(.94+.12*I()),S,G*K,T,0),{...N,u:.5+.5*Ht(Z),t:$,side:.5+.5*st.dot(H)}))}}let[k,V]=W;for(let j=0;j<U;j++){let K=k[j],$=k[(j+1)%U];if(e)n([0],z,K,$);else{let tt=V[j],q=V[(j+U-1)%U];n([0],K,$,tt,K,tt,q,z,q,tt)}}for(let j=0;j<U;j+=2)n([1],z,k[j],k[(j+2)%U]);n([2],k[0],k[U>>2],k[U>>1],k[0],k[U>>1],k[3*U>>2])}function l(v,S,A,T,L,C,D){let E={...D,form:Ye,tint:0},I=i(v.clone().addScaledVector(S,-C),{...E,u:1,t:0,side:.5}),P=[];for(let F=0;F<5;F++){let N=F/5*Jt;P.push(i(Vt(v,A,L*Ht(N),T,L*Dt(N),S,-.02*L),{...E,u:0,t:1,side:F%2}))}for(let F=0;F<5;F++)n([0],I,P[F],P[(F+1)%5]);n([1],I,P[0],P[2],I,P[2],P[4])}function h(v,S,A,{tint:T=0,joint:L,flex:C,own:D,rand:E,lobes:I=4}){let[P,F]=ei(S),N={form:oe,joint:L,flex:C,own:D,tint:T},U=E()*Jt,B=[],G=e&&T<3?3:4,H=I*G,W=i(v.clone().addScaledVector(S,-.34*A),{...N,u:1,t:0,side:.5});for(let k=0;k<H;k++){let V=k/H*I,j=Math.floor(V),K=V-j,$=U+V/I*Jt,tt=A*[1,.86,1.1,.92][j%4]*ke(.7,1,Gs(0,Dt(Rn*K))**.5),q=P.clone().multiplyScalar(Ht($)).addScaledVector(F,Dt($));B.push(i(Vt(v,q,tt,S,A*(.16+.3*Dt(Rn*K))-.2*tt*(j===2?1:0),F,0),{...N,u:0,t:1,side:.5+.5*q.dot(ve)}))}for(let k=0;k<H;k++)n([0],W,B[k],B[(k+1)%H]);let z=[0,1,2,3,4,5].map(k=>B[tr(k*H/6)%H]);for(let k=0;k<6;k++)n([1],W,z[k],z[(k+1)%6]);n([2],z[0],z[2],z[4],z[0],z[4],z[5]),n([3],z[0],z[2],z[4])}function d(v,S,A,{joint:T,flex:L,own:C,rand:D,day:E=()=>1}){let[I,P]=ei(S),F={form:oe,tint:6,joint:T,flex:L,own:C},N=D()*Jt,U=(z,k)=>i(z,{...F,...k,u:E(z)}),B=6,G=1.09/Ht(Rn/B),H=U(v.clone().addScaledVector(S,-.16*A),{t:.5,side:.5}),W=[];for(let z=0;z<B;z++){let k=N+z/B*Jt,V=Ht(k),j=Dt(k);W.push(U(Vt(v,I,A*G*V,P,A*G*j,S,A*(.1+.16*(D()-.5))),{t:.5+.5*j*G/1.19,side:.5+.5*V*G/1.19}))}for(let z=0;z<B;z++)n([0],H,W[z],W[(z+1)%B]);n([1],W[0],W[1],W[3],W[1],W[2],W[3],W[0],W[3],W[4],W[0],W[4],W[5]),n([2],W[0],W[2],W[4],W[0],W[4],W[5]),n([3],W[0],W[2],W[4])}function f(v,S,A,{form:T=Ce,tint:L=0,joint:C,flex:D,own:E}){let[I,P]=ei(S),F=(z,k,V,j,K)=>[0,1,2].map($=>{let tt=$/3*Jt;return i(Vt(v,I,V*Ht(tt),P,V*Dt(tt),S,k),{form:z,tint:K,joint:C,flex:D,own:E,u:.5*($%2),t:j,side:$/2})}),N=L*3+1,U=i(v.clone(),{form:Ye,tint:0,joint:C,flex:D,own:E,u:1,t:0,side:.5}),B=F(Ye,.9*A,.52*A,1,0),G=F(T,.8*A,.46*A,.3,N),H=F(T,1.7*A,.4*A,.9,N),W=i(v.clone().addScaledVector(S,2.25*A),{form:T,tint:N,joint:C,flex:D,own:E,u:.2,t:1,side:.5});for(let z=0;z<3;z++){let k=(z+1)%3;n([0],U,B[z],B[k],G[z],G[k],H[k],G[z],H[k],H[z],H[z],H[k],W)}n([1],U,B[0],B[1],G[0],G[1],W),n([2],G[0],G[1],W)}function u(v,S,A,T,{flex:L,rand:C,joint:D=v,own:E=0,bend:I=.55,belly:P=.42,fold:F=.34,mixes:N=[0,1,2,0,1,2,3],face:U=null}){let B=new O(S.x,0,S.z);B.lengthSq()<1e-6&&B.set(.7,0,.7),B.normalize();let G=new O(0,1,0).cross(B).normalize(),H=[],W=e?[.24,.62]:[.2,P+.04,.66,.85],z=(C()-.5)*.5,k={form:Ze,joint:D,flex:L,own:E},V=Y=>v.clone().addScaledVector(S,A*Y).addScaledVector(B,A*.1*I*Y*Y).add(new O(0,-A*I*Y*Y*Y,0)),j=Y=>T*Dt(Rn*Y**(Math.log(.5)/Math.log(P)))**.85,K=Y=>{let J=V(ts(1,Y+.05)).sub(V(Gs(0,Y-.05))).normalize(),et=J.clone().cross(G).negate();return(U?et.dot(U)<0:et.y<0)&&et.negate(),et.addScaledVector(G,z).normalize()},$=[-1,1].map(Y=>K(.5).addScaledVector(G,-Y*F*1.5).normalize().dot(ve)),tt=($[0]>$[1]?0:1)+2*N[Math.floor(C()*N.length)],q=(Y,J,et,nt)=>i(Y,{...k,tint:tt,u:J,t:et,side:nt}),Z=q(v,1,0,.5),st=q(V(1),.55,1,.5);e||C();for(let Y of W){let J=V(Y),et=K(Y),nt=j(Y)*(.93+.14*C()),pt=G.clone().addScaledVector(et,-G.dot(et)).normalize();H.push([q(Vt(J,pt,-nt,et,nt*F,S,0),0,Y,0),q(J,1,Y,.5),q(Vt(J,pt,nt,et,nt*F,S,0),0,Y,1)])}let[at,...dt]=H,ct=H.at(-1);n([0],Z,at[0],at[1],Z,at[1],at[2]);let it=at;for(let Y of dt)n([0],it[0],Y[0],Y[1],it[0],Y[1],it[1],it[1],Y[1],Y[2],it[1],Y[2],it[2]),it=Y;n([0],ct[0],st,ct[1],ct[1],st,ct[2]);let Q=H[e?0:1];n([1],Z,Q[0],Q[1],Z,Q[1],Q[2],Q[0],st,Q[1],Q[1],st,Q[2]),n([2],Z,Q[0],st,Z,st,Q[2]),n([3],Z,Q[0],st)}let m=(v,S,A,T)=>{S!==A&&A!==T&&S!==T&&n(v,S,A,T)},x=(v,S,A)=>{let T=0,L=0;for(;T<S.length-1||L<A.length-1;)L===A.length-1||T<S.length-1&&S[T+1][1]<=A[L+1][1]?(m(v,S[T][0],S[T+1][0],A[L][0]),T++):(m(v,S[T][0],A[L+1][0],A[L][0]),L++)},p=[[.34,-.2],[1.098,-.1],[1.098,.2],[1.098,.5],[.5,.93]],g=[[.34,-.2],[1.098,-.1],[1.098,.5],[.5,.93]];function _(v,S,A,T,{flex:L,rand:C,joint:D=v,own:E=0,bend:I=.3,cup:P=.24,mixes:F=[0,1,2],face:N=null,plain:U=!1,day:B=1,kin:G=0}){let H=new O(S.x,0,S.z);H.lengthSq()<1e-6&&H.set(.7,0,.7),H.normalize();let W=e||U,z=W?g:p,k=C()*Jt,V=(C()-.5)*.7,j=Y=>v.clone().addScaledVector(S,A*Y).addScaledVector(H,A*.1*I*Y*Qo(Y)).add(new O(0,-A*I*Gs(0,Y)**2.4,0)),K=j(.7).sub(j(.2)).normalize(),$=(N||new O(0,1,0)).clone();$.addScaledVector(K,-$.dot(K)).normalize().addScaledVector(K.clone().cross($),V).normalize();let tt=$.clone().cross(K).normalize(),q=16+(Vt($,tt,.8,$,0,$,0).dot(ve)>Vt($,tt,-.8,$,0,$,0).dot(ve)?0:1)+2*F[Math.floor(C()*F.length)],Z={form:Ze,tint:q,joint:D,flex:L,own:E,kin:G},st=(Y,J)=>i(Vt(j(J),tt,Y*T,$,T*(P*Y*Y+.075*Dt(J*8+k+2*Y)*Qo(Y)),S,0),{...Z,u:B,t:(J+.2)/1.25,side:.5+.455*Y}),at=st(0,0),dt=st(0,1.05),ct=(W?[.45]:[.3,.64]).map(Y=>[st(0,Y),Y]),it=[-1,1].map(Y=>z.map(([J,et])=>[st(Y*J,et),et]));for(let Y=W?10:18;Y--;)C();W||(C(),C());let Q=tt.clone().cross(S).dot($)>0;it.forEach((Y,J)=>{let et=Y.length-1,nt=[[at,-.3],...ct,[dt,1.05]],pt=ut=>[[at,-.3],...ut,[dt,1.05]],ot=(ut,ft,lt)=>J>0===Q?x(ut,ft,lt):x(ut,lt,ft);ot([0],pt(Y),nt);let ht=[[at,-.3],[dt,1.05]];ot([1],pt(W?Y:[Y[0],Y[1],Y[3],Y[4]]),ht),ot([2],pt(e?[Y[et-1]]:[Y[1],Y[et-1]]),ht),U||ot([3],pt([Y[et-1]]),ht)})}let R=[[1.02,.16],[1.09,.42],[1.09,.74],[.76,1.05]],b=[[1.02,.16],[1.09,.72],[.76,1.05]];function y(v,S,A,{tint:T,petals:L=6,open:C=.6,joint:D,flex:E,own:I,rand:P}){let[F,N]=ei(S),U={form:Cn,joint:D,flex:E,own:I},B=P()*Jt,G=[],H=ke(.82,.46,C),W=ke(.8,.96,C),z=Rn/L*1.34;for(let $=0;$<L;$++){let tt=B+($+.22*(P()-.5))/L*Jt,q=.9+.18*P(),Z=P()*Jt,st=F.clone().multiplyScalar(Ht(tt)).addScaledVector(N,Dt(tt)),at=S.dot(ve)*.55-st.dot(ve)*H+st.dot(ve)*.35+.34*(P()-.5),dt={...U,tint:16+T*3+(at>.26?0:at>-.1?1:2)},ct=(ft,lt,St)=>{let me=tt+ft*z*(1-.1*lt),De=F.clone().multiplyScalar(Ht(me)).addScaledVector(N,Dt(me)),Ie=A*W*q*lt;return i(Vt(v,De,Ie,S,A*(H*lt*lt+.075*ft*Ii(lt*1.6)+.045*Dt(ft*5+Z)*lt-.1*Ii(lt-.8)),N,0),{...dt,u:St,t:lt/1.1,side:.5+.455*ft})},it=e?b:R,Q=ct(0,.05,1),Y=ft=>it.map(([lt,St])=>[ct(ft*lt,St,0),St]),J=Y(-1),et=Y(1),nt=[ct(0,1.08,0),1.2],pt=e?[]:[[ct(.02,.62,1),.62]],ot=[Q,0],ht=[ot,...pt,nt];x([0],[ot,...et,nt],ht),x([0],ht,[ot,...J,nt]);for(let ft=e?12:24;ft--;)P();let ut=e?[0,1,2]:[0,2,3];x([1],[ot,...ut.map(ft=>et[ft]),nt],[ot,nt]),x([1],[ot,nt],[ot,...ut.map(ft=>J[ft]),nt]),G.push([J[ut.at(-2)][0],et[ut.at(-2)][0],nt[0]])}let k=i(v.clone().addScaledVector(S,.02*A),{...U,tint:16+T*3+1,u:1,t:.4,side:.5});for(let[$,tt,q]of G)n([2],k,$,tt,$,q,tt);let V=[0,.25,.5,.75].map($=>G[tr(L*$)%L][2]);n([3],V[0],V[1],V[2],V[0],V[2],V[3]),c(v.clone().addScaledVector(S,.05*A),S,F,N,A,.215,B,U,P,6,1);let j=e?7:15,K={...U,form:Ue,tint:1,u:1};for(let $=0;$<j;$++){let tt=B+($+.5*P())/j*Jt,q=F.clone().multiplyScalar(Ht(tt)).addScaledVector(N,Dt(tt)),Z=S.clone().cross(q),st=A*(.31+.085*($%2)+.03*P()),at=A*(e?.04:.03),dt=Vt(v,q,st,S,A*.17,q,0),ct={...K,t:1,side:P()<.3?.2:.8};n([0],i(Vt(dt,q,-at,Z,0,q,0),ct),i(Vt(dt,Z,at,q,.5*at,q,0),ct),i(Vt(dt,Z,-at,q,.5*at,q,0),ct))}l(v,S,F,N,A*.2,A*.26,U)}function w(v,S,A,T,{flex:L,rand:C,own:D=0,over:E=.9,mixes:I=[1]}){let P=new O(S.x,0,S.z).normalize(),F=new O(0,1,0).cross(P),N=e?4:7,U=(F.dot(ve)<0?1:0)+2*I[Math.floor(C()*I.length)],B=[],G=(C()-.5)*.5;for(let z=0;z<=N;z++){let k=z/N,V=v.clone().addScaledVector(S,A*k).addScaledVector(P,A*.34*E*k*k).add(new O(0,-A*.52*E*k**2.6,0)),j=T*ts(1,.6+1.2*k)*(1-k**1.7),K={form:Ze,tint:U,joint:null,flex:L*k**1.3,own:D,t:k},$=F.clone().addScaledVector(P,G*k).normalize();B.push(z===N?[i(V,{...K,u:.5,side:.5})]:[i(Vt(V,$,-j,F,0,new O(0,1,0),j*.35),{...K,u:0,side:0}),i(V,{...K,u:1,side:.5}),i(Vt(V,$,j,F,0,new O(0,1,0),j*.35),{...K,u:0,side:1})])}let H=(z,k,V,j)=>{V.length===1?j?n(z,k[0],V[0],k[1],k[1],V[0],k[2]):n(z,k[0],V[0],k[2]):j?n(z,k[0],V[0],V[1],k[0],V[1],k[1],k[1],V[1],V[2],k[1],V[2],k[2]):n(z,k[0],V[0],V[2],k[0],V[2],k[2])};for(let z=0;z<N;z++)H([0],B[z],B[z+1],!0);let W=B[N>>1];{let z=B[0];for(let k of e?[1,2,3,4]:[2,3,4,5,7])H([1],z,B[k]),z=B[k]}H([2],B[0],W),H([2],W,B[N])}function M(v,S,A,T=0,L=!0){let C=null,D=v.map((I,P)=>{let F=P/(v.length-1),N={form:Au,tint:T,flex:S(I),own:A(F),t:F,side:.5};return[i(I,{...N,u:0}),i(I,{...N,u:1})]}),E=(I,P,F)=>n(I,P[0],P[1],F[0],F[0],P[1],F[1]);for(let I of D)C&&E([0],C,I),C=I;if(D.length>3){let I=D[D.length>>1],P=e?[1]:[1,2];E(P,D[0],I),E(P,I,C),e&&E([2],D[0],C)}else E(L?[1,2]:[1],D[0],C);L&&E([3],D[0],C)}return{head:o,disc:a,ball:r,bloom:y,round3:h,coin:d,bud:f,leaf:u,broad:_,blade:w,stalk:M,put:i,faces:t,face:n}}var Qi=(i,t,e,n)=>Array.from({length:n+1},(s,o)=>{let a=o/n,r=1-a;return i.clone().multiplyScalar(r*r).addScaledVector(t,2*r*a).addScaledVector(e,a*a)});function Fa(i,{root:t,kind:e,H:n,seed:s,heads:o=0,lean:a=[0,0],light:r=!1,leaves:c=6,tall:l=!1,big:h=1,tint:d=s&1,sunward:f=0,look:u=null,nest:m=0}){let x=m?P=>Ii(.5+((P.y-t.y)/n-m)*2.2):()=>1,p=e===Eu;p&&(e=oe);let g=Nt(s),_=g()*Jt,R=P=>Ii((P.y-t.y)/n)**1.35,b=(P,F,N)=>new O(t.x+a[0]*N/n+F*Ht(P),t.y+N,t.z+a[1]*N/n+F*Dt(P)),y=o||(e===Ce?7+Math.floor(g()*4):e===oe?13+Math.floor(g()*5):3),w=e===Ce?.034*h*(.94+.12*g()):e===oe?(p?.019:.0155)*h:.033*h,M=r?2:3,v=[],S=p?.2:e===oe?.19:l?.118:.235,A=w*(e===Ce?1.42:e===oe?1.45:2.4);for(let P=0;v.length<y&&P<260;P++){let F=v.length/y,N=n*(ke(1,p?.8:e===oe?.6:l?.46:.66,F**1.1)-.06*g()),U=_+v.length*2.39996+(g()-.5)*1.5,B=n*S*(v.length?.35+.65*Su(F)*(.55+.6*g()):.1*g())*(1+P/400),G=b(U,B,N);v.every(H=>H.p.distanceTo(G)>A*(P>150?.8:1))&&v.push({p:G,a:U,r:B,k:F})}let T=l?[b(0,0,-.03),b(_+2,n*.05,n*.45),b(_,n*.03,n*.88)]:null,L=P=>{let F=1-P,[N,U,B]=T;return N.clone().multiplyScalar(F*F).addScaledVector(U,2*F*P).addScaledVector(B,P*P)},C=b(_,.012,n*(e===oe?.3:.36)),D=b(0,0,-.03);l?i.stalk(Qi(...T,r?4:6),R,P=>ke(1.15,.55,P),0):i.stalk(Qi(D,b(_+2,.01,n*.18),C,r?2:3),R,P=>ke(1,.78,P),0);let E=[C,b(_+1.9,n*.045,n*.5),b(_+4.1,n*.055,n*.58)];for(let P=1;P<3&&!l;P++)i.stalk(Qi(E[P-1],E[P-1].clone().lerp(E[P],.5).add(new O(.004,.006,-.003)),E[P],2),R,()=>.7,0,P<2);for(let[P,{p:F,a:N,r:U,k:B}]of v.entries()){let G=m&&l&&P%4===2,H=m&&l&&(P===0&&s%2===0||P%7===4),W=g(),z=e===oe?.3+.6*g():(.16+.42*Ii(U/(n*.2)))*(.6+.8*g()),k=N+(g()-.5)*1.5,V=(G?u.clone().applyAxisAngle(new O(0,1,0),(g()<.5?-1:1)*(.85+.4*g())).setY(.35):new O(Ht(k)*Dt(z),Ht(z),Dt(k)*Dt(z)).addScaledVector(ve,f).addScaledVector(u||ve,u?.35+.5*g():0)).normalize(),j=F.clone().addScaledVector(V,-w*(e===oe?.5:.34)),K=l?L(Ii((j.y-t.y)/n-.1-.9*U/n)):E.reduce((q,Z)=>Z.y<j.y-n*.1&&Z.distanceTo(j)<q.distanceTo(j)?Z:q,E[0]),$=K.clone().lerp(j,.55).addScaledVector(V,(l?-.3:-.16)*K.distanceTo(j));$.y=ts($.y,j.y-.004),i.stalk(Qi(K,$,j,M),R,q=>ke(.62,e===oe?.4:.5,q),1,v.length<4||B<.35);let tt={joint:j,flex:R(j),own:W,rand:g,day:x};e===oe&&m?i.coin(F,V,w*(.9+.4*g()),tt):e===oe?i.round3(F,V,w*(.8+.45*g()),{...tt,tint:(g()<.3?1:g()<.22?2:0)+(p?3:0),lobes:g()<.5?3:p?5:4}):l?i.disc(F,V,w*(.82+.3*g()),{...tt,shut:H?.62:0}):i.head(F,V,w*(.86+.2*g()),e===Ce?{...tt,petals:11+Math.floor(g()*3)}:{...tt,form:Cn,tint:d,petals:8,heart:.22,droop:.3})}if(e!==oe&&!m)for(let P=0;P<(e===Ce?2:1);P++){let F=null,N=w*1.3;for(let W=0;W<7;W++){let z=_+P*3.1+W*.9,k=b(z,n*(.22+.07*g()),n*(.62+.26*g())),V=E[P],j=ts(...v.flatMap(K=>[.45,.75,1].map($=>V.clone().lerp(k,$).distanceTo(K.p))));j>N&&(N=j,F={a:z,p:k,from:V})}if(!F)continue;let{a:U,p:B,from:G}=F,H=new O(Ht(U)*.45,.85,Dt(U)*.45).normalize();v.push({p:B}),i.stalk(Qi(G,G.clone().lerp(B,.55).addScaledVector(H,-.02),B,2),R,()=>.66,1,!1),i.bud(B,H,w*.27,{form:e,tint:e===Cn?d:0,joint:B,flex:R(B),own:g()})}let I=e===Cn?4:c;for(let P=0;P<I;P++){let F=P/(I-1),N=n*ke(.05,.46,F**1.1),U=_+.7+P*2.2+(g()-.5)*.7,B=ke(1.05,.8,F)+.35*(g()-.5),G=n*ke(.42,.24,F)*(.86+.3*g()),H=b(_+2,.006,N),W=new O(Ht(U)*Ht(B),Dt(B),Dt(U)*Ht(B));i.leaf(H,W,G,G*ke(.105,.135,g()),{flex:R(H),rand:g,own:g(),bend:ke(.42,.22,F)*(.6+.8*g())})}}var X=i=>`vec3(${[16,8,0].map(e=>{let n=(i>>e&255)/255;return(n<=.04045?n/12.92:((n+.055)/1.055)**2.4).toFixed(4)})})`,Na=`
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
    c=mix(mix(${X(5208636)},${X(8232006)},cutAt(.52,side)),mix(${X(5201972)},${X(8557134)},cutAt(.52,side)),min(tint,1.));
    if(tint>1.5)c=mix(${X(2112034)},${X(4153132)},cutAt(.52,side));
    if(tint>2.5)c=mix(${X(5599327)},${X(9085840)},cutAt(.52,side));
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
`;At();var{sin:re,cos:Yt,PI:qs,abs:Ru,min:Ua}=Math,xt=2*qs,nr=(i,t,e)=>i+(t-i)*e,es=oe,ni=16,Tt=0,Pe=1,Fi=2,ue=3,Ni=4,Pn=5,Lt=6,si=7,za=["white","periwinkle","coral","buttercup","harebell","scabious","poppy","spike"],ii=(i,t)=>{let e=$e.value?.[i];return e?e[Math.floor(t()*e.length)]:null},Cu=3,ae=new O(.84,.242,.485).normalize(),ka=[{petals:[6,6],wide:.385,rise:.4,curl:.2,notch:.05,wave:.035,heart:.27,reach:.96},{petals:[5,5],wide:.49,rise:.42,curl:.18,notch:.03,wave:.03,heart:.19,reach:.95},{petals:[5,5],wide:.6,rise:.62,curl:.12,notch:.01,wave:.06,heart:.2,reach:.9},{petals:[5,5],wide:.62,rise:.98,curl:.05,notch:0,wave:.02,heart:.25,reach:.9}],Pu=[[-.6,.36],[0,.4],[.6,.36]],Lu=[[-1,.68],[0,.71],[1,.68]],Du=[[-.95,.82],[-.74,.93],[-.38,1],[0,1.01],[.38,1],[.74,.93],[.95,.82]];function Xs(i,t,e,n,{kind:s,open:o=1,joint:a,flex:r,own:c,rand:l,light:h=!1}){let d=s===ue?o>.7&&ii("butter",l):(s===Tt||s===Pe)&&o>.3&&ii(s===Tt?"white":"blue",l);if(d){Tn(i,d,t,e,n,{joint:a,flex:r,own:c,light:h,turn:l()*xt,tone:Da(s,e,nr(1.5,ka[s].rise,o),l)});return}let{put:f,faces:u}=i,m=ka[s],x=(D,...E)=>{for(let I of D)u[I].push(...E)},p=new O(0,1,0).addScaledVector(e,-e.y);p.lengthSq()<1e-4&&p.set(1,0,0).addScaledVector(e,-e.x),p.normalize();let g=e.clone().cross(p),_=m.petals[l()<.3?1:0],R=l()*xt,b=[],y={joint:a,flex:r,own:c},w=m.petals[0]/_,M=nr(1.5,m.rise,o),v=nr(.62,m.reach,o),S=D=>{let E=e.dot(ae)*.55-D.dot(ae)*M*.55+D.dot(ae)*.3+.3*(l()-.5);return E>.2?0:E>-.1?1:2};for(let D=0;D<_;D++){let E=R+(D+.2*(l()-.5))/_*xt,I=p.clone().multiplyScalar(Yt(E)).addScaledVector(g,re(E)),P=e.clone().cross(I),F=n*v*(.9+.2*l()),N=n*m.wide*w*(.9+.2*l()),U=M*(.8+.4*l()),B=m.curl*(.3+1.4*l()),G=l()*xt,H=.1*(l()-.5),W={...y,form:es,tint:ni+s*4+S(I)},z=([$,tt],q)=>{let Z=q?0:m.wave*re($*4.1+G)*tt,st=tt>.9&&$===0?m.notch*(.4+1.2*Ru(re(G))):0,at=F*(tt-st)*(1+.4*Z);return f(t.clone().addScaledVector(I,at*(1-.06*$*$)).addScaledVector(P,N*($+H*tt)*(1-.12*(1-o))).addScaledVector(e,n*(U*tt-B*tt*tt*tt+.13*$*$*tt+.05*$*tt+(q?-.045:1.6*Z*tt))),{...W,u:q,t:tt,side:.5+.5*$})},k=z([0,.08],1),V=Pu.map(($,tt)=>z($,tt===1?1:0)),j=Lu.map(($,tt)=>z($,tt===1?1:0)),K=Du.map($=>z($,0));x([0],k,V[0],V[1],k,V[1],V[2]);for(let $ of[0,1])x([0],V[$],j[$],j[$+1],V[$],j[$+1],V[$+1]);for(let $ of[0,1])x([0],j[0],K[$],K[$+1],j[2],K[4+$],K[5+$]);x([0],j[0],K[2],j[1],j[1],K[4],j[2],j[1],K[2],K[3],j[1],K[3],K[4]),x([1],k,j[0],K[1],k,K[1],K[2],k,K[2],K[4],k,K[4],K[5],k,K[5],j[2]),b.push([K[0],K[2],K[4],K[6]])}let A=f(t.clone().addScaledVector(e,.06*n),{...y,form:es,tint:ni+s*4+1,u:1,t:.3,side:.5});for(let[D,E,I,P]of b)x([2],A,D,E,A,E,I,A,I,P);let T=[0,1,2,3].map(D=>{let E=R+D*qs/2;return f(t.clone().addScaledVector(e,M*.5*n).addScaledVector(p,1.1*v*n*Yt(E)).addScaledVector(g,1.1*v*n*re(E)),{...y,form:es,tint:ni+s*4+Cu,u:1,t:.5,side:.5})});x([3],T[0],T[1],T[2],T[0],T[2],T[3]),L(),C();function L(){let D=n*m.heart*(.92+.16*l()),E={...y,form:Ue,tint:8+s},I=h?5:6,P=t.clone().addScaledVector(e,(.02+1.05*M*m.heart)*n),F=(h?[[1,.16,0]]:[[1,.08,0],[.72,.62,.6]]).map(([G,H,W])=>Array.from({length:I},(z,k)=>{let V=R+(k+(G<1?.5:0))/I*xt,j=p.clone().multiplyScalar(Yt(V)).addScaledVector(g,re(V));return f(P.clone().addScaledVector(j,D*G*(.9+.2*l())).addScaledVector(e,D*H),{...E,u:.5+.5*Yt(V),t:W,side:.5+.5*j.dot(ae)})})),N=f(P.clone().addScaledVector(e,D*.74),{...E,u:.5,t:1,side:.6}),[U,B]=F;for(let G=0;G<I;G++){let H=(G+1)%I;if(h){x([0],N,U[G],U[H]);continue}let W=B[G],z=B[(G+I-1)%I];x([0],U[G],U[H],W,U[G],W,z,N,z,W)}for(let G=2;G<I;G++)x([1],U[0],U[G-1],U[G]);x([2],U[0],U[2],U[4]);for(let G=0;G<(h?5:8);G++){let H=R+(G+.6*l())/(h?5:8)*xt,W=p.clone().multiplyScalar(Yt(H)).addScaledVector(g,re(H)),z=e.clone().cross(W),k=n*.036,V=P.clone().addScaledVector(W,D*(1.28+.34*l())).addScaledVector(e,n*(.06+.14*M+.05*l())),j={...E,u:.5,t:1,side:l()};x([0],f(V.clone().addScaledVector(W,-k),j),f(V.clone().addScaledVector(z,k).addScaledVector(W,.6*k),j),f(V.clone().addScaledVector(z,-k).addScaledVector(W,.6*k),j))}}function C(){let D={...y,form:Ye,tint:0},E=f(t.clone().addScaledVector(e,-.26*n),{...D,u:1,t:0,side:.5}),I=Array.from({length:5},(P,F)=>{let N=R+F/5*xt;return f(t.clone().addScaledVector(p,.17*n*Yt(N)).addScaledVector(g,.17*n*re(N)).addScaledVector(e,-.02*n),{...D,u:0,t:.5,side:F%2})});for(let P=0;P<5;P++){let F=(P+1)%5,N=R+(P+.5)/5*xt,U=.5*n*v;h||x([0],E,I[P],I[F]),x([0],I[P],f(t.clone().addScaledVector(p,U*Yt(N)).addScaledVector(g,U*re(N)).addScaledVector(e,n*((h?.28:.42)*M-(h?.11:.07))),{...D,u:0,t:1,side:P%2}),I[F])}x([1],E,I[0],I[2],E,I[2],I[4])}}var Iu=[[0,.16],[.22,.52],[.36,.34],[.56,1],[.7,.56],[.84,.74]],Fu=[[0,.5],[.34,1],[.7,.72]];function ns({put:i,faces:t},e,n,s,o,a,r,c){let l=c()*xt,h=a===Pe;for(let d=0;d<r;d++){let f=l+(d+.5*(c()-.5))/r*xt,u=Yt(f),m=re(f),x=a===Tt||a===ue,p=h?o*(.8+.3*c()):o*(x?.3+.12*c():.64+.2*c()),g=p*(h?.55+.35*c():x?1.5+.4*c():1+.3*c()),_=h?.006+.0025*c():x?.015+.005*c():.026+.009*c(),R=.012+.014*c(),b={form:Ze,tint:12+(d&1),joint:null,own:c()},y=ii(h?"narrow":a===Lt?"feather":"lobed",c);if(y){let T=a===Lt;Di({put:i,faces:t},y,new O(e+R*u,n-.01,s+R*m),new O(u,0,m),T?g*.8:g,T?p*.5:p,T?.42*g*.8:_,b.tint,b.own,d<2);continue}let w=(T,L,C)=>i(new O(e+R*u+u*g*T**1.4-m*C*L,n-.01+p*T*(1.25-(h?.3:.55)*T*T)+(L?.1*C:0),s+R*m+m*g*T**1.4+u*C*L),{...b,flex:.35*T,u:L?.2:1,t:T,side:.5+.5*L}),M=(h?Fu:Iu).map(([T,L])=>[w(T,-1,_*L),w(T,0,0),w(T,1,_*L)]),v=w(1,0,0),S=M.at(-1),A=M[h?1:3];for(let T=1;T<M.length;T++){let L=M[T-1],C=M[T];for(let D of[0,1])t[0].push(L[D],C[D],C[D+1],L[D],C[D+1],L[D+1])}t[0].push(S[0],v,S[1],S[1],v,S[2]),t[1].push(M[0][1],A[0],A[2],A[0],v,A[2]),d<2&&t[2].push(M[0][1],A[0],A[2],A[0],v,A[2])}}var Oa=(i,t,e,n,s,o,a)=>(r,c,l,h=0,d=0)=>Array.from({length:l},(f,u)=>{let m=a+(u+h)/l*xt,x=n.clone().multiplyScalar(Yt(m)).addScaledVector(s,re(m));return i(t.clone().addScaledVector(e,r).addScaledVector(x,c),{...o,u:.5+.5*Yt(m),t:d,side:.5+.5*x.dot(ae)})}),ki=i=>{let t=new O(1,0,0).addScaledVector(i,-i.x);return t.lengthSq()<1e-4&&t.set(0,0,1).addScaledVector(i,-i.z),t.normalize(),[t,i.clone().cross(t)]};function Ba(i,t,e,n,{joint:s,flex:o,own:a,rand:r,light:c=!1}){{let L=ii("bell",r);if(L){Tn(i,L,t,new O(e.x,0,e.z).normalize().multiplyScalar(1.1).add(new O(0,-1,0)).normalize(),n,{joint:s,flex:o,own:a,light:c,turn:r()*xt});return}}let{put:l,faces:h}=i,d=(L,...C)=>{for(let D of L)h[D].push(...C)},f=new O(e.x,0,e.z).normalize().multiplyScalar(1.1).add(new O(0,-1,0)).normalize(),[u,m]=ki(f),x={joint:s,flex:o,own:a,form:Ue,tint:8+Ni},p=Oa(l,t,f,u,m,x,r()*xt),g=n*1.35,_=l(t,{...x,u:.5,t:0,side:.5}),R=(L,C)=>{for(let D=0;D<C.length;D++)d(L,_,C[D],C[(D+1)%C.length])},b=(L,C,D)=>{let E=C.length;for(let I=0;I<E;I++){let P=(I+1)%E;d(L,C[I],D[I],D[P],C[I],D[P],C[P])}},y=p(g*.4,n*.58,c?5:10,0,.45),w=Array.from({length:c?5:10},(L,C)=>p(g*(C%2?.9:1.02),n*(C%2?.8:1.02),c?5:10,0,C%2?.8:1)[C]),M=p(g*.1,n*.4,c?5:10,0,.3);R([0],M),b([0],M,y),b([0],y,w);let v=p(g*.1,n*.4,5,0,.3),S=p(g*.45,n*.62,5,0,.5),A=p(g,n*.95,5,.5,1);R([1],v),b([1],v,S),b([1],S,A),R([2],p(g,n*.7,3,0,.8));let T=L=>[l(t.clone().addScaledVector(L,-n*.6).addScaledVector(f,g),{...x,u:.5,t:.9,side:.5}),l(t.clone().addScaledVector(L,n*.6).addScaledVector(f,g),{...x,u:.5,t:.9,side:.5}),_];d([3],...T(u),...T(m))}function Va(i,t,e,n,{joint:s,flex:o,own:a,rand:r,light:c=!1}){{let T=ii("scab",r);if(T){Tn(i,T,t,e.clone().lerp(new O(0,1,0),.4).normalize(),n,{joint:s,flex:o,own:a,light:c,turn:r()*xt});return}}let{put:l,faces:h}=i,d=(T,...L)=>{for(let C of T)h[C].push(...L)},f=e.clone().lerp(new O(0,1,0),.4).normalize(),[u,m]=ki(f),x=r()*xt,p={joint:s,flex:o,own:a,form:Ue,tint:8+Pn},g=Oa(l,t,f,u,m,p,x),_=l(t.clone().addScaledVector(f,n*.32),{...p,u:.5,t:.95,side:.6}),R=(T,L)=>{for(let C=0;C<L.length;C++)d(T,_,L[C],L[(C+1)%L.length])},b=(T,L,C)=>{let D=L.length;for(let E=0;E<D;E++){let I=(E+1)%D;d(T,L[E],C[E],C[I],L[E],C[I],L[I])}},y=c?6:8,w=g(-n*.08,n*.3,y,0,0),M=g(n*.06,n*.66,y,.5,.55),v=g(n*.22,n*.44,y,0,.8);b([0],w,M),b([0],M,v),R([0],v);for(let T=0;T<9;T++){let L=x+(T+.3*r())/9*xt,C=u.clone().multiplyScalar(Yt(L)).addScaledVector(m,re(L)),D=f.clone().cross(C),E=t.clone().addScaledVector(C,n*.58).addScaledVector(f,n*.05),I={...p,u:r(),t:.7,side:.5+.5*C.dot(ae)};if(c&&T%3===2)continue;let P=(H,W,z)=>l(E.clone().addScaledVector(D,H*n).addScaledVector(C,W*n).addScaledVector(f,-.05*W*n),{...I,t:z}),F=P(-.16,0,.7),N=P(.16,0,.7),U=P(-.24,.26,.9),B=P(.24,.26,.9),G=P(0,.44,1);d(T%2?[0]:[0,1],F,N,B,F,B,U,U,B,G)}let S=g(0,n*.78,5,0,.5);R([1],S),R([2],g(0,n*.8,3,0,.6));let A=T=>[l(t.clone().addScaledVector(T,-n*.9),{...p,u:.5,t:.7,side:.5}),l(t.clone().addScaledVector(T,n*.9),{...p,u:.5,t:.7,side:.5}),_];d([3],...A(u),...A(m))}function Ha(i,t,e,n,{joint:s,flex:o,own:a,rand:r,light:c=!1}){{let D=ii("poppy",r);if(D){Tn(i,D,t,e.clone().lerp(new O(0,1,0),.5).normalize(),n,{joint:s,flex:o,own:a,light:c,turn:r()*xt});return}}let{put:l,faces:h}=i,d=(D,...E)=>{for(let I of D)h[I].push(...E)},f=e.clone().lerp(new O(0,1,0),.5).normalize(),[u,m]=ki(f),x=r()*xt,p={joint:s,flex:o,own:a,form:Ue,tint:8+Lt},g={joint:s,flex:o,own:a,form:Ye,tint:0},_=D=>u.clone().multiplyScalar(Yt(D)).addScaledVector(m,re(D)),R=(D,E,I,P,F)=>l(t.clone().addScaledVector(_(D),E*n).addScaledVector(f,I*n),P),b=(D,E,I,P,F,N)=>{let U=N?.1:.02,B=N?.62:.48,G=Array.from({length:F},()=>.07*(r()-.5)),H=[];P.forEach((W,z)=>{let k=[];for(let V=0;V<F;V++){let j=F>1?-1+2*V/(F-1):0,K=Ua(1,.3+1.4*W)*(1-.06*W),$=E+j*I*.5*K,tt=z===P.length-1,q=U+B*W*W+(tt?G[V]+.06:0)-.05*j*j*W,Z=tt?.96:1,st=_($);k.push(l(t.clone().addScaledVector(st,W*Z*n).addScaledVector(f,q*n),{...p,u:.5+.5*j,t:z===0?.3:.62+.38*W,side:.5+.5*st.dot(ae)+.15*(N?1:0)}))}H.push(k)});for(let W=1;W<H.length;W++)for(let z=1;z<F;z++)d(D,H[W-1][z-1],H[W][z-1],H[W][z],H[W-1][z-1],H[W][z],H[W-1][z])};for(let D=0;D<4;D++){let E=x+D*qs/2+.18*(r()-.5),I=D%2===1,P=(I?1.95:2.15)*(.94+.12*r());b([0],E,P,c?[.14,.55,1]:[.12,.4,.72,1],c?3:5,I),b([1],E,P,[.16,1],3,I)}let y=c?5:6,w=Array.from({length:y},(D,E)=>R(x+E/y*xt,.17,.08,{...g,u:.5,t:.3,side:.5+.5*_(x+E/y*xt).dot(ae)})),M=Array.from({length:y},(D,E)=>R(x+(E+.5)/y*xt,.15,.25,{...g,u:.5,t:.7,side:.6+.4*_(x+(E+.5)/y*xt).dot(ae)})),v=R(0,0,.32,{...p,u:.5,t:.05,side:.5});for(let D=0;D<y;D++){let E=(D+1)%y;d([0,1],w[D],M[D],w[E]),d([0],M[D],M[E],w[E])}for(let D=0;D<y;D++){let E=(D+1)%y;d([0,1],M[D],v,M[E])}if(!c)for(let D=0;D<12;D++){let E=x+(D+.5*r())/12*xt,I=_(E),P=f.clone().cross(I),F=t.clone().addScaledVector(I,.18*n).addScaledVector(f,.1*n);d([0],l(F.clone().addScaledVector(P,-.025*n),{...p,u:.5,t:.02,side:.4}),l(F.clone().addScaledVector(P,.025*n),{...p,u:.5,t:.02,side:.4}),l(F.clone().addScaledVector(I,.13*n).addScaledVector(f,.14*n),{...p,u:.5,t:.1,side:.6}))}let S=R(0,0,-.16,{...g,u:.5,t:.1,side:.4}),A=Array.from({length:4},(D,E)=>R(x+(E+.5)/4*xt,.16,.02,{...g,u:.5,t:.5,side:.5}));for(let D=0;D<4;D++)d([0],S,A[(D+1)%4],A[D]);let T=l(t.clone().addScaledVector(f,.22*n),{...p,u:.5,t:.1,side:.7}),L=Array.from({length:5},(D,E)=>R(x+E/5*xt,.85,.3,{...p,u:.5,t:.9,side:.5+.5*_(x+E/5*xt).dot(ae)}));for(let D=0;D<5;D++)d([2],T,L[D],L[(D+1)%5]);let C=D=>[l(t.clone().addScaledVector(D,-.8*n),{...p,u:.5,t:.9,side:.5}),l(t.clone().addScaledVector(D,.8*n),{...p,u:.5,t:.9,side:.5}),l(t.clone().addScaledVector(f,.4*n),{...p,u:.5,t:.7,side:.5})];d([3],...C(u),...C(m))}function Ga(i,t,e,n,{joint:s,flex:o,own:a,light:r=!1,crack:c=!1}){let{put:l,faces:h}=i,d=(T,...L)=>{for(let C of T)h[C].push(...L)},f=new O(e.x*.45,1,e.z*.45).normalize(),[u,m]=ki(f),x={joint:s,flex:o,own:a,form:Ye,tint:3},p={joint:s,flex:o,own:a,form:Ue,tint:8+Lt},g=r?4:6,_=n*1.05,R=n*.2,b=(T,L,C,D=0)=>Array.from({length:g},(E,I)=>{let P=(I+D)/g*xt,F=u.clone().multiplyScalar(Yt(P)).addScaledVector(m,re(P));return l(t.clone().addScaledVector(f,_*T).addScaledVector(F,R*L),{...C,u:.5+.5*Yt(P),t:C===p?.55+.4*T:T,side:.62+.38*F.dot(ae)})}),y=c?.34:0,w=c?[b(0,.55,x),b(.1,.86,p,.5),b(.3,.95,p),b(.34,1,x,.5),b(.62,.78,x),b(.86,.34,x,.5)]:[b(0,.55,x),b(.2,.96,x,.5),b(.48,.86,x),b(.76,.44,x,.5)],M=l(t.clone().addScaledVector(f,_*(1+.15*y)),{...x,u:.5,t:1,side:.5+.5*f.dot(ae)});for(let T=1;T<w.length;T++)for(let L=0;L<g;L++){let C=(L+1)%g,D=w[T-1],E=w[T];d([0],D[L],E[L],E[C],D[L],E[C],D[C])}for(let T=0;T<g;T++)d([0],w.at(-1)[T],M,w.at(-1)[(T+1)%g]);let v=l(t.clone().addScaledVector(u,-R),{...x,u:0,t:.3,side:.4}),S=l(t.clone().addScaledVector(u,R),{...x,u:1,t:.3,side:.6}),A=l(t.clone().addScaledVector(f,_),{...x,u:.5,t:1,side:.5});d([1,2,3],v,S,A)}function Wa(i,t,e,n,{kind:s,joint:o,flex:a,own:r,light:c=!1,beside:l=!1}){let{put:h,faces:d}=i,f=(T,...L)=>{for(let C of T)d[C].push(...L)},u=e.clone().lerp(new O(0,1,0),.75).normalize(),[m,x]=ki(u),p=c?4:6,g={joint:o,flex:a,own:r,form:Ye,tint:1},_=T=>m.clone().multiplyScalar(Yt(T)).addScaledVector(x,re(T)),R=(T,L,C,D=0,E=g)=>Array.from({length:p},(I,P)=>{let F=(P+D)/p*xt,N=_(F);return h(t.clone().addScaledVector(u,T*n).addScaledVector(N,L*n),{...E,u:.5+.5*Yt(F),t:C,side:.55+.4*N.dot(ae)})}),b=(T,L,C)=>{let D=h(t.clone().addScaledVector(u,C*n),{...T,u:.5,t:1,side:.6}),E=[0,1,2,3].map(P=>{let F=_(P/4*xt);return h(t.clone().addScaledVector(F,L*n),{...T,u:.5+.5*Yt(P/4*xt),t:.3,side:.5+.4*F.dot(ae)})}),I=P=>[E[P],E[(P+1)%4],D];f([1],...I(0),...I(1),...I(2),...I(3)),f([2],...I(0),...I(1),...I(2)),l||f([3],...I(0),...I(2))},y=(T,L)=>{for(let C=0;C<p;C++){let D=(C+1)%p;f([0],T[C],L[C],L[D],T[C],L[D],T[D])}};if(s===Lt){let T={...g,tint:3},L=[R(0,.2,.02,0,T),R(.1,.075,.1,.5,T),R(.9,.08,.45,0,T),R(1.75,.06,.85,.5,T)],C=h(t.clone().addScaledVector(u,2*n),{...T,u:.5,t:1,side:.6});for(let D=1;D<L.length;D++)y(L[D-1],L[D]);for(let D=0;D<p;D++)f([0],L[3][D],C,L[3][(D+1)%p]);b(T,.09,2);return}let w={joint:o,flex:a,own:r,form:Ye,tint:0},M=[R(0,.34,.2,0,w),R(.18,.26,.6,.5,w)],v=h(t.clone().addScaledVector(u,.28*n),{...w,u:.5,t:1,side:.6});y(M[0],M[1]);for(let T=0;T<p;T++)f([0],M[1][T],v,M[1][(T+1)%p]);let S=T=>T-Math.floor(T),A={joint:o,flex:a,own:r,form:Ye,tint:2};for(let T=0;T<(c?3:5);T++){let L=(T*1.3+r*6.3)%xt,C=_(L),D=u.clone().cross(C),E=t.clone().addScaledVector(C,.3*n).addScaledVector(u,.04*n),I=.8+.4*S(T*.618+r),P=E.clone().addScaledVector(C,.42*I*n).addScaledVector(u,-.18*I*n),F=E.clone().addScaledVector(C,.62*I*n).addScaledVector(u,-.8*I*n),N=h(E.clone().addScaledVector(D,-.08*n),{...A,u:0,t:.2,side:.2}),U=h(E.clone().addScaledVector(D,.08*n),{...A,u:1,t:.2,side:.8}),B=h(P.clone().addScaledVector(D,-.07*n),{...A,u:0,t:.6,side:.3}),G=h(P.clone().addScaledVector(D,.07*n),{...A,u:1,t:.6,side:.7});f([0],N,U,G,N,G,B,B,G,h(F,{...A,u:.5,t:.95,side:.5}))}b(A,.8,-.2)}function qa(i,t,e,n,s,o,{own:a,light:r=!1}){let{put:c,faces:l}=i,h={joint:null,flex:0,own:a,form:Ue,tint:8+Lt},d=new O(Yt(o),0,re(o)),f=new O(-re(o),0,Yt(o)),u=s*.72,m=s*.5,x=(M,v,S)=>c(new O(t,e,n).addScaledVector(d,u*M).addScaledVector(f,m*v*(.35+.65*Math.sin(Ua(1,M*1.15)*qs*.5+.2))).add(new O(0,S*s,0)),{...h,u:.5+.5*v,t:.55+.45*M,side:.3+.2*v}),p=x(0,0,.02),g=x(.5,-1,.22),_=x(.55,0,.02),R=x(.5,1,.3),b=x(.95,-.8,.16),y=x(1,.1,.2),w=x(.92,.9,.1);for(let M of r?[0]:[0,1]){let v=l[M];M===0&&!r?v.push(p,g,_,p,_,R,g,b,y,g,y,_,_,y,w,_,w,R):v.push(p,g,y,p,y,R)}}function Xa(i,t,e,n,{joint:s,flex:o,own:a,rand:r,light:c=!1}){{let L=ii("spike",r);if(L){Tn(i,L,t,e.clone().lerp(new O(0,1,0),.8).normalize(),n,{joint:s,flex:o,own:a,light:c,turn:r()*xt,stretch:(4.6+1.4*r())/5.3});return}}let{put:l,faces:h}=i,d=(L,...C)=>{for(let D of L)h[D].push(...C)},f=e.clone().lerp(new O(0,1,0),.8).normalize(),[u,m]=ki(f),x=n*(4.6+1.4*r()),p=n*.44,g={joint:s,flex:o,own:a,form:Ue,tint:8+si},_={joint:s,flex:o,own:a,form:Ye,tint:0},R=r()*xt,b=L=>u.clone().multiplyScalar(Yt(L)).addScaledVector(m,re(L)),y=(L,C)=>{let D=[0,1].map(E=>Array.from({length:C},(I,P)=>l(t.clone().addScaledVector(f,x*E).addScaledVector(b(R+P/C*xt),p*.16*(1-.6*E)),{..._,u:.5,t:E,side:.5+.5*b(R+P/C*xt).dot(ae)})));for(let E=0;E<C;E++){let I=(E+1)%C;d(L,D[0][E],D[1][E],D[1][I],D[0][E],D[1][I],D[0][I])}},w=(L,C,D,E,I)=>{let P=b(D),F=f.clone().cross(P),N=t.clone().addScaledVector(f,x*C).addScaledVector(P,p*.14),U=.5+.5*P.dot(ae),B=l(N.clone().addScaledVector(F,-.3*E),{..._,u:.5,t:.2,side:U}),G=l(N.clone().addScaledVector(F,.3*E),{..._,u:.5,t:.2,side:U}),H=N.clone().addScaledVector(P,.55*E).addScaledVector(f,.1*E),W=l(H,{..._,u:.5,t:.6,side:U});if(d(L,B,G,W),!I){d(L,B,G,l(H.clone().addScaledVector(P,.45*E).addScaledVector(f,.35*E),{...g,u:.5,t:.5,side:U}));return}let z=l(H.clone().addScaledVector(P,.55*E).addScaledVector(f,.55*E),{...g,u:.5,t:.95,side:U+.1}),k=l(H.clone().addScaledVector(F,-.55*E).addScaledVector(P,.7*E).addScaledVector(f,-.3*E),{...g,u:0,t:.7,side:U}),V=l(H.clone().addScaledVector(F,.55*E).addScaledVector(P,.7*E).addScaledVector(f,-.3*E),{...g,u:1,t:.7,side:U}),j=l(H,{...g,u:.5,t:.45,side:U});d(L,B,z,G,j,k,V)},M=(L,C,D)=>{for(let E=0;E<C;E++){let I=.06+.9*E/(C-1),P=p*(2.3-1.2*I)*(.92+.16*r()),F=I<.72;for(let N=0;N<D;N++)w(L,I,R+(N+E%2*.5)/D*xt+.3*(r()-.5),P,F)}};y([0],3),M([0],c?5:8,c?4:5),y([1],3),M([1],4,3);let v=(L,C,D,E=0)=>Array.from({length:D},(I,P)=>l(t.clone().addScaledVector(f,x*L).addScaledVector(b(R+(P+E)/D*xt),p*C),{...g,u:.5,t:.6,side:.5+.5*b(R+(P+E)/D*xt).dot(ae)})),S=[v(0,.7,3),v(.85,.5,3,.5)],A=l(t.clone().addScaledVector(f,x*1.02),{...g,u:.5,t:.9,side:.7});for(let L=0;L<3;L++){let C=(L+1)%3;d([2],S[0][L],S[1][L],S[1][C],S[0][L],S[1][C],S[0][C],S[1][L],S[1][C],A)}let T=L=>[l(t.clone().addScaledVector(L,-p),{...g,u:.5,t:.4,side:.5}),l(t.clone().addScaledVector(L,p),{...g,u:.5,t:.4,side:.5}),l(t.clone().addScaledVector(f,x),{...g,u:.5,t:.9,side:.5})];d([3],...T(u),...T(m))}var ze=i=>`vec3(${[16,8,0].map(e=>{let n=(i>>e&255)/255;return(n<=.04045?n/12.92:((n+.055)/1.055)**2.4).toFixed(4)})})`,dn=(...i)=>i.slice(0,-1).map((t,e)=>`k<${e}.5?${ze(t)}:`).join("")+ze(i.at(-1)),ja=`
vec3 meadowHead(float form,float tint,float u,float t,float side,float own,float under){
  float ph=own*6.2832+tint;
  if(form>3.5){
    float k=tint-8.; vec3 mid=${dn(16231196,16372826,15773760,13025852,6983398,12101346,15644704,8673484)}, lit=${dn(16766030,16773280,16767370,15262830,10929402,15459068,16569430,12096750)}, low=${dn(14449682,14722353,12937768,9083438,4086958,8417456,13143058,4466814)};
    if(k>5.5&&k<6.5){

      float X=(u-.5)*2.,fine=clamp(1.7-fwidth(X)*14.,0.,1.);
      if(t<.06) return mix(${ze(12024340)},${ze(15912024)},clamp(side,0.,1.)*smoothstep(.0,.05,t));
      vec3 c=mix(low,mid,smoothstep(.06,.72,t+.12*side)); c=mix(c,low*.86,.35*(1.-side)*(1.-smoothstep(.30,.80,t)));
      c=mix(c,lit,smoothstep(.50,.98,t)*(.10+.50*side));
      c*=1.-.12*fine*(1.-smoothstep(.0,.09,min(u,1.-u)))*smoothstep(.25,.6,t);
      float line=abs(fract(X*6.5+.40*t*t+.15*sin(ph))-.5); c*=1.-.075*fine*(1.-smoothstep(.0,.11,line))*smoothstep(.12,.40,t)*(1.-smoothstep(.90,1.,t));
      float sheen=exp(-pow((t-.60-.14*X*X-.05*sin(ph))*4.6,2.)); c=mix(c,${ze(16770458)},.18*sheen*(.25+.75*side)*fine);
      c=mix(c,${ze(16770190)},.30*smoothstep(.86,1.,t)*(.10+.90*side));
      return mix(c,mix(c,${ze(15912814)},.22)*.92,under);
    }
    if(k<.5){
      float r_=(1.-t)*8.+.25*sin(u*11.+ph),a_=u*13.+.5*floor(r_),fine=clamp(2.2-fwidth(r_)*2.2,0.,1.); vec2 q_=fract(vec2(r_,a_))-.5; float bead=1.-smoothstep(.16,.44,length(q_*vec2(1.,1.25)));
      vec3 c=mix(low,mid,.45+.55*side); c=mix(c,mix(mid,lit,side),bead*fine*.85); c=mix(c,low*.72,(1.-bead)*.40*fine); c=mix(c,${ze(15909426)},.30); c=mix(c,${ze(13154358)},.45*smoothstep(.80,1.,t));
      return mix(mix(low,mid,cutAt(.18+.10*sin(u*31.+ph),t+.35*side)),c,fine);
    }
    if(k>3.5)return mix(low,mix(mid,lit,cutAt(.55+.12*sin(u*19.+ph),side)),cutAt(.48+.10*sin(u*27.+ph),t));
    vec3 c=mix(low,mid,cutAt(.18+.10*sin(u*31.+ph),t+.35*side)); return mix(c,lit,cutAt(.72+.10*sin(u*23.+ph),t*.62+.50*side));
  }

  tint-=${ni}.; ph-=${ni}.; float k=floor(tint*.25+.01),tone=mod(tint,4.);
  vec3 lit=${dn(16051418,8032996,16751480,16769098)}, mid=${dn(15327174,6717644,16352611,16172584)}, low=${dn(13482901,5006e3,14706251,14260760)}, root=${dn(12889732,3819668,12536380,11567640)}, rim=${dn(16380900,10926324,16760992,16773280)}, mean=${dn(16314590,6980818,16156258,16043064)};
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
  if(k<.5) c=mix(c,mix(body,low,.55),.55*fine*(1.-smoothstep(.0,.14,abs(X+.06*sin(t*7.+ph))))*smoothstep(.22,.42,t)*(1.-smoothstep(.80,.95,t)));
  if(k>2.5&&k<3.5){ float g=(1.-smoothstep(.0,.24,abs(t-.55-.10*X-.4*tooth)))*(1.-smoothstep(.10,.65,abs(X+.18*sin(ph))))*fine; c=mix(c,${ze(16774860)},(tone<.5?.42:tone<1.5?.18:0.)*smoothstep(0.,1.,g)); }
  vec3 back=mix(mix(mid,low,.42),${ze(10135648)},.45*(1.-smoothstep(.10,.55,t))); back=mix(back,low,.45*(1.-cutAt(.10,abs(X)))*fine); back=mix(back,mid,.6*cutAt(.66+tooth,t)); if(k<.5) back=mix(back,${ze(13208212)},.55*smoothstep(.55,.95,t)*fine);
  c=mix(c,back,under);
  return mix(c,mean,smoothstep(.16,.42,fwidth(t)));
}
`;At();var $a=`
float stalkCrest(vec2 at){
  float over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=dot(at,uGustDir.xy)-uGustDir.z;
  float crest = .5 + .5 * sin(.400 * run + 1.35 * sin(.19 * over + .6 * sin(.05 * run)) + .8 * sin(.083 * over - .021 * uGustDir.z + 1.7));
  return crest*crest*(1.5-.5*crest);
}
`;var{min:Ka,max:Ja,round:un,hypot:J1}=Math,Ln=i=>Ka(1,Ja(0,i));var Nu=.17;var Ya=(i,t)=>({root:[i.x,i.z],sway:i.sway,flex:t.flex,own:t.own,joint:t.joint.toArray()});function ir(i,t,e=!1,n=!0){let s=[],o=[],a=[],r=[],c=[],l=[],h=[],d=[],f=[],u=[],m=[],x=[],p=[[],[],[],[]],g=b=>Ja(-127,Ka(127,un(127*b))),_=null,R=(b,y)=>{s.push(b.x,b.y,b.z),o.push(_.x,_.z),a.push(un(65535*Ln(y.u)),un(65535*Ln(y.t))),r.push(un(65535*Ln(y.flex))),c.push(y.form+8*(y.tint||0)),l.push(un(255*Ln(_.sway))),h.push(un(255*Ln(y.form?y.side:y.u))),f.push(un(255*Ln(_.lawn??0)),_.lawn===void 0?0:un(255*Ln(1-(b.y-_.y)/Nu)),_.lawn===void 0?0:255,un(255*Ln(y.kin??0)));let w=y.joint;return w?d.push(g((b.x-w.x)/Ws),g((b.y-w.y)/Ws),g((b.z-w.z)/Ws),g(y.own)):d.push(0,0,0,g(y.own)),s.length/3-1};for(let b of t){_=b;let y=[[],[],[],[]],w=Ia(R,y,e&&n);w.put=R,w.faces=y;let M=(v,S)=>{let A=w[v];w[v]=(T,L,C,D)=>{u.push({x:T.x,y:T.y,z:T.z,height:T.y-(b.soil??b.y),size:C,kind:S(D),up:L.toArray(),place:b.where||i,...Ya(b,D)}),A(T,L,C,D)}};M("head",v=>v.form===void 0||v.form===Ce?"aster":"daisy"),M("disc",()=>"aster"),M("ball",()=>"geranium"),M("coin",()=>"gold"),M("bloom",()=>"anemone"),M("round3",v=>v.tint>2?"ember":"gold"),w.noteHead=(v,S,A,T,L)=>u.push({x:v.x,y:v.y,z:v.z,height:v.y-(b.soil??b.y),size:A,kind:za[T],up:S.toArray(),place:b.where||i,...Ya(b,L)}),b.draw(w),x.push(y.map((v,S)=>{let A=p[S].length;for(let T of v)p[S].push(T);return[A,v.length]}))}for(let b of[0,1,2,3]){let y=m.length;for(let w of p[b])m.push(w);for(let w of x)w[b][0]+=y}return{at:s,root:o,uv:a,flex:r,form:c,wind:l,tone:h,head:d,turf:f,flowers:u,index:m,runs:x}}var ku=`uniform vec3 uGustDir; attribute vec2 _flower_root; attribute float _flower_flex,flowerForm,flowerWind,flowerTone; attribute vec4 flowerHead,flowerTurf; varying vec4 vFlowerTurf; flat varying float vFlowerForm; varying float vFlowerTone,vFlowerOwn; varying vec2 vFlowerUV;
#ifdef SHADE_AT_POINTS
flat varying float vCutDeep;
#endif
`+$a;var Uu=Na+ja;At();At();var{sin:is,cos:js,PI:sr,max:Za,sqrt:zu}=Math,ss=2*sr;function tc(i){let t=[],e=i()*ss,n=(o,a,r)=>{let c=zu(1-a*a);t.push([c*js(o),a,c*is(o),r])};n(e,.9+.08*i(),.68+.13*i());let s=6+Math.floor(i()*1.99);for(let o=0;o<s;o++)n(e+(o+.7*(i()-.5))/s*ss,-.02+.32*i(),.8+.18*i());for(let o=0;o<4;o++)n(e+.6+(o+.8*(i()-.5))/4*ss,.48+.24*i(),.77+.11*i());for(let o=0;o<2;o++)n(i()*ss,.05+.8*i(),.9+.06*i());return t}function Ou(i,t,e,n,s=15){let o=0,a=0,r=0;for(let[c,l,h,d]of i){let f=Za(0,(c*t+l*e+h*n)/d);o+=f**s,f>a?(r=a,a=f):f>r&&(r=f)}return[o**(-1/s),Za(0,1-(a-r)/a/.1)]}var Qa=-.06;function ec(i,t,e,n,s,o){let a=(l,h,d)=>{let f=js(h)*js(l),u=is(h),m=js(h)*is(l),[x,p]=Ou(i,f,u,m),g=1+.012*is(9*f+5*u+i[0][3]*40)*is(7*m-8*u+i[1][3]*50);s(f*x*g,u*x*g,m*x*g,p,d)};for(let l=0;l<e;l++)for(let h=0;h<t;h++)a((h+l%2*.5)/t*ss,Qa+(sr/2-Qa)*l/e,l);a(0,sr/2,e);for(let l=0;l+1<e;l++)for(let h=0;h<t;h++){let d=(h+1)%t,f=n+l*t;l%2?o.push(f+h,f+t+h,f+t+d,f+h,f+t+d,f+d):o.push(f+h,f+t+h,f+d,f+d,f+t+h,f+t+d)}let r=n+(e-1)*t,c=n+e*t;for(let l=0;l<t;l++)o.push(r+l,c,r+(l+1)%t)}Fs();var{sin:Oe,cos:be,PI:Bu,hypot:ce,abs:$s,max:os}=Math,pe=2*Bu,Vu=(i,t,e)=>{let n=Math.min(1,os(0,(e-i)/(t-i)));return n*n*(3-2*n)},It=[10,-1];var oc=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],Hu=.008,Gu=Math.atan2(-.34,-.94),nc=9,Wu=8,Rt=28,or=[[23.886,19.629,.046,.6],[23.818,19.572,.038,2.2]];function ic(i,t){if(oc.some(([s,o,a])=>ce(i-s,t-o)<a))return 0;let e=i-qt.centre[0],n=t-qt.centre[1];return $s(e*qt.axis[0]+n*qt.axis[1])<3.4&&$s(n*qt.axis[0]-e*qt.axis[1])<.95?0:1}var qu=i=>i>.115?"great":i>.06?"lesser":i>=.022?"small":"grit";function rc(i,t,e=()=>!1,n=!1,s=null,o=null){let a=7610,r=()=>{a=a+1831565813|0;let E=Math.imul(a^a>>>15,1|a);return E=E+Math.imul(E^E>>>7,61|E)^E,((E^E>>>14)>>>0)/4294967296},c=[],l=[],h=[],d=[],f=[],u=[],m=[],x=[],p=[],g=(E,I)=>{let P=i(E,I);return P??null},_=0,R=0,b=0,y=0,w=or.every(([E,I])=>{let P=g(E,I);return P!==null&&P>t-.03&&P<t+.15});function M(E,I,P,F,N=.72,U=!1,B=!1){let G=g(E,I),H=r()*.3,W=.62+.28*r(),z=.56+.34*r(),k=(_*.618034+.21)%1,V=tc(r);if(w&&!B&&P<.06&&y<2&&or.some(([Q,Y])=>ce(E-Q,I-Y)<6)&&++y||G===null||G<t-.34||G>t+.3||e(E,I,P)||!B&&!ic(E,I)||m.some(([Q,Y,J])=>ce(E-Q,I-Y)<N*(P+J)))return!1;m.push([E,I,P]);let j=b++;if(U)return _++,!0;let K=P>.115,$=P>.06,tt=K?n?26:34:$?n?12:22:n||P<.022?8:12,q=K?n?7:11:$?n?5:7:n||P<.022?3:5,Z=be(F),st=Oe(F),at=c.length/3,dt=!K&&P>.05&&!B&&$s(G-t)<Hu,ct=P>.13&&!B||dt?new Array(Rt).fill(0):null,it=(Q,Y,J,et)=>{let nt=P*Q,pt=P*W*J,ot=E+Z*nt-st*pt,ht=I+st*nt+Z*pt,ut=G-(B?.3:dt?.36:.24)*P+P*z*(Y+H*Q*.5);if(c.push(ot,ut,ht),ct){let ft=Math.round((Math.atan2(ht-I,ot-E)/pe+1)*Rt)%Rt;ct[ft]=Math.max(ct[ft],ce(ot-E,ht-I))}l.push(P),h.push(k,et),d.push(ut-(g(ot,ht)??G))};if(o){let Q=o[qu(P)][n?"p":"d"],Y=Q[(j*7+(j>>4))%Q.length],{pos:J,nrm:et,edge:nt,crack:pt}=Y;Y.hi??=J.reduce((ft,lt,St)=>St%3===1?Math.max(ft,lt):ft,-9);let ot=z*Y.hi;K&&ot>.62&&(z*=.62/ot),z*Y.hi>.45&&(H=Math.min(H,.08));let ht=$?Y.soft??=Xu(Y):{pos:J,nrm:et},ut=G-(B?.3:dt?.36:.24)*P;for(let ft=0;ft<nt.length;ft++){let lt=ft*3,St=1-Vu(t+.002,t+.03,ut+P*z*(J[lt+1]+H*J[lt]*.5)),me=et[lt]+(ht.nrm[lt]-et[lt])*St,De=et[lt+1]+(ht.nrm[lt+1]-et[lt+1])*St,Ie=et[lt+2]+(ht.nrm[lt+2]-et[lt+2])*St;it(J[lt]+(ht.pos[lt]-J[lt])*St,J[lt+1]+(ht.pos[lt+1]-J[lt+1])*St,J[lt+2]+(ht.pos[lt+2]-J[lt+2])*St,nt[ft]*(1-.75*St));let en=me/P-De*H*.5/P,mn=De/(P*z),nn=Ie/(P*W),sn=ce(en,mn,nn)||1;x.push((Z*en-st*nn)/sn,mn/sn,(st*en+Z*nn)/sn),p.push(pt[ft]*(1-.85*St))}for(let ft of Y.index)f.push(at+ft)}else{ec(V,tt,q,at,it,f);for(let Q=at;Q<c.length/3;Q++)x.push(0,1,0),p.push(0)}if(dt){let Q=c.length/3,Y=Math.atan2(I-It[1],E-It[0]);for(let J=0;J<Rt;J++)ct[J]||(ct[J]=(ct[(J+Rt-1)%Rt]+ct[(J+1)%Rt])/2||P*.8);for(let J=0;J<2;J++)for(let et=0;et<Rt;et++){let nt=et/Rt*pe,pt=os(0,-(be(nt)*.866+Oe(nt)*.5)),ot=J?ct[et]*(.62+.3*Math.min(1,2.5*pt))+.42*P*pt:ct[et]*.5,ht=be(nt-Y),ut=J&&ht>0?os(ot,ot+(ct[et]*.92+.03-ot)*Math.min(1,3*ht)):ot,ft=E+be(nt)*ut,lt=I+Oe(nt)*ut;c.push(ft,(g(ft,lt)??G)+.003,lt),l.push(P),h.push(-3-.4*ht,J),d.push(pt),x.push(0,1,0),p.push(0)}for(let J=0;J<Rt;J++){let et=Q+J,nt=Q+(J+1)%Rt;u.push(et,nt,et+Rt,nt,nt+Rt,et+Rt)}}else if(ct){let Q=c.length/3,Y=Math.atan2(I-It[1],E-It[0]);for(let J=0;J<Rt;J++)ct[J]||(ct[J]=(ct[(J+Rt-1)%Rt]+ct[(J+1)%Rt])/2||P*.8);for(let J=0;J<4;J++)for(let et=0;et<Rt;et++){let nt=et/Rt*pe,pt=[-.6,0,.5,1][J],ot=os(0,-(be(nt)*.866+Oe(nt)*.5)),ht=ct[et]*(J?.96:.66)+os(0,pt)*(.022+.1*P+.42*P*ot),ut=E+be(nt)*ht,ft=I+Oe(nt)*ht,lt=g(ut,ft)??G;c.push(ut,lt+.0045,ft),l.push(P),h.push(-1.5-.49*be(nt-Y),pt),d.push(ot),x.push(0,1,0),p.push(be(nt-Gu))}for(let J=0;J<3;J++)for(let et=0;et<Rt;et++){let nt=Q+J*Rt+et,pt=Q+J*Rt+(et+1)%Rt;u.push(nt,pt,nt+Rt,pt,pt+Rt,nt+Rt)}}return _++,K&&R++,!0}let v=E=>{let I=be(E),P=Oe(E),F=12,N=12;for(;N<60;){let U=g(It[0]+I*N,It[1]+P*N);if(U===null||U<t)break;F=N,N+=.4}if(N>=60)return null;for(let U=0;U<9;U++){let B=(F+N)/2,G=g(It[0]+I*B,It[1]+P*B);G!==null&&G>=t?F=B:N=B}return[It[0]+I*F,It[1]+P*F]},S=s?[-1,1].map(E=>Math.atan2(s.z+E*3.1-It[1],s.x+1.4-It[0])):[],A=E=>S.slice(0,2).some(I=>$s(Math.atan2(Oe(E-I),be(E-I)))<.26);for(let E=0;E<nc;E++){let I=(E+.5+.62*(r()-.5))/nc*pe;(!s||!A(I))&&S.push(I)}for(let E of S){let I=v(E),P=v(E+.015);if(!I||!P)continue;let F=ce(P[0]-I[0],P[1]-I[1])||1,N=[(P[0]-I[0])/F,(P[1]-I[1])/F],U=[N[1],-N[0]],B=Math.atan2(N[1],N[0]),G=(k,V)=>[I[0]+N[0]*k+U[0]*V,I[1]+N[1]*k+U[1]*V],H=.135+.055*r(),W=r()<.5?-1:1,z=-.2+.2*r();if(M(...G(0,z),H,B+.8*(r()-.5))){M(...G(W*H*(1.34+.3*r()),z+.02+.16*r()),H*(.62+.22*r()),B+1.4*(r()-.5)),M(...G(-W*H*(1.2+.4*r()),z+.12+.18*r()),H*(.4+.2*r()),r()*pe),r()<.75&&M(...G(W*H*(1.9+.8*r()),.1+.4*r()),H*(.38+.22*r()),r()*pe),r()<.6&&M(...G(-W*H*(2.6+1.6*r()),.28+.5*r()),H*(.45+.25*r()),r()*pe);for(let k=0;k<4;k++){let V=(r()+r()+r()-1.5)*1.5;M(...G(V,.02+.6*r()),.022+.042*r()*r()+.012*r(),r()*pe,.9,n&&k%2>0)}}}let T=0;for(let[E,I,P]of m.filter(([,,F])=>F>.13))for(let F=0;F<Wu;F++){let N=r()*pe,U=P*(.86+.75*r()),B=.009+.012*r(),G=E+be(N)*U,H=I+Oe(N)*U,W=r()*pe,z=_,k=n&&F%2>0;M(G,H,B,W,.3,k)&&(m.pop(),_=z,k||T++)}{let E=m.length?S.map(I=>Math.atan2(Oe(I),be(I))).sort((I,P)=>I-P):[];E.forEach((I,P)=>{let F=E[P+1]??E[0]+pe,N=v(I),U=v(F),B=v((I+F)/2);if(!N||!U||!B||ce(N[0]-B[0],N[1]-B[1])+ce(U[0]-B[0],U[1]-B[1])<11)return;let G=(V,j,K,$)=>{let tt=I+(F-I)*V,q=v(tt),Z=v(tt+.015),st=r()*pe;if(!q||!Z||A(tt))return!1;let at=ce(Z[0]-q[0],Z[1]-q[1])||1;return M(q[0]+(Z[1]-q[1])/at*K,q[1]-(Z[0]-q[0])/at*K,j,st,$)},H=.5+.12*(r()-.5),W=.078+.034*r(),z=-.16+.16*r(),k=W/ce(N[0]-U[0],N[1]-U[1]);G(H,W,z,.72),G(H+1.5*k,W*(.52+.2*r()),z+.05,.72),G(H-1.3*k,W*(.34+.16*r()),z+.1+.1*r(),.72);for(let V of[.24])G(V+.08*(r()-.5),.04+.03*r(),-.18+.3*r(),1)})}let L=(E,I)=>m.filter(([P,F])=>ce(E-P,I-F)<4),C=(E,I)=>L(E,I).length<13&&L(E,I).every(([P,F])=>L(P,F).length<14);for(let[E,I]of oc){let P=Math.atan2(I-It[1],E-It[0]);for(let F=0;F<4;F++){let N=F%3?1:-1,U=N*(.75+1.7*r()*r()),B=v(P+U/20),G=.026+.03*r(),H=-.16+.46*r(),W=r()*pe;if(B){let z=ce(B[0]-It[0],B[1]-It[1]),k=B[0]+(B[0]-It[0])/z*H,V=B[1]+(B[1]-It[1])/z*H;C(k,V)&&M(k,V,G,W,1.1,n&&F%2>0,!0)}}}for(let[E,I,P]of[[-1.93,-.1,.135],[-1.918,.06,.082],[-1.944,.17,.05]]){let F=v(E),N=r()*pe;F&&M(F[0]+be(E)*I,F[1]+Oe(E)*I,P,N)}let D=0;if(o){let E=9311,I=()=>{E=E+1831565813|0;let N=Math.imul(E^E>>>15,1|E);return N=N+Math.imul(N^N>>>7,61|N)^N,((N^N>>>14)>>>0)/4294967296},P=o.small[n?"p":"d"],F=o.grit[n?"p":"d"];for(let N of S){let U=v(N),B=v(N+.015);if(!U||!B)continue;let G=ce(B[0]-U[0],B[1]-U[1])||1,H=[(B[0]-U[0])/G,(B[1]-U[1])/G],W=[H[1],-H[0]],z=I()<.5?-1:1,k=-.16+.2*I(),V=z*(.75+.6*I()),j=[U[0]+W[0]*k+H[0]*V,U[1]+W[1]*k+H[1]*V],K=[];for(let $=0;$<40&&K.length<(n?7:10);$++){let tt=K.length<3,q=tt?.032+.018*I():.014+.012*I(),Z=I()*pe,st=(tt?.1:.26)*Math.sqrt(I()),at=j[0]+be(Z)*st*1.4,dt=j[1]+Oe(Z)*st,ct=g(at,dt);if(ct===null||ct>t+.035||ct<t+.003||e(at,dt,q)||!ic(at,dt)||K.some(([ut,ft,lt])=>ce(at-ut,dt-ft)<.92*(q+lt))||m.some(([ut,ft,lt])=>ce(at-ut,dt-ft)<q+lt))continue;K.push([at,dt,q]);let it=tt?P:F,Q=it[(D*5+3)%it.length],Y=I()*pe,J=be(Y),et=Oe(Y),nt=.6+.25*I(),pt=.58+.24*I(),ot=(D*.414214+.63)%1,ht=c.length/3;for(let ut=0;ut<Q.edge.length;ut++){let ft=Q.pos[ut*3],lt=Q.pos[ut*3+1],St=Q.pos[ut*3+2],me=q*ft,De=q*nt*St,Ie=at+J*me-et*De,en=dt+et*me+J*De,mn=ct-.34*q+q*pt*lt;c.push(Ie,mn,en),l.push(q),h.push(ot,Q.edge[ut]),d.push(mn-(g(Ie,en)??ct));let nn=Q.nrm[ut*3]/q,sn=Q.nrm[ut*3+1]/(q*pt),li=Q.nrm[ut*3+2]/(q*nt),hi=ce(nn,sn,li)||1;x.push((J*nn-et*li)/hi,sn/hi,(et*nn+J*li)/hi),p.push(Q.crack[ut])}for(let ut of Q.index)f.push(ht+ut);D++}}}if(w)for(let[E,I,P,F]of or)M(E,I,P,F,.5,!1,!0);return{pos:c,girth:l,worn:h,foot:d,crack:p,index:f,skirts:u,nrm:x,stones:_,boulders:R,grit:T,lain:m,pebbles:D,made:!!o}}function Xu({pos:i,index:t}){let e=i.length/3,n=new Map,s=new Int32Array(e);for(let d=0;d<e;d++){let f=`${Math.round(i[d*3]*2e3)},${Math.round(i[d*3+1]*2e3)},${Math.round(i[d*3+2]*2e3)}`;n.has(f)||n.set(f,d),s[d]=n.get(f)}let o=Array.from({length:e},()=>new Set),a=new Map,r=new Uint8Array(e);for(let d=0;d<t.length;d+=3)for(let f=0;f<3;f++){let u=s[t[d+f]],m=s[t[d+(f+1)%3]];if(u!==m){o[u].add(m),o[m].add(u);let x=Math.min(u,m)*e+Math.max(u,m);a.set(x,(a.get(x)??0)+1)}}for(let[d,f]of a)f===1&&(r[Math.floor(d/e)]=1,r[d%e]=1);let c=Float64Array.from(i);for(let d=0;d<16;d++){let f=d%2?-.53:.5,u=Float64Array.from(c);for(let m=0;m<e;m++){if(s[m]!==m||!o[m].size||r[m])continue;let x=0,p=0,g=0;for(let R of o[m])x+=c[R*3],p+=c[R*3+1],g+=c[R*3+2];let _=o[m].size;u[m*3]+=f*(x/_-c[m*3]),u[m*3+1]+=f*(p/_-c[m*3+1]),u[m*3+2]+=f*(g/_-c[m*3+2])}c=u}let l=new Float32Array(e*3),h=new Float32Array(e*3);for(let d=0;d<e;d++)for(let f=0;f<3;f++)l[d*3+f]=c[s[d]*3+f];for(let d=0;d<t.length;d+=3){let[f,u,m]=[t[d],t[d+1],t[d+2]].map(v=>s[v]*3),x=c[u]-c[f],p=c[u+1]-c[f+1],g=c[u+2]-c[f+2],_=c[m]-c[f],R=c[m+1]-c[f+1],b=c[m+2]-c[f+2],y=p*b-g*R,w=g*_-x*b,M=x*R-p*_;for(let v of[f,u,m])h[v]+=y,h[v+1]+=w,h[v+2]+=M}for(let d=0;d<e;d++){let f=s[d]*3,u=ce(h[f],h[f+1],h[f+2])||1;h[d*3]=h[f]/u,h[d*3+1]=h[f+1]/u,h[d*3+2]=h[f+2]/u}return{pos:l,nrm:h}}var sc=["pos","girth","worn","foot","crack","index","skirts","nrm"],ac=i=>{let t={...i};for(let e of sc)t[e]=Float64Array.from(i[e]);return{out:t,transfer:sc.map(e=>t[e].buffer)}};var rr=[{id:"front",x:[1.683,2.775],y:[.09,2.09],z:[.472,.548],out:.145,hinge:[1.683,.699],side:1,paint:"WEB_HM_home_paint_8",frame:"WEB_HM_home_paint_13",frameUV:(i,t)=>[.1+.8*t,i*4],wall:.394,cased:.1,wains:[.38,.43],inTo:[2.25,-1.3],outTo:[2.25,2.7],nearOut:1.3},{id:"rear",x:[.916,2.016],y:[.25,2.25],z:[-7.59,-7.505],out:.131,bare:!0,stand:.102,hinge:[.916,-7.727],side:-1,paint:"WEB_HM_home_paint_9",frame:"WEB_HM_home_garden_27",frameUV:(i,t,e)=>[.129+.675*i/e,.607+.139*t],tint:[1.4,.9,.48],wall:-7.432,wains:[-7.445,-7.38],inTo:[1.47,-6.3],outTo:[1.47,-9.8],nearOut:2.4}],dg=rr[0];for(let i of rr)i.inner=(i.side>0?i.z[0]:i.z[1])+i.side*i.out;for(let i of rr)i.at=[(i.x[0]+i.x[1])/2,.88,i.hinge[1]+i.side*-.08];var ar={x:[-4.904,7.916],z:[-7.783,.758],top:8.42};var ug=typeof matchMedia=="function"&&matchMedia("(hover: none) and (pointer: coarse)").matches;var{abs:Ui,min:ee,max:oi,sqrt:cc}=Math,ju={x:2.229,z:1.014,w:1.4,d:.62},Ys=ju;function Ee(i,t,e,n){let s=oi(Ui(i)-e,0),o=oi(Ui(t)-n,0);return cc(s*s+o*o)}function $u(i,t){let{x:[e,n],z:[s,o]}=ar,a=Ee(i-(e+n)*.5,t-(s+o)*.5,(n-e)*.5,(o-s)*.5),r=Ee(i-Ys.x,t-Ys.z,Ys.w*.5+.045,Ys.d*.5+.048),c=Ee(i-1.466,t+8.19,.94,.54),l=.02+Ee(i-1.466,t+8.395,.918,.295),h=ee(Ui(i+1.921),Ui(i-5.838)),d=.074+Ee(h,t-.927,.524,.208);return ee(a,r,c,l,d)}function Yu(i,t,e,n){if(!n||i<-9||i>-2||e<-11||e>-5)return 0;let s=n[0]*i+n[8]*e+n[12]-1.466,o=n[2]*i+n[10]*e+n[14]+8.38,a=ee(1,Ee(s,o,1.04,.485)/.53);return ee(0,.026-(t+n[13]))*(1-a*a*(3-2*a))}function lc(i,t,e,n,s,o,a,r){if(t>=.6)return Yu(i,t,e,n);let c=s(i,e);if(c>=.25)return 0;let l=c-t,h=ee(1,(.25-c)/.1),d=h*h*(3-2*h);if(o){let f=1-.54*d;for(let u=a;u<a+2;u++){let m=o.getX(u),x=o.getZ(u),p=o.getY(u);(m*r.x)**2+(x*r.z)**2>.11**2||o.setXYZ(u,m*f,p+ee(0,-.016/r.y-p)*d,x*f)}}return(l-oi(.012,ee(.023,l)))*d}function Dn(i,t,e,n){let s=1/0;if(e&&i>-16&&i<14&&t>-19&&t<14&&(s=$u(e[0]*i+e[8]*t+e[12],e[2]*i+e[10]*t+e[14])),t>6&&t<22&&i>4&&i<17&&(s=ee(s,.96*oi(0,ra(i,t)))),t<-10&&i<0&&i>-17){let o=i+7.86,a=t+19.78;s=ee(s,Ee(.849*o+.529*a,.529*o-.849*a,.622,2.778))}if(i>18&&i<35&&t>-10&&t<6){let o=i-26.71,a=t+2.185,r=Ui(.788*o+.6157*a),c=Ui(.6157*o-.788*a);s=ee(s,Ee(r-.882,c-.338,.112,.111),.249+Ee(r,c,.954,.37))}if(i>2&&i<21&&t>-15&&t<0&&(s=ee(s,Ee(i-8.956,t+8.255,.109,.105),Ee(i-14.102,t+7.162,.109,.105))),n&&i>34){let o=i-n.x,a=t-n.z;s=ee(s,Ee(o,a,.27,.75),Ee(o-n.rug.f,a-n.rug.r,n.rug.halfF+.03,n.rug.halfR+.03),Ee(o-n.creel.f,a-n.creel.r,.34,.34))}return s}function cr(i,t){return .5+.31*Math.sin(2.32*i+2.83*t+.41*Math.sin(1.1*t-.3*i))+.19*Math.sin(4.17*i-5.16*t)}function hc(i,t,e,n,s){let o=i.attributes.position,a=i.attributes._height??i.attributes._height4,r=n?.tex?.image,c=n?.uniforms.uGroundBox.value,l=r?.data,h=r?.width,d=r?.height,f=t.x,u=t.z;return(m,x,p,g,_,R=0)=>{let b=Dn(m,p,e,s),y=1/0;if(l&&x<.6){let C=(m-c.x)*h/c.z-1,D=(p-c.y)*d/c.w-1,E=Math.floor(C),I=Math.floor(D),P=C-E,F=D-I;if(E>=0&&E<h-1&&I>=0&&I<d-1){let N=4*(E+I*h)+3,U=N+4*h,B=l[N]+(l[N+4]-l[N])*P,G=l[U]+(l[U+4]-l[U])*P,H=8-(B+(G-B)*F)*(16/255);if(H<2.3){if(H<.044)return 0;let W=Rs(m,p),z=cr(m,p),k=.075+.403*W-(.6-.36*W)*z,V=H-k;if(V<.133)return 0;b=ee(b,V*(.85+.15*ee(1,V/.75))),y=.22+.205*z+.54*H}else b=ee(b,H)}}if(b<.035)return 0;if(b>5.84||(b-.39)*R>.68)return 32767;let w=0,M=0;for(let C=g;C<g+_;C++){let D=o.getX(C)*f,E=o.getZ(C)*u;w=oi(w,D*D+E*E),M=oi(M,a.getX(C))}let v=cc(w),S=.367*M,A=b-.022,T=v+S,L=A<T?A/T:(A-S)/oi(1e-4,v);return y<1/0&&(M>y&&(L=ee(L,y/M)),M*ee(1,L)<.115)||L<.081?0:ee(32767,Math.floor(L*(32767/8)))}}var{sin:kt,cos:ne,PI:Js,hypot:lr,atan2:Ku,min:fc,max:fr,abs:hr}=Math,Zt=2*Js,In=new O(.84,.242,.485).normalize(),Ju=.12,Zu=.03,Ct=(i,t,e)=>hr(kt(i*12.9898+t*78.233+e*37.719)*43758.5453%1),Qu=(i,t)=>{let e=Rs(i,t),n=cr(i,t);return .075+.403*e-(.6-.36*e)*n+.133},tp=(i,t)=>(e,n)=>{let s=i(e,n),o=.12;if(s==null)return-1;let a=(i(e+o,n)-i(e-o,n))/(2*o),r=(i(e,n+o)-i(e,n-o))/(2*o);return(s-t)/fr(.02,lr(a,r))};function ep(i,t,e,n=()=>!1,s=!1){let o=[],a=tp(i,t),r=(d,f,u)=>{let m=a(d,f);return m>Ju+u&&m<Qu(d,f)-Zu-.5*u&&Cs(d,f)<.15},c=(d,f)=>{let u=d-qt.centre[0],m=f-qt.centre[1];return!(hr(u*qt.axis[0]+m*qt.axis[1])<3.6&&hr(m*qt.axis[0]-u*qt.axis[1])<1.2)},l=(d,f,u)=>r(d,f,u)&&c(d,f)&&!n(d,f,u+.05)&&o.every(m=>lr(m.x-d,m.z-f)>m.R+u+.05)&&e.every(([m,x,p])=>lr(m-d,x-f)>p*.95+u*.35);for(let[d,f,u]of e){if(u<.03||Ct(d,f,1)>.75)continue;let m=Ku(It[1]-f,It[0]-d)+1.1*(Ct(d,f,2)-.5),x=Ct(d,f,3)<.4?"cushion":"rosette",p=x==="cushion"?.02+.016*Ct(d,f,4):.016+.012*Ct(d,f,4),g=u*.95+p*.7+.02*Ct(d,f,9),_=d+ne(m)*g,R=f+kt(m)*g;for(let y=0;y<8&&!r(_,R,p);y++)g+=.04,_=d+ne(m)*g,R=f+kt(m)*g;if(!l(_,R,p))continue;o.push({x:_,z:R,R:p,form:x,lee:!0});let b=s?Ct(d,f,5)<.5?1:0:1+Math.floor(3*Ct(d,f,5));for(let y=0;y<b;y++){let w=Ct(d+y,f,6),M=w<.3?"cushion":w<.7?"rosette":"sprig",v=M==="cushion"?.016+.012*Ct(d,f+y,7):M==="rosette"?.012+.01*Ct(d,f+y,7):.008+.005*Ct(d,f+y,7);if(s&&M==="sprig")continue;let S=m+(y%2?1:-1)*(.35+.55*Ct(d,f,10+y)),A=g+(.02+.07*Ct(d,f,14+y)),T=d+ne(S)*A,L=f+kt(S)*A;l(T,L,v)&&o.push({x:T,z:L,R:v,form:M,lee:!0})}}let h=1400;for(let d=0;d<h;d++){let f=(d+.8*(Ct(d,0,9)-.5))/h*Zt,u=ne(f),m=kt(f),x=.5+.5*kt(f*23+1.3)*kt(f*7.1+.4),p=null;for(let g=8;g<60;g+=.05){let _=i(It[0]+u*g,It[1]+m*g);if(_==null)break;if(_<t){p=g;break}}if(p!==null)for(let[g,_]of[.15,.23,.32,.43,.56].entries()){if(Ct(d,g,10)>(s?.12:.32)*(.3+1.4*x))continue;let R=Ct(d,g,11)<.22?2+(Ct(d,g,12)<.4?1:0):1,b=_+.06*(Ct(d,g,13)-.5);for(let y=0;y<R;y++){let w=Ct(d*5+g,y,14),M=w<.45?"sprig":w<.8?"rosette":"cushion",v=M==="sprig"?.009+.006*Ct(d,y,15):M==="rosette"?.015+.013*Ct(d,y,15):.018+.018*Ct(d,y,15);if(s&&M==="sprig")continue;let S=y?.07+.08*Ct(d,y,16):0,A=Zt*Ct(d,y,17),T=It[0]+u*(p-b)+ne(A)*S,L=It[1]+m*(p-b)+kt(A)*S;l(T,L,v)&&o.push({x:T,z:L,R:v,form:M,lee:!1})}}}return o}function np(i,t,e,n,s,{joint:o,flex:a,own:r,light:c}){let{put:l,faces:h}=i,d=new O().crossVectors(e,Math.abs(e.y)<.9?new O(0,1,0):new O(1,0,0)).normalize(),f=new O().crossVectors(e,d),u=r*Zt,m=5,x=R=>d.clone().multiplyScalar(ne(R)).addScaledVector(f,kt(R)),p={joint:o,flex:a,own:r,form:Ue,tint:8+s},g=l(t.clone().addScaledVector(e,.06*n),{...p,u:.5,t:1,side:.6});for(let R=0;R<m;R++){let b=u+R/m*Zt,y=x(b),w=x(b+Js/2),M=y.dot(In)>.25?0:y.dot(In)>-.25?1:2,v={joint:o,flex:a,own:r,form:es,tint:ni+s*4+M,side:.5+.45*y.dot(In)},S=D=>t.clone().addScaledVector(y,D*n).addScaledVector(e,.22*n*D*D),A=l(S(.18),{...v,u:.5,t:.05}),T=l(S(.62).addScaledVector(w,-.34*n),{...v,u:0,t:.55}),L=l(S(.62).addScaledVector(w,.34*n),{...v,u:1,t:.55}),C=l(S(1),{...v,u:.5,t:1});h[0].push(A,T,C,A,C,L),!c&&R%2===0&&h[1].push(A,T,C)}let _=[0,1,2].map(R=>l(t.clone().addScaledVector(x(u+R/3*Zt+.5),.2*n),{...p,u:.5,t:.4,side:.5}));h[0].push(_[0],_[1],g,_[1],_[2],g,_[2],_[0],g)}function dr(i,t,e,n,s,o,a,r,c,l){let h=new O(t+o[0],e+s,n+o[1]),d=new O(t+.35*o[0],e+.55*s,n+.35*o[1]),f=[0,.33,.66,1].map(x=>{let p=1-x;return new O(t,e,n).multiplyScalar(p*p).addScaledVector(d,2*p*x).addScaledVector(h,x*x)}),u=x=>.45*fc(1,fr(0,(x.y-e)/s))**1.35;i.stalk(f,u,x=>.5*(1-.45*x),0,!1);let m=new O(.35*In.x+2*o[0]/s,1,.35*In.z+2*o[1]/s).normalize();np(i,h,m,r,a,{joint:h.clone(),flex:.45,own:c,light:l})}function ip(i,t,e,n,s){let{put:o,faces:a}=i,r=t.R,c=r*(.4+.14*n()),l=n()*Zt,h=n()*Zt,d=n(),f=w=>1+.13*kt(3*w+l)+.07*kt(5*w+h),u=(w,M)=>{let v=M*f(w),S=fr(0,1-v*v);return new O(t.x+ne(w)*v*r,e-.004+c*Math.sqrt(S),t.z+kt(w)*v*r)},m=(w,M)=>({form:Ze,tint:15,joint:null,flex:.04,own:d,u:.5,t:M,side:.5+.45*w.dot(In)}),x=s?6:8,p=[.92,.55].map(w=>Array.from({length:x},(M,v)=>o(u(v/x*Zt+l,w),{...m(new O(0,-1,0),.3),side:.08}))),g=o(u(0,0),{...m(new O(0,-1,0),.3),side:.1});for(let w=0;w<x;w++){let M=(w+1)%x;a[0].push(p[0][w],p[1][w],p[1][M],p[0][w],p[1][M],p[0][M],p[1][w],g,p[1][M])}let _=s?[[8,.55,1.08,.2],[5,.2,.68,.24]]:[[13,.58,1.1,.17],[9,.32,.82,.2],[5,.05,.5,.24]];for(let[w,M,v,S]of _)for(let A=0;A<w;A++){let T=(A+.5*n())/w*Zt+l*(M+1),L=u(T,M),C=u(T,v*(.9+.2*n())),D=C.clone().sub(L),E=D.length(),I=new O(-kt(T),0,ne(T)).multiplyScalar(S*r*(.8+.4*n()));Ks(i,L,D.clone().normalize(),E,I.length(),{rise:.1*E,cup:.5,own:d,flex:.04,light:!0})}let R=(w,M)=>{let v=Array.from({length:w},(A,T)=>o(u(T/w*Zt+l,1),m(new O(ne(T/w*Zt+l),.6,kt(T/w*Zt+l)).normalize(),.2))),S=o(u(0,0),m(new O(0,1,0),1));for(let A=0;A<w;A++)a[M].push(v[A],S,v[(A+1)%w])};R(6,1),R(3,2);{let w=[0,2.1,4.2].map(M=>o(u(l+M,1),m(new O(0,1,0),.5)));a[3].push(...w)}let b=n()<.25?0:1+Math.floor(n()*(s?2:4)),y=Ct(t.x,t.z,21)<.55?Tt:Fi;for(let w=0;w<b;w++){let M=n()*Zt,v=.45*r*Math.sqrt(n()),S=t.x+ne(M)*v,A=t.z+kt(M)*v,T=c*(1-(v/r)**2)+r*(.45+.5*n())+.006;dr(i,S,e+.6*c,A,T-.6*c,[.006*ne(M),.006*kt(M)],y,.0052+.002*n(),n(),s)}}function Ks(i,t,e,n,s,{rise:o=0,cup:a=.45,own:r=0,flex:c=.03,light:l=!1,levels:h=[0]}={}){let{put:d,faces:f}=i,u=new O(-e.z,0,e.x),m=l?[[0,.22,.2],[.55,1,1],[.88,.62,.7]]:[[0,.2,.2],[.28,.7,.7],[.56,1,1],[.8,.86,.85],[.94,.5,.5]],x={form:Ze,tint:15,joint:null,flex:c,own:r},p=e.dot(In),g=(y,w,M)=>d(t.clone().addScaledVector(e,y*n).addScaledVector(u,w*s).add(new O(0,M,0)),{...x,u:.5+.5*w,t:y,side:.5+.22*w+.22*p}),_=y=>o*Math.sin(Js*fc(1,y*1.1)),R=m.map(([y,w,M])=>[g(y,-w,_(y)+a*M*s),g(y,0,_(y)),g(y,w,_(y)+a*M*s)]),b=g(1,0,_(1)+.2*a*s);for(let y of h){let w=f[y];for(let A=1;A<R.length;A++){let[T,L,C]=R[A-1],[D,E,I]=R[A];w.push(T,L,E,T,E,D,L,C,I,L,I,E)}let[M,v,S]=R.at(-1);w.push(M,v,b,v,S,b)}}function sp(i,t,e,n,s){let{put:o,faces:a}=i,r=t.R,c=n(),l=n()*Zt,h=s?6:8+Math.floor(n()*3),d=new O(t.x,e+.0015,t.z),f=(m,x,p,g)=>{let _=new O(ne(m),0,kt(m)),R=new O(-kt(m),0,ne(m)),b={form:Ze,tint:15,joint:null,flex:.03,own:c},y=(A,T,L)=>o(d.clone().addScaledVector(_,A*x).addScaledVector(R,T*p).add(new O(0,L,0)),{...b,u:.5+.5*T,t:A,side:.5+.22*T+.22*_.dot(In)}),w=y(0,0,0),M=y(.62,-1,.2*p),v=y(.62,1,.2*p),S=y(1,0,.05*p);for(let A of g)a[A].push(w,M,S,w,S,v)};for(let m=0;m<h;m++){let x=l+(m+.3*(n()-.5))/h*Zt,p=r*(.8+.3*n()),g=r*(.27+.07*n());Ks(i,d,new O(ne(x),0,kt(x)),p,g,{rise:r*(.06+.05*n()),cup:.4+.15*n(),own:c,light:s}),m%2===0&&f(x,p,g,[1])}let u=s?3:5;for(let m=0;m<u;m++){let x=l+(m+.5)/u*Zt;Ks(i,d.clone().add(new O(0,.002,0)),new O(ne(x),0,kt(x)),r*(.46+.12*n()),r*.22,{rise:r*.2,cup:.55,own:c,light:!0})}if(f(l,r,r*.5,[2]),f(l+Js,r,r*.5,[2]),f(l,r,r*.6,[3]),n()<.34){let m=n()<.6?1:2;for(let x=0;x<m;x++){let p=n()*Zt;dr(i,t.x+.02*r*ne(p),e,t.z+.02*r*kt(p),.01+r*(.5+.6*n()),[.008*ne(p),.008*kt(p)],ue,.0052+.0016*n(),n(),s)}}}function op(i,t,e,n,s){let{put:o,faces:a}=i,r=t.R,c=n(),l=n()*Zt;for(let h=0;h<3;h++){let d=l+h/3*Zt+.4*(n()-.5),f=new O(ne(d),.25,kt(d)).normalize(),u=new O(t.x,e+.002,t.z);if(Ks(i,u,f,r,.34*r,{rise:.12*r,cup:.5,own:c,flex:.05,light:!0}),h===0){let m=new O(-f.z,0,f.x),x={form:Ze,tint:15,joint:null,flex:.05,own:c,u:.5,side:.5},p=o(u,{...x,t:0}),g=o(u.clone().addScaledVector(f,.5*r).addScaledVector(m,-.3*r),{...x,t:.5}),_=o(u.clone().addScaledVector(f,r),{...x,t:1});a[1].push(p,g,_),a[2].push(p,g,_),a[3].push(p,g,_)}}n()<.34&&dr(i,t.x,e,t.z,.022+.018*n(),[.006,.004],Ct(t.x,t.z,22)<.5?Tt:ue,.0048+.0015*n(),n(),s)}function dc(i,t,e,n,s=!1){return ep(i,t,e,n,s).map((o,a)=>{let r=i(o.x,o.z),c=Nt(Math.round(o.x*7411+o.z*3907+a*131)&2147483647);return{x:o.x,y:r,z:o.z,sway:.35,shade:3,where:"sand",form:o.form,R:o.R,lee:o.lee,draw:l=>({cushion:ip,rosette:sp,sprig:op})[o.form](l,o,r,c,s)}})}var{min:Ag,max:Eg,floor:Tg}=Math,Zs={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655};var uc=[[8.96,-8.255,-.06,-.0118,1.1,.105],[14.095,-7.168,.0605,.0143,1.05,.105]],Rg=[-1.02,.725].map(i=>[Zs.mid[0]+Zs.along[0]*i,Zs.mid[1]+Zs.along[1]*i]);var{sin:Ke,cos:Be,max:_e,min:ie,PI:ap,hypot:te,sqrt:mc,log:cp}=Math,eo=2*ap,Qt=(i,t,e)=>i+(t-i)*e,lp=[{where:"line",from:[15.6,-1.2],to:[24.4,-4.6],heart:.34,wide:1.7,n:42,kinds:[Tt,Pe],seed:14,seen:[17,4.5]},{where:"bench",from:[25,6],to:[20,7],heart:.28,open:[.46,.72],wide:.74,n:26,kinds:[Tt,Fi],seed:455,seen:[25.2,.5]},{where:"walk",from:[13.45,4.4],to:[16.35,8.6],heart:.3,wide:.74,n:18,kinds:[Pe,Tt],seed:33,seen:[11.8,8.8]},{where:"shore",from:[37.4,-10.65],to:[31,-5.45],heart:.36,wide:1.25,n:28,kinds:[Tt,Pe],seed:13,seen:[31,-1]},{where:"crest",from:[8.9,-6.6],to:[15.9,-5.6],heart:.55,wide:1.35,n:24,kinds:[Tt,Fi],seed:2,seen:[11,1]},{where:"far",from:[17.55,-9.6],to:[26.35,-8.2],heart:.62,wide:1.05,n:26,kinds:[Pe,Tt],seed:33,seen:[19,0]},{where:"cups",from:[22.4,3.9],to:[18.6,5.3],heart:.5,wide:.42,n:10,kinds:[ue,Pn],seed:14,thin:!0,seen:[25.2,.5]},{where:"pins",from:[26.2,3.4],to:[23.6,4.4],heart:.5,wide:.36,n:9,kinds:[Pn,ue],seed:1,thin:!0,seen:[25.2,.5]},{where:"bells",from:[15.4,4.2],to:[17.6,7.4],heart:.35,wide:.4,n:8,kinds:[Ni,Pn],seed:10,thin:!0,seen:[11.8,8.8]},{where:"back",from:[-7.15,-12],to:[-2.25,-15],heart:.32,wide:.7,n:18,kinds:[ue,Tt],seed:270,seen:[-5.2,-8.8]}],hp=new O(.1,0,.28),pc=[.866,.5],no={[Tt]:.041,[Pe]:.037,[Fi]:.038,[ue]:.027,[Ni]:.019,[Pn]:.029,[Lt]:.036,[si]:.016},fp={[Pe]:.045,[ue]:.026,[Ni]:.004,[Pn]:.046,[Lt]:.06,[si]:.05},dp={[Tt]:.82,[Pe]:.86};var up=.072,pp=.05,mp=(i,t,e)=>{let n=ie(1,_e(0,(e-i)/(t-i)));return n*n*(3-2*n)},Qs=(i,t,e,n)=>{if(!i)return n;let s=mp(0,.61,Math.sqrt(.33*i.sample(t,e,0)+.67*i.sample(t,e,1))*.995);return _e(n*(1-.888*s),i.edge(t,e)>-.16?ie(n,up):0)},gp=1.06,xp=.3,vp=(i,t,e)=>t>3&&(i<1||i<2&&t>5&&e<.5)?1.3:i<t*.55||e<.25?.98:.66;function bp({from:i,to:t,heart:e,wide:n,n:s,kinds:o,seed:a,open:r,thin:c},l=()=>!0){let h=Nt(a),d=[],f=te(t[0]-i[0],t[1]-i[1]),u=(t[0]-i[0])/f,m=(t[1]-i[1])/f,x=()=>mc(-2*cp(1-.98*h()))*Be(eo*h()),p=(C,D)=>[i[0]+u*f*C-m*D,i[1]+m*f*C+u*D],g=[],_=s,R=(C,D,E,I)=>l(C,D)&&!g.some(P=>te(P[0]-C,P[1]-D)<(P[2]===E?1.05:4)*(P[3]+I)),b=(C,D,E,I)=>{let P=ie(I,_),[F,N]=p(C,D),U=ie(1,Math.abs(C-e)/(C<e?e:1-e)),B=h()*eo,G=[];if(P<1||C<0||C>1||r&&C>r[0]&&C<r[1]||!l(F,N))return null;for(let W=0;W<P;W++){let z=no[E]*vp(W,P,h())*(P===1?.8:1)*(.92+.16*h()),k=(W?Qt(.06,.135,(W-1)/_e(1,P-2))*(.85+.3*h()):.02*h())*ie(1,no[E]/.037);for(let V=0;V<14;V++){let j=B+W*2.4+.7*(h()-.5)+V*.9,K=F+k*Be(j),$=N+k*Ke(j);if(R(K,$,E,z)){g.push([K,$,E,z]),G.push({x:K,z:$,R:z,out:ie(1,k/.15)});break}k+=.006*ie(1,no[E]/.037)}}if(!G.length)return null;_-=G.length;let H={x:F,z:N,kind:E,k:U,stems:G};return d.push(H),H},y=h()<.5?-1:1,w=c?1:_e(2,Math.round(.1*s)),M=_e(3,Math.round(.24*s)),v=.1*n*x();_=s-w-M;let S=s>36?6:s>22?5:4;b(e,v,o[0],S+(h()<.5?1:0));for(let C of s>22?[-1,1]:[h()<.5?-1:1])for(let D=0;D<6&&!b(e+C*(.17+.14*h())/f,v-y*(.24+.16*h()),o[0],S-2+Math.floor(2*h()));D++);let A=C=>[e+(h()<e?-e:1-e)*Qt(.16,1,C),n*(.35+.5*h())*x()];for(let C=0;_>0&&C<40;C++){let D=d.some(U=>U.k>.6)?h():Qt(.55,.85,h()),[E,I]=A(D);if(te((E-e)*f,I-v)<.8)continue;let[F,N]=p(E,I);d.some(U=>te(U.x-F,U.z-N)<Qt(.42,1.1,h()))||b(E,I,o[0],_<5?_:3+Math.floor(Qt(3,1,D)*h()+.5))}_+=M;let T=null;for(let C=0;C<30&&_>w;C++){let D=T?T[0]+(.3+.3*h())/f*(h()<.5?-1:1):e+(h()-.3)*1.1/f,E=T?T[1]+y*.3*h():v+y*(.62+.25*h());b(D,E,o[1],ie(5,_-w))&&!T&&(T=[D,E])}_+=w;let L=[...d];for(let C=0;C<90&&_>0;C++){let D=L[Math.floor(L.length*h()**1.6)],E=h()*eo,I=.26+.75*h()**2,P=D.x+I*Be(E),F=D.z+I*Ke(E),N=((P-i[0])*u+(F-i[1])*m)/f,U=(F-i[1])*u-(P-i[0])*m;b(N,U,D.kind,1)}return d.sort((C,D)=>(C.x-D.x)*u+(C.z-D.z)*m)}var _p=(i,t)=>i<(t<.75?.2:.02)?.08:i<(t<.75?.34:.08)?.48:Qt(.82,1,i*7.3%1);function yp(i){for(let t=0;t<40;t++){let e=!1;if(i.forEach((n,s)=>{for(let o=0;o<s;o++){let a=i[o],r=1.02*(n.R+a.R),c=n.x-a.x,l=n.z-a.z,h=n.y-a.y,d=te(c,l),f=mc(_e(0,r*r-h*h));if(d>=f-1e-5)continue;let u=.5*(f-d),m=d>1e-6?c/d:1,x=d>1e-6?l/d:0;n.x+=u*m,n.z+=u*x,a.x-=u*m,a.z-=u*x,e=!0}}),!e)break}return i}var gc=(i,t,e)=>(n,s)=>i(n,s)>xp&&uc.every(([o,a])=>te(o-n,a-s)>.55)&&Dn(n,s,t,e)>.16,wp=(i,t,e)=>(n,s)=>gc(i,t,e)(n,s)&&[ti,Us,zs].every(o=>o.every(([a,r])=>te(a-n,r-s)>.78)),to={where:"edge",seed:989};function Mp(i,t,e=!1){let n=Nt(98901),s=[],o=[],a=(l,h,d,f,u,m,x,p,g=f)=>{if(i.edge(l,h)>-.025||!t(l,h)||i.stones?.some(R=>te(R.x-l,R.z-h)<R.r+.05)||o.some(([R,b,y,w])=>te(R-l,b-h)<(y===d?m:(m+w)*.55)))return;let _=[];for(let R=0;R<f;R++){let b=u*(R?.8+.22*n():1)*(.9+.2*n()),y=R?.03+.025*n():.006*n();for(let w=0;w<14;w++){let M=R*2.4+w*.9+n(),v=l+y*Be(M),S=h+y*Ke(M);if(i.edge(v,S)<-.015&&_.every(A=>te(A.x-v,A.z-S)>1.05*(A.R+b))){_.push({x:v,z:S,R:b,out:ie(1,y/.08)});break}y+=.007}}if(o.push([l,h,d,m]),!(!_.length||e&&x)){if(d===ue){let R=i.edge(l,h),b=ie(.12*Math.abs(Math.sin(l*91.7+h*47.3)*43758.5453%1),R>-.32?_e(0,R+.31):.12),y=.02,w=i.edge(l+y,h)-i.edge(l-y,h),M=i.edge(l,h+y)-i.edge(l,h-y),v=te(w,M)||1,S=-b*w/v,A=-b*M/v;if(t(l+S,h+A)&&i.edge(l+S,h+A)<i.edge(l,h)){l+=S,h+=A;for(let T of _)T.x+=S,T.z+=A}}s.push({x:l,z:h,kind:d,k:0,stems:e?_.slice(0,g):_,seen:p})}},r=(l,h)=>{let d=9;for(let[f,u]of ti)d=ie(d,te(f-l,u-h));return d<1.6},c=(l,h)=>_e(0,1-te(l-ti[0][0],h-ti[0][1])/9);return i.rims((l,h,d,f)=>{if(h>11.4||h<-15.8)return;let u=je(l*.55+7,h*.55+2),m=je(l*.16+40+3*d,h*.16-9+3*f),x=(r(l,h)?1.25:.62)*(1+.6*c(l,h)),p=m<.24?0:(.3+.7*ie(1,_e(0,(u-.34)/.3))**1.5)*x*1.12,g=[l+1.4*d,h+1.4*f],_=.45+1.25*je(l*.9+3,h*.9-5),R=Array.from({length:10},n),b=(w,M)=>_*(M?.03+.5*w**1.4:.03+.24*w**1.2),y=(w,M,v)=>[l-d*M-f*v*(w-.5),h-f*M+d*v*(w-.5)];if(R[0]<.1*p)for(let w=0,M=3+Math.floor(3.9*R[1]);w<M;w++)a(...y(n(),b(n(),!0),.7),Tt,1,.022*(.72+.56*Math.abs(Math.sin(l*517.3+h*91.1+w*13.7)*7741.3%1)),.08,n()<.34&&e,g);if(R[2]<.03*p*p){let w=2+Math.floor(2.4*R[3]),M=n(),v=.12+.16*n();for(let S=0;S<w;S++)a(...y(M+.22*(n()-.5),v+.12*n(),1),ue,3+Math.floor(3.9*n()),.02,.085,e&&S===w-1,g,3);R[3]>.45&&a(...y(M+(n()<.5?-.45:.45),.34+.4*n(),1),ue,2+Math.floor(2.4*n()),.02,.1,e,g,2)}if(R[4]<.023*p)for(let w=0,M=2+(R[5]<.45?1:0);w<M;w++)a(...y(n(),.1+b(n(),n()>.45),.7),Lt,1,.046,.14,!1,g);R[7]<.01*p&&!o.some(([w,M,v])=>v===si&&te(w-l,M-h)<6)&&a(...y(.5,b(R[8],!1),0),si,1+(R[9]<.5?1:0),.016,.12,!1,g)}),s}function xc(i,{light:t=!1,local:e=null,camp:n=null,drifts:s=lp,walk:o=null,shore:a=null,sea:r=.02}={}){let c=wp(i,e,n),l=(f,u)=>({x:m,z:x,kind:p,stems:g,seen:_=f.seen},R)=>{let b=i(m,x),y=Nt(f.seed*131+R*977),w=1-qo(m,x),M=gp*(1+(ga-1)*ie(1,_e(0,(Dn(m,x,e,n)-.36)/.56)))*ma(m,x),v=g.map(A=>{let T=Qs(o,A.x,A.z,M),L=T/M,C=(fp[p]??0)*(.35+.65*L)+Qt(.034,.003,g.length<2?.7:A.out)+.012*(y()-.5)+(y()<.16?.035*L:0),D=Math.sin(A.x*127.1+A.z*311.7)*43758.5453%1,E=Math.abs(D),I=p===ue&&y()<.3?.55*T*y():p===Tt&&E<.28?.4*T*E/.28:0,P={x:A.x,y:i(A.x,A.z)+T+ie(pp*(.55+.45*Math.abs(D*7.13%1)),C)-I,z:A.z,R:A.R*(.8+.2*L),out:A.out};return u.push(P),P}),S=y();return{x:m,y:b,z:x,sway:1,shade:3,where:f.where,lawn:w,draw:A=>{v.forEach(({x:T,y:L,z:C,R:D,out:E})=>{let I=te(_[0]-m,_[1]-x)||1,P=[(_[0]-m)/I,(_[1]-x)/I],F=y()*eo,N=te(T-m,C-x)||1,U=(T-m)/N,B=(C-x)/N,G=y()<.125,H=G?.1:Qt(.3,.75,y()),W=G?1.7:Qt(.05,.35,y()),z=new O((.4*pc[0]+.6*P[0])*H+.6*E*U+Be(F)*W,1,(.4*pc[1]+.6*P[1])*H+.6*E*B+Ke(F)*W).addScaledVector(hp,.6).normalize(),k=new O(T,L,C),V=k.clone().addScaledVector(z,-.26*D),j=_e(.05,L-b),K=.5,$={joint:V,flex:K,own:S},tt=new O(m+.014*U*y(),b-.02,x+.014*B*y()),q=(.1+.16*y())*j*(y()<.5?-1:1),Z=.78+.22*y(),st=V.z-tt.z,at=tt.x-V.x,dt=te(st,at)||1,ct=new O(Qt(m,V.x,.3)+q*st/dt,b+Qt(.5,.66,y())*j,Qt(x,V.z,.3)+q*at/dt),it=p===Lt?new O(V.x+.042*P[0]+.02*Be(F),b+.8*j,V.z+.042*P[1]+.02*Ke(F)):ct,Q=[0,.22,.45,.66,.84,1].map(ot=>{let ht=1-ot;return tt.clone().multiplyScalar(ht*ht).addScaledVector(it,2*ht*ot).addScaledVector(V,ot*ot)});A.stalk(Q,ot=>K*ie(1,_e(0,(ot.y-b)/j))**1.35,ot=>Z*(p===Lt?1.3:1)*Qt(.86,.46,ot),p===Lt?3:0,!1);let Y=(p===Tt||p===Lt)&&$e.value?.[p===Lt?"feather":"oxstem"];if(Y){let ot=Nt(Math.round(T*7919+C*104729)&2147483647),ht=p===Lt?1.25:1,ut=p===Lt;if(j>.1)for(let[ft,lt]of p===Lt?[[2,1],[3,.95]]:[[2,1]]){let St=Q[ft],me=new O(Be(F+2.2*ft),0,Ke(F+2.2*ft)),De=K*ie(1,_e(0,(St.y-b)/j))**1.35,Ie=(ut?.06:.046)*ht*lt*(.85+.3*ot());Di(A,Y[Math.floor(ot()*Y.length)],St,me,Ie,(ut?.016:.01)*ht*lt,ut?.42*Ie:.011*ht*lt,12+(ft&1),ot(),!1,["D"],()=>({joint:null,own:S,flex:De}))}}let J=Math.abs(Math.sin(T*71.3+C*157.9)*24634.6345%1);if(f!==to&&(p===Lt&&J>.34&&J<.6||p===Tt&&J>.74)){let ot=J*91,ht=new O(T+.06*Be(ot),b+(p===Lt?.86:.78)*(L-b),C+.06*Ke(ot)),ut=new O(Qt(m,ht.x,.4),b+.5*(L-b),Qt(x,ht.z,.4));A.stalk([0,.25,.5,.75,1].map(ft=>{let lt=1-ft;return new O(m,b-.02,x).multiplyScalar(lt*lt).addScaledVector(ut,2*lt*ft).addScaledVector(ht,ft*ft)}),ft=>K*ie(1,_e(0,(ft.y-b)/j))**1.35,ft=>Z*(p===Lt?1.2:.9)*Qt(.8,.5,ft),p===Lt?3:0,!1),Wa(A,ht,new O(.2*Be(ot),1,.2*Ke(ot)).normalize(),D*(p===Tt?.9:1),{kind:p,joint:ht.clone(),flex:K*.9,own:S,light:t,beside:!0})}if(p===Lt&&J<.34){let ot=J*57,ht=new O(T+.055*Be(ot),b+.62*(L-b),C+.055*Ke(ot)),ut=new O(Qt(m,ht.x,.4),b+.45*(L-b),Qt(x,ht.z,.4)),ft=ht.clone().add(new O(0,.03,0)).addScaledVector(new O(Be(ot),0,Ke(ot)),.006);A.stalk([0,.25,.5,.75,1].map(lt=>{let St=1-lt;return new O(m,b-.02,x).multiplyScalar(St*St).addScaledVector(ut,2*St*lt).addScaledVector(ft,lt*lt)}),lt=>K*ie(1,_e(0,(lt.y-b)/j))**1.35,lt=>Z*Qt(.8,.5,lt),3,!1),Ga(A,ft,new O(Be(ot),.2,Ke(ot)).normalize(),D,{joint:ft,flex:K*.9,own:S,light:t,crack:J<.1})}if(p===Lt&&J>.8&&f===to&&o){let ot=T,ht=C;for(let ut=0;ut<12&&o.edge(ot,ht)<.04;ut++){let lt=o.edge(ot+.02,ht)-o.edge(ot-.02,ht),St=o.edge(ot,ht+.02)-o.edge(ot,ht-.02),me=te(lt,St)||1;ot+=.04*lt/me,ht+=.04*St/me}o.edge(ot,ht)>=.04&&te(ot-T,ht-C)<.45&&qa(A,ot,i(ot,ht)+.004,ht,D,J*40,{own:S,light:t})}let et={[Ni]:Ba,[Pn]:Va,[Lt]:Ha,[si]:Xa}[p];if(et){A.noteHead(k,z,D,p,$),et(A,k,z,D,{...$,rand:y,light:t});return}let nt=_p(y(),D/no[p]),pt=D*(dp[p]??1)*(p===Tt&&nt<.3?.62:1);A.noteHead(k,z,pt,p,$),Xs(A,k,z,pt,{kind:p,open:nt,...$,rand:y,light:t})}),f!==to?ns(A,m,b,x,M,p,g.length<2?2:g.length>4?5:4,y):p===Lt?ns(A,m,b,x,Qs(o,m,x,M)*1.3,p,4+(Math.abs(Math.sin(m*19.3+x*41.9)*3719.3%1)<.5?1:0),Nt(Math.round(m*6151+x*3067)&2147483647)):p===ue?ns(A,m,b,x,Qs(o,m,x,M)*1.3,p,1+(y()<.5?1:0),y):p===Tt&&Math.abs(Math.sin(m*33.1+x*71.7)*9631.7%1)<.7&&ns(A,m,b,x,Qs(o,m,x,M)*1.2,p,2+(Math.abs(Math.sin(m*13.7+x*29.3)*5413.1%1)<.5?1:0),Nt(Math.round(m*4099+x*8297)&2147483647))}}},h=(f,u)=>{let m=[],x=u.map(l(f,m));return yp(m),x};return[...s.flatMap(f=>h(f,bp(f,c))),...o?h(to,Mp(o,gc(i,e,n),t)):[],...a?dc(i,r,a,(f,u,m)=>Dn(f,u,e,n)<m,t):[]]}At();At();var io="0,1,2,1,3,2,2,3,4,3,5,4,4,5,6,5,7,6",vc=[0,1,2,1,3,2,2,3,6],bc=[2,3,6];var Hg=new Float64Array(24);At();function _c(i,t,e,n,s,o){let a=i.position,r=i._root3q,c=n.elements,l=a.array,h=r.array;if(!(l instanceof Int16Array&&a.normalized&&h instanceof Int16Array))return()=>null;let d=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,f=a.offset||0,u=e.x/32767,m=e.y/32767,x=e.z/32767,p=c[0]/32767,g=c[5]/32767,_=c[10]/32767,R=s<=2.04?[2.04]:[1,4,8];function b(y,w,M,v,S,A,T){for(let L=y;L<w;L++){let C=t[L],D=t[L+1];if(C===D)continue;let E=h[C*4+3]*(8/32767);if(!E)continue;let I=c[12]+h[C*4]*p,P=c[13]+h[C*4+1]*g,F=c[14]+h[C*4+2]*_,N=(h[4*C]+32768>>11)*32+(h[4*C+2]+32768>>11),U=M[N];if(!U){U=new Float64Array(2+R.length*4);for(let j=0;j<U.length;j+=2)U[j]=1/0,U[j+1]=-1/0;M[N]=U,U.number=v.push(U)-1}T[L-y]=U.number,S[0]=Math.min(S[0],I),S[2]=Math.min(S[2],F),A[0]=Math.max(A[0],I),A[2]=Math.max(A[2],F);let B=0,G=0,H=0,W=0,z=0,k=0;for(let j=C*d+f,K=D*d+f;j<K;j+=d){let $=l[j],tt=l[j+2];B=Math.min(B,$),G=Math.max(G,$),H=Math.min(H,tt),W=Math.max(W,tt);let q=l[j+1];z=Math.min(z,q),k=Math.max(k,q)}let V=m*Math.min(1,E);U[0]=Math.min(U[0],P+z*V),U[1]=Math.max(U[1],P+k*V);for(let j=0;j<R.length;j++){let K=Math.min(E,R[j]),$=2+j*4;U[$]=Math.min(U[$],I+B*u*K),U[$+1]=Math.max(U[$+1],I+G*u*K),U[$+2]=Math.min(U[$+2],F+H*x*K),U[$+3]=Math.max(U[$+3],F+W*x*K)}}}return(y,w)=>{let M=[],v=R.map(()=>[]),S=[1/0,0,1/0],A=[-1/0,0,-1/0],T=new Uint16Array(w-y);b(y,w,[],M,S,A,T);for(let L of M)for(let C=0;C<R.length;C++){let D=new qe,E=2+C*4;D.min.set(L[E]-.39,L[0]-.19,L[E+2]-.39),D.max.set(L[E+1]+.39,L[1]+.02,L[E+3]+.39),v[C].push(D)}return{min:S,max:A,groups:v,knobs:o,tileOf:T}}}var ex=new jn;var Sp=i=>i!==0&&(i&1)===0,yc=(i,t)=>i?t?Math.max(2,i&-2):i|1:0,wc=(i,t,e)=>(i===4||i===6)&&t.length===(i-2)*3&&e.startsWith(t.join()+",");function Mc(i,t,e,n,s,o){if(i.getY(t+e-1)===i.getY(t)&&i.getX(t+e-1)===i.getX(t))return 0;let a=n+Math.min(i.getY(t),i.getY(t+1))*o.y-s;if(!(a>.05&&a<.8))return 0;for(let r=t;r<t+2;r++)i.setY(r,i.getY(r)-(a+.02)/o.y);return a}function Sc(i,t,e,n,s){let o=1/0,a=-1/0;for(let c=t;c<t+e;c++){let l=i.getY(c);l<o&&(o=l),l>a&&(a=l)}let r=n+o*s;return r>.03&&r<1&&(a-o)*s>.02?r+.02:0}function Ac(i,t,e,n,s){if(!(n>.05&&n<1))return 0;let o=1/0,a=-1/0;for(let r=t;r<t+e;r++){let c=i.getY(r);c<o&&(o=c),c>a&&(a=c)}if(n+o*s>.06||(a-o)*s<.02)return 0;for(let r=t;r<t+e;r++)i.setY(r,i.getY(r)+n/s);return n}function Ec(i,t,e){let n=s=>Math.max(-32767,Math.min(32767,Math.round(s)));for(let s=0;s<t.length;s++){let o=3*(t[s]+e[s]-2),a=o+3,r=o-6,c=o-3,l=0,h=0;for(let f=0;f<3;f++){let u=i[o+f]+i[a+f]-i[r+f]-i[c+f],m=i[a+f]-i[o+f];l+=u*u/4,h+=m*m}let d=Math.min(.8,.9*Math.sqrt(h)/Math.max(1,Math.sqrt(l)));for(let f=0;f<3;f++){let u=(i[o+f]+i[a+f])/2,m=u+d*(u-(i[r+f]+i[c+f])/2),x=.03*(i[a+f]-i[o+f]);i[o+f]=n(m-x),i[a+f]=n(m+x)}}}var Ap=.27,Ep=.23,ur=.22;function Tc(i,t,e,n){let s=0,o=[0,0,0,0];for(let a=e;a<n;){if(!Sp(t[a*4+3])){a++;continue}let r=a*3;a+=8;let c=0,l=0,h=!1,d=0,f=0,u=0,m=0,x=0,p=0;for(let y=0;y<4;y++){let w=r+y*6,M=i[w+3]-i[w],v=i[w+4]-i[w+1],S=i[w+5]-i[w+2],A=(i[w]+i[w+3])/2,T=(i[w+1]+i[w+4])/2,L=(i[w+2]+i[w+5])/2;o[y]=Math.sqrt(M*M+v*v+S*S),o[y]>l&&(l=o[y]),y&&(c+=Math.sqrt((A-m)**2+(T-x)**2+(L-p)**2),M*d+v*f+S*u<0&&(h=!0)),d=M,f=v,u=S,m=A,x=T,p=L}if(!c||!h&&l<=Ap*c&&o[3]<=ur*1.6*l)continue;s++;let g=Math.min(1,Ep*c/l),_=0,R=0,b=0;for(let y=0;y<4;y++){let w=r+y*6,M=(i[w+3]-i[w])*_+(i[w+4]-i[w+1])*R+(i[w+5]-i[w+2])*b<0?-1:1,v=M*.5*g*(y===3&&o[3]>ur*l?ur*l/o[3]:1);for(let S=0;S<3;S++){let A=(i[w+S]+i[w+S+3])/2,T=v*(i[w+S+3]-i[w+S]);i[w+S]=Math.round(A-T),i[w+S+3]=Math.round(A+T)}_=i[w+3]-i[w],R=i[w+4]-i[w+1],b=i[w+5]-i[w+2]}}return s}At();async function Rc(i,t,e,n){let s=new Uint32Array(i.count+1),o=new Uint16Array(i.count),a=0;for(let r=0;r<i.count;r++){r&&!(r&16383)&&await n();let c=i.getX(r);s[r+1]=s[r]+c,o[r]=Math.round(t.getX(r)*65535),(!e||o[r]<32768||o[r]===65535)&&(a+=c)}return{fileStart:s,bph:o,capacity:a}}function Cc(i){let t=i.position,e=i.color,n=i._height4;return!(Object.keys(i).length!==3||!t?.normalized||!e?.normalized||!n?.normalized||t.itemSize!==3||e.itemSize!==3||n.itemSize!==4||t.data?.stride!==4||e.data?.stride!==4||t.offset||e.offset||n.isInterleavedBufferAttribute||t.count!==e.count||t.count!==n.count||!(t.array instanceof Int16Array&&e.array instanceof Uint8Array&&n.array instanceof Uint8Array))}async function Pc(i,t,e,n,s=!1){let o=i.position,a=i.color,r=i._height4;if(!Cc(i))return null;let c=o.array,l=a.array,h=r.array,d=t.length-1,f=t[d],u=s||f===o.count,m=u?c:new Int16Array(3*f),x=u?l:new Uint8Array(4*f);function p(g,_){let R=3*t[g],b=4*t[g];for(let y=g;y<_;y++){let w=4*t[y+1];for(let M=4*e[y];b<w;M+=4)m[R++]=c[M],m[R++]=c[M+1],m[R++]=c[M+2],x[b++]=l[M],x[b++]=l[M+1],x[b++]=l[M+2],x[b++]=h[M]}}for(let g=0;g<d;g+=8192)g&&await n(),p(g,Math.min(g+8192,d));return{position:new xe(m.subarray(0,3*f),3,!0),rgb:x.subarray(0,4*f),paint:Lc(x)}}function Lc(i){return(t,e,n)=>{let s=new $n(i.subarray(4*e,4*n),4);t.setAttribute("color",new wn(s,3,0,!0)),t.setAttribute("_height4",new wn(s,1,3,!0))}}var rx=typeof window<"u"&&new URLSearchParams(location.search).has("embed")&&window.parent!==window;var Tp=11,fx=1<<Tp,dx=1<<23,Rp=64,ux=Rp+88;var Cp=32,Pp=Cp+128,Lp=Pp+64,Dp=Lp+48,px=Dp+8;var mx=255/720;var Dc=32768;async function Ip({attrs:i,patterns:t,tex:e,T:n,TM:s,scale:o,homeInverse:a,groundY:r,ground:c,footprint:l,half:h,maxWidth:d,breathe:f}){let u={attributes:i},m=new O,x=!!u.attributes.color,p=n.root.count,g=u.attributes.position.count,_={scale:o},R=Uint16Array.from({length:p},(q,Z)=>n.pat.getX(Z)),b=t.map(q=>q.join()===io),y=t.map(q=>q.length/3),w=t.map(q=>q.join()===io?h?bc:vc:q),M=hc(u,_.scale,a,c,l),v=h,{fileStart:S,bph:A,capacity:T}=await Rc(n.cnt,n.ph,v,f),L=new Int16Array(T*4),C=x?null:new Uint8Array(T*3),D=new Uint16Array(T),E=0,I=t.map(q=>wc(Math.max(...q)+1,q,io)),P=[],F=[],N=new Uint32Array(p+1),U=new Float32Array(p*3);for(let q=0;q<p;q++){(q&16383)===0&&q&&await f({type:"stage",stage:"expanding",frac:.6*q/p});let Z=Math.round(n.root.getX(q)*32767),st=Math.round(n.root.getY(q)*32767),at=Math.round(n.root.getZ(q)*32767);m.set(Z,st,at).divideScalar(32767).applyMatrix4(s),U[q*3]=m.x,U[q*3+1]=m.y,U[q*3+2]=m.z;let dt=S[q+1]-S[q],ct=A[q];if(N[q]=E,A[q]=ct===65535?0:ct,v&&A[q]>=Dc)continue;let it=M(m.x,m.y,m.z,S[q],dt,A[q]/65535),Q=it?dt:v?0:dt&1;if(!Q)continue;let Y=it?lc(m.x,m.y,m.z,a,r,u.attributes.position,S[q],_.scale):0;it&&!I[R[q]]&&(Y-=Sc(u.attributes.position,S[q],dt,m.y+Y-r(m.x,m.z),_.scale.y)),it&&I[R[q]]&&(P.push(E),F.push(dt),Mc(u.attributes.position,S[q],dt,m.y,r(m.x,m.z),_.scale)),it&&(Y-=Ac(u.attributes.position,S[q],dt,m.y+Y-r(m.x,m.z),_.scale.y));let J=st+Math.round(Y*(32767/s.elements[5])),et=yc(it,dt===8&&b[R[q]]);for(let nt=0;nt<Q;nt++){let pt=(E+nt)*4;L[pt]=Z,L[pt+1]=J,L[pt+2]=at,L[pt+3]=et,D[E+nt]=ct}if(C){let nt=Math.round(n.col.getX(q)*255),pt=Math.round(n.col.getY(q)*255),ot=Math.round(n.col.getZ(q)*255);for(let ht=0;ht<Q;ht++)C[(E+ht)*3]=nt,C[(E+ht)*3+1]=pt,C[(E+ht)*3+2]=ot}E+=Q}N[p]=E,S[p]!==g&&console.warn("meadow repack: vertex count mismatch",S[p],g);let B=q=>N[q+1]>N[q]&&L[N[q]*4+3]!==0,G={};{let q=new O,Z=new Fe,st=new O;s.decompose(q,Z,st),Math.abs(Z.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),G.c=q.toArray(),G.h=st.toArray()}u.attributes._height&&!u.attributes._height4&&(u.attributes._height4=u.attributes._height,delete u.attributes._height);let H={},W=q=>{let Z=q.isInterleavedBufferAttribute?q.data.array:q.array,st=q.itemSize,at=q.isInterleavedBufferAttribute?q.data.stride:st,dt=q.isInterleavedBufferAttribute?q.offset:0,ct=new Z.constructor(E*st);for(let it=0;it<p;it++){let Q=N[it+1]-N[it];if(!Q)continue;let Y=N[it]*st,J=S[it]*at+dt;for(let et=0;et<Q;et++,Y+=st,J+=at)for(let nt=0;nt<st;nt++)ct[Y+nt]=Z[J+nt]}return new xe(ct,st,q.normalized)},z=await Pc(u.attributes,N,S,f,!v);if(z){H.position=z.position,Ec(z.position.array,P,F);for(let q=0;q<p;q+=32768)Tc(z.position.array,L,N[q],N[Math.min(p,q+32768)]),await f()}else for(let[q,Z]of Object.entries(u.attributes))H[q]=E<g?W(Z):Z;v&&await f(),H._root3q=new xe(L.subarray(0,E*4),4,!0),H._phase=new xe(D.subarray(0,E),1,!0),C&&(H.color=new xe(C.subarray(0,E*3),3,!0));let k=_c(H,N,_.scale,s,d,null),V=e.bladeChunks&&e.bladeChunks.length?e.bladeChunks:[{bladeStart:0,bladeCount:p}],j=(q,Z)=>m.set(q[Z],q[Z+1],q[Z+2]).divideScalar(32767).applyMatrix4(s).toArray().map(Math.fround),K=(q,Z,st)=>{if(!q.runs)return $(Z,st);let at=Math.ceil(q.bladeCount/4),dt=q.runs.slice(Math.floor((Z-q.bladeStart)/at),Math.ceil((st-q.bladeStart)/at)),ct=dt.map(Q=>j(Q,0)),it=dt.map(Q=>j(Q,3));return{min:[0,1,2].map(Q=>Math.min(...ct.map(Y=>Y[Q]))),max:[0,1,2].map(Q=>Math.max(...it.map(Y=>Y[Q])))}};function $(q,Z){let st=1/0,at=1/0,dt=1/0,ct=-1/0,it=-1/0,Q=-1/0;for(let Y=q*3;Y<Z*3;Y+=3){let J=U[Y],et=U[Y+1],nt=U[Y+2];st=Math.min(st,J),at=Math.min(at,et),dt=Math.min(dt,nt),ct=Math.max(ct,J),it=Math.max(it,et),Q=Math.max(Q,nt)}return{min:[st,at,dt],max:[ct,it,Q]}}let tt=[];for(let q=0;q<V.length;q++){let Z=V[q],st=Z.bladeStart+Z.bladeCount,{min:at,max:dt}=K(Z,Z.bladeStart,st),ct=Z.max?[0,1,2].map(J=>Math.max(Z.max[J]-dt[J],at[J]-Z.min[J],0)):[1,1,1],it=Math.ceil(Z.bladeCount/4),Q=v?N:S,Y=Z.bladeStart;for(;Y<st;){let J=Y,et=0;for(;J<st&&J-Y<it;){let Pt=Q[J+1]-Q[J];if(et+Pt>65535)break;et+=Pt,J++}J===Y&&(J=Y+1);let nt=1048576,pt=k(Y,J),{tileOf:ot}=pt,ht=new Float64Array(J-Y),ut=0,ft=0,lt=0;for(let Pt=Y;Pt<J;Pt++)B(Pt)&&(ht[ut++]=(ot[Pt-Y]*65536+A[Pt])*nt+(Pt-Y),ft+=y[R[Pt]]||0,lt+=w[R[Pt]]?.length||0);ht.subarray(0,ut).sort();let St=new Uint16Array(ft*3+lt),me=new Float32Array(ut),De=new Uint32Array(ut),Ie=new Uint32Array(ut),en=ft*3,mn=N[Y],nn=N[J],sn=0,li=0,hi=en;pt.first=new Uint32Array(pt.groups[0].length+1).fill(ut),delete pt.tileOf;for(let Pt=0;Pt<ut;Pt++){let Hi=Y+ht[Pt]%nt,tl=A[Hi];for(;li<=ot[Hi-Y];)pt.first[li++]=Pt;let Sr=t[R[Hi]],Ar=N[Hi]-mn;for(let Bn=0;Bn<Sr.length;Bn++)St[sn++]=Ar+Sr[Bn];me[Pt]=Math.fround(tl/65535),De[Pt]=sn;let Er=w[R[Hi]];for(let Bn=0;Bn<Er.length;Bn++)St[hi++]=Ar+Er[Bn];Ie[Pt]=hi}let{min:wr,max:Mr}=K(Z,Y,J);for(let Pt=0;Pt<3;Pt++)wr[Pt]-=ct[Pt],Mr[Pt]+=ct[Pt];tt.push({vA:mn,vB:nn,index:St,min:wr,max:Mr,lodR1:me,lodEnd:De,slimEnd:Ie,whole:en,cells:pt}),Y=J}await f({type:"stage",stage:"expanding",frac:.6+.4*(q+1)/V.length})}return{nb:p,nv:g,v:E,patterns:t.length,streams:H,packed:z,chunks:tt,rq:G}}var Fp=i=>[...Object.values(i.attrs),...Object.values(i.T)].filter(Boolean).map(t=>t.array),Fc=i=>[...new Set(Fp(i).map(t=>t.buffer))];var Np=i=>i&&(i.isInterleavedBufferAttribute?{i:1,array:i.data.array,stride:i.data.stride,itemSize:i.itemSize,offset:i.offset,normalized:i.normalized}:{array:i.array,itemSize:i.itemSize,normalized:i.normalized}),Ic=i=>i&&(i.i?new wn(new $n(i.array,i.stride),i.itemSize,i.offset,i.normalized):new xe(i.array,i.itemSize,i.normalized)),pr=(i,t)=>Object.fromEntries(Object.entries(i).map(([e,n])=>[e,t(n)]));async function Nc(i,t,e){let n=structuredClone(i),s=n.ground&&{tex:{image:n.ground.image},uniforms:{uGroundBox:{value:new yn(...n.ground.box)}}},o=await Ip({attrs:pr(n.attrs,Ic),patterns:n.patterns,tex:n.tex,T:pr(n.T,Ic),TM:new Kt().fromArray(n.TM),scale:new O(...n.scale),homeInverse:n.homeInverse,groundY:n.grid?(h,d)=>t(n.grid,h,d):()=>0,ground:s,footprint:n.footprint,half:n.half,maxWidth:n.maxWidth,breathe:e});if(!o.packed)return null;let a=o.chunks.map(({cells:{groups:h,...d},...f})=>({...f,cells:{...d,groups:h.map(u=>Float64Array.from(u.flatMap(m=>[m.min.x,m.min.y,m.min.z,m.max.x,m.max.y,m.max.z])))}})),r={...o,streams:pr(o.streams,Np),packed:{rgb:o.packed.rgb},chunks:a},c=new Set,l=h=>{h?.buffer&&!c.has(h.buffer)&&c.add(h.buffer)};for(let h of Object.values(r.streams))l(h.array);l(r.packed.rgb);for(let h of a)for(let d of[h.index,h.lodR1,h.lodEnd,h.slimEnd,h.cells.first,...h.cells.groups])l(d);return{out:r,transfer:[...c]}}At();function kc(i,t,e,n=320){let s=new Uint16Array(n*n*4),o=Oo.toHalfFloat;for(let a=0,r=0;a<n;a++)for(let c=0;c<n;c++){let l=i.x+(c+.5)/n*i.z,h=i.y+(a+.5)/n*i.w,d=t(l,h);s[r++]=o(d),s[r++]=o(d>-.06?Math.max(-.5,Math.min(1,e(l,h))):-.5),s[r++]=o(Go(l,h)[0]),s[r++]=o(Wo(l,h))}return s}At();At();At();Uc();At();var{cos:Fx,sin:Nx,abs:kx,PI:Ux}=Math,zc=-1.921;var zx=new zt;var{sin:so,cos:Oc,min:Up,max:mr,round:Bc,PI:zp}=Math,Op=i=>Up(1,mr(0,i)),pn=(i,t,e)=>i+(t-i)*e,Qe=(i,t,e,n)=>Array.from({length:n+1},(s,o)=>{let a=o/n,r=1-a;return i.clone().multiplyScalar(r*r).addScaledVector(t,2*r*a).addScaledVector(e,a*a)}),zi=1,ri=4;function rs(i,t,e,n,s){let o=(u,m,x)=>new O(e.x+u,m,x).applyMatrix4(t),a=(u,m,x)=>new O(u,m,x).transformDirection(t),r=u=>Op((u-e.rim)/.36)**1.35,c=u=>r(u.y-t.elements[13]);return{P:o,W:a,up:r,high:c,broad:(u,m,x,p,g,_={})=>i.broad(o(u,m,x),a(so(p),-Oc(p),(_.out??.3)*(_.back?-1:1)),g,g*(_.wide??.46),{flex:_.flex??r(m),rand:n,own:n(),bend:.22,mixes:_.mixes,face:a(.55*so(p)+.5*(n()-.5),.42+.3*n(),_.back?-1:1),plain:!!_.plain}),bloom:([u,m,x,p,g,_,R,b,y])=>{let w=a(p,g,_),M=o(u,m,x),v=M.clone().addScaledVector(w,-.26*R),S=o(u*.8,e.soil,.905+.05*n()),A=S.clone().lerp(v,.6).addScaledVector(w,-.03);A.y=mr(A.y,pn(S.y,v.y,.62)),i.stalk(Qe(S,A,v,s?2:4),c,T=>pn(1.05,.8,T),0),i.bloom(M,w,R,{tint:b,petals:5+Math.floor(n()*2.4),open:y,joint:v,flex:r(m),own:n(),rand:n})},bud:([u,m,x,p])=>{let g=a(u*1.1,.86,.42),_=o(u,m,x),R=o(u*.82,e.soil,.92);i.stalk(Qe(R,R.clone().lerp(_,.6).addScaledVector(g,.02),_,s?2:3),c,()=>.72,0,!1),i.bud(_,g,.0165,{form:Cn,tint:p,joint:_,flex:r(m),own:n()})},trail:([u,m,x],{long:p=[.092,.034],every:g=20,young:_=.68,old:R=[1,4,1,2]}={})=>{let b=e.deep||0,y=o(u,e.rim+.055,1.045+b),w=o(u+x,m,1.11+b+.1*mr(0,e.rim-.16-m)),M=Qe(y,o(u+.3*x,e.rim+.006,1.118+b),w,8),v=Bc((e.rim-m)*g)+2;i.stalk(Qe(o(u*.9,e.soil,.97),o(u,e.rim+.07,1+b),y,2),()=>.04,()=>.8,0,!1),i.stalk(M,()=>.05,S=>pn(.75,.45,S),0,!1);for(let S=0;S<=v;S++){let A=S/v,T=M[Bc(A*8)],L=S%2?1:-1,C=pn(...p,A)*(.82+.36*n()),D=S===v?.1:L*(.7+.45*n());i.broad(T.clone(),a(so(D),-Oc(D),.22+.12*n()),C,C*.46,{flex:.05+.1*A,rand:n,own:n(),bend:.06,mixes:A>_?[0,3,0]:R,face:a(.4*so(D),.35,1),plain:A>.34})}}}}var Fn={x:zc,rim:.611,soil:.563},Bp=[[.105,.79,1.09,.25,.85,.45,.066,ri,.85],[.27,.842,1.02,.62,.72,.32,.056,zi,.72],[-.375,.775,1.085,-.3,-.6,.76,.062,zi,.62],[-.215,.86,.98,-.45,.85,.25,.05,ri,.66]];function Vc(i,t,e=!1){let n=Nt(4421),{P:s,W:o,high:a,broad:r,bloom:c,bud:l,trail:h}=rs(i,t,Fn,n,e),d=Fn.rim,f=e?11:16;for(let p=0;p<f;p++){let g=pn(-.47,.47,(p+.2+.6*n())/f),_=p%2;r(g,d+(_?.062:.01)+.03*n(),(_?.875:.955)+.03*n(),zp-g*1.5+(n()-.5)*1.6,.12+.055*n(),{mixes:_?[5,4,5]:[4,5],plain:!0,out:.18,wide:.5})}let u=e?11:18;for(let p=0;p<u;p++){let g=pn(-.48,.48,(p+.15+.7*n())/u),_=p%3;r(g,d+[.12,.07,.025][_]+.035*n(),[.955,1.01,1.05][_]+.02*n(),g*2+(n()<.5?-1:1)*[1.8,1.1,.7][_]*(.5+.7*n()),pn(.048,.115,n()**.8),{mixes:[1,4,0,1,3,4],out:.25+.25*n()})}for(let[p,g,_,R,b,y]of[[-.18,.695,1.105,-.55,.165,6],[-.06,.665,1.115,.55,.14,0],[.215,.672,1.112,-.15,.15,6],[.405,.715,1.075,1.1,.135,3],[-.455,.69,1.07,-1.15,.12,6]])r(p,g,_,R,b,{mixes:[y],out:.42});let m=e?3:6;for(let p=0;p<m;p++){let g=pn(-.1,.46,(p+n())/m);r(g,d+.1+.09*n(),1+.03*n(),(n()-.5)*4,.045+.028*n(),{mixes:[0,3,0],out:.3})}Bp.forEach(c),l([.02,.872,.985,ri]);let x=e?3:4;for(let p=0;p<x;p++){let g=p/(x-1);i.blade(s(.36+.06*n(),Fn.soil,.9+.06*n()),o(pn(-.1,.42,g),1,.1+.3*n()),.36+.1*n(),.0105+.004*n(),{flex:a(s(0,.86,0)),rand:n,own:n(),over:.55+.35*n(),mixes:[0,1,3]})}for(let p of[[-.445,.33,-.06],[.335,.47,.045],[.452,.322,.07]])h(p)}At();var{sin:Nn,cos:ai,min:Un,max:oo,abs:Vp,PI:Wc}=Math,Hp=2*Wc,Hc=i=>Un(1,oo(0,i)),Gt=(i,t,e)=>i+(t-i)*e,Gc=new O(.84,.242,.485).normalize(),Mt=new O(0,1,0),kn=0,gr=1,Gp=2,Wp=3,tn=0,wt=1,ye=2,qp=3,vt=4,Oi=5,Le=6,Xp=7,jp=[i=>2.72*i**.6*(1-i)**.9,i=>2.13*i**.5*(1-i)**.6,i=>1.83*i**.35*(1-i)**.8],xr=(i,t,e,n)=>Array.from({length:n+1},(s,o)=>{let a=o/n,r=1-a;return i.clone().multiplyScalar(r*r).addScaledVector(t,2*r*a).addScaledVector(e,a*a)}),vr=new Map;function $p(i,t){let e=i*16+t;if(vr.has(e))return vr.get(e);let n=jp[i],s=Array.from({length:t+1},(o,a)=>n(a/t)*1.07+.03);for(let o=0;o<40;o++)for(let a=1;a<60;a++){let r=a/60*t,c=Un(t-1,Math.floor(r)),l=r-c,h=n(a/60)*1.06+.02-Gt(s[c],s[c+1],l);h>0&&(s[c]=Un(1.098,s[c]+h*(1-l)),s[c+1]=Un(1.098,s[c+1]+h*l))}return vr.set(e,s),s}function ci(i,{out:t,rand:e,light:n=!1}){let s=Mt.clone().cross(t).normalize(),o=(M,v=0)=>t.clone().multiplyScalar(ai(M)).addScaledVector(s,Nn(M)).setY(v).normalize(),a=M=>M[Math.floor(e()*M.length)],r={y:0},c=M=>.9*Hc((M.y-r.y)/.5)**1.35;function l(M,v,S,A,T,{over:L=.8,mixes:C=[wt],day:D=[.45,1],twist:E=(e()-.5)*.9,rows:I=0,far:P=!1,lie:F=null,flat:N=null,thin:U=!1}={}){let B=I||(n?3:5),G=(N||new O(S.x,0,S.z)).clone();G.lengthSq()<1e-6&&G.copy(t),G.normalize();let H=G.clone().cross(Mt).normalize(),W=!U&&M===kn&&A<.2&&e()<.22?(e()<.5?-1:1)*2.2:0,z=e(),k=$p(M,B),V=it=>v.clone().addScaledVector(S,A*it).addScaledVector(G,A*.3*L*it*it).addScaledVector(Mt,-A*.55*L*it**2.4),j=a(C),K=c(v);if(F){let it=V(.6).sub(v).normalize(),Q=F.clone().addScaledVector(it,-F.dot(it)).normalize();H.copy(it.cross(Q)).normalize()}let $=it=>{let Q=V(Un(1,it+.04)).sub(V(oo(0,it-.04))).normalize();return H.clone().applyAxisAngle(Q,E*(it-.25)+W*Hc((it-.1)*2.5))},tt=$(.5).dot(Gc)>0?1:-1,q=(it,Q,Y)=>i.put(V(Q).addScaledVector($(Q),it*T).addScaledVector(Mt,Y*T),{form:er,tint:M*8+j,u:Gt(D[0],D[1],Q),t:Q,side:.5+.455*it*tt,joint:v,flex:K,own:z}),Z=[],st=[],at=[];for(let it=0;it<=B;it++){let Q=it/B;Z.push(q(-k[it],Q,.1)),st.push(n||U||it===0||it===B?-1:q(0,Q,-.16)),at.push(q(k[it],Q,.1))}for(let it=0;it<B;it++){let[Q,Y,J,et]=[Z[it],at[it],Z[it+1],at[it+1]],nt=st[it],pt=st[it+1];n||U?i.face([0],Q,Y,J,J,Y,et):nt<0?i.face([0],Q,pt,J,Q,Y,pt,Y,et,pt):pt<0?i.face([0],Q,nt,J,nt,et,J,nt,Y,et):i.face([0],Q,nt,J,J,nt,pt,nt,Y,pt,pt,Y,et)}let dt=B+1>>1,ct=M===kn?1:B>3?2:1;i.face([1],Z[0],at[0],Z[ct],Z[ct],at[0],at[ct]),ct!==dt&&i.face([1],Z[ct],at[ct],Z[dt],Z[dt],at[ct],at[dt]),i.face([1],Z[dt],at[dt],Z[B]),(!U||P)&&i.face([2],Z[ct],at[ct],Z[B]),P&&(i.face([2],Z[0],at[ct],Z[ct]),i.face([3],Z[ct],at[ct],Z[B]))}function h(M,v,S,A,{mixes:T=[Oi,vt],back:L=.15,day:C=[.2,.9],low:D=!1}={}){u(M);let E=o(v),I=Mt.clone().cross(E),P=a(T),F=e(),N=I.dot(Gc)>0?1:-1,U=(k,V)=>{let j=M.clone().addScaledVector(I,k*S*.5*(1-.12*V*V)).addScaledVector(Mt,V*A*(1-.1*k*k)-.04).addScaledVector(E,-L*A*V-.06*S*k*k+.16*S*(1-k*k)+.12*A*Nn(Wc*V)*(1-.5*k*k));return i.put(j,{form:er,tint:Wp*8+P,u:Gt(C[0],C[1],V),t:V,side:.5+.5*k*N,joint:null,flex:.5*c(j),own:F})},B=[-1,0,1],G=n||D?[0,1]:[0,.55,1],H=B.map(k=>G.map(V=>U(k,V)));for(let k=0;k<B.length-1;k++)for(let V=0;V<G.length-1;V++)i.face([0],H[k][V],H[k+1][V],H[k][V+1],H[k][V+1],H[k+1][V],H[k+1][V+1]);let W=B.length-1,z=G.length-1;i.face([1],H[0][0],H[W][0],H[0][z],H[0][z],H[W][0],H[W][z]),i.face([2,3],H[0][0],H[W][0],H[0][z],H[0][z],H[W][0],H[W][z])}function d(M,v,S,{n:A=n?4:7,mixes:T=[Oi,vt,vt],long:L=.13}={}){u(M);for(let C=0;C<A;C++){let D=((C+.2+.6*e())/A*2-1)*.46,E=D*2.4+(e()-.5)*1.2,I=.35+.8*e(),P=o(E).multiplyScalar(ai(I)).addScaledVector(Mt,Nn(I)),F=L*(.7+.7*e());l(e()<.5?gr:kn,M.clone().addScaledVector(s,D*v).addScaledVector(Mt,S*(.62-1.1*D*D)+.05*(e()-.5)).addScaledVector(t,.03),P,F,F*(.24+.14*e()),{over:.5+.8*e(),mixes:T,day:[.3,1],rows:3,far:C%2===0})}}let f=(M,v=1.4,S=!1,A=0)=>i.stalk(M,c,T=>v*Gt(1,.45,T),A,S),u=M=>{r.y=M.y};function m(M,{H:v=.42,a:S=0,lean:A=.12,leaves:T=7,mixes:L=[Le,wt,tn],low:C=[vt,wt],day:D=1}={}){u(M);let E=o(S),I=M.clone().addScaledVector(E,v*A).addScaledVector(Mt,v*.86),P=M.clone().addScaledVector(E,-v*.04).addScaledVector(Mt,v*.5),F=xr(M.clone().addScaledVector(Mt,-.03),P,I,n?3:5),N=B=>{let G=1-B;return F[0].clone().multiplyScalar(G*G).addScaledVector(P,2*G*B).addScaledVector(I,B*B)},U=e()*Hp;f(F,1.9,!0);for(let B=0;B<T;B++){let G=B/(T-1),H=U+B*2.4+(e()-.5)*.5,W=o(H),z=W.dot(t),k=Gt(.55,1.25,G**1.4)+.2*(e()-.5),V=W.multiplyScalar(ai(k)).addScaledVector(Mt,Nn(k)),j=v*Gt(.62,.4,G)*(.85+.3*e())*(z<-.3?.85:1);l(kn,N(Gt(.2,.98,G)),V,j,j*Gt(.125,.155,e()),{over:Gt(1.15,.45,G)*(.8+.4*e()),mixes:G<.34?C:L,day:[Gt(.15,.62,G)*D,Gt(.7,1.2,G)*D],twist:(e()-.5)*1.5,far:G>.3&&G<.75})}}function x(M,{H:v=.28,a:S=0,lean:A=.8,pairs:T=3,size:L=.062,mixes:C=[wt,ye,vt],day:D=1}={}){u(M);let E=o(S),I=M.clone().addScaledVector(E,v*A).addScaledVector(Mt,v*.92),P=M.clone().addScaledVector(E,v*A*.18).addScaledVector(Mt,v*.78),F=M.clone().addScaledVector(Mt,-.03),N=W=>{let z=1-W;return F.clone().multiplyScalar(z*z).addScaledVector(P,2*z*W).addScaledVector(I,W*W)};f(xr(F,P,I,n?3:5),1.4);let U=Mt.clone().addScaledVector(t,.9).normalize(),B=Mt.clone().cross(E).normalize();for(let W=0;W<T;W++){let z=Gt(.38,.88,W/oo(1,T-1)),k=N(z),V=N(Un(1,z+.05)).sub(N(z-.05)).normalize();for(let j of[-1,1]){let K=V.clone().multiplyScalar(.5).addScaledVector(B,j*(.75+.3*e())).addScaledVector(Mt,.1*e()).normalize(),$=L*Gt(1.15,.8,z)*(.8+.4*e());l(gr,k,K,$,$*.33,{over:.35,mixes:C,day:[.35*D+.25*z,(.6+.7*z)*D],twist:(e()-.5)*.5,rows:3,lie:U})}}let G=N(1).sub(N(.92)).normalize(),H=L*.95;l(gr,I,G,H,H*.33,{over:.4,mixes:C,day:[.8*D,1.2*D],twist:0,rows:3,lie:U})}function p(M,{long:v=.3,a:S=0,spread:A=1.9,fronds:T=6,mixes:L=[wt,vt],day:C=1}={}){u(M);for(let D=0;D<T;D++){let E=(D+.5)/T*2-1,I=S+E*A+.3*(e()-.5),P=1.3-.22*Vp(E)+.25*(e()-.5),F=o(I).multiplyScalar(ai(P)).addScaledVector(Mt,Nn(P)),N=v*(.75+.4*e());l(Gp,M.clone().addScaledVector(Mt,-.01),F,N,N*.19,{over:.75+.35*e(),mixes:L,day:[.05,1.15*C],twist:(e()-.5)*.6,rows:n?3:4,far:D%2===0})}}function g(M,{size:v=1,a:S=0,leaves:A=7,large:T=0,dim:L=1,dark:C=[vt,wt],front:D=[Le,wt,wt],round:E=!1}={}){u(M);let I={[tn]:0,[wt]:1,[ye]:2,[qp]:3,[vt]:4,[Oi]:5,[Le]:6,[Xp]:2};for(let P=0;P<A;P++){let F=P/(A-1),N=S+(P%2?1:-1)*(.25+1.5*e())*Gt(1.1,.8,F),U=o(N),B=v*Gt(.29,.195,F)*(.85+.35*e())*(E?1.22:1),G=v*Gt(.05,.19,F),H=M.clone().addScaledVector(U,G).addScaledVector(Mt,B),W=P>=A-T,z=Un(v*(W?.132:Gt(.085,.105,F))*(.75+.5*e()),(B-.03)/.72),k=M.clone().addScaledVector(U,G*.3).addScaledVector(s,.05*v*(e()-.5)).addScaledVector(Mt,-.03);f(xr(k,k.clone().lerp(H,.25).addScaledVector(Mt,B*.5),H,n?2:4),1.05,!1,2),i.broad(H,U.clone().multiplyScalar(.75).addScaledVector(Mt,E?Gt(-.16,-.02,F):Gt(-.45,-.3,F)).normalize(),E?z*.92:z,E?z*.69:z*.47,{flex:c(H),rand:e,own:e(),bend:E?.08:.24,cup:E?.4:.24,kin:E?1:0,mixes:(E?F<.45?[wt,ye]:[ye,Le,wt]:F<.45?C:D).map(V=>I[V]),face:(P%6===4&&!E?Mt.clone().multiplyScalar(-.5):Mt.clone()).addScaledVector(t,E?.3:P%6===4?-.8:W?.9:.5).addScaledVector(s,P%3===1?N>S?1.7:-1.7:.5*(e()-.5)),plain:F<.45,day:F<.3?.35:W?L:1})}}function _(M,{H:v=.3,a:S=0,n:A=4,mixes:T=[wt,tn,vt],day:L=1}={}){u(M);for(let C=0;C<A;C++){let D=S+(C/oo(1,A-1)*2-1)*1.7+.5*(e()-.5),E=1.32-.3*e(),I=o(D).multiplyScalar(ai(E)).addScaledVector(Mt,Nn(E)),P=v*(.8+.45*e());l(kn,M.clone().addScaledVector(o(D),.015).addScaledVector(Mt,-.02),I,P,.0105+.005*e(),{over:.35+.6*e(),mixes:T,day:[0,1.2*L],twist:(e()-.5)*1.6,thin:!0})}}function R(M,{H:v=.5,a:S=1.2,mixes:A=[vt],day:T=1,wide:L=.0085}={}){u(M);let C=o(S).multiplyScalar(.42).addScaledVector(Mt,.9).normalize();l(kn,M.clone().addScaledVector(Mt,-.02),C,v,L,{over:1.25+.4*e(),mixes:A,day:[.1,1.2*T],twist:(e()-.5)*1.2,thin:!0,rows:n?5:8,far:!0})}function b(M,{w:v=.5,H:S=.4,n:A=8,deep:T=.3,mixes:L=[[Oi,vt],[wt,ye,vt],[Le,tn,wt]]}={}){u(M);let C=n?Math.ceil(A*.6):A;for(let D=0;D<C;D++){let E=D/(C-1),I=Un(2,Math.floor(E*3)),P=D%2?1:-1,F=P*v*(.1+.34*e()),N=-P*(.22+.5*e()),U=S*Gt(1.12,.66,E)*(.85+.3*e()),B=s.clone().multiplyScalar(Nn(N)).addScaledVector(t,.1+.22*E).addScaledVector(Mt,ai(N)).normalize();l(kn,M.clone().addScaledVector(s,F).addScaledVector(t,T*(E-.5)).addScaledVector(Mt,-.02),B,U,U*Gt(.052,.078,e()),{over:.28+.42*e(),mixes:L[I],day:[[.05,.45],[.05,.85],[.15,1.2]][I],twist:(e()-.5)*1.2,rows:n?3:5})}}let y=(M,v,S=.17)=>{h(M,0,v,S,{mixes:[vt],back:.1,day:[.1,1.1],low:!0}),d(M,v*.9,S*.8,{n:3,mixes:[vt,wt],long:.1})};function w(M,v,{n:S=14,H:A=.21,mixes:T=[Le,tn,wt,Le]}={}){u(M);for(let L=0;L<S;L++){let C=((L+e())/S-.5)*v,D=(e()-.5)*3.4,E=1+.45*e(),I=o(D).multiplyScalar(ai(E)).addScaledVector(Mt,Nn(E));l(kn,M.clone().addScaledVector(s,C).addScaledVector(t,(e()-.5)*.16).addScaledVector(Mt,-.02),I,A*(.65+.8*e()),.006+.004*e(),{over:.4+.7*e(),mixes:T,day:[.1,1],thin:!0,rows:3})}}return{leaf:l,mass:h,rough:d,stem:f,lily:m,sprig:x,fern:p,hearts:g,blades:_,arc:R,cross:b,turf:w,foot:y,way:o,along:s}}var br=new O(0,1,0);var Yp=[{x:3.34,z:1.08,draw(i,t){i.mass(t(.06,-.18),0,.52,.19),i.hearts(t(.14,.05),{size:.8,a:.1,leaves:6,round:!0}),i.hearts(t(-.19,.36),{size:.66,a:-.5,leaves:5,front:[wt,ye],round:!0}),i.foot(t(-.12,.35),.24)}},{x:3.87,z:1.1,draw(i,t,e){i.mass(t(-.06,-.21),0,.6,.21,{mixes:[vt,wt]}),i.mass(t(.2,-.09),.1,.52,.2,{mixes:[vt]}),i.lily(t(-.12,-.02),{H:.33,a:-.2,mixes:[wt,Le]}),e(Tt,-.04,.04,.27,.036),i.hearts(t(-.06,.11),{size:.96,a:-.1,leaves:9,large:1}),i.foot(t(0,.15),.56)}},{x:4.38,z:1.1,draw(i,t,e){i.mass(t(-.08,-.2),0,.62,.25,{mixes:[vt,wt]}),i.mass(t(.06,0),0,.6,.21,{mixes:[vt,wt]}),e(Tt,.02,.05,.3,.04),i.hearts(t(-.22,.17),{size:.86,a:-.3,leaves:7}),i.hearts(t(.08,.19),{size:.78,a:.1,leaves:7,front:[wt,Le]}),i.foot(t(0,.18),.6)}},{x:4.9,z:1.08,draw(i,t,e){i.mass(t(-.04,-.18),0,.64,.28,{mixes:[vt,wt]}),i.mass(t(.14,-.02),.1,.58,.19,{mixes:[vt,wt]}),i.lily(t(.15,.04),{H:.53,a:.2,leaves:8,mixes:[Le,tn,wt]}),e(Pe,-.08,.02,.42,.044),e(Pe,.04,.06,.34,.037),i.hearts(t(.1,.15),{size:1,a:.25,leaves:9,large:1,dim:.55}),i.hearts(t(-.17,.16),{size:.84,a:-.3,leaves:7}),i.foot(t(0,.18),.6)}},{x:5.66,z:1.03,draw(i,t){i.mass(t(-.24,-.1),0,.6,.22),i.mass(t(.24,-.1),.1,.56,.15,{mixes:[vt]}),i.hearts(t(.14,.04),{size:.7,a:.3,leaves:6,front:[wt,ye],round:!0}),i.foot(t(0,.09),.9)}}],Kp=[{x:.88,z:1.04,draw(i,t,e){i.mass(t(.06,-.18),0,.6,.2,{mixes:[vt,wt]}),e(Tt,-.12,.02,.25,.038),e(Tt,.02,.06,.2,.033),i.foot(t(.04,-.02),.46)}}],Jp=[{x:8.22,z:-3.05,turn:1,draw(i,t){i.mass(t(-.04,-.16),0,.72,.38),i.mass(t(.3,-.1),.1,.52,.23,{mixes:[vt]}),i.rough(t(0,-.12),.8,.4),i.lily(t(-.16,.02),{H:.36,a:-.3,leaves:6,mixes:[wt,vt]}),i.cross(t(.04,.02),{w:.74,H:.46,n:7}),i.fern(t(.3,.14),{long:.36,a:.4}),i.hearts(t(-.02,.18),{size:.98,a:.1,leaves:8,large:1}),i.foot(t(0,.21),.8),i.turf(t(0,.34),.8,{H:.16})}},{x:8.18,z:-4.35,turn:1,draw(i,t){i.mass(t(0,-.12),0,.44,.2,{mixes:[vt]}),i.rough(t(0,-.1),.46,.22,{long:.11}),i.fern(t(.02,.06),{long:.36,a:.1}),i.foot(t(0,.09),.5),i.turf(t(0,.22),.5,{H:.15})}}],Zp=[{x:.2,z:-8.44,turn:2,draw(i,t){i.mass(t(.04,-.08),0,.4,.2,{mixes:[vt]}),i.rough(t(.02,-.06),.42,.22,{long:.11}),i.fern(t(-.06,.06),{long:.3,a:-.3,fronds:5,mixes:[wt,vt]}),i.hearts(t(.1,.06),{size:.62,a:.3,leaves:5,front:[wt,ye]}),i.foot(t(0,-.02),.4),i.turf(t(0,.14),.44,{H:.15})}}];function qc(i,t,e){let n=(r,c)=>new O(r,0,c).transformDirection(i),s=n(0,1),o=n(1,0),a=new O;return[...Yp,...Kp,...Jp,...Zp].map(({x:r,z:c,turn:l,draw:h},d)=>{let[f,u]=l===2?[n(0,-1),n(-1,0)]:l?[n(1,0),n(0,-1)]:[s,o],m=(p,g)=>(a.set(...l===2?[r-p,0,c-g]:l?[r+g,0,c-p]:[r+p,0,c+g]).applyMatrix4(i),new O(a.x,t(a.x,a.z),a.z)),x=m(0,0);return{x:x.x,y:x.y,z:x.z,sway:.7,shade:2,where:"bank",draw(p){let g=4021+d*613,_=ci(p,{out:f,rand:Nt(g),light:e});h(_,m,(R,b,y,w,M)=>{let v=Nt(g*7+Math.round(b*1e3)),S=m(b*.7,y-.06),A=new O().copy(f).addScaledVector(br,.75+.3*v()).addScaledVector(u,1.6*b+.5*(v()-.5)).normalize(),T=m(b,y+.05);T.y+=w;let L=T.clone().addScaledVector(A,-.26*M),C=.5,D=v(),E={joint:L,flex:C,own:D},I=Qe(S.clone().addScaledVector(br,-.03),S.clone().lerp(L,.3).addScaledVector(br,.34*w).addScaledVector(u,.05*w*(v()-.5)),L,5);p.stalk(I,F=>C*Math.min(1,Math.max(0,(F.y-S.y)/w))**1.35,()=>.95,0,!1);let P=R===Tt&&$e.value?.oxstem;if(P){let F=P[Math.floor(v()*P.length)],N=I[2].clone(),U=u.clone().multiplyScalar(v()<.5?-1:1).addScaledVector(f,.6).normalize();Di(p,F,N,U,.05,.016,.012,12,v(),!1)}p.noteHead?.(T,A,M,R,E),Xs(p,T,A,M,{kind:R,open:1,...E,rand:v})})}}})}At();var Bi=new O(-.92,0,-.4).normalize(),Xc=new O(0,1,0).cross(Bi),Qp=[{x:28.66,z:-3.5,draw(i,t,e){i.mass(t(-.06,-.12),0,.46,.2),i.mass(t(.14,-.05),.2,.36,.13,{mixes:[vt]}),i.rough(t(0,-.1),.46,.23,{long:.11}),i.fern(t(-.17,0),{long:.33,a:-.5}),i.lily(t(.05,-.02),{H:.31,a:.2,leaves:6,mixes:[wt,ye]}),e(-.02,.03,.33,5),i.hearts(t(.1,.12),{size:.66,a:.3,leaves:6,front:[wt,ye]}),i.fern(t(-.02,.24),{long:.22,a:-.1,fronds:5,mixes:[wt,vt]}),i.blades(t(.24,.2),{H:.2,n:4})}},{x:29.21,z:-4.1,draw(i,t){i.mass(t(0,-.05),-.5,.26,.12,{mixes:[vt]}),i.fern(t(.02,.02),{long:.26,a:-.8,fronds:5})}},{x:28.72,z:-2.78,draw(i,t){i.mass(t(0,-.04),.3,.24,.11,{mixes:[vt]}),i.hearts(t(0,.05),{size:.52,a:.2,leaves:5,front:[wt,ye]}),i.blades(t(-.04,.16),{H:.17,n:3})}}],jc=(i,t)=>Qp.map(({x:e,z:n,draw:s},o)=>{let a=(c,l)=>{let h=e+Xc.x*c+Bi.x*l,d=n+Xc.z*c+Bi.z*l;return new O(h,i(h,d),d)},r=a(0,0);return{x:r.x,y:r.y,z:r.z,sway:.45,shade:3,where:"tree",draw(c){let l=6151+o*409;s(ci(c,{out:Bi,rand:Nt(l),light:t}),a,(h,d,f,u)=>Fa(c,{root:a(h,d),kind:Ce,H:f,seed:l+7,heads:u,lean:[.07*Bi.x,.07*Bi.z],light:t,leaves:2}))}}});At();At();var{sin:_r,cos:$c,PI:Vi}=Math,zn=(i,t,e)=>i+(t-i)*e,as={x:0,rim:1.111,soil:1.09,deep:.135},Yc=[4.666,-7.025],yr=i=>i.clone().multiply(new Kt().makeRotationY(Vi).setPosition(Yc[0],0,Yc[1])),t0=[[-.43,1.405,.99,.06],[-.345,1.352,1.04,.05],[-.5,1.35,1.01,.046],[-.56,1.29,1.075,.034],[-.405,1.312,1.1,.042],[.43,1.372,.995,.057],[.51,1.322,1.045,.047],[.362,1.312,1.03,.038],[.3,1.262,1.085,.03]];function Kc(i,t,e=!1){let n=yr(t),s=Nt(2207),o=as,{P:a,W:r,up:c,high:l,broad:h,trail:d}=rs(i,n,o,s,e),f=o.rim,u=ci(i,{out:r(0,0,1),rand:Nt(3119),light:e}),m=ci(i,{out:r(0,0,-1),rand:Nt(5227),light:e});for(let[b,y,w]of[[-.68,.46,.135],[-.36,.42,.15],[-.06,.36,.085],[.24,.38,.1],[.5,.38,.145],[.76,.3,.09]])u.mass(a(b,o.soil,.985),0,y,w,{mixes:b*b>.3?[vt]:[Oi,vt],day:[.2,1]});let x=(b,y,w,M,v,S,A=1)=>{let T=(s()-.5)*2.2,L=a(b,y,w),C=a(zn(b,b<0?-.43:.43,.5),o.soil,.98);i.stalk(Qe(C,C.clone().lerp(L,.45).add(new O(0,.03,0)),L,e?2:3),l,()=>.85,2,!1),i.broad(L,r(_r(T),-.3-.35*s(),v*$c(T)*.8).normalize(),M,M*.6,{flex:c(y),rand:s,own:s(),bend:.22,mixes:S,face:r(.35*(s()-.5),.8,v*(.45+.55*s())),day:A})};for(let[b,y]of[[-.43,1],[.43,.92]]){let w=e?4:6;for(let v=0;v<w;v++){let S=(v+.5)/w*2-1;x(b+.2*S*y,f+(.15-.075*S*S)*y+.035*s(),.935+.03*s(),zn(.066,.088,s()),-1,v%3===1?[4]:[7])}let M=e?5:8;for(let v=0;v<M;v++){let S=(v+.5)/M*2-1,A=v%2;x(b+.23*S*y,f+(A?.05:.125-.05*S*S)*y+.02*s(),A?1.15:1.065,zn(.07,.1,s()),1,A?[6,1,2]:[1,4,6])}}for(let[b,y,w,M]of t0){let v=b<0?-.43:.43,S=a(b,y,w),A=a(zn(b,v,.75),o.soil,.985),T=r((b-v)*2,1,.25).normalize(),L=S.clone().addScaledVector(T,-.5*M);i.stalk(Qe(A,A.clone().lerp(L,.6).addScaledVector(T,-.02),L,e?3:5),l,C=>zn(1.15,.75,C),0),i.ball(S,r((b-v)*3+.3*(s()-.5),.85,w<1.02?-.55:.75).normalize(),M,{joint:L,flex:c(y),own:s(),rand:s})}for(let[b,y,w,M]of[[-.7,.5,.09,2],[-.5,-.4,.084,7],[-.27,-.6,.078,7],[-.18,.2,.066,6],[.17,.5,.082,7],[.25,-.3,.07,1],[.56,.5,.086,7],[.66,.3,.07,6]])h(b,f+.03,.9,y,w,{mixes:[M],out:.34,back:!0,wide:.5});let p=(b,y,w,M,v,S)=>i.leaf(b,y,w,M,{flex:c(v),rand:s,own:s(),bend:.34,belly:.5,fold:.22,mixes:S}),g=e?4:5;for(let b=0;b<g;b++){let y=zn(-.86,-.66,b/(g-1))+.02*(s()-.5),w=.945+.09*s(),M=.13+.115*_r(Vi*(b+.5)/g)+.03*s(),v=a(y,o.soil,w),S=a(y+.28*(y+.75)+.02*(s()-.5),f+M,w+.04),A=Qe(v,v.clone().lerp(S,.5),S,e?2:3),T=s()*Vi;i.stalk(A,l,()=>1.05,1,!1);for(let L=0;L<3;L++){let C=[.46,.74,.98][L],D=v.clone().lerp(S,C),E=D.y-n.elements[13];for(let I of[0,Vi]){let P=T+L*Vi/2+I;p(D,r($c(P),[.35,.7,1.2][L],_r(P)).normalize(),[.112,.094,.066][L]*(.85+.3*s()),[.027,.0235,.0165][L],E,[2,2,2,4])}}}let _=e?9:12;for(let b=0;b<_;b++){let y=(b+.5)/_*2-1,w=b%3;h(-.06+.165*y,f+[.064,.05,.034][w]+.012*s(),[1.03,1.105,1.185][w],y*1.5+1.5*(s()-.5)+(w?0:Vi*.8),zn(.056,.09,s()),{mixes:[0,6,1,0,6],out:.55,wide:.44})}for(let[b,y,w,M,v]of[[-.28,.95,.4,-1.35,tn],[.24,.94,.44,1.25,tn],[.33,1,.38,1.35,vt],[-.6,1,.42,1.2,Le],[.62,.95,.4,-1.3,ye],[.2,.97,.34,1.45,vt]])m.arc(a(b,o.soil,y),{H:w,a:M,mixes:[v],wide:.0105});for(let b of[[.655,1.01,-.03],[.73,.9,.02],[.8,.965,.015],[.868,.86,.03]])d(b,{long:[.052,.026],every:52,young:.86,old:[4,1,4,2]});let R=e?6:7;for(let b=0;b<R;b++){let y=zn(.62,.9,(b+s())/R);h(y,f+.024+.07*s(),1.05+.15*s(),(s()-.5)*3.4,.04+.018*s(),{mixes:[4,1,2],out:.4,plain:!0})}}var{PI:e0}=Math,ro=(i,t,e)=>i+(t-i)*e,On={x:5.838,rim:.568,soil:.52},n0=[[-.3,.77,1.08,-.35,.8,.5,.068,zi,.8],[-.405,.842,.96,-.3,.95,.12,.05,ri,.6],[-.04,.885,.95,.12,-.62,.78,.06,zi,.62],[.235,.775,1.085,.42,.78,.46,.066,ri,.8],[.345,.85,1.01,.58,.8,.2,.054,zi,.7]],i0=[[.12,.872,.94,ri]],s0=[[-.43,.312,-.085],[-.3,.455,.03],[.075,.362,-.05],[.36,.33,.055],[.45,.41,.095]];function o0(i,t,e=!1){let n=Nt(8191),{broad:s,bloom:o,bud:a,trail:r}=rs(i,t,On,n,e),c=e?15:20;for(let d=0;d<c;d++){let f=ro(-.47,.47,(d+.2+.6*n())/c),u=d%2;s(f,On.rim+(u?.07:.012)+.035*n(),(u?.875:.955)+.03*n(),e0-f*1.7+(n()-.5)*1.5,.125+.05*n(),{mixes:u?[5,5,4]:[5,4],plain:!0,out:.18,wide:.5})}let l=e?17:24;for(let d=0;d<l;d++){let f=ro(-.48,.48,(d+.15+.7*n())/l),u=d%3;s(f,On.rim+[.15,.085,.03][u]+.035*n(),[.955,1.01,1.05][u]+.02*n(),f*2.2+(n()<.5?-1:1)*[1.9,1.15,.7][u]*(.5+.7*n()),ro(.05,.112,n()**.8),{mixes:[1,4,1,2,4,1],out:.25+.25*n()})}for(let[d,f,u,m,x,p]of[[-.415,.655,1.075,-1.05,.135,6],[-.225,.64,1.11,.2,.136,6],[-.12,.69,1.085,1.1,.12,2],[.03,.64,1.115,-.35,.135,1],[.215,.625,1.118,.25,.108,2],[.135,.69,1.085,.75,.105,0],[.375,.635,1.105,.1,.125,1],[.44,.68,1.06,1.15,.15,6]])s(d,f,u,m,x,{mixes:[p],out:.42});let h=e?5:9;for(let d=0;d<h;d++){let f=ro(-.46,.46,(d+n())/h);s(f,On.rim+.12+.13*n(),1+.03*n(),(n()-.5)*4,.045+.028*n(),{mixes:[0,3,0],out:.3})}n0.forEach(o),i0.forEach(a),s0.forEach(d=>r(d))}function Jc(i,t){let e=new Kt().fromArray(i).invert(),n=[];{let s=new O(On.x,On.rim,.95).applyMatrix4(e);n.push({x:s.x,y:s.y,z:s.z,sway:.34,where:"box",soil:s.y-On.rim+On.soil,draw:o=>o0(o,e)})}n.push(...qc(e,t));{let s=new O(Fn.x,Fn.rim,.95).applyMatrix4(e),o=new O(0,as.rim,.98).applyMatrix4(yr(e));n.push({x:s.x,y:s.y,z:s.z,sway:.34,where:"left box",soil:s.y-Fn.rim+Fn.soil,draw:a=>Vc(a,e)},{x:o.x,y:o.y,z:o.z,sway:.34,shade:3,where:"kitchen box",soil:o.y-as.rim+as.soil,draw:a=>Kc(a,e)})}return n.push(...jc(t)),n}var Zc=!1;var r0=null,Qc=()=>r0||=Ho([ti,Us,zs]),ao=["at","root","uv","flex","form","wind","tone","head","turf","index"];self.onmessage=async({data:i})=>{if(i.type==="walk"){Qc();return}if(i.type==="turf"){let t=null;try{let{box:[e,n,s,o],grid:a,local:r,camp:c}=i;t=kc({x:e,y:n,z:s,w:o},a?(l,h)=>Ei(a,l,h):()=>0,(l,h)=>Dn(l,h,r,c))}catch(e){console.warn("turf map",e)}self.postMessage({turf:t},t?[t.buffer]:[]);return}if(i.type==="shore"){let t=null,e=[];try{let{grid:n,sea:s,local:o,camp:a,light:r,seat:c,rocks:l}=i,h=ac(rc(n?(d,f)=>Ei(n,d,f):()=>0,s,(d,f,u)=>Dn(d,f,o,a)<u,r,c,l));t={...h.out,sea:s},e=h.transfer}catch(n){console.warn("shore stones",n)}self.postMessage({shore:t},e);return}if(i.type==="corner"){try{let{grid:t,local:e,light:n,heads:s}=i;if(s&&!await Hs(s.base,s.tag))throw new Error("no heads");let o=Jc(e,(c,l)=>Ei(t,c,l)),a=ir("door_corner",o,n,Zc),r={...a};for(let c of ao)r[c]=Float64Array.from(a[c]);self.postMessage({corner:{plants:o.map(({draw:c,...l})=>l),cut:r}},ao.map(c=>r[c].buffer))}catch(t){self.postMessage({corner:null,error:String(t?.message||t)})}return}if(i.type==="hello"){self.postMessage({hello:!0});return}if(i.type==="meadow"){let t=null,e=null;try{t=await Nc(i.args,Ei,n=>{n&&self.postMessage({progress:n})})}catch(n){e=String(n?.message||n)}t?self.postMessage({meadow:t.out},t.transfer):self.postMessage({meadow:null,error:e,back:i.args},Fc(i.args));return}try{let{grid:t,light:e,heads:n,where:{stones:s,...o}}=i;if(n&&!await Hs(n.base,n.tag))throw new Error("no heads");let a=Qc();s&&(a.stones=s);let r=xc((h,d)=>Ei(t,h,d),{light:e,...o,walk:a}),c=ir("meadow_drifts",r,e,!0),l={...c};for(let h of ao)l[h]=Float64Array.from(c[h]);self.postMessage({plants:r.map(({draw:h,...d})=>d),cut:l},ao.map(h=>l[h].buffer))}catch(t){self.postMessage({error:String(t?.message||t)})}};
