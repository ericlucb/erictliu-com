import{a as wn}from"./chunk-HYIAKYY6.js";import{a as oo,b as va,c as xa}from"./chunk-UROSZ5EF.js";import{b as yn}from"./chunk-MUVWJQAI.js";import{b as pa,c as ha}from"./chunk-AAEIPFEF.js";import{A as Zr,C as Jr,D as ea,E as ta,F as oa,M as ra,P as Ct,Q as aa,S as dt,W as fa,_ as to,a as lr,aa as ua,c as gr,d as _r,e as ut,g as yr,h as wr,ia as da,j as Jt,k as Mr,l as Tt,m as Fe,p as kr,q as Ie,r as $r,s as Kr,t as Bt,w as Xr,x as Yr,y as Qr}from"./chunk-ZXZ3ON7B.js";import{a as ma}from"./chunk-5CNMUNBE.js";import{a as we,b as Et,c as mr}from"./chunk-GV22HQFV.js";import{A as Fr,B as Gr,C as Ir,D as Nt,E as Rt,F as Ur,G as Vr,K as na,N as ia,j as Br,n as Cr,p as Hr,q as Or,s as qr}from"./chunk-YSYVXGLB.js";import"./chunk-HZERKYUD.js";import"./chunk-ILLF2WU5.js";import{b as ur,d as ke,f as vr,g as Tr,i as Wr,j as jr,k as sa,p as Ht,q as la,r as ca}from"./chunk-LPDZ7Q7S.js";import{a as Dt,b as dr,c as Ge,d as Nr,e as Rr}from"./chunk-W2XEYC4S.js";import{a as ft,c as rr}from"./chunk-P4EF73HX.js";import{a as eo}from"./chunk-XAZRM7LX.js";import{l as Ar,s as Wt}from"./chunk-IRFNJGJF.js";import{e as Pr,f as Z,g as Lr,h as Er,i as Dr}from"./chunk-RIQX45GO.js";import{j as ar,m as mt,o as sr,q as rt,r as at,s as Zt,t as br,u as Sr,z as zr}from"./chunk-X7PRLAEO.js";import{e as nr,j as ir,m as zt}from"./chunk-VPFOWICX.js";import{a as At,d as pr,f as hr,g as xr}from"./chunk-LJEYVS3K.js";import{b as Pt,c as cr,e as Lt,f as fr}from"./chunk-LLQYM3Q5.js";import{e as tt,j as ot}from"./chunk-KDEOCD3W.js";import"./chunk-3U6JVE7L.js";import"./chunk-5E2PRJFC.js";import{$a as kt,Ba as Oe,C as Ho,Da as qe,E as Oo,Ea as St,F as qo,Fa as ue,Ga as jo,Ha as Xe,I as bt,Ia as Ne,J as Fo,Ja as ve,La as $o,Ma as Mt,Oa as Ko,Pa as Xo,Qa as Je,Va as Yo,Xa as Qo,Zb as or,ab as et,ba as Go,eb as Zo,g as He,ga as Io,gb as Jo,ja as ct,ka as Me,l as No,p as Ro,pa as Ae,qa as Uo,s as Bo,sa as Qt,sb as er,ta as K,ua as Ke,va as Vo,w as Co,xa as me,xb as tr}from"./chunk-BKRRXTZK.js";import"./chunk-WOT6VMZA.js";function Ot(e,t,o){let r=Math.max(0,Math.min(1,(o-e)/(t-e)));return r*r*(3-2*r)}function ga(e,t){let o=e?.uniforms?.uGroundBox?.value;if(!o)return 0;let r=Math.max(o.x-t.x,0,t.x-o.x-o.z),n=Math.max(o.y-t.z,0,t.z-o.y-o.w),c=Math.hypot(r,n);return c<=8?1:1-Ot(8,32,c)*(1-Ot(.06,.16,(t.y-.02)/c))}function _a(e,t,o,r){let n=e?.tex?.image,c=e?.uniforms?.uGroundBox?.value;if(!n?.data||!c||t.y>10||t.y<.5)return o;let{width:f,height:d,data:b}=n,S=(t.x-c.x)*f/c.z-1,g=(t.z-c.y)*d/c.w-1;if(!(S>=-.5&&g>=-.5&&S<f-1&&g<d-1))return o;let m=Math.max(0,S),_=Math.max(0,g),a=Math.floor(m),s=Math.floor(_),L=m-a,M=_-s,y=4*(a+s*f)+3,p=y+4*f,h=b[y]+(b[y+4]-b[y])*L,i=b[p]+(b[p+4]-b[p])*L,l=8-(h+(i-h)*M)*(16/255),u=Ot(2.9,6.3,l)*(1-Ot(5.5,10,t.y));return o+(Math.min(r?.085:.13,o)-o)*u}var pt=class e extends ve{constructor(t,o={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Ko;let r=this,n=o.color!==void 0?new Oe(o.color):new Oe(8355711),c=o.textureWidth||512,f=o.textureHeight||512,d=o.clipBias||0,b=o.shader||e.ReflectorShader,S=o.multisample!==void 0?o.multisample:4,g=new Xo,m=new K,_=new K,a=new K,s=new me,L=new K(0,0,-1),M=new Ae,y=new K,p=new K,h=new Ae,i=new me,l=new me,u=this.camera,x=new Uo(c,f,{samples:S,type:bt}),v=new me;this.projectionInverse=v,o.soft&&(x.texture.generateMipmaps=!0,x.texture.minFilter=Oo,x.depthTexture=new Yo(c,f));let w=new Mt({name:b.name!==void 0?b.name:"unspecified",uniforms:$o.clone(b.uniforms),fragmentShader:b.fragmentShader,vertexShader:b.vertexShader});w.uniforms.tDiffuse.value=x.texture,w.uniforms.color.value=n,w.uniforms.textureMatrix.value=i,this.material=w,this.onBeforeRender=function(k,z,P){if(r.holdAll&&!r.holdDirection||(_.setFromMatrixPosition(r.matrixWorld),a.setFromMatrixPosition(P.matrixWorld),s.extractRotation(r.matrixWorld),m.set(0,0,1),m.applyMatrix4(s),y.subVectors(_,a),y.dot(m)>0))return;if(y.reflect(m).negate(),y.add(_),s.extractRotation(P.matrixWorld),L.set(0,0,-1),L.applyMatrix4(s),L.add(a),p.subVectors(_,L),p.reflect(m).negate(),p.add(_),u.position.copy(y),r.holdAll){u.updateMatrixWorld(),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(l),i.multiply(u.matrixWorldInverse),i.multiply(r.matrixWorld);return}if(u.up.set(0,1,0),u.up.applyMatrix4(s),u.up.reflect(m),u.lookAt(p),u.far=P.far,u.updateMatrixWorld(),u.projectionMatrix.copy(P.projectionMatrix),u.projectionMatrix.elements[8]*=-1,r.margin>1){let A=u.projectionMatrix.elements,N=r.margin;A[0]/=N,A[5]/=N,A[8]/=N,A[9]/=N}{let A=u.projectionMatrix.elements,N=A[14]/(A[10]-1),C=6e4;A[10]=-(C+N)/(C-N),A[14]=-2*C*N/(C-N)}l.copy(u.projectionMatrix),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(u.projectionMatrix),i.multiply(u.matrixWorldInverse),i.multiply(r.matrixWorld),g.setFromNormalAndCoplanarPoint(m,_),g.applyMatrix4(u.matrixWorldInverse),M.set(g.normal.x,g.normal.y,g.normal.z,g.constant);let E=u.projectionMatrix;if(h.x=(Math.sign(M.x)+E.elements[8])/E.elements[0],h.y=(Math.sign(M.y)+E.elements[9])/E.elements[5],h.z=-1,h.w=(1+E.elements[10])/E.elements[14],M.multiplyScalar(2/M.dot(h)),E.elements[2]=M.x,E.elements[6]=M.y,E.elements[10]=M.z+1-d,E.elements[14]=M.w,r.holdTexture)return;v.copy(E).invert(),r.visible=!1;let R=k.getRenderTarget(),T=k.xr.enabled,W=k.shadowMap.autoUpdate;k.xr.enabled=!1,k.shadowMap.autoUpdate=!1,k.setRenderTarget(x),k.state.buffers.depth.setMask(!0),k.autoClear===!1&&k.clear(),k.render(z,u),k.xr.enabled=T,k.shadowMap.autoUpdate=W,k.setRenderTarget(R);let D=P.viewport;D!==void 0&&k.state.viewport(D),r.visible=!0},this.getRenderTarget=function(){return x},this.dispose=function(){x.dispose(),r.material.dispose()}}};pt.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function ya(e){let t=null,o=!1,r=!1,n=!1,c=0,f=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(d){return d||(r=n=!1,c=0),t&&!o&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(n=r&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),n},begin(d){t||d<c||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(r=o=!0,e.beginQuery(f,t),c=d+(n?75:240)))},end(){o&&(e.endQuery(f),o=!1)}}}function wa(e,t,o,r,n=!1){return e&&o>=0&&o<(t?330:n?125:r?63:32)}function bn({renderer:e,camera:t,scene:o,memoryTier:r,time:n,shadow:c,boatWaterline:f,sun:d,dev:b=[],ground:S=null,seen:g=null,mirror:{MIRROR:m,MIRROR_KEEP:_,LOD:a,knobs:s,applyBladeLod:L,skip:M=[],leaf:y=null,holdFrame:p=null,lods:h=null}}){let i=new pt(new tr(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:r&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});i.margin=r?1.12:1;{let D=e.getContext();!D.getExtension("EXT_color_buffer_float")&&!D.getExtension("EXT_color_buffer_half_float")&&(i.getRenderTarget().texture.type=qo)}i.rotation.x=-Math.PI/2,i.position.set(14.5,.02,0);let l=i.material;l.uniforms.uSwell={value:new Ae};let u=i.userData.swell=pa(l.uniforms.uSwell.value);l.uniforms.uTime=n,l.uniforms.uAway={value:0},l.uniforms.uClean={value:1},Object.assign(l.uniforms,{uShMatrix:c.matrix,uShMap:c.map,uShNear:c.near,uShSize:c.size,uShOn:c.on,uShLite:c.lite}),l.uniforms.uBoatPointCount={value:0},l.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new K)},l.uniforms.uBoatCenter={value:new Me},f.then(D=>{Sn(D).forEach((A,N)=>l.uniforms.uBoatPlanes.value[N].set(...A)),l.uniforms.uBoatCenter.value.set(...D.center),l.uniforms.uBoatPointCount.value=D.polygon.length}).catch(D=>console.error(D));let x=i.getRenderTarget();i.userData.mirror={width:512,setSize(D){this.width=D,this.shape()},shape(){let D=r?Math.sqrt(ct.clamp(t.aspect,.4,2.5)):1,A=4*Math.round(this.width*D/4),N=4*Math.round(this.width/D/4);(A!==x.width||N!==x.height)&&x.setSize(A,N)}};let v=ya(e.getContext()),w=-1/0;Object.assign(l.uniforms,{tMirrorDepth:{value:x.depthTexture},uMirrorProjInv:{value:i.projectionInverse},uMirrorRad:{value:new Me(1,1)},uMirrorSize:{value:new Me(x.width,x.height)},uSoft:{value:new Me(.008,1)}}),l.uniforms.uSun=d,l.uniforms.uGlitter={value:new Ae(.1,1.05,.14,.78)},Object.assign(l.uniforms,{uBoatAxis:dt.axis,uBoatHeave:dt.heave,uBoatRoll:dt.roll,uBoatPitch:dt.pitch}),l.uniforms.uCamF={value:new Me(0,-1)},l.uniforms.uVfov={value:ct.degToRad(t.fov)},l.uniforms.uCamPitch={value:0},S&&Object.assign(l.uniforms,S.uniforms,{uBedTile:At.bed}),r&&(l.defines=Object.assign(l.defines||{},{CHEAP_WATER:""}));for(let D of b)l.defines=Object.assign(l.defines||{},{["WDEV_"+D.toUpperCase()]:""});i.updateMatrixWorld(!0),l.uniforms.uSeaWorldInverse={value:i.matrixWorld.clone().invert()},l.polygonOffset=!1,S&&(l.blending=No,l.blendSrcAlpha=Ro,l.blendDstAlpha=Bo),l.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${S?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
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
      ${S?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*Ie.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,l.fragmentShader=`
    ${Kr}
    ${S?`#define WATER_GROUND
`+Nt+hr:""}
    ${kr}
    ${Er}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${$r}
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
    ${ha}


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
          const float BOX = ${(2*Ie.half).toFixed(1)};
          float byPier = 1. - smoothstep(3.4, 4.6, length(vWorld.xz-pierCentre));
          float rM = mix(mix(0.06, 1.3, smoothstep(0.4, 9.0, shoreM)), .035, byPier);
          vec2 bend = (vec2(vnoise(vWorld.xz * 0.8 + uTime * 0.30), vnoise(vWorld.zx * 0.8 - uTime * 0.26 + 5.1)) - 0.5) * (0.24 / BOX) * (1. - byPier);
          if (byPier > 0.) bend += byPier*(.045/BOX)*vec2(sin(vWorld.x*9.7 + 2.1*sin(vWorld.z*6.1)), sin(vWorld.z*11.3 + 1.9*sin(vWorld.x*7.3)));
          vec2 stray = shadeWander(vWorld.xz)*(1. - byPier); bend += stray.x * uShMatrix[0].xy + stray.y * uShMatrix[2].xy;


          float far_ = 0.; if (uShLite < .5) {
            const float R_ = ${(1.5/(2*Ie.half)).toFixed(5)}; float wsum_ = 0.;
            for (int j = 0; j < 17; j++) { float ring_ = j == 0 ? 0. : j < 9 ? 1. : 2.4, an_ = float(j)*.785398 + (j < 9 ? 0. : .3927), w_ = j == 0 ? 1. : j < 9 ? .8 : .5;
              float zb = sceneDepth(c.xy + bend + R_*ring_*vec2(cos(an_), sin(an_))); float d_ = (c.z - zb)*${(Ie.far-Ie.near).toFixed(1)}; w_ *= smoothstep(.1, .4, d_); far_ += w_*min(d_, 60.); wsum_ += w_; }
            far_ /= max(wsum_, 1e-3); }
          float farP = 0.; if (uShLite > .5 && byPier > 0.) { float d_ = (c.z - sceneDepth(c.xy + bend))*${(Ie.far-Ie.near).toFixed(1)}; farP = d_ > .25 ? d_ : 0.; }

            float pierNear = byPier*(1. - smoothstep(2., 20., far_));
          rM = max(mix(mix(0.06, 1.3, smoothstep(0.4, 9.0, shoreM)), .035, pierNear), min(5., .08*far_)*(1. - pierNear));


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
          sandW *= mix(vec3(1.), vec3(.80,.85,.80), smoothstep(-e_, e_, weed_)) * (1. - .12*smoothstep(-e_, e_, weed_)*(1. - smoothstep(.028 - e_, .028 + e_, weed_)));

          float way_ = 1.1 + on_.x*.90 + .75*sin(on_.y*.70) + .25*sin(on_.y*2.3), away_ = smoothstep(1.7, 3.6, restD);
          float shade_ = vnoise(on_.yx*.46 + 57.) + .20*torn_ + .034*sin(on_.x*8.3 + 2.1*sin(on_.y*6.3)) + .022*sin(on_.x*21. + 3.*sin(on_.y*13.)) - .775 + .12*smoothstep(1.2, 3., restD) - .5*(1. - smoothstep(.5, 1.2, restD)) - .40*smoothstep(.62, .96, sin(2.*way_ + .9*sin(way_)));
          sandW *= mix(vec3(1.), vec3(.58,.69,.75), smoothstep(-e_ - .16*away_, e_ + .16*away_, shade_)*(1. - .45*away_));
          if (moored > .5) sandW = pierStones(sandW, on_, litSun, e_, uSun.xz);
        }

        sandW = mix(sandW, col*vec3(.88,.94,.98), smoothstep(.25, 3.4, coast + .5*wob2));
        float see = smoothstep(2.5, 14.0, ang);
        col = mix(col, sandW, .88 * shallow * see); bedShows_ = shallow * see;


        float lap=1.-smoothstep(0.,.19,abs(shoreD+.16*wob2));
        float bend=.82*sin(.74*vWorld.x-.57*vWorld.z);
        float swash=sin(shoreD*5.8+1.53*uTime+.52+bend+1.62*wob2+1.28*(grain-.5));


        float fringe=shoreD+.13*(grain-.5)+.12*wob2+.027*swash;
        transmission=.92*tide*(1.-smoothstep(.035,.395,fringe))
                   *smoothstep(1.,8.,ang)*VIS(1.2,planePx);
        float lace=smoothstep(.78,.997,swash)*smoothstep(-.19,.26,wob2+.52*(grain-.5))
                  *(1.-smoothstep(.32,2.3,coast))*VIS(.65,planePx)*see;
        float film=lap*smoothstep(.26,.86,grain+.38*wob2+.22*swash);

        if (uSwell.x>0.) { float edge_=smoothstep(-.16,.02,shoreD)*(1.-smoothstep(.02,.40,shoreD+.12*wob2))*(.35+.65*smoothstep(.34,.70,grain+.35*wob2)); col=mix(col,back_*mix(.86,1.,litSun),.62*uSwell.x*uSwell.z*edge_); transmission*=1.-.6*uSwell.x*uSwell.z*edge_; }
        col=mix(col,vec3(.79,.79,.73)*mix(vec3(.47,.53,.62),vec3(1.),litSun),tide*(film*.22*(.2+.8*see)+lace*.07)*mix(.45,1.,litSun));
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
    }`;{let D=i.onBeforeRender,A=new Je,N=new me,C=[],H=i.userData.mirrored={seen:!0};i.drawMirror=function(...O){if(s.noMirror)return;let I=s.mirrorHoldMode!=="texture";i.holdAll=z&&I,i.holdDirection=s.mirrorHoldMode==="direction",i.holdTexture=z&&!I,z||i.userData.mirror.shape();let G=()=>{D.apply(this,O);let Y=i.camera.projectionMatrix.elements;l.uniforms.uMirrorRad.value.set(Y[0]/2,Y[5]/2),l.uniforms.uMirrorSize.value.set(x.width,x.height)};if(z){(!i.holdAll||i.holdDirection)&&G();return}P.copy(t.matrixWorld),E.copy(t.projectionMatrix),w=performance.now(),h&&h.mirror(),m.value=1;let J=c.lite.value;J&&s.mirrorPlain!==!1&&(c.lite.value=2);let ae=_.value;s.mirrorKeep===void 0&&(_.value=_a(S,t.position,ae,r));let ee=s.mirrorKeep===void 0?ga(S,t.position):0;L(t,_.value,a.value>=.5,s.lodRangeOff,!0,ee),y&&y.mirror();for(let Y of M)C.push(Y.visible),Y.visible=!1;try{G()}finally{m.value=0,c.lite.value=J,_.value=ae;for(let Y=M.length-1;Y>=0;Y--)M[Y].visible=C.pop();y&&y.main(),h&&h.main(),L(t,1,a.value>=.5,s.lodRangeOff)}};let q=o.onAfterShadows;o.onAfterShadows=function(O,I,G){q&&q.apply(this,arguments),!(G!==t||!i.visible)&&(N.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),A.setFromProjectionMatrix(N),(!i.frustumCulled||A.intersectsObject(i))&&(!g||(H.seen=g(G)))&&i.drawMirror(O,I,G))},i.onBeforeRender=function(O,I,G){G===t&&v.begin(performance.now())},i.onAfterRender=function(O,I,G){G===t&&v.end()}}i.renderOrder=1,o.add(i);let k=new K,z=!1,P=new me,E=new me,R=()=>s.mirrorHold!==void 0&&s.mirrorHold!==null?!!s.mirrorHold:(s.mirrorHalf!==void 0?s.mirrorHalf:r)&&!s.mirrorEveryFrame&&!!(p?p():(T++&1)===1),T=0;function W(D,A,N=!1,C=null){let H=C?Math.hypot(D.position.x-C.x,D.position.z-C.z):1/0,q=N?0:ct.smoothstep(H,3.2,6.4);A.value=i.position.y=.02+q*(Pr(l.uniforms.uTime.value)-.02)+u.tick(l.uniforms.uTime.value),i.updateMatrixWorld(),l.uniforms.uSeaWorldInverse.value.copy(i.matrixWorld).invert(),D.updateWorldMatrix(!0,!1);let O=P.equals(D.matrixWorld)&&E.equals(D.projectionMatrix),I=v.update(O),G=performance.now()-w;s.mirrorHold!=null||s.mirrorEveryFrame||s.mirrorHalf===!1?z=R()&&(s.mirrorHold!=null||O):z=wa(O,I,G,r,R()),!(z&&s.mirrorHoldMode!=="texture")&&(D.getWorldDirection(k),i.material.uniforms.uCamPitch.value=Math.min(Math.max(-k.y,0),1),i.material.uniforms.uVfov.value=ct.degToRad(D.fov),k.y=0,k.lengthSq()>1e-6&&(k.normalize(),i.material.uniforms.uCamF.value.set(k.x,k.z)))}return{mesh:i,updateCamera:W,swell:u}}function Sn({polygon:e,center:t}){return e.map(([o,r],n)=>{let[c,f]=e[(n+1)%e.length],d=Math.hypot(c-o,f-r);if(!d)return[0,0,1];let b=(f-r)/d,S=(o-c)/d;return[b,S,b*(o-t[0])+S*(r-t[1])]})}function Mn(e,t,o,r=320){let n=new Uint16Array(r*r*4),c=St.toHalfFloat;for(let f=0,d=0;f<r;f++)for(let b=0;b<r;b++){let S=e.x+(b+.5)/r*e.z,g=e.y+(f+.5)/r*e.w,m=t(S,g);n[d++]=c(m),n[d++]=c(m>-.06?Math.max(-.5,Math.min(1,o(S,g))):-.5),n[d++]=c(Hr(S,g)[0]),n[d++]=c(Or(S,g))}return n}function ba(e,t=320){let o=new Zo(e,t,t,Fo,bt);return o.magFilter=o.minFilter=Ho,o.generateMipmaps=!1,o.needsUpdate=!0,o.name="turf-map",o}var Sa=(e,t,o,r=320)=>ba(Mn(e,t,o,r),r);var Ma=3,le=1,ao={desk:4,phone:4.4},Pa={desk:1.45,phone:1.18},La=(e,t="desk")=>Math.pow(ao[t]/Math.max(e,ao[t]),Pa[t]),Re={by:.25,from:5,to:7},kn=(e,t)=>{if(t!=="phone"||!Re.by)return 1;let o=Math.min(1,Math.max(0,(e-Re.from)/(Re.to-Re.from)));return 1-Re.by*o*o*(3-2*o)},Ea=(e,t)=>La(e,t)*kn(e,t),ro=26,zn={desk:[[2.4,6],[3.8,5],[6,4],[9,4],[13,3],[18,3],[26,2]],phone:[[2.5,5],[3.5,4],[5.8,3],[7.6,3],[10.5,2],[16,2],[25,2]]},no={desk:2600,phone:1650},Ye=32,ka=8192,be={desk:1200,phone:1e3,near:3.2,far:7.2},Da=.33,za=(e,t)=>Math.ceil(be[t]*Ea(Math.max(0,e-.12),t)/Ye),Pn=(e,t,o)=>Math.ceil(Math.min(t.blades,Math.ceil(no[o]*Ea(Math.max(0,e-.12),o)))/Ye),Ln=(e,t)=>{let o=Math.min(1,Math.max(0,(e-.12-be.near)/(be.far-be.near)));return Math.ceil(be[t]*Math.min(1,1.6*(1-o*o*(3-2*o)))/Ye)},En=e=>zn[e].map(([t,o],r,n)=>{let c=r?n[r-1][0]:0;return{to:t,pairs:o,from:c,blades:Math.ceil(no[e]*La(c,e))}}),Dn=Gr,An=Ir,Tn=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${ro} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${ro}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${ro}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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


  { float aloft_=turfAloft(root,soil.r); grow*=1.-aloft_; seen*=1.-aloft_; }
  float clump_=0.; { float l_=turfLip(root,soil.r); if(l_<.62){ vec2 g_=mat2(.83,-.56,.56,.83)*(root+.30*vec2(gpNoise(root*1.3+5.),gpNoise(root*1.3+19.)))*4.76, c_=floor(g_); float hs_=fract(sin(dot(c_,vec2(27.13,61.71)))*43758.55); vec2 o_=fract(g_)-.5-.45*(fract(hs_*vec2(13.7,29.3))-.5);
    float wn_=smoothstep(.30,.75,gpNoise(root*.42+63.)+.25*(gpNoise(root*1.3+2.)-.5));
    clump_=step(hs_,.80*smoothstep(-.34-.50*wn_,.40,l_+.12*(gpNoise(root*1.9+7.)-.5))*smoothstep(mix(.050,.024,wn_),mix(.075,.040,wn_),soil.r))*(1.-smoothstep(.22,.28+.12*fract(hs_*7.1),length(o_)+.10*(gpNoise(root*31.)-.5))); if(clump_>.5)soil.g=max(soil.g,.45); } }
  if(grow<=0.||soil.g<=.01)return;
  float sink, slim, held=groundBladeScale(root,d,sink,slim);

  vec2 trod=footTraffic(root); float worn=dot(trod,vec2(.69,.31)), tough=.55*tuft.y+.45*h.x, over_=0., in_=worn>.002?walkEdge(root):-1.; vec2 off_=vec2(0.);

  if(worn>.004){ vec2 rise_=vec2(dot(footTraffic(root+vec2(.12,0.)),vec2(.69,.31)),dot(footTraffic(root+vec2(0.,.12)),vec2(.69,.31)))-worn; float steep=length(rise_); over_=smoothstep(.004,.030,steep); off_=rise_/max(steep,1e-4); }


  float rock_=0., nigh_=0.; vec2 away_=vec2(0.);
  if(in_>-.40){ vec2 cell_=(root-uWalkStoneBox.xy)/${Rt.toFixed(2)}-.5; for(int k_=0;k_<4;k_++){ vec2 c_=floor(cell_)+vec2(k_-2*(k_/2),k_/2)+.5; vec4 st_=texture2D(uWalkStones,c_*${Rt.toFixed(2)}/uWalkStoneBox.zw); if(st_.b>0.){ vec2 o_=root-uWalkStoneBox.xy-c_*${Rt.toFixed(2)}-(st_.rg*2.-1.)*${Ur.toFixed(2)}; float r_=st_.b*${Vr.toFixed(2)}, d_=length(o_); if(d_<r_+.010)return; float p_=1.-smoothstep(r_,r_+.34,d_); nigh_=max(nigh_,1.-smoothstep(r_*1.3,r_+.34,d_)); if(p_>rock_){ rock_=p_; away_=o_/max(d_,1e-4); } } } }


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

  vec2 home_=vec2(.6436*root.x-.7654*(root.y+1.),.7654*root.x+.6436*(root.y+1.)); float bank_=max(${[Dn,An].map(({x:e,z:t})=>`min(min(home_.x-(${e[0].toFixed(2)}),${e[1].toFixed(2)}-home_.x),min(${t[1].toFixed(2)}-home_.y,home_.y-${(t[0]-.4).toFixed(2)}))`)});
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

  float a=${qr.toFixed(3)}+.42*sin(.21*root.x+.13*root.y)+.30*sin(.37*root.y-.16*root.x+1.7)+2.6*(h.z-.5)+.9*(gpNoise(root*.9+41.)-.5); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.22*out_*smoothstep(.0,.05,length(from))+.001);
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

  { float n_=fullNight(uHourAt), l_=dot(c,vec3(.2126,.7152,.0722)); c*=mix(1.,mix(.70,1.30,smoothstep(.15,1.,t)),n_); c=mix(c,l_*vec3(.70,1.00,1.30)*1.25,n_*.40*smoothstep(.55,1.,t)); }

  { float ls_=(1.-byDay())*(1.-fullNight(uHourAt))*max(1.-min(lit,mass),atDusk(uHourAt)), l_=dot(c,vec3(.2126,.7152,.0722)); c*=mix(1.,mix(.70,1.42,smoothstep(.10,1.,t)),ls_); c*=mix(vec3(1.),vec3(1.05,.92,1.14),.55*ls_); c=mix(c,l_*vec3(.92,.94,1.22)*1.40,.38*ls_*smoothstep(.55,1.,t)); }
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


  { float low_=(1.-byDay())*(1.-sunGone(uHourAt))*(1.-fullNight(uHourAt)); if(low_>.003){ vGlow=smoothstep(.60,.97,through)*low_*lit*lit*seen*smoothstep(.35,1.,t)*(.65+1.4*gust)*(.25+1.1*h.z*h.z)*vec3(.20,.19,.075); vC+=.40*vGlow; } }
}
`,Wn=`
varying vec3 vC, vGlow; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.-.10*smoothstep(-.35,.35,-vAcross))+vGlow*smoothstep(.40,1.,abs(vAcross)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Nn=[],qt=[],Rn=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function Bn(e,t,o,r,n){for(let c=0;c<e.length;c++){let{normal:f,constant:d}=e[c];if(!(f.x*(t+(f.x>0?le+.35:-.35))+f.y*(f.y>0?n+.35:r)+f.z*(o+(f.z>0?le+.35:-.35))+d>0))return!1}return!0}function Cn(e,t){let o=e.image.width,r=e.image.data,n=St.fromHalfFloat,c=a=>Math.floor((t.x+(a+.5)/o*t.z)/le),f=a=>Math.floor((t.y+(a+.5)/o*t.w)/le),d=c(0),b=f(0),S=c(o-1)-d+1,g=f(o-1)-b+1,m=new Float64Array(S*g).fill(1/0),_=new Float64Array(S*g).fill(-1/0);for(let a=0;a<o;a++)for(let s=0;s<o;s++){let L=(a*o+s)*4,M=n(r[L]);if(n(r[L+1])<=0||M<.05)continue;let y=(c(s)-d)*g+f(a)-b;m[y]=Math.min(m[y],M),_[y]=Math.max(_[y],M)}return{a:d,c:b,w:S,h:g,low:m,high:_}}function Hn(e,t,o,r,n){let{a:c,c:f,w:d,h:b,low:S,high:g}=r,m=o.at(-1).to,_=0,a=Math.max(c,Math.floor((e.x-m)/le)),s=Math.min(c+d-1,Math.floor((e.x+m)/le)),L=Math.max(f,Math.floor((e.z-m)/le)),M=Math.min(f+b-1,Math.floor((e.z+m)/le));for(let y=a;y<=s;y++)for(let p=L;p<=M;p++){let h=y*le,i=p*le,l=Math.max(h-e.x,0,e.x-h-le),u=Math.max(i-e.z,0,e.z-i-le);if(l*l+u*u>m*m*1.0001)continue;let x=(y-c)*b+p-f,v=S[x],w=g[x];if(w<v)continue;let k=Math.max(v-e.y,0,e.y-w),z=Math.sqrt(l*l+k*k+u*u);if(z>=m||t&&!Bn(t,h,i,v,w))continue;let P=Nn[_]||={x:.5,z:.5,d:.5,level:0},E=0;for(;E<o.length&&!(z<o[E].to);)E++;P.x=h,P.z=i,P.d=z,P.level=E,qt[_++]=P}qt.length=_,qt.sort(Rn);for(let y=0;y<_;y++)n(qt[y]);return _}var On=(e,{from:t,to:o})=>{let r=Math.max(t,.4*o),n=Math.min(1,Math.max(0,(e-r)/(.99*o-r)));return n*n*(3-2*n)};function qn(e,t,o){let r=new Uint8Array(e.w*e.h),{width:n,height:c,data:f}=t?.image||{};if(!f||!o)return r;for(let d=0,b=2;d<c;d++)for(let S=0;S<n;S++,b+=4){let g=(f[b]/255-.5)*2*Cr;if(g<-Da||g>.06)continue;let m=Math.floor((o.x+(S+.5)/n*o.z)/le)-e.a,_=Math.floor((o.y+(d+.5)/c*o.w)/le)-e.c;m>=0&&_>=0&&m<e.w&&_<e.h&&(r[m*e.h+_]=1)}return r}function Fn(e,t,o,r){t.uTurf.value=o;let n=En(e),c=new Qo,f=new me,d=new Je,b=new Me;c.name="fine_turf";let S=new Mt({side:He,defines:{SHADE_AT_POINTS:1,THIN_FROM:Re.from.toFixed(2),THIN_TO:Re.to.toFixed(2),LOW_FROM:ka,LOW_MOST:be[e].toFixed(1),LOW_NEAR:be.near.toFixed(1),LOW_FAR:be.far.toFixed(1),EDGE_IN:Da.toFixed(2),TURF_FALL:Pa[e].toFixed(3),DAY_REACH:e==="phone"?".55":".68",...e==="phone"?{EASED:1}:{}},vertexShader:Fr+Nt+Dr+da()+Bt+Yr+Xr+Tn,fragmentShader:Wn,uniforms:{...t,uMost:{value:no[e]},uReach:{value:n.at(-1).to},uFull:{value:ao[e]},uPx:{value:.001},uThin:{value:0}}});S.name="fine turf";let g=Cn(o,r),m=(i,l)=>(Math.round(i/le)-g.a)*g.h+Math.round(l/le)-g.c,_=qn(g,t.uTread?.value,t.uTreadFrame?.value),a=_.reduce((i,l)=>i+l,0),s=[...n,{from:0,to:be.far,pairs:e==="phone"?2:3,blades:be[e]}].map((i,l)=>{let u=new or,x=l<n.length?n[l+1]:null,v=i.pairs+(x&&x.pairs<i.pairs?10*x.pairs:0),w=[],k=[],z=Math.ceil(i.blades/Ye)*Math.ceil(Math.PI*((i.to/le+1.5)**2-Math.max(0,i.from/le-1)**2))+(l<n.length?0:a*za(be.far,e));for(let R=0,T=0;R<Ye;R++,T+=i.pairs*2)for(let W=0;W<i.pairs;W++)w.push(W,-1,v,W,1,v),W&&(k.push(T+W*2-2,T+W*2-1,T+W*2),W<i.pairs-1&&k.push(T+W*2-1,T+W*2+1,T+W*2));u.setAttribute("position",new Xe(w,3)),u.setIndex(k);let P=new Jo(new Float32Array(z*4),4);P.setUsage(Io),u.setAttribute("aSquare",P),u.instanceCount=0;let E=new ve(u,S);return E.name="fine_turf",E.frustumCulled=E.castShadow=E.matrixAutoUpdate=!1,E.raycast=()=>{},E.renderOrder=-1,E.layers.set(Ma),c.add(E),{m:E,g:u,squares:P,most:z,count:0}}),L=()=>{for(let i of s)i.m.visible=i.count>0,i.g.instanceCount=i.count,i.count&&(i.squares.clearUpdateRanges(),i.squares.addUpdateRange(0,i.count*4),i.squares.needsUpdate=!0)},M=({x:i,z:l,d:u,level:x})=>{let v=s[x],w=Math.sin(i*12.9898+l*78.233)*43758.5453,k=v.squares.array,z=.99*On(u,n[x]);for(let E=0,R=Math.min(Pn(u,n[x],e),v.most-v.count);E<R;E++){let T=v.count++*4;k[T]=i,k[T+1]=l,k[T+2]=w-Math.floor(w),k[T+3]=E*Ye+z}let P=_[m(i,l)];if(P||u<be.far){let E=s.at(-1),R=E.squares.array,T=Math.max(u<be.far?Ln(u,e):0,P?za(u,e):0);for(let W=0,D=Math.min(T,E.most-E.count);W<D;W++){let A=E.count++*4;R[A]=i,R[A+1]=l,R[A+2]=w-Math.floor(w),R[A+3]=ka+W*Ye}}},y=new Map,p=(i,l)=>{let u=m(i,l),x=y.get(u);return x||y.set(u,x=new Ke(new K(i-.35,g.low[u]-.05,l-.35),new K(i+le+.35,g.high[u]+.5,l+le+.35))),x},h={group:c,levels:n,material:S,on:!0,squares:0,update(i,l){S.uniforms.uThin.value=e==="phone"?Re.by:0;let u=Math.round(i.position.x/le)-g.a,x=Math.round(i.position.z/le)-g.c,v=u>=0&&u<g.w&&x>=0&&x<g.h?g.low[u*g.h+x]:0;if(c.visible=h.on&&i.position.y-Math.max(0,Number.isFinite(v)?v:0)<9,!!c.visible){i.layers.enable(Ma),i.updateMatrixWorld(),d.setFromProjectionMatrix(f.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),l.getDrawingBufferSize(b),S.uniforms.uPx.value=2/(i.projectionMatrix.elements[5]*b.y);for(let w of s)w.count=0;h.squares=Hn(i.position,d.planes,n,g,M),L()}},cut(i){if(!i||!c.visible)return;let l=NaN,u=NaN,x=!1;h.squares=0;for(let v of s){let w=v.squares.array,k=0;l=NaN;for(let z=0;z<v.count;z++){let P=z*4;(w[P]!==l||w[P+1]!==u)&&(l=w[P],u=w[P+1],x=i.hides(p(l,u)),!x&&v!==s.at(-1)&&h.squares++),!x&&(k!==z&&w.copyWithin(k*4,P,P+4),k++)}v.count=k}L()}};return h}var Ta=`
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
`,Wa=`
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
          float cl_=hwNoise(vec2(a_*2.6,h_*1.9)+.35*vec2(hwNoise(vec2(a_*9.,h_*7.)),hwNoise(vec2(a_*7.,h_*9.)+5.))), w_=.0016+.0010*hwNoise(vec2(a_*31.,h_*29.));
          float g_=max(length(vec2(dFdx(cl_),dFdy(cl_)))/max(px_,1e-5),.05), dm_=abs(cl_-.5)/g_;
          float hair_=craze_*(1.-smoothstep(.5*w_,.5*w_+px_,dm_))*min(1.,.0035/max(px_,.0015));
          float sp_=(1.-smoothstep(.04,.34,h_+.06*hwNoise(vec2(a_*5.,3.))))*smoothstep(.70,.80,hwNoise(vec2(a_*70.,h_*85.))+.20*hwNoise(vec2(a_*9.,h_*6.)));
          lf_*=1.-.34*hair_; lf_*=mix(vec3(1.),vec3(.70,.64,.58),sp_*.55);
          outgoingLight*=mix(vec3(1.),lf_,fine_);
        }
      }
`,Na=`
      { float lo_=dot(square,key), a_=wall>.5?vPlasterLocal.y:vPlasterLocal.x, h_=vPlasterLocal.z, near_=1.-smoothstep(.012,.032,length(fwidth(vec2(a_,h_))));
        float rake_=(1.-smoothstep(.12,.60,lo_))*smoothstep(.0,.06,lo_)*smoothstep(.02,.30,light)*near_*(1.-uNoSun);
        if(rake_>.004){
          vec2 s_=vec2(a_*1.7+.30*sin(h_*2.3),h_*4.6+.40*sin(a_*1.9));
          float H_=.0065*hwNoise(s_)+.0030*hwNoise(s_*2.3+3.1)+.0010*hwNoise(vec2(a_*13.,h_*17.));
          vec3 dx_=dFdx(vPlasterWorld), dy_=dFdy(vPlasterWorld), r1_=cross(dy_,square), r2_=cross(square,dx_); float det_=dot(dx_,r1_);
          vec3 gr_=(dFdx(H_)*r1_+dFdy(H_)*r2_)/(abs(det_)>1e-9?det_:1e-9);
          float ratio_=clamp(dot(normalize(square-gr_),key)/max(lo_,.06),.55,1.45);
          outgoingLight*=mix(1.,ratio_,rake_); } }
`,Ft=e=>e<0?`(${e.toFixed(3)})`:e.toFixed(3),Aa=[...zt.filter(e=>e[0]==="back").map(e=>[e[1],e[2],e[3],e[4]]),[.916,2.016,.25,2.7]],Ra=`
      if(uNoSun>0.&&behind>.5){
        float a_=vPlasterLocal.x, h_=vPlasterLocal.z, keep_=0.;
        ${Aa.map(([e,t,o,r],n)=>`{ vec2 d_=vec2(max(max(${Ft(e)}-a_,a_-${Ft(t)}),0.),.62*max(${Ft(o)}-h_,0.)+1.6*max(h_-${Ft(r)},0.)); keep_=max(keep_,exp(-dot(d_,d_)/${(n===Aa.length-1?.5:.22).toFixed(2)})); }`).join(`
        `)}
        keep_=max(keep_,smoothstep(.0,.05,dot(lamp_,eye_)));
        outgoingLight*=mix(vec3(1.),vec3(.27,.33,.50),uNoSun*smoothstep(.0,.5,long_)*(1.-light)*(1.-keep_));
      }
`,Ba=`
      { float east_=wall*step(.5*(uWearBounds.x+uWearBounds.z),q.x), m_=(1.-smoothstep(.10,.55,light))*max(east_*(1.-long_),behind*(1.-wall)*long_*smoothstep(uWearBounds.x+.55,uWearBounds.x+.95,q.x))*2.*(1.-smoothstep(.0,.03,wall*(1.-east_))), k_=uCleanDay*m_;


        float l_=dot(outgoingLight,vec3(.30,.55,.15)), up_=1.-smoothstep(.0,1.8,vPlasterLocal.z);
        float lc_=.15*pow(max(l_,1e-4)/.15,.55);
        vec3 cream_=lc_*(mix(vec3(2.52,2.06,1.52),vec3(1.36,1.20,1.02),smoothstep(.14,.40,lc_))+up_*vec3(.08,.16,-.03))+.10*(outgoingLight-l_);
        outgoingLight=mix(outgoingLight,cream_,min(k_,1.));
        { float g_=min(m_,1.)*(1.-uCleanDay)*(1.-uNoSun); outgoingLight=mix(outgoingLight,lc_*mix(outgoingLight/max(l_,1e-4),vec3(1.22,.88,.96),.55),g_); }
      }
`;var Ca=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var Gt=nr?"*(1.-dmMask(vPlasterLocal.xy))":"",Gn=Br.has("house"),Ha={front:4.24,rear:4.28};function In(e,t,o,r,n,c,f){let d=S=>new t.Color(...S.map(g=>g/255)).convertSRGBToLinear(),b={uPlasterCenter:{value:new t.Vector3(...o.center)},uPlasterLit:{value:d(o.lit_srgb)},uFrontLit:{value:d(o.front_lit_srgb||o.lit_srgb)},uPlasterShade:{value:d(o.shade_srgb)},uRearShade:{value:d(o.rear_shade_srgb)},uPlasterMedian:{value:d(o.source_median_srgb)},uWearBounds:{value:new t.Vector4(...o.weathered_corners)},uSideTextureStrength:{value:o.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:d([127,128,110])},uPlasterSun:r,uPlasterLive:f,uWallSun:Pt,uNoSun:Lt,uLanternOn:rt,uCleanDay:cr,uLimeTile:At.lime,uWallTile:ke,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite,uHwOpen:ut.rect,uHwOpenSpan:ut.span,uHwOpenNo:ut.no,uHwOpenKind:ut.kind};Jt.sun=r,Jt.live=f,e.onBeforeCompile=S=>{Object.assign(S.uniforms,b),S.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),S.fragmentShader=S.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),S.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint,uWallSun; uniform vec3 uGableMedian; uniform float uNoSun,uCleanDay; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+jr+pr+_r+yr+at+Ca+vr+Mr+c.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+S.fragmentShader.replace("#include <opaque_fragment>",`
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

      visibility*=1.-min(1.,2.*turn)*smoothstep(4.36,4.50,vPlasterLocal.z)${Gt};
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



      float nearEave=(1.-smoothstep(.06,.42,4.39-vPlasterLocal.z))*step(vPlasterLocal.z,4.43)${Gt};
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
      ${wr}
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


      { float ends_=mix(wall*(1.-meld),min(1.,2.6*end_),turned_);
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


${Ra}
${Ba}

${Na}
${gr}

${Ta}

${Wa}


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z)${Gt});
      ${Gn?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${Ha.rear},${Ha.front},front),4.16,smoothstep(.055,.14,fw));
        float band=smoothstep(eaveEdge-fw,eaveEdge+fw,zb)*step(zb,4.43)*longWall${Gt};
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var{sin:he,cos:Ue,PI:Un,abs:ht,min:Oa,max:qa}=Math,fe=(e,t,o)=>new K(e,t,o),it=Un*2,ne={s:[-2.735,2.7],t:.446,top:.342,thick:.058},ze={t:.335,w:.083,y:[.118,.283]},re={t:.372,w:.078,y:[.34,.418]},Pe={r:.086,top:.876,foot:-1.25},Ee={r:.097,top:.868,tie:.735},Qe={s:.092,t:.052,foot:-1.15},Se={s:.128,w:.04,y:[.028,.078],t:.7},ce={s:-2.894,w:.146,t:.392,board:.072,thick:.016,bear:.265,over:.022,sand:[.038,-.0099,.0484]},Vn=(e,t)=>ce.sand[0]+ce.sand[1]*(e-ce.s)+ce.sand[2]*t,Ga=200,vt=150,io=100,jn=()=>{let e=[],[t,o]=ne.s,r=29,n=t,c=Array.from({length:r},(b,S)=>.15+.062*Ge(S+3)),f=Array.from({length:r-1},(b,S)=>.007+.01*Ge(S+71)),d=(o-t-f.reduce((b,S)=>b+S,0))/c.reduce((b,S)=>b+S,0);return c.forEach((b,S)=>{e.push({s:n+b*d/2,w:b*d/2,k:S}),n+=b*d+(f[S]||0)}),e};function $n(e=!1){let{piece:t,bolt:o,put:r,index:n,mesh:c}=Nr(fe(1,1,1),e,Ga),[f,d]=Z.centre,[b,S]=Z.axis,g=fe(b,0,S),m=fe(-S,0,b),_=fe(0,1,0),a=(l,u,x)=>fe(f+b*l-S*u,x,d+S*l+b*u),s=1;for(let l of[-1,1])t(s++,a(ne.s[0]+.035,l*ze.t,(ze.y[0]+ze.y[1])/2),a(ne.s[1]-.04,l*ze.t,(ze.y[0]+ze.y[1])/2),_,(ze.y[1]-ze.y[0])/2,ze.w,{rows:14,r:.012,dark:(u,x)=>u>.02?.62:x*l>0?.8:.92});s=10;for(let{s:l,w:u,k:x}of jn()){let v=z=>Ge(x*7+z)-.5,w=ne.top-ne.thick/2+.004*v(1),k=ne.t;t(s++,a(l+.006*v(2),-k+.02*v(3),w+.003*v(4)),a(l-.006*v(2),k+.02*v(5),w-.003*v(4)),g,u,ne.thick/2,{rows:6,r:.009,dark:(z,P,E,R)=>ht(E)>k-.014?.5:(ht(R)>.5?.5:1)*(P>0?.55:1)})}s=50;for(let l of[-1,1]){let u=l<0?.42:-.36,x=(re.y[0]+re.y[1])/2;for(let[v,w]of[[ne.s[0]-.012,u-.004],[u+.004,ne.s[1]+.012]]){let k=Ge(s*3)-.5;t(s++,a(v,l*re.t+.006*k,x),a(w,l*re.t-.006*k,x+.003*k),m,re.w,(re.y[1]-re.y[0])/2,{rows:16,r:.013,dark:(P,E)=>E>.01?.66:1});let z=Math.round((w-v)/.85);for(let P=0;P<z;P++)o(a(v+(w-v)*(P+.5)/z+.05*(Ge(s*5+P)-.5),l*re.t,re.y[1]-6e-4),_,s*9+P-450)}}s=60;for(let l of[-1,1])for(let u of[-1,1])t(s++,a(l*Z.end[0],u*Z.end[1],Qe.foot),a(l*Z.end[0],u*Z.end[1],ze.y[0]+.004),g,Qe.s,Qe.t,{rows:6,r:.012,dark:(x,v,w)=>w>.52?.62:1});for(let l of[-1,1])t(s++,a(l*Se.s,-Se.t-.012*l,(Se.y[0]+Se.y[1])/2),a(l*Se.s,Se.t-.01*l,(Se.y[0]+Se.y[1])/2),g,Se.w,(Se.y[1]-Se.y[0])/2,{rows:9,r:.013,rake:.55,dark:(u,x,v)=>ht(v)<.44?.52:1});let L=60;for(let l of[-1,1])for(let u of[-1,1])o(a(l*(Se.s+Se.w-4e-4),u*Z.middle,.053),g.clone().multiplyScalar(l),L++);s=66,t(s++,a(ne.s[0]+.023,-.417,.112),a(ne.s[0]+.023,.417,.112),_,.171,.02,{rows:4,r:.006,dark:l=>l>.15?.5:l<-.02?.7:.88});let M=(l,u)=>Vn(l,u)+ce.over;for(let l of[-1,1]){let u=ce.s+l*(ce.w-ce.board)-.002*l,x=Ge(l+41)-.5,v=w=>M(u,w)+ce.thick;t(s++,a(u,-ce.t+.006*x,v(-ce.t)+.002*x),a(u-.004*l,ce.t-.01*x,v(ce.t)-.002*x),g,ce.board-.006,ce.thick,{rows:4,r:.007,wear:1.1,dark:(w,k,z)=>ht(z)>ce.t-.012?.62:k<-.006?.58:1})}for(let l of[-1,1]){let u=l*ce.bear,x=-.07,v=M(ce.s,u),w=(v-x)/2;t(s++,a(ce.s-ce.w+.02,u,(x+v)/2),a(ce.s+ce.w-.02,u+.004*l,(x+v)/2),m,.052,w,{rows:4,r:.008,dark:(k,z)=>z>w-.006?.5:.42+.18*(z+w)/(2*w)})}s=io;let y=[[.01,-.006],[-.008,.01]];[-1,1].forEach((l,u)=>t(s++,a(0,l*Z.middle,Pe.foot),a(y[u][0],l*Z.middle+y[u][1],Pe.top-.02*u),g,Pe.r,Pe.r,{round:!0,taper:.045,rows:14,r:.014,dark:(x,v,w)=>{let k=(Pe.foot+Pe.top)/2+w;return k<.42&&k>.1&&v*l<0?.74:1}}));let[p,h]=Z.mooring;t(s++,a(p,h,Pe.foot),a(p-.004,h+.006,Ee.top),g,Ee.r,Ee.r,{round:!0,taper:.03,rows:14,r:.016,dark:(l,u,x)=>{let v=(Pe.foot+Ee.top)/2+x;return ht(v-Ee.tie+.03)<.075?.66:1}});{let{s:l,t:u,R:x,a0:v}=aa(Pe.r),w=Ct.r,k=e?18:24,z=e?5:6,P=Ct.turns,E=[],R=0,T=null,W=null;for(let A=0;A<=k;A++){let N=A/k,C=v-N*P*it,H=.003*he(N*37);E.push(fe(l+Ue(C)*(x+H),u+he(C)*(x+H),Ct.y-N*P*w*1.95+.003*he(C*2+.4)))}{let A=E[k],N=v-P*it,C=fe(Ue(N),he(N),0),H=fe(he(N),-Ue(N),0);for(let q=1;q<=6;q++){let O=q/6;E.push(A.clone().addScaledVector(C,.014*he(O*2.4)).addScaledVector(H,.03*he(O*1.6)).add(fe(0,0,-.15*O*(.45+.55*O))))}}let D=[];E.forEach((A,N)=>{let C=a(A.x,A.y,A.z),H=E[Oa(N+1,E.length-1)],q=E[qa(N-1,0)],O=a(H.x,H.y,H.z).sub(a(q.x,q.y,q.z)).normalize(),I=fe(0,0,0);W=(W||_.clone()).addScaledVector(O,-(W||_).dot(O)).normalize(),I.crossVectors(O,W),T&&(R+=C.distanceTo(T)),T=C;let G=N===E.length-1,J=N>E.length-3?1.22:1;for(let ae=0;ae<z;ae++){let ee=ae/z*it,Y=W.clone().multiplyScalar(Ue(ee)).addScaledVector(I,he(ee));D.push(r(C.clone().addScaledVector(Y,w*(G?.55:J)),Y,[R,ee,0,vt],[w,w,1,N<k?.86:1]))}});for(let A=0;A+1<E.length;A++)for(let N=0;N<z;N++){let C=D[A*z+N],H=D[A*z+(N+1)%z],q=D[(A+1)*z+N],O=D[(A+1)*z+(N+1)%z];n.push(C,H,q,H,O,q)}}let i=Qr.value?.[e?"hitch_light":"hitch"];if(i){let{pos:l,made:u,index:x,seams:v}=i,w=l.length/3,k=new Float32Array(w*3),z=fe(0,0,0),P=fe(0,0,0),E=fe(0,0,0),R=fe(0,0,0);for(let W=0;W<x.length;W+=3){let[D,A,N]=[x[W],x[W+1],x[W+2]];z.fromArray(l,D*3),P.fromArray(l,A*3).sub(z),E.fromArray(l,N*3).sub(z),R.crossVectors(P,E);for(let C of[D,A,N])for(let H=0;H<3;H++)k[C*3+H]+=R.getComponent(H)}for(let W=0;W<v.length;W+=2)for(let D=0;D<3;D++){let A=k[v[W]*3+D]+k[v[W+1]*3+D];k[v[W]*3+D]=k[v[W+1]*3+D]=A}let T=[];for(let W=0;W<w;W++){let[D,A,N]=[l[W*3],l[W*3+1],l[W*3+2]],[C,H,q]=[k[W*3],k[W*3+1],k[W*3+2]];T.push(r(a(p+D,h+N,A),fe(b*C-S*q,H,S*C+b*q),[u[W*3],u[W*3+1],0,vt],[.0135,.0135,1,u[W*3+2]]))}for(let W=0;W<x.length;W++)n.push(T[x[W]]);return c()}{let u=e?40:76,x=e?5:8,v=Ee.r*.985+.0135*.82,w=2.62,k=Math.atan2(.48-h,2.645-p),z=[],P=0,E=null,R=null;for(let D=0;D<=u;D++){let A=D/u,N=k-A*w*it,C=fe(p+Ue(N)*(v+.004*he(A*40)),h+he(N)*(v+.004*he(A*40)),Ee.tie-.003-A*w*.0135*1.92+.004*he(N*2+1));z.push(C)}{let D=z[u],A=k-w*it,N=fe(Ue(A),he(A),0),C=fe(he(A),-Ue(A),0);for(let H=1;H<=10;H++){let q=H/10;z.push(D.clone().addScaledVector(N,.016*he(q*2.4)).addScaledVector(C,.04*he(q*1.6)).add(fe(0,0,-.19*q*(.45+.55*q))))}}let T=[];z.forEach((D,A)=>{let N=a(D.x,D.y,D.z),C=z[Oa(A+1,z.length-1)],H=z[qa(A-1,0)],q=a(C.x,C.y,C.z).sub(a(H.x,H.y,H.z)).normalize(),O=fe(0,0,0);R=(R||_.clone()).addScaledVector(q,-(R||_).dot(q)).normalize(),O.crossVectors(q,R),E&&(P+=N.distanceTo(E)),E=N;let I=A===z.length-1,G=A>z.length-3?1.22:1;for(let J=0;J<x;J++){let ae=J/x*it,ee=R.clone().multiplyScalar(Ue(ae)).addScaledVector(O,he(ae));T.push(r(N.clone().addScaledVector(ee,.0135*(I?.55:G)),ee,[P,ae,0,vt],[.0135,.0135,1,A<u?.86:1]))}});for(let D=0;D+1<z.length;D++)for(let A=0;A<x;A++){let N=T[D*x+A],C=T[D*x+(A+1)%x],H=T[(D+1)*x+A],q=T[(D+1)*x+(A+1)%x];n.push(N,C,H,C,q,H)}let W=(z.length-1)*x;for(let D=1;D+1<x;D++)n.push(T[W],T[W+D+1],T[W+D])}return c()}function Kn(){let[e,t]=Z.centre,[o,r]=Z.axis,n=[],c=[],f=(m,_,a)=>n.push(e+o*m-r*_,a,t+r*m+o*_),d=(m,_,a,s,L,M)=>{let y=n.length/3;for(let p of[L,M])for(let[h,i]of[[m,a],[_,a],[_,s],[m,s]])f(h,i,p);for(let p of[[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]])c.push(y+p[0],y+p[1],y+p[2],y+p[0],y+p[2],y+p[3])},b=(m,_,a,s,L,M=10)=>{let y=n.length/3;for(let p of[s,L])for(let h=0;h<M;h++){let i=h/M*Math.PI*2;f(m+a*Math.cos(i),_+a*Math.sin(i),p)}for(let p=0;p<M;p++){let h=(p+1)%M;c.push(y+p,y+M+p,y+h,y+h,y+M+p,y+M+h),p>1&&c.push(y+M,y+M+p,y+M+p-1)}};d(ne.s[0]+.01,ne.s[1]-.01,-ne.t+.01,ne.t-.01,ze.y[0]+.006,ne.top-.012);for(let m of[-1,1])d(ne.s[0]+.01,ne.s[1]-.01,m*(re.t-re.w+.01),m*(re.t+re.w-.01),re.y[0]-.004,re.y[1]-.012);for(let m of[-1,1])b(0,m*Z.middle,Pe.r-.01,-.4,re.y[1]-.012);b(Z.mooring[0],Z.mooring[1],Ee.r-.01,-.4,re.y[1]-.012);for(let m of[-1,1])for(let _ of[-1,1])d(m*Z.end[0]-Qe.s+.01,m*Z.end[0]+Qe.s-.01,_*Z.end[1]-Qe.t+.01,_*Z.end[1]+Qe.t-.01,-.4,ze.y[0]+.01);let S=new Ne;S.setAttribute("position",new Xe(n,3)),S.setIndex(c);let g=new ve(S,new qe({colorWrite:!1,depthWrite:!1,side:He}));return g.name="Jetty shade",g.castShadow=!0,g.layers.set(ur),g.userData.shadowStatic=!0,g}var Fa=[.04,-.92],It=(()=>{let e=[],t=50;for(let o of[-1,1]){let r=o<0?.42:-.36;for(let[n,c]of[[ne.s[0]-.012,r-.004],[r+.004,ne.s[1]+.012]]){t++;let f=Math.round((c-n)/.85);for(let d=0;d<f;d++)e.push([n+(c-n)*(d+.5)/f+.05*(Ge(t*5+d)-.5),o])}}return e})(),Xn=`
uniform sampler2D uWoodTile; uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${Fa[0]},${Fa[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${re.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(re.t-re.w).toFixed(4)}+lean.y*up),${(re.t-re.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${Z.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(Pe.top-.02).toFixed(3)}-y)); if(q.y<${Z.middle}) in_=max(in_,${Pe.r}-length(a-lean*t));
  a=q-vec2(${Z.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${Ee.top.toFixed(3)}-y)); if(q.y<${Z.mooring[1]}) in_=max(in_,${Ee.r}+.012*step(abs(t-${(Ee.tie-ne.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${Ga-.5}){

    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y)),rr=clamp(o.y/.020,0.,1.);
    vec3 nn=normalize(n),up_=abs(nn.y)>.5?vec3(0.,0.,1.):vec3(0.,1.,0.),e1=normalize(cross(nn,up_)),e2=cross(nn,e1),dn=normalize(nn*sqrt(max(0.,1.-rr*rr*.80))+(e1*cos(a)+e2*sin(a))*rr*.90);
    float lit=smoothstep(-.15,.95,dot(dn,normalize(vec3(.62,.64,.45))));
    vec3 c=mix(vec3(.112,.088,.066),vec3(.104,.062,.036),rust)*(.56+1.10*lit); c+=vec3(.11,.09,.07)*smoothstep(.82,.97,lit)*(1.-rr)*(.4+.6*near); return c*(1.-.55*rim);
  }
  if(id>${vt-.5}&&id<${vt+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.06*bnNoise(vec2(o.x*21.,o.y*2.)),      /* (the strands straight about it, as the line's are: a wobble of a third of a strand had painted them in zigzags, a snake's back at a stride) */k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);

    float fib=bnNoise(vec2(lay*26.+floor(lay)*7.,o.x*24.+o.y*.6)),fuzz=smoothstep(.74,.82,bnNoise(vec2(lay*41.,o.x*61.)))*back,worn=back*smoothstep(.45,.62,bnNoise(vec2(o.x*9.,floor(lay)*3.1)));
    c*=1.+.26*near*(fib-.5)*(1.-cleft); c=mix(c,vec3(.560,.455,.320),.34*near*fuzz); c=mix(c,vec3(.470,.360,.235),.30*worn*(1.-far));
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${io-.5}&&id<${io+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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

  if(kerb){ const vec2 KB[${It.length}]=vec2[${It.length}](${It.map(([e,t])=>`vec2(${e.toFixed(4)},${t.toFixed(1)})`).join(",")}); float wp=0.;
    for(int i=0;i<${It.length};i++){ vec2 b=KB[i]; if(b.y*q.y<0.) continue; float dx=q.x-b.x; if(abs(dx)>.20) continue; float my=bnHash(b*13.1);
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
`;function Yn(e,t){let o=e.onBeforeCompile;e.onBeforeCompile=r=>{o.call(e,r),Object.assign(r.uniforms,{uPierSea:t,uWoodTile:ke,uPierLow:Pt,uPierNone:Lt,uPierHour:fr}),r.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),r.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Lr+Rr+Xn+r.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-cut-planes"}var{sin:De,cos:Ze,PI:Te,min:st,max:Ut,hypot:Ia}=Math,so=2*Te,$a=100,Ka=200,Qn={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},j=Qn,lo={front:{planks:[.212,.222,.236,.216,.206],straps:[.268,1.622],ledge:.062,light:eo.front,hand:[.962,.985],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:eo.rear,hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},co=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function Xa(e,t){let[o,r]=co(t),n=(S,g,m)=>[t.x[0]+S,t.y[0]+g,t.hinge[1]+t.side*m],c=[],f=e.count;e.shift=S=>{let g=n(...S);return c.push(g),g};function d(S,g){let m=e.index.length,_=n(...S);g();let a=0;for(let s=m;s<e.index.length;s+=3){let[L,M,y]=[0,1,2].map(p=>c[e.index[s+p]-f].map((h,i)=>h-_[i]));a+=L[0]*(M[1]*y[2]-M[2]*y[1])+L[1]*(M[2]*y[0]-M[0]*y[2])+L[2]*(M[0]*y[1]-M[1]*y[0])}if(a<0)for(let s=m;s<e.index.length;s+=3){let L=e.index[s+1];e.index[s+1]=e.index[s+2],e.index[s+2]=L}}function b(S,[g,m],_,a,{r:s=.005,id:L=1,kind:M=j.wood,edges:y=[M,M],rows:p=4,dip:h=0,ends:i=!0}={}){let l=(_[0]+_[1])/2,u=(_[1]-_[0])/2,x=(g+m)/2,v=(R,T)=>h&&T>l?h*Ut(0,1-((R-x)/(.4*(m-g)))**2)**2:0,w=(R,T,W)=>{let D=T-v(R,T);return S==="y"?[T,R,W]:[R,D,W]},k=s>0,z=k?[[[_[0]+s,a[1]],[_[1]-s,a[1]],M],[[_[1]-s,a[1]],[_[1],a[1]-s],j.arris],[[_[1],a[1]-s],[_[1],a[0]+s],y[1]],[[_[1],a[0]+s],[_[1]-s,a[0]],j.arris],[[_[1]-s,a[0]],[_[0]+s,a[0]],M],[[_[0]+s,a[0]],[_[0],a[0]+s],j.arris],[[_[0],a[0]+s],[_[0],a[1]-s],y[0]],[[_[0],a[1]-s],[_[0]+s,a[1]],j.arris]]:[[[_[0],a[1]],[_[1],a[1]],M],[[_[1],a[1]],[_[1],a[0]],y[1]],[[_[1],a[0]],[_[0],a[0]],M],[[_[0],a[0]],[_[0],a[1]],y[0]]],P=([R,T])=>[st(_[1]-s,Ut(_[0]+s,R)),st(a[1]-s,Ut(a[0]+s,T))],E=k?[[g,g+s,1,0],[g+s,m-s,p],[m-s,m,1,1]]:[[g,m,p]];e.id=L,d(w(x,l,(a[0]+a[1])/2),()=>{for(let[R,T,W]of z)for(let[D,A,N,C]of E)e.net(N,1,(H,q)=>{let O=[R[0]+(T[0]-R[0])*H,R[1]+(T[1]-R[1])*H],I=D+(A-D)*q;(C===0&&q===0||C===1&&q===1)&&(O=P(O)),e.put(w(I,...O),I-x,O[0]-l,C===void 0?W:j.arris)});if(i)for(let R of[g,m])e.net(1,1,(T,W)=>e.put(w(R,_[0]+s+T*2*(u-s),a[0]+s+W*(a[1]-a[0]-2*s)),T*2*u,W*(a[1]-a[0]),j.end));if(i){let R=e.index.length;for(let T=R-6;T<R;T+=3){let W=e.index[T+1];e.index[T+1]=e.index[T+2],e.index[T+2]=W}}})}return{W:o,H:r,at:n,solid:d,stock:b}}function Ua(e,t,o){let{a:r,y:n,w:c,tall:f}=e,d=c+o;if(!f)return Array.from({length:t+1},(g,m)=>[r+d*Ze(m/t*so),n+d*De(m/t*so)]);let b=Array.from({length:t-5},(g,m)=>[r+d*Ze(m/(t-6)*Te),n+.04+d*De(m/(t-6)*Te)]),S=n-f-o;return[...b,b.at(-1),[r-d,S],[r-d,S],[r+d,S],[r+d,S],b[0]]}function Zn(e,t,o){let r=lo[t.id],{W:n,H:c,solid:f,stock:d}=Xa(e,t),b=-.045,S=o&&tt.value,g=0;r.planks.forEach((p,h)=>{let i=h===r.planks.length-1,l=i?n:g+p,u=.0011*De(h*2.4+1);d("y",[.004,c],[g,l],[b-u,u],{r:o?.0058:0,id:h+1,edges:[h?j.dark:j.wood,i?j.wood:j.dark],rows:4}),g=l});for(let[p,h]of r.straps.entries()){let i=(r.ledges||r.straps)[p];d("a",[.046,n-.046],[i-r.ledge,i+r.ledge],[b-.03,b+.001],{r:o?.009:0,id:8+p,rows:4});let l=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],u=o?l:l.filter((x,v)=>[0,1,4,6,9,11,13].includes(v));if(e.id=20+p,f([.11,h,-.002],()=>{for(let x=0;x<(o?4:1);x++)e.net(u.length-1,1,(v,w,k,z)=>{let[P,E]=u[z],R=st(.0042,E*.45),T=.0062-.0016*P/.23,W=o?[[-E,-.002],[-E+R,T],[0,T+(P>.176?.0036:.0012)],[E-R,T],[E,-.002]][x+k]:[k?E:-E,.005];e.put([P,h+W[0],W[1]],P,W[0],j.iron)})}),S?f([0,h,0],()=>ot(S.knuckle,([x,v,w])=>[x,h+v,w],e.put,e.index)):f([0,h,0],()=>e.turned([0,h,0],[0,1,0],o?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],j.iron,o?8:5)),o)for(let x of[.046,.118])f([x,h,.004],()=>e.turned([x,h,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],j.iron,7));if(o)for(let x=0;x<5;x++){let v=.105+x*(n-.21)/4;f([v,i,b-.029],()=>e.turned([v,i,b-.029],[0,0,-1],[[0,.008],[.0046,0]],j.iron,6))}}if(S){e.id=10;let p=S["brace_"+t.id];f([n/2,c/2,b-.011],()=>ot(p,([h,i,l])=>[h,i,b-l],e.put,e.index))}e.id=9,S?f([n/2,.03,.015],()=>{let{pos:p,index:h}=S.weather,i=[];for(let l=0;l<p.length;l+=3){let u=p[l]<0?.035+p[l]+.1:n-.01+p[l]-.1;i.push(e.put([u,p[l+1],p[l+2]],u-n/2,p[l+1],j.wood))}for(let l of h)e.index.push(i[l])}):d("a",[.035,n-.01],[.006,o?.056:.05],[0,.028],{r:o?.004:0,id:9,rows:o?3:1,ends:o});let{light:m}=r,_=o?m.tall?30:28:14;for(let[p,h]of[[.001,1],[b-.001,-1]]){e.id=30+h;let i=o?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],l=0,u=i.map(([k])=>Ua(m,_,k));f([m.a,m.y,p],()=>e.net(i.length-1,u[0].length-1,(k,z,P,E)=>{P||(l=E?l+Ia(i[E][0]-i[E-1][0],i[E][1]-i[E-1][1]):0),e.put([...u[E][P],p+h*i[E][1]],k*(m.tall?1.05:.75),l,j.turned)}));let x=Ua(m,_,.001),v=p+h*.003;f([m.a,m.y,p-h*.02],()=>{let k=e.put([m.a,m.y,v],0,0,j.pane),z=x.map(([P,E])=>e.put([P,E,v],P-m.a,E-m.y,j.pane));for(let P=1;P<z.length;P++)e.index.push(k,z[P-1],z[P])});let w=(k,z,P)=>d(k,z,[P-.0055,P+.0055],h>0?[v-.002,v+.0105]:[v-.0105,v+.002],{r:o?.003:0,id:40,kind:j.turned,rows:1,ends:!1});m.tall?(w("y",[m.y-m.tall,m.y+.04+m.w],m.a),w("a",[m.a-m.w,m.a+m.w],m.y+.012)):(w("y",[m.y-m.w,m.y+m.w],m.a),w("a",[m.a-m.w,m.a+m.w],m.y))}let[a,s]=r.hand,L=o&&tt.value;for(let[p,h]of[[.001,1],[b-.001,-1]]){e.id=50;let i=(u,x)=>f(x,()=>ot(L[u],([v,w,k])=>[a+v,s+w,p+h*k],e.put,e.index)),l=(u,x)=>1+(x<.45?(r.ring?.115:.05)*Ze((r.ring?4:6)*u):0);if(L?i(r.ring?"rose4":"rose6",[a,s,p+h*.004]):f([a,s,p],()=>e.turned([a,s,p],[0,0,h],o?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],j.iron,o?20:8,l)),o){let u=s-.118;f([a,u,p],()=>e.turned([a,u,p],[0,0,h],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],j.iron,18,x=>1/Ia(Ze(x)/.62,De(x)/1.25)*1)),f([a,u,p],()=>e.turned([a,u+.006,p+h*.0046],[0,0,h],[[0,.0058],[2e-4,0]],j.dark,10)),f([a,u,p],()=>e.net(1,1,(x,v)=>e.put([a+(x-.5)*(.004+.004*(1-v)),u-.013+v*.018,p+h*.0048],0,0,j.dark)))}if(e.id=50+$a,L)i("boss",[a,s,p+h*.033]),r.ring?i("ring",[a,s-.04,p+h*.028]):i("lever",[a-.07,s,p+h*.04]);else if(f([a,s,p+h*.019],()=>e.turned([a,s,p+h*.019],[0,0,h],o?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],j.iron,o?12:6)),r.ring){let x=o?20:10,v=Array.from({length:x+1},(w,k)=>{let z=k/x*so+Te/2;return[a+.046*Ze(z),s-.046+.006+.046*De(z),p+h*(.03-.012*(1-De(z)))]});f([a,s-.046,p+h*.03],()=>e.cord(v,w=>.0056+.0026*De(Te*w)**4,j.iron,o?6:4,null,[0,0,1]))}else{let u=o?15:6,x=Array.from({length:u+1},(v,w)=>{let k=w/u,z=Ut(0,k-.8)/.2;return[a-.15*st(k/.8,1)-.013*De(z*Te*.9),s+.01*De(k*Te)-.005*k-.016*(1-Ze(z*Te*.9)),p+h*(.034+.01*De(st(1,k*2.2)*Te/2))]});f([a-.07,s,p+h*.04],()=>e.cord(x,v=>v<.001||v>.999?4e-4:.0118-.0052*v+.0022*De(Te*st(1,v/.8))**2,j.iron,o?8:5,v=>1+.16*Ze(2*v),[0,0,1]))}}let M=b-.003,y=s+.064;if(d("a",[n-.315,n-(tt.value?.049:.031)],[y-.0085,y+.0085],[M-.0085,M],{r:o?.0022:0,id:60+Ka,kind:j.iron,rows:2}),e.id=61,o){f([n-.315,y,b],()=>e.turned([n-.305,y,b],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],j.iron,12));let p=n-.165;f([p,y+.012,b-.008],()=>e.cord([[p,y-.024,b+.002],[p,y-.024,b-.012],[p,y-.016,b-.0185],[p,y+.032,b-.0185],[p,y+.04,b-.012],[p,y+.04,b+.002]],.0048,j.iron,6,null,[1,0,0]))}}function Jn(e,t,o){let r=lo[t.id],{W:n,solid:c,stock:f}=Xa(e,t),d=-.045,b=r.hand[1]+.064;f("a",[-.055,n+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:o?.008:.004,id:70,kind:j.sill,rows:o?16:6,dip:o?.0085:.006});let S=o&&tt.value;if(S){e.id=71;for(let m of r.straps)c([-.02,m-.04,0],()=>ot(S.pintle,([_,a,s])=>[_,m+a,s],e.put,e.index));c([n-.038,b,d-.015],()=>ot(S.keep,([m,_,a])=>[n-.018+m,b+_,d-a],e.put,e.index))}else o&&(e.id=71,f("y",[b-.038,b+.034],[n-.0275,n-.024],[d-.036,d-.004],{r:.001,id:71,kind:j.iron,rows:1}),f("y",[b-.02,b-.009],[n-.04,n-.026],[d-.03,d-.003],{r:.002,id:71,kind:j.iron,rows:1}),c([n-.038,b,d-.016],()=>e.cord([[n-.036,b-.014,d-.016],[n-.043,b-.008,d-.016],[n-.046,b+.006,d-.016]],m=>.0045-.0015*m,j.iron,5,null,[0,0,1])));{let[,m]=co(t),_=d-.001,a=(s,L,M,y)=>{let p=[[s,M],[L,M],[L,y],[s,y]].map(([h,i])=>e.put([h,i,_],0,0,j.dark));e.index.push(p[0],p[1],p[2],p[0],p[2],p[3],p[0],p[2],p[1],p[0],p[3],p[2])};e.id=72,a(n-.012,n+.06,0,m+.06),a(-.06,.012,0,m+.06),a(-.06,n+.06,m-.012,m+.06)}let g=Zt[t.id];e.shift=m=>m,br(e,g,t.side,o)}function Ya(e,t,o){let r=Wt();t(r,e,!0);let n=r.index.length;t(r,e,!1);let c=r.geometry(),f=c.index.array,d=new ue(f.slice(0,n),1),b=new ue(f.slice(n),1);return c.setIndex(d),c.computeBoundingBox(),c.computeBoundingSphere(),{geometry:c,lod:{near:d,far:null,on:"near",fine:[{error:o,index:b}]}}}var ei=e=>Ya(e,Zn,.006),ti=e=>Ya(e,Jn,.006),oi=`
uniform vec2 uGlazeHour; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorLight; uniform vec4 uDoorHand; uniform vec2 uDoorStraps, uDoorLedges; uniform vec4 uDoorCuts; uniform vec3 uDoorPale, uDoorDeep, uDoorMoves, uDoorLamp; uniform float uDoorStop; uniform sampler2D uWindowSky; uniform mat4 uDoorHome; varying vec3 vDoorWorld;
varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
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
    vec3 room=mix(vec3(.040,.021,.011),mix(vec3(.30,.185,.095),vec3(.66,.300,.080),uLanternOn),.92*exp(-1.9*dot(look-vec2(.28,-.30),look-vec2(.28,-.30))));
    room*=.82+.36*own;
    float up=smoothstep(-.7,1.3,look.y+.45*look.x+.3*(own-.5));
    vec3 sky=mix(vec3(.17,.24,.29),vec3(.56,.66,.70),up);
    float face=1.-abs(e.z), k=mix(.03+.26*up*up,.72,face*face)+.35*open;
    vec3 c=mix(room,sky,clamp(k,0.,1.));
    float gleam=smoothstep(.13,.02,abs(look.x*.72+look.y-.30-.25*own))+.5*smoothstep(.05,.01,abs(look.x*.72+look.y+.05-.25*own));
    float by=uDoorLight.w>.001?.012:0., barD=min(abs(g.x+.005),abs(g.y-by+.007));
    float bars=1.-.35*(1.-smoothstep(.004,.010,barD))*step(.006,min(abs(g.x),abs(g.y-by)));
    return (c+.07*gleam)*mix(.30,1.,shade)*bars;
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
${Sr}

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

`;function Va(e,t,o,r,n=null,c={}){let f=lo[e.id],[d,b]=co(e),S=Zt[e.id],g=(L,M,y,p)=>({value:new Ae(L,M,y,p)}),m=new qe({name:o?"door "+e.id+" still":e.paint}),_={uDoorAt:g(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Me(d,b)},uDoorLight:g(f.light.a,f.light.y,f.light.w,f.light.tall),uDoorHand:g(...f.hand,f.ring?1:0,f.ledge),uDoorStop:{value:tt.value?.stop?.0362:0},uDoorStraps:{value:new Me(...f.straps)},uDoorLedges:{value:new Me(...f.ledges||f.straps)},uDoorCuts:{value:new Ae(...f.planks.slice(0,4).map((L,M)=>f.planks.slice(0,M+1).reduce((y,p)=>y+p,0)))},uDoorPale:{value:new K(...f.pale)},uDoorDeep:{value:new K(...f.deep)},uDoorLamp:{value:new K(S.x,S.y,S.z)},uDoorMoves:r,uLanternOn:rt,uDoorHome:{value:new me},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...c};m.onBeforeCompile=L=>{n&&(n.updateWorldMatrix(!0,!1),_.uDoorHome.value.copy(n.matrixWorld).invert()),Object.assign(L.uniforms,_,{uWoodTile:ke,uGlazeHour:Ar}),L.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+L.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${$a}.?0.:own<${Ka}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),L.fragmentShader=at+Fe+zr+oi+L.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},m.customProgramCacheKey=()=>"the doors",t(m);let a=m.onBeforeCompile,s=m.customProgramCacheKey.bind(m);return m.onBeforeCompile=(L,M)=>{a(L,M),L.fragmentShader=L.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},m.customProgramCacheKey=()=>s()+"-doors",Tt(m,.744,"(1.-smoothstep(.45,.95,uDoorMoves.x))*smoothstep(-.030,-.012,vDoorP.z)","(uDoorHome*vec4(vDoorWorld,1.))"),m}function ri(e,t,o,r,n){let c={value:new K},f=ei(t),d=ti(t);e.geometry.dispose(),e.geometry=f.geometry,e.material=Va(t,o,!1,c,r,n);let b=new ve(d.geometry,Va(t,o,!0,c,r,n));b.name="IQ_door_"+t.id;for(let[S,g]of[[e,f.lod],[b,d.lod]])Object.assign(S.userData,{lod:g,houseWarp:!0,keepPainted:!0,basic:S.material,doorMoves:c.value,doorHardware:S!==e}),S.receiveShadow=!0;return e.userData.beside=b,r.add(b),[e,b]}var ai=e=>e!==0&&(e&1)===0,Qa=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,Za=(e,t,o)=>(e===4||e===6)&&t.length===(e-2)*3&&o.startsWith(t.join()+",");function Ja(e,t,o,r,n,c){if(e.getY(t+o-1)===e.getY(t)&&e.getX(t+o-1)===e.getX(t))return 0;let f=r+Math.min(e.getY(t),e.getY(t+1))*c.y-n;if(!(f>.05&&f<.8))return 0;for(let d=t;d<t+2;d++)e.setY(d,e.getY(d)-(f+.02)/c.y);return f}function en(e,t,o,r,n){let c=1/0,f=-1/0;for(let b=t;b<t+o;b++){let S=e.getY(b);S<c&&(c=S),S>f&&(f=S)}let d=r+c*n;return d>.03&&d<1&&(f-c)*n>.02?d+.02:0}function tn(e,t,o,r,n){if(!(r>.05&&r<1))return 0;let c=1/0,f=-1/0;for(let d=t;d<t+o;d++){let b=e.getY(d);b<c&&(c=b),b>f&&(f=b)}if(r+c*n>.06||(f-c)*n<.02)return 0;for(let d=t;d<t+o;d++)e.setY(d,e.getY(d)+r/n);return r}function on(e,t,o){let r=n=>Math.max(-32767,Math.min(32767,Math.round(n)));for(let n=0;n<t.length;n++){let c=3*(t[n]+o[n]-2),f=c+3,d=c-6,b=c-3,S=0,g=0;for(let _=0;_<3;_++){let a=e[c+_]+e[f+_]-e[d+_]-e[b+_],s=e[f+_]-e[c+_];S+=a*a/4,g+=s*s}let m=Math.min(.8,.9*Math.sqrt(g)/Math.max(1,Math.sqrt(S)));for(let _=0;_<3;_++){let a=(e[c+_]+e[f+_])/2,s=a+m*(a-(e[d+_]+e[b+_])/2),L=.03*(e[f+_]-e[c+_]);e[c+_]=r(s-L),e[f+_]=r(s+L)}}}var ni=.27,ii=.23,fo=.22;function rn(e,t,o,r){let n=0,c=[0,0,0,0];for(let f=o;f<r;){if(!ai(t[f*4+3])){f++;continue}let d=f*3;f+=8;let b=0,S=0,g=!1,m=0,_=0,a=0,s=0,L=0,M=0;for(let l=0;l<4;l++){let u=d+l*6,x=e[u+3]-e[u],v=e[u+4]-e[u+1],w=e[u+5]-e[u+2],k=(e[u]+e[u+3])/2,z=(e[u+1]+e[u+4])/2,P=(e[u+2]+e[u+5])/2;c[l]=Math.sqrt(x*x+v*v+w*w),c[l]>S&&(S=c[l]),l&&(b+=Math.sqrt((k-s)**2+(z-L)**2+(P-M)**2),x*m+v*_+w*a<0&&(g=!0)),m=x,_=v,a=w,s=k,L=z,M=P}if(!b||!g&&S<=ni*b&&c[3]<=fo*1.6*S)continue;n++;let y=Math.min(1,ii*b/S),p=0,h=0,i=0;for(let l=0;l<4;l++){let u=d+l*6,x=(e[u+3]-e[u])*p+(e[u+4]-e[u+1])*h+(e[u+5]-e[u+2])*i<0?-1:1,v=x*.5*y*(l===3&&c[3]>fo*S?fo*S/c[3]:1);for(let w=0;w<3;w++){let k=(e[u+w]+e[u+w+3])/2,z=v*(e[u+w+3]-e[u+w]);e[u+w]=Math.round(k-z),e[u+w+3]=Math.round(k+z)}p=e[u+3]-e[u],h=e[u+4]-e[u+1],i=e[u+5]-e[u+2]}}return n}async function an(e,t,o,r){let n=new Uint32Array(e.count+1),c=new Uint16Array(e.count),f=0;for(let d=0;d<e.count;d++){d&&!(d&16383)&&await r();let b=e.getX(d);n[d+1]=n[d]+b,c[d]=Math.round(t.getX(d)*65535),(!o||c[d]<32768||c[d]===65535)&&(f+=b)}return{fileStart:n,bph:c,capacity:f}}function mo(e){let t=e.position,o=e.color,r=e._height4;return!(Object.keys(e).length!==3||!t?.normalized||!o?.normalized||!r?.normalized||t.itemSize!==3||o.itemSize!==3||r.itemSize!==4||t.data?.stride!==4||o.data?.stride!==4||t.offset||o.offset||r.isInterleavedBufferAttribute||t.count!==o.count||t.count!==r.count||!(t.array instanceof Int16Array&&o.array instanceof Uint8Array&&r.array instanceof Uint8Array))}async function nn(e,t,o,r,n=!1){let c=e.position,f=e.color,d=e._height4;if(!mo(e))return null;let b=c.array,S=f.array,g=d.array,m=t.length-1,_=t[m],a=n||_===c.count,s=a?b:new Int16Array(3*_),L=a?S:new Uint8Array(4*_);function M(y,p){let h=3*t[y],i=4*t[y];for(let l=y;l<p;l++){let u=4*t[l+1];for(let x=4*o[l];i<u;x+=4)s[h++]=b[x],s[h++]=b[x+1],s[h++]=b[x+2],L[i++]=S[x],L[i++]=S[x+1],L[i++]=S[x+2],L[i++]=g[x]}}for(let y=0;y<m;y+=8192)y&&await r(),M(y,Math.min(y+8192,m));return{position:new ue(s.subarray(0,3*_),3,!0),rgb:L.subarray(0,4*_),paint:uo(L)}}function uo(e){return(t,o,r)=>{let n=new kt(e.subarray(4*o,4*r),4);t.setAttribute("color",new et(n,3,0,!0)),t.setAttribute("_height4",new et(n,1,3,!0))}}async function si({o:e,mat:t,name:o,table:r,meshes:n,homeInverse:c,groundY:f,ground:d,footprint:b,half:S,maxWidth:g,knobs:m,rootQuant:_,windify:a,breathe:s,expanded:L,lay:M=null}){let y=e.geometry,p=r.geometry||r.children[0]?.geometry;ra({type:"stage",stage:"expanding"});let h=performance.now(),i=li(e,r,{homeInverse:c,groundY:f,ground:d,footprint:b,half:S,maxWidth:g,breathe:s}),l=M&&fi(i.attrs)&&await M(i).catch(D=>(console.warn("the meadow off the thread",D),null))||(pi(i)?null:await ci(i));if(!l)throw new Error("the meadow's streams went to its worker and did not come back");let{nb:u,nv:x,v,patterns:w,streams:k,packed:z,chunks:P,rq:E}=l;_.c.value.set(...E.c),_.h.value.set(...E.h);for(let D of P)D.cells.knobs=m;let R=(D,A,N)=>D.isInterleavedBufferAttribute?new et(D.data,D.itemSize,D.offset+A*D.data.stride,D.normalized):new ue(D.array.subarray(A*D.itemSize,N*D.itemSize),D.itemSize,D.normalized);r.removeFromParent(),p.dispose(),L(),console.info(`meadow repack: ${u} blades, ${v+" of "+x+(S?" verts (phone: half the blades)":" verts")}, ${w} patterns, ${P.length} sub-chunks (uint16) expanded in ${(performance.now()-h).toFixed(0)} ms${l.off?" (off the thread)":""}`),e.updateWorldMatrix(!0,!1);let T=new K;e.matrixWorld.decompose(new K,new Qt,T),t.vertexColors=!0,t.needsUpdate=!0,a(t,"blade",!0,T.toArray(),!0,!0,!0);let W=[];P.forEach((D,A)=>{let N=new Ne;for(let[q,O]of Object.entries(k))N.setAttribute(q,R(O,D.vA,D.vB));z&&z.paint(N,D.vA,D.vB),N.setIndex(new ue(D.index,1)),D.index=null;let C=new Ke;C.min.set(...D.min).divide(e.scale),C.max.set(...D.max).divide(e.scale),N.boundingBox=C,N.boundingSphere=C.getBoundingSphere(new Vo),N.userData=y.userData;let H;A===0?(H=e,e.geometry=N):(H=new ve(N,e.material),H.name=e.name+"_c"+A,H.userData=e.userData,H.castShadow=e.castShadow,H.receiveShadow=e.receiveShadow,e.parent.add(H),H.position.copy(e.position),H.quaternion.copy(e.quaternion),H.scale.copy(e.scale),n.push(H)),W.push(H),sa.push({mesh:H,c:D})}),y.dispose(),console.info(`blades: ${W.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:o,cast:!1,receive:!0,response:"meadow"}}function li(e,t,o){let r=e.geometry,n=t.geometry||t.children[0]?.geometry,c={root:n.attributes.position,col:n.attributes.color||null,ph:n.attributes._phase,cnt:n.attributes._count,pat:n.attributes._pattern};t.updateWorldMatrix(!0,!1);let f=(t.geometry?t:t.children[0]).matrixWorld;return{attrs:{...r.attributes},patterns:r.userData?.patterns||[],tex:n.userData||{},T:c,TM:f,scale:e.scale,...o}}async function ci({attrs:e,patterns:t,tex:o,T:r,TM:n,scale:c,homeInverse:f,groundY:d,ground:b,footprint:S,half:g,maxWidth:m,breathe:_}){let a={attributes:e},s=new K,L=!!a.attributes.color,M=r.root.count,y=a.attributes.position.count,p={scale:c},h=Uint16Array.from({length:M},(B,F)=>r.pat.getX(F)),i=t.map(B=>B.join()===Ht),l=t.map(B=>B.length/3),u=t.map(B=>B.join()===Ht?g?ca:la:B),x=ia(a,p.scale,f,b,S),v=g,{fileStart:w,bph:k,capacity:z}=await an(r.cnt,r.ph,v,_),P=new Int16Array(z*4),E=L?null:new Uint8Array(z*3),R=new Uint16Array(z),T=0,W=t.map(B=>Za(Math.max(...B)+1,B,Ht)),D=[],A=[],N=new Uint32Array(M+1),C=new Float32Array(M*3);for(let B=0;B<M;B++){(B&16383)===0&&B&&await _({type:"stage",stage:"expanding",frac:.6*B/M});let F=Math.round(r.root.getX(B)*32767),$=Math.round(r.root.getY(B)*32767),de=Math.round(r.root.getZ(B)*32767);s.set(F,$,de).divideScalar(32767).applyMatrix4(n),C[B*3]=s.x,C[B*3+1]=s.y,C[B*3+2]=s.z;let ie=w[B+1]-w[B],se=k[B];if(N[B]=T,k[B]=se===65535?0:se,v&&k[B]>=ua)continue;let Q=x(s.x,s.y,s.z,w[B],ie,k[B]/65535),U=Q?ie:v?0:ie&1;if(!U)continue;let V=Q?na(s.x,s.y,s.z,f,d,a.attributes.position,w[B],p.scale):0;Q&&!W[h[B]]&&(V-=en(a.attributes.position,w[B],ie,s.y+V-d(s.x,s.z),p.scale.y)),Q&&W[h[B]]&&(D.push(T),A.push(ie),Ja(a.attributes.position,w[B],ie,s.y,d(s.x,s.z),p.scale)),Q&&(V-=tn(a.attributes.position,w[B],ie,s.y+V-d(s.x,s.z),p.scale.y));let X=$+Math.round(V*(32767/n.elements[5])),_e=Qa(Q,ie===8&&i[h[B]]);for(let pe=0;pe<U;pe++){let ye=(T+pe)*4;P[ye]=F,P[ye+1]=X,P[ye+2]=de,P[ye+3]=_e,R[T+pe]=se}if(E){let pe=Math.round(r.col.getX(B)*255),ye=Math.round(r.col.getY(B)*255),wt=Math.round(r.col.getZ(B)*255);for(let We=0;We<U;We++)E[(T+We)*3]=pe,E[(T+We)*3+1]=ye,E[(T+We)*3+2]=wt}T+=U}N[M]=T,w[M]!==y&&console.warn("meadow repack: vertex count mismatch",w[M],y);let H=B=>N[B+1]>N[B]&&P[N[B]*4+3]!==0,q={};{let B=new K,F=new Qt,$=new K;n.decompose(B,F,$),Math.abs(F.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),q.c=B.toArray(),q.h=$.toArray()}a.attributes._height&&!a.attributes._height4&&(a.attributes._height4=a.attributes._height,delete a.attributes._height);let O={},I=B=>{let F=B.isInterleavedBufferAttribute?B.data.array:B.array,$=B.itemSize,de=B.isInterleavedBufferAttribute?B.data.stride:$,ie=B.isInterleavedBufferAttribute?B.offset:0,se=new F.constructor(T*$);for(let Q=0;Q<M;Q++){let U=N[Q+1]-N[Q];if(!U)continue;let V=N[Q]*$,X=w[Q]*de+ie;for(let _e=0;_e<U;_e++,V+=$,X+=de)for(let pe=0;pe<$;pe++)se[V+pe]=F[X+pe]}return new ue(se,$,B.normalized)},G=await nn(a.attributes,N,w,_,!v);if(G){O.position=G.position,on(G.position.array,D,A);for(let B=0;B<M;B+=32768)rn(G.position.array,P,N[B],N[Math.min(M,B+32768)]),await _()}else for(let[B,F]of Object.entries(a.attributes))O[B]=T<y?I(F):F;v&&await _(),O._root3q=new ue(P.subarray(0,T*4),4,!0),O._phase=new ue(R.subarray(0,T),1,!0),E&&(O.color=new ue(E.subarray(0,T*3),3,!0));let J=fa(O,N,p.scale,n,m,null),ae=o.bladeChunks&&o.bladeChunks.length?o.bladeChunks:[{bladeStart:0,bladeCount:M}],ee=(B,F)=>s.set(B[F],B[F+1],B[F+2]).divideScalar(32767).applyMatrix4(n).toArray().map(Math.fround),Y=(B,F,$)=>{if(!B.runs)return te(F,$);let de=Math.ceil(B.bladeCount/4),ie=B.runs.slice(Math.floor((F-B.bladeStart)/de),Math.ceil(($-B.bladeStart)/de)),se=ie.map(U=>ee(U,0)),Q=ie.map(U=>ee(U,3));return{min:[0,1,2].map(U=>Math.min(...se.map(V=>V[U]))),max:[0,1,2].map(U=>Math.max(...Q.map(V=>V[U])))}};function te(B,F){let $=1/0,de=1/0,ie=1/0,se=-1/0,Q=-1/0,U=-1/0;for(let V=B*3;V<F*3;V+=3){let X=C[V],_e=C[V+1],pe=C[V+2];$=Math.min($,X),de=Math.min(de,_e),ie=Math.min(ie,pe),se=Math.max(se,X),Q=Math.max(Q,_e),U=Math.max(U,pe)}return{min:[$,de,ie],max:[se,Q,U]}}let Le=[];for(let B=0;B<ae.length;B++){let F=ae[B],$=F.bladeStart+F.bladeCount,{min:de,max:ie}=Y(F,F.bladeStart,$),se=F.max?[0,1,2].map(X=>Math.max(F.max[X]-ie[X],de[X]-F.min[X],0)):[1,1,1],Q=Math.ceil(F.bladeCount/4),U=v?N:w,V=F.bladeStart;for(;V<$;){let X=V,_e=0;for(;X<$&&X-V<Q;){let oe=U[X+1]-U[X];if(_e+oe>65535)break;_e+=oe,X++}X===V&&(X=V+1);let pe=1048576,ye=J(V,X),{tileOf:wt}=ye,We=new Float64Array(X-V),je=0,Xt=0,yo=0;for(let oe=V;oe<X;oe++)H(oe)&&(We[je++]=(wt[oe-V]*65536+k[oe])*pe+(oe-V),Xt+=l[h[oe]]||0,yo+=u[h[oe]]?.length||0);We.subarray(0,je).sort();let Yt=new Uint16Array(Xt*3+yo),wo=new Float32Array(je),bo=new Uint32Array(je),So=new Uint32Array(je),Mo=Xt*3,ko=N[V],gn=N[X],zo=0,Po=0,Lo=Mo;ye.first=new Uint32Array(ye.groups[0].length+1).fill(je),delete ye.tileOf;for(let oe=0;oe<je;oe++){let lt=V+We[oe]%pe,_n=k[lt];for(;Po<=wt[lt-V];)ye.first[Po++]=oe;let Ao=t[h[lt]],To=N[lt]-ko;for(let $e=0;$e<Ao.length;$e++)Yt[zo++]=To+Ao[$e];wo[oe]=Math.fround(_n/65535),bo[oe]=zo;let Wo=u[h[lt]];for(let $e=0;$e<Wo.length;$e++)Yt[Lo++]=To+Wo[$e];So[oe]=Lo}let{min:Eo,max:Do}=Y(F,V,X);for(let oe=0;oe<3;oe++)Eo[oe]-=se[oe],Do[oe]+=se[oe];Le.push({vA:ko,vB:gn,index:Yt,min:Eo,max:Do,lodR1:wo,lodEnd:bo,slimEnd:So,whole:Mo,cells:ye}),V=X}await _({type:"stage",stage:"expanding",frac:.6+.4*(B+1)/ae.length})}return{nb:M,nv:y,v:T,patterns:t.length,streams:O,packed:G,chunks:Le,rq:q}}var fi=e=>mo(Object.fromEntries(Object.entries(e).map(([t,o])=>[t==="_height"&&!e._height4?"_height4":t,o]))),mi=e=>[...Object.values(e.attrs),...Object.values(e.T)].filter(Boolean).map(t=>t.array),ui=e=>[...new Set(mi(e).map(t=>t.buffer))],di=(e,t)=>{e.attrs=xt(t.attrs,po),e.T=xt(t.T,po)},pi=e=>[...Object.values(e.attrs),...Object.values(e.T)].some(t=>t&&!(t.isInterleavedBufferAttribute?t.data.array:t.array).byteLength),sn=e=>e&&(e.isInterleavedBufferAttribute?{i:1,array:e.data.array,stride:e.data.stride,itemSize:e.itemSize,offset:e.offset,normalized:e.normalized}:{array:e.array,itemSize:e.itemSize,normalized:e.normalized}),po=e=>e&&(e.i?new et(new kt(e.array,e.stride),e.itemSize,e.offset,e.normalized):new ue(e.array,e.itemSize,e.normalized)),xt=(e,t)=>Object.fromEntries(Object.entries(e).map(([o,r])=>[o,t(r)]));function hi({attrs:e,patterns:t,tex:o,T:r,TM:n,scale:c,homeInverse:f,ground:d,footprint:b,half:S,maxWidth:g},m){let _=d?.tex?.image,a=d?.uniforms.uGroundBox.value;return{attrs:xt(e,sn),patterns:t,tex:o,T:xt(r,sn),TM:n.elements.slice(),scale:c.toArray(),homeInverse:f?Array.from(f):null,grid:m,ground:_?.data?{image:{data:_.data,width:_.width,height:_.height},box:[a.x,a.y,a.z,a.w]}:null,footprint:b,half:S,maxWidth:g}}function vi(e){let t=(o,r)=>new Ke(new K(o[r],o[r+1],o[r+2]),new K(o[r+3],o[r+4],o[r+5]));for(let o of e.chunks)o.cells.groups=o.cells.groups.map(r=>Array.from({length:r.length/6},(n,c)=>t(r,6*c)));return{...e,streams:xt(e.streams,po),packed:{paint:uo(e.packed.rgb)},off:!0}}var xi=`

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
}`,gi=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function _i(e,t,o,r,n,c=null,f=!1){e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uGardenSun:t,uGardenLive:n,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),f&&(d.uniforms.uTimber=Tr(),d.uniforms.uWoodTile=ke,d.uniforms.uLanternOn=rt,d.vertexShader=`varying vec3 vPlank;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),d.fragmentShader=`uniform mat4 modelMatrix;
`+at+Wr+gi+xi+Fe+ta+ar+`varying vec3 vPlank;
`+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        }`)),f&&(d.uniforms.uGardenBrush=Dt()),c&&(d.uniforms.uSillFlowerDetail={value:c},d.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),d.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+d.fragmentShader),d.vertexShader=d.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),d.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+d.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),d.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+r+d.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uGardenSun,uGardenLive));
      float facing=sceneFacing(vGardenNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uGardenLive);
      outgoingLight=diffuseColor.rgb*(.72+.60*facing*visibility)*sceneShadowContrast(facing*visibility);
      ${f?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${c?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v924-"+!!c+"-"+f}function yi(e,t,o,r=[],n=!1,c=!0){let f=(v,w,k)=>new e.Vector3(v,w,k),d=[],b=[],S=[],g=null;function m(v,w,k,z){let P=new e.Color(z);for(let E of[v,w,k])d.push(E.x,E.y,E.z),b.push(P.r,P.g,P.b),g?S.push(...g(E)):S.push(0,0,0)}function _(v,w,k,z){let P=w.clone().sub(v).normalize(),E=P.clone().cross(Math.abs(P.z)<.9?f(0,0,1):f(0,1,0)).normalize(),R=P.clone().cross(E),T=W=>E.clone().multiplyScalar(k*Math.cos(W*Math.PI/3)).addScaledVector(R,k*Math.sin(W*Math.PI/3));for(let W=0;W<6;W++){let D=T(W),A=T(W+1),N=v.clone().add(D),C=w.clone().add(D),H=v.clone().add(A),q=w.clone().add(A);m(N,H,C,z),m(H,q,C,z),m(w,C,q,z)}}function a(v){let w=new e.BufferGeometry;w.setAttribute("position",new e.Float32BufferAttribute(d,3)),w.setAttribute("color",new e.Float32BufferAttribute(b,3)),w.computeVertexNormals(),w.computeBoundingBox(),w.computeBoundingSphere();let k=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});w.setAttribute("mill",new e.Float32BufferAttribute(S,3)),k.customProgramCacheKey=()=>"painted-sills",k.onBeforeCompile=P=>{P.uniforms.uWoodTile=ke,P.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+P.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),P.fragmentShader=Fe+`varying vec3 vMill;
`+P.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(k),Tt(k);let z=new e.Mesh(w,k);return z.name=v,z.userData.doorHardware=!1,z.userData.houseWarp=!0,z.userData.keepPainted=!0,z.receiveShadow=!0,o.add(z),z}let s=v=>{let w=v.geometry.boundingBox;return w.max.x-w.min.x<w.max.z-w.min.z?"gable":w.min.z>-3.52?"front":"rear"},L=0;function M(v,w,k,{door:z,pair:P,wall:E,underEave:R,sunk:T=0}){let W=w/2,D=k/2,A=z?.092:.066,N=[4601385,11045210,7760717,11835493,5589042];function C(I,G,J,ae,ee,Y,te,Le=N){let B=ee/2,F=Math.min(.011,B*.42),$=[[-B,Y],[-B,te-F],[-B+F,te],[B-F,te],[B,te-F],[B,Y]],de=++L*.381;function ie(U){return $.map(([V,X])=>{let _e=I?v(G+V,J+U,X):v(G+U,J+V,X);return _e.boardUV=[U+de,V+X*.46+de*.37,1],_e})}let se=ie((I?-1:1)*ae/2),Q=ie((I?1:-1)*ae/2);g=U=>U.boardUV;for(let U=0;U<5;U++)m(se[U],se[U+1],Q[U],Le[U]),m(Q[U],se[U+1],Q[U+1],Le[U]),U>0&&U<5&&(m(se[0],se[U],se[U+1],6047541),m(Q[0],Q[U],Q[U+1],7559744));g=null}let H=[3615524,7821113,5325358,8874305,4272676],q=W+(z?.006:-.025),O=2*(q+A);for(let I of[-1,1]){let G=I*(q+A/2);C(!0,G,0,k,A,-.028,.053-T),C(!0,I*(q+.008),0,k,.016,.049,.067,H);for(let J of[D-.072,.082-D])_(v(G,J,.05),v(G,J,.058),.007,5193004)}if(R)E==="front"?(C(!1,0,D+.028,O,.056,-.026,.065),L+=2,C(!1,0,D+.064,O+.056,.022,.008,.094,H)):(L+=3,C(!1,0,D+.069,O+.104,.022,.008,.118,H));else{if(C(!1,0,D+.031,O,.062,-.026,.064),C(!1,0,D+.069,O+.044,.018,-.019,.077,H),C(!1,0,D+.095,O+.106,.034,-.025,z?.16:.108),P&&C(!0,0,0,k,.082,-.012,.063),z||P)return;C(!1,0,D+.117,O+.119,.013,.008,.116,H)}for(let I of[-D*.685,D*.67]){let G=q-.011;_(v(G,I-.042,.071),v(G,I+.042,.071),.012,5784622),_(v(G,I+.028,.071),v(G,I+.043,.071),.013,12095838)}if(E==="front"){C(!1,0,-D-.026,O,.055,-.026,.053);return}C(!1,0,-D-.063,O-.071,.072,-.032,.054,H),C(!1,0,-D-.015,O+.102,.049,-.036,.157),C(!1,0,-D-.047,O+.067,.017,.021,.135,H);for(let I of[-1,1]){let G=I*(W-.053),J=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],ae=te=>J.map(([Le,B])=>v(G+te*.025,Le-D,B)),ee=ae(-1),Y=ae(1);for(let te=1;te<ee.length;te++)m(ee[te-1],Y[te-1],ee[te],5323305),m(Y[te],Y[te-1],ee[te],6769974),te>1&&(m(ee[0],ee[te-1],ee[te],5654063),m(Y[0],Y[te-1],Y[te],8480330))}}let y={front:"front",rear:"back"};function p(v,w){let k=zt.findIndex(([z,P,E,R,T])=>{let W=v==="gable"?w.z:w.x;return(v==="gable"?(z==="east"||z==="west")&&z==="east"==w.x>1.47:z===y[v])&&W>P-.01&&W<E+.01&&w.y>R&&w.y<T});return k<0?null:mt.value?.[sr(k)+(c?"":"_far")]??null}let h={11:[4601385,9072976,11835493],12:[6642800,9076104,10916995],13:[4864555,9072976,10783328],14:[4075558,9072976,11046498],15:[4601385,9072976,11835493],16:[4864555,8021064,11046498]};function i({pos:v,made:w,index:k}){let z=R=>{let T=f(v[R*3],v[R*3+1],v[R*3+2]);return T.boardUV=[w[R*3],w[R*3+1]*2.2,1],T},P=f(),E=f();g=R=>R.boardUV;for(let R=0;R<k.length;R+=3){let T=z(k[R]),W=z(k[R+1]),D=z(k[R+2]),A=P.subVectors(W,T).cross(E.subVectors(D,T)).normalize(),N=Math.round(w[k[R]*3+2]),[C,H,q]=h[N]??h[11],O=new e.Color(A.y<-.55?C:A.y>.55?q:H);A.y>-.55&&A.y<.55&&O.lerp(new e.Color(C),.35*Math.max(0,-A.y)/.55).lerp(new e.Color(q),.25*Math.max(0,A.y)/.55);let I=g;N===12&&(g=null),m(T,W,D,O.getHex()),g=I}g=null}function l(v,w,k){let z=w/2,P=k/2,E=z-.025-.011;for(let R of[-P*.685,P*.67])_(v(E,R-.042,.03),v(E,R+.042,.03),.012,5784622),_(v(E,R+.028,.03),v(E,R+.043,.03),.013,12095838)}let u=oa({v:f,tri:m,grain:v=>{g=v}}),x={};for(let v of[...r].sort((w,k)=>s(w).localeCompare(s(k)))){let N=function(O,I,G,J,ae){let ee=G*.5,Y=[[-J,-.003],[-J,ae-.005],[-J*.65,ae],[J*.65,ae],[J,ae-.005],[J,-.003]],te=Y.map(([F,$])=>O?A(I+F,-ee,$):A(-ee,I+F,$)),Le=Y.map(([F,$])=>O?A(I+F,ee,$):A(ee,I+F,$)),B=O?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let F=0;F<5;F++)m(te[F],te[F+1],Le[F],B[F]),m(Le[F],te[F+1],Le[F+1],B[F])},w=s(v),k=x[w]??={start:d.length/3,count:0};if(!k.count&&n&&w!=="gable"){w==="front"?u.porch():u.rear();let O=xr[w==="front"?0:1];M((I,G,J)=>f((O.x[0]+O.x[1])/2+O.side*I,(O.y[0]+O.y[1])/2+G,O.hinge[1]+O.side*J),O.x[1]-O.x[0],O.y[1]-O.y[0],{door:!0,sunk:w==="rear"?.035:0})}let z=v.geometry.boundingBox,P=z.getCenter(f()),E=z.getSize(f()),R=E.z>E.x,T=R?f(Math.sign(P.x-1.47),0,0):f(0,0,Math.sign(P.z+3.52)),W=f(0,1,0).cross(T),D=Math.max(E.x,E.z),A=(O,I,G)=>P.clone().addScaledVector(W,O).addScaledVector(T,G).setY(P.y+I),C=ir(P,E);_(A(-.038,C.at+.005,.036),A(.022,C.at+.005,.036),.009,6705206),_(A(.018,C.at+.005,.036),A(.03,C.at+.028,.04),.01,11962696),N(!0,0,.94*E.y,.016*D,.026),N(!1,C.at,.91*D,.009*C.size,.02);for(let O of[-1,1])N(!0,O*.452*D,.94*E.y,.012*D,.022),N(!1,O*.462*E.y,.92*D,.008*E.y,.023);let H=w==="rear"&&P.y<2.4&&P.x>3,q=p(w,P);q?(H?P.x<4.666&&i(q):l(A,D,E.y),H||i(q)):H?P.x<4.666&&M((O,I,G)=>A(O-D*.5,I,G),2*D,E.y,{pair:!0}):M(A,D,E.y,{wall:w,underEave:!R&&P.y>2.4}),k.count=d.length/3-k.start}d.length&&(a("window_beads").userData.sashRanges=x)}var{cos:wi,sin:Vt,PI:bi}=Math,Si=1.09;function Mi(){let e=rr({lod:!0}),t=[],o=new Oe,r=new Oe,n=ft(0,0,0),c=(a,s,L)=>o.set(a).lerp(r.set(s),L),f=[{vertex:0,near:0,far:0}],d=0,b=0;function S(a,s,L=1,M=0,y=0,p=0,h=0){let i=e.point(n.set(a.x+d,a.y-b,a.z),s,L);return t.push(Math.round(127*M),Math.round(127*y),p,Math.round(125*Vt(h*19.3))),i}e.grid(3,24,(a,s)=>{S(ft(3.71+1.91*a,Si+.007*Vt(bi*s)+.0035*Vt(41*a+4*s)+.003*wi(29*s+23*a),-8.178+.332*s),c(4140828,5915949,Math.min(1,s*1.55)),.62+.17*Vt(31*a+6*s),2*a-1,s,-85,0)},[3,3]);let g=mt.value?.wbox;for(let[a,s]of[[oo,0],[5.838,.043]])f.push(e.mark()),d=a-oo,b=s,g?xa(e,S,g,mt.value.wbox_far):va(e,S,c);let m=e.finish("The boxes under the windows");return m.geometry.setAttribute("floret",new jo(new Int8Array(t),4,!0)),ki(m,f,e.mark()),m}function ki(e,t,o){let r=e.geometry,n=r.attributes.position,c=ft(0,0,0),f=ft(0,0,0),{near:d,far:b}=e.userData.lod,S=new me,g=new Je;for(let s=0;s<t.length;s++){let L=t[s],M=(t[s+1]??o).vertex;L.box=new Ke;for(let y=L.vertex;y<M;y++)L.box.expandByPoint(c.fromBufferAttribute(n,y));L.box.expandByScalar(.1),L.wide=L.box.clone().expandByScalar(.15)}let m=!1,_=!1,a=null;e.onBeforeRender=(s,L,M)=>{if(r.drawRange.start||r.drawRange.count!==1/0||M.isArrayCamera||r.index!==d&&r.index!==b)return;f.setFromMatrixPosition(M.matrixWorld);let y=r.index===d?"near":"far";y==="near"&&t.every(x=>x.box.getCenter(c).applyMatrix4(e.matrixWorld).distanceToSquared(f)>36)&&(y="far",r.setIndex(b),_=!0),S.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse).multiply(e.matrixWorld),g.setFromProjectionMatrix(S);let p=0,h=t.length;a||=ma(new me);let i=!e.userData.seenThrough?.()&&a.from(c.copy(f).applyMatrix4(S.copy(e.matrixWorld).invert())),l=x=>!g.intersectsBox(x.box)||i&&a.self.hides(x.wide);for(;p<h&&l(t[p]);)p++;for(;h>p+1&&l(t[h-1]);)h--;if(!p&&h===t.length)return;let u=(t[p]??o)[y];r.setDrawRange(u,(t[h]??o)[y]-u),m=!0},e.onAfterRender=()=>{_&&r.setIndex(d),m&&r.setDrawRange(0,1/0),_=m=!1}}function zi(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.onBeforeCompile=r=>{t(r),r.uniforms.uGardenBrush=Dt(),r.uniforms.uWoodTile=ke,r.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),r.fragmentShader=dr+Fe+`varying vec4 vFloret;
`+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>o()+"-window-box"}var{sin:_t,cos:Pi,PI:ln}=Math,Li={low:{top:.135,half:.918,from:8.1,pitch:.19666},high:{top:.25,half:.757,from:7.67,pitch:.18},x:1.466,thick:.045,gap:.007,set:.028,ground:-.85};function Ei(e,t,o){let n=[[e-.003,0]];if(o>0)for(let c=0;c<=4;c++){let f=c/4*ln/2;n.push([o-o*_t(f),o-o*Pi(f)])}else n.push([.003,0],[0,.003]);return n.push([0,t-.004],[.004,t],[e-.003,t],[e,t-.003],[e,.003]),n}function Di(e,t,o,r,n,c,f,d,b,S=6){let g=Ei(n,f,d),m=g.length,_=[];for(let a=0;a<=S;a++){let s=a/S,L=t+(o-t)*s,M=.0024*_t(ln*s)+9e-4*_t(b*3.1)+.0011*(s-.5)*_t(b*5.3);_.push(g.map(([y,p])=>[L,c-p-M*(1-y/n*.4)-.0012*(y/n)*_t(b*7.7),-(r-y)]))}for(let a=0;a<S;a++)for(let s=0;s<m;s++){let L=_[a][s],M=_[a][(s+1)%m],y=_[a+1][(s+1)%m],p=_[a+1][s];e.push(L,M,y,L,y,p)}for(let[a,s]of[[_[0],!0],[_[S],!1]])for(let L=1;L<m-1;L++)e.push(...s?[a[0],a[L+1],a[L]]:[a[0],a[L],a[L+1]])}function gt(e,[t,o,r],[n,c,f]){let d=[t,n],b=[o,c],S=[r,f],g=(_,a,s)=>[d[_],b[a],S[s]],m=[[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],[[0,1,0],[0,1,1],[1,1,1],[1,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]];for(let _ of m){let a=_.map(([s,L,M])=>g(s,L,M));e.push(a[0],a[1],a[2],a[0],a[2],a[3])}}function Ai(e,t){let o=[0,1,2].map(r=>e.slice(t).reduce((n,c)=>n+c[r],0)/(e.length-t));for(let r=t;r<e.length;r+=3){let[n,c,f]=[e[r],e[r+1],e[r+2]],d=n.map((g,m)=>c[m]-g),b=n.map((g,m)=>f[m]-g);[d[1]*b[2]-d[2]*b[1],d[2]*b[0]-d[0]*b[2],d[0]*b[1]-d[1]*b[0]].reduce((g,m,_)=>g+m*(n[_]+c[_]+f[_]-3*o[_]),0)<0&&(e[r+1]=f,e[r+2]=c)}}function cn(){let e=[],t=Li,o=r=>{let n=e.length;r(),Ai(e,n)};for(let[r,n]of[["low",t.ground],["high",t.low.top]]){let c=t[r],f=t.x-c.half,d=t.x+c.half,b=c.from+3*c.pitch;for(let a=0;a<3;a++){let s=c.from+a*c.pitch+(a?t.gap/2:0),L=c.from+(a+1)*c.pitch-(a<2?t.gap/2:0);o(()=>Di(e,f,d,L,L-s,c.top,t.thick,a===2?.017:0,a+(r==="high"?4:0)))}let S=-(b-t.set),g=c.top-t.thick,m=-7.62,_=-t.low.from;o(()=>gt(e,[f+.012,n,S],[d-.012,g,S+.022]));for(let a of[f+.006,d-.046])r==="low"?o(()=>gt(e,[a,n,S],[a+.04,g,m])):(o(()=>gt(e,[a,t.ground,_+.002],[a+.04,g,m])),o(()=>gt(e,[a,n,S],[a+.04,g,_+.002])));if(r==="low")for(let[a,s]of[[f+.006,t.x-t.high.half+.006],[t.x+t.high.half-.006,d-.006]])o(()=>gt(e,[a,g,_+.002],[s,c.top-.002,m]))}return e}function jt(e,t){let o=new Ne;for(let[r,n]of Object.entries(e.attributes)){let c=n.itemSize,f=new n.array.constructor(t.length*3*c);t.forEach((d,b)=>f.set(n.array.subarray(d*c,(d+3)*c),b*3*c)),o.setAttribute(r,new ue(f,c,n.normalized))}return o}function ho(e,t,o,r){let n=new ve(t,o);return n.name=r,n.castShadow=e.castShadow,n.receiveShadow=e.receiveShadow,n.userData={...e.userData},n.position.copy(e.position),n.quaternion.copy(e.quaternion),n.scale.copy(e.scale),e.parent.add(n),n}function Ti({planks:e,house:t,slab:o,light:r,rear:n}){e.updateWorldMatrix(!0,!1);let c=t.matrixWorld.clone().invert().multiply(e.matrixWorld),f=new K;d(),n&&(S(),b()),to(e.geometry);function d(){let g=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),m=g.attributes.position,_=[],a=-1e9,s=1e9;for(let i=0;i<m.count;i+=3){if([0,1,2].every(x=>(f.fromBufferAttribute(m,i+x).applyMatrix4(c),lr.old(f.x,f.y,f.z))))continue;let l=0,u=0;for(let x=0;x<3;x++)f.fromBufferAttribute(m,i+x).applyMatrix4(c),l+=f.x/3,u+=f.z/3;if(!(l>1.3&&l<3.16&&u>.62&&u<1.56)){_.push(i);continue}for(let x=0;x<3;x++)f.fromBufferAttribute(m,i+x).applyMatrix4(e.matrixWorld),a=Math.max(a,f.y),s=Math.min(s,f.y)}if(a<=-1e8)return;e.geometry.dispose(),e.geometry=jt(g,_),s-=.23;let L=a-s,M=Jr(o.w,L,o.d);M.matrix=new me().makeBasis(o.x,new K(0,1,0),o.z).setPosition(o.at.x,s+L/2,o.at.z).premultiply(e.matrixWorld.clone().invert()),M.applyMatrix4(M.matrix);let y=e.material.clone();r(y),ea(y);let p=ho(e,M,y,"IQ_door_step_stone"),h=M.matrix;Zr().then(i=>{!i||!p.parent||(i.translate(0,L/2,0),i.applyMatrix4(h),p.geometry.dispose(),p.geometry=i)})}function b(){let g=e.geometry.index?e.geometry.toNonIndexed():e.geometry,m=g.attributes.position,_=[],a=-1;for(let y=0;y<m.count;y+=3){let p=0,h=0,i=0;for(let l=0;l<3;l++)f.fromBufferAttribute(m,y+l).applyMatrix4(c),p+=f.x/3,h+=f.y/3,i+=f.z/3;if(p>.45&&p<2.5&&i<-7.62&&i>-8.8&&h<.3&&h>-.95){a<0&&(a=y);continue}_.push(y)}if(a<0)return;let s=cn(),L=new Ne,M=c.clone().invert();for(let[y,p]of Object.entries(g.attributes)){if(y==="normal")continue;let h=p.itemSize,i=new Float32Array(s.length*h);s.forEach((l,u)=>{if(y==="position")f.set(...l).applyMatrix4(M),i.set([f.x,f.y,f.z],u*3);else for(let x=0;x<h;x++)i[u*h+x]=p.getComponent(a,x)}),L.setAttribute(y,new ue(i,h))}L.computeVertexNormals(),e.geometry.dispose(),e.geometry=jt(g,_),ho(e,L,e.material,"IQ_back_steps")}function S(){let g=e.geometry.index?e.geometry.toNonIndexed():e.geometry,m=g.attributes.position,_=[],a=[];for(let y=0;y<m.count;y+=3){let p=0,h=0,i=0,l=1e9;for(let x=0;x<3;x++)f.fromBufferAttribute(m,y+x).applyMatrix4(c),p+=f.x/3,h+=f.y/3,i+=f.z/3,l=Math.min(l,f.y);(p>n.x[0]-.08&&p<n.x[1]+.08&&i>n.hinge[1]-.105&&i<n.hinge[1]+.035&&l>n.y[0]-.025&&h>n.y[0]+.01?a:_).push(y)}if(!a.length)return;let s=jt(g,_),L=jt(g,a);for(let y of[s,L])y.computeBoundingSphere(),y.computeBoundingBox();g!==e.geometry&&g.dispose(),e.geometry.dispose(),e.geometry=s;let M=e.material.clone();M.onBeforeCompile=e.material.onBeforeCompile,M.customProgramCacheKey=e.material.customProgramCacheKey,M.color.multiply(new Oe(...n.tint)),M.name=e.material.name+"_frame",ho(e,L,M,"IQ_rear_door_frame"),to(L)}}var{sin:Be,cos:Ce,PI:un,min:Wi,max:$t}=Math,Ni=(e,t,o)=>e+(t-e)*o,Ve=un*2,yt=(e,t,o)=>{let r=Wi(1,$t(0,(o-e)/(t-e)));return r*r*(3-2*r)},xe={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032,jaw:-.04,pivot:.014,coil:.0036},fn=(e,t,o)=>[we.mid[0]+e*we.along[0]+(t+we.off)*we.across[0],o+Et(e),we.mid[1]+e*we.along[1]+(t+we.off)*we.across[1]],Ri=0,Bi=1,mn=2,Ci=3;function Hi(){let e=Wt(),t=c=>{mr.forEach(([b,S,g],m)=>{e.id=m;let _=1+.05*Be(m*5.1),a=Ce(S),s=Be(S),L=Ce(g),M=Be(g);e.shift=([v,w,k])=>{let z=v*a-k*s,P=v*s+k*a;return fn(b+z,w*L-P*M,w*M+P*L+Et(b)-Et(b+z))};let y=xe.head*_,p=xe.jaw,h=v=>(v>xe.pivot?.005-7e-4*yt(xe.pivot,y,v):.005-6e-4*yt(xe.pivot,p,v))*(v>y-.004?Math.sqrt($t(.3,1-((v-y+.004)/.0046)**2)):1),i=v=>{let w=we.r+9e-4,k=Math.abs(v)<w?2*Math.sqrt(w*w-v*v):0;return $t(v<xe.pivot?.0012:.0016+.0024*yt(xe.pivot,y,v),k)},l=v=>(v>xe.pivot?.0048-.001*yt(xe.pivot,y,v):.0046-8e-4*yt(-.004,p,v))*(v<p+.003?Math.sqrt($t(.15,1-((p+.003-v)/.0032)**2)):1),u=c?[p,p+.003,-.024,-.012,-.0068,-.0035,0,.0035,.0068,.0128,.0152,.025,.036,y-.003,y]:[p,0,xe.pivot,y],x=(v,w,k,z)=>{let P=v*Ve+un/8,E=Ce(P),R=Be(P),T=c?.45:1;return[w*Math.sign(E)*Math.abs(E)**T,(k+z)/2+(z-k)/2*Math.sign(R)*Math.abs(R)**T]};for(let v of[-1,1])e.net(u.length-1,c?8:4,(w,k,z,P)=>{let E=u[P],R=i(E)/2,T=c&&Math.abs(E-xe.pivot)<.0016?9e-4*(1-Math.abs(E-xe.pivot)/.0016):0,[W,D]=x(w,h(E),R,R+l(E)-T);e.put([W,v*D,E],w,E,Math.abs(D-R)<4e-4?Bi:Ri)});if(c){let v=xe.coil,w=75e-5,k=4.5,z=P=>[-.0064+.0128*P,v*Ce(P*k*Ve),xe.pivot+v*Be(P*k*Ve)];e.net(30,3,(P,E)=>{let R=z(E),T=P*Ve,W=[0,Ce(E*k*Ve),Be(E*k*Ve)];e.put([R[0]+w*Be(T),R[1]+w*Ce(T)*W[1],R[2]+w*Ce(T)*W[2]],P,E,mn)});for(let P of[-1,1]){let E=P*(i(.024)/2+l(.024)+w*.6);e.net(1,6,(R,T)=>{let W=R*Ve;e.put([P*.004+w*Ce(W),E+w*Be(W),Ni(xe.pivot+.002,.03,T)],R,T,mn)})}}}),e.shift=b=>b,e.id=20;let f=c?140:40,d=c?9:4;e.net(f,d,(b,S)=>{let g=we.end*(2*S-1),m=b*Ve;e.put(fn(g,we.r*Ce(m),we.r*Be(m)),b,g,Ci)})};t(!0);let o=e.index.length;t(!1);let r=e.mesh("","",null,"","").geometry,n=r.index.array;return{geometry:r,near:new ue(n.slice(0,o),1),far:new ue(n.slice(o),1)}}var Oi=`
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
`;function qi(e){let{geometry:t,near:o,far:r}=Hi(),n=new qe({side:He,fog:!0});t.setIndex(o),t.computeBoundingSphere(),n.name="line-pegs",e(n);let c=n.onBeforeCompile,f=n.customProgramCacheKey.bind(n);n.onBeforeCompile=(b,S)=>{c.call(n,b,S),b.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),b.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+Oi+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},n.customProgramCacheKey=()=>f()+"|line-pegs";let d=new ve(t,n);return d.name="The line and its pegs",d.castShadow=!0,d.receiveShadow=!1,d.userData.keepPainted=!0,d.userData.lod={near:o,far:r,on:"near"},d}function Fi(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var Gi=`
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
`;var Ii=.07,dn=.05,Ui=.14,Vi=.05,ji=.05,pn={x:-9,z:-3,r:13,up:.15},hn={x:29.5,z:-3.1,r:19,up:.08},vo={x:6.5,z:16.5,r:7},xo={x:42.45,z:-12.6,r:7},vn=(e,t,o)=>Math.exp(-((e-o.x)**2+(t-o.z)**2)/(o.r*o.r));function go(e,t){let o=Vi+ji*$i(e*.35,t*.35)+pn.up*vn(e,t,pn)+hn.up*vn(e,t,hn),r=Math.hypot(e-vo.x,t-vo.z)/vo.r,n=Math.hypot(e-xo.x,t-xo.z)/xo.r;return o*Math.min(1,Math.max(0,(r-.55)/.45))*Math.min(1,Math.max(0,(n-.55)/.45))}var Kt=(e,t)=>{let o=Math.sin(e*12.9898+t*78.233)*43758.5453;return o-Math.floor(o)};function $i(e,t){let o=Math.floor(e),r=Math.floor(t),n=e-o,c=t-r,f=Kt(o,r),d=Kt(o+1,r),b=Kt(o,r+1),S=Kt(o+1,r+1),g=n*n*(3-2*n),m=c*c*(3-2*c);return f+(d-f)*g+(b-f)*m+(f-d-b+S)*g*m}function Ki({N:e,x0:t,z0:o,cw:r,ch:n,h:c},f){let d=(M,y)=>c[Math.min(e-1,Math.max(0,y))*e+Math.min(e-1,Math.max(0,M))],b=(M,y)=>{let p=(M-t)/r-.5,h=(y-o)/n-.5,i=Math.floor(p),l=Math.floor(h),u=p-i,x=h-l;return(d(i,l)*(1-u)+d(i+1,l)*u)*(1-x)+(d(i,l+1)*(1-u)+d(i+1,l+1)*u)*x},S=[],g=[],m=f+.004,_=(M,y,p)=>{let h=b(M+.35,y)-b(M-.35,y),i=b(M,y+.35)-b(M,y-.35),l=Math.hypot(h,i)||1;h/=l,i/=l;let u=go(M,y),x=-h,v=-i,w=Ui*Math.min(1,u/.08),k=p?M-x*w:M+x*dn,z=p?y-v*w:y+v*dn,P=p?f+u-.012:f-Ii;S.push(k,P,z),g.push(p,u)},a=(M,y,p,h)=>{if(go(M,y)<.004&&go(p,h)<.004)return;let i=[[M,y,0],[p,h,0],[p,h,1],[M,y,0],[p,h,1],[M,y,1]],l=(M+p)/2,u=(y+h)/2,x=b(l+.3,u)-b(l-.3,u),v=b(l,u+.3)-b(l,u-.3),w=(p-M)*v-(h-y)*x;for(let[k,z,P]of w>0?i:[i[0],i[2],i[1],i[3],i[5],i[4]])_(k,z,P)},s=(M,y,p,h,i,l)=>{let u=(m-p)/(l-p);return[M+(h-M)*u,y+(i-y)*u]};for(let M=0;M<e-1;M++)for(let y=0;y<e-1;y++){let p=t+(y+.5)*r,h=o+(M+.5)*n,i=[d(y,M),d(y+1,M),d(y+1,M+1),d(y,M+1)],l=[[p,h],[p+r,h],[p+r,h+n],[p,h+n]],u=i[0]>m|(i[1]>m)<<1|(i[2]>m)<<2|(i[3]>m)<<3;if(u===0||u===15)continue;let x=[];for(let v=0;v<4;v++){let w=(v+1)%4;i[v]>m!=i[w]>m&&x.push(s(l[v][0],l[v][1],i[v],l[w][0],l[w][1],i[w]))}x.length===2?a(x[0][0],x[0][1],x[1][0],x[1][1]):x.length===4&&(a(x[0][0],x[0][1],x[1][0],x[1][1]),a(x[2][0],x[2][1],x[3][0],x[3][1]))}let L=new Ne;return L.setAttribute("position",new Xe(S,3)),L.setAttribute("lip",new Xe(g,2)),L.computeBoundingSphere(),L}var Xi=`attribute vec2 lip; varying vec2 vLip; varying vec3 vLipAt;
`,Yi=`vLip = lip; vLipAt = (modelMatrix * vec4(transformed, 1.)).xyz;
`,Qi=e=>`
  { float s_ = ${e.toFixed(3)}; vec2 w_ = vLipAt.xz;
    float n1 = lipNoise(w_*1.3), n2 = lipNoise(w_*5.1 + 7.), tuft = lipNoise(w_*23. + 3.);
    float y_ = vLipAt.y - s_, top_ = vLip.x;
    vec3 earth = mix(vec3(.200,.185,.088), vec3(.250,.225,.110), n1) * (.94 + .12*n2);
    vec3 grass = mix(vec3(.180,.270,.070), vec3(.225,.315,.085), n2);

    vec3 c = mix(earth, grass, smoothstep(.0, .22, top_ - (.52 + .30*tuft)));

    c *= mix(.80, 1., smoothstep(.0, .03 + .015*n2, y_));
    diffuseColor.rgb = c; }
`,Zi=`float lipHash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float lipNoise(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*(3. - 2.*f); return mix(mix(lipHash(i), lipHash(i + vec2(1., 0.)), u.x), mix(lipHash(i + vec2(0., 1.)), lipHash(i + 1.), u.x), u.y); }
`;function Ji(e,t,o){let r=new qe({color:16777215,side:He});o&&(r.defines={SHADE_AT_POINTS:1}),r.onBeforeCompile=c=>{let f=Yi,d=Qi(t);o&&(Object.assign(c.uniforms,{uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),c.vertexShader=`uniform mat4 uShMatrix;
`+Bt+c.vertexShader,f+=`{ vec4 s_ = uShMatrix * vec4(vLipAt + vec3(0., .03, 0.), 1.); vShade = pointShade(s_.xyz / s_.w); }
`,d=d.replace("diffuseColor.rgb = c; }","diffuseColor.rgb = c * mix(vec3(.56, .60, .70), vec3(1.), vShade); }"),c.fragmentShader=`varying float vShade;
`+c.fragmentShader),c.vertexShader=Xi+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+f),c.fragmentShader=`varying vec2 vLip; varying vec3 vLipAt;
`+Zi+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+d)},r.customProgramCacheKey=()=>"the shore lip"+(o?", shaded":"");let n=new ve(Ki(e,t),r);return n.name="the shore lip",n.frustumCulled=!0,n.matrixAutoUpdate=!1,n.updateMatrix(),n}function es(e,t){let o=e.index,r=e.attributes.position;if(!o)return 0;let n=new Map,c=[],f=new Int32Array(r.count);for(let h=0;h<r.count;h++){let i=[r.getX(h),r.getY(h),r.getZ(h)],l=i.map(u=>Math.round(u*1e4)).join();n.has(l)||(n.set(l,c.length),c.push(i)),f[h]=n.get(l)}let d=c.length,b=(h,i)=>h<i?h*d+i:i*d+h,S=new Map;for(let h=0;h<o.count;h+=3)for(let i=0;i<3;i++){let l=f[o.getX(h+i)],u=f[o.getX(h+(i+1)%3)];l!==u&&S.set(b(l,u),(S.get(b(l,u))||0)+1)}let g=[...S].filter(([,h])=>h===1).map(([h])=>[Math.floor(h/d),h%d]),m=[...new Set(g.flat())],_=new Map;for(let[h,i]of g){let l=c[h],u=c[i].map((w,k)=>w-l[k]),x=Math.hypot(...u);if(x<2*.004)continue;let v=[];for(let w of m){let k=[c[w][0]-l[0],c[w][1]-l[1],c[w][2]-l[2]],z=(k[0]*u[0]+k[1]*u[1]+k[2]*u[2])/x/x;z*x<.004||(1-z)*x<.004||Math.hypot(k[0]-z*u[0],k[1]-z*u[1],k[2]-z*u[2])<.001&&v.push(w)}v.length&&_.set(b(h,i),v)}if(!_.size)return 0;let a=[],s=[...f],L=[],M=h=>c[s[h]],y=h=>{for(let i=0;i<3;i++){let l=h[i],u=h[(i+1)%3],x=h[(i+2)%3],v=M(l),w=M(u),k=_.get(b(s[l],s[u]))||_.get(h.cut?.[i]);if(!k)continue;let z=w.map((H,q)=>H-v[q]),P=z[0]**2+z[1]**2+z[2]**2,E=H=>((c[H][0]-v[0])*z[0]+(c[H][1]-v[1])*z[1]+(c[H][2]-v[2])*z[2])/P,R=k.map(H=>[E(H),H]).filter(([H])=>H>1e-4&&H<1-1e-4).sort((H,q)=>H[0]-q[0]);if(!R.length)continue;let[T,W]=R[R.length>>1],D=r.count+a.length,A=h.cut?.[i]??b(s[l],s[u]);a.push([l,u,T]),s.push(W);let N=[l,D,x],C=[D,u,x];N.cut=[A,void 0,h.cut?.[(i+2)%3]],C.cut=[A,h.cut?.[(i+1)%3],void 0],y(N),y(C);return}L.push(h[0],h[1],h[2])};for(let h=0;h<o.count;h+=3)y([o.getX(h),o.getX(h+1),o.getX(h+2)]);let p=r.count+a.length;for(let[h,i]of Object.entries(e.attributes)){let l=i.itemSize,u=new t(new i.array.constructor(p*l),l,i.normalized);for(let x=0;x<r.count;x++)for(let v=0;v<l;v++)u.setComponent(x,v,i.getComponent(x,v));a.forEach(([x,v,w],k)=>{let z=r.count+k;for(let P=0;P<l;P++)u.setComponent(z,P,h==="position"?c[s[z]][P]:u.getComponent(x,P)*(1-w)+u.getComponent(v,P)*w)}),e.setAttribute(h,u)}return e.setIndex(new t(new(p>65535?Uint32Array:Uint16Array)(L),1)),a.length}function ts(e){let t=e.index,o=e.attributes.position;if(!t)return 0;let r=new Map,n=Int32Array.from({length:o.count},(g,m)=>m),c=g=>{for(;n[g]!==g;)g=n[g]=n[n[g]];return g};for(let g=0;g<o.count;g++){let m=[o.getX(g),o.getY(g),o.getZ(g)].map(_=>Math.round(_*1e3)).join();r.has(m)?n[c(g)]=c(r.get(m)):r.set(m,g)}for(let g=0;g<t.count;g+=3){let m=c(t.getX(g));n[c(t.getX(g+1))]=m,n[c(t.getX(g+2))]=m}let f=new Map;for(let g=0;g<t.count;g+=3){let m=c(t.getX(g)),_=f.get(m)||f.set(m,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(m);_.n++;for(let a=0;a<3;a++){let s=t.getX(g+a);[o.getX(s),o.getY(s),o.getZ(s)].forEach((L,M)=>{_.lo[M]=Math.min(_.lo[M],L),_.hi[M]=Math.max(_.hi[M],L)})}}let d=g=>{let m=f.get(g),[_,a,s]=m.hi.map((L,M)=>L-m.lo[M]);return m.n<=24&&_<.4&&s<.4&&_>.1&&s>.1&&a>4},b=[];for(let g=0;g<t.count;g+=3)d(c(t.getX(g)))||b.push(t.getX(g),t.getX(g+1),t.getX(g+2));let S=(t.count-b.length)/3;return S&&e.setIndex(new t.constructor(new t.array.constructor(b),1)),S}var ge=512,os={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},rs=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],xn=e=>e-ge*Math.round(e/ge);function as(e,t){let{ground:o,tones:r,knots:n,cracks:c,worn:f=0,bare:d}=os[t],b=756,S=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,g=(a,s)=>a+(s-a)*S(),m=(a,s)=>{let L=s;for(let[M,y,p]of n){let h=xn(a-M)/(p*3.4),i=xn(s-y);L+=Math.sign(i||1)*p*1.05*Math.exp(-h*h)*Math.exp(-Math.abs(i)/(p*1.7))}return L},_=(a,s,L)=>{for(let M of[-ge,0,ge])for(let y of[-ge,0,ge])if(!(a.every(([p,h])=>p+M<-20||h+y<-20)||a.every(([p])=>p+M>ge+20)||a.every(([,p])=>p+y>ge+20))){e.beginPath(),a.forEach(([p,h],i)=>e.lineTo(p+M,h+y-s(i)/2));for(let p=a.length-1;p>=0;p--)e.lineTo(a[p][0]+M,a[p][1]+y+s(p)/2*L);e.fill()}};e.fillStyle=`rgb(${o})`,e.fillRect(0,0,ge,ge);for(let[a,s,L,M,y,p]of rs)for(let h=0;h<a;h++){let i=S()*ge,l=S()*ge,u=g(s,L),x=g(M,y),v=(S()-.5)*5,w=9;e.fillStyle=`rgba(${r[Math.floor(S()*r.length)]},${(p*g(.55,1)).toFixed(2)})`,_(Array.from({length:w+1},(k,z)=>{let P=i+(z/w-.5)*u;return[P,m(P,l+v*(z/w-.5))]}),k=>x*Math.sin(Math.PI*(.06+.88*k/w))**.6,1)}for(let a=0;a<f;a++){let s=S()*ge,L=S()*ge,M=g(40,120),y=g(3,14);for(let p=0;p<26;p++){let h=S()+S()-1,i=S()+S()-1,l=g(10,62)*(1-.5*Math.abs(i)),u=g(.5,1.7),x=s+h*M,v=L+i*y;e.fillStyle=`rgba(${d[Math.floor(S()*d.length)]},${g(.35,.8).toFixed(2)})`,_(Array.from({length:6},(w,k)=>[x+(k/5-.5)*l,v+(S()-.5)*.7]),w=>u*Math.sin(Math.PI*(.08+.84*w/5)),1)}}for(let[a,s,L]of n)for(let M=5;M>0;M--)e.fillStyle=M>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(a+M*.4,s,L*M*.22,L*M*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[a,s,L]of c){let M=0,y=26,p=Array.from({length:y+1},(i,l)=>{let u=a+(l/y-.5)*L;return S()<.34&&(M+=(S()-.5)*3.4),[u,m(u,s+M+(l/y-.5)*9)]}),h=p.map((i,l)=>Math.max(.35,Math.sin(Math.PI*l/y)*g(.8,2.5)));_(p,i=>h[i],1)}}var _o={};function ns(e){if(_o[e])return _o[e];let t=document.createElement("canvas");t.width=t.height=ge,as(t.getContext("2d"),e);let o=_o[e]=new er(t);return o.name="painted "+e,o.wrapS=o.wrapT=Co,o.colorSpace=Go,o}export{Gi as DRAPES,Re as TURF_THIN,zi as boxPigment,es as closeSeams,Ji as createShoreLip,bn as createWater,Ti as cutPlanks,Fi as drapeCut,yi as dressCottage,ts as dropPosts,si as expandMeadow,Fn as fineTurf,_i as gardenLighting,ri as hangLeaf,Kn as jettyCaster,$n as jettyGeometry,vi as laidOut,hi as layArgs,di as layBack,ui as layGives,qi as linePegs,ns as paintedWood,Yn as pierFinish,In as plasterLighting,yn as sculptFootpath,Sa as turfMap,ba as turfTexture,wn as vergeGrass,Mi as windowBoxes};
