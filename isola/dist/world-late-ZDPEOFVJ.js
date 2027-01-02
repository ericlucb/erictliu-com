import{a as Pn}from"./chunk-GG2K62OI.js";import{a as so,b as ya,c as wa}from"./chunk-4BGFKMBP.js";import{b as kn}from"./chunk-DJL462T5.js";import{b as ga,c as _a}from"./chunk-AAEIPFEF.js";import{A as oa,C as ra,D as aa,E as na,F as ia,M as sa,P as Gt,Q as la,S as vt,W as pa,_ as io,a as pr,aa as va,c as Sr,d as zr,e as ht,g as Mr,h as kr,ia as xa,j as no,k as Dr,l as Bt,m as Ge,p as Er,q as Ue,r as Qr,s as Zr,t as Ft,w as Jr,x as ea,y as ta}from"./chunk-AIEGA5O5.js";import{a as ha}from"./chunk-Z7VWXU5A.js";import{a as be,b as Nt,c as vr}from"./chunk-LYNBMZEE.js";import{A as $r,B as Ot,C as qt,D as Kr,E as Xr,I as ca,L as fa,h as qr,l as Fr,n as Gr,o as Ir,q as Ur,y as Vr,z as jr}from"./chunk-6VEHEDIE.js";import"./chunk-7QLYGT2N.js";import"./chunk-OO5Q6DGD.js";import"./chunk-ILLF2WU5.js";import{b as xr,d as ke,f as wr,g as Br,i as Cr,j as Yr,k as ma,p as It,q as ua,r as da}from"./chunk-S5VQBA6F.js";import{a as Wt,b as gr}from"./chunk-AVA7RIXN.js";import{a as Ie,b as Hr,c as Or}from"./chunk-KQRFYAIO.js";import{a as dt,c as cr}from"./chunk-IGSLQ7Z4.js";import{a as Ht}from"./chunk-XAZRM7LX.js";import{l as Qe,s as Ct}from"./chunk-TMHH5IS4.js";import{e as Tr,f as Z,g as Nr,h as Wr,i as Rr}from"./chunk-TGNNQWHZ.js";import{j as fr,m as pt,o as dr,q as it,r as st,s as ao,t as Pr,u as Lr,z as Ar}from"./chunk-7W3D5GHY.js";import{e as mr,j as ur,m as Et}from"./chunk-WXHWHCYJ.js";import{a as Rt,d as _r,f as yr,g as br}from"./chunk-MM4GZ3CX.js";import{b as At,c as hr,e as Tt,f as Ye}from"./chunk-LLQYM3Q5.js";import{e as at,j as nt}from"./chunk-C5JFKA5F.js";import"./chunk-3U6JVE7L.js";import"./chunk-HMR7YLSZ.js";import{$b as lr,Ba as qe,C as mt,Da as Fe,E as Vo,Ea as Pt,F as jo,Fa as fe,Ga as Qo,Ha as Ee,I as Mt,Ia as we,J as $o,Ja as he,La as Zo,Ma as Lt,Oa as Jo,Pa as er,Qa as tr,Ra as or,Sa as ot,Xa as rr,Za as ar,ba as kt,bb as Dt,cb as rt,g as Oe,ga as Ko,gb as nr,ib as ir,ja as ut,ka as Me,l as Fo,p as Go,pa as Ne,qa as Xo,s as Io,sa as ro,ta as j,ua as Xe,ub as sr,va as Yo,w as Uo,xa as ue}from"./chunk-VFDOUCKO.js";import"./chunk-WOT6VMZA.js";function Ut(e,t,o){let r=Math.max(0,Math.min(1,(o-e)/(t-e)));return r*r*(3-2*r)}function ba(e,t){let o=e?.uniforms?.uGroundBox?.value;if(!o)return 0;let r=Math.max(o.x-t.x,0,t.x-o.x-o.z),s=Math.max(o.y-t.z,0,t.z-o.y-o.w),l=Math.hypot(r,s);return l<=8?1:1-Ut(8,32,l)*(1-Ut(.06,.16,(t.y-.02)/l))}function Sa(e,t,o,r){let s=e?.tex?.image,l=e?.uniforms?.uGroundBox?.value;if(!s?.data||!l||t.y>10||t.y<.5)return o;let{width:f,height:u,data:p}=s,y=(t.x-l.x)*f/l.z-1,h=(t.z-l.y)*u/l.w-1;if(!(y>=-.5&&h>=-.5&&y<f-1&&h<u-1))return o;let c=Math.max(0,y),x=Math.max(0,h),a=Math.floor(c),i=Math.floor(x),L=c-a,z=x-i,b=4*(a+i*f)+3,v=b+4*f,g=p[b]+(p[b+4]-p[b])*L,n=p[v]+(p[v+4]-p[v])*L,m=8-(g+(n-g)*z)*(16/255),d=Ut(2.9,6.3,m)*(1-Ut(5.5,10,t.y));return o+(Math.min(r?.085:.13,o)-o)*d}var xt=class e extends he{constructor(t,o={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Jo;let r=this,s=o.color!==void 0?new qe(o.color):new qe(8355711),l=o.textureWidth||512,f=o.textureHeight||512,u=o.clipBias||0,p=o.shader||e.ReflectorShader,y=o.multisample!==void 0?o.multisample:4,h=new or,c=new j,x=new j,a=new j,i=new ue,L=new j(0,0,-1),z=new Ne,b=new j,v=new j,g=new Ne,n=new ue,m=new ue,d=this.camera,w=new Xo(l,f,{samples:y,type:Mt}),_=new ue;this.projectionInverse=_,o.soft&&(w.texture.generateMipmaps=!0,w.texture.minFilter=Vo,w.depthTexture=new rr(l,f));let S=new Lt({name:p.name!==void 0?p.name:"unspecified",uniforms:Zo.clone(p.uniforms),fragmentShader:p.fragmentShader,vertexShader:p.vertexShader});S.uniforms.tDiffuse.value=w.texture,S.uniforms.color.value=s,S.uniforms.textureMatrix.value=n,this.material=S,this.onBeforeRender=function(M,P,k){if(r.holdAll&&!r.holdDirection||(x.setFromMatrixPosition(r.matrixWorld),a.setFromMatrixPosition(k.matrixWorld),i.extractRotation(r.matrixWorld),c.set(0,0,1),c.applyMatrix4(i),b.subVectors(x,a),b.dot(c)>0))return;if(b.reflect(c).negate(),b.add(x),i.extractRotation(k.matrixWorld),L.set(0,0,-1),L.applyMatrix4(i),L.add(a),v.subVectors(x,L),v.reflect(c).negate(),v.add(x),d.position.copy(b),r.holdAll){d.updateMatrixWorld(),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(m),n.multiply(d.matrixWorldInverse),n.multiply(r.matrixWorld);return}if(d.up.set(0,1,0),d.up.applyMatrix4(i),d.up.reflect(c),d.lookAt(v),d.far=k.far,d.updateMatrixWorld(),d.projectionMatrix.copy(k.projectionMatrix),d.projectionMatrix.elements[8]*=-1,r.margin>1){let N=d.projectionMatrix.elements,R=r.margin;N[0]/=R,N[5]/=R,N[8]/=R,N[9]/=R}{let N=d.projectionMatrix.elements,R=N[14]/(N[10]-1),C=6e4;N[10]=-(C+R)/(C-R),N[14]=-2*C*R/(C-R)}m.copy(d.projectionMatrix),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(d.projectionMatrix),n.multiply(d.matrixWorldInverse),n.multiply(r.matrixWorld),h.setFromNormalAndCoplanarPoint(c,x),h.applyMatrix4(d.matrixWorldInverse),z.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let E=d.projectionMatrix;if(g.x=(Math.sign(z.x)+E.elements[8])/E.elements[0],g.y=(Math.sign(z.y)+E.elements[9])/E.elements[5],g.z=-1,g.w=(1+E.elements[10])/E.elements[14],z.multiplyScalar(2/z.dot(g)),E.elements[2]=z.x,E.elements[6]=z.y,E.elements[10]=z.z+1-u,E.elements[14]=z.w,r.holdTexture)return;_.copy(E).invert(),r.visible=!1;let W=M.getRenderTarget(),T=M.xr.enabled,A=M.shadowMap.autoUpdate;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.setRenderTarget(w),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(P,d),M.xr.enabled=T,M.shadowMap.autoUpdate=A,M.setRenderTarget(W);let D=k.viewport;D!==void 0&&M.state.viewport(D),r.visible=!0},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),r.material.dispose()}}};xt.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function za(e){let t=null,o=!1,r=!1,s=!1,l=0,f=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(u){return u||(r=s=!1,l=0),t&&!o&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(s=r&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),s},begin(u){t||u<l||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(r=o=!0,e.beginQuery(f,t),l=u+(s?75:240)))},end(){o&&(e.endQuery(f),o=!1)}}}function Ma(e,t,o,r,s=!1){return e&&o>=0&&o<(t?330:s?125:r?63:32)}function Ln(e=2620,t=128){let o=[];for(let p=2.5;p<70;p+=2.5)o.push(p);for(let p=70;p<e;p*=1.2)o.push(p);o.push(e);let r=[0,0,0],s=[0,0,1],l=[.5,.5],f=[];for(let p of o)for(let y=0;y<t;y++){let h=y/t*2*Math.PI,c=p*Math.cos(h),x=p*Math.sin(h);r.push(c,x,0),s.push(0,0,1),l.push(.5+.5*c/e,.5+.5*x/e)}for(let p=0;p<t;p++)f.push(0,1+p,1+(p+1)%t);for(let p=1;p<o.length;p++){let y=1+(p-1)*t,h=1+p*t;for(let c=0;c<t;c++){let x=(c+1)%t;f.push(y+c,h+c,h+x,y+c,h+x,y+x)}}let u=new we;return u.setIndex(f),u.setAttribute("position",new Ee(r,3)),u.setAttribute("normal",new Ee(s,3)),u.setAttribute("uv",new Ee(l,2)),u.computeBoundingSphere(),u.computeBoundingBox(),u}function Dn({renderer:e,camera:t,scene:o,memoryTier:r,time:s,shadow:l,boatWaterline:f,sun:u,dev:p=[],ground:y=null,seen:h=null,mirror:{MIRROR:c,MIRROR_KEEP:x,LOD:a,knobs:i,applyBladeLod:L,skip:z=[],leaf:b=null,holdFrame:v=null,lods:g=null}}){let n=new xt(Ln(),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:r&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});n.margin=r?1.12:1;{let D=e.getContext();!D.getExtension("EXT_color_buffer_float")&&!D.getExtension("EXT_color_buffer_half_float")&&(n.getRenderTarget().texture.type=jo)}n.rotation.x=-Math.PI/2,n.position.set(14.5,.02,0);let m=n.material;m.uniforms.uSwell={value:new Ne};let d=n.userData.swell=ga(m.uniforms.uSwell.value);m.uniforms.uTime=s,m.uniforms.uAway={value:0},m.uniforms.uClean={value:1},Object.assign(m.uniforms,{uShMatrix:l.matrix,uShMap:l.map,uShNear:l.near,uShSize:l.size,uShOn:l.on,uShLite:l.lite}),m.uniforms.uBoatPointCount={value:0},m.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new j)},m.uniforms.uBoatCenter={value:new Me},f.then(D=>{En(D).forEach((N,R)=>m.uniforms.uBoatPlanes.value[R].set(...N)),m.uniforms.uBoatCenter.value.set(...D.center),m.uniforms.uBoatPointCount.value=D.polygon.length}).catch(D=>console.error(D));let w=n.getRenderTarget();n.userData.mirror={width:512,setSize(D){this.width=D,this.shape()},shape(){let D=r?Math.sqrt(ut.clamp(t.aspect,.4,2.5)):1,N=4*Math.round(this.width*D/4),R=4*Math.round(this.width/D/4);(N!==w.width||R!==w.height)&&w.setSize(N,R)}};let _=za(e.getContext()),S=-1/0;Object.assign(m.uniforms,{tMirrorDepth:{value:w.depthTexture},uMirrorProjInv:{value:n.projectionInverse},uMirrorRad:{value:new Me(1,1)},uMirrorSize:{value:new Me(w.width,w.height)},uSoft:{value:new Me(.008,1)}}),m.uniforms.uSun=u,m.uniforms.uGlitter={value:new Ne(.1,1.05,.14,.78)},Object.assign(m.uniforms,{uBoatAxis:vt.axis,uBoatHeave:vt.heave,uBoatRoll:vt.roll,uBoatPitch:vt.pitch}),m.uniforms.uCamF={value:new Me(0,-1)},m.uniforms.uVfov={value:ut.degToRad(t.fov)},m.uniforms.uCamPitch={value:0},y&&Object.assign(m.uniforms,y.uniforms,{uBedTile:Rt.bed}),r&&(m.defines=Object.assign(m.defines||{},{CHEAP_WATER:""}));for(let D of p)m.defines=Object.assign(m.defines||{},{["WDEV_"+D.toUpperCase()]:""});n.updateMatrixWorld(!0),m.uniforms.uSeaWorldInverse={value:n.matrixWorld.clone().invert()},m.polygonOffset=!1,y&&(m.blending=Fo,m.blendSrcAlpha=Go,m.blendDstAlpha=Io),m.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${y?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
    uniform mat4 textureMatrix;
    uniform mat4 uSeaWorldInverse;
    uniform vec2 uCamF;
    varying vec4 vUvR;
    varying vec3 vWorld;
    varying vec2 vHorizon, vWaterSlope;
    void main() {
      vUvR = textureMatrix * vec4(position, 1.0);



      vHorizon = (textureMatrix * vec4(mat3(uSeaWorldInverse) * vec3(uCamF.x, 0.0, uCamF.y), 0.0)).yw;
      vec3 normalSh=cross(uShMatrix[0].xyz,uShMatrix[2].xyz);
      vWaterSlope=abs(normalSh.z)>1e-7 ? -normalSh.xy/normalSh.z : vec2(0.);
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorld = wp.xyz;
      vShCoord=uShMatrix*wp;
      ${y?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*Ue.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,m.fragmentShader=`
    ${Zr}
    ${y?`#define WATER_GROUND
`+Ot+yr:""}
    ${Er}
    ${Wr}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Qr}
    uniform mat4 uMirrorProjInv;
    uniform vec2 uMirrorRad, uMirrorSize, uSoft;
    uniform vec3 uSun;
    uniform vec4 uGlitter;
    uniform mat4 textureMatrix;
    uniform mat4 uSeaWorldInverse;
    uniform float uTime;
    uniform vec2 uCamF;
    uniform float uVfov;
    uniform float uClean;
    uniform float uAway;
    uniform float uCamPitch;
    varying vec4 vUvR;
    varying vec3 vWorld;
    varying vec2 vHorizon, vWaterSlope;
    varying vec4 vWaterShadow;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
    float vnoise(vec2 p){
      vec2 i = floor(p), f = fract(p);
      f = f*f*(3.0-2.0*f);
      return mix(mix(hash(i), hash(i+vec2(1,0)), f.x),
                 mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
    }
    #ifdef WATER_GROUND



    float coastFine(vec2 xz) {
      ivec2 size=textureSize(uGround,0);
      vec2 q=clamp((xz-uGroundBox.xy)/uGroundBox.zw*vec2(size)-.5,vec2(0.),vec2(size-1));
      ivec2 lo=ivec2(q), hi=min(lo+1,size-1);
      vec2 u=fract(q);
      float a=mix(texelFetch(uGround,lo,0).a,texelFetch(uGround,ivec2(hi.x,lo.y),0).a,u.x);
      float b=mix(texelFetch(uGround,ivec2(lo.x,hi.y),0).a,texelFetch(uGround,hi,0).a,u.x);
      return (mix(a,b,u.y)-.5)*16.;
    }
    #endif










    vec3 lin2srgb(vec3 c){ c = max(c, 0.0); return mix(pow(c, vec3(1.0/2.4))*1.055 - 0.055, c*12.92, vec3(lessThanEqual(c, vec3(0.0031308)))); }
    vec3 srgb2lin(vec3 c){ c = max(c, 0.0); return mix(pow((c + 0.055)/1.055, vec3(2.4)), c/12.92, vec3(lessThanEqual(c, vec3(0.04045)))); }
    ${_a}


    float rippleLenses(vec2 p, float dPx, float seed, float soft) {
      float o = 0.;
      for (int i = 0; i < 3; i++) {
        float f = float(i), R = i == 0 ? .78 : i == 1 ? .33 : .14, seen = smoothstep(4., 9., R/dPx); if (seen <= 0.) break;
        float L = R*4.4, y = p.x/R + .13*sin(p.y*(.9 + .8*f) + 1.7*sin(p.x*.7) + seed) + .37*f, row = floor(y), h0 = hash(vec2(row, seed + 3.*f)), u = p.y/L + 7.3*h0, cell = floor(u);
        vec2 id = vec2(cell, row + 31.*f + 7.*seed); float a = hash(id), b = hash(id.yx + 4.7), c = hash(id*1.31 + 9.1);
        if (a > mix(.36, 1.12, vnoise(vec2((cell - 7.3*h0)*L*.21, row*R*.34) + seed)) - .10*f) continue;
        float d = hash(id*.73 + 2.3), hw = mix(.14, .43, b*b), x = (fract(u) - .5 - (.5 - hw)*(2.*d - 1.))/hw, body = 1. - x*x; if (body <= 0.) continue;
        float w = mix(.13, .33, c)*body*(.90 + .10*sin(.45*uTime + 6.28*a)), v = fract(y) - .5 + .20*(d - .5) + .06*(a - .4)*x*x, k = (.02 + .9*dPx/R)*soft;
        float torn = (.13*(vnoise(vec2(p.y*5.5/R, 9.*a)) - .5) + .07*(vnoise(vec2(p.y*2.1/R, 7.*b)) - .5))*sqrt(body)*(.4 + 1.2*b);
        float mark = smoothstep(-k, k, v + w + torn)*(1. - smoothstep(mix(.45, -.30, b)*w, w + .02, v))*smoothstep(0., .25, body)*seen;
        float tone = fract(a*17.3) > .68 ? .15 : -mix(.06, .36, c*c*(.55 + .45*d)); o = mix(o, tone, mark*(1. - smoothstep(0., .05, o)));
      }
      return o;
    }

    float brokenLine(float off, float run, float seed, float px, float slim) {
      float o = 0., k = max(.0018, .7*px); if (off > .24 || off < -.03 || px > .05) return 0.;
      for (int i = 0; i < 2; i++) { float f = float(i), u = run*(1. - .23*f) + .022*uTime*(1. - 1.6*f) + 5.3*f, cell = floor(u); vec2 id = vec2(cell, seed + 13.*f); float a = hash(id), b = hash(id.yx + 2.9); if (a > .40 - .14*f) continue;
        float x = (fract(u) - .5)/mix(.24, .46, b), body = 1. - x*x; if (body <= 0.) continue;
        float w = mix(.007, .017, b)*slim*body*(.8 + .2*sin(run*31. + 9.*a)), at_ = .040 + .085*f + .030*(b - .5) + .006*sin(.5*uTime + 6.*a) - .010*x*x; o = max(o, (1. - smoothstep(w - .3*k, w + k, abs(off - at_)))*smoothstep(0., .3, body)); }
      return o*(1. - smoothstep(.024, .05, px));
    }
    void main() {


      float rise=vWorld.y-.02, hullShade, hullWet;
      bool inBoat = insideBoat(vWorld,hullShade,hullWet);


      vec2 fromPier=vWorld.xz-pierCentre;
      float moored=1.-smoothstep(5.5,8.,length(fromPier)), offing=length(fromPier), chop=.5, fray=0.;
      offing=(1.-smoothstep(45.,80.,offing))*smoothstep(.766,.906,dot(fromPier,vec2(.139,-.990))/max(offing,1.));
      float d = length(vWorld.xz - vec2(14.5, 0.0));















      vec2 wd = normalize(vec2(0.92, 0.39));
      vec2 rel = vWorld.xz - vec2(14.5, 0.0);
      float across = dot(rel, wd);
      float depth  = dot(rel, vec2(-wd.y, wd.x));



      depth += (vnoise(vec2(across*0.025, depth*0.06) + 2.1) - 0.5) * 6.0;







      vec3 toP = vWorld - cameraPosition;
      float ang = degrees(atan(max(-toP.y, 0.0), max(length(toP.xz), 1.0)));



      float pxA_ = max(fwidth(atan(-toP.y, length(toP.xz))), 1e-5), hE_ = max(-toP.y, .05);
      float farRoom = smoothstep(2.5, 4.5, (atan(hE_ / 1200.) - atan(hE_ / 2620.)) / pxA_);

      float acrossPx = max(fwidth(across), 1e-5);
      float depthPx  = max(fwidth(depth), 1e-5);
      float planePx  = max(max(fwidth(vWorld.x), fwidth(vWorld.z)), 1e-5);

      #define VIS(period, px) smoothstep(6.0, 12.0, (period) / (px))
      const vec2 bandFreq = vec2(0.045, 0.28);
      const vec2 wobFreq  = vec2(0.055, 0.22);
      const float f2 = 1.1;


      vec3 base = mix(vec3(0.307,0.429,0.493), vec3(0.576,0.530,0.490),
                      smoothstep(0.0, 900.0, d));



      float v1 = VIS(4.5, depthPx), v2 = VIS(1.1, depthPx), v3 = VIS(0.6, depthPx);
      float resolved = smoothstep(1.6,4.5,1.72/depthPx);
      float rowWeight = smoothstep(1.8,4.3,.96/depthPx);
      float bandWeight = VIS(3.6,depthPx), foldWeight = VIS(.34,planePx);
      bool drawRow = rowWeight>0. || (ang>9. && foldWeight>0.);
      bool drawStroke = drawRow || resolved>0. || bandWeight>0.;
      float n1=.5, n2=.5, n3=.5;
      if (drawStroke || v1>0.) n1 = vnoise(vec2(across*wobFreq.x, depth*wobFreq.y) + uTime*0.10);
      #ifndef CHEAP_WATER
      if (drawRow || v2>0.) n2 = vnoise(vec2(across*0.120, depth*0.90) - uTime*0.14);
      if (v3>0.) n3 = vnoise(vec2(across*0.90, depth*1.60) + vec2(uTime*0.90, uTime*0.25));
      #endif






      float vr1 = VIS(2.5, depthPx), vr2 = VIS(0.9, planePx);
      float nearW = 1.0 - smoothstep(120.0, 700.0, d);
      float r1=.5, r2=.5;
      #ifndef CHEAP_WATER
      if (vr1>0. && nearW>0.) r1 = vnoise(vec2(across * 0.12, depth * 0.40) + vec2(uTime * 0.30, 0.0));
      if (vr2>0. && nearW>0.) r2 = vnoise(vWorld.xz * 1.10 - wd * uTime * 0.70 + 7.0);
      #endif


      float ripple = ((r1 - 0.5) * 0.03 * vr1 + (r2 - 0.5) * 0.03 * vr2) * nearW;




      vec2 wob = vec2((n1-0.5)*0.005*v1 + (r2-0.5)*0.003*vr2*nearW + (n3-0.5)*0.0035*v3,
                      (n1-0.5)*0.011*v1 + (n2-0.5)*0.005*v2 + (r1-0.5)*0.006*vr1*nearW + (n3-0.5)*0.006*v3);


      float sway=-wob.x;
      wob.x+=((n1-.5)*.036*v1+(r1-.5)*.014*vr1)*(1.-smoothstep(60.,105.,length(cameraPosition.xz-vec2(14.5,0.))));
      sway+=wob.x; offing*=1.-smoothstep(60.,105.,length(cameraPosition.xz-vec2(14.5,0.)));


      vec3 reflected=normalize(vec3(toP.x,-toP.y,toP.z));
      vec3 cottage=vec3(-1.75,4.,-4.39)-vWorld;
      vec3 miss=(cottage-reflected*max(0.,dot(reflected,cottage)))/vec3(8.5,5.,8.5);
      float shelter=1.-smoothstep(.6,2.8,dot(miss,miss));
      wob*=1.-.63*shelter; sway*=1.-.63*shelter;














      #ifdef WDEV_COMP
      float eRad = radians(ang);
      float hEye = max(cameraPosition.y - vWorld.y, 0.05);
      float D = max(length(toP.xz), 0.1);







      float gate = (1.0 - smoothstep(10.0, 22.0, hEye)) * (1.0 - smoothstep(0.14, 0.30, eRad));
      float expand = 6.0 * min(eRad, 0.12) * gate;
      float D2 = hEye / tan(min(eRad * (1.0 + expand), 1.5));
      vec3 P2 = vec3(cameraPosition.x + toP.x * (D2 / D), vWorld.y, cameraPosition.z + toP.z * (D2 / D));
      vec2 islq = (P2.xz - vec2(14.5, 0.0)) / vec2(36.0, 26.0);
      #ifndef WDEV_NOELLIPSE
      P2 = mix(vWorld, P2, smoothstep(1.0, 1.15, length(islq)));
      #endif
      vec4 uv2 = textureMatrix * (uSeaWorldInverse * vec4(P2, 1.0));
      vec2 st2 = uv2.xy / max(uv2.w, 1e-4);
      #else
      vec2 st2 = vUvR.xy / max(vUvR.w, 1e-4);
      #endif





      vec2 st = vec2(clamp(st2.x, 0.002, 0.998), max(st2.y, 0.002)) + wob;



      float yh = vHorizon.x / vHorizon.y;


      float paws = 0.0;
      #ifndef CHEAP_WATER
      float detail = VIS(0.9, depthPx);
      if(detail>0.){
        float band2 = vnoise(vec2(across*.04 - uTime*.038, depth*f2 - uTime*.185) + 5.3);
        paws = smoothstep(0.35, 0.65, band2) * detail;
      }
      #endif
      #ifdef WDEV_NOPAWS
      paws = 0.0;
      #endif
      float sm = 1.0 + 1.2 * paws * (1.-.55*shelter);



      float yTop = yh - 0.0015;

      #ifdef WATER_GROUND


      vec2 beyond = max(abs(vWorld.xz-uGroundBox.xy-.5*uGroundBox.zw)-.5*uGroundBox.zw,0.);
      float extension=length(beyond);
      vec2 coastUV=coastPoint(vWorld.xz);
      float shoreD=(groundMask(coastUV).a-.5)*16. + extension;
      if (shoreD<4.8 && shoreD>-.8 && ang>1.8) {
        float nearCoast=(1.-smoothstep(3.,4.8,shoreD))*smoothstep(-.8,-.5,shoreD);
        shoreD=mix(shoreD,coastFine(coastUV)+extension,nearCoast*smoothstep(1.8,5.,ang));
      }


      float restD=max(shoreD-.048,0.);
      shoreD+=rise*(28.8-550.*rise)-.048;
      float coast=max(shoreD,0.);
      #endif
      #ifdef LOOK_ROWS











      float crest = 0.0, trough = 0.0, lip = 0.0, layNear = 0.0;
      float wv = (1.0 - smoothstep(6.0, 30.0, ang));
      {
        vec3 fwd = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
        float hk = atan(fwd.z, fwd.x) / 0.39269908;
        float k0 = floor(hk), tk = smoothstep(0.25, 0.75, fract(hk));



        vec2 drift = (.52*wd + .76*vec2(-wd.y,wd.x))*uTime;
        for (int f = 0; f < 2; f++) {
          float wf = f == 0 ? 1.0 - tk : tk;
          if (wf <= 0.0) continue;
          float a = (k0 + float(f)) * 0.39269908;
          float kf = mod(k0 + float(f), 8.0);
          vec2 nn = vec2(cos(a), sin(a));
          vec2 tangent = vec2(-nn.y, nn.x);
          vec2 rest = vec2(dot(rel,nn),dot(rel,tangent));
          vec2 flow = vec2(dot(drift,nn),dot(drift,tangent));
          float dPx = max(fwidth(rest.x), 1e-5);

          if (moored > 0.) { vec2 u = rest - .3*flow; float seen = smoothstep(1.5, 4., .67/dPx), fine = smoothstep(2.5, 5., .20/dPx);
            chop += wf*seen*(mix(vnoise(vec2(u.y*.45, u.x*1.5)+3.1), vnoise(vec2(u.y*.62, u.x*4.4)+8.7), fine) - .5); }

          float wn = smoothstep(.40, .60, fract(hk)); wn = f == 0 ? 1. - wn : wn;
          float paces = length(toP.xz);
          float tallOpen = smoothstep(.70, .85, uVfov);
          if (paces < mix(20., 36., tallOpen) && ang > 7. && dPx < .10 && coast > .6 && wn > 0. && (distance(cameraPosition.xz, vec2(14.5, 0.)) < 60. || tallOpen > 0.)) layNear += (tallOpen > 0. ? tallOpen : 1.)*wn*(1. - smoothstep(mix(12., 24., tallOpen), mix(20., 36., tallOpen), paces))*smoothstep(7., 12., ang)*smoothstep(.6, 2.6, coast)*rippleLenses(rest - .045*flow, dPx, kf, 1. + 3.*smoothstep(10., 32., ang));
          if (wv<=0.) continue;
          float c = 0.0, tr = 0.0, edge = 0.0;
          for (int o = 0; o < 4; o++) {
            float P = 0.50 * pow(3.55, float(o));
            float v = smoothstep(7.5, 12.0, P / dPx) * (1.0 - smoothstep(26.0, 65.0, P / dPx));
            if (v <= 0.0) continue;
            vec2 sd = vec2(9.3 + 3.1 * float(o) + 17.0 * kf, 4.7 * float(o) + 1.3 * kf);



            float rootP = sqrt(P);
            float Lr = 4.6 * rootP;
            vec2 p = rest - flow * (.18 * rootP);
            if (offing > 0.) fray += (.55*vnoise(vec2(p.y/(2.6*Lr), 2.3*p.x/P) + sd) + .45*vnoise(vec2(p.y/(1.7*Lr), 6.1*p.x/P) + sd.yx) - .5) * v * wf;



            float bend = vnoise(vec2((rest.y+p.y)/(4.2*Lr), (rest.x+p.x)/(6.*P)) + sd) - .5;
            float y = p.x/P + .57*bend;
            float row = floor(y), fy = fract(y);
            float hr = hash(vec2(row, sd.x));
            float L = Lr * (0.4 + 1.6 * hr);
            float xs = p.y/L + 7.13*hr + .18*bend, fx = fract(xs);
            vec2 id = vec2(floor(xs), row);
            float hc = hash(id + sd), ht = hash(id.yx + sd.yx + 3.7);
            float taper = smoothstep(0.0, 0.22, fx) * (1.0 - smoothstep(0.62, 1.0, fx));
            float head = smoothstep(.08,.55,hc)*taper*smoothstep(.02,.14,fy)*v;
            c += head * (1. - smoothstep(.26,.40,fy));


            edge += head*(1.-smoothstep(.10,.30,fy))*smoothstep(.43,.91,ht)
                  * smoothstep(14.,24.,P/dPx);
            tr += smoothstep(0.15, 0.65, ht) * taper * smoothstep(0.54, 0.64, fy) * (1.0 - smoothstep(0.76, 0.90, fy)) * v;
          }
          lip += min(1.,edge)*wf;
          crest += clamp(c, 0.0, 1.0) * wf; trough += clamp(tr, 0.0, 1.0) * wf;
        }
      }
      if (wv>0.) wv *= mix(0.63, 1.0, smoothstep(0.30, 0.70, vnoise(rel / 34.0 + 2.9)));
      #ifdef WATER_GROUND
      wv *= mix(0.25, 1.0, smoothstep(0.5, 7.0, coast));
      #endif
      crest *= wv; trough *= wv; lip *= wv;
      float by = moored*smoothstep(5., 11., ang);
      st.y -= 0.024 * crest * (1.-.8*shelter) * (1.-by); sm *= 1.-by;
      #endif

      vec3 heave = vec3(0.), back_ = vec3(.735,.800,.820);
      if (uSwell.x > 0.) {
        #ifdef WATER_GROUND
        heave = swellAt(vWorld.xz, coast, planePx);
        #endif
        st.y = clamp(st.y - .020*heave.x*smoothstep(.3,4.,ang), .002, max(yTop, .002));
      }






      float ashore = 1.0 - smoothstep(60.0, 105.0, length(cameraPosition.xz - vec2(14.5, 0.0)));
      float lod = 0.0, vs = 0.0;



      float solid = 0.0, z0 = 0.0, near_ = 0.0, tall = 0.0; vec2 own = vec2(0.);
      if (max(moored, offing) > 0.) {


        vec2 at0 = vec2(st.x, min(st.y, yTop)), at1 = at0 + vec2(moored*((chop-.5)*.0065 - sway), 0.), at2 = at0 + vec2(.11*offing*fray, 0.);
        if (moored > 0.) {



          own = vec2(at1.x, min(at1.y + by*(chop-.5)*.009, yTop)); vec2 wide = uMirrorRad*uMirrorSize, in_ = vec2(0.); wide *= 2.9/sqrt(wide.x*wide.y);
          vec4 ray = uMirrorProjInv * vec4(own*2. - 1., -1., 1.), deeper = 2.*uMirrorProjInv[2];
          ivec2 last = ivec2(uMirrorSize) - 1; float reach = length(toP), fall = max(-toP.y, 0.)/reach, n = 12.;
          for (int i = 0; i < 12; i++) {
            if (i == 5 && (near_ < .01 || near_ > 4.99)) { n = 5.; break; }
            float j = float(11 - i), a = .7 + j*2.39996323; vec2 off = wide*sqrt((j + .5)/12.)*vec2(cos(a), sin(a));
            float z = texelFetch(tMirrorDepth, clamp(ivec2(own*uMirrorSize + off), ivec2(0), last), 0).r;
            if (z > .99999) continue;
            vec4 q = ray + deeper*z; float far_ = max(length(q.xyz/q.w) - reach, 0.), w = 1. - smoothstep(2., 13., far_);
            near_ += w; tall += w*far_*fall; in_ += w*off;
          }
          own += 1.3*in_/max(near_, 1e-4)/uMirrorSize; tall /= max(near_, 1e-4); near_ /= n;
        }
        bool close0 = texture2D(tMirrorDepth, at0).r < .99999, close2 = texture2D(tMirrorDepth, at2).r < .99999;
        st.x = close0 || near_ > 0. ? at1.x : close2 ? at0.x : at2.x;
      }
      #ifndef WDEV_NOSOFT
      {
        vec2 sd = vec2(st.x, min(st.y, yTop));
        float z = texture2D(tMirrorDepth, sd).r; z0 = z;


        float drawn = .10*(crest - .8*trough + .7*(n1 - .5)*v1)*(1. - offing)*ashore;
        if (z > .99999 && moored <= 0. && abs(drawn) > .0015) { vec2 to_ = vec2(clamp(sd.x + drawn, .002, .998), sd.y); if (texture2D(tMirrorDepth, to_).r > .99999) st.x = to_.x; }
        vec4 pv = uMirrorProjInv * vec4(sd * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
        float dW = length(toP);
        float dObj = z > 0.99999 ? 1e6 : max(length(pv.xyz / pv.w), dW);
        float th = uSoft.x * (1.0 - dW / dObj);
        float room = max(yTop - sd.y, 0.0);
        lod = log2(clamp(th * uMirrorRad.x * uMirrorSize.x, 1.0, max(room * uMirrorSize.y, 1.0)));
        vs = min(th * uMirrorRad.y * uSoft.y, room);
        if (ang > 5.0 && moored < 1.) {


          vec3 zs = vec3(texture2D(tMirrorDepth, vec2(st.x, min(st.y - 0.5 * vs, yTop))).r,
                         texture2D(tMirrorDepth, vec2(st.x, min(st.y + 0.006 * sm + 0.25 * vs, yTop))).r,
                         texture2D(tMirrorDepth, vec2(st.x, min(st.y + 0.016 * sm + vs, yTop))).r);
          float close = 1.0 - smoothstep(2.0, 13.0, dObj - dW);
          solid = dot(vec3(lessThan(zs, vec3(0.99999))), vec3(0.5, 0.3, 0.2)) * close * smoothstep(5.0, 11.0, ang);
        }
        solid *= 1. - moored;
      }
      #endif

      vec3 lake_ = vec3(0.), thing = vec3(0.); float solid0 = solid;
      for (int look = 0; look < 2; look++) {
      if (look > 0) { if (near_ <= 0.) break; st = own; sm = 0.; lod = near_ > .99 ? 1.2 : 0.; vs = 2.*lod/uMirrorSize.y; solid = 1.; }
      bool one_ = look == 0 && uVfov > .70;
      vec3 refl = textureLod(tDiffuse, vec2(st.x, min(one_ ? st.y + 0.004 * sm : st.y - 0.5 * vs, yTop)), one_ ? .7*lod : lod).rgb * (one_ ? 1. : 0.5);
      if (!one_) { refl += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.006 * sm + 0.25 * vs, yTop)), lod).rgb * 0.3;
      refl += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.016 * sm + vs, yTop)), lod).rgb * 0.2; }
      refl = lin2srgb(refl);
      float rl = dot(refl, vec3(0.299,0.587,0.114));
      refl = mix(vec3(rl), refl, 0.84) * vec3(0.94, 0.97, 1.02);






      refl *= mix(mix(0.85, 0.72, smoothstep(1.0, 5.0, ang)), 0.90, solid);
      float rl2 = dot(refl, vec3(0.299,0.587,0.114));
      refl += max(mix(0.28, 0.19, solid) - rl2, 0.0);
      if (look > 0) thing = refl; else lake_ = refl;
      }
      vec3 refl = lake_; solid = solid0;



      float peach = 0.0;
      #if defined(LOOK_ROWS) && !defined(WDEV_NOSOFT)
      float cloudStrokes = 1.0;
      float laid = cloudStrokes * ashore * smoothstep(0.99995, 0.99999, z0) * (1.0 - smoothstep(16.0, 34.0, ang));
      if (laid > 0.0) {
        float lit = refl.r - refl.b + 0.6 * (dot(refl, vec3(0.299,0.587,0.114)) - 0.42);
        peach = laid * smoothstep(0.02, 0.20, lit + 0.24 * crest - 0.26 * trough + 0.30 * (n1 - 0.5) * v1)
              * mix(0.42, 1.0, clamp(1.7 * crest, 0.0, 1.0)) * (0.82 - 0.45 * smoothstep(4.0, 20.0, ang));
        refl = mix(refl, mix(vec3(0.27,0.43,0.52), vec3(0.86,0.665,0.560), peach), 0.85 * laid);
      }
      #endif







      float kAng = mix(0.92, 0.39, smoothstep(0.45, 5.0, ang)) * mix(1.0, 0.55, smoothstep(6.0, 30.0, ang));





      float k = kAng * (0.88 + 0.10 * paws)
              * (1.0 - 0.5 * farRoom * smoothstep(1200.0, 2500.0, d));
      k = mix(k, 0.60, solid);








      float shoreM = 12.0, litSun = 1.0;
      #if defined(LOOK_SHALLOWS) && defined(WATER_GROUND)
      shoreM = coast;
      #endif
      #ifdef LOOK_SHADE
      if (uShOn > 0.5) {
        vec3 c = vShCoord.xyz / vShCoord.w;
        if (c.x > vWaterShadow.x && c.x < vWaterShadow.z && c.y > vWaterShadow.y && c.y < vWaterShadow.w && c.z > 0.0 && c.z < 1.0) {
          const float BOX = ${(2*Ue.half).toFixed(1)};
          float byPier = 1. - smoothstep(3.4, 4.6, length(vWorld.xz-pierCentre));
          float rM = mix(mix(0.06, 1.3, smoothstep(0.4, 9.0, shoreM)), .035, byPier);
          vec2 bend = (vec2(vnoise(vWorld.xz * 0.8 + uTime * 0.30), vnoise(vWorld.zx * 0.8 - uTime * 0.26 + 5.1)) - 0.5) * (0.24 / BOX) * (1. - byPier);


          if (byPier > 0.) bend += byPier*(mix(.045, .016, uShLite)/BOX)*vec2(sin(vWorld.x*9.7 + 2.1*sin(vWorld.z*6.1)), sin(vWorld.z*11.3 + 1.9*sin(vWorld.x*7.3)));
          vec2 stray = shadeWander(vWorld.xz)*(1. - byPier); bend += stray.x * uShMatrix[0].xy + stray.y * uShMatrix[2].xy;


          float far_ = 0.; if (uShLite < .5) {
            const float R_ = ${(1.5/(2*Ue.half)).toFixed(5)}; float wsum_ = 0.;
            for (int j = 0; j < 17; j++) { float ring_ = j == 0 ? 0. : j < 9 ? 1. : 2.4, an_ = float(j)*.785398 + (j < 9 ? 0. : .3927), w_ = j == 0 ? 1. : j < 9 ? .8 : .5;
              float zb = sceneDepth(c.xy + bend + R_*ring_*vec2(cos(an_), sin(an_))); float d_ = (c.z - zb)*${(Ue.far-Ue.near).toFixed(1)}; w_ *= smoothstep(.1, .4, d_); far_ += w_*min(d_, 60.); wsum_ += w_; }
            far_ /= max(wsum_, 1e-3); }
          float farP = 0.; if (uShLite > .5 && byPier > 0.) { float d_ = (c.z - sceneDepth(c.xy + bend))*${(Ue.far-Ue.near).toFixed(1)}; farP = d_ > .25 ? d_ : 0.; }

            float pierNear = byPier*(1. - smoothstep(2., 20., far_));
          rM = max(mix(mix(0.06, 1.3, smoothstep(0.4, 9.0, shoreM)), mix(.035, .16, uShLite), pierNear), min(5., .08*far_)*(1. - pierNear));


          bool still = uShLite > 0.5; float a0 = still ? 0.7 : 6.2831853 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));

          float sure = sceneSureWide(c, c.xy + bend, 0.98 * rM / BOX + 1. / uShSize.x);
          int n = 12; float sum = 0.0;
          if (sure < 0.0) for (int i = 0; i < 12; i++) {
            if (still && i == 5 && (sum < 0.02 || sum > 4.98)) { n = 5; break; }
            float at = still ? float(11 - i) : float(i), r = sqrt((at + 0.5) / 12.0), a = a0 + at * 2.39996323;
            sum += sceneBilinear(c.xy + bend + (rM / BOX) * r * vec2(cos(a), sin(a)), c, vWaterSlope, clamp(rM*uShSize.x/(BOX*9.), 1., 4.));
          }
          else { n = 1; sum = sure; }
          litSun = sum / float(n);
          litSun = mix(litSun, 1., (1. - byPier)*(1. - smoothstep(.3, 1.5, far_)));
          litSun = mix(litSun, 1., .75*byPier*smoothstep(2., 12., farP));
        }
      }




      float bodyLit = mix(litSun, 1.0, 0.65 * smoothstep(3.0, 20.0, shoreM));


      float skyFill=.76*smoothstep(4.5,11.,ang)*smoothstep(1.8,10.,shoreM);
      bodyLit=mix(bodyLit,1.,skyFill);
      base *= mix(mix(vec3(0.50, 0.57, 0.72), vec3(1.0), bodyLit), vec3(1.0), 1.0 - smoothstep(1.0, 4.5, ang));
      #endif
      vec3 col = mix(base, refl, k);


      float run=across-.74*uTime;
      float grain=.5;
      if(ang>2.5 && planePx<.15) {
        float resolvedGrain=smoothstep(2.5,6.,ang)*(1.-smoothstep(.06,.15,planePx));
        grain+=resolvedGrain*(vnoise(vec2(run*1.77,depth*2.75-uTime*.5)+21.6)-.5);
      }
      float transmission=0., bedShows_=0.;
      #if defined(LOOK_SHALLOWS) && defined(WATER_GROUND)
      vec2 floorX=dFdx(vWorld.xz), floorY=dFdy(vWorld.xz);
      if (coast < 7.8 && shoreD > -.62) {



        float wob2 = 0.8 * (vnoise(vWorld.xz * 0.6 + vec2(.17,-.13)*uTime) - 0.5);
        float tide = smoothstep(-.62,-.012,shoreD);
        float shallow = (1. - smoothstep(1.0,6.2,coast+1.9*wob2)) * tide;

        vec3 V0=normalize(vWorld-cameraPosition);
        vec2 slant=V0.xz/max(-V0.y,.30)*.55;
        vec2 bent=vec2(vnoise(vWorld.xz*2.3+uTime*.41),vnoise(vWorld.zx*2.3-uTime*.37+4.7))-.5;
        vec3 sandW=lakeBed(vWorld.xz,.045+.17*max(coast,0.)+.016*coast*coast,slant,litSun,uTime,bent,floorX,floorY);

        { vec2 w_ = vWorld.xz; float out_ = restD + .22*sin(w_.x*1.1 + 1.7*sin(w_.y*.8)) + .13*sin(w_.y*2.3 + 1.4*sin(w_.x*1.7)), e_ = .012 + 2.*planePx; sandW *= mix(vec3(1.), vec3(.77,.84,.89), smoothstep(-e_, e_, out_ - .70)) * mix(vec3(1.), vec3(.80,.87,.90), smoothstep(-e_, e_, out_ - 1.95)); }

        if (ang > 2.5) {
          vec2 on_ = vWorld.xz + slant*.3; float torn_ = .16*sin(on_.x*2.9 + 1.9*sin(on_.y*2.3)) + .10*sin(on_.y*5.3 + 2.*sin(on_.x*3.7)), e_ = .010 + 1.1*planePx;
          float weed_ = vnoise(on_*.40 + 31.) + .22*torn_ - .62 + .20*smoothstep(.9, 2.6, restD) - .5*(1. - smoothstep(.25, .8, restD));
          sandW *= mix(vec3(1.), vec3(.86,.90,.86), smoothstep(-e_ - .10, e_ + .10, weed_));

          float way_ = 1.1 + on_.x*.90 + .75*sin(on_.y*.70) + .25*sin(on_.y*2.3), away_ = smoothstep(1.7, 3.6, restD);
          float shade_ = vnoise(on_.yx*.46 + 57.) + .20*torn_ + .034*sin(on_.x*8.3 + 2.1*sin(on_.y*6.3)) + .022*sin(on_.x*21. + 3.*sin(on_.y*13.)) - .775 + .12*smoothstep(1.2, 3., restD) - .5*(1. - smoothstep(.5, 1.2, restD)) - .40*smoothstep(.62, .96, sin(2.*way_ + .9*sin(way_)));
          sandW *= mix(vec3(1.), vec3(.58,.69,.75), smoothstep(-e_ - .16*away_, e_ + .16*away_, shade_)*(1. - .45*away_));
          if (moored > .5) sandW = pierStones(sandW, on_, litSun, e_, uSun.xz);
        }

        sandW = mix(sandW, col*vec3(.88,.94,.98), smoothstep(.25, 3.4, coast + .5*wob2));
        float see = smoothstep(2.5, 14.0, ang);


        vec3 bedSeen = mix(sandW*mix(vec3(1.), vec3(.82,.92,.97), smoothstep(.05, 1.6, restD)), base, .30*smoothstep(.3, 2.8, restD));
        col = mix(col, mix(bedSeen, refl, .55*k*smoothstep(.3, 1.4, restD)), .88 * shallow * see); bedShows_ = shallow * see;


        float lap=1.-smoothstep(0.,.19,abs(shoreD+.16*wob2));
        float bend=.82*sin(.74*vWorld.x-.57*vWorld.z);
        float swash=sin(shoreD*5.8+1.53*uTime+.52+bend+1.62*wob2+1.28*(grain-.5));


        float fringe=shoreD+.13*(grain-.5)+.12*wob2+.027*swash;
        transmission=.92*tide*(1.-smoothstep(.035,.395,fringe))
                   *smoothstep(1.,8.,ang)*VIS(1.2,planePx);
        float film=.45*lap*smoothstep(.26,.86,grain+.38*wob2+.22*swash);

        if (uSwell.x>0.) { float edge_=smoothstep(-.16,.02,shoreD)*(1.-smoothstep(.02,.40,shoreD+.12*wob2))*(.35+.65*smoothstep(.34,.70,grain+.35*wob2)); col=mix(col,back_*mix(.86,1.,litSun),.62*uSwell.x*uSwell.z*edge_); transmission*=1.-.6*uSwell.x*uSwell.z*edge_; }
        col=mix(col,vec3(.79,.79,.73)*mix(vec3(.47,.53,.62),vec3(1.),litSun),tide*(film*.22*(.2+.8*see))*mix(.45,1.,litSun));
      }
      #endif
      if (layNear < 0.) layNear *= (1. - smoothstep(.70, .85, uVfov)*max(.85*bedShows_, .45))*(1. - .60*smoothstep(10., 28., ang));
      col *= 1. + layNear;


      if (near_ > 0.) {

        vec2 at_ = vec2(across*3.4 - .05*uTime, depth*15. + 1.6*vnoise(vec2(across*3.7, depth*2.1)));
        float torn = .8*vnoise(at_) + .2*vnoise(at_*vec2(2.7, 2.1) + 7.), edge_ = max(.055, 9.*fwidth(depth)), high = smoothstep(.0, .42, tall), cut_ = mix(boatGap < 1.6 ? .40 : .10, .74, high);
        torn = smoothstep(cut_ - edge_, cut_ + edge_, torn);
        if (boatGap < 1.6) { float grey_ = (1. - smoothstep(.9, 1.6, boatGap))*(1. - smoothstep(.10, .26, thing.r - thing.b)); thing = mix(vec3(dot(thing, vec3(.3,.59,.11))), thing, 1. + .30*grey_)*mix(vec3(1.), vec3(1.22, 1.07, .84), .8*grey_); }
        col = mix(col, mix(thing*mix(.96, .74, smoothstep(.42, .78, dot(thing, vec3(.3,.59,.11)))), base, .14), near_*by*mix(.86, .58, high)*mix(mix(boatGap < 1.6 ? .34 : .70, .06, high), 1., torn));
      }


      float crossWind = abs(dot(normalize(toP.xz + 1e-5), wd));
      float strokeWeight = smoothstep(1.4, 4.0, ang) * (1.0 - smoothstep(14.0, 28.0, ang))
                         * (1.0 - smoothstep(0.55, 0.95, crossWind)) * nearW;


      float swell = depth - .237*uTime + .46*(n1-.5);
      float stroke=.5;
      if(drawStroke) stroke = vnoise(vec2(run*.08, swell*.58) + 19.7);
      ripple += (stroke - 0.5) * 0.17 * resolved * strokeWeight;


      float row=.5;
      if(drawRow) row = vnoise(vec2(run*.21 + n1*.24, depth*1.05 + n2*.35 - uTime*.32) + 12.1);
      float warmCrest = smoothstep(.46,.81,row) * smoothstep(.28,.74,stroke);
      float glaze = strokeWeight * rowWeight;
      col += glaze * (vec3(.078,.050,.024)*warmCrest - vec3(.029,.018,.004)*(1.-row));
      ripple += (row-.5)*.15*glaze;



      if(ang>9. && foldWeight>0.) {
        float nearRipple=smoothstep(9.,30.,ang)*foldWeight*nearW;
        nearRipple*=1.-.70*smoothstep(.66,.97,crossWind);
        float fold=sin(17.4*(depth-.17*uTime) + 4.5*row + 3.7*stroke + 4.4*(grain-.5));
        float sheen=smoothstep(.32,.86,grain)*smoothstep(.63,.98,fold);
        #ifdef WATER_GROUND
        sheen*=1.-smoothstep(.7,1.9,coast);
        #endif
        col+=nearRipple*(vec3(.032,.042,.048)*sheen + (grain-.55)*.022);
        ripple+=nearRipple*.029*fold*(.22+.78*grain);
      }
      col *= 1.0 + ripple;





      float glowW = 0.95 * smoothstep(0.42, 0.62, ang) * exp(-max(ang - 0.62, 0.0) / 1.9);
      vec3 glow = mix(vec3(0.680, 0.620, 0.550), refl, 0.25);
      col = mix(col, glow, glowW);



      vec2 current = vec2(across-.46*uTime, swell+.33*(stroke-.5));
      float band=.5;
      if(bandWeight>0.) band = vnoise(current*bandFreq + 3.7);


      float wash = (band-.5)*bandWeight*smoothstep(.9,3.6,ang)*nearW;
      col += vec3(.058,.051,.037)*wash;
      float streak = smoothstep(0.62, 0.86, band) * bandWeight;
      #ifdef LOOK_ROWS
      { vec3 fw = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
        streak *= 1.0 - 0.8 * smoothstep(0.55, 0.92, abs(dot(normalize(fw.xz + 1e-5), wd))); }
      #endif
      col = mix(col, vec3(0.816,0.792,0.741), streak*0.037*(1.0-smoothstep(200.0,900.0,d)));



      #ifndef CHEAP_WATER
      if (d<250.) {
        float mottle = (vnoise(vWorld.xz*2.1 - wd*uTime*.47 + 11.0) - 0.5) * (1.0 - smoothstep(80.0, 250.0, d));
        col *= 1.0 + mottle*0.04;
      }
      #endif

      vec3 meltTo = vec3(0.600,0.570,0.540);



      if (ashore > 0.0) {
        float open = ashore * smoothstep(6.0, 95.0, d) * (1.0 - smoothstep(6.0, 16.0, ang));
        float wash1 = vnoise(vWorld.xz * vec2(0.0062, 0.0088) - wd * uTime * 0.004 + 5.3), wash2 = vnoise(vWorld.xz * vec2(0.019, 0.027) - wd * uTime * 0.011 + 1.9);
        float lay = (wash1 - 0.5) * VIS(150.0, depthPx) + (wash2 - 0.5) * 0.7 * VIS(48.0, depthPx);
        vec3 lake = mix(vec3(0.236,0.424,0.556), vec3(0.398,0.572,0.690), clamp(0.20 + 0.55 * smoothstep(250.0, 2200.0, d) + 0.75 * lay, 0.0, 1.0));
        col = mix(col, lake * (0.55 + 0.45 * dot(col, vec3(0.299,0.587,0.114)) / 0.47), 0.72 * open * (1.0 - 0.75 * peach));
        meltTo = mix(meltTo, vec3(0.478,0.610,0.692), 0.85 * ashore);
      }
      if (uSwell.x > 0.) {
        col = mix(col, back_, .46*heave.y*mix(.70,1.,litSun)) * (1. - .19*heave.z);
      }
      meltTo = mix(col, meltTo, farRoom);
      col = mix(col, meltTo, smoothstep(1400.0, 2500.0, d));
      #ifdef LOOK_SHADE

      { float graze = 1.0 - smoothstep(1.0, 4.5, ang);
        col *= mix(mix(vec3(1.0), vec3(0.80, 0.86, 0.94), graze), vec3(1.0), litSun); }
      #else
      litSun = meadowShadowFast();
      col*=mix(.96,1.,litSun);
      #endif



      if (uClean > 0.) {
        float L_ = dot(col, vec3(.299,.587,.114)), far_ = smoothstep(250., 1800., d);
        vec3 hue_ = mix(vec3(.27,.50,.62), vec3(.29,.52,.74), smoothstep(4., 26., shoreM));
        hue_ = mix(hue_, vec3(.62,.75,.84), far_);
        col = mix(col, hue_ * ((L_ * 1.05 + .012) / dot(hue_, vec3(.299,.587,.114))), uClean * .62 * (1. - smoothstep(.52, .80, L_)) * mix(.35, 1., smoothstep(1., 6., shoreM)) * (1. - smoothstep(-.10, .0, col.r - col.b)));


        { float inShade_ = (1. - litSun)*(1. - far_)*(1. - smoothstep(.40, .70, L_))*(1. - .3*bedShows_)*smoothstep(4.5, 11., ang)*(1. - smoothstep(-.10, .0, col.r - col.b)); vec3 teal_ = vec3(.13,.47,.60);      /* (hue 195: blue-green, never turquoise; less where the sand shows, or it went cyan; looked down on only, as the sky fills the shade: at the grazing angle it is the painter's cool wash, and there it had ruled a cyan line along the shore) */
          col = mix(col, teal_ * (dot(col, vec3(.299,.587,.114)) / dot(teal_, vec3(.299,.587,.114))), uClean*.75*inShade_); }
      }
      #ifndef WDEV_NOGLITTER








      {
        vec2 gn = normalize(uSun.xz + vec2(1e-6, 0.0)), rx = dFdx(rel), ry = dFdy(rel);
        vec2 g = vec2(dot(rel, vec2(-gn.y, gn.x)), dot(rel, gn));
        vec2 gPx = max(vec2(length(rx), length(ry)), vec2(1e-5));
        vec3 V = normalize(cameraPosition - vWorld), Ls = normalize(uSun);
        vec3 H = normalize(V + Ls);
        vec2 sl = H.xz / max(H.y, 1e-3);
        float pr = exp(-dot(sl, sl) / (2.0 * uGlitter.x * uGlitter.x)) * smoothstep(0.0, 0.08, Ls.y)
                 * litSun * (1.0 - smoothstep(1200.0, 2400.0, d));
        float glint = 0.0;
        if (pr > 0.002) {
          float large = max(1.0, 0.00055 * length(cameraPosition - vWorld) / gPx.x);
          vec2 lv = log2(gPx * large * vec2(20.0, 5.0)), cs = exp2(ceil(lv)), seam = smoothstep(0.0, 0.07, fract(lv)) * smoothstep(1.0, 0.93, fract(lv));
          vec2 q = g / cs; float shift = hash(vec2(floor(q.y), cs.y)); q.x += shift;
          vec2 id = floor(q) + vec2(0.0, 0.37 * log2(cs.y)), fr = fract(q) - 0.5;
          float h1 = hash(id + 1.7), h2 = hash(id.yx + 5.1), h3 = hash(id * 1.31 + 9.3), h4 = hash(id * 0.71 + 23.1);
          float row = smoothstep(0.30, 0.72, vnoise(vec2(id.x * 0.21, id.y * 0.43 + uTime * 0.05)));
          float ph = fract(uTime * (0.45 + 0.55 * h2) + h3), flash = smoothstep(0.0, 0.16, ph) * (1.0 - smoothstep(0.30, 0.56, ph));
          vec2 dc = fr - (vec2(h2, h3) - 0.5) * vec2(0.16, 0.45);
          float along = min(1.0, abs(dc.x) / mix(0.20, 0.42, h4)), thick = mix(0.10, 0.24, h4) * (1.0 - along * along);
          float dab = clamp((thick - abs(dc.y)) * cs.y / gPx.y + 0.5, 0.0, 1.0) * step(along, 0.999);
          vec2 mid = (floor(q) + 0.5 - vec2(shift, 0.0)) * cs, at = vec2(-gn.y, gn.x) * mid.x + gn * mid.y + vec2(14.5, 0.0);
          vec3 Hm = normalize(normalize(cameraPosition - vec3(at.x, vWorld.y, at.y)) + Ls);
          float likely = exp(-dot(Hm.xz, Hm.xz) / max(Hm.y * Hm.y, 1e-6) / (2.0 * uGlitter.x * uGlitter.x)) * litSun;
          glint = step(h1, likely * uGlitter.y * mix(0.25, 1.5, row)) * flash * dab * mix(0.45, 1.0, h2) * seam.x * seam.y * smoothstep(0.8, 1.9, ang)
                * smoothstep(0.70, 0.90, dot(normalize(toP.xz + vec2(1e-6, 0.0)), gn));
        }
        { float onTop_ = smoothstep(1.2, 5.0, shoreM); glint *= onTop_; pr *= mix(.30, 1., onTop_); }
        col = mix(col, mix(vec3(1.0, 0.93, 0.76), vec3(.94, .97, 1.), smoothstep(.70, .85, uVfov)), uGlitter.z * pr + uGlitter.w * glint);
      }
      #endif
      col*=(1.-vec3(.31,.245,.17)*pierContact(vWorld.xz,planePx))*(1.-vec3(.28,.24,.18)*pierHollow(vWorld.xz));
      #ifdef LOOK_ROWS


      float gold=smoothstep(-.06,.15,refl.r-refl.b);
      col*=1.-vec3(.161,.134,.102)*trough;
      float lightEdge = smoothstep(2.6,8.,ang) * (1.-.75*shelter);
      col+=mix(vec3(.065,.085,.105),vec3(.163,.114,.072),gold)
          * (.58*crest + lightEdge*(.21*crest+1.25*lip));
      #endif

      { float line_ = brokenLine(boatGap - .030, boatRun*3.1, 1., planePx, 1.), post_ = 0.;

        if (moored > .9) { vec2 q_ = pierFrame(fromPier); bool leg_ = abs(q_.x) > 1.26; vec2 s_ = vec2(q_.x < 0. ? -1. : 1., q_.y < 0. ? -1. : 1.), f_ = q_ - s_*(leg_ ? vec2(${Z.end}) : vec2(0., ${Z.middle})), m_ = q_ - vec2(${Z.mooring});
          vec2 e_ = abs(f_) - vec2(.092, .052); float wood_ = leg_ ? length(max(e_, 0.)) + min(max(e_.x, e_.y), 0.) : length(f_) - .086, pile_ = length(m_) - .097, id_ = 3. + s_.x*(leg_ ? 2. : 0.) + 7.*s_.y, seam_ = smoothstep(.004, .030, abs(wood_ - pile_));
          if (pile_ < wood_) { wood_ = pile_; f_ = m_; id_ = 41.; }
          if (wood_ < .2) { float ring_ = (1. - smoothstep(.012, .070, wood_))*smoothstep(-.004, .010, wood_), torn_ = smoothstep(.30, .78, vnoise(vec2((atan(f_.y, f_.x)/6.2831853 + .5)*7. + id_*3.1, .12*uTime + id_)));
            post_ = seam_*ring_*torn_*(1. - smoothstep(.024, .05, planePx)); } }
        col = mix(col, base*1.25 + .23, .90*line_*mix(.72, 1., litSun)); col = mix(col, base*1.10 + .035, .42*post_*mix(.72, 1., litSun)); }
      if (inBoat) discard;
      col*=(1.-vec3(.25,.18,.12)*hullShade)*(1.-vec3(.68,.60,.50)*hullWet);
      gl_FragColor = vec4(srgb2lin(col), (1.-transmission)*(1.-uAway*(1.-smoothstep(14.,30.,length(toP.xz)))));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;{let D=n.onBeforeRender,N=new ot,R=new ue,C=[],H=n.userData.mirrored={seen:!0};n.drawMirror=function(...O){if(i.noMirror)return;let I=i.mirrorHoldMode!=="texture";n.holdAll=P&&I,n.holdDirection=i.mirrorHoldMode==="direction",n.holdTexture=P&&!I,P||n.userData.mirror.shape();let G=()=>{D.apply(this,O);let Y=n.camera.projectionMatrix.elements;m.uniforms.uMirrorRad.value.set(Y[0]/2,Y[5]/2),m.uniforms.uMirrorSize.value.set(w.width,w.height)};if(P){(!n.holdAll||n.holdDirection)&&G();return}k.copy(t.matrixWorld),E.copy(t.projectionMatrix),S=performance.now(),g&&g.mirror(),c.value=1;let J=l.lite.value;J&&i.mirrorPlain!==!1&&(l.lite.value=2);let ae=x.value;i.mirrorKeep===void 0&&(x.value=Sa(y,t.position,ae,r));let ee=i.mirrorKeep===void 0?ba(y,t.position):0;L(t,x.value,a.value>=.5,i.lodRangeOff,!0,ee),b&&b.mirror();for(let Y of z)C.push(Y.visible),Y.visible=!1;try{G()}finally{c.value=0,l.lite.value=J,x.value=ae;for(let Y=z.length-1;Y>=0;Y--)z[Y].visible=C.pop();b&&b.main(),g&&g.main(),L(t,1,a.value>=.5,i.lodRangeOff)}};let q=o.onAfterShadows;o.onAfterShadows=function(O,I,G){q&&q.apply(this,arguments),!(G!==t||!n.visible)&&(R.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),N.setFromProjectionMatrix(R),(!n.frustumCulled||N.intersectsObject(n))&&(!h||(H.seen=h(G)))&&n.drawMirror(O,I,G))},n.onBeforeRender=function(O,I,G){G===t&&_.begin(performance.now())},n.onAfterRender=function(O,I,G){G===t&&_.end()}}n.renderOrder=1,o.add(n);let M=new j,P=!1,k=new ue,E=new ue,W=()=>i.mirrorHold!==void 0&&i.mirrorHold!==null?!!i.mirrorHold:(i.mirrorHalf!==void 0?i.mirrorHalf:r)&&!i.mirrorEveryFrame&&!!(v?v():(T++&1)===1),T=0;function A(D,N,R=!1,C=null){let H=C?Math.hypot(D.position.x-C.x,D.position.z-C.z):1/0,q=R?0:ut.smoothstep(H,3.2,6.4);N.value=n.position.y=.02+q*(Tr(m.uniforms.uTime.value)-.02)+d.tick(m.uniforms.uTime.value),n.updateMatrixWorld(),m.uniforms.uSeaWorldInverse.value.copy(n.matrixWorld).invert(),D.updateWorldMatrix(!0,!1);let O=k.equals(D.matrixWorld)&&E.equals(D.projectionMatrix),I=_.update(O),G=performance.now()-S;i.mirrorHold!=null||i.mirrorEveryFrame||i.mirrorHalf===!1?P=W()&&(i.mirrorHold!=null||O):P=Ma(O,I,G,r,W()),!(P&&i.mirrorHoldMode!=="texture")&&(D.getWorldDirection(M),n.material.uniforms.uCamPitch.value=Math.min(Math.max(-M.y,0),1),n.material.uniforms.uVfov.value=ut.degToRad(D.fov),M.y=0,M.lengthSq()>1e-6&&(M.normalize(),n.material.uniforms.uCamF.value.set(M.x,M.z)))}return{mesh:n,updateCamera:A,swell:d}}function En({polygon:e,center:t}){return e.map(([o,r],s)=>{let[l,f]=e[(s+1)%e.length],u=Math.hypot(l-o,f-r);if(!u)return[0,0,1];let p=(f-r)/u,y=(o-l)/u;return[p,y,p*(o-t[0])+y*(r-t[1])]})}function An(e,t,o,r=320){let s=new Uint16Array(r*r*4),l=Pt.toHalfFloat;for(let f=0,u=0;f<r;f++)for(let p=0;p<r;p++){let y=e.x+(p+.5)/r*e.z,h=e.y+(f+.5)/r*e.w,c=t(y,h);s[u++]=l(c),s[u++]=l(c>-.06?Math.max(-.5,Math.min(1,o(y,h))):-.5),s[u++]=l(Gr(y,h)[0]),s[u++]=l(Ir(y,h))}return s}function ka(e,t=320){let o=new nr(e,t,t,$o,Mt);return o.magFilter=o.minFilter=mt,o.generateMipmaps=!1,o.needsUpdate=!0,o.name="turf-map",o}var Pa=(e,t,o,r=320)=>ka(An(e,t,o,r),r);var La=3,le=1,co={desk:4,phone:4.4},Ta={desk:1.45,phone:1.18},Na=(e,t="desk")=>Math.pow(co[t]/Math.max(e,co[t]),Ta[t]),Be={by:.25,from:5,to:7},Tn=(e,t)=>{if(t!=="phone"||!Be.by)return 1;let o=Math.min(1,Math.max(0,(e-Be.from)/(Be.to-Be.from)));return 1-Be.by*o*o*(3-2*o)},Wa=(e,t)=>Na(e,t)*Tn(e,t),lo=26,Nn={desk:[[2.4,6],[3.8,5],[6,4],[9,4],[13,3],[18,3],[26,2]],phone:[[2.5,5],[3.5,4],[5.8,3],[7.6,3],[10.5,2],[16,2],[25,2]]},fo={desk:2600,phone:1650},Je=32,Da={desk:1.6,phone:1.35},Ea=8192,Se={desk:1200,phone:1e3,near:3.2,far:7.2},Ra=.33,Aa=(e,t)=>Math.ceil(Se[t]*Wa(Math.max(0,e-.12),t)/Je),Wn=(e,t,o)=>Math.ceil(Math.min(t.blades,Math.ceil(fo[o]*Wa(Math.max(0,e-.12),o)))/Je),Rn=(e,t)=>{let o=Math.min(1,Math.max(0,(e-.12-Se.near)/(Se.far-Se.near)));return Math.ceil(Se[t]*Math.min(1,1.6*(1-o*o*(3-2*o)))/Je)},Bn=e=>Nn[e].map(([t,o],r,s)=>{let l=r?s[r-1][0]:0;return{to:t,pairs:o,from:l,blades:Math.ceil(fo[e]*Na(l,e))}}),Cn=jr,Hn=$r,On=`
uniform float uMost, uReach, uPx, uFull, uThin;
uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt, uWindMean; uniform vec3 uGustDir, uTurfSun;
uniform mat4 uShMatrix; attribute vec4 aSquare; varying vec3 vC, vGlow; varying float vAcross;
uvec3 stir(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 lots(ivec3 p){ return vec3(stir(uvec3(p+ivec3(40000))))*(1./4294967295.); }

void bladeAt(float t,vec2 way,float bend,vec2 blown,float wedge,out vec3 lies,out vec3 look){
  vec2 lie=way*bend*t*t+blown*t*sqrt(t); lies=vec3(lie,max(t*(1.-.10*bend*t-.24*bend*bend*t*t)*sqrt(max(1.-.42*dot(lie,lie),.05)),.04*t));
  look=vec3(mix((1.-pow(t,2.4))*mix(.46,1.,smoothstep(0.,.40,t)),1.08*(1.-t),wedge),smoothstep(.04,.64,t),t*t);
}
float pointAt(float k,float pairs){ float t=min(k/(pairs-1.),1.);
  #ifndef EASED
  t=1.-pow(1.-t,1.3);
  #endif
  return t; }

float fullOf(float pairs){
  #ifdef EASED
  return 1.;
  #else
  return pairs<2.5?1.22:pairs<3.5?1.14:pairs<4.5?1.03:1.;
  #endif
}

#ifndef MASS_CALM
#define MASS_CALM 0.
#endif
void main(){



  float next_=floor(position.z*.1), own_=position.z-10.*next_, ease_=next_>1.?fract(aSquare.w)/.99:0.; if(next_<2.)next_=own_;
  float t=mix(pointAt(position.x,own_),pointAt(position.x,next_),ease_), wedge=own_<2.5?1.:next_<2.5?ease_:0., side=position.y; int n=int(aSquare.w)+gl_VertexID/(2*int(own_)); bool low=n>=LOW_FROM; float rank=low?(float(n-LOW_FROM)+.5)/LOW_MOST:(float(n)+.5)/uMost;
  gl_Position=vec4(2.,2.,2.,1.); vC=vGlow=vec3(0.); vAcross=side;

  // blades in five stand loose, and the rest belong to one of the square's ${lo} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${lo}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${lo}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
  vec2 root=aSquare.xy+fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910))+.10*(h.xy-.5);
  vec2 stand=root;
  if(g.z>.60){ stand=heart; from=wide*pow(h.x,.62)*vec2(cos(turn),sin(turn)); root=heart+from; } else { from=vec2(0.); tuft=vec3(h.y,h.z,.55*g.x+.15); }
  if(low){ root=aSquare.xy+fract(aSquare.z+(float(n-LOW_FROM)+1.)*vec2(.7548776662,.5698402910))+.04*(h.xy-.5); stand=root; from=vec2(0.); tuft=vec3(h.y,h.z,.5); }
  vec2 off=root-cameraPosition.xz; vec4 soil=texture2D(uTurf,(root-uGroundBox.xy)/uGroundBox.zw);
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(uFull/max(length(vec3(clamp(root,aSquare.xy,aSquare.xy+1.)-cameraPosition.xz,cameraPosition.y-soil.r)),uFull),TURF_FALL)*(1.-uThin*smoothstep(THIN_FROM,THIN_TO,length(vec3(clamp(root,aSquare.xy,aSquare.xy+1.)-cameraPosition.xz,cameraPosition.y-soil.r)))), come=low?1.6*(1.-smoothstep(LOW_NEAR,LOW_FAR,length(vec3(clamp(root,aSquare.xy,aSquare.xy+1.)-cameraPosition.xz,cameraPosition.y-soil.r))))+1e-4:share;




  if(low){ if(walkEdge(root)>-EDGE_IN)come=share; else if(d>LOW_FAR+1.5)return; }
  #ifdef EASED
  float grow=clamp((come-rank)/(.90*come),0.,1.)*(1.-smoothstep(.62,1.,d/uReach)), seen=smoothstep(0.,.56,grow);
  #else
  float grow=clamp((come-rank)/(.55*come),0.,1.)*(1.-smoothstep(mix(.55,DAY_REACH,byDay()),1.,d/uReach)), seen=smoothstep(0.,.7,grow);
  #endif


  { float aloft_=bladeAloft(); grow*=1.-aloft_; seen*=1.-aloft_; }
  float clump_=0.; { float l_=turfLip(root,soil.r); if(l_<.62){ vec2 g_=mat2(.83,-.56,.56,.83)*(root+.30*vec2(gpNoise(root*1.3+5.),gpNoise(root*1.3+19.)))*4.76, c_=floor(g_); float hs_=fract(sin(dot(c_,vec2(27.13,61.71)))*43758.55); vec2 o_=fract(g_)-.5-.45*(fract(hs_*vec2(13.7,29.3))-.5);
    float wn_=smoothstep(.30,.75,gpNoise(root*.42+63.)+.25*(gpNoise(root*1.3+2.)-.5));
    clump_=step(hs_,.80*smoothstep(-.34-.50*wn_,.40,l_+.12*(gpNoise(root*1.9+7.)-.5))*smoothstep(mix(.050,.024,wn_),mix(.075,.040,wn_),soil.r))*(1.-smoothstep(.22,.28+.12*fract(hs_*7.1),length(o_)+.10*(gpNoise(root*31.)-.5))); if(clump_>.5)soil.g=max(soil.g,.45); } }
  if(grow<=0.||soil.g<=.01)return;
  float sink, slim, held=groundBladeScale(root,d,sink,slim);

  vec2 trod=footTraffic(root); float worn=dot(trod,vec2(.69,.31)), tough=.55*tuft.y+.45*h.x, over_=0., in_=worn>.002?walkEdge(root):-1.; vec2 off_=vec2(0.);

  if(worn>.004){ vec2 rise_=vec2(dot(footTraffic(root+vec2(.12,0.)),vec2(.69,.31)),dot(footTraffic(root+vec2(0.,.12)),vec2(.69,.31)))-worn; float steep=length(rise_); over_=smoothstep(.004,.030,steep); off_=rise_/max(steep,1e-4); }


  float rock_=0., nigh_=0.; vec2 away_=vec2(0.);
  if(in_>-.40){ vec2 cell_=(root-uWalkStoneBox.xy)/${qt.toFixed(2)}-.5; for(int k_=0;k_<4;k_++){ vec2 c_=floor(cell_)+vec2(k_-2*(k_/2),k_/2)+.5; vec4 st_=texture2D(uWalkStones,c_*${qt.toFixed(2)}/uWalkStoneBox.zw); if(st_.b>0.){ vec2 o_=root-uWalkStoneBox.xy-c_*${qt.toFixed(2)}-(st_.rg*2.-1.)*${Kr.toFixed(2)}; float r_=st_.b*${Xr.toFixed(2)}, d_=length(o_); if(d_<r_+.010)return; float p_=1.-smoothstep(r_,r_+.34,d_); nigh_=max(nigh_,1.-smoothstep(r_*1.3,r_+.34,d_)); if(p_>rock_){ rock_=p_; away_=o_/max(d_,1e-4); } } } }


  float hang_=in_>-.36?smoothstep(.56,.72,gpNoise(root*.85+131.)+.10*(gpNoise(root*3.1+17.)-.5))*(1.-nigh_):0.;
  float verge_=0., step_=0.; if(in_>-.36){ verge_=vergeAt(root,in_); if(verge_>.01&&vergeBare(root,verge_)>.61-.16*h.y)return; step_=smoothstep(-.25,.015,in_+.09*(gpNoise(root*2.7+61.)-.5)); if(h.z>1.-.10*step_*step_*(1.-hang_))return; held=mix(1.,mix(.56,.92,hang_),step_)*(.80+.40*tuft.y); sink=-.022*smoothstep(.45,1.,verge_); }
  else if(worn>.002){ held=max(held,.70*(.80+.40*tuft.y)); sink=0.; }


  float lip_=turfLip(root,soil.r), fr_=(1.-smoothstep(.45,.70,soil.r))*smoothstep(-.12,-.40,in_)*(1.-smoothstep(.05,1.30,max(0.,(.5-groundMask(coastPoint(root)).a)*16.)+.50*(gpNoise(root*1.3+41.)-.5)+.20*(gpNoise(root*4.3+5.)-.5)));
  fr_*=1.-smoothstep(.72,.98,lip_);
  if(fr_>.01&&clump_<.5&&(t2.y<.55*fr_*fr_||h.z<.38*fr_))return;
  float rim=turfRim(root,soil.r,tuft.y);
  if(rim<.05&&clump_<.5&&(lip_<.16||in_>-.40||h.z<.62+.34*smoothstep(.46,.16,lip_)))return;
  { float bk_=1.-smoothstep(.22,.42,gpNoise(root*.42+63.)+.25*(gpNoise(root*1.3+2.)-.5)); if(bk_>.01&&lip_<.5+.42*bk_&&h.z<.25+.85*bk_*smoothstep(.5+.42*bk_,.5,lip_+.10*(tuft.y-.5)))return; }

  float mass=turfMass(stand,.10);
  float day_=greenSun(stand); mass=mix(mass,1.,.82*day_);

  

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.150+.120*h.x*h.x+.02*h.y)*(.76+.46*swell)*mix(.86,1.12,hill)*(.80+.42*smoothstep(.30,.72,gpNoise(root*1.7+13.)))*held*(1.-.12*over_)*smoothstep(.0,.07,soil.g)*mix(mix(.46,1.16,tuft.x*tuft.x),1.,smoothstep(.10,.42,soil.g))*mix(.94,1.,smoothstep(.05,.36,soil.r))*mix(.86,1.06,rim*(2.-rim));

  vec2 home_=vec2(.6436*root.x-.7654*(root.y+1.),.7654*root.x+.6436*(root.y+1.)); float bank_=max(${[Cn,Hn].map(({x:e,z:t})=>`min(min(home_.x-(${e[0].toFixed(2)}),${e[1].toFixed(2)}-home_.x),min(${t[1].toFixed(2)}-home_.y,home_.y-${(t[0]-.4).toFixed(2)}))`)});
  L*=1.-.57*smoothstep(0.,.17,bank_+.07*(t2.y-.5));
  float bed_=bedLine(root), bb_=bedBand(root,bed_); if(bed_>0.&&bb_<0.)return; if(bb_>0.&&h.z<.45)return; L*=1.-.62*smoothstep(-.02,.06,bb_);
  L*=mix(.90,1.,mass);
  L*=mix(1.,.30+.32*tuft.x,fr_*(2.-fr_)*(1.-clump_));
  L*=mix(.42+.30*tuft.x,1.,max(smoothstep(.50,.76,lip_),clump_));
  L*=1.-.62*rock_*(.5+.5*rock_);
  L*=mix(1.,.36+.30*h.y,clump_);

  float ramp_=in_>-.85?smoothstep(.02,-.75,in_+.16*(gpNoise(root*2.1+77.)-.5)):1.; L*=mix(.34+.46*h.y*h.y,1.,ramp_*ramp_*(3.-2.*ramp_));
  float wk_=in_>-.45?wornBand(root):0.; if(h.x>1.-.12*wk_)return; L*=1.-.30*wk_;
  float wr_=lawnWear(root); if(wr_>.004){ if(fract(h.x*7.31+h.z*3.7)>1.-min(.97,.50*wr_+.75*smoothstep(.62,.88,wr_)))return; L*=1.-.62*wr_; }
  if(low){ sink=0.; L=mix(.070,.120,h.x)*smoothstep(0.,.07,soil.g)*mix(.62,1.,min(held,1.))*rim*(2.-rim); }

  if(L<(1.-.55*step_)*mix(mix(.045,.022,smoothstep(.55,.95,rim)),.012,smoothstep(.06,.14,soil.r)))return;
  L=mix(L,min(L,.095+.045*h.y),step_*step_*(1.-hang_));


  vec4 foot_=projectionMatrix*viewMatrix*vec4(root.x,soil.r+sink,root.y,1.); float far_=2.6*L+.12; vec2 out2_=abs(foot_.xy)-foot_.w-far_*(1.+vec2(length(vec2(projectionMatrix[0][0],projectionMatrix[2][0])),length(vec2(projectionMatrix[1][1],projectionMatrix[2][1]))));
  if(max(out2_.x,out2_.y)>0.)return;

  float a=${Ur.toFixed(3)}+.42*sin(.21*root.x+.13*root.y)+.30*sin(.37*root.y-.16*root.x+1.7)+2.6*(h.z-.5)+.9*(gpNoise(root*.9+41.)-.5); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.22*out_*smoothstep(.0,.05,length(from))+.001);
  float bend=.16+.44*h.y*h.y;

  if(over_>0.){ way=normalize(mix(way,off_,.30*over_)+.001); bend*=1.-.35*over_; bend+=.50*step_*h.x; way=normalize(mix(way,off_,.55*step_)+.001); }


  if(rock_>.01){ way=normalize(mix(way,away_,.85*rock_)+.001); bend=mix(bend,.85+.45*h.y,rock_); }
  if(hang_>.01&&over_>0.){ float near_=smoothstep(-.30,-.03,in_)*hang_; way=normalize(mix(way,off_,.85*near_)+.001); bend=mix(bend,.62+.38*h.y,near_); }


  float lay_=0.; if(over_>0.&&in_>-.355){ float lean_=smoothstep(-.30,-.02,in_)*(1.-hang_)*(1.-nigh_); way=normalize(mix(way,off_,.45*lean_)+.001); bend=mix(bend,.30+.26*h.y,lean_); }
  if(bed_>-.07&&h.z>.68){ float o_=smoothstep(-.07,-.01,bed_); vec2 to_=vec2(bedLine(root+vec2(.03,0.)),bedLine(root+vec2(0.,.03)))-bed_; way=normalize(mix(way,to_/max(length(to_),1e-5),.85*o_)+.001); bend=mix(bend,.72+.30*h.y,o_); }

  if(soil.g<.34){ vec2 e=vec2(.16,0.), free=vec2(texture2D(uTurf,(root+e.xy-uGroundBox.xy)/uGroundBox.zw).g,texture2D(uTurf,(root+e.yx-uGroundBox.xy)/uGroundBox.zw).g)-soil.g; float near_=1.-smoothstep(.12,.34,soil.g); way=normalize(mix(way,free/max(length(free),1e-4),.80*near_)+.001); }

  if(lip_<.80&&lip_>.30&&tuft.y>.42){ float a0_=groundMask(coastPoint(root)).a; vec2 g_=vec2(groundMask(coastPoint(root+vec2(.12,0.))).a,groundMask(coastPoint(root+vec2(0.,.12))).a)-a0_;
    float e_=(1.-smoothstep(.50,.80,lip_))*smoothstep(.42,.70,tuft.y); if(dot(g_,g_)>1e-6){ way=normalize(mix(way,-normalize(g_),.80*e_)+.001); bend=mix(bend,.62+.38*h.y,.75*e_); } }

  vec4 air=texture2D(uGrassTex,(root-uGrassMin)/uGrassSize); float speed=air.b;
  float along=dot(root,uGustDir.xy), over=dot(root,vec2(-uGustDir.y,uGustDir.x)), run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7)); crest*=crest*(1.5-.5*crest);
  float gust=crest*smoothstep(.45,1.05,speed/max(uWindMean*.62,.25))*smoothstep(.3,1.2,uWindMean)*min(uGrassLean*.1,1.);
  vec2 blown=air.rg*uGrassLean*(1.04+.68*h.y)*(1.+.7*gust); blown*=inversesqrt(1.+dot(blown,blown)/(.36*.36));

  float beat=uWt*(1.5+h.x)+6.2831853*h.y; blown+=(uGustDir.xy*sin(beat)+vec2(-uGustDir.y,uGustDir.x)*.25*sin(beat*.79+1.3))*min(uGrassFlut*speed,.12)*.24*(.15+1.1*gust)+partPush(root)*.62;
  blown*=min(1.,.80/max(length(blown),1e-4));
  vec3 lies, look; bladeAt(t,way,bend,blown,wedge,lies,look);
  vec3 at=vec3(root.x+L*lies.x,soil.r+sink-.014+L*lies.z,root.y+L*lies.y);

  vec2 v=off/max(length(off),.01), cross_=vec2(-v.y,v.x), flat_=vec2(-way.y,way.x); flat_*=clamp(3.*dot(flat_,cross_),-1.,1.);
  float broad=max(.0064*(.74+.52*h.z)*min(inversesqrt(share),2.3),.58*uPx*d);
  #ifdef EASED
  float full_=.55*step_;
  #else
  float full_=.10*step_;
  #endif
  #ifdef EASED
  broad*=mix(mix(1.38,1.62,smoothstep(1.8,4.6,d)),2.15,smoothstep(6.,13.,d))*mix(.62,1.,smoothstep(.07,.25,L));
  #else
  broad*=mix(1.06,1.44,smoothstep(7.,17.,d)*byDay());
  #endif
  broad*=look.x*mix(fullOf(own_),fullOf(next_),ease_);
  broad*=mix(1.,mix(mix(.18,.80,wedge),1.,smoothstep(0.,.22,t)),1.-smoothstep(3.6,6.,d));
  broad*=grow*(2.-grow)*(1.+.40*over_)*mix(mix(.38,.62,step_),1.,smoothstep(.03,.17,L))*(1.+full_);

  float bare=smoothstep(-.02,.05,in_)*(1.-smoothstep(.02,.36,t)); broad*=1.-.25*bare;
  broad=max(broad,.55*uPx*d*(1.-smoothstep(.75,1.,t))*smoothstep(0.,.5,grow));
  if(low)broad*=mix(1.7,1.15,smoothstep(5.,9.,d));
  broad*=mix(low?.60:.30,1.,smoothstep(.35,1.9,d));
  broad*=mix(.58,1.,smoothstep(.30,1.30,d));
  broad=max(broad,.50*uPx*d*(1.-smoothstep(.80,1.,t))*smoothstep(0.,.5,grow));
  at.xz+=normalize(mix(mix(flat_,cross_,.62),vec2(-way.y,way.x),lay_)+.0001)*side*broad*(1.+.30*lay_);
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);

  vec3 c=mix(vec3(.205,.375,.100),vec3(.330,.455,.125),.55*h.y+.45*tuft.y); c=mix(c,vec3(.52,.47,.20),step(.990,h.x)*.55*mass*mass);
  vec2 sod_=root-off_*.34*over_; c=groundPaint(sceneMeadowPigment(c,sod_),sod_); c=poolSun(c,day_);

  #ifdef EASED
  const vec3 rootDark=vec3(.53,.65,.55);
  #else
  const vec3 rootDark=vec3(.40,.54,.46);
  #endif
  vec3 body=mix(vec3(.32,.51,.46),vec3(1.22,1.34,.88),mass)*mix(vec3(.70,.80,.82),vec3(1.),smoothstep(3.,13.,d));
  c*=body*mix(vec3(1.),mix(mix(rootDark,vec3(.56,.66,.56),smoothstep(3.,9.,d)),mix(vec3(1.26,1.30,1.12),mix(vec3(1.50,1.46,1.08),vec3(1.74,1.64,1.06),1.-smoothstep(3.,9.,d)),mass),mix(smoothstep(0.,.95,t),.50+.50*smoothstep(0.,.95,t),.55*MASS_CALM*byDay()))*(1.+(.20*h.z-.10)*(1.-.65*MASS_CALM*byDay()))*mix(mix(1.,.80,t),1.,byDay()),seen); c=mix(c,vec3(.36,.285,.125),.55*bare);
  c*=mix(vec3(1.),vec3(1.42,1.22,.86),verge_*(1.-.85*byDay()))*mix(vec3(1.),vec3(1.27,1.18,.79),lay_*(.35+.65*t)*(1.-.85*byDay()));
 c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(2.3,2.08,1.48),atDusk(uHourAt)*.26*smoothstep(-.36,-.04,in_)*t);
  c*=turfSecond(stand,mass)*turfAir(stand,mass);
  c*=1.-(1.-smoothstep(.04,.34,soil.g))*(.30-.20*t)*mix(.6,1.,mass);


  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.22,.26,.12)*(1.+.55*day_)*through*through*through*t;
  c+=vec3(.052,.074,.004)*mass*seen*smoothstep(.30,.95,t)*(1.-smoothstep(2.5,7.,d))*.6;
  c*=1.+gust*vec3(.34,.30,.18)*(.2+.8*t);
  #ifdef EASED


  vec4 s=uShMatrix*vec4(at+normalize(cross(sun,vec3(0.,1.,0.)))*.60*(g.y-.5),1.); float lit=pointShade(s.xyz/s.w);
  #else
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);
  #endif


  { vec3 u_=normalize(cross(sun,vec3(0.,1.,0.))), w_=normalize(cross(sun,u_)); float r_=0.; vec4 q_;
  #ifndef EASED


    vec3 b_=vec3(root.x,soil.r+.05,root.y)+.14*(g.y-.5)*u_; float z_=step(lit,.2), a_;
    for(int k_=0;k_<4;k_++){ vec3 o_=k_==0?u_:k_==1?-u_:k_==2?w_:-w_; q_=uShMatrix*vec4(b_+.22*o_,1.); a_=pointShade(q_.xyz/q_.w); r_+=a_; z_+=step(a_,.2); q_=uShMatrix*vec4(b_+.35*(o_+(k_<2?w_:u_)),1.); a_=pointShade(q_.xyz/q_.w); r_+=a_; z_+=step(a_,.2); }
    float soft_=.20*lit+.10*r_; lit=mix(soft_,step(.12+.76*fract(g.y*7.31+h.z*3.17),soft_),smoothstep(2.5,4.5,z_));
  #endif
  }

  { float vk_=TURF_VIBE*byDay(), l_=dot(c,vec3(.2126,.7152,.0722)); c*=mix(vec3(1.),vec3(1.24,1.14,.62),vk_*.70*lit*mass*smoothstep(.55,1.,t));
    c=mix(c,l_*mix(vec3(.46,.96,.92),vec3(.80,.98,1.10),1.-lit),vk_*(.10*(1.-smoothstep(.0,.35,t))+.36*(1.-lit))*mix(.40,1.,smoothstep(.45,1.35,d)));
    vec2 s_=normalize(uTurfSun.xz+vec2(1e-4))*.30, q_=stand*.85+vec2(13.,7.); float k_=gpNoise(q_), face_=clamp(3.*(gpNoise(q_-s_*.85)-gpNoise(q_+s_*.85)),-1.,1.)*MASS_CALM*byDay();
    c*=mix(1.,mix(.88,1.10,smoothstep(.30,.70,k_)),MASS_CALM*byDay()); c*=mix(vec3(1.),vec3(1.16,1.14,.86),max(face_,0.)*lit); c*=mix(vec3(1.),vec3(.66,.84,.90),.60*max(-face_,0.)); }
  { float l_=dot(c,vec3(.2126,.7152,.0722)); c*=mix(vec3(1.),vec3(1.08,1.06,1.02),.55*wk_*byDay()); c=mix(c,l_*vec3(1.42,1.30,.86),.42*wr_*byDay()); }
  { float o_=lawnSit(root); if(o_>.002) c*=mix(vec3(1.),vec3(.50,.56,.68),o_*(1.-.40*t)); }
  c=campDusk(root,c);

  c*=mix(vec3(1.),vec3(1.10,.89,1.16),.55*(1.-min(lit,mass))*byDay()*smoothstep(.2,.9,t));

  { float n_=fullNight(uHourAt), l_=dot(c,vec3(.2126,.7152,.0722)); c*=mix(1.,mix(.70,1.30,smoothstep(.15,1.,t)),n_); c=mix(c,l_*vec3(.70,1.00,1.30)*1.25,n_*.40*smoothstep(.55,1.,t)*(1.-.75*smoothstep(-.36,-.04,in_))); }

  { float ls_=(1.-byDay())*(1.-fullNight(uHourAt))*max(1.-min(lit,mass),atDusk(uHourAt)), l_=dot(c,vec3(.2126,.7152,.0722)); c*=mix(1.,mix(.70,1.42,smoothstep(.10,1.,t)),ls_); c*=mix(vec3(1.),vec3(1.05,.92,1.14),.55*ls_); c=mix(c,l_*vec3(.92,.94,1.22)*1.40,.38*ls_*smoothstep(.55,1.,t)*(1.-.75*smoothstep(-.36,-.04,in_))); }
  vC=sceneTurfSoft(c*sceneTurfLight(lit)*sceneTurfTint(lit));


  #ifdef EASED
  const float calm_=1.;
  #else
  vC*=mix(1.,mix(.70,.90,t),day_);
  float calm_=mix(.62,.70,smoothstep(8.,17.,d)*byDay());
  #endif

  vC*=mix(1.,mix(.86,1.20,t)*(1.+(.20*h.x-.10)*(1.-.65*MASS_CALM*byDay())),smoothstep(1.5,15.,d)*smoothstep(0.,.30,grow)*calm_);

  float dusk_=atDusk(uHourAt);
  #ifdef EASED
  const float up_=.55;
  #else
  const float up_=.45;
  #endif
  dusk_*=1.-.85*lay_;
  if(dusk_>.003){ float loose=clamp(duskLoose(root)+.5*(tuft.y-.5),0.,1.);
    float deep_=1.-smoothstep(.05,.24,dot(vC,vec3(.2126,.7152,.0722))); vC*=1.+up_*dusk_*seen*(.25+.65*loose+deep_*(1.5+.7*loose))*smoothstep(.10,.55,t); vC=mix(vC,vec3(.235,.285,.375)*(.60+.55*h.y),dusk_*(1.-.75*smoothstep(.10,.24,dot(vC,vec3(.2126,.7152,.0722))))*seen*max(loose,.62*deep_)*smoothstep(.30,.76,t)*step(.36,fract(h.z*9.7+g.x))*(low?0.:.84)); }

  float gone_=sunGone(uHourAt); if(gone_>.003) vC*=1.-.36*gone_*seen*smoothstep(.12,.30,dot(vC,vec3(.2126,.7152,.0722)));


  { float ev_=atDusk(uHourAt)*(1.-fullNight(uHourAt))*seen*(1.-.85*lay_); if(ev_>.003){
    float v_=clamp(gpNoise(root*1.15+vec2(7.,3.))+.45*(tuft.y-.5)+.25*(h.y-.5),0.,1.);
    vC*=mix(1.,mix(.60,1.40,v_)*mix(.44,1.28,smoothstep(0.,.80,t)),ev_);

    vC+=ev_*smoothstep(.35,.95,t)*(.35+.65*h.x)*(.55+.45*v_)*vec3(.0120,.0200,.0300);
    vC+=ev_*smoothstep(.50,1.,t)*(.30+.70*smoothstep(.35,.85,v_))*step(.32,h.z)*vec3(.062,.052,.028);
    vec2 to_=at.xz-cameraPosition.xz; float west_=max(0.,dot(to_/max(length(to_),.05),normalize(uTurfSun.xz)));
    vGlow+=ev_*smoothstep(.35,.95,west_)*smoothstep(.45,1.,t)*(.30+.9*h.z*h.z)*vec3(.085,.072,.060); vC+=.30*vGlow; } }


  { float nn_=fullNight(uHourAt)*seen*(1.-.85*lay_); if(nn_>.003){
    float v_=clamp(gpNoise(root*1.15+vec2(7.,3.))+.45*(tuft.y-.5)+.25*(h.y-.5),0.,1.), sw_=gpNoise(root*.32+vec2(19.,5.));
    vC*=mix(1.,mix(.40,mix(1.38,1.15,smoothstep(5.,14.,d)),smoothstep(.15,.85,v_))*mix(.62,1.38,sw_)*mix(.22,1.30,smoothstep(0.,.80,t)),nn_);
    vC+=nn_*smoothstep(.40,.95,t)*(.30+.70*h.x)*(.45+.55*v_)*(1.-.75*smoothstep(-.36,-.04,in_))*vec3(.0062,.0108,.0074);
    vC+=nn_*smoothstep(.58,.98,t)*step(.55,h.z)*(.30+.70*v_)*(.5+.5*h.x)*(1.-.75*smoothstep(-.36,-.04,in_))*(1.-smoothstep(4.,12.,d))*vec3(.058,.112,.068); } }


  { float low_=(1.-byDay())*(1.-sunGone(uHourAt))*(1.-fullNight(uHourAt)); if(low_>.003){ vGlow=smoothstep(.60,.97,through)*low_*lit*lit*seen*smoothstep(.35,1.,t)*(.65+1.4*gust)*(.25+1.1*h.z*h.z)*vec3(.20,.19,.075); vC+=.40*vGlow; } }
}
`,qn=`
varying vec3 vC, vGlow; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.-.10*smoothstep(-.35,.35,-vAcross))+vGlow*smoothstep(.40,1.,abs(vAcross)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Fn=[],Vt=[],Gn=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function In(e,t,o,r,s){for(let l=0;l<e.length;l++){let{normal:f,constant:u}=e[l];if(!(f.x*(t+(f.x>0?le+.35:-.35))+f.y*(f.y>0?s+.35:r)+f.z*(o+(f.z>0?le+.35:-.35))+u>0))return!1}return!0}function Un(e,t){let o=e.image.width,r=e.image.data,s=Pt.fromHalfFloat,l=a=>Math.floor((t.x+(a+.5)/o*t.z)/le),f=a=>Math.floor((t.y+(a+.5)/o*t.w)/le),u=l(0),p=f(0),y=l(o-1)-u+1,h=f(o-1)-p+1,c=new Float64Array(y*h).fill(1/0),x=new Float64Array(y*h).fill(-1/0);for(let a=0;a<o;a++)for(let i=0;i<o;i++){let L=(a*o+i)*4,z=s(r[L]);if(s(r[L+1])<=0||z<.05)continue;let b=(l(i)-u)*h+f(a)-p;c[b]=Math.min(c[b],z),x[b]=Math.max(x[b],z)}return{a:u,c:p,w:y,h,low:c,high:x}}function Vn(e,t,o,r,s){let{a:l,c:f,w:u,h:p,low:y,high:h}=r,c=o.at(-1).to,x=0,a=Math.max(l,Math.floor((e.x-c)/le)),i=Math.min(l+u-1,Math.floor((e.x+c)/le)),L=Math.max(f,Math.floor((e.z-c)/le)),z=Math.min(f+p-1,Math.floor((e.z+c)/le));for(let b=a;b<=i;b++)for(let v=L;v<=z;v++){let g=b*le,n=v*le,m=Math.max(g-e.x,0,e.x-g-le),d=Math.max(n-e.z,0,e.z-n-le);if(m*m+d*d>c*c*1.0001)continue;let w=(b-l)*p+v-f,_=y[w],S=h[w];if(S<_)continue;let M=Math.max(_-e.y,0,e.y-S),P=Math.sqrt(m*m+M*M+d*d);if(P>=c||t&&!In(t,g,n,_,S))continue;let k=Fn[x]||={x:.5,z:.5,d:.5,level:0},E=0;for(;E<o.length&&!(P<o[E].to);)E++;k.x=g,k.z=n,k.d=P,k.level=E,Vt[x++]=k}Vt.length=x,Vt.sort(Gn);for(let b=0;b<x;b++)s(Vt[b]);return x}var jn=(e,{from:t,to:o})=>{let r=Math.max(t,.4*o),s=Math.min(1,Math.max(0,(e-r)/(.99*o-r)));return s*s*(3-2*s)};function $n(e,t,o){let r=new Uint8Array(e.w*e.h),{width:s,height:l,data:f}=t?.image||{};if(!f||!o)return r;for(let u=0,p=2;u<l;u++)for(let y=0;y<s;y++,p+=4){let h=(f[p]/255-.5)*2*Fr;if(h<-Ra||h>.06)continue;let c=Math.floor((o.x+(y+.5)/s*o.z)/le)-e.a,x=Math.floor((o.y+(u+.5)/l*o.w)/le)-e.c;c>=0&&x>=0&&c<e.w&&x<e.h&&(r[c*e.h+x]=1)}return r}function Kn(e,t,o,r){t.uTurf.value=o,t.uBladeUp&&(t.uBladeUp.value=Da[e]);let s=Bn(e),l=new ar,f=new ue,u=new ot,p=new Me;l.name="fine_turf";let y=new Lt({side:Oe,defines:{SHADE_AT_POINTS:1,THIN_FROM:Be.from.toFixed(2),THIN_TO:Be.to.toFixed(2),LOW_FROM:Ea,LOW_MOST:Se[e].toFixed(1),LOW_NEAR:Se.near.toFixed(1),LOW_FAR:Se.far.toFixed(1),EDGE_IN:Ra.toFixed(2),TURF_FALL:Ta[e].toFixed(3),DAY_REACH:e==="phone"?".55":".68",...e==="phone"?{EASED:1}:{}},vertexShader:Vr+Ot+Rr+xa()+Ft+ea+Jr+On,fragmentShader:qn,uniforms:{...t,uMost:{value:fo[e]},uReach:{value:s.at(-1).to},uFull:{value:co[e]},uPx:{value:.001},uThin:{value:0}}});y.name="fine turf";let h=Un(o,r),c=(n,m)=>(Math.round(n/le)-h.a)*h.h+Math.round(m/le)-h.c,x=$n(h,t.uTread?.value,t.uTreadFrame?.value),a=x.reduce((n,m)=>n+m,0),i=[...s,{from:0,to:Se.far,pairs:e==="phone"?2:3,blades:Se[e]}].map((n,m)=>{let d=new lr,w=m<s.length?s[m+1]:null,_=n.pairs+(w&&w.pairs<n.pairs?10*w.pairs:0),S=[],M=[],P=Math.ceil(n.blades/Je)*Math.ceil(Math.PI*((n.to/le+1.5)**2-Math.max(0,n.from/le-1)**2))+(m<s.length?0:a*Aa(Se.far,e));for(let W=0,T=0;W<Je;W++,T+=n.pairs*2)for(let A=0;A<n.pairs;A++)S.push(A,-1,_,A,1,_),A&&(M.push(T+A*2-2,T+A*2-1,T+A*2),A<n.pairs-1&&M.push(T+A*2-1,T+A*2+1,T+A*2));d.setAttribute("position",new Ee(S,3)),d.setIndex(M);let k=new ir(new Float32Array(P*4),4);k.setUsage(Ko),d.setAttribute("aSquare",k),d.instanceCount=0;let E=new he(d,y);return E.name="fine_turf",E.frustumCulled=E.castShadow=E.matrixAutoUpdate=!1,E.raycast=()=>{},E.renderOrder=-1,E.layers.set(La),l.add(E),{m:E,g:d,squares:k,most:P,count:0}}),L=()=>{for(let n of i)n.m.visible=n.count>0,n.g.instanceCount=n.count,n.count&&(n.squares.clearUpdateRanges(),n.squares.addUpdateRange(0,n.count*4),n.squares.needsUpdate=!0)},z=({x:n,z:m,d,level:w})=>{let _=i[w],S=Math.sin(n*12.9898+m*78.233)*43758.5453,M=_.squares.array,P=.99*jn(d,s[w]);for(let E=0,W=Math.min(Wn(d,s[w],e),_.most-_.count);E<W;E++){let T=_.count++*4;M[T]=n,M[T+1]=m,M[T+2]=S-Math.floor(S),M[T+3]=E*Je+P}let k=x[c(n,m)];if(k||d<Se.far){let E=i.at(-1),W=E.squares.array,T=Math.max(d<Se.far?Rn(d,e):0,k?Aa(d,e):0);for(let A=0,D=Math.min(T,E.most-E.count);A<D;A++){let N=E.count++*4;W[N]=n,W[N+1]=m,W[N+2]=S-Math.floor(S),W[N+3]=Ea+A*Je}}},b=new Map,v=(n,m)=>{let d=c(n,m),w=b.get(d);return w||b.set(d,w=new Xe(new j(n-.35,h.low[d]-.05,m-.35),new j(n+le+.35,h.high[d]+.5,m+le+.35))),w},g={group:l,levels:s,material:y,on:!0,squares:0,update(n,m){y.uniforms.uThin.value=e==="phone"?Be.by:0;let d=Math.round(n.position.x/le)-h.a,w=Math.round(n.position.z/le)-h.c,_=d>=0&&d<h.w&&w>=0&&w<h.h?h.low[d*h.h+w]:0;if(l.visible=g.on&&n.position.y-Math.max(0,Number.isFinite(_)?_:0)<10*Da[e],!!l.visible){n.layers.enable(La),n.updateMatrixWorld(),u.setFromProjectionMatrix(f.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),m.getDrawingBufferSize(p),y.uniforms.uPx.value=2/(n.projectionMatrix.elements[5]*p.y);for(let S of i)S.count=0;g.squares=Vn(n.position,u.planes,s,h,z),L()}},cut(n){if(!n||!l.visible)return;let m=NaN,d=NaN,w=!1;g.squares=0;for(let _ of i){let S=_.squares.array,M=0;m=NaN;for(let P=0;P<_.count;P++){let k=P*4;(S[k]!==m||S[k+1]!==d)&&(m=S[k],d=S[k+1],w=n.hides(v(m,d)),!w&&_!==i.at(-1)&&g.squares++),!w&&(M!==P&&S.copyWithin(M*4,k,k+4),M++)}_.count=M}L()}};return g}var Ca=`
      if(vPlasterLocal.z<.78){
        float h_=vPlasterLocal.z, a_=vPlasterLocal.x+vPlasterLocal.y+3.1*wall, sun_=smoothstep(.15,.6,light); vec3 pl_=vec3(1.);
        float top_=.27+.10*hwNoise(vec2(a_*1.7,2.))+.07*hwNoise(vec2(a_*6.3,5.));
        float sb_=(1.-smoothstep(top_-.22,top_,h_))*(.50+.50*hwNoise(vec2(a_*4.1,h_*7.)))*mix(1.,.62,wall);
        pl_*=mix(vec3(1.),mix(vec3(.62,.64,.76),vec3(.70,.62,.50),sun_),sb_*.80);
        float clump_=.6*hwNoise(vec2(a_*3.3,h_*3.))+.4*hwNoise(vec2(a_*11.,h_*9.));
        float moss_=smoothstep(.56,.74,clump_+.18*behind)*(1.-smoothstep(.06,.22,h_+.08*hwNoise(vec2(a_*7.,1.))));
        pl_*=mix(vec3(1.),mix(vec3(.42,.56,.46),vec3(.46,.56,.26),sun_),moss_*.90);
        float cell_=floor(a_/2.3), has_=step(.52,fract(sin(cell_*91.7)*437.3))*mix(.45,1.,sun_)*max(wall,behind);
        vec2 at_=vec2((cell_+.2+.6*fract(sin(cell_*17.1)*91.3))*2.3,.10+.32*fract(sin(cell_*33.7)*53.1));
        vec2 d_=vec2(a_-at_.x,h_-at_.y)/vec2(.10+.07*fract(sin(cell_*7.3)*21.7),.050+.030*fract(sin(cell_*3.9)*11.3));
        float r_=length(d_)+.34*(hwNoise(vec2(a_*13.,h_*13.))-.5)+.22*(hwNoise(vec2(a_*37.,h_*37.))-.5)+.10*(hwNoise(vec2(a_*90.,h_*90.))-.5);
        float lost_=has_*(1.-smoothstep(.97,.99,r_)), up_=smoothstep(-.2,.5,d_.y), in_=has_*smoothstep(.74,.97,r_)*(1.-smoothstep(.97,.99,r_)), out_=has_*smoothstep(.99,1.0,r_)*(1.-smoothstep(1.0,1.08,r_));

        float stone_=smoothstep(.40,.60,hwNoise(vec2(a_*16.,h_*21.))+.25*(hwNoise(vec2(a_*41.,h_*37.))-.5));
        pl_*=mix(vec3(1.),mix(vec3(.58,.54,.50),mix(vec3(.82,.79,.74),vec3(.86,.78,.66),hwNoise(vec2(a_*9.,h_*9.))),stone_),lost_);
        pl_*=mix(vec3(1.),mix(vec3(1.14,1.12,1.07),vec3(.66,.66,.73),up_),in_*.85);
        pl_*=mix(vec3(1.),mix(vec3(1.10,1.09,1.05),vec3(.86,.86,.90),up_),out_*.7);
        outgoingLight*=pl_;
      }
`,Ha=`
      {
        float a_=wall>.5?vPlasterLocal.y:vPlasterLocal.x, h_=vPlasterLocal.z, front_=(1.-wall)*(1.-behind), fine_=1.-smoothstep(mix(.010,.003,front_),mix(.034,.010,front_),length(fwidth(vec2(a_,h_))));
        if(fine_>0.){
          vec2 s_=vec2(a_*2.2+.45*sin(h_*2.7+a_*.6),h_*3.1+.35*sin(a_*3.3));
          float fan_=abs(fract(length(fract(s_)-vec2(.5,.0))*2.4+.37*hwNoise(floor(s_)))-.5);
          float und_=(.55*smoothstep(.0,.5,fan_)*(1.-.8*front_)+.45*hwNoise(vec2(a_*5.3,h_*7.1))-.5+.22*front_)*mix(.06,.14,front_);
          float wash_=smoothstep(.60,.70,hwNoise(vec2(a_*.42,h_*.65)+7.)+.12*(hwNoise(vec2(a_*7.,h_*2.2))-.5));
          float hx_=(wall>.5||behind<.5)?9.:min(abs(a_-${(.916-.07).toFixed(3)}),abs(a_-${(2.016+.07).toFixed(3)})), hand_=exp(-pow(hx_/.22,2.))*exp(-pow((h_-1.05)/.32,2.))+.6*exp(-pow((a_-1.84)/.12,2.))*exp(-pow((h_-1.02)/.10,2.));
          hand_*=.55+.45*hwNoise(vec2(a_*23.,h_*23.));
          vec3 lf_=vec3(1.+und_)*mix(vec3(1.),vec3(1.10,1.10,1.12),wash_*mix(.30,.85,front_))*mix(vec3(1.),vec3(.78,.76,.73),min(1.,hand_)*.75);

          float px_=length(fwidth(vec2(a_,h_))), craze_=smoothstep(.64,.74,hwNoise(vec2(a_*.45,h_*.55)+11.+3.*wall))*(1.-smoothstep(.20,.45,h_));
          craze_=max(craze_,smoothstep(.70,.78,hwNoise(vec2(a_*.38,h_*.42)+29.))*.8);
          float cl_=hwNoise(vec2(a_*2.6,h_*1.9)+.35*vec2(hwNoise(vec2(a_*9.,h_*7.)),hwNoise(vec2(a_*7.,h_*9.)+5.))+.038*vec2(hwNoise(vec2(a_*61.,h_*57.)),hwNoise(vec2(a_*57.,h_*61.)+3.))), w_=.0016+.0010*hwNoise(vec2(a_*31.,h_*29.));
          float g_=max(length(vec2(dFdx(cl_),dFdy(cl_)))/max(px_,1e-5),.05), dm_=abs(cl_-.5)/g_;
          float hair_=craze_*(1.-smoothstep(.5*w_,.5*w_+px_,dm_))*min(1.,.0035/max(px_,.0015))*smoothstep(.48,.56,hwNoise(vec2(a_*7.,h_*7.)+17.));
          float sp_=(1.-smoothstep(.04,.34,h_+.06*hwNoise(vec2(a_*5.,3.))))*smoothstep(.70,.80,hwNoise(vec2(a_*70.,h_*85.))+.20*hwNoise(vec2(a_*9.,h_*6.)));
          lf_*=1.-.26*hair_; lf_*=mix(vec3(1.),vec3(.70,.64,.58),sp_*.55);
          outgoingLight*=mix(vec3(1.),lf_,fine_);
        }
      }
`,Oa=`
      { float lo_=dot(square,key), a_=wall>.5?vPlasterLocal.y:vPlasterLocal.x, h_=vPlasterLocal.z, near_=1.-smoothstep(.012,.032,length(fwidth(vec2(a_,h_))));
        float rake_=(1.-smoothstep(.12,.60,lo_))*smoothstep(.0,.06,lo_)*smoothstep(.02,.30,light)*near_*(1.-uNoSun);
        if(rake_>.004){
          vec2 s_=vec2(a_*1.7+.30*sin(h_*2.3),h_*4.6+.40*sin(a_*1.9));
          float H_=.0065*hwNoise(s_)+.0030*hwNoise(s_*2.3+3.1)+.0010*hwNoise(vec2(a_*13.,h_*17.));
          vec3 dx_=dFdx(vPlasterWorld), dy_=dFdy(vPlasterWorld), r1_=cross(dy_,square), r2_=cross(square,dx_); float det_=dot(dx_,r1_);
          vec3 gr_=(dFdx(H_)*r1_+dFdy(H_)*r2_)/(abs(det_)>1e-9?det_:1e-9);
          float ratio_=clamp(dot(normalize(square-gr_),key)/max(lo_,.06),.55,1.45);
          outgoingLight*=mix(1.,ratio_,rake_); } }
`,jt=e=>e<0?`(${e.toFixed(3)})`:e.toFixed(3),Ba=[...Et.filter(e=>e[0]==="back").map(e=>[e[1],e[2],e[3],e[4]]),[.916,2.016,.25,2.7]],qa=`
      if(uNoSun>0.&&behind>.5){
        float a_=vPlasterLocal.x, h_=vPlasterLocal.z, keep_=0.;
        ${Ba.map(([e,t,o,r],s)=>`{ vec2 d_=vec2(max(max(${jt(e)}-a_,a_-${jt(t)}),0.),.62*max(${jt(o)}-h_,0.)+1.6*max(h_-${jt(r)},0.)); keep_=max(keep_,exp(-dot(d_,d_)/${(s===Ba.length-1?.5:.22).toFixed(2)})); }`).join(`
        `)}
        keep_=max(keep_,smoothstep(.0,.05,dot(lamp_,eye_)));
        outgoingLight*=mix(vec3(1.),vec3(.27,.33,.50),uNoSun*smoothstep(.0,.5,long_)*(1.-light)*(1.-keep_));
      }
`,Fa=`
      { float east_=wall*step(.5*(uWearBounds.x+uWearBounds.z),q.x), m_=(1.-smoothstep(.10,.55,light))*max(east_*(1.-long_),behind*(1.-wall)*long_*smoothstep(uWearBounds.x+.55,uWearBounds.x+.95,q.x))*2.*(1.-smoothstep(.0,.03,wall*(1.-east_))), k_=uCleanDay*m_;


        float l_=dot(outgoingLight,vec3(.30,.55,.15)), up_=1.-smoothstep(.0,1.8,vPlasterLocal.z);
        float lc_=.15*pow(max(l_,1e-4)/.15,mix(.55,.28,max(behind*(1.-wall)*long_,east_)));
        vec3 cream_=lc_*(mix(vec3(2.52,2.06,1.52),vec3(1.36,1.20,1.02),smoothstep(.14,.40,lc_))+up_*vec3(.08,.16,-.03))+.10*(outgoingLight-l_);
        outgoingLight=mix(outgoingLight,cream_,min(k_,1.));
        { float g_=min(m_,1.)*(1.-uCleanDay)*(1.-uNoSun); outgoingLight=mix(outgoingLight,lc_*mix(outgoingLight/max(l_,1e-4),vec3(1.22,.88,.96),.55),g_); }
      }
`;var Ga=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var $t=mr?"*(1.-dmMask(vPlasterLocal.xy))":"",Xn=qr.has("house"),Ia={front:4.24,rear:4.28};function Yn(e,t,o,r,s,l,f){let u=y=>new t.Color(...y.map(h=>h/255)).convertSRGBToLinear(),p={uPlasterCenter:{value:new t.Vector3(...o.center)},uPlasterLit:{value:u(o.lit_srgb)},uFrontLit:{value:u(o.front_lit_srgb||o.lit_srgb)},uPlasterShade:{value:u(o.shade_srgb)},uRearShade:{value:u(o.rear_shade_srgb)},uPlasterMedian:{value:u(o.source_median_srgb)},uWearBounds:{value:new t.Vector4(...o.weathered_corners)},uSideTextureStrength:{value:o.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:u([127,128,110])},uPlasterSun:r,uPlasterLive:f,uWallSun:At,uNoSun:Tt,uLanternOn:it,uCleanDay:hr,uLimeTile:Rt.lime,uWallTile:ke,uShMatrix:s.matrix,uShMap:s.map,uShNear:s.near,uShSize:s.size,uShOn:s.on,uShLite:s.lite,uHwOpen:ht.rect,uHwOpenSpan:ht.span,uHwOpenNo:ht.no,uHwOpenKind:ht.kind};no.sun=r,no.live=f,e.onBeforeCompile=y=>{Object.assign(y.uniforms,p),y.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),y.fragmentShader=y.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),y.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint,uWallSun; uniform vec3 uGableMedian; uniform float uNoSun,uCleanDay; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+Yr+_r+zr+Mr+st+Ga+wr+Dr+l.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+y.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 n=normalize(vPlasterNormal);


      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(n,radial)<0.) n=-n;





      float meld=0.;



      float wall=step(.5,vWallAxis);
      float edge_;
      vec3 square, corner45;
      {
        vec2 q=vPlasterLocal.xy;
        float dxE=min(abs(q.x-uWearBounds.x),abs(q.x-uWearBounds.z));
        float dyE=min(abs(q.y-uWearBounds.y),abs(q.y-uWearBounds.w));
        vec3 other=vec3(n.z,0.,-n.x);
        if(dot(other,radial)<0.) other=-other;
        float was=wall;
        if(max(dxE,dyE)<.56) wall=step(dxE,dyE);
        if(was!=wall){ vec3 t=n; n=other; other=t; }
        float dCorner=wall>.5 ? dyE : dxE;



        meld=1.-smoothstep(.088,.50,dCorner); edge_=dCorner;
        square=n; corner45=normalize(n+other);
        n=normalize(mix(n,other,.5*meld));
      }


      float long_=wall>.5?.5*meld:1.-.5*meld;
      vec3 key=normalize(mix(vec3(.840,.242,.485),uPlasterSun,uPlasterLive));
      float facing=smoothstep(-.04,.72,dot(n,key));


      float behind=step(.5*(uWearBounds.y+uWearBounds.w),vPlasterLocal.y);
      facing=mix(facing,mix(smoothstep(-.04,.72,dot(square,key)),smoothstep(-.04,.72,dot(corner45,key)),meld),behind);


      float dim_=uNoSun, back_=0., glance_=0., ebb_;
      { float mine_=smoothstep(-.04,.72,dot(square,key)), next_=smoothstep(-.04,.72,dot(corner45*1.41421-square,key)); back_=behind*(1.-smoothstep(.02,.22,max(mine_,next_))); dim_=max(uNoSun,back_); ebb_=(1.-behind)*(1.-uNoSun)*(1.-smoothstep(.40,.75,wall>.5?mine_:next_))*smoothstep(.15,.55,wall>.5?next_:mine_); facing=mix(facing,mix(mine_,next_,.5*meld),dim_);

        glance_=(1.-behind)*(1.-uNoSun)*(1.-smoothstep(.30,.55,max(mine_,next_)))*smoothstep(.0,.06,max(mine_,next_)); facing=mix(facing,mix(mine_,next_,.5-.5*smoothstep(.05,.20,edge_)),glance_);
        meld=mix(meld,1.-smoothstep(.088,.30,edge_),back_); meld=mix(meld,1.-smoothstep(.05,.20,edge_),glance_); long_=mix(long_,wall>.5?.5*meld:1.-.5*meld,glance_); }





      vec2 toEdge=.5*(uWearBounds.zw-uWearBounds.xy)-abs(vPlasterLocal.xy-.5*(uWearBounds.xy+uWearBounds.zw));
      float turn=(1.-smoothstep(.10,.50,toEdge.x))*(1.-smoothstep(.10,.50,toEdge.y))*(1.-glance_);


      float skim=1.-smoothstep(.20,.45,abs(dot(square,key))), texel=1./(length(vec3(uShMatrix[0].x,uShMatrix[1].x,uShMatrix[2].x))*float(textureSize(uShMap,0).x));
      plasterSh=vShCoord+uShMatrix*vec4(mix(n,square,glance_)*max(.025,4.*texel*skim)+corner45*.12*turn,0.);
      shFaces=facing; shNear=1.; float visibility=mix(1.,meadowShadow(vec3(0.,0.,min(1.,4.*turn))),uPlasterLive);

      visibility*=1.-min(1.,2.*turn)*smoothstep(4.36,4.50,vPlasterLocal.z)${$t};
      float light=facing*visibility;

      if(uShLite<1.5&&meld>0.) light=mix(light,turnedLight(light,vPlasterLocal),(1.-uNoSun)*smoothstep(.0,.15,meld)*(1.-smoothstep(.014,.030,length(fwidth(vPlasterLocal.xy)))));

      float round_soft=meld; if(uShLite<1.5&&meld>0.&&meld<1.){ meld=mix(meld,turnedLight(meld,vPlasterLocal),(1.-dim_)*(1.-.75*behind)*(1.-smoothstep(.014,.030,length(fwidth(vPlasterLocal.xy))))); long_=wall>.5?.5*meld:1.-.5*meld; }

      float cast_=0.; if(uShLite<1.5&&wall<.5&&vPlasterLocal.y<.5*(uWearBounds.y+uWearBounds.w)&&light>.02){ vec2 at_=vec2(vPlasterLocal.x,vPlasterLocal.z); float px_=max(length(dFdx(vPlasterLocal)),length(dFdy(vPlasterLocal)));
        cast_=castShade(at_,0.,px_,uWallSun)*(1.-smoothstep(.0,.8,round_soft))*smoothstep(.0,.5,light); }
      else if(uShLite<1.5&&light>.10&&uNoSun<.99){ float id_=wall>.5?(vPlasterLocal.x<.5*(uWearBounds.x+uWearBounds.z)?2.:3.):1.; vec2 al_=(id_>2.5?1.:-1.)*vec2(square.z,-square.x);
        cast_=sideShade(vec2(wall>.5?vPlasterLocal.y:vPlasterLocal.x,vPlasterLocal.z),id_,vec3(dot(key.xz,al_),key.y,dot(key,square)),max(length(dFdx(vPlasterLocal)),length(dFdy(vPlasterLocal))))*(1.-smoothstep(.0,.8,round_soft))*smoothstep(.10,.5,light)*(1.-uNoSun); }
      vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uPlasterMedian,vec3(.52),vec3(1.45)),.88);


      vec2 q=vPlasterLocal.xy;
      float edge=min(min(length(q-uWearBounds.xy),length(q-uWearBounds.zy)),
                     min(length(q-uWearBounds.zw),length(q-uWearBounds.xw)));
      float corner=1.-smoothstep(.025,.34,edge);
      float foot=1.-smoothstep(.02,.72,vPlasterLocal.z);
      float exposed=1.-smoothstep(.76,.97,dot(diffuseColor.rgb/uPlasterMedian,vec3(.3333)));
      pigment*=1.-exposed*(.18*corner+.085*foot);


      pigment=mix(pigment,mix(vec3(1.),pigment,uSideTextureStrength),vQuietSide);

      if(uGablePaint>.5){
        vec3 old=(diffuseColor.rgb/uGableMedian-vec3(1.));
        pigment=clamp(vec3(1.)+old*.55,vec3(.80),vec3(1.22));
      }




      pigment=mix(pigment,vec3(1.),.85*meld);
      pigment=max(pigment,vec3(.84));
      vec3 shade=mix(uPlasterShade,uRearShade,smoothstep(uWearBounds.w-.54,uWearBounds.w-.05,vPlasterLocal.y));
      float front=1.-smoothstep(uWearBounds.y+.05,uWearBounds.y+.20,vPlasterLocal.y);
      vec3 lit=mix(uPlasterLit,uFrontLit,front);
      pigment=mix(pigment,vec3(1.),.54*front); pigment=mix(pigment,vec3(1.),.5*uCleanDay*light);




      float around=behind*mix(mix(1.,meld,wall),mix(1.-.5*meld,.5*meld,wall),back_);
      pigment=mix(pigment,vec3(1.),.59*around);
      shade+=vec3(.128,.105,.086)*around;



      float nearEave=(1.-smoothstep(.06,.42,4.39-vPlasterLocal.z))*step(vPlasterLocal.z,4.43)${$t};
      float longWall=1.-smoothstep(.10,.24,min(abs(vPlasterLocal.y-uWearBounds.y),abs(vPlasterLocal.y-uWearBounds.w)));
      float eaveOcclusion=1.-.30*nearEave*longWall;



      float skyFill=smoothstep(.05,4.25,vPlasterLocal.z);
      vec3 bounce=mix(vec3(.204,.165,.111),vec3(.174,.17,.179),skyFill);
      float wrap=.82+.18*max(0.,dot(n,key));


      vec3 fill=mix(shade,lit,.065)+bounce*wrap;


      float meadow=exp(-max(vPlasterLocal.z,0.)*.62), above=smoothstep(.9,5.2,vPlasterLocal.z); above=mix(above,max(above,.62),uNoSun);
      vec3 seen=mix(mix(vec3(1.),vec3(1.15,1.09,.76),meadow*(1.-.5*behind*long_)*(1.-.85*uNoSun)),vec3(.84,.96,1.23),above*(1.-.35*behind*long_));
      fill*=mix(vec3(1.),seen/dot(seen,vec3(.2126,.7152,.0722))*(1.+.10*meadow),.85);


      float wash_=wall*(1.-meld), up_=clamp(vPlasterLocal.z/5.6,0.,1.);
      vec3 clear_=mix(mix(vec3(1.20,1.10,.56),vec3(1.09,.925,1.13),smoothstep(.02,.40,up_)),vec3(.82,.96,1.40),smoothstep(.42,1.,up_)), eye_=vec3(.2126,.7152,.0722);
      fill=mix(fill,dot(fill,eye_)*mix(1.62,1.12,step(.5*(uWearBounds.x+uWearBounds.z),q.x))*clear_/dot(clear_,eye_),.85*wash_);
      outgoingLight=mix(fill,lit,light)*pigment*sceneShadowContrast(light)*eaveOcclusion;

      float rain_=0., worn_=0., crack_=0., under_=9.;
      ${kr}
      vec3 lamp_=porchLight(vec3(q.x,vPlasterLocal.z,-vPlasterLocal.y),vec3(0.,0.,-1.),1./gl_FragCoord.w)*(behind*long_*(1.-.8*light))*vec3(.60,.54,.46)*mix(vec3(1.),pigment,.5); outgoingLight+=lamp_;

      vec2 coat_; { vec4 B=uWearBounds; vec2 span=B.zw-B.xy; float west=step(q.x,.5*(B.x+B.z));


        vec2 mid_=.5*(B.xy+B.zw), walk=q, in_=max(vec2(0.),vec2(.30)-(.5*span-abs(q-mid_)));
        if(min(in_.x,in_.y)>0.){ vec2 turned=.60*atan(in_,in_.yx)/1.570796; walk+=sign(q-mid_)*(wall>.5?vec2(0.,turned.y-in_.y):vec2(turned.x-in_.x,0.)); }
        float round_=wall>.5?mix(walk.y-B.y,span.y+span.x+B.w-walk.y,west):mix(walk.x-B.z,span.y+B.z-walk.x,behind);
        round_*=43.2/(2.*(span.x+span.y));
        coat_=vec2(round_,vPlasterLocal.z); }


      float shaded=1.-uWallSun*light;


      float turned_=dim_*(1.-uNoSun), end_=wall, pxl_=length(fwidth(vPlasterLocal)); if(turned_>0.&&edge_<.25) end_=smoothstep(-.11,.11,(wall>.5?1.:-1.)*max(edge_-.088,0.)+.08*(hwNoise(vec2(vPlasterLocal.z*2.4,3.))-.5));
      float slate_=mix(mix(wall*(1.-meld),wall>.5?1.-.25*meld:.75*meld,dim_),end_,turned_);
      if(slate_>0.){ float own=slate_*shaded; vec2 side_=vec2(q.y-uWearBounds.y+(q.x>.5*(uWearBounds.x+uWearBounds.z)?17.:0.),vPlasterLocal.z);
        outgoingLight*=mix(vec3(1.),vec3(.35,.393,.382)*mix(vec3(1.),vec3(1.46,1.53,1.64),mix(sideDabs(side_,max(fwidth(side_.x),fwidth(side_.y))),.4,max(meld*dim_,.80*step(.5*(uWearBounds.x+uWearBounds.z),q.x)))),own); }


      outgoingLight*=mix(vec3(1.),vec3(.775,.815,.885),behind*long_);


      float endsD_=0.; { float ends_=mix(wall*(1.-meld),min(1.,2.6*end_),turned_); endsD_=ends_;
        float near_=max(.42*around,ends_)*(1.-light)*(1.-smoothstep(.0,.05,dot(lamp_,eye_)));
        vec3 air_=mix(mix(vec3(1.20,1.10,.70),vec3(1.02,.96,1.13),smoothstep(.0,.36,up_)),vec3(.86,.97,1.34),smoothstep(.24,1.,up_));

        vec3 far_air=mix(mix(mix(vec3(1.22,1.06,.74),vec3(1.13,1.14,.63),uNoSun),vec3(1.0,.985,1.10),smoothstep(.0,mix(.27,.42,uNoSun),up_)),vec3(.80,.97,1.46),smoothstep(.20,.95,up_)); float afar_=smoothstep(.012,.042,pxl_);

        air_=mix(air_,uShLite<1.5?mix(vec3(1.03,.94,1.28),far_air,.12+.88*afar_):far_air,ends_);
        outgoingLight=mix(outgoingLight,dot(outgoingLight,eye_)*air_/dot(air_,eye_),.80*near_+(uShLite<1.5?.12*wall*(1.-meld)*near_*(1.-afar_):0.)); }


      if(uShLite<1.5) outgoingLight*=paintedWall(coat_,vec2(dot(key,vec3(n.z,0.,-n.x)),key.y),light*(1.-.7*cast_)*(1.-uNoSun),max(length(dFdx(vPlasterLocal)),length(dFdy(vPlasterLocal))),rain_*(1.-.45*uNoSun),worn_,crack_,vec4(wall*(1.-meld)*(1.-.62*uNoSun),.85*behind*long_*(1.-smoothstep(.0,.05,dot(lamp_,eye_))),under_,uNoSun*(1.-behind)*long_*(1.-smoothstep(.0,.05,dot(lamp_,eye_)))),behind*long_,max(smoothstep(.42,.10,edge_),smoothstep(.34,.04,abs(abs(q.x-1.466)-.70))*(q.x>1.466?.45:1.))-1.1*smoothstep(.13,.03,abs(q.x-2.44)));

      if(slate_>0.) outgoingLight=mix(outgoingLight,dot(outgoingLight,eye_)*vec3(1.035,.985,1.),.36*slate_*(1.-light)*(1.-uNoSun)*smoothstep(.003,.012,pxl_));

      if(slate_>0.&&q.x>.5*(uWearBounds.x+uWearBounds.z)){ float by_=slate_*(1.-light)*(1.-uNoSun), along_=q.y+17., rise_=vPlasterLocal.z+.50*(hwNoise(vec2(along_*.55,vPlasterLocal.z*.8))-.5)+.16*(hwNoise(vec2(along_*2.1,vPlasterLocal.z*3.)+7.)-.5);
        float low_=exp(-pow(max(rise_,0.)/2.15,1.5)); outgoingLight*=mix(vec3(1.),mix(vec3(.94,.96,1.02),vec3(2.30,2.06,1.34),low_),by_); }


      if(uCleanDay>0.){ float L_=dot(outgoingLight,eye_), cool_=uCleanDay*(1.-smoothstep(.10,.60,light))/(1.+pow(dot(lamp_,eye_)/.045,2.)), brown_=smoothstep(-.10,.55,(outgoingLight.r-outgoingLight.b)/max(L_,.001)), foot_=exp(-max(vPlasterLocal.z,0.)*1.6);
        outgoingLight=mix(outgoingLight,L_*mix(vec3(.88,.975,1.55),vec3(.90,.95,1.80),max(behind*long_,wall*step(.5*(uWearBounds.x+uWearBounds.z),q.x)))*mix(vec3(1.),vec3(1.06,1.02,.86),foot_),cool_*mix(.42,.70,brown_));
        outgoingLight*=mix(vec3(1.),vec3(1.,1.125,1.11),uCleanDay*smoothstep(.35,.85,light));

        float lee_=4.39-vPlasterLocal.z+.34*(hwNoise(vec2(coat_.x*.9,3.))-.5)+.12*(hwNoise(vec2(coat_.x*3.7,vPlasterLocal.z*2.))-.5);
        outgoingLight*=mix(vec3(1.),vec3(.60,.67,1.02),uCleanDay*light*longWall*(1.-behind)*(.46*smoothstep(.50,.34,lee_)+.30*smoothstep(1.05,.60,lee_))); }

      if(ebb_>0.&&edge_<.45) outgoingLight*=mix(vec3(1.),mix(vec3(.60,.47,.44),vec3(.56,.56,.80),uCleanDay),ebb_*smoothstep(.0,.35,light)*smoothstep(-.13,.15,(wall>.5?1.:-1.)*max(edge_-.088,0.)+.18*(hwNoise(vec2(vPlasterLocal.z*1.3,3.))-.5)));
      if(cast_>0.) outgoingLight*=castTone(cast_,vPlasterLocal.z);


      if(uNoSun<1.){ vec3 w_=outgoingLight*mix(vec3(1.16,1.,.72),vec3(1.06,1.,.88),smoothstep(.05,.85,up_)); outgoingLight=mix(outgoingLight,w_*dot(outgoingLight,eye_)/max(dot(w_,eye_),1e-5),(1.-uNoSun)*max((1.-.5*light)*endsD_,(1.-light)*(1.-wall)*(1.-smoothstep(.45,.80,edge_)))); }


      if(uNoSun<1.){ float wE_=endsD_*(1.-light)*(1.-uNoSun)*step(q.x,.5*(uWearBounds.x+uWearBounds.z))*smoothstep(.034,.026,pxl_);
        if(wE_>0.){ float L_=dot(outgoingLight,eye_), rise_=smoothstep(.6,6.0,vPlasterLocal.z+.75*(hwNoise(vec2(vPlasterLocal.y*.5,vPlasterLocal.z*.7))-.5));
          vec3 hue_=mix(vec3(1.42,1.,1.08),vec3(1.06,1.,1.34),rise_); outgoingLight=mix(outgoingLight,L_*mix(1.80,1.45,rise_)*hue_/dot(hue_,eye_),.72*wE_);
          float ci_=edge_+.10*(hwNoise(vec2(vPlasterLocal.z*1.1,7.))-.5); outgoingLight*=mix(vec3(1.),vec3(.80,.77,.86),wE_*smoothstep(.08,.22,ci_)*(1.-smoothstep(.40,.95,ci_))); }
        float rd_=(1.-wall)*(1.-light)*(1.-uNoSun)*step(q.x,.5*(uWearBounds.x+uWearBounds.z))*(1.-smoothstep(.30,.62,edge_))*smoothstep(.034,.026,pxl_); outgoingLight*=mix(vec3(1.),vec3(.84,.82,.88),rd_); }


${qa}
${Fa}

${Oa}
${Sr}

${Ca}

${Ha}


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z)${$t});
      ${Xn?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${Ia.rear},${Ia.front},front),4.16,smoothstep(.055,.14,fw));
        float band=smoothstep(eaveEdge-fw,eaveEdge+fw,zb)*step(zb,4.43)*longWall${$t};
        outgoingLight=mix(outgoingLight,mix(vec3(.034,.019,.011),vec3(.100,.052,.020),smoothstep(.055,.14,fw)),band*.88);
        if(uGablePaint>.5){


          float own=(1.-meld)*shaded;
          outgoingLight*=mix(vec3(1.),vec3(.86,.90,.97),own);
          float dab=smoothstep(1.06,1.38,dot(pigment,vec3(1./3.)));
          outgoingLight=mix(outgoingLight,vec3(.097,.107,.110),dab*own*.75);
        }
        float footW=1.-smoothstep(.02,.24,vPlasterLocal.z);
        outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.0,.84,.55),footW*.85);
      }`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var{sin:ve,cos:Ve,PI:Qn,abs:gt,min:Ua,max:Va}=Math,me=(e,t,o)=>new j(e,t,o),lt=Qn*2,ne={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Pe={t:.335,w:.083,y:[.118,.283]},re={t:.372,w:.078,y:[.34,.418]},Le={r:.086,top:.876,foot:-1.25},Ae={r:.097,top:.868,tie:.735},et={s:.092,t:.052,foot:-1.15},ze={s:.128,w:.04,y:[.028,.078],t:.7},ce={s:-2.894,w:.146,t:.392,board:.072,thick:.016,bear:.265,over:.022,sand:[.038,-.0099,.0484]},Zn=(e,t)=>ce.sand[0]+ce.sand[1]*(e-ce.s)+ce.sand[2]*t,$a=200,_t=150,mo=100,Jn=()=>{let e=[],[t,o]=ne.s,r=29,s=t,l=Array.from({length:r},(p,y)=>.15+.062*Ie(y+3)),f=Array.from({length:r-1},(p,y)=>.007+.01*Ie(y+71)),u=(o-t-f.reduce((p,y)=>p+y,0))/l.reduce((p,y)=>p+y,0);return l.forEach((p,y)=>{e.push({s:s+p*u/2,w:p*u/2,k:y}),s+=p*u+(f[y]||0)}),e};function ei(e=!1){let{piece:t,bolt:o,put:r,index:s,mesh:l}=Hr(me(1,1,1),e,$a),[f,u]=Z.centre,[p,y]=Z.axis,h=me(p,0,y),c=me(-y,0,p),x=me(0,1,0),a=(m,d,w)=>me(f+p*m-y*d,w,u+y*m+p*d),i=1;for(let m of[-1,1])t(i++,a(ne.s[0]+.035,m*Pe.t,(Pe.y[0]+Pe.y[1])/2),a(ne.s[1]-.04,m*Pe.t,(Pe.y[0]+Pe.y[1])/2),x,(Pe.y[1]-Pe.y[0])/2,Pe.w,{rows:14,r:.012,dark:(d,w)=>d>.02?.62:w*m>0?.8:.92});i=10;for(let{s:m,w:d,k:w}of Jn()){let _=P=>Ie(w*7+P)-.5,S=ne.top-ne.thick/2+.004*_(1),M=ne.t;t(i++,a(m+.006*_(2),-M+.02*_(3),S+.003*_(4)),a(m-.006*_(2),M+.02*_(5),S-.003*_(4)),h,d,ne.thick/2,{rows:6,r:.009,dark:(P,k,E,W)=>gt(E)>M-.014?.5:(gt(W)>.5?.5:1)*(k>0?.55:1)})}i=50;for(let m of[-1,1]){let d=m<0?.42:-.36,w=(re.y[0]+re.y[1])/2;for(let[_,S]of[[ne.s[0]-.012,d-.004],[d+.004,ne.s[1]+.012]]){let M=Ie(i*3)-.5;t(i++,a(_,m*re.t+.006*M,w),a(S,m*re.t-.006*M,w+.003*M),c,re.w,(re.y[1]-re.y[0])/2,{rows:16,r:.013,dark:(k,E)=>E>.01?.66:1});let P=Math.round((S-_)/.85);for(let k=0;k<P;k++)o(a(_+(S-_)*(k+.5)/P+.05*(Ie(i*5+k)-.5),m*re.t,re.y[1]-6e-4),x,i*9+k-450)}}i=60;for(let m of[-1,1])for(let d of[-1,1])t(i++,a(m*Z.end[0],d*Z.end[1],et.foot),a(m*Z.end[0],d*Z.end[1],Pe.y[0]+.004),h,et.s,et.t,{rows:6,r:.012,dark:(w,_,S)=>S>.52?.62:1});for(let m of[-1,1])t(i++,a(m*ze.s,-ze.t-.012*m,(ze.y[0]+ze.y[1])/2),a(m*ze.s,ze.t-.01*m,(ze.y[0]+ze.y[1])/2),h,ze.w,(ze.y[1]-ze.y[0])/2,{rows:9,r:.013,rake:.55,dark:(d,w,_)=>gt(_)<.44?.52:1});let L=60;for(let m of[-1,1])for(let d of[-1,1])o(a(m*(ze.s+ze.w-4e-4),d*Z.middle,.053),h.clone().multiplyScalar(m),L++);i=66,t(i++,a(ne.s[0]+.023,-.417,.112),a(ne.s[0]+.023,.417,.112),x,.171,.02,{rows:4,r:.006,dark:m=>m>.15?.5:m<-.02?.7:.88});let z=(m,d)=>Zn(m,d)+ce.over;for(let m of[-1,1]){let d=ce.s+m*(ce.w-ce.board)-.002*m,w=Ie(m+41)-.5,_=S=>z(d,S)+ce.thick;t(i++,a(d,-ce.t+.006*w,_(-ce.t)+.002*w),a(d-.004*m,ce.t-.01*w,_(ce.t)-.002*w),h,ce.board-.006,ce.thick,{rows:4,r:.007,wear:1.1,dark:(S,M,P)=>gt(P)>ce.t-.012?.62:M<-.006?.58:1})}for(let m of[-1,1]){let d=m*ce.bear,w=-.07,_=z(ce.s,d),S=(_-w)/2;t(i++,a(ce.s-ce.w+.02,d,(w+_)/2),a(ce.s+ce.w-.02,d+.004*m,(w+_)/2),c,.052,S,{rows:4,r:.008,dark:(M,P)=>P>S-.006?.5:.42+.18*(P+S)/(2*S)})}i=mo;let b=[[.01,-.006],[-.008,.01]];[-1,1].forEach((m,d)=>t(i++,a(0,m*Z.middle,Le.foot),a(b[d][0],m*Z.middle+b[d][1],Le.top-.02*d),h,Le.r,Le.r,{round:!0,taper:.045,rows:14,r:.014,dark:(w,_,S)=>{let M=(Le.foot+Le.top)/2+S;return M<.42&&M>.1&&_*m<0?.74:1}}));let[v,g]=Z.mooring;t(i++,a(v,g,Le.foot),a(v-.004,g+.006,Ae.top),h,Ae.r,Ae.r,{round:!0,taper:.03,rows:14,r:.016,dark:(m,d,w)=>{let _=(Le.foot+Ae.top)/2+w;return gt(_-Ae.tie+.03)<.075?.66:1}});{let{s:m,t:d,R:w,a0:_}=la(Le.r),S=Gt.r,M=e?18:24,P=e?5:6,k=Gt.turns,E=[],W=0,T=null,A=null;for(let N=0;N<=M;N++){let R=N/M,C=_-R*k*lt,H=.003*ve(R*37);E.push(me(m+Ve(C)*(w+H),d+ve(C)*(w+H),Gt.y-R*k*S*1.95+.003*ve(C*2+.4)))}{let N=E[M],R=_-k*lt,C=me(Ve(R),ve(R),0),H=me(ve(R),-Ve(R),0);for(let q=1;q<=6;q++){let O=q/6;E.push(N.clone().addScaledVector(C,.014*ve(O*2.4)).addScaledVector(H,.03*ve(O*1.6)).add(me(0,0,-.15*O*(.45+.55*O))))}}let D=[];E.forEach((N,R)=>{let C=a(N.x,N.y,N.z),H=E[Ua(R+1,E.length-1)],q=E[Va(R-1,0)],O=a(H.x,H.y,H.z).sub(a(q.x,q.y,q.z)).normalize(),I=me(0,0,0);A=(A||x.clone()).addScaledVector(O,-(A||x).dot(O)).normalize(),I.crossVectors(O,A),T&&(W+=C.distanceTo(T)),T=C;let G=R===E.length-1,J=R>E.length-3?1.22:1;for(let ae=0;ae<P;ae++){let ee=ae/P*lt,Y=A.clone().multiplyScalar(Ve(ee)).addScaledVector(I,ve(ee));D.push(r(C.clone().addScaledVector(Y,S*(G?.55:J)),Y,[W,ee,0,_t],[S,S,1,R<M?.86:1]))}});for(let N=0;N+1<E.length;N++)for(let R=0;R<P;R++){let C=D[N*P+R],H=D[N*P+(R+1)%P],q=D[(N+1)*P+R],O=D[(N+1)*P+(R+1)%P];s.push(C,H,q,H,O,q)}}let n=ta.value?.[e?"hitch_light":"hitch"];if(n){let{pos:m,made:d,index:w,seams:_}=n,S=m.length/3,M=new Float32Array(S*3),P=me(0,0,0),k=me(0,0,0),E=me(0,0,0),W=me(0,0,0);for(let A=0;A<w.length;A+=3){let[D,N,R]=[w[A],w[A+1],w[A+2]];P.fromArray(m,D*3),k.fromArray(m,N*3).sub(P),E.fromArray(m,R*3).sub(P),W.crossVectors(k,E);for(let C of[D,N,R])for(let H=0;H<3;H++)M[C*3+H]+=W.getComponent(H)}for(let A=0;A<_.length;A+=2)for(let D=0;D<3;D++){let N=M[_[A]*3+D]+M[_[A+1]*3+D];M[_[A]*3+D]=M[_[A+1]*3+D]=N}let T=[];for(let A=0;A<S;A++){let[D,N,R]=[m[A*3],m[A*3+1],m[A*3+2]],[C,H,q]=[M[A*3],M[A*3+1],M[A*3+2]];T.push(r(a(v+D,g+R,N),me(p*C-y*q,H,y*C+p*q),[d[A*3],d[A*3+1],0,_t],[.0135,.0135,1,d[A*3+2]]))}for(let A=0;A<w.length;A++)s.push(T[w[A]]);return l()}{let d=e?40:76,w=e?5:8,_=Ae.r*.985+.0135*.82,S=2.62,M=Math.atan2(.48-g,2.645-v),P=[],k=0,E=null,W=null;for(let D=0;D<=d;D++){let N=D/d,R=M-N*S*lt,C=me(v+Ve(R)*(_+.004*ve(N*40)),g+ve(R)*(_+.004*ve(N*40)),Ae.tie-.003-N*S*.0135*1.92+.004*ve(R*2+1));P.push(C)}{let D=P[d],N=M-S*lt,R=me(Ve(N),ve(N),0),C=me(ve(N),-Ve(N),0);for(let H=1;H<=10;H++){let q=H/10;P.push(D.clone().addScaledVector(R,.016*ve(q*2.4)).addScaledVector(C,.04*ve(q*1.6)).add(me(0,0,-.19*q*(.45+.55*q))))}}let T=[];P.forEach((D,N)=>{let R=a(D.x,D.y,D.z),C=P[Ua(N+1,P.length-1)],H=P[Va(N-1,0)],q=a(C.x,C.y,C.z).sub(a(H.x,H.y,H.z)).normalize(),O=me(0,0,0);W=(W||x.clone()).addScaledVector(q,-(W||x).dot(q)).normalize(),O.crossVectors(q,W),E&&(k+=R.distanceTo(E)),E=R;let I=N===P.length-1,G=N>P.length-3?1.22:1;for(let J=0;J<w;J++){let ae=J/w*lt,ee=W.clone().multiplyScalar(Ve(ae)).addScaledVector(O,ve(ae));T.push(r(R.clone().addScaledVector(ee,.0135*(I?.55:G)),ee,[k,ae,0,_t],[.0135,.0135,1,N<d?.86:1]))}});for(let D=0;D+1<P.length;D++)for(let N=0;N<w;N++){let R=T[D*w+N],C=T[D*w+(N+1)%w],H=T[(D+1)*w+N],q=T[(D+1)*w+(N+1)%w];s.push(R,C,H,C,q,H)}let A=(P.length-1)*w;for(let D=1;D+1<w;D++)s.push(T[A],T[A+D+1],T[A+D])}return l()}function ti(){let[e,t]=Z.centre,[o,r]=Z.axis,s=[],l=[],f=(c,x,a)=>s.push(e+o*c-r*x,a,t+r*c+o*x),u=(c,x,a,i,L,z)=>{let b=s.length/3;for(let v of[L,z])for(let[g,n]of[[c,a],[x,a],[x,i],[c,i]])f(g,n,v);for(let v of[[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]])l.push(b+v[0],b+v[1],b+v[2],b+v[0],b+v[2],b+v[3])},p=(c,x,a,i,L,z=10)=>{let b=s.length/3;for(let v of[i,L])for(let g=0;g<z;g++){let n=g/z*Math.PI*2;f(c+a*Math.cos(n),x+a*Math.sin(n),v)}for(let v=0;v<z;v++){let g=(v+1)%z;l.push(b+v,b+z+v,b+g,b+g,b+z+v,b+z+g),v>1&&l.push(b+z,b+z+v,b+z+v-1)}};u(ne.s[0]+.01,ne.s[1]-.01,-ne.t+.01,ne.t-.01,Pe.y[0]+.006,ne.top-.012);for(let c of[-1,1])u(ne.s[0]+.01,ne.s[1]-.01,c*(re.t-re.w+.01),c*(re.t+re.w-.01),re.y[0]-.004,re.y[1]-.012);for(let c of[-1,1])p(0,c*Z.middle,Le.r-.01,-.4,re.y[1]-.012);p(Z.mooring[0],Z.mooring[1],Ae.r-.01,-.4,re.y[1]-.012);for(let c of[-1,1])for(let x of[-1,1])u(c*Z.end[0]-et.s+.01,c*Z.end[0]+et.s-.01,x*Z.end[1]-et.t+.01,x*Z.end[1]+et.t-.01,-.4,Pe.y[0]+.01);let y=new we;y.setAttribute("position",new Ee(s,3)),y.setIndex(l);let h=new he(y,new Fe({colorWrite:!1,depthWrite:!1,side:Oe}));return h.name="Jetty shade",h.castShadow=!0,h.layers.set(xr),h.userData.shadowStatic=!0,h}var ja=[.04,-.92],Kt=(()=>{let e=[],t=50;for(let o of[-1,1]){let r=o<0?.42:-.36;for(let[s,l]of[[ne.s[0]-.012,r-.004],[r+.004,ne.s[1]+.012]]){t++;let f=Math.round((l-s)/.85);for(let u=0;u<f;u++)e.push([s+(l-s)*(u+.5)/f+.05*(Ie(t*5+u)-.5),o])}}return e})(),oi=`
uniform sampler2D uWoodTile; uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${ja[0]},${ja[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${re.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(re.t-re.w).toFixed(4)}+lean.y*up),${(re.t-re.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${Z.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(Le.top-.02).toFixed(3)}-y)); if(q.y<${Z.middle}) in_=max(in_,${Le.r}-length(a-lean*t));
  a=q-vec2(${Z.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${Ae.top.toFixed(3)}-y)); if(q.y<${Z.mooring[1]}) in_=max(in_,${Ae.r}+.012*step(abs(t-${(Ae.tie-ne.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${$a-.5}){

    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y)),rr=clamp(o.y/.020,0.,1.);
    vec3 nn=normalize(n),up_=abs(nn.y)>.5?vec3(0.,0.,1.):vec3(0.,1.,0.),e1=normalize(cross(nn,up_)),e2=cross(nn,e1),dn=normalize(nn*sqrt(max(0.,1.-rr*rr*.80))+(e1*cos(a)+e2*sin(a))*rr*.90);
    float lit=smoothstep(-.15,.95,dot(dn,normalize(vec3(.62,.64,.45))));
    vec3 c=mix(vec3(.112,.088,.066),vec3(.104,.062,.036),rust)*(.56+1.10*lit); c+=vec3(.11,.09,.07)*smoothstep(.82,.97,lit)*(1.-rr)*(.4+.6*near); return c*(1.-.55*rim);
  }
  if(id>${_t-.5}&&id<${_t+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.06*bnNoise(vec2(o.x*21.,o.y*2.)),      /* (the strands straight about it, as the line's are: a wobble of a third of a strand had painted them in zigzags, a snake's back at a stride) */k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);

    float fib=bnNoise(vec2(lay*26.+floor(lay)*7.,o.x*24.+o.y*.6)),fuzz=smoothstep(.74,.82,bnNoise(vec2(lay*41.,o.x*61.)))*back,worn=back*smoothstep(.45,.62,bnNoise(vec2(o.x*9.,floor(lay)*3.1)));
    c*=1.+.26*near*(fib-.5)*(1.-cleft); c=mix(c,vec3(.560,.455,.320),.34*near*fuzz); c=mix(c,vec3(.470,.360,.235),.30*worn*(1.-far));
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${mo-.5}&&id<${mo+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0004,.0014,endd),turnA=atan(o.z,o.y);
  float arris=round_?endd:min(max(h.x-abs(o.y),h.y-abs(o.z)),max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));

  float s=round_?(abs(turnA)+.42*sin(turnA))*h.x+id*.7:o.y+o.z*1.37+id*.37;
  float slow=bnNoise(vec2(o.x*1.9+id*5.,s*9.)),rag=bnNoise(vec2(o.x*23.+id,s*70.)),coarse=bnNoise(vec2(o.x*2.3+id*5.,s*31.));


  vec3 tan_=vec3(.440,.300,.166),silver=vec3(.385,.345,.275),c=mix(tan_,silver,own.y>.62?.80:own.y>.30?.46:.14)*(plank?(own.x>.66?.98:own.x>.33?.80:.64):round_?.78:.90);

  float bent=round_?s+.060*(bnNoise(vec2(o.x*3.1+id*2.,s*4.))-.5)+.016*(bnNoise(vec2(o.x*13.+id,s*11.))-.5):s;
  vec4 t=textureLod(uWoodTile,vec2(o.x/(round_?4.2:3.2),bent/(round_?.80:1.05))+id*vec2(.371,.617),log2(max(1.,px*.62*float(textureSize(uWoodTile,0).x)))); float w_=clamp(24.*px,.012,.5),flat_=smoothstep(.18,.5,w_);
  float deep_=mix(smoothstep(.47-w_,.47+w_,t.g+.10*(t.a-.5)*fine),.38,flat_),pale_=mix(smoothstep(.50-w_,.50+w_,t.b+.10*(t.a-.5)*fine),.22,flat_);
  c*=mix(vec3(1.),vec3(.64,.57,.55),deep_*(1.-end)); c=mix(c,c*vec3(1.34,1.30,1.22),pale_*(1.-deep_)*(1.-end));

  float late=round_?1.-smoothstep(.27,.30+4.*soft,bnNoise(vec2(o.x*1.9+id,bent*22.))):0.; c*=1.-.30*late*(1.-end)*fine;

  float lane=s*19.+.5*bnNoise(vec2(o.x*2.9,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),mid=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.30*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-mid));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/19.,w=.0024*gone; c*=1.-.74*step(.80,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0004+px*.7,slit))/(1.+px*140.);


  float split=1.-smoothstep(.0012,.0036,px);
  if(end>.01){ vec2 heart=round_?h.xy*(own-.5)*.35:h.xy*vec2((own.x-.5)*2.,own.y>.5?1.4+own.x:-1.4-own.x),q=o.yz-heart-.010*vec2(bnNoise(o.yz*21.+id)-.5,bnNoise(o.zy*19.+id+4.)-.5);
    float r=length(q),space=.0095+.0045*own.y,turn=r/space+1.9*bnNoise(vec2(r*38.,id*3.))+.5*bnNoise(o.yz*26.+id),wt=max(.06,1.2*fwidth(turn)),ring=smoothstep(.62-wt,.62+wt,fract(turn))*(1.-smoothstep(.93,1.,fract(turn))); ring=mix(ring,.3,smoothstep(.25,.6,fwidth(turn)));
    vec3 e=mix(tan_,silver,.55+.3*own.y)*(plank?.70:round_?1.02:.92)*(1.-.30*ring*smoothstep(.22,.50,bnNoise(o.yz*vec2(31.,37.)+id*2.)))*(.90+.22*bnNoise(o.yz*vec2(90.,110.)+id));
    float a=atan(q.y,q.x); for(int k=0;k<(round_?6:2);k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=(round_?.0026:.0014)*smoothstep(.0,.06,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-(round_?.72:.52*split)*(1.-smoothstep(open_,open_+.0005+px*.7,off))*step(.30,bnNoise(vec2(r*15.,f*9.+id))); }
    c=mix(c,e,end); }

  if(!round_){ vec2 kc=vec2(floor(o.x*1.7+id*3.3),0.),kd=vec2(o.x-(kc.x+.5-id*3.3+.5*(bnHash(kc+id)-.5))/1.7,o.y-(bnHash(kc+id+4.)-.5)*1.5*h.x); float kr=length(kd*vec2(.72,1.))*(1.+.16*(rag-.5)),big=.008+.010*bnHash(kc+id+9.),has2=step(.66,bnHash(kc+id+2.))*(1.-end)*step(abs(o.z),h.y+.01)*step(h.y-.012,abs(o.z));

    float worn=.30*(bnNoise(kd*95.+id)-.5),heart=length((kd-vec2(.16,-.10)*big)*vec2(.66,1.))/big+worn,crack=abs(kd.y+.30*kd.x+.10*big+.0010*(rag-.5)); float ks=soft/big;
    vec3 kn=mix(vec3(.215,.122,.060),vec3(.080,.047,.032),1.-smoothstep(.50-ks,.50+ks,heart)); kn=mix(kn,vec3(.030,.020,.018),near*(1.-smoothstep(.0005,.0009+.6*px,crack))*step(kr,big*.86));
    c=mix(c,kn,has2*(1.-smoothstep(big-soft,big+soft,kr*(1.+worn)))*.80); c*=1.-.26*has2*step(big,kr)*(1.-smoothstep(big*1.5-soft,big*1.5+soft,kr)); }


  if(plank&&n.y>.5){ float ac=abs(o.y)/max(h.x,.01); c*=mix(1.05,.78,smoothstep(.62,1.,ac+.10*(slow-.5)))*(1.-end*.3);
    float gl=1.-smoothstep(.26,.30+4.*soft,bnNoise(vec2(o.x*1.5+id*3.,(o.y+.018*(bnNoise(vec2(o.x*2.2,id))-.5))*23.+id))); c*=1.-.24*gl*fine*(1.-end); }

  if(!round_){ float wide=.0030+.0085*slow, found=bnNoise(vec2(o.x*3.1+id,o.y*6.+o.z*5.+id)); c=mix(c,mix(vec3(.620,.470,.290),vec3(.560,.500,.390),own.y),(1.-smoothstep(wide-soft,wide+soft,arris))*smoothstep(.34,.40,found)*(kerb?.80:.58)*(1.-.6*end)*step(-.2,n.y)); }

  if(!plank){ float torn=(round_?.030:.030)+(round_?.010:.070)*(t.r-.42)+(round_?.004:.010)*(rag-.5),fall=round_?.020:0.; c=mix(c,silver*(round_?1.08:1.30),(1.-smoothstep(torn-soft-fall,torn+soft+fall,endd))*(1.-end)*(round_?.50:.80)); }
  if(round_){ float dim=smoothstep(-soft,soft,.50+.34*(t.r-.5)+.03*(rag-.5)-at.y); c*=mix(vec3(1.),vec3(.60,.60,.56),dim); }

  if(plank){ vec2 nl=vec2(abs(o.x)-.262-.010*(own.x-.5),abs(o.y)-.56*h.x); float d=length(nl),up=step(.5,n.y),tear=(1.-smoothstep(.0030,.0034+soft,abs(nl.y+.001*(rag-.5))+.045*abs(nl.x)))*smoothstep(.0,.004,abs(nl.x)); c*=1.-up*vec3(.18,.34,.44)*tear*fine;
    c=mix(c,vec3(.074,.060,.054),up*(1.-smoothstep(.0044,.0048+px*.6,d))); c=mix(c,vec3(.330,.290,.250),up*near*(1.-smoothstep(.0010,.0016,length(nl*sign(vec2(o.x,o.y))+vec2(.0012,-.0014))))); }


  vec2 q=pierFrame(at.xz-pierCentre);

  if(plank&&n.y>.5){ float lane=abs(q.y-.04*sin(q.x*1.1+.6)+.02*(slow-.5)),walk=(1.-smoothstep(.04,.19,lane))*(.62+.38*smoothstep(-1.2,-2.6,q.x)+.30*smoothstep(1.6,2.5,q.x));
    c=mix(c,mix(c*1.10,silver*1.55,.58),min(1.,walk)*(.60+.24*smoothstep(.35,.60,slow))*(1.-end)); }

  if(kerb){ const vec2 KB[${Kt.length}]=vec2[${Kt.length}](${Kt.map(([e,t])=>`vec2(${e.toFixed(4)},${t.toFixed(1)})`).join(",")}); float wp=0.;
    for(int i=0;i<${Kt.length};i++){ vec2 b=KB[i]; if(b.y*q.y<0.) continue; float dx=q.x-b.x; if(abs(dx)>.20) continue; float my=bnHash(b*13.1);
      if(n.y>.5){ float r=length(vec2(dx*.42,q.y-b.y*${re.t.toFixed(3)}))+.004*(bnNoise(vec2(q.x*70.,q.y*90.))-.5); wp=max(wp,(1.-smoothstep(.016,.034+.008*my,r))*.85); }
      else if(abs(n.y)<.5){ float dn=${re.y[1].toFixed(3)}-at.y,run=abs(dx+.003*sin(dn*90.+my*6.)-.006*(my-.5)),wd=.0035+.10*dn; wp=max(wp,(1.-smoothstep(wd*.4,wd,run))*(1.-smoothstep(.010,.060+.02*my,dn))*.70); } }
    c=mix(c,c*vec3(.70,.56,.46)+vec3(.050,.016,.004),wp); }
  float day=(1.-uPierNone)*(1.-.75*uPierLow)*(1.-.75*smoothstep(.008,.034,px));
  float face=dot(normalize(n),normalize(vec3(.66,.60,.42)))+(round_?.16:.06)*(slow-.5)+.05*(rag-.5)+(round_?.22*(bnNoise(vec2(o.x*6.5+id*3.,s*5.))-.5)+.10*(bnNoise(vec2(o.x*19.+id,s*17.))-.5):0.),fw=max(.012,1.5*fwidth(face)),lit=smoothstep(.16-fw,.16+fw,face); if(round_) lit=.45*lit+.55*smoothstep(.52-fw,.52+fw,face);
  if(at.y<${(ne.top+.012).toFixed(3)}&&at.y>${(ne.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
  c*=mix(vec3(1.),mix(round_?vec3(.500,.470,.550):vec3(.455,.430,.560),vec3(1.17,1.11,.99),lit),day);

  float last=smoothstep(.19,.24,uPierHour)*(1.-smoothstep(.31,.38,uPierHour)); if(last>0.&&(kerb||round_)){ float west=dot(normalize(n),normalize(vec3(-.90,.12,-.42))),e_=round_?smoothstep(.70-fw,.70+fw,west+.22*(slow-.5)):smoothstep(.42-fw,.42+fw,west)*.75+step(.5,n.y)*(1.-smoothstep(.010+.012*slow-soft,.010+.012*slow+soft,arris));
    c=mix(c,c*vec3(2.60,1.50,1.05)+vec3(.120,.040,.016),.80*last*min(1.,e_)*(1.-.75*end)*smoothstep(.30,.38,bnNoise(vec2(o.x*2.3+id,3.)))); }
  if(plank) c*=1.-.55*step(.5,n.y)*(1.-smoothstep(.006-soft,.006+soft,${(re.t-re.w).toFixed(4)}-abs(q.y)+.006*(slow-.5)));



  float dry=id>65.5&&id<70.5?1.:0.;
  float low=(round_?smoothstep(.46,.20,at.y):smoothstep(.30,.10,at.y))+.35*(1.-h.w)+.25*smoothstep(.2,.9,-n.z),moss=smoothstep(.70,.72+soft*3.,bnNoise(vec2(o.x*5.,s*37.)+id)*.50+rag*.22+.42*low)*step(n.y,.35)*(1.-end);
  c=mix(c,vec3(.150,.168,.056)*(.75+.5*rag),moss*.50*fine*(1.-.6*dry));

  float soak=at.y-sea+(round_?.014*(bnNoise(vec2(o.x*2.3+id*5.,s*7.))-.5)+.005*(rag-.5):.040*(coarse-.5)+.012*(rag-.5)),tall=round_?.190:.092,k=soft+(round_?.006:.0015),      /* (round a pile the wet stands nearly level, wicked up with a soft edge: torn two fingers either way it had hung in tongues) */wet=1.-smoothstep(tall-k,tall+k,soak);
  c=mix(c,silver*1.24,.24*(1.-smoothstep(tall+.013-k*3.,tall+.013+k*3.,soak))*(1.-wet)*smoothstep(.36,.42,slow)*(1.-dry));      /* (the dried rim a breath of pale over the wet: at half strength with a hard edge it had ringed each pile in a white line) */
  wet*=1.-dry; c=mix(c,c*vec3(.50,.52,.53),wet); float wk=round_?k+.016:k,weed=1.-smoothstep(tall*.46-wk,tall*.46+wk,soak+(round_?.008*(bnNoise(vec2(s*6.,id))-.5)+.004*(rag-.5):.050*(bnNoise(vec2(s*24.,id))-.5)));
  if(round_) weed*=.55+.45*(1.-smoothstep(.0,tall*.46,soak));
  c=mix(c,mix(vec3(.022,.034,.022),vec3(.066,.090,.036),smoothstep(.56,.62,rag)),weed*.78*(1.-dry));
  if(round_) c*=1.-.18*near*weed*smoothstep(.55,.70,bnNoise(vec2(s*140.,soak*9.+id)));
  c=mix(c,vec3(.200,.225,.215),near*(1.-smoothstep(.0012,.0030,abs(at.y-sea-.010-.004*(coarse-.5))))*smoothstep(.40,.46,slow)*.7*(1.-dry));
  return c*shade;
}
`;function ri(e,t){let o=e.onBeforeCompile;e.onBeforeCompile=r=>{o.call(e,r),Object.assign(r.uniforms,{uPierSea:t,uWoodTile:ke,uPierLow:At,uPierNone:Tt,uPierHour:Ye}),r.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),r.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Nr+Or+oi+r.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-cut-planes"}var Xt=.004,Ka=.03;function Xa(e,t,o,r=128){let s=new tr(r,{generateMipmaps:!1,minFilter:mt,magFilter:mt,colorSpace:kt}),l=new er(.05,4e3,s),f={value:s.texture},u={value:0},p=new j,y=new j,h=new j,c=new Set([0,1,2,3,4,5]),x=NaN,a=NaN,i=!1,L=0,z=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(n=>new j(...n));function b(n,m){let d=Math.abs(Ye.value-x),w=Math.abs(Qe.value.x-a);if(!(d<Ka)||!(w<Ka)){for(let A=0;A<6;A++)c.add(A);x=Ye.value,a=Qe.value.x,L=0}else if(d>Xt||w>Xt){for(let A=0;A<6;A++)c.add(A);x=Ye.value,a=Qe.value.x,L=1}if(!c.size)return;l.coordinateSystem!==n.coordinateSystem&&(l.coordinateSystem=n.coordinateSystem,l.updateCoordinateSystem()),e.updateWorldMatrix(!0,!1),h.set(0,0,o).transformDirection(e.matrixWorld),l.position.copy(p.set(t[0],t[1],t[2]+o*.06)).applyMatrix4(e.matrixWorld),l.updateMatrixWorld(!0);let _=n.getRenderTarget(),S=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),P=n.xr.enabled,k=n.shadowMap,E=k.autoUpdate,W=k.needsUpdate,T=n.info.autoReset;n.xr.enabled=!1,k.autoUpdate=!1,k.needsUpdate=!1,n.info.autoReset=!1,i=!0;try{let A=L?1:6;for(let D of[...c])if(c.delete(D),!(y.copy(z[D]).dot(h)<-.5||z[D].y>.5)&&(n.setRenderTarget(s,D),n.render(m,l.children[D]),--A<=0))break}finally{i=!1,n.setRenderTarget(_,S,M),n.xr.enabled=P,n.info.autoReset=T,k.autoUpdate=E,k.needsUpdate=W}c.size||(L=0),u.value=1}let v=!1,g=e.onBeforeRender;return e.onBeforeRender=function(n,m,d){g.apply(this,arguments),!(i||v||l.children.includes(d))&&(p.setFromMatrixPosition(d.matrixWorld),e.worldToLocal(p),!((p.z-t[2])*o>-.02)&&(!c.size&&Math.abs(Ye.value-x)<=Xt&&Math.abs(Qe.value.x-a)<=Xt||(v=!0,queueMicrotask(()=>{v=!1,b(n,m)}))))},{view:f,on:u,size:r,redraw(){for(let n=0;n<6;n++)c.add(n)},dispose(){s.dispose()}}}var{sin:Te,cos:tt,PI:We,min:ct,max:Yt,hypot:Ya}=Math,po=2*We,Ja=100,en=200,ho={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},$=ho,vo={front:{planks:[.212,.222,.236,.216,.206],straps:[.268,1.622],ledge:.062,light:Ht.front,hand:[.962,.985],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:Ht.rear,hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},xo=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function tn(e,t){let[o,r]=xo(t),s=(y,h,c)=>[t.x[0]+y,t.y[0]+h,t.hinge[1]+t.side*c],l=[],f=e.count;e.shift=y=>{let h=s(...y);return l.push(h),h};function u(y,h){let c=e.index.length,x=s(...y);h();let a=0;for(let i=c;i<e.index.length;i+=3){let[L,z,b]=[0,1,2].map(v=>l[e.index[i+v]-f].map((g,n)=>g-x[n]));a+=L[0]*(z[1]*b[2]-z[2]*b[1])+L[1]*(z[2]*b[0]-z[0]*b[2])+L[2]*(z[0]*b[1]-z[1]*b[0])}if(a<0)for(let i=c;i<e.index.length;i+=3){let L=e.index[i+1];e.index[i+1]=e.index[i+2],e.index[i+2]=L}}function p(y,[h,c],x,a,{r:i=.005,id:L=1,kind:z=$.wood,edges:b=[z,z],rows:v=4,dip:g=0,ends:n=!0}={}){let m=(x[0]+x[1])/2,d=(x[1]-x[0])/2,w=(h+c)/2,_=(W,T)=>g&&T>m?g*Yt(0,1-((W-w)/(.4*(c-h)))**2)**2:0,S=(W,T,A)=>{let D=T-_(W,T);return y==="y"?[T,W,A]:[W,D,A]},M=i>0,P=M?[[[x[0]+i,a[1]],[x[1]-i,a[1]],z],[[x[1]-i,a[1]],[x[1],a[1]-i],$.arris],[[x[1],a[1]-i],[x[1],a[0]+i],b[1]],[[x[1],a[0]+i],[x[1]-i,a[0]],$.arris],[[x[1]-i,a[0]],[x[0]+i,a[0]],z],[[x[0]+i,a[0]],[x[0],a[0]+i],$.arris],[[x[0],a[0]+i],[x[0],a[1]-i],b[0]],[[x[0],a[1]-i],[x[0]+i,a[1]],$.arris]]:[[[x[0],a[1]],[x[1],a[1]],z],[[x[1],a[1]],[x[1],a[0]],b[1]],[[x[1],a[0]],[x[0],a[0]],z],[[x[0],a[0]],[x[0],a[1]],b[0]]],k=([W,T])=>[ct(x[1]-i,Yt(x[0]+i,W)),ct(a[1]-i,Yt(a[0]+i,T))],E=M?[[h,h+i,1,0],[h+i,c-i,v],[c-i,c,1,1]]:[[h,c,v]];e.id=L,u(S(w,m,(a[0]+a[1])/2),()=>{for(let[W,T,A]of P)for(let[D,N,R,C]of E)e.net(R,1,(H,q)=>{let O=[W[0]+(T[0]-W[0])*H,W[1]+(T[1]-W[1])*H],I=D+(N-D)*q;(C===0&&q===0||C===1&&q===1)&&(O=k(O)),e.put(S(I,...O),I-w,O[0]-m,C===void 0?A:$.arris)});if(n)for(let W of[h,c])e.net(1,1,(T,A)=>e.put(S(W,x[0]+i+T*2*(d-i),a[0]+i+A*(a[1]-a[0]-2*i)),T*2*d,A*(a[1]-a[0]),$.end));if(n){let W=e.index.length;for(let T=W-6;T<W;T+=3){let A=e.index[T+1];e.index[T+1]=e.index[T+2],e.index[T+2]=A}}})}return{W:o,H:r,at:s,solid:u,stock:p}}function Qa(e,t,o){let{a:r,y:s,w:l,tall:f}=e,u=l+o;if(!f)return Array.from({length:t+1},(h,c)=>[r+u*tt(c/t*po),s+u*Te(c/t*po)]);let p=Array.from({length:t-5},(h,c)=>[r+u*tt(c/(t-6)*We),s+.04+u*Te(c/(t-6)*We)]),y=s-f-o;return[...p,p.at(-1),[r-u,y],[r-u,y],[r+u,y],[r+u,y],p[0]]}function ai(e,t,o){let r=vo[t.id],{W:s,H:l,solid:f,stock:u}=tn(e,t),p=-.045,y=o&&at.value,h=0;r.planks.forEach((v,g)=>{let n=g===r.planks.length-1,m=n?s:h+v,d=.0011*Te(g*2.4+1);u("y",[.004,l],[h,m],[p-d,d],{r:o?.0058:0,id:g+1,edges:[g?$.dark:$.wood,n?$.wood:$.dark],rows:4}),h=m});for(let[v,g]of r.straps.entries()){let n=(r.ledges||r.straps)[v];u("a",[.046,s-.046],[n-r.ledge,n+r.ledge],[p-.03,p+.001],{r:o?.009:0,id:8+v,rows:4});let m=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],d=o?m:m.filter((w,_)=>[0,1,4,6,9,11,13].includes(_));if(e.id=20+v,f([.11,g,-.002],()=>{for(let w=0;w<(o?4:1);w++)e.net(d.length-1,1,(_,S,M,P)=>{let[k,E]=d[P],W=ct(.0042,E*.45),T=.0062-.0016*k/.23,A=o?[[-E,-.002],[-E+W,T],[0,T+(k>.176?.0036:.0012)],[E-W,T],[E,-.002]][w+M]:[M?E:-E,.005];e.put([k,g+A[0],A[1]],k,A[0],$.iron)})}),y?f([0,g,0],()=>nt(y.knuckle,([w,_,S])=>[w,g+_,S],e.put,e.index)):f([0,g,0],()=>e.turned([0,g,0],[0,1,0],o?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],$.iron,o?8:5)),o)for(let w of[.046,.118])f([w,g,.004],()=>e.turned([w,g,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],$.iron,7));if(o)for(let w=0;w<5;w++){let _=.105+w*(s-.21)/4;f([_,n,p-.029],()=>e.turned([_,n,p-.029],[0,0,-1],[[0,.008],[.0046,0]],$.iron,6))}}if(y){e.id=10;let v=y["brace_"+t.id];f([s/2,l/2,p-.011],()=>nt(v,([g,n,m])=>[g,n,p-m],e.put,e.index))}e.id=9,y?f([s/2,.03,.015],()=>{let{pos:v,index:g}=y.weather,n=[];for(let m=0;m<v.length;m+=3){let d=v[m]<0?.035+v[m]+.1:s-.01+v[m]-.1;n.push(e.put([d,v[m+1],v[m+2]],d-s/2,v[m+1],$.wood))}for(let m of g)e.index.push(n[m])}):u("a",[.035,s-.01],[.006,o?.056:.05],[0,.028],{r:o?.004:0,id:9,rows:o?3:1,ends:o});let{light:c}=r,x=o?c.tall?30:28:14;for(let[v,g]of[[.001,1],[p-.001,-1]]){e.id=30+g;let n=o?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],m=0,d=n.map(([M])=>Qa(c,x,M));f([c.a,c.y,v],()=>e.net(n.length-1,d[0].length-1,(M,P,k,E)=>{k||(m=E?m+Ya(n[E][0]-n[E-1][0],n[E][1]-n[E-1][1]):0),e.put([...d[E][k],v+g*n[E][1]],M*(c.tall?1.05:.75),m,$.turned)}));let w=Qa(c,x,.001),_=v+g*.003;f([c.a,c.y,v-g*.02],()=>{let M=e.put([c.a,c.y,_],0,0,$.pane),P=w.map(([k,E])=>e.put([k,E,_],k-c.a,E-c.y,$.pane));for(let k=1;k<P.length;k++)e.index.push(M,P[k-1],P[k])});let S=(M,P,k)=>u(M,P,[k-.0055,k+.0055],g>0?[_-.002,_+.0105]:[_-.0105,_+.002],{r:o?.003:0,id:40,kind:$.turned,rows:1,ends:!1});c.tall?(S("y",[c.y-c.tall,c.y+.04+c.w],c.a),S("a",[c.a-c.w,c.a+c.w],c.y+.012)):(S("y",[c.y-c.w,c.y+c.w],c.a),S("a",[c.a-c.w,c.a+c.w],c.y))}let[a,i]=r.hand,L=o&&at.value;for(let[v,g]of[[.001,1],[p-.001,-1]]){e.id=50;let n=(d,w)=>f(w,()=>nt(L[d],([_,S,M])=>[a+_,i+S,v+g*M],e.put,e.index)),m=(d,w)=>1+(w<.45?(r.ring?.115:.05)*tt((r.ring?4:6)*d):0);if(L?n(r.ring?"rose4":"rose6",[a,i,v+g*.004]):f([a,i,v],()=>e.turned([a,i,v],[0,0,g],o?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],$.iron,o?20:8,m)),o){let d=i-.118;f([a,d,v],()=>e.turned([a,d,v],[0,0,g],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],$.iron,18,w=>1/Ya(tt(w)/.62,Te(w)/1.25)*1)),f([a,d,v],()=>e.turned([a,d+.006,v+g*.0046],[0,0,g],[[0,.0058],[2e-4,0]],$.dark,10)),f([a,d,v],()=>e.net(1,1,(w,_)=>e.put([a+(w-.5)*(.004+.004*(1-_)),d-.013+_*.018,v+g*.0048],0,0,$.dark)))}if(e.id=50+Ja,L)n("boss",[a,i,v+g*.033]),r.ring?n("ring",[a,i-.04,v+g*.028]):n("lever",[a-.07,i,v+g*.04]);else if(f([a,i,v+g*.019],()=>e.turned([a,i,v+g*.019],[0,0,g],o?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],$.iron,o?12:6)),r.ring){let w=o?20:10,_=Array.from({length:w+1},(S,M)=>{let P=M/w*po+We/2;return[a+.046*tt(P),i-.046+.006+.046*Te(P),v+g*(.03-.012*(1-Te(P)))]});f([a,i-.046,v+g*.03],()=>e.cord(_,S=>.0056+.0026*Te(We*S)**4,$.iron,o?6:4,null,[0,0,1]))}else{let d=o?15:6,w=Array.from({length:d+1},(_,S)=>{let M=S/d,P=Yt(0,M-.8)/.2;return[a-.15*ct(M/.8,1)-.013*Te(P*We*.9),i+.01*Te(M*We)-.005*M-.016*(1-tt(P*We*.9)),v+g*(.034+.01*Te(ct(1,M*2.2)*We/2))]});f([a-.07,i,v+g*.04],()=>e.cord(w,_=>_<.001||_>.999?4e-4:.0118-.0052*_+.0022*Te(We*ct(1,_/.8))**2,$.iron,o?8:5,_=>1+.16*tt(2*_),[0,0,1]))}}let z=p-.003,b=i+.064;if(u("a",[s-.315,s-(at.value?.049:.031)],[b-.0085,b+.0085],[z-.0085,z],{r:o?.0022:0,id:60+en,kind:$.iron,rows:2}),e.id=61,o){f([s-.315,b,p],()=>e.turned([s-.305,b,p],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],$.iron,12));let v=s-.165;f([v,b+.012,p-.008],()=>e.cord([[v,b-.024,p+.002],[v,b-.024,p-.012],[v,b-.016,p-.0185],[v,b+.032,p-.0185],[v,b+.04,p-.012],[v,b+.04,p+.002]],.0048,$.iron,6,null,[1,0,0]))}}function ni(e,t,o){let r=vo[t.id],{W:s,solid:l,stock:f}=tn(e,t),u=-.045,p=r.hand[1]+.064;f("a",[-.055,s+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:o?.008:.004,id:70,kind:$.sill,rows:o?16:6,dip:o?.0085:.006});let y=o&&at.value;if(y){e.id=71;for(let c of r.straps)l([-.02,c-.04,0],()=>nt(y.pintle,([x,a,i])=>[x,c+a,i],e.put,e.index));l([s-.038,p,u-.015],()=>nt(y.keep,([c,x,a])=>[s-.018+c,p+x,u-a],e.put,e.index))}else o&&(e.id=71,f("y",[p-.038,p+.034],[s-.0275,s-.024],[u-.036,u-.004],{r:.001,id:71,kind:$.iron,rows:1}),f("y",[p-.02,p-.009],[s-.04,s-.026],[u-.03,u-.003],{r:.002,id:71,kind:$.iron,rows:1}),l([s-.038,p,u-.016],()=>e.cord([[s-.036,p-.014,u-.016],[s-.043,p-.008,u-.016],[s-.046,p+.006,u-.016]],c=>.0045-.0015*c,$.iron,5,null,[0,0,1])));{let[,c]=xo(t),x=u-.001,a=(i,L,z,b)=>{let v=[[i,z],[L,z],[L,b],[i,b]].map(([g,n])=>e.put([g,n,x],0,0,$.dark));e.index.push(v[0],v[1],v[2],v[0],v[2],v[3],v[0],v[2],v[1],v[0],v[3],v[2])};e.id=72,a(s-.012,s+.06,0,c+.06),a(-.06,.012,0,c+.06),a(-.06,s+.06,c-.012,c+.06)}let h=ao[t.id];e.shift=c=>c,Pr(e,h,t.side,o)}function on(e,t,o){let r=Ct();t(r,e,!0);let s=r.index.length;t(r,e,!1);let l=r.geometry(),f=l.index.array,u=new fe(f.slice(0,s),1),p=new fe(f.slice(s),1);return l.setIndex(u),l.computeBoundingBox(),l.computeBoundingSphere(),{geometry:l,lod:{near:u,far:null,on:"near",fine:[{error:o,index:p}]}}}var ii=e=>on(e,ai,.006),si=e=>on(e,ni,.006),li=`
uniform vec2 uGlazeHour; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorLight; uniform vec4 uDoorHand; uniform vec2 uDoorStraps, uDoorLedges; uniform vec4 uDoorCuts; uniform vec3 uDoorPale, uDoorDeep, uDoorMoves, uDoorLamp; uniform float uDoorStop; uniform sampler2D uWindowSky; uniform mat4 uDoorHome; varying vec3 vDoorWorld;
varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
#ifdef DR_PORT
uniform samplerCube uPortView; uniform float uPortOn; uniform mat4 projectionMatrix;
#endif
float drHash(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float drNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(drHash(i),drHash(i+vec2(1.,0.)),f.x),mix(drHash(i+vec2(0.,1.)),drHash(i+1.),f.x),f.y); }

vec3 drOak(vec2 g,float id,vec3 pale,vec3 deep,float fine){
  float own=drHash(vec2(id,3.7)), run=drNoise(vec2(g.x*.9+id*7.1,g.y*9.+id)), px=max(length(dFdx(vDoorP)),length(dFdy(vDoorP)));
  vec3 c=mix(deep,pale,clamp(.40+.42*(own-.3)+.55*(run-.5),0.,1.)); c*=mix(vec3(1.07,.99,.86),vec3(.95,1.,1.10),drHash(vec2(id,9.1)));
  return woodPaint(c,g,id,0.,px);
}
float drBox(vec2 p,vec2 b){ vec2 d=abs(p)-b; return length(max(d,0.))+min(max(d.x,d.y),0.); }

float drLight(vec2 p){ vec2 q=p-uDoorLight.xy; if(uDoorLight.w<.001)return length(q)-uDoorLight.z; q.y-=.04; return q.y>0.?length(q)-uDoorLight.z:drBox(q+vec2(0.,.5*(uDoorLight.w+.04-uDoorLight.z)),vec2(uDoorLight.z,.5*(uDoorLight.w+.04+uDoorLight.z))); }

float drContact(vec2 p,float outer){
  vec2 s=p+vec2(.0025,.0055)*outer; float k=0.;
  for(int i=0;i<2;i++){ float y=i==0?uDoorStraps.x:uDoorStraps.y;
    if(outer>.5){ float w=mix(.030,.011,clamp(s.x/.168,0.,1.)); vec2 e=(s-vec2(.201,y))/vec2(.034,.026);
      k=max(k,1.-smoothstep(-.002,.015,min(drBox(s-vec2(.084,y),vec2(.084,w)),(length(e)-1.)*.026))); }
    else k=max(k,.8*(1.-smoothstep(0.,.030,drBox(s-vec2(.5*uDoorSize.x,i==0?uDoorLedges.x:uDoorLedges.y),vec2(.5*uDoorSize.x-.046,uDoorHand.w))))); }
  k=max(k,1.-smoothstep(.026,.052,drLight(s)));
  vec2 h=s-uDoorHand.xy; k=max(k,1.-smoothstep(.040,.064,length(h)));
  k=max(k,.9*(1.-smoothstep(-.002,.013,drBox(h+vec2(0.,.118),vec2(.012,.028)))));
  if(uDoorHand.z>.5)k=max(k,.55*(1.-smoothstep(.006,.020,abs(length(h+vec2(0.,.040))-.046))));
  else k=max(k,.55*(1.-smoothstep(.006,.024,drBox(h+vec2(.075,.004),vec2(.085,.004)))));
  if(outer<.5)k=max(k,.7*(1.-smoothstep(0.,.014,drBox(s-vec2(uDoorSize.x-.17,uDoorHand.y+.064),vec2(.14,.0085)))));
  if(outer<.5&&uDoorStop>0.)k=max(k,.75*(1.-smoothstep(uDoorStop,uDoorStop+.007,min(min(s.x,uDoorSize.x-s.x),uDoorSize.y-s.y)))*(1.-smoothstep(0.,.06,uDoorMoves.x)));
  return k;
}



vec3 drSky(vec3 far){
  float v=(far.y/max(length(far.xz),.001)/.747+.216134)/(.548344+.216134); v=v<.717?v:.717+(v-.717)/1.22; vec2 uv=skySway(vec2(atan(far.x,far.z)*.15915494,clamp(v,.16,.97)));
  return cloudWash(textureGrad(uWindowSky,uv,vec2(.0002,0.),vec2(0.,.0018)).rgb,v);
}
vec3 drOut(vec3 P,vec3 r,vec3 far){
  bool rear=uDoorAt.w<0.; float ahead=max(r.z,.06), az=r.x/ahead, y=r.y/length(vec2(r.x,ahead));
  if(y>0.)return drSky(far);
  float ground=rear?-.40:-.10, t=(P.y-ground)/max(-r.y,.004); vec2 at=P.xz+r.xz*t;
  float shore=rear?8.4-.085*(at.x-2.2)*(at.x-2.2):mix(23.,10.5,smoothstep(-9.,3.,at.x)); shore=max(shore,3.)+.22*(drNoise(vec2(az*70.,2.))-.5);
  if(at.y>shore){
    vec2 w=vec2(az,1.)/(.010-y); float band=drNoise(vec2(w.x*.55,w.y*.95)), run=smoothstep(.68,.82,drNoise(vec2(w.x*.8+7.,w.y*1.9)));
    vec3 c=mix(vec3(.084,.168,.226),vec3(.066,.130,.172),smoothstep(.0,.20,-y)); c*=.88+.26*band; c=mix(c,vec3(.42,.36,.31),.34*run*smoothstep(.0,.03,-y));
    return mix(c,vec3(.095,.160,.150),.8*smoothstep(3.2,.2,at.y-shore));
  }
  float tuft=drNoise(vec2(at.x*9.,at.y*3.)), blade=drNoise(vec2(az*150.,y*36.)), broad=drNoise(at*vec2(.7,.5)+4.);
  vec3 grass=rear?mix(vec3(.030,.060,.009),vec3(.120,.160,.022),.35*tuft+.30*broad+.55*smoothstep(3.6,5.2,at.x)):mix(vec3(.085,.145,.022),vec3(.215,.275,.046),.55*broad+.45*tuft); grass*=.80+.42*blade;
  float bend=clamp((at.y-3.6)/3.1,0.,1.6), mid=rear?1.5+2.7*bend*sqrt(bend):1.80+.14*sin(at.y*.9), wide=(rear?.37:.30)+.13*(drNoise(at*2.3)-.5);
  vec3 path=(rear?vec3(.190,.130,.066):vec3(.330,.205,.092))*(.74+.46*drNoise(at*vec2(5.,2.)));
  if(!rear){



    float clump=drNoise(at*vec2(3.1,2.2)+11.), tip=drNoise(vec2(az*260.,y*70.)+clump*3.);
    grass=mix(vec3(.080,.140,.024),vec3(.225,.300,.050),smoothstep(.15,.85,.55*clump+.45*broad))*(.74+.52*smoothstep(.35,.95,tip)*smoothstep(.2,.8,clump));
    grass=mix(grass,vec3(.300,.340,.070),.30*smoothstep(.55,.95,tuft)*smoothstep(.3,.9,tip));
    vec2 fc=floor(at*vec2(5.,4.)); vec2 fo=fract(at*vec2(5.,4.))-.5-.3*(vec2(drHash(fc+1.3),drHash(fc+5.9))-.5);
    if(drHash(fc+3.1)>.93&&at.y<9.) grass=mix(grass,vec3(.58,.070,.035),smoothstep(.13,.06,length(fo*vec2(1.,1.4)))*smoothstep(9.,4.,at.y));
    vec3 earth=mix(vec3(.330,.270,.180),vec3(.400,.335,.230),drNoise(at*vec2(4.,2.5)+2.))*(.90+.16*drNoise(at*vec2(21.,13.)));
    earth*=1.-.18*smoothstep(.82,.96,drNoise(at*vec2(38.,26.)));
    float edge_=abs(at.x-mid)-wide+.07*(drNoise(vec2(at.y*6.,az*40.))-.5)+.05*(tip-.5);
    vec3 g_=mix(grass,earth,smoothstep(.05,-.05,edge_));
    return mix(g_,vec3(.30,.38,.30),.32*smoothstep(3.,16.,at.y));
  }
  return mix(grass,path,smoothstep(.10,-.06,abs(at.x-mid)-wide));
}

vec3 drPane(vec2 g,vec3 p,vec3 e,float outer,float open){
  vec2 q=g/uDoorLight.z; vec2 pane=vec2(q.x>0.?1.:-1.,g.y>.012*step(.001,uDoorLight.w)?1.:-1.); float own=drHash(pane+uDoorLight.xy*9.);
  vec2 look=q-clamp(e.xy/max(abs(e.z),.25),-1.4,1.4)*.55+.10*vec2(sin(q.y*7.+own*6.),sin(q.x*6.+own*9.));
  float rim=max(0.,-drLight(uDoorLight.xy+g)), shade=smoothstep(.0,.030,rim);
  if(outer>.5){


    vec2 lk=look-.08*vec2(sin(q.y*7.+own*6.),sin(q.x*6.+own*9.));
    float floor_=smoothstep(-.34,-.40,lk.y), skirt=smoothstep(.035,.0,abs(lk.y+.36));
    vec3 room=mix(vec3(.058,.040,.025),vec3(.048,.025,.011)*(.85+.3*drNoise(vec2(lk.x*3.,lk.y*26.))),floor_)*(1.-.35*skirt);
    vec2 wq=lk-vec2(-.36,.30), wb=abs(wq)-vec2(.17,.24);
    float win=smoothstep(.11,-.07,max(wb.x,wb.y))*(1.-.45*(1.-smoothstep(.012,.045,abs(wq.x))))*(.85+.15*smoothstep(-.2,.2,wq.y));
    room=mix(room,vec3(.40,.45,.44),.55*win);
    room*=mix(1.,.10,uLanternOn)*(.92+.16*own);
    room=mix(room,mix(vec3(.30,.185,.095),vec3(.66,.300,.080),uLanternOn),uLanternOn*.92*exp(-1.9*dot(look-vec2(.28,-.30),look-vec2(.28,-.30))));
    float up=smoothstep(-.7,1.3,look.y+.45*look.x+.3*(own-.5));
    vec3 sky=mix(vec3(.17,.24,.29),vec3(.56,.66,.70),up);
    float face=clamp(abs(e.z),0.,1.), k=.025+.03*up+.60*pow(1.-face,4.)+.35*open;
    vec3 c=mix(room,sky,clamp(k,0.,1.));
    float arc=smoothstep(.20,.0,abs(length(q-vec2(.38,-.42))-1.05))*smoothstep(-.35,.45,q.y-.55*q.x);
    c+=.24*arc*(1.-.85*uLanternOn)*sky;
    float gleam=smoothstep(.13,.02,abs(look.x*.72+look.y-.30-.25*own))+.5*smoothstep(.05,.01,abs(look.x*.72+look.y+.05-.25*own));
    float by=uDoorLight.w>.001?.012:0., barD=min(abs(g.x+.005),abs(g.y-by+.007));
    float bars=1.-.35*(1.-smoothstep(.004,.010,barD))*step(.006,min(abs(g.x),abs(g.y-by)));
    return (c+.025*gleam)*mix(.30,1.,shade)*bars;
  }


  vec3 far=normalize(vDoorWorld-cameraPosition)+vec3(.003*sin(q.y*5.+own*6.),.003*sin(q.x*6.+own*9.),.003*sin(q.y*4.+own*3.)), at=(uDoorHome*vec4(vDoorWorld,1.)).xyz, r=normalize(mat3(uDoorHome)*far); r.z*=uDoorAt.w;
  vec3 day=drOut(vec3(at.xy,(at.z-uDoorAt.z)*uDoorAt.w),r,far)*1.24+.022*vec3(.94,1.,1.05)*smoothstep(.10,.02,abs(look.x*.72+look.y-.2-.3*own));


  float face_=clamp(abs(e.z)/max(length(e),.001),0.,1.), fres=.05+.30*pow(1.-face_,3.);
  vec3 room_=mix(vec3(.30,.22,.14),vec3(.55,.46,.34),smoothstep(-.6,.8,look.y))*(.85+.3*own);
  float sheen=smoothstep(.22,.0,abs(length(q-vec2(-.18,.22))-.62))*smoothstep(-.2,.6,-q.x+q.y)*.10;
  day=mix(day,room_,fres)+sheen*vec3(.95,.92,.85);

  float nt_=clamp(uGlazeHour.x,0.,1.); if(nt_>0.){ vec2 l_=q-vec2(.34,-.30); float blob=exp(-dot(l_,l_)*9.), spot=exp(-dot(l_,l_)*60.);
    vec3 night_=day*vec3(.13,.17,.24)+vec3(.006,.010,.016)+room_*(.10+.20*fres)*uGlazeHour.y+vec3(1.,.62,.30)*(.16*blob+.32*spot)*uGlazeHour.y;
    day=mix(day,night_,nt_); }
  return day*mix(.62,1.,shade)*mix(.55,1.,smoothstep(.0,.008,rim));
}



vec4 drGlass(vec2 g,vec3 e){
  vec2 q=g/uDoorLight.z; float face_=clamp(abs(e.z),0.,1.), fres=.03+.30*pow(1.-face_,3.);
  float rim=max(0.,-drLight(uDoorLight.xy+g)), edge=1.-smoothstep(.0,.012,rim), lamp=uGlazeHour.y;
  vec2 par=clamp(e.xy/max(abs(e.z),.25),-1.4,1.4), wq=q-vec2(-.30,.30)+par*.35, wb=abs(wq)-vec2(.15,.23);
  float win=smoothstep(.07,-.03,max(wb.x,wb.y))*(1.-.55*(1.-smoothstep(.010,.028,min(abs(wq.x),abs(wq.y)))))*(1.-.75*lamp);
  vec3 room=mix(vec3(.26,.19,.12),vec3(.50,.42,.31),smoothstep(-.6,.8,q.y+par.y*.4))*mix(1.,.55,lamp);
  float spot=exp(-5.*dot(q-vec2(.28,-.30)+par*.30,q-vec2(.28,-.30)+par*.30));
  vec3 c=mix(room,vec3(.98,.95,.88),.7*win)+vec3(1.,.62,.30)*.55*spot*lamp;
  float a=.05+fres+.10*win+.45*edge+lamp*(.22+.30*fres+.25*spot);
  return vec4(c,clamp(a,0.,.92));
}
${Lr}

vec3 doorPaint(vec3 p,vec4 m,vec3 n,vec3 e,float px,out float shine,out float lit){
  float kind=m.z, id=m.w, outer=smoothstep(-.044,-.010,p.z), fine=1.-smoothstep(.0012,.0060,px); shine=0.; lit=0.;
  if(kind>2.5&&kind<3.5||kind>8.5&&kind<9.5){
    float beat=drNoise(p.xy*140.+p.z*90.), warm=drNoise(p.xy*23.+p.z*17.+id);
    shine=.55+.5*beat*fine;
    if(kind>8.5){ shine=.16+.10*beat*fine; float run=drNoise(vec2(p.x*74.+p.z*96.,p.y*13.+id)),pool=drNoise(p.xy*31.+p.z*44.); return mix(mix(vec3(.068,.040,.022),vec3(.112,.064,.032),warm),vec3(.046,.064,.046),.60*smoothstep(.30,.92,.55*run+.45*pool)*smoothstep(-.2,.7,n.y)); }
    return mix(vec3(.046,.041,.039),vec3(.090,.062,.043),smoothstep(.35,.8,warm))*(1.+.45*fine*(beat-.5));
  }
  if(kind>6.5&&kind<7.5)return vec3(.030,.017,.010);
  if(kind>3.5&&kind<4.5){ lit=1.; return drPane(m.xy,p,e,step(-.02,p.z),uDoorMoves.x); }
  if(kind>7.5&&kind<8.5){ lit=mix(.55*(1.-smoothstep(.0015,.005,px)),1.,uLanternOn); return lampGlass(p,m,n,e,px); }
  if(kind>4.5&&kind<5.5){ shine=.10; vec3 deep=mix(vec3(.170,.066,.020),uDoorDeep*.52,outer); float way=length(n.xy); vec2 in_=normalize(uDoorLight.xy-p.xy+1e-4);
    return drOak(m.yx*vec2(1.,.4)+m.xy*vec2(.6,0.),id,deep*1.55,deep*.9,fine)*(1.+.34*n.y-.26*n.x)*(abs(id-40.)<.5?.66:1.)*mix(1.,.80,way*smoothstep(.2,.9,dot(normalize(n.xy+1e-4),in_))); }
  vec3 pale=mix(vec3(.440,.198,.066),uDoorPale,outer), deep=mix(vec3(.265,.098,.026),uDoorDeep,outer);
  if(kind>9.5){ pale=vec3(.330,.215,.115); deep=vec3(.180,.105,.050); }
  vec3 c=drOak(m.xy,id,pale,deep,fine);
  if(kind>1.5&&kind<2.5)c=drOak(m.yx,id,pale*.9,deep*.8,fine);
  if(kind>9.5){
    float mid=1.-smoothstep(.16,.44,abs(m.x)+.06*(drNoise(m.xy*vec2(9.,40.))-.5));
    return c*mix(vec3(.62,.60,.58),vec3(1.32,1.29,1.22),mid);
  }
  float rub=drNoise(vec2(m.x*7.+id*3.,id)), near=1.-smoothstep(.004,.016,px);
  if(kind>.5&&kind<1.5)c=mix(c,pale*vec3(1.22,1.18,1.12),near*(.30+.55*smoothstep(.3,.7,rub)));
  if(abs(id-40.)<.5)c=mix(vec3(.170,.066,.020),uDoorDeep*.52,outer)*(kind>.5&&kind<1.5?1.05:.95);

  if(id<5.5&&outer>.5&&abs(n.z)<.97&&abs(n.x)>.2&&p.x>.012&&p.x<uDoorSize.x-.012)c=mix(c*.30,vec3(.030,.018,.011),.72);

  float foot=1.-smoothstep(.03,.30+.22*drNoise(vec2(p.x*24.,1.)),p.y), l=dot(c,vec3(.2126,.7152,.0722)), board=1.-step(.5,abs(id-9.));
  c=mix(c,l*vec3(1.13,1.,.78),mix(.50,.18,board)*foot*outer);
  c*=1.-board*.22*max(n.y,0.);
  c*=1.-.40*(1.-smoothstep(.0,.075+.05*rub,p.y));
  c*=1.+.17*(1.-smoothstep(.05,.21,length((p.xy-uDoorHand.xy)*vec2(1.,.75))));
  if(id<5.5&&outer>.5){
    float pk=step(uDoorCuts.x,p.x)+step(uDoorCuts.y,p.x)+step(uDoorCuts.z,p.x)+step(uDoorCuts.w,p.x), x0=pk<.5?0.:pk<1.5?uDoorCuts.x:pk<2.5?uDoorCuts.y:pk<3.5?uDoorCuts.z:uDoorCuts.w, x1=pk<.5?uDoorCuts.x:pk<1.5?uDoorCuts.y:pk<2.5?uDoorCuts.z:pk<3.5?uDoorCuts.w:uDoorSize.x;
    if(drHash(vec2(pk,7.)+uDoorAt.w)>.30){ vec2 kc=vec2(mix(x0+.06,x1-.06,drHash(vec2(pk,3.)+uDoorAt.w)),mix(.50,1.45,drHash(vec2(pk,5.)+uDoorAt.w))), kd=(p.xy-kc)/vec2(.013+.006*drHash(vec2(pk,9.)),.026); float kr=length(kd)+.12*sin(atan(kd.y,kd.x)*3.+pk);
      c*=1.-.22*(1.-smoothstep(1.2,2.6,kr))*smoothstep(.5,1.,kr)*near; c=mix(c,mix(vec3(.11,.055,.022),c*.5,smoothstep(.3,.95,kr)),(1.-smoothstep(.85,1.,kr))*near); }
    for(int i=0;i<2;i++){ float ly=i==0?uDoorLedges.x:uDoorLedges.y; for(int j=0;j<2;j++){ vec2 d=p.xy-vec2(j==0?x0+.040:x1-.040,ly+(j==0?.018:-.018)); float r=length(d);
      c*=1.-.30*near*(1.-smoothstep(.0015,.0045+px,abs(d.x+.0012*sin(d.y*80.))))*step(d.y,-.004)*(1.-smoothstep(.02,.11+.04*drHash(vec2(pk,float(i*2+j))),-d.y));
      float head=1.-smoothstep(.0058,.0058+max(px,.0008),r); c=mix(c,mix(vec3(.050,.040,.035),vec3(.15,.13,.11),smoothstep(.004,-.004,d.x+d.y)*smoothstep(.0058,.0,r)),head*smoothstep(.012,.004,px)); } }
  }
  c*=1.-.16*smoothstep(uDoorSize.y-.16,uDoorSize.y,p.y)*outer;
  float flat_=smoothstep(.6,.9,abs(n.z));
  float onBoard=outer>.5?1.:smoothstep(-.050,-.0465,p.z);
  return c*(1.-.56*flat_*onBoard*drContact(p.xy,step(.5,outer)));
}

`;function uo(e,t,o,r,s=null,l={}){let f=vo[e.id],[u,p]=xo(e),y=ao[e.id],h=(L,z,b,v)=>({value:new Ne(L,z,b,v)}),c=new Fe({name:o?"door "+e.id+" still":e.paint}),x={uDoorAt:h(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Me(u,p)},uDoorLight:h(f.light.a,f.light.y,f.light.w,f.light.tall),uDoorHand:h(...f.hand,f.ring?1:0,f.ledge),uDoorStop:{value:at.value?.stop?.0362:0},uDoorStraps:{value:new Me(...f.straps)},uDoorLedges:{value:new Me(...f.ledges||f.straps)},uDoorCuts:{value:new Ne(...f.planks.slice(0,4).map((L,z)=>f.planks.slice(0,z+1).reduce((b,v)=>b+v,0)))},uDoorPale:{value:new j(...f.pale)},uDoorDeep:{value:new j(...f.deep)},uDoorLamp:{value:new j(y.x,y.y,y.z)},uDoorMoves:r,uLanternOn:it,uDoorHome:{value:new ue},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...l};c.onBeforeCompile=L=>{s&&(s.updateWorldMatrix(!0,!1),x.uDoorHome.value.copy(s.matrixWorld).invert()),Object.assign(L.uniforms,x,{uWoodTile:ke,uGlazeHour:Qe}),L.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+L.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${Ja}.?0.:own<${en}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),L.fragmentShader=st+Ge+Ar+li+L.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      #ifdef DR_SEE
      bool drRoomPane=vDoor.z>3.5&&vDoor.z<4.5&&vDoorP.z<-.02;
      #ifdef DR_GLASS
      if(!drRoomPane) discard;
      #else
      if(drRoomPane||vDoor.z<2.5&&vDoor.w<79.&&drLight(vDoorP.xy)<-.0005) discard;
      #endif
      #endif
      #if defined(DR_SEE)||defined(DR_PORT)
      if(vDoorP.z>-.025&&vDoorP.z+vDoorEye.z*uDoorAt.w<-.02&&vDoor.w<79.&&drLight(vDoorP.xy)<.012) discard;
      #endif
      #ifdef DR_PORT
      bool drPortPane=uPortOn>.5&&vDoor.z>3.5&&vDoor.z<4.5&&vDoorP.z<-.02; vec3 drPortC=vec3(0.);
      if(vDoor.z<2.5&&vDoor.w<79.&&drLight(vDoorP.xy)<-.0005) discard;
      if(drPortPane){ vec4 g_=drGlass(vDoor.xy,drE); vec3 d_=normalize(vDoorWorld-cameraPosition); d_.y=min(d_.y,.98*max(abs(d_.x),abs(d_.z))); drPortC=mix(textureCube(uPortView,d_).rgb,g_.rgb,g_.a); }
      #endif
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},c.customProgramCacheKey=()=>"the doors",t(c);let a=c.onBeforeCompile,i=c.customProgramCacheKey.bind(c);return c.onBeforeCompile=(L,z)=>{a(L,z),L.fragmentShader=L.fragmentShader.replace("#include <opaque_fragment>",`
      {
        bool sill=vDoor.w>69.5&&vDoor.w<70.5;
        float roomSide=(sill?1.-smoothstep(-.040,-.012,vDoorP.z):vDoor.w>79.?0.:1.-smoothstep(-.044,-.012,vDoorP.z))*(1.-smoothstep(.10,.75,uDoorMoves.x));
        vec3 room=diffuseColor.rgb*vec3(.985,.985,.945)*(.86+.26*drN.y+.10*abs(drN.z)-.10*drN.x);
        if(sill)room*=vec3(.60,.52,.44)*mix(1.,.42,smoothstep(-.092,-.046,vDoorP.z));
        float sun=1.-roomSide, day=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
        outgoingLight=mix(outgoingLight,room,roomSide);

        if(drShine>.01){ vec3 ray=reflect(-drE,drN); float strip=smoothstep(.10,.55,ray.y)*(1.-smoothstep(.62,.95,ray.y)), graze=pow(1.-clamp(abs(dot(drN,drE)),0.,1.),3.);
          vec3 spark=mix(vec3(.95,.62,.30),mix(vec3(.50,.62,.74)*(1.-.7*uLanternOn),vec3(1.15,.92,.62),day),sun);
          outgoingLight+=drShine*spark*(.105*strip+.10*graze+.30*pow(max(0.,dot(ray,normalize(vec3(.169,.242,.955)))),18.)*mix(.35,1.,day)); }

        vec3 drP=vec3(uDoorAt.xy+vDoorP.xy,uDoorAt.z+vDoorP.z*sign(uDoorAt.w)), drNw=vec3(drN.xy,drN.z*sign(uDoorAt.w)), drLamp=uDoorAt.w<0.?porchLight(drP,drNw,length(vDoorEye)):frontLight(drP,drNw,length(vDoorEye));
        outgoingLight+=diffuseColor.rgb*drLamp*(vDoor.w>79.?.6:uDoorAt.w<0.?1.9:2.6)*sun*(1.-.8*uDoorMoves.x);
        if(drShine>.01){ vec3 drTo=lampAt(step(0.,uDoorAt.w))-drP, drEw=vec3(drE.xy,drE.z*sign(uDoorAt.w)); float drR=length(drTo);
          float drGlint=pow(max(0.,dot(reflect(-drEw,drNw),drTo/drR)),22.)/(1.+5.5*drR*drR);
          outgoingLight+=drShine*vec3(1.,.66,.32)*1.6*drGlint*uLanternOn*sun*(1.-.8*uDoorMoves.x); }
        outgoingLight=mix(outgoingLight,diffuseColor.rgb*mix(1.,.86+.16*day,step(vDoor.w,79.)),drLit);
      }
      #include <opaque_fragment>`)},c.customProgramCacheKey=()=>i()+"-doors",Bt(c,.744,"(1.-smoothstep(.45,.95,uDoorMoves.x))*smoothstep(-.030,-.012,vDoorP.z)","(uDoorHome*vec4(vDoorWorld,1.))"),c}function ci(e,t,o,r){let s=o.getAttribute("made"),l=o.getAttribute("position"),f=o.index.array,u=[],p=i=>Math.abs(s.getZ(i)-ho.pane)<.5&&(l.getZ(i)-t.hinge[1])*t.side<-.02;for(let i=0;i<f.length;i+=3)p(f[i])&&p(f[i+1])&&p(f[i+2])&&u.push(f[i],f[i+1],f[i+2]);let y=new we,h=new Map,c=[];for(let i of u)h.has(i)||(h.set(i,c.length),c.push(i));for(let[i,L]of Object.entries(o.attributes)){let z=L.itemSize,b=new L.array.constructor(c.length*z);c.forEach((v,g)=>{for(let n=0;n<z;n++)b[g*z+n]=L.array[v*z+n]}),y.setAttribute(i,new fe(b,z,L.normalized))}y.setIndex(u.map(i=>h.get(i))),y.computeBoundingBox(),y.computeBoundingSphere(),e.material.defines={...e.material.defines,DR_SEE:""},r.defines={...r.defines,DR_SEE:"",DR_GLASS:""},r.transparent=!0,r.depthWrite=!1,r.name="the front door's glass, from the room";let x=r.onBeforeCompile;r.onBeforeCompile=(i,L)=>{x(i,L),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
      gl_FragColor=drGlass(vDoor.xy,drE);`)};let a=new he(y,r);return a.name="IQ_door_front_glass",a.renderOrder=2,Object.assign(a.userData,{keepPainted:!0,doorHardware:!0}),e.add(a),e.userData.glass=a,a}function fi(e,t,o,r){let s=o.getAttribute("made"),l=o.getAttribute("position"),f=[0,0,0],u=0,p=-1/0;for(let a=0;a<l.count;a++)Math.abs(s.getZ(a)-ho.pane)<.5&&(l.getZ(a)-t.hinge[1])*t.side>-.02&&(f[0]+=l.getX(a),f[1]+=l.getY(a),p=Math.max(p,l.getZ(a)*t.side),u++);if(!u)return null;let y=Xa(e,[f[0]/u,f[1]/u,p*t.side],t.side,r),h=e.material,c=h.onBeforeCompile,x=h.customProgramCacheKey.bind(h);return h.defines={...h.defines,DR_PORT:""},h.onBeforeCompile=(a,i)=>{c(a,i),Object.assign(a.uniforms,{uPortView:y.view,uPortOn:y.on}),a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
      #ifdef DR_PORT
      gl_FragDepth=gl_FragCoord.z;
      if(drPortPane){ gl_FragColor=vec4(drPortC,1.); vec4 c_=projectionMatrix*viewMatrix*vec4(cameraPosition+normalize(vDoorWorld-cameraPosition)*12.,1.); gl_FragDepth=clamp(c_.z/c_.w*.5+.5,0.,1.); }
      #endif`)},h.customProgramCacheKey=()=>x()+"-port",e.userData.port=y,y}function mi(e,t,o,r,s={}){let l={value:new j},f=ii(t),u=si(t);e.geometry.dispose(),e.geometry=f.geometry,e.material=uo(t,o,!1,l,r,s);let p=new he(u.geometry,uo(t,o,!0,l,r,s));p.name="IQ_door_"+t.id;for(let[y,h]of[[e,f.lod],[p,u.lod]])Object.assign(y.userData,{lod:h,houseWarp:!0,keepPainted:!0,basic:y.material,doorMoves:l.value,doorHardware:y!==e}),y.receiveShadow=!0;return e.userData.beside=p,r.add(p),t.id==="front"&&Ht.front&&(s.portSize?fi(e,t,f.geometry,s.portSize):ci(e,t,f.geometry,uo(t,o,!1,l,r,s))),[e,p]}var ui=e=>e!==0&&(e&1)===0,rn=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,an=(e,t,o)=>(e===4||e===6)&&t.length===(e-2)*3&&o.startsWith(t.join()+",");function nn(e,t,o,r,s,l){if(e.getY(t+o-1)===e.getY(t)&&e.getX(t+o-1)===e.getX(t))return 0;let f=r+Math.min(e.getY(t),e.getY(t+1))*l.y-s;if(!(f>.05&&f<.8))return 0;for(let u=t;u<t+2;u++)e.setY(u,e.getY(u)-(f+.02)/l.y);return f}function sn(e,t,o,r,s){let l=1/0,f=-1/0;for(let p=t;p<t+o;p++){let y=e.getY(p);y<l&&(l=y),y>f&&(f=y)}let u=r+l*s;return u>.03&&u<1&&(f-l)*s>.02?u+.02:0}function ln(e,t,o,r,s){if(!(r>.05&&r<1))return 0;let l=1/0,f=-1/0;for(let u=t;u<t+o;u++){let p=e.getY(u);p<l&&(l=p),p>f&&(f=p)}if(r+l*s>.06||(f-l)*s<.02)return 0;for(let u=t;u<t+o;u++)e.setY(u,e.getY(u)+r/s);return r}function cn(e,t,o){let r=s=>Math.max(-32767,Math.min(32767,Math.round(s)));for(let s=0;s<t.length;s++){let l=3*(t[s]+o[s]-2),f=l+3,u=l-6,p=l-3,y=0,h=0;for(let x=0;x<3;x++){let a=e[l+x]+e[f+x]-e[u+x]-e[p+x],i=e[f+x]-e[l+x];y+=a*a/4,h+=i*i}let c=Math.min(.8,.9*Math.sqrt(h)/Math.max(1,Math.sqrt(y)));for(let x=0;x<3;x++){let a=(e[l+x]+e[f+x])/2,i=a+c*(a-(e[u+x]+e[p+x])/2),L=.03*(e[f+x]-e[l+x]);e[l+x]=r(i-L),e[f+x]=r(i+L)}}}var di=.27,pi=.23,go=.22;function fn(e,t,o,r){let s=0,l=[0,0,0,0];for(let f=o;f<r;){if(!ui(t[f*4+3])){f++;continue}let u=f*3;f+=8;let p=0,y=0,h=!1,c=0,x=0,a=0,i=0,L=0,z=0;for(let m=0;m<4;m++){let d=u+m*6,w=e[d+3]-e[d],_=e[d+4]-e[d+1],S=e[d+5]-e[d+2],M=(e[d]+e[d+3])/2,P=(e[d+1]+e[d+4])/2,k=(e[d+2]+e[d+5])/2;l[m]=Math.sqrt(w*w+_*_+S*S),l[m]>y&&(y=l[m]),m&&(p+=Math.sqrt((M-i)**2+(P-L)**2+(k-z)**2),w*c+_*x+S*a<0&&(h=!0)),c=w,x=_,a=S,i=M,L=P,z=k}if(!p||!h&&y<=di*p&&l[3]<=go*1.6*y)continue;s++;let b=Math.min(1,pi*p/y),v=0,g=0,n=0;for(let m=0;m<4;m++){let d=u+m*6,w=(e[d+3]-e[d])*v+(e[d+4]-e[d+1])*g+(e[d+5]-e[d+2])*n<0?-1:1,_=w*.5*b*(m===3&&l[3]>go*y?go*y/l[3]:1);for(let S=0;S<3;S++){let M=(e[d+S]+e[d+S+3])/2,P=_*(e[d+S+3]-e[d+S]);e[d+S]=Math.round(M-P),e[d+S+3]=Math.round(M+P)}v=e[d+3]-e[d],g=e[d+4]-e[d+1],n=e[d+5]-e[d+2]}}return s}async function mn(e,t,o,r){let s=new Uint32Array(e.count+1),l=new Uint16Array(e.count),f=0;for(let u=0;u<e.count;u++){u&&!(u&16383)&&await r();let p=e.getX(u);s[u+1]=s[u]+p,l[u]=Math.round(t.getX(u)*65535),(!o||l[u]<32768||l[u]===65535)&&(f+=p)}return{fileStart:s,bph:l,capacity:f}}function _o(e){let t=e.position,o=e.color,r=e._height4;return!(Object.keys(e).length!==3||!t?.normalized||!o?.normalized||!r?.normalized||t.itemSize!==3||o.itemSize!==3||r.itemSize!==4||t.data?.stride!==4||o.data?.stride!==4||t.offset||o.offset||r.isInterleavedBufferAttribute||t.count!==o.count||t.count!==r.count||!(t.array instanceof Int16Array&&o.array instanceof Uint8Array&&r.array instanceof Uint8Array))}async function un(e,t,o,r,s=!1){let l=e.position,f=e.color,u=e._height4;if(!_o(e))return null;let p=l.array,y=f.array,h=u.array,c=t.length-1,x=t[c],a=s||x===l.count,i=a?p:new Int16Array(3*x),L=a?y:new Uint8Array(4*x);function z(b,v){let g=3*t[b],n=4*t[b];for(let m=b;m<v;m++){let d=4*t[m+1];for(let w=4*o[m];n<d;w+=4)i[g++]=p[w],i[g++]=p[w+1],i[g++]=p[w+2],L[n++]=y[w],L[n++]=y[w+1],L[n++]=y[w+2],L[n++]=h[w]}}for(let b=0;b<c;b+=8192)b&&await r(),z(b,Math.min(b+8192,c));return{position:new fe(i.subarray(0,3*x),3,!0),rgb:L.subarray(0,4*x),paint:yo(L)}}function yo(e){return(t,o,r)=>{let s=new Dt(e.subarray(4*o,4*r),4);t.setAttribute("color",new rt(s,3,0,!0)),t.setAttribute("_height4",new rt(s,1,3,!0))}}async function hi({o:e,mat:t,name:o,table:r,meshes:s,homeInverse:l,groundY:f,ground:u,footprint:p,half:y,maxWidth:h,knobs:c,rootQuant:x,windify:a,breathe:i,expanded:L,lay:z=null}){let b=e.geometry,v=r.geometry||r.children[0]?.geometry;sa({type:"stage",stage:"expanding"});let g=performance.now(),n=vi(e,r,{homeInverse:l,groundY:f,ground:u,footprint:p,half:y,maxWidth:h,breathe:i}),m=z&&gi(n.attrs)&&await z(n).catch(D=>(console.warn("the meadow off the thread",D),null))||(bi(n)?null:await xi(n));if(!m)throw new Error("the meadow's streams went to its worker and did not come back");let{nb:d,nv:w,v:_,patterns:S,streams:M,packed:P,chunks:k,rq:E}=m;x.c.value.set(...E.c),x.h.value.set(...E.h);for(let D of k)D.cells.knobs=c;let W=(D,N,R)=>D.isInterleavedBufferAttribute?new rt(D.data,D.itemSize,D.offset+N*D.data.stride,D.normalized):new fe(D.array.subarray(N*D.itemSize,R*D.itemSize),D.itemSize,D.normalized);r.removeFromParent(),v.dispose(),L(),console.info(`meadow repack: ${d} blades, ${_+" of "+w+(y?" verts (phone: half the blades)":" verts")}, ${S} patterns, ${k.length} sub-chunks (uint16) expanded in ${(performance.now()-g).toFixed(0)} ms${m.off?" (off the thread)":""}`),e.updateWorldMatrix(!0,!1);let T=new j;e.matrixWorld.decompose(new j,new ro,T),t.vertexColors=!0,t.needsUpdate=!0,a(t,"blade",!0,T.toArray(),!0,!0,!0);let A=[];k.forEach((D,N)=>{let R=new we;for(let[q,O]of Object.entries(M))R.setAttribute(q,W(O,D.vA,D.vB));P&&P.paint(R,D.vA,D.vB),R.setIndex(new fe(D.index,1)),D.index=null;let C=new Xe;C.min.set(...D.min).divide(e.scale),C.max.set(...D.max).divide(e.scale),R.boundingBox=C,R.boundingSphere=C.getBoundingSphere(new Yo),R.userData=b.userData;let H;N===0?(H=e,e.geometry=R):(H=new he(R,e.material),H.name=e.name+"_c"+N,H.userData=e.userData,H.castShadow=e.castShadow,H.receiveShadow=e.receiveShadow,e.parent.add(H),H.position.copy(e.position),H.quaternion.copy(e.quaternion),H.scale.copy(e.scale),s.push(H)),A.push(H),ma.push({mesh:H,c:D})}),b.dispose(),console.info(`blades: ${A.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:o,cast:!1,receive:!0,response:"meadow"}}function vi(e,t,o){let r=e.geometry,s=t.geometry||t.children[0]?.geometry,l={root:s.attributes.position,col:s.attributes.color||null,ph:s.attributes._phase,cnt:s.attributes._count,pat:s.attributes._pattern};t.updateWorldMatrix(!0,!1);let f=(t.geometry?t:t.children[0]).matrixWorld;return{attrs:{...r.attributes},patterns:r.userData?.patterns||[],tex:s.userData||{},T:l,TM:f,scale:e.scale,...o}}async function xi({attrs:e,patterns:t,tex:o,T:r,TM:s,scale:l,homeInverse:f,groundY:u,ground:p,footprint:y,half:h,maxWidth:c,breathe:x}){let a={attributes:e},i=new j,L=!!a.attributes.color,z=r.root.count,b=a.attributes.position.count,v={scale:l},g=Uint16Array.from({length:z},(B,F)=>r.pat.getX(F)),n=t.map(B=>B.join()===It),m=t.map(B=>B.length/3),d=t.map(B=>B.join()===It?h?da:ua:B),w=fa(a,v.scale,f,p,y),_=h,{fileStart:S,bph:M,capacity:P}=await mn(r.cnt,r.ph,_,x),k=new Int16Array(P*4),E=L?null:new Uint8Array(P*3),W=new Uint16Array(P),T=0,A=t.map(B=>an(Math.max(...B)+1,B,It)),D=[],N=[],R=new Uint32Array(z+1),C=new Float32Array(z*3);for(let B=0;B<z;B++){(B&16383)===0&&B&&await x({type:"stage",stage:"expanding",frac:.6*B/z});let F=Math.round(r.root.getX(B)*32767),K=Math.round(r.root.getY(B)*32767),de=Math.round(r.root.getZ(B)*32767);i.set(F,K,de).divideScalar(32767).applyMatrix4(s),C[B*3]=i.x,C[B*3+1]=i.y,C[B*3+2]=i.z;let ie=S[B+1]-S[B],se=M[B];if(R[B]=T,M[B]=se===65535?0:se,_&&M[B]>=va)continue;let Q=w(i.x,i.y,i.z,S[B],ie,M[B]/65535),U=Q?ie:_?0:ie&1;if(!U)continue;let V=Q?ca(i.x,i.y,i.z,f,u,a.attributes.position,S[B],v.scale):0;Q&&!A[g[B]]&&(V-=sn(a.attributes.position,S[B],ie,i.y+V-u(i.x,i.z),v.scale.y)),Q&&A[g[B]]&&(D.push(T),N.push(ie),nn(a.attributes.position,S[B],ie,i.y,u(i.x,i.z),v.scale)),Q&&(V-=ln(a.attributes.position,S[B],ie,i.y+V-u(i.x,i.z),v.scale.y));let X=K+Math.round(V*(32767/s.elements[5])),_e=rn(Q,ie===8&&n[g[B]]);for(let pe=0;pe<U;pe++){let ye=(T+pe)*4;k[ye]=F,k[ye+1]=X,k[ye+2]=de,k[ye+3]=_e,W[T+pe]=se}if(E){let pe=Math.round(r.col.getX(B)*255),ye=Math.round(r.col.getY(B)*255),zt=Math.round(r.col.getZ(B)*255);for(let Re=0;Re<U;Re++)E[(T+Re)*3]=pe,E[(T+Re)*3+1]=ye,E[(T+Re)*3+2]=zt}T+=U}R[z]=T,S[z]!==b&&console.warn("meadow repack: vertex count mismatch",S[z],b);let H=B=>R[B+1]>R[B]&&k[R[B]*4+3]!==0,q={};{let B=new j,F=new ro,K=new j;s.decompose(B,F,K),Math.abs(F.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),q.c=B.toArray(),q.h=K.toArray()}a.attributes._height&&!a.attributes._height4&&(a.attributes._height4=a.attributes._height,delete a.attributes._height);let O={},I=B=>{let F=B.isInterleavedBufferAttribute?B.data.array:B.array,K=B.itemSize,de=B.isInterleavedBufferAttribute?B.data.stride:K,ie=B.isInterleavedBufferAttribute?B.offset:0,se=new F.constructor(T*K);for(let Q=0;Q<z;Q++){let U=R[Q+1]-R[Q];if(!U)continue;let V=R[Q]*K,X=S[Q]*de+ie;for(let _e=0;_e<U;_e++,V+=K,X+=de)for(let pe=0;pe<K;pe++)se[V+pe]=F[X+pe]}return new fe(se,K,B.normalized)},G=await un(a.attributes,R,S,x,!_);if(G){O.position=G.position,cn(G.position.array,D,N);for(let B=0;B<z;B+=32768)fn(G.position.array,k,R[B],R[Math.min(z,B+32768)]),await x()}else for(let[B,F]of Object.entries(a.attributes))O[B]=T<b?I(F):F;_&&await x(),O._root3q=new fe(k.subarray(0,T*4),4,!0),O._phase=new fe(W.subarray(0,T),1,!0),E&&(O.color=new fe(E.subarray(0,T*3),3,!0));let J=pa(O,R,v.scale,s,c,null),ae=o.bladeChunks&&o.bladeChunks.length?o.bladeChunks:[{bladeStart:0,bladeCount:z}],ee=(B,F)=>i.set(B[F],B[F+1],B[F+2]).divideScalar(32767).applyMatrix4(s).toArray().map(Math.fround),Y=(B,F,K)=>{if(!B.runs)return te(F,K);let de=Math.ceil(B.bladeCount/4),ie=B.runs.slice(Math.floor((F-B.bladeStart)/de),Math.ceil((K-B.bladeStart)/de)),se=ie.map(U=>ee(U,0)),Q=ie.map(U=>ee(U,3));return{min:[0,1,2].map(U=>Math.min(...se.map(V=>V[U]))),max:[0,1,2].map(U=>Math.max(...Q.map(V=>V[U])))}};function te(B,F){let K=1/0,de=1/0,ie=1/0,se=-1/0,Q=-1/0,U=-1/0;for(let V=B*3;V<F*3;V+=3){let X=C[V],_e=C[V+1],pe=C[V+2];K=Math.min(K,X),de=Math.min(de,_e),ie=Math.min(ie,pe),se=Math.max(se,X),Q=Math.max(Q,_e),U=Math.max(U,pe)}return{min:[K,de,ie],max:[se,Q,U]}}let De=[];for(let B=0;B<ae.length;B++){let F=ae[B],K=F.bladeStart+F.bladeCount,{min:de,max:ie}=Y(F,F.bladeStart,K),se=F.max?[0,1,2].map(X=>Math.max(F.max[X]-ie[X],de[X]-F.min[X],0)):[1,1,1],Q=Math.ceil(F.bladeCount/4),U=_?R:S,V=F.bladeStart;for(;V<K;){let X=V,_e=0;for(;X<K&&X-V<Q;){let oe=U[X+1]-U[X];if(_e+oe>65535)break;_e+=oe,X++}X===V&&(X=V+1);let pe=1048576,ye=J(V,X),{tileOf:zt}=ye,Re=new Float64Array(X-V),$e=0,to=0,Po=0;for(let oe=V;oe<X;oe++)H(oe)&&(Re[$e++]=(zt[oe-V]*65536+M[oe])*pe+(oe-V),to+=m[g[oe]]||0,Po+=d[g[oe]]?.length||0);Re.subarray(0,$e).sort();let oo=new Uint16Array(to*3+Po),Lo=new Float32Array($e),Do=new Uint32Array($e),Eo=new Uint32Array($e),Ao=to*3,To=R[V],zn=R[X],No=0,Wo=0,Ro=Ao;ye.first=new Uint32Array(ye.groups[0].length+1).fill($e),delete ye.tileOf;for(let oe=0;oe<$e;oe++){let ft=V+Re[oe]%pe,Mn=M[ft];for(;Wo<=zt[ft-V];)ye.first[Wo++]=oe;let Ho=t[g[ft]],Oo=R[ft]-To;for(let Ke=0;Ke<Ho.length;Ke++)oo[No++]=Oo+Ho[Ke];Lo[oe]=Math.fround(Mn/65535),Do[oe]=No;let qo=d[g[ft]];for(let Ke=0;Ke<qo.length;Ke++)oo[Ro++]=Oo+qo[Ke];Eo[oe]=Ro}let{min:Bo,max:Co}=Y(F,V,X);for(let oe=0;oe<3;oe++)Bo[oe]-=se[oe],Co[oe]+=se[oe];De.push({vA:To,vB:zn,index:oo,min:Bo,max:Co,lodR1:Lo,lodEnd:Do,slimEnd:Eo,whole:Ao,cells:ye}),V=X}await x({type:"stage",stage:"expanding",frac:.6+.4*(B+1)/ae.length})}return{nb:z,nv:b,v:T,patterns:t.length,streams:O,packed:G,chunks:De,rq:q}}var gi=e=>_o(Object.fromEntries(Object.entries(e).map(([t,o])=>[t==="_height"&&!e._height4?"_height4":t,o]))),_i=e=>[...Object.values(e.attrs),...Object.values(e.T)].filter(Boolean).map(t=>t.array),yi=e=>[...new Set(_i(e).map(t=>t.buffer))],wi=(e,t)=>{e.attrs=yt(t.attrs,wo),e.T=yt(t.T,wo)},bi=e=>[...Object.values(e.attrs),...Object.values(e.T)].some(t=>t&&!(t.isInterleavedBufferAttribute?t.data.array:t.array).byteLength),dn=e=>e&&(e.isInterleavedBufferAttribute?{i:1,array:e.data.array,stride:e.data.stride,itemSize:e.itemSize,offset:e.offset,normalized:e.normalized}:{array:e.array,itemSize:e.itemSize,normalized:e.normalized}),wo=e=>e&&(e.i?new rt(new Dt(e.array,e.stride),e.itemSize,e.offset,e.normalized):new fe(e.array,e.itemSize,e.normalized)),yt=(e,t)=>Object.fromEntries(Object.entries(e).map(([o,r])=>[o,t(r)]));function Si({attrs:e,patterns:t,tex:o,T:r,TM:s,scale:l,homeInverse:f,ground:u,footprint:p,half:y,maxWidth:h},c){let x=u?.tex?.image,a=u?.uniforms.uGroundBox.value;return{attrs:yt(e,dn),patterns:t,tex:o,T:yt(r,dn),TM:s.elements.slice(),scale:l.toArray(),homeInverse:f?Array.from(f):null,grid:c,ground:x?.data?{image:{data:x.data,width:x.width,height:x.height},box:[a.x,a.y,a.z,a.w]}:null,footprint:p,half:y,maxWidth:h}}function zi(e){let t=(o,r)=>new Xe(new j(o[r],o[r+1],o[r+2]),new j(o[r+3],o[r+4],o[r+5]));for(let o of e.chunks)o.cells.groups=o.cells.groups.map(r=>Array.from({length:r.length/6},(s,l)=>t(r,6*l)));return{...e,streams:yt(e.streams,wo),packed:{paint:yo(e.packed.rgb)},off:!0}}var Mi=`

bool woBox(vec3 p){ return p.x>3.62&&p.x<5.72&&p.y>.50&&p.y<1.115&&(p.z<-7.8255||p.z<-7.766&&(p.y<.857||p.x>3.74&&p.x<5.593)); }

bool woPost(vec3 p){ return p.y>.82&&p.z<-8.155&&abs(p.x-4.665)>.945&&woBox(p); }
vec2 woRound(vec3 p){ return vec2(p.x+sign(p.x-4.665)*(p.z+8.212),p.y-6.57); }
bool woEnd(vec3 p){ vec3 n=cross(dFdx(p),dFdy(p)); return p.y>.82&&abs(p.x-4.665)>.94&&woBox(p)&&abs(n.x)>.55*length(n); }
float woHash(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float woNoise(vec2 p){ vec2 i=floor(p),u=fract(p); u=u*u*(3.-2.*u); return mix(mix(woHash(i),woHash(i+vec2(1.,0.)),u.x),mix(woHash(i+vec2(0.,1.)),woHash(i+1.),u.x),u.y); }
vec3 wornOak(vec3 crisp,vec3 soft,vec2 uv,vec3 p,vec3 n){
  float px=length(fwidth(p)), near=1.-smoothstep(.003,.014,px);
  vec3 c=mix(soft,crisp,.34);

  bool box=woBox(p), end=woEnd(p), knee=box&&p.y<.82, post=woPost(p); float seam=0.;
  if(box){
    float cut=knee?floor(p.x*2.)*.37:step(.957,p.y)*.61+step(1.080,p.y)*.23; uv=(knee?vec2(p.y-.55*p.z,p.x+.35*p.z):post||end?woRound(p)+vec2(cut*7.,0.):vec2(p.x+cut*7.,p.y+.8*p.z))/3.+cut;
    c=mix(vec3(.072,.041,.025),mix(soft,crisp,.12),knee||end?0.:p.y>.82?.55*smoothstep(.945,.80,abs(p.x-4.665)):.55);
    float fine=1.-smoothstep(.0008,.0030,px), pore=woNoise(vec2(uv.x*96.,uv.y*2700.)), ring=woNoise(vec2(uv.x*7.,uv.y*330.+2.*woNoise(uv*vec2(9.,24.))));
    c*=(.86+.30*ring)*(1.-.42*fine*smoothstep(.60,.86,pore));
    if(!knee){ float d=abs(p.y-.957); seam=1.-smoothstep(.0012,.0026+px,d); c*=1.+.30*fine*(1.-smoothstep(.001,.004,abs(p.y-.9525))); }
  }
  float wash=woNoise(uv*vec2(5.,21.)+3.), bristle=woNoise(vec2(uv.x*17.+wash,uv.y*190.)), hair=woNoise(vec2(uv.x*46.,uv.y*620.));
  float grey=dot(c,vec3(.30,.59,.11));
  c=mix(c*vec3(1.24,1.03,.84),vec3(grey)*vec3(1.42,1.34,1.22),.55*smoothstep(.46,.80,wash*.72+bristle*.28));
  c*=.80+.34*bristle+.12*(hair-.5)*near;
  c*=1.-.46*near*smoothstep(.80,.90,bristle)*smoothstep(.40,.62,woNoise(vec2(uv.x*9.,uv.y*190.+7.)));
  c*=1.+.34*smoothstep(.45,.95,n.y);
  c*=1.-.72*seam;

  if(p.x>3.62&&p.x<5.72&&p.y>.82&&p.y<1.115&&(end||p.z<-7.95)){
    float foot=smoothstep(.98,.85,p.y); c*=mix(vec3(1.),vec3(.70,.73,.66),foot*(.55+.45*woNoise(vec2(p.x*7.,p.y*16.))));
    c*=1.-.34*smoothstep(1.00,1.075,p.y)*(1.-smoothstep(1.075,1.082,p.y)); c*=1.+.42*smoothstep(1.080,1.086,p.y)*woNoise(vec2(p.x*24.,2.));
  }

  if(box&&!end&&p.y>.82&&p.z>=-7.95){
    float pull=woNoise(vec2(p.x*5.,1.7))*.6+woNoise(vec2(p.x*19.,4.1))*.4, edge=1.088-.034*pull, rub=smoothstep(edge-.0012-px*.7,edge+.0012+px*.7,p.y);
    c*=mix(vec3(1.18,1.16,1.12),vec3(2.35,2.20,1.95),rub); c*=1.+.30*rub*smoothstep(1.103,1.105+px,p.y);
  }
  return c;
}`,ki=`




vec2 rearGrain(vec3 p,out vec2 cut){
  cut=vec2(.073,1.);
  float pitch=0., at=0.;
  if(p.y>2.40&&p.y<2.66&&abs(p.x-1.466)<.83&&p.z> -8.272){ pitch=.165; at=(p.x-1.466)/pitch; cut.x=.18; }
  if(pitch==0.){
    vec2 grain=p.xy+vec2(.6,.34)*p.z;
    return p.y<2.25&&abs(p.x-1.466)<.69||p.y<.812&&p.x>3.5?grain.yx:grain;
  }
  float n=floor(at), edge=(.5-abs(at-n-.5))*pitch, foot=fwidth(p.x)+1e-5;
  cut.y=(1.-.62*(1.-smoothstep(.0010,.0030+foot,edge))/(1.+foot*180.))*(1.+.17*(1.-smoothstep(.003,.0085,abs(edge-.0065)))*step(foot,.006));
  return vec2(p.z+.27*n,p.x+.41*n);
}
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function Pi(e,t,o,r,s,l=null,f=!1){e.onBeforeCompile=u=>{Object.assign(u.uniforms,{uGardenSun:t,uGardenLive:s,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),f&&(u.uniforms.uTimber=Br(),u.uniforms.uWoodTile=ke,u.uniforms.uLanternOn=it,u.vertexShader=`varying vec3 vPlank;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),u.fragmentShader=`uniform mat4 modelMatrix;
`+st+Cr+ki+Mi+Ge+na+fr+`varying vec3 vPlank;
`+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(shutterAt(vPlank)){ diffuseColor.rgb=shutterPaint(diffuseColor.rgb,vPlank,vGardenNormal);
        }else if(vPlank.z < -7.5 && vPlank.y>.26){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
          vec2 pull=along;
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))pull=woBox(vPlank)&&vPlank.y>.82&&(vPlank.z<-8.155||woEnd(vPlank))?woRound(vPlank):vMapUv*3.;
          #endif

          { float px=length(fwidth(vPlank)); vec4 t=textureLod(uWoodTile,vec2(pull.x/2.2,pull.y/.55)+.37,log2(max(px*float(textureSize(uWoodTile,0).x)/.55,1.))); vec3 f=t.rgb+.22*(t.a-.5); float k=px/.030;
            diffuseColor.rgb*=vec3(.86,.82,.79)*mix(vec3(1.),vec3(.66,.60,.58),woodCoat(f.g,k,.34))*mix(vec3(1.),vec3(1.28,1.24,1.17),woodCoat(f.b,k,.22)); }
        }`)),f&&(u.uniforms.uGardenBrush=Wt()),l&&(u.uniforms.uSillFlowerDetail={value:l},u.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),u.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+u.fragmentShader),u.vertexShader=u.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),u.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+u.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),u.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+r+u.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uGardenSun,uGardenLive));
      float facing=sceneFacing(vGardenNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uGardenLive);
      outgoingLight=diffuseColor.rgb*(.72+.60*facing*visibility)*sceneShadowContrast(facing*visibility);
      ${f?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${l?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v924-"+!!l+"-"+f}function Li(e,t,o,r=[],s=!1,l=!0){let f=(_,S,M)=>new e.Vector3(_,S,M),u=[],p=[],y=[],h=null;function c(_,S,M,P){let k=new e.Color(P);for(let E of[_,S,M])u.push(E.x,E.y,E.z),p.push(k.r,k.g,k.b),h?y.push(...h(E)):y.push(0,0,0)}function x(_,S,M,P){let k=S.clone().sub(_).normalize(),E=k.clone().cross(Math.abs(k.z)<.9?f(0,0,1):f(0,1,0)).normalize(),W=k.clone().cross(E),T=A=>E.clone().multiplyScalar(M*Math.cos(A*Math.PI/3)).addScaledVector(W,M*Math.sin(A*Math.PI/3));for(let A=0;A<6;A++){let D=T(A),N=T(A+1),R=_.clone().add(D),C=S.clone().add(D),H=_.clone().add(N),q=S.clone().add(N);c(R,H,C,P),c(H,q,C,P),c(S,C,q,P)}}function a(_){let S=new e.BufferGeometry;S.setAttribute("position",new e.Float32BufferAttribute(u,3)),S.setAttribute("color",new e.Float32BufferAttribute(p,3)),S.computeVertexNormals(),S.computeBoundingBox(),S.computeBoundingSphere();let M=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});S.setAttribute("mill",new e.Float32BufferAttribute(y,3)),M.customProgramCacheKey=()=>"painted-sills",M.onBeforeCompile=k=>{k.uniforms.uWoodTile=ke,k.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),k.fragmentShader=Ge+`varying vec3 vMill;
`+k.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(M),Bt(M);let P=new e.Mesh(S,M);return P.name=_,P.userData.doorHardware=!1,P.userData.houseWarp=!0,P.userData.keepPainted=!0,P.receiveShadow=!0,o.add(P),P}let i=_=>{let S=_.geometry.boundingBox;return S.max.x-S.min.x<S.max.z-S.min.z?"gable":S.min.z>-3.52?"front":"rear"},L=0;function z(_,S,M,{door:P,pair:k,wall:E,underEave:W,sunk:T=0}){let A=S/2,D=M/2,N=P?.092:.066,R=[4601385,11045210,7760717,11835493,5589042];function C(I,G,J,ae,ee,Y,te,De=R){let B=ee/2,F=Math.min(.011,B*.42),K=[[-B,Y],[-B,te-F],[-B+F,te],[B-F,te],[B,te-F],[B,Y]],de=++L*.381;function ie(U){return K.map(([V,X])=>{let _e=I?_(G+V,J+U,X):_(G+U,J+V,X);return _e.boardUV=[U+de,V+X*.46+de*.37,1],_e})}let se=ie((I?-1:1)*ae/2),Q=ie((I?1:-1)*ae/2);h=U=>U.boardUV;for(let U=0;U<5;U++)c(se[U],se[U+1],Q[U],De[U]),c(Q[U],se[U+1],Q[U+1],De[U]),U>0&&U<5&&(c(se[0],se[U],se[U+1],6047541),c(Q[0],Q[U],Q[U+1],7559744));h=null}let H=[3615524,7821113,5325358,8874305,4272676],q=A+(P?.006:-.025),O=2*(q+N);for(let I of[-1,1]){let G=I*(q+N/2);C(!0,G,0,M,N,-.028,.053-T),C(!0,I*(q+.008),0,M,.016,.049,.067,H);for(let J of[D-.072,.082-D])x(_(G,J,.05),_(G,J,.058),.007,5193004)}if(W)E==="front"?(C(!1,0,D+.028,O,.056,-.026,.065),L+=2,C(!1,0,D+.064,O+.056,.022,.008,.094,H)):(L+=3,C(!1,0,D+.069,O+.104,.022,.008,.118,H));else{if(C(!1,0,D+.031,O,.062,-.026,.064),C(!1,0,D+.069,O+.044,.018,-.019,.077,H),C(!1,0,D+.095,O+.106,.034,-.025,P?.16:.108),k&&C(!0,0,0,M,.082,-.012,.063),P||k)return;C(!1,0,D+.117,O+.119,.013,.008,.116,H)}for(let I of[-D*.685,D*.67]){let G=q-.011;x(_(G,I-.042,.071),_(G,I+.042,.071),.012,5784622),x(_(G,I+.028,.071),_(G,I+.043,.071),.013,12095838)}if(E==="front"){C(!1,0,-D-.026,O,.055,-.026,.053);return}C(!1,0,-D-.063,O-.071,.072,-.032,.054,H),C(!1,0,-D-.015,O+.102,.049,-.036,.157),C(!1,0,-D-.047,O+.067,.017,.021,.135,H);for(let I of[-1,1]){let G=I*(A-.053),J=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],ae=te=>J.map(([De,B])=>_(G+te*.025,De-D,B)),ee=ae(-1),Y=ae(1);for(let te=1;te<ee.length;te++)c(ee[te-1],Y[te-1],ee[te],5323305),c(Y[te],Y[te-1],ee[te],6769974),te>1&&(c(ee[0],ee[te-1],ee[te],5654063),c(Y[0],Y[te-1],Y[te],8480330))}}let b={front:"front",rear:"back"};function v(_,S){let M=Et.findIndex(([P,k,E,W,T])=>{let A=_==="gable"?S.z:S.x;return(_==="gable"?(P==="east"||P==="west")&&P==="east"==S.x>1.47:P===b[_])&&A>k-.01&&A<E+.01&&S.y>W&&S.y<T});return M<0?null:pt.value?.[dr(M)+(l?"":"_far")]??null}let g={11:[4601385,9072976,11835493],12:[6642800,9076104,10916995],13:[4864555,9072976,10783328],14:[4075558,9072976,11046498],15:[4601385,9072976,11835493],16:[4864555,8021064,11046498]};function n({pos:_,made:S,index:M}){let P=W=>{let T=f(_[W*3],_[W*3+1],_[W*3+2]);return T.boardUV=[S[W*3],S[W*3+1]*2.2,1],T},k=f(),E=f();h=W=>W.boardUV;for(let W=0;W<M.length;W+=3){let T=P(M[W]),A=P(M[W+1]),D=P(M[W+2]),N=k.subVectors(A,T).cross(E.subVectors(D,T)).normalize(),R=Math.round(S[M[W]*3+2]),[C,H,q]=g[R]??g[11],O=new e.Color(N.y<-.55?C:N.y>.55?q:H);N.y>-.55&&N.y<.55&&O.lerp(new e.Color(C),.35*Math.max(0,-N.y)/.55).lerp(new e.Color(q),.25*Math.max(0,N.y)/.55);let I=h;R===12&&(h=null),c(T,A,D,O.getHex()),h=I}h=null}function m(_,S,M){let P=S/2,k=M/2,E=P-.025-.011;for(let W of[-k*.685,k*.67])x(_(E,W-.042,.03),_(E,W+.042,.03),.012,5784622),x(_(E,W+.028,.03),_(E,W+.043,.03),.013,12095838)}let d=ia({v:f,tri:c,grain:_=>{h=_}}),w={};for(let _ of[...r].sort((S,M)=>i(S).localeCompare(i(M)))){let R=function(O,I,G,J,ae){let ee=G*.5,Y=[[-J,-.003],[-J,ae-.005],[-J*.65,ae],[J*.65,ae],[J,ae-.005],[J,-.003]],te=Y.map(([F,K])=>O?N(I+F,-ee,K):N(-ee,I+F,K)),De=Y.map(([F,K])=>O?N(I+F,ee,K):N(ee,I+F,K)),B=O?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let F=0;F<5;F++)c(te[F],te[F+1],De[F],B[F]),c(De[F],te[F+1],De[F+1],B[F])},S=i(_),M=w[S]??={start:u.length/3,count:0};if(!M.count&&s&&S!=="gable"){S==="front"?d.porch():d.rear();let O=br[S==="front"?0:1];z((I,G,J)=>f((O.x[0]+O.x[1])/2+O.side*I,(O.y[0]+O.y[1])/2+G,O.hinge[1]+O.side*J),O.x[1]-O.x[0],O.y[1]-O.y[0],{door:!0,sunk:S==="rear"?.035:0})}let P=_.geometry.boundingBox,k=P.getCenter(f()),E=P.getSize(f()),W=E.z>E.x,T=W?f(Math.sign(k.x-1.47),0,0):f(0,0,Math.sign(k.z+3.52)),A=f(0,1,0).cross(T),D=Math.max(E.x,E.z),N=(O,I,G)=>k.clone().addScaledVector(A,O).addScaledVector(T,G).setY(k.y+I),C=ur(k,E);x(N(-.038,C.at+.005,.036),N(.022,C.at+.005,.036),.009,6705206),x(N(.018,C.at+.005,.036),N(.03,C.at+.028,.04),.01,11962696),R(!0,0,.94*E.y,.016*D,.026),R(!1,C.at,.91*D,.009*C.size,.02);for(let O of[-1,1])R(!0,O*.452*D,.94*E.y,.012*D,.022),R(!1,O*.462*E.y,.92*D,.008*E.y,.023);let H=S==="rear"&&k.y<2.4&&k.x>3,q=v(S,k);q?(H?k.x<4.666&&n(q):m(N,D,E.y),H||n(q)):H?k.x<4.666&&z((O,I,G)=>N(O-D*.5,I,G),2*D,E.y,{pair:!0}):z(N,D,E.y,{wall:S,underEave:!W&&k.y>2.4}),M.count=u.length/3-M.start}u.length&&(a("window_beads").userData.sashRanges=w)}var{cos:Di,sin:Qt,PI:Ei}=Math,Ai=1.09;function Ti(){let e=cr({lod:!0}),t=[],o=new qe,r=new qe,s=dt(0,0,0),l=(a,i,L)=>o.set(a).lerp(r.set(i),L),f=[{vertex:0,near:0,far:0}],u=0,p=0;function y(a,i,L=1,z=0,b=0,v=0,g=0){let n=e.point(s.set(a.x+u,a.y-p,a.z),i,L);return t.push(Math.round(127*z),Math.round(127*b),v,Math.round(125*Qt(g*19.3))),n}e.grid(3,24,(a,i)=>{y(dt(3.71+1.91*a,Ai+.007*Qt(Ei*i)+.0035*Qt(41*a+4*i)+.003*Di(29*i+23*a),-8.178+.332*i),l(4140828,5915949,Math.min(1,i*1.55)),.62+.17*Qt(31*a+6*i),2*a-1,i,-85,0)},[3,3]);let h=pt.value?.wbox;for(let[a,i]of[[so,0],[5.838,.043]])f.push(e.mark()),u=a-so,p=i,h?wa(e,y,h,pt.value.wbox_far):ya(e,y,l);let c=e.finish("The boxes under the windows");return c.geometry.setAttribute("floret",new Qo(new Int8Array(t),4,!0)),Ni(c,f,e.mark()),c}function Ni(e,t,o){let r=e.geometry,s=r.attributes.position,l=dt(0,0,0),f=dt(0,0,0),{near:u,far:p}=e.userData.lod,y=new ue,h=new ot;for(let i=0;i<t.length;i++){let L=t[i],z=(t[i+1]??o).vertex;L.box=new Xe;for(let b=L.vertex;b<z;b++)L.box.expandByPoint(l.fromBufferAttribute(s,b));L.box.expandByScalar(.1),L.wide=L.box.clone().expandByScalar(.15)}let c=!1,x=!1,a=null;e.onBeforeRender=(i,L,z)=>{if(r.drawRange.start||r.drawRange.count!==1/0||z.isArrayCamera||r.index!==u&&r.index!==p)return;f.setFromMatrixPosition(z.matrixWorld);let b=r.index===u?"near":"far";b==="near"&&t.every(w=>w.box.getCenter(l).applyMatrix4(e.matrixWorld).distanceToSquared(f)>36)&&(b="far",r.setIndex(p),x=!0),y.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse).multiply(e.matrixWorld),h.setFromProjectionMatrix(y);let v=0,g=t.length;a||=ha(new ue);let n=!e.userData.seenThrough?.()&&a.from(l.copy(f).applyMatrix4(y.copy(e.matrixWorld).invert())),m=w=>!h.intersectsBox(w.box)||n&&a.self.hides(w.wide);for(;v<g&&m(t[v]);)v++;for(;g>v+1&&m(t[g-1]);)g--;if(!v&&g===t.length)return;let d=(t[v]??o)[b];r.setDrawRange(d,(t[g]??o)[b]-d),c=!0},e.onAfterRender=()=>{x&&r.setIndex(u),c&&r.setDrawRange(0,1/0),x=c=!1}}function Wi(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.onBeforeCompile=r=>{t(r),r.uniforms.uGardenBrush=Wt(),r.uniforms.uWoodTile=ke,r.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),r.fragmentShader=gr+Ge+`varying vec4 vFloret;
`+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>o()+"-window-box"}var{sin:bt,cos:Ri,PI:pn}=Math,Bi={low:{top:.135,half:.918,from:8.1,pitch:.19666},high:{top:.25,half:.757,from:7.67,pitch:.18},x:1.466,thick:.045,gap:.007,set:.028,ground:-.85};function Ci(e,t,o){let s=[[e-.003,0]];if(o>0)for(let l=0;l<=4;l++){let f=l/4*pn/2;s.push([o-o*bt(f),o-o*Ri(f)])}else s.push([.003,0],[0,.003]);return s.push([0,t-.004],[.004,t],[e-.003,t],[e,t-.003],[e,.003]),s}function Hi(e,t,o,r,s,l,f,u,p,y=6){let h=Ci(s,f,u),c=h.length,x=[];for(let a=0;a<=y;a++){let i=a/y,L=t+(o-t)*i,z=.0024*bt(pn*i)+9e-4*bt(p*3.1)+.0011*(i-.5)*bt(p*5.3);x.push(h.map(([b,v])=>[L,l-v-z*(1-b/s*.4)-.0012*(b/s)*bt(p*7.7),-(r-b)]))}for(let a=0;a<y;a++)for(let i=0;i<c;i++){let L=x[a][i],z=x[a][(i+1)%c],b=x[a+1][(i+1)%c],v=x[a+1][i];e.push(L,z,b,L,b,v)}for(let[a,i]of[[x[0],!0],[x[y],!1]])for(let L=1;L<c-1;L++)e.push(...i?[a[0],a[L+1],a[L]]:[a[0],a[L],a[L+1]])}function wt(e,[t,o,r],[s,l,f]){let u=[t,s],p=[o,l],y=[r,f],h=(x,a,i)=>[u[x],p[a],y[i]],c=[[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],[[0,1,0],[0,1,1],[1,1,1],[1,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]];for(let x of c){let a=x.map(([i,L,z])=>h(i,L,z));e.push(a[0],a[1],a[2],a[0],a[2],a[3])}}function Oi(e,t){let o=[0,1,2].map(r=>e.slice(t).reduce((s,l)=>s+l[r],0)/(e.length-t));for(let r=t;r<e.length;r+=3){let[s,l,f]=[e[r],e[r+1],e[r+2]],u=s.map((h,c)=>l[c]-h),p=s.map((h,c)=>f[c]-h);[u[1]*p[2]-u[2]*p[1],u[2]*p[0]-u[0]*p[2],u[0]*p[1]-u[1]*p[0]].reduce((h,c,x)=>h+c*(s[x]+l[x]+f[x]-3*o[x]),0)<0&&(e[r+1]=f,e[r+2]=l)}}function hn(){let e=[],t=Bi,o=r=>{let s=e.length;r(),Oi(e,s)};for(let[r,s]of[["low",t.ground],["high",t.low.top]]){let l=t[r],f=t.x-l.half,u=t.x+l.half,p=l.from+3*l.pitch;for(let a=0;a<3;a++){let i=l.from+a*l.pitch+(a?t.gap/2:0),L=l.from+(a+1)*l.pitch-(a<2?t.gap/2:0);o(()=>Hi(e,f,u,L,L-i,l.top,t.thick,a===2?.017:0,a+(r==="high"?4:0)))}let y=-(p-t.set),h=l.top-t.thick,c=-7.62,x=-t.low.from;o(()=>wt(e,[f+.012,s,y],[u-.012,h,y+.022]));for(let a of[f+.006,u-.046])r==="low"?o(()=>wt(e,[a,s,y],[a+.04,h,c])):(o(()=>wt(e,[a,t.ground,x+.002],[a+.04,h,c])),o(()=>wt(e,[a,s,y],[a+.04,h,x+.002])));if(r==="low")for(let[a,i]of[[f+.006,t.x-t.high.half+.006],[t.x+t.high.half-.006,u-.006]])o(()=>wt(e,[a,h,x+.002],[i,l.top-.002,c]))}return e}function Zt(e,t){let o=new we;for(let[r,s]of Object.entries(e.attributes)){let l=s.itemSize,f=new s.array.constructor(t.length*3*l);t.forEach((u,p)=>f.set(s.array.subarray(u*l,(u+3)*l),p*3*l)),o.setAttribute(r,new fe(f,l,s.normalized))}return o}function bo(e,t,o,r){let s=new he(t,o);return s.name=r,s.castShadow=e.castShadow,s.receiveShadow=e.receiveShadow,s.userData={...e.userData},s.position.copy(e.position),s.quaternion.copy(e.quaternion),s.scale.copy(e.scale),e.parent.add(s),s}function qi({planks:e,house:t,slab:o,light:r,rear:s}){e.updateWorldMatrix(!0,!1);let l=t.matrixWorld.clone().invert().multiply(e.matrixWorld),f=new j;u(),s&&(y(),p()),io(e.geometry);function u(){let h=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),c=h.attributes.position,x=[],a=-1e9,i=1e9;for(let n=0;n<c.count;n+=3){if([0,1,2].every(w=>(f.fromBufferAttribute(c,n+w).applyMatrix4(l),pr.old(f.x,f.y,f.z))))continue;let m=0,d=0;for(let w=0;w<3;w++)f.fromBufferAttribute(c,n+w).applyMatrix4(l),m+=f.x/3,d+=f.z/3;if(!(m>1.3&&m<3.16&&d>.62&&d<1.56)){x.push(n);continue}for(let w=0;w<3;w++)f.fromBufferAttribute(c,n+w).applyMatrix4(e.matrixWorld),a=Math.max(a,f.y),i=Math.min(i,f.y)}if(a<=-1e8)return;e.geometry.dispose(),e.geometry=Zt(h,x),i-=.23;let L=a-i,z=ra(o.w,L,o.d);z.matrix=new ue().makeBasis(o.x,new j(0,1,0),o.z).setPosition(o.at.x,i+L/2,o.at.z).premultiply(e.matrixWorld.clone().invert()),z.applyMatrix4(z.matrix);let b=e.material.clone();r(b),aa(b);let v=bo(e,z,b,"IQ_door_step_stone"),g=z.matrix;oa().then(n=>{!n||!v.parent||(n.translate(0,L/2,0),n.applyMatrix4(g),v.geometry.dispose(),v.geometry=n)})}function p(){let h=e.geometry.index?e.geometry.toNonIndexed():e.geometry,c=h.attributes.position,x=[],a=-1;for(let b=0;b<c.count;b+=3){let v=0,g=0,n=0;for(let m=0;m<3;m++)f.fromBufferAttribute(c,b+m).applyMatrix4(l),v+=f.x/3,g+=f.y/3,n+=f.z/3;if(v>.45&&v<2.5&&n<-7.62&&n>-8.8&&g<.3&&g>-.95){a<0&&(a=b);continue}x.push(b)}if(a<0)return;let i=hn(),L=new we,z=l.clone().invert();for(let[b,v]of Object.entries(h.attributes)){if(b==="normal")continue;let g=v.itemSize,n=new Float32Array(i.length*g);i.forEach((m,d)=>{if(b==="position")f.set(...m).applyMatrix4(z),n.set([f.x,f.y,f.z],d*3);else for(let w=0;w<g;w++)n[d*g+w]=v.getComponent(a,w)}),L.setAttribute(b,new fe(n,g))}L.computeVertexNormals(),e.geometry.dispose(),e.geometry=Zt(h,x),bo(e,L,e.material,"IQ_back_steps")}function y(){let h=e.geometry.index?e.geometry.toNonIndexed():e.geometry,c=h.attributes.position,x=[],a=[];for(let b=0;b<c.count;b+=3){let v=0,g=0,n=0,m=1e9;for(let w=0;w<3;w++)f.fromBufferAttribute(c,b+w).applyMatrix4(l),v+=f.x/3,g+=f.y/3,n+=f.z/3,m=Math.min(m,f.y);(v>s.x[0]-.08&&v<s.x[1]+.08&&n>s.hinge[1]-.105&&n<s.hinge[1]+.035&&m>s.y[0]-.025&&g>s.y[0]+.01?a:x).push(b)}if(!a.length)return;let i=Zt(h,x),L=Zt(h,a);for(let b of[i,L])b.computeBoundingSphere(),b.computeBoundingBox();h!==e.geometry&&h.dispose(),e.geometry.dispose(),e.geometry=i;let z=e.material.clone();z.onBeforeCompile=e.material.onBeforeCompile,z.customProgramCacheKey=e.material.customProgramCacheKey,z.color.multiply(new qe(...s.tint)),z.name=e.material.name+"_frame",bo(e,L,z,"IQ_rear_door_frame"),io(L)}}var{sin:Ce,cos:He,PI:gn,min:Fi,max:Jt}=Math,Gi=(e,t,o)=>e+(t-e)*o,je=gn*2,St=(e,t,o)=>{let r=Fi(1,Jt(0,(o-e)/(t-e)));return r*r*(3-2*r)},xe={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032,jaw:-.04,pivot:.014,coil:.0036},vn=(e,t,o)=>[be.mid[0]+e*be.along[0]+(t+be.off)*be.across[0],o+Nt(e),be.mid[1]+e*be.along[1]+(t+be.off)*be.across[1]],Ii=0,Ui=1,xn=2,Vi=3;function ji(){let e=Ct(),t=l=>{vr.forEach(([p,y,h],c)=>{e.id=c;let x=1+.05*Ce(c*5.1),a=He(y),i=Ce(y),L=He(h),z=Ce(h);e.shift=([_,S,M])=>{let P=_*a-M*i,k=_*i+M*a;return vn(p+P,S*L-k*z,S*z+k*L+Nt(p)-Nt(p+P))};let b=xe.head*x,v=xe.jaw,g=_=>(_>xe.pivot?.005-7e-4*St(xe.pivot,b,_):.005-6e-4*St(xe.pivot,v,_))*(_>b-.004?Math.sqrt(Jt(.3,1-((_-b+.004)/.0046)**2)):1),n=_=>{let S=be.r+9e-4,M=Math.abs(_)<S?2*Math.sqrt(S*S-_*_):0;return Jt(_<xe.pivot?.0012:.0016+.0024*St(xe.pivot,b,_),M)},m=_=>(_>xe.pivot?.0048-.001*St(xe.pivot,b,_):.0046-8e-4*St(-.004,v,_))*(_<v+.003?Math.sqrt(Jt(.15,1-((v+.003-_)/.0032)**2)):1),d=l?[v,v+.003,-.024,-.012,-.0068,-.0035,0,.0035,.0068,.0128,.0152,.025,.036,b-.003,b]:[v,0,xe.pivot,b],w=(_,S,M,P)=>{let k=_*je+gn/8,E=He(k),W=Ce(k),T=l?.45:1;return[S*Math.sign(E)*Math.abs(E)**T,(M+P)/2+(P-M)/2*Math.sign(W)*Math.abs(W)**T]};for(let _ of[-1,1])e.net(d.length-1,l?8:4,(S,M,P,k)=>{let E=d[k],W=n(E)/2,T=l&&Math.abs(E-xe.pivot)<.0016?9e-4*(1-Math.abs(E-xe.pivot)/.0016):0,[A,D]=w(S,g(E),W,W+m(E)-T);e.put([A,_*D,E],S,E,Math.abs(D-W)<4e-4?Ui:Ii)});if(l){let _=xe.coil,S=75e-5,M=4.5,P=k=>[-.0064+.0128*k,_*He(k*M*je),xe.pivot+_*Ce(k*M*je)];e.net(30,3,(k,E)=>{let W=P(E),T=k*je,A=[0,He(E*M*je),Ce(E*M*je)];e.put([W[0]+S*Ce(T),W[1]+S*He(T)*A[1],W[2]+S*He(T)*A[2]],k,E,xn)});for(let k of[-1,1]){let E=k*(n(.024)/2+m(.024)+S*.6);e.net(1,6,(W,T)=>{let A=W*je;e.put([k*.004+S*He(A),E+S*Ce(A),Gi(xe.pivot+.002,.03,T)],W,T,xn)})}}}),e.shift=p=>p,e.id=20;let f=l?140:40,u=l?9:4;e.net(f,u,(p,y)=>{let h=be.end*(2*y-1),c=p*je;e.put(vn(h,be.r*He(c),be.r*Ce(c)),p,h,Vi)})};t(!0);let o=e.index.length;t(!1);let r=e.mesh("","",null,"","").geometry,s=r.index.array;return{geometry:r,near:new fe(s.slice(0,o),1),far:new fe(s.slice(o),1)}}var $i=`
float pgHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float pgNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(pgHash(i), pgHash(i + vec2(1., 0.)), u.x), mix(pgHash(i + vec2(0., 1.)), pgHash(i + 1.), u.x), u.y); }
vec3 linePegs(vec3 p, vec4 m) {
  float id = floor(m.w + .5), kind = m.z, px = max(length(fwidth(p)), .00004);
  if (kind > 2.5) {
    float lay = fract(m.y * 75. + m.x * 3.), seen = 1. - smoothstep(.0016, .0052, px), strand = 4. * lay * (1. - lay), hair = pgNoise(vec2((m.y * 75. + m.x * 3.) * 6., m.y * 900. - m.x * 40.));
    vec3 c = mix(vec3(.300, .195, .098), vec3(.430, .320, .190), pgNoise(vec2(m.y * 9., 2.)) * .6 + .4 * smoothstep(.2, .8, sin(m.x * 6.2831853) * .5 + .5));
    return c * mix(.86, .34 + .76 * sqrt(max(strand, 0.)), seen) * mix(1., .84 + .32 * hair, seen);
  }
  if (kind > 1.5) { float shine = .5 + .5 * sin(m.x * 6.2831853 + 1.2); vec3 c = mix(vec3(.40, .41, .43), vec3(.30, .16, .07), .55 * smoothstep(.62, .85, pgNoise(p.xz * 900. + p.y * 1300. + id * 9.))); return c * (.55 + .45 * shine * shine); }

  float tone = pgHash(vec2(id, 4.)), turn = kind > .5 ? m.x * .3 : m.x, fine = 1. - smoothstep(.0006, .0020, px);
  float line = pgNoise(vec2(turn * 46. + id * 13., m.y * 38.)), hairs = pgNoise(vec2(turn * 150. + id * 5., m.y * 110.)), fleck = smoothstep(.80, .93, pgNoise(vec2(turn * 80. + id * 3., m.y * 420.)));
  vec3 c = mix(vec3(.330, .185, .080), vec3(.520, .350, .185), .30 + .45 * tone + .35 * (line - .5)); c = mix(c, vec3(dot(c, vec3(.3, .55, .15))) * vec3(1.04, 1.01, .96), .30 + .38 * pgHash(vec2(id, 9.)) * smoothstep(-.03, .045, m.y) + .12 * pgNoise(vec2(m.x * 7. + id, m.y * 60.)));
  c *= 1. + fine * (.22 * (hairs - .5) - .24 * fleck); c *= mix(1., .86, smoothstep(-.026, -.040, m.y)); c *= 1. - .30 * exp(-pow((m.y - .0140) / .0018, 2.));
  return kind > .5 ? c * .52 : c;
}
`;function Ki(e){let{geometry:t,near:o,far:r}=ji(),s=new Fe({side:Oe,fog:!0});t.setIndex(o),t.computeBoundingSphere(),s.name="line-pegs",e(s);let l=s.onBeforeCompile,f=s.customProgramCacheKey.bind(s);s.onBeforeCompile=(p,y)=>{l.call(s,p,y),p.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),p.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+$i+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},s.customProgramCacheKey=()=>f()+"|line-pegs";let u=new he(t,s);return u.name="The line and its pegs",u.castShadow=!0,u.receiveShadow=!1,u.userData.keepPainted=!0,u.userData.lod={near:o,far:r,on:"near"},u}function Xi(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var Yi=`
  vec2 ray=dIn.xy*(.8/2.6)/dIn.z;
  ray/=max(1.,length(ray)*.29);
  vec2 cq=vec2(xr,yUp)+ray*.097;


  float cut=uDrape;
  if(cut<0.){
    vec2 outFront=vec2(.766,.643);
    float rear=dot(wc.xz-vec2(0.,-1.),outFront);
    cut=abs(dot(n.xz,outFront))<.5?3.:wc.y>3.68?1.:rear<-3.52?2.:0.;
  }
  bool pair=cut==0.;
  float cafe=float(cut==2.), upstairs=float(cut==1.), sidePanel=float(cut==3.);
  float rodY=pair?.974:mix(.953,.708,cafe);
  float tie=.37+.08*wid;
  float pleat,phase,clothEdge,ridge;
  if(pair){


    float axis=.5+.019*(wid-.5);
    float hand=cq.x<axis?-1.:1.;
    float panel=fract(wid+.19*hand);
    tie+=.012*(panel-.5);
    float rise=cq.y-tie;
    float pinch=1.-smoothstep(.006,.145,abs(rise));
    float slack=(.070+.016*panel)*max(rise,0.)-(.084+.018*panel)*min(rise,0.)-.015*pinch;
    clothEdge=abs(cq.x-axis)-.226-.016*(panel-.5)+slack;


    pleat=clothEdge*(1.-3.*slack);
    phase=pleat*(62.+7.*panel)+.79*sin(pleat*20.+panel*5.+.29*rise)+.09+.9*panel;
    ridge=sin(phase);
  } else {
    float tuck=1.-smoothstep(.0,.57,abs(cq.y-tie));
    float part=mix(.012+.027*wid+.017*(1.-cq.y),.018+.018*wid,cafe);
    float axis=.5+.013*sin(4.7*cq.y+wid*4.)+.038*upstairs*(wid-.5);
    float span=mix(abs(cq.x-axis)-part,.56-.19*tuck-cq.x,sidePanel);
    pleat=span*(1.+sidePanel*tuck*.58);
    phase=pleat*63.+.42*sin(pleat*23.+wid*5.)+wid*3.;
    ridge=sin(phase);
    cq+=ray*ridge*.013;
    clothEdge=mix(abs(cq.x-axis)-part,.56-.19*tuck-cq.x,sidePanel);
  }
  float pixel=clamp(max(fwidth(cq.x),fwidth(cq.y)),pair?.0018:.004,.08);
  float fine=1.-smoothstep(.007,.034,pixel);
  float hem=cq.y-.061-(pair?.004:.007)*ridge-.006*cos(cq.x*16.+wid*5.);
  float cov=smoothstep(-pixel,pixel,min(min(clothEdge,hem),rodY+.011*ridge-cq.y));

  float hollow=.5-.5*ridge;
  float form=pair?.152-.40*hollow*hollow:.21*ridge;
  form+=(pair?.050:.078)*sin(phase*2.+(pair?.34:-1.));
  float fold=.83+form*(1.-smoothstep(.019,.065,pixel));
  float weave=wcNoise(vec2(pleat*65.,cq.y*18.));
  float thread=cos(pleat*(pair?613.:447.)+.7*ridge)*cos(cq.y*(pair?594.:329.));
  float threadFade=1.-smoothstep(pair?.0010:.003,pair?.0030:.008,pixel);
  vec3 cloth=vec3(.946,.842,.686)*fold;
  cloth*=.919+.162*weave+.045*thread*threadFade;
  cloth*=mix(vec3(.65,.69,.77),vec3(1.),smoothstep(-.10,.45,facing));
  cloth*=.63+.37*smoothstep(.0,.048,clothEdge);
  vec3 dye=vec3(.365,.523,.471);
  float seam=min(abs(clothEdge-.027),min(abs(hem-.047),abs(hem-.064)));
  if(pair){
    cloth+=vec3(-.018,.004,.039)*hollow*hollow*fine;
    float lipLight=1.-smoothstep(.001,.006,abs(clothEdge-.009));
    cloth*=1.+.28*fine*lipLight;
    cloth*=mix(vec3(1.),dye,.58*fine*(1.-smoothstep(.001,.006,seam)));
    if(abs(cq.y-tie)<.095 && fine>0.){

      float dx=clothEdge-.053-.005*sign(cq.x-.5);
      float tape=cq.y-tie-.002*ridge-.05*clothEdge+.005*(1.-smoothstep(.0,.056,abs(dx)));
      float wrap=abs(dx-.29*tape);
      float turn=max(wrap-.009,abs(tape+.16*dx)-.012);
      float band=1.-smoothstep(.0075-.6*pixel,.0075+.6*pixel,abs(tape));
      float drop=max(.0,-tape);
      vec2 ends=abs(vec2(dx-.30*drop,dx+.27*drop))-.006;
      ends=max(ends,vec2(drop-.054+.34*dx,drop-.035-.42*dx));
      float tail=1.-smoothstep(.0,.005,max(tape,min(ends.x,ends.y)));
      float shadeTie=min(abs(tape+.011),turn);
      cloth*=1.-.34*fine*(1.-smoothstep(.003,.022,shadeTie));
      cloth*=mix(vec3(1.),dye*vec3(1.08,1.04,.95),max(tail,band)*fine);
      cloth=mix(cloth,dye*vec3(1.16,1.,.87)*(.96-22.*wrap+10.*tape),fine*(1.-smoothstep(.0,.005,turn)));
    }
  } else {
    vec2 check=smoothstep(vec2(.0),vec2(.35),cos(vec2(pleat,cq.y)*80.));
    cloth*=mix(vec3(1.),dye,cafe*.43*(check.x+check.y)*fine);
    cloth*=mix(vec3(1.),dye,.78*fine*(1.-smoothstep(.003,.010,seam)));
    float sash=abs(cq.y-tie-.002*ridge-.064*clothEdge);
    float band=sidePanel*(1.-smoothstep(.013,.020,sash));
    cloth*=mix(vec3(1.),dye,band);
  }
  cloth*=.82+.18*smoothstep(.035,.055,hem);
  roomC=roomC*1.9+vec3(.05,.035,.015);
  vec3 glassC=mix(roomC,cloth,cov*.96);
  float railY=abs(cq.y-rodY-.012);
  glassC=mix(glassC,vec3(.115,.069,.032),1.-smoothstep(.004,.009+pixel,railY));
`;var Qi=.07,_n=.05,Zi=.14,Ji=.05,es=.05,yn={x:-9,z:-3,r:13,up:.15},wn={x:29.5,z:-3.1,r:19,up:.08},So={x:6.5,z:16.5,r:7},zo={x:42.45,z:-12.6,r:7},bn=(e,t,o)=>Math.exp(-((e-o.x)**2+(t-o.z)**2)/(o.r*o.r));function Mo(e,t){let o=Ji+es*ts(e*.35,t*.35)+yn.up*bn(e,t,yn)+wn.up*bn(e,t,wn),r=Math.hypot(e-So.x,t-So.z)/So.r,s=Math.hypot(e-zo.x,t-zo.z)/zo.r;return o*Math.min(1,Math.max(0,(r-.55)/.45))*Math.min(1,Math.max(0,(s-.55)/.45))}var eo=(e,t)=>{let o=Math.sin(e*12.9898+t*78.233)*43758.5453;return o-Math.floor(o)};function ts(e,t){let o=Math.floor(e),r=Math.floor(t),s=e-o,l=t-r,f=eo(o,r),u=eo(o+1,r),p=eo(o,r+1),y=eo(o+1,r+1),h=s*s*(3-2*s),c=l*l*(3-2*l);return f+(u-f)*h+(p-f)*c+(f-u-p+y)*h*c}function os({N:e,x0:t,z0:o,cw:r,ch:s,h:l},f){let u=(z,b)=>l[Math.min(e-1,Math.max(0,b))*e+Math.min(e-1,Math.max(0,z))],p=(z,b)=>{let v=(z-t)/r-.5,g=(b-o)/s-.5,n=Math.floor(v),m=Math.floor(g),d=v-n,w=g-m;return(u(n,m)*(1-d)+u(n+1,m)*d)*(1-w)+(u(n,m+1)*(1-d)+u(n+1,m+1)*d)*w},y=[],h=[],c=f+.004,x=(z,b,v)=>{let g=p(z+.35,b)-p(z-.35,b),n=p(z,b+.35)-p(z,b-.35),m=Math.hypot(g,n)||1;g/=m,n/=m;let d=Mo(z,b),w=-g,_=-n,S=Zi*Math.min(1,d/.08),M=v?z-w*S:z+w*_n,P=v?b-_*S:b+_*_n,k=v?f+d-.012:f-Qi;y.push(M,k,P),h.push(v,d)},a=(z,b,v,g)=>{if(Mo(z,b)<.004&&Mo(v,g)<.004)return;let n=[[z,b,0],[v,g,0],[v,g,1],[z,b,0],[v,g,1],[z,b,1]],m=(z+v)/2,d=(b+g)/2,w=p(m+.3,d)-p(m-.3,d),_=p(m,d+.3)-p(m,d-.3),S=(v-z)*_-(g-b)*w;for(let[M,P,k]of S>0?n:[n[0],n[2],n[1],n[3],n[5],n[4]])x(M,P,k)},i=(z,b,v,g,n,m)=>{let d=(c-v)/(m-v);return[z+(g-z)*d,b+(n-b)*d]};for(let z=0;z<e-1;z++)for(let b=0;b<e-1;b++){let v=t+(b+.5)*r,g=o+(z+.5)*s,n=[u(b,z),u(b+1,z),u(b+1,z+1),u(b,z+1)],m=[[v,g],[v+r,g],[v+r,g+s],[v,g+s]],d=n[0]>c|(n[1]>c)<<1|(n[2]>c)<<2|(n[3]>c)<<3;if(d===0||d===15)continue;let w=[];for(let _=0;_<4;_++){let S=(_+1)%4;n[_]>c!=n[S]>c&&w.push(i(m[_][0],m[_][1],n[_],m[S][0],m[S][1],n[S]))}w.length===2?a(w[0][0],w[0][1],w[1][0],w[1][1]):w.length===4&&(a(w[0][0],w[0][1],w[1][0],w[1][1]),a(w[2][0],w[2][1],w[3][0],w[3][1]))}let L=new we;return L.setAttribute("position",new Ee(y,3)),L.setAttribute("lip",new Ee(h,2)),L.computeBoundingSphere(),L}var rs=`attribute vec2 lip; varying vec2 vLip; varying vec3 vLipAt;
`,as=`vLip = lip; vLipAt = (modelMatrix * vec4(transformed, 1.)).xyz;
`,ns=e=>`
  { float s_ = ${e.toFixed(3)}; vec2 w_ = vLipAt.xz;
    float n1 = lipNoise(w_*1.3), n2 = lipNoise(w_*5.1 + 7.), tuft = lipNoise(w_*23. + 3.);
    float y_ = vLipAt.y - s_, top_ = vLip.x;
    vec3 earth = mix(vec3(.200,.185,.088), vec3(.250,.225,.110), n1) * (.94 + .12*n2);
    vec3 grass = mix(vec3(.180,.270,.070), vec3(.225,.315,.085), n2);

    vec3 c = mix(earth, grass, smoothstep(.0, .22, top_ - (.52 + .30*tuft)));

    c *= mix(.80, 1., smoothstep(.0, .03 + .015*n2, y_));
    diffuseColor.rgb = c; }
`,is=`float lipHash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float lipNoise(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*(3. - 2.*f); return mix(mix(lipHash(i), lipHash(i + vec2(1., 0.)), u.x), mix(lipHash(i + vec2(0., 1.)), lipHash(i + 1.), u.x), u.y); }
`;function ss(e,t,o){let r=new Fe({color:16777215,side:Oe});o&&(r.defines={SHADE_AT_POINTS:1}),r.onBeforeCompile=l=>{let f=as,u=ns(t);o&&(Object.assign(l.uniforms,{uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),l.vertexShader=`uniform mat4 uShMatrix;
`+Ft+l.vertexShader,f+=`{ vec4 s_ = uShMatrix * vec4(vLipAt + vec3(0., .03, 0.), 1.); vShade = pointShade(s_.xyz / s_.w); }
`,u=u.replace("diffuseColor.rgb = c; }","diffuseColor.rgb = c * mix(vec3(.56, .60, .70), vec3(1.), vShade); }"),l.fragmentShader=`varying float vShade;
`+l.fragmentShader),l.vertexShader=rs+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+f),l.fragmentShader=`varying vec2 vLip; varying vec3 vLipAt;
`+is+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+u)},r.customProgramCacheKey=()=>"the shore lip"+(o?", shaded":"");let s=new he(os(e,t),r);return s.name="the shore lip",s.frustumCulled=!0,s.matrixAutoUpdate=!1,s.updateMatrix(),s}function ls(e,t){let o=e.index,r=e.attributes.position;if(!o)return 0;let s=new Map,l=[],f=new Int32Array(r.count);for(let g=0;g<r.count;g++){let n=[r.getX(g),r.getY(g),r.getZ(g)],m=n.map(d=>Math.round(d*1e4)).join();s.has(m)||(s.set(m,l.length),l.push(n)),f[g]=s.get(m)}let u=l.length,p=(g,n)=>g<n?g*u+n:n*u+g,y=new Map;for(let g=0;g<o.count;g+=3)for(let n=0;n<3;n++){let m=f[o.getX(g+n)],d=f[o.getX(g+(n+1)%3)];m!==d&&y.set(p(m,d),(y.get(p(m,d))||0)+1)}let h=[...y].filter(([,g])=>g===1).map(([g])=>[Math.floor(g/u),g%u]),c=[...new Set(h.flat())],x=new Map;for(let[g,n]of h){let m=l[g],d=l[n].map((S,M)=>S-m[M]),w=Math.hypot(...d);if(w<2*.004)continue;let _=[];for(let S of c){let M=[l[S][0]-m[0],l[S][1]-m[1],l[S][2]-m[2]],P=(M[0]*d[0]+M[1]*d[1]+M[2]*d[2])/w/w;P*w<.004||(1-P)*w<.004||Math.hypot(M[0]-P*d[0],M[1]-P*d[1],M[2]-P*d[2])<.001&&_.push(S)}_.length&&x.set(p(g,n),_)}if(!x.size)return 0;let a=[],i=[...f],L=[],z=g=>l[i[g]],b=g=>{for(let n=0;n<3;n++){let m=g[n],d=g[(n+1)%3],w=g[(n+2)%3],_=z(m),S=z(d),M=x.get(p(i[m],i[d]))||x.get(g.cut?.[n]);if(!M)continue;let P=S.map((H,q)=>H-_[q]),k=P[0]**2+P[1]**2+P[2]**2,E=H=>((l[H][0]-_[0])*P[0]+(l[H][1]-_[1])*P[1]+(l[H][2]-_[2])*P[2])/k,W=M.map(H=>[E(H),H]).filter(([H])=>H>1e-4&&H<1-1e-4).sort((H,q)=>H[0]-q[0]);if(!W.length)continue;let[T,A]=W[W.length>>1],D=r.count+a.length,N=g.cut?.[n]??p(i[m],i[d]);a.push([m,d,T]),i.push(A);let R=[m,D,w],C=[D,d,w];R.cut=[N,void 0,g.cut?.[(n+2)%3]],C.cut=[N,g.cut?.[(n+1)%3],void 0],b(R),b(C);return}L.push(g[0],g[1],g[2])};for(let g=0;g<o.count;g+=3)b([o.getX(g),o.getX(g+1),o.getX(g+2)]);let v=r.count+a.length;for(let[g,n]of Object.entries(e.attributes)){let m=n.itemSize,d=new t(new n.array.constructor(v*m),m,n.normalized);for(let w=0;w<r.count;w++)for(let _=0;_<m;_++)d.setComponent(w,_,n.getComponent(w,_));a.forEach(([w,_,S],M)=>{let P=r.count+M;for(let k=0;k<m;k++)d.setComponent(P,k,g==="position"?l[i[P]][k]:d.getComponent(w,k)*(1-S)+d.getComponent(_,k)*S)}),e.setAttribute(g,d)}return e.setIndex(new t(new(v>65535?Uint32Array:Uint16Array)(L),1)),a.length}function cs(e){let t=e.index,o=e.attributes.position;if(!t)return 0;let r=new Map,s=Int32Array.from({length:o.count},(h,c)=>c),l=h=>{for(;s[h]!==h;)h=s[h]=s[s[h]];return h};for(let h=0;h<o.count;h++){let c=[o.getX(h),o.getY(h),o.getZ(h)].map(x=>Math.round(x*1e3)).join();r.has(c)?s[l(h)]=l(r.get(c)):r.set(c,h)}for(let h=0;h<t.count;h+=3){let c=l(t.getX(h));s[l(t.getX(h+1))]=c,s[l(t.getX(h+2))]=c}let f=new Map;for(let h=0;h<t.count;h+=3){let c=l(t.getX(h)),x=f.get(c)||f.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);x.n++;for(let a=0;a<3;a++){let i=t.getX(h+a);[o.getX(i),o.getY(i),o.getZ(i)].forEach((L,z)=>{x.lo[z]=Math.min(x.lo[z],L),x.hi[z]=Math.max(x.hi[z],L)})}}let u=h=>{let c=f.get(h),[x,a,i]=c.hi.map((L,z)=>L-c.lo[z]);return c.n<=24&&x<.4&&i<.4&&x>.1&&i>.1&&a>4},p=[];for(let h=0;h<t.count;h+=3)u(l(t.getX(h)))||p.push(t.getX(h),t.getX(h+1),t.getX(h+2));let y=(t.count-p.length)/3;return y&&e.setIndex(new t.constructor(new t.array.constructor(p),1)),y}var ge=512,fs={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},ms=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Sn=e=>e-ge*Math.round(e/ge);function us(e,t){let{ground:o,tones:r,knots:s,cracks:l,worn:f=0,bare:u}=fs[t],p=756,y=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,h=(a,i)=>a+(i-a)*y(),c=(a,i)=>{let L=i;for(let[z,b,v]of s){let g=Sn(a-z)/(v*3.4),n=Sn(i-b);L+=Math.sign(n||1)*v*1.05*Math.exp(-g*g)*Math.exp(-Math.abs(n)/(v*1.7))}return L},x=(a,i,L)=>{for(let z of[-ge,0,ge])for(let b of[-ge,0,ge])if(!(a.every(([v,g])=>v+z<-20||g+b<-20)||a.every(([v])=>v+z>ge+20)||a.every(([,v])=>v+b>ge+20))){e.beginPath(),a.forEach(([v,g],n)=>e.lineTo(v+z,g+b-i(n)/2));for(let v=a.length-1;v>=0;v--)e.lineTo(a[v][0]+z,a[v][1]+b+i(v)/2*L);e.fill()}};e.fillStyle=`rgb(${o})`,e.fillRect(0,0,ge,ge);for(let[a,i,L,z,b,v]of ms)for(let g=0;g<a;g++){let n=y()*ge,m=y()*ge,d=h(i,L),w=h(z,b),_=(y()-.5)*5,S=9;e.fillStyle=`rgba(${r[Math.floor(y()*r.length)]},${(v*h(.55,1)).toFixed(2)})`,x(Array.from({length:S+1},(M,P)=>{let k=n+(P/S-.5)*d;return[k,c(k,m+_*(P/S-.5))]}),M=>w*Math.sin(Math.PI*(.06+.88*M/S))**.6,1)}for(let a=0;a<f;a++){let i=y()*ge,L=y()*ge,z=h(40,120),b=h(3,14);for(let v=0;v<26;v++){let g=y()+y()-1,n=y()+y()-1,m=h(10,62)*(1-.5*Math.abs(n)),d=h(.5,1.7),w=i+g*z,_=L+n*b;e.fillStyle=`rgba(${u[Math.floor(y()*u.length)]},${h(.35,.8).toFixed(2)})`,x(Array.from({length:6},(S,M)=>[w+(M/5-.5)*m,_+(y()-.5)*.7]),S=>d*Math.sin(Math.PI*(.08+.84*S/5)),1)}}for(let[a,i,L]of s)for(let z=5;z>0;z--)e.fillStyle=z>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(a+z*.4,i,L*z*.22,L*z*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[a,i,L]of l){let z=0,b=26,v=Array.from({length:b+1},(n,m)=>{let d=a+(m/b-.5)*L;return y()<.34&&(z+=(y()-.5)*3.4),[d,c(d,i+z+(m/b-.5)*9)]}),g=v.map((n,m)=>Math.max(.35,Math.sin(Math.PI*m/b)*h(.8,2.5)));x(v,n=>g[n],1)}}var ko={};function ds(e){if(ko[e])return ko[e];let t=document.createElement("canvas");t.width=t.height=ge,us(t.getContext("2d"),e);let o=ko[e]=new sr(t);return o.name="painted "+e,o.wrapS=o.wrapT=Uo,o.colorSpace=kt,o}export{Yi as DRAPES,Be as TURF_THIN,Wi as boxPigment,ls as closeSeams,ss as createShoreLip,Dn as createWater,qi as cutPlanks,Xi as drapeCut,Li as dressCottage,cs as dropPosts,hi as expandMeadow,Kn as fineTurf,Pi as gardenLighting,mi as hangLeaf,ti as jettyCaster,ei as jettyGeometry,zi as laidOut,Si as layArgs,wi as layBack,yi as layGives,Ki as linePegs,ds as paintedWood,ri as pierFinish,Yn as plasterLighting,kn as sculptFootpath,Pa as turfMap,ka as turfTexture,Pn as vergeGrass,Ti as windowBoxes};
