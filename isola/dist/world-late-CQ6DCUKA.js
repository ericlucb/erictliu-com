import{a as xn}from"./chunk-2BVPOYPP.js";import{a as lo,b as _a,c as ya}from"./chunk-KHLRG4HD.js";import{b as vn}from"./chunk-INSPXUEQ.js";import{b as xa,c as ga}from"./chunk-AAEIPFEF.js";import{B as ra,C as aa,D as na,E as ia,L as sa,O as yt,S as ua,W as so,Y as ha,a as pr,c as Mr,d as kr,e as _t,ea as va,g as zr,h as Pr,j as no,k as Er,l as Ct,m as je,p as Ar,q as Ke,r as Zr,s as Jr,t as qt,w as ea,x as ta,y as oa}from"./chunk-NRLAN5PI.js";import{a as pa}from"./chunk-US5ZRFJY.js";import{C as la,F as ca,b as Fr,f as Gr,h as Ir,i as Ur,k as Vr,s as jr,t as $r,u as Kr,v as Ht,w as Ot,x as Xr,y as Yr}from"./chunk-Q3Q35EDE.js";import"./chunk-U2BSAAGM.js";import{b as gr,d as ze,f as br,g as Br,i as Hr,j as $e,k as Or,l as qr,m as Qr,n as fa,s as Ft,t as ma,u as da}from"./chunk-53GKPFY5.js";import{a as Nt,b as _r}from"./chunk-VEGBX3Z5.js";import{a as be,b as Tt,c as xr}from"./chunk-FHT5FSEO.js";import{a as io}from"./chunk-XAZRM7LX.js";import{e as Tr,f as Q,g as Nr,h as Rr,i as Cr}from"./chunk-BCSXH34I.js";import{j as fr,l as gt,n as ur,p as ct,q as ft,r as ao,s as Lr,t as Dr,y as Wr}from"./chunk-R6BHIHIN.js";import{a as Rt,d as yr,f as wr,g as Sr}from"./chunk-KM4HZ4M6.js";import{d as mr,i as dr,l as Et}from"./chunk-AB4444TX.js";import{e as st,j as lt}from"./chunk-KDEOCD3W.js";import"./chunk-3U6JVE7L.js";import{a as xt,c as cr}from"./chunk-Z5SBSBY5.js";import{s as Bt}from"./chunk-JCYU4DU3.js";import{b as At,c as hr,e as Wt,f as vr}from"./chunk-LLQYM3Q5.js";import"./chunk-ML3HZVJS.js";import{$a as vt,Aa as Ue,B as Io,Ca as Ve,D as Uo,Da as ro,E as Vo,Ea as pe,Fa as Qo,Ga as Je,H as Lt,Ha as Oe,I as jo,Ia as xe,Ka as Zo,La as Dt,Na as Jo,Oa as er,Pa as it,Ua as tr,Wa as or,Yb as lr,_a as rr,aa as $o,db as ar,fa as Ko,fb as nr,g as Ie,ia as ht,ja as ke,l as Oo,oa as He,p as qo,pa as Xo,r as Fo,ra as oo,rb as ir,sa as Y,ta as nt,ua as Yo,v as Go,wa as ue,wb as sr}from"./chunk-JSTL4IB7.js";import"./chunk-WOT6VMZA.js";function Gt(e,t,o){let i=Math.max(0,Math.min(1,(o-e)/(t-e)));return i*i*(3-2*i)}function wa(e,t){let o=e?.uniforms?.uGroundBox?.value;if(!o)return 0;let i=Math.max(o.x-t.x,0,t.x-o.x-o.z),l=Math.max(o.y-t.z,0,t.z-o.y-o.w),s=Math.hypot(i,l);return s<=8?1:1-Gt(8,32,s)*(1-Gt(.06,.16,(t.y-.02)/s))}function ba(e,t,o,i){let l=e?.tex?.image,s=e?.uniforms?.uGroundBox?.value;if(!l?.data||!s||t.y>10||t.y<.5)return o;let{width:f,height:u,data:_}=l,M=(t.x-s.x)*f/s.z-1,x=(t.z-s.y)*u/s.w-1;if(!(M>=-.5&&x>=-.5&&M<f-1&&x<u-1))return o;let d=Math.max(0,M),w=Math.max(0,x),a=Math.floor(d),c=Math.floor(w),P=d-a,k=w-c,v=4*(a+c*f)+3,p=v+4*f,h=_[v]+(_[v+4]-_[v])*P,r=_[p]+(_[p+4]-_[p])*P,n=8-(h+(r-h)*k)*(16/255),m=Gt(2.9,6.3,n)*(1-Gt(5.5,10,t.y));return o+(Math.min(i?.085:.13,o)-o)*m}var wt=class e extends xe{constructor(t,o={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Jo;let i=this,l=o.color!==void 0?new Ue(o.color):new Ue(8355711),s=o.textureWidth||512,f=o.textureHeight||512,u=o.clipBias||0,_=o.shader||e.ReflectorShader,M=o.multisample!==void 0?o.multisample:4,x=new er,d=new Y,w=new Y,a=new Y,c=new ue,P=new Y(0,0,-1),k=new He,v=new Y,p=new Y,h=new He,r=new ue,n=new ue,m=this.camera,y=new Xo(s,f,{samples:M,type:Lt}),g=new ue;this.projectionInverse=g,o.soft&&(y.texture.generateMipmaps=!0,y.texture.minFilter=Uo,y.depthTexture=new tr(s,f));let b=new Dt({name:_.name!==void 0?_.name:"unspecified",uniforms:Zo.clone(_.uniforms),fragmentShader:_.fragmentShader,vertexShader:_.vertexShader});b.uniforms.tDiffuse.value=y.texture,b.uniforms.color.value=l,b.uniforms.textureMatrix.value=r,this.material=b,this.onBeforeRender=function(S,z,L){if(i.holdAll&&!i.holdDirection||(w.setFromMatrixPosition(i.matrixWorld),a.setFromMatrixPosition(L.matrixWorld),c.extractRotation(i.matrixWorld),d.set(0,0,1),d.applyMatrix4(c),v.subVectors(w,a),v.dot(d)>0))return;if(v.reflect(d).negate(),v.add(w),c.extractRotation(L.matrixWorld),P.set(0,0,-1),P.applyMatrix4(c),P.add(a),p.subVectors(w,P),p.reflect(d).negate(),p.add(w),m.position.copy(v),i.holdAll){m.updateMatrixWorld(),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(n),r.multiply(m.matrixWorldInverse),r.multiply(i.matrixWorld);return}if(m.up.set(0,1,0),m.up.applyMatrix4(c),m.up.reflect(d),m.lookAt(p),m.far=L.far,m.updateMatrixWorld(),m.projectionMatrix.copy(L.projectionMatrix),m.projectionMatrix.elements[8]*=-1,i.margin>1){let N=m.projectionMatrix.elements,O=i.margin;N[0]/=O,N[5]/=O,N[8]/=O,N[9]/=O}{let N=m.projectionMatrix.elements,O=N[14]/(N[10]-1),C=6e4;N[10]=-(C+O)/(C-O),N[14]=-2*C*O/(C-O)}n.copy(m.projectionMatrix),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(m.projectionMatrix),r.multiply(m.matrixWorldInverse),r.multiply(i.matrixWorld),x.setFromNormalAndCoplanarPoint(d,w),x.applyMatrix4(m.matrixWorldInverse),k.set(x.normal.x,x.normal.y,x.normal.z,x.constant);let D=m.projectionMatrix;if(h.x=(Math.sign(k.x)+D.elements[8])/D.elements[0],h.y=(Math.sign(k.y)+D.elements[9])/D.elements[5],h.z=-1,h.w=(1+D.elements[10])/D.elements[14],k.multiplyScalar(2/k.dot(h)),D.elements[2]=k.x,D.elements[6]=k.y,D.elements[10]=k.z+1-u,D.elements[14]=k.w,i.holdTexture)return;g.copy(D).invert(),i.visible=!1;let T=S.getRenderTarget(),R=S.xr.enabled,A=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1,S.setRenderTarget(y),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),S.render(z,m),S.xr.enabled=R,S.shadowMap.autoUpdate=A,S.setRenderTarget(T);let E=L.viewport;E!==void 0&&S.state.viewport(E),i.visible=!0},this.getRenderTarget=function(){return y},this.dispose=function(){y.dispose(),i.material.dispose()}}};wt.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Sa(e){let t=null,o=!1,i=!1,l=!1,s=0,f=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(u){return u||(i=l=!1,s=0),t&&!o&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(l=i&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),l},begin(u){t||u<s||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(i=o=!0,e.beginQuery(f,t),s=u+(l?75:240)))},end(){o&&(e.endQuery(f),o=!1)}}}function Ma(e,t,o,i,l=!1){return e&&o>=0&&o<(t?330:l?125:i?63:32)}function gn({renderer:e,camera:t,scene:o,memoryTier:i,time:l,shadow:s,boatWaterline:f,sun:u,dev:_=[],ground:M=null,seen:x=null,mirror:{MIRROR:d,MIRROR_KEEP:w,LOD:a,knobs:c,applyBladeLod:P,skip:k=[],leaf:v=null,holdFrame:p=null,lods:h=null}}){let r=new wt(new sr(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:i&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});r.margin=i?1.12:1;{let E=e.getContext();!E.getExtension("EXT_color_buffer_float")&&!E.getExtension("EXT_color_buffer_half_float")&&(r.getRenderTarget().texture.type=Vo)}r.rotation.x=-Math.PI/2,r.position.set(14.5,.02,0);let n=r.material;n.uniforms.uSwell={value:new He};let m=r.userData.swell=xa(n.uniforms.uSwell.value);n.uniforms.uTime=l,n.uniforms.uAway={value:0},n.uniforms.uClean={value:1},Object.assign(n.uniforms,{uShMatrix:s.matrix,uShMap:s.map,uShNear:s.near,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),n.uniforms.uBoatPointCount={value:0},n.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new Y)},n.uniforms.uBoatCenter={value:new ke},f.then(E=>{_n(E).forEach((N,O)=>n.uniforms.uBoatPlanes.value[O].set(...N)),n.uniforms.uBoatCenter.value.set(...E.center),n.uniforms.uBoatPointCount.value=E.polygon.length}).catch(E=>console.error(E));let y=r.getRenderTarget();r.userData.mirror={width:512,setSize(E){this.width=E,this.shape()},shape(){let E=i?Math.sqrt(ht.clamp(t.aspect,.4,2.5)):1,N=4*Math.round(this.width*E/4),O=4*Math.round(this.width/E/4);(N!==y.width||O!==y.height)&&y.setSize(N,O)}};let g=Sa(e.getContext()),b=-1/0;Object.assign(n.uniforms,{tMirrorDepth:{value:y.depthTexture},uMirrorProjInv:{value:r.projectionInverse},uMirrorRad:{value:new ke(1,1)},uMirrorSize:{value:new ke(y.width,y.height)},uSoft:{value:new ke(.008,1)}}),n.uniforms.uSun=u,n.uniforms.uGlitter={value:new He(.1,1.05,.14,.78)},Object.assign(n.uniforms,{uBoatAxis:yt.axis,uBoatHeave:yt.heave,uBoatRoll:yt.roll,uBoatPitch:yt.pitch}),n.uniforms.uCamF={value:new ke(0,-1)},n.uniforms.uVfov={value:ht.degToRad(t.fov)},n.uniforms.uCamPitch={value:0},M&&Object.assign(n.uniforms,M.uniforms,{uBedTile:Rt.bed}),i&&(n.defines=Object.assign(n.defines||{},{CHEAP_WATER:""}));for(let E of _)n.defines=Object.assign(n.defines||{},{["WDEV_"+E.toUpperCase()]:""});r.updateMatrixWorld(!0),n.uniforms.uSeaWorldInverse={value:r.matrixWorld.clone().invert()},n.polygonOffset=!1,M&&(n.blending=Oo,n.blendSrcAlpha=qo,n.blendDstAlpha=Fo),n.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${M?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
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
      ${M?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*Ke.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,n.fragmentShader=`
    ${Jr}
    ${M?`#define WATER_GROUND
`+Ht+wr:""}
    ${Ar}
    ${Rr}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Zr}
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
    ${ga}


    float rippleLenses(vec2 p, float dPx, float seed) {
      float o = 0.;
      for (int i = 0; i < 3; i++) {
        float f = float(i), R = i == 0 ? .78 : i == 1 ? .33 : .14, seen = smoothstep(4., 9., R/dPx); if (seen <= 0.) break;
        float L = R*4.4, y = p.x/R + .13*sin(p.y*(.9 + .8*f) + 1.7*sin(p.x*.7) + seed) + .37*f, row = floor(y), h0 = hash(vec2(row, seed + 3.*f)), u = p.y/L + 7.3*h0, cell = floor(u);
        vec2 id = vec2(cell, row + 31.*f + 7.*seed); float a = hash(id), b = hash(id.yx + 4.7), c = hash(id*1.31 + 9.1);
        if (a > mix(.36, 1.12, vnoise(vec2((cell - 7.3*h0)*L*.21, row*R*.34) + seed)) - .10*f) continue;
        float d = hash(id*.73 + 2.3), hw = mix(.14, .43, b*b), x = (fract(u) - .5 - (.5 - hw)*(2.*d - 1.))/hw, body = 1. - x*x; if (body <= 0.) continue;
        float w = mix(.13, .33, c)*body*(.90 + .10*sin(.45*uTime + 6.28*a)), v = fract(y) - .5 + .20*(d - .5) + .06*(a - .4)*x*x, k = .02 + .9*dPx/R;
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
          if (paces < mix(20., 36., tallOpen) && ang > 7. && dPx < .10 && coast > .6 && wn > 0. && (distance(cameraPosition.xz, vec2(14.5, 0.)) < 60. || tallOpen > 0.)) layNear += (tallOpen > 0. ? tallOpen : 1.)*wn*(1. - smoothstep(mix(12., 24., tallOpen), mix(20., 36., tallOpen), paces))*smoothstep(7., 12., ang)*smoothstep(.6, 2.6, coast)*rippleLenses(rest - .045*flow, dPx, kf);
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
          const float BOX = ${(2*Ke.half).toFixed(1)};
          float byPier = 1. - smoothstep(3.4, 4.6, length(vWorld.xz-pierCentre));
          float rM = mix(mix(0.06, 1.3, smoothstep(0.4, 9.0, shoreM)), .035, byPier);
          vec2 bend = (vec2(vnoise(vWorld.xz * 0.8 + uTime * 0.30), vnoise(vWorld.zx * 0.8 - uTime * 0.26 + 5.1)) - 0.5) * (0.24 / BOX) * (1. - byPier);
          if (byPier > 0.) bend += byPier*(.045/BOX)*vec2(sin(vWorld.x*9.7 + 2.1*sin(vWorld.z*6.1)), sin(vWorld.z*11.3 + 1.9*sin(vWorld.x*7.3)));
          vec2 stray = shadeWander(vWorld.xz)*(1. - byPier); bend += stray.x * uShMatrix[0].xy + stray.y * uShMatrix[2].xy;


          float far_ = 0.; if (uShLite < .5) {
            const float R_ = ${(1.5/(2*Ke.half)).toFixed(5)}; float wsum_ = 0.;
            for (int j = 0; j < 17; j++) { float ring_ = j == 0 ? 0. : j < 9 ? 1. : 2.4, an_ = float(j)*.785398 + (j < 9 ? 0. : .3927), w_ = j == 0 ? 1. : j < 9 ? .8 : .5;
              float zb = sceneDepth(c.xy + bend + R_*ring_*vec2(cos(an_), sin(an_))); float d_ = (c.z - zb)*${(Ke.far-Ke.near).toFixed(1)}; w_ *= smoothstep(.1, .4, d_); far_ += w_*min(d_, 60.); wsum_ += w_; }
            far_ /= max(wsum_, 1e-3); }
          float farP = 0.; if (uShLite > .5 && byPier > 0.) { float d_ = (c.z - sceneDepth(c.xy + bend))*${(Ke.far-Ke.near).toFixed(1)}; farP = d_ > .25 ? d_ : 0.; }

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
      float transmission=0.;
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
        col = mix(col, sandW, .88 * shallow * see);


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
        col = mix(col, vec3(1.0, 0.93, 0.76), uGlitter.z * pr + uGlitter.w * glint);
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

        if (moored > .9) { vec2 q_ = pierFrame(fromPier); bool leg_ = abs(q_.x) > 1.26; vec2 s_ = vec2(q_.x < 0. ? -1. : 1., q_.y < 0. ? -1. : 1.), f_ = q_ - s_*(leg_ ? vec2(${Q.end}) : vec2(0., ${Q.middle})), m_ = q_ - vec2(${Q.mooring});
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
    }`;{let E=r.onBeforeRender,N=new it,O=new ue,C=[],H=r.userData.mirrored={seen:!0};r.drawMirror=function(...B){if(c.noMirror)return;let F=c.mirrorHoldMode!=="texture";r.holdAll=z&&F,r.holdDirection=c.mirrorHoldMode==="direction",r.holdTexture=z&&!F,z||r.userData.mirror.shape();let G=()=>{E.apply(this,B);let re=r.camera.projectionMatrix.elements;n.uniforms.uMirrorRad.value.set(re[0]/2,re[5]/2),n.uniforms.uMirrorSize.value.set(y.width,y.height)};if(z){(!r.holdAll||r.holdDirection)&&G();return}L.copy(t.matrixWorld),D.copy(t.projectionMatrix),b=performance.now(),h&&h.mirror(),d.value=1;let Z=s.lite.value;Z&&c.mirrorPlain!==!1&&(s.lite.value=2);let V=w.value;c.mirrorKeep===void 0&&(w.value=ba(M,t.position,V,i));let J=c.mirrorKeep===void 0?wa(M,t.position):0;P(t,w.value,a.value>=.5,c.lodRangeOff,!0,J),v&&v.mirror();for(let re of k)C.push(re.visible),re.visible=!1;try{G()}finally{d.value=0,s.lite.value=Z,w.value=V;for(let re=k.length-1;re>=0;re--)k[re].visible=C.pop();v&&v.main(),h&&h.main(),P(t,1,a.value>=.5,c.lodRangeOff)}};let q=o.onAfterShadows;o.onAfterShadows=function(B,F,G){q&&q.apply(this,arguments),!(G!==t||!r.visible)&&(O.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),N.setFromProjectionMatrix(O),(!r.frustumCulled||N.intersectsObject(r))&&(!x||(H.seen=x(G)))&&r.drawMirror(B,F,G))},r.onBeforeRender=function(B,F,G){G===t&&g.begin(performance.now())},r.onAfterRender=function(B,F,G){G===t&&g.end()}}r.renderOrder=1,o.add(r);let S=new Y,z=!1,L=new ue,D=new ue,T=()=>c.mirrorHold!==void 0&&c.mirrorHold!==null?!!c.mirrorHold:(c.mirrorHalf!==void 0?c.mirrorHalf:i)&&!c.mirrorEveryFrame&&!!(p?p():(R++&1)===1),R=0;function A(E,N,O=!1,C=null){let H=C?Math.hypot(E.position.x-C.x,E.position.z-C.z):1/0,q=O?0:ht.smoothstep(H,3.2,6.4);N.value=r.position.y=.02+q*(Tr(n.uniforms.uTime.value)-.02)+m.tick(n.uniforms.uTime.value),r.updateMatrixWorld(),n.uniforms.uSeaWorldInverse.value.copy(r.matrixWorld).invert(),E.updateWorldMatrix(!0,!1);let B=L.equals(E.matrixWorld)&&D.equals(E.projectionMatrix),F=g.update(B),G=performance.now()-b;c.mirrorHold!=null||c.mirrorEveryFrame||c.mirrorHalf===!1?z=T()&&(c.mirrorHold!=null||B):z=Ma(B,F,G,i,T()),!(z&&c.mirrorHoldMode!=="texture")&&(E.getWorldDirection(S),r.material.uniforms.uCamPitch.value=Math.min(Math.max(-S.y,0),1),r.material.uniforms.uVfov.value=ht.degToRad(E.fov),S.y=0,S.lengthSq()>1e-6&&(S.normalize(),r.material.uniforms.uCamF.value.set(S.x,S.z)))}return{mesh:r,updateCamera:A,swell:m}}function _n({polygon:e,center:t}){return e.map(([o,i],l)=>{let[s,f]=e[(l+1)%e.length],u=Math.hypot(s-o,f-i);if(!u)return[0,0,1];let _=(f-i)/u,M=(o-s)/u;return[_,M,_*(o-t[0])+M*(i-t[1])]})}var ka=3,ce=1,fo={desk:4,phone:4.4},La={desk:1.45,phone:1.18},mo=(e,t="desk")=>Math.pow(fo[t]/Math.max(e,fo[t]),La[t]),co=26,yn={desk:[[2.4,6],[3.8,5],[6,4],[9,4],[13,3],[18,3],[26,2]],phone:[[2.5,5],[3.5,4],[5.8,3],[7.6,3],[10.5,2],[16,2],[25,2]]},uo={desk:2600,phone:1650},et=32,za=8192,Se={desk:1200,phone:1e3,near:3.2,far:7.2},Da=.33,Pa=(e,t)=>Math.ceil(Se[t]*mo(Math.max(0,e-.12),t)/et),wn=(e,t,o)=>Math.ceil(Math.min(t.blades,Math.ceil(uo[o]*mo(Math.max(0,e-.12),o)))/et),bn=(e,t)=>{let o=Math.min(1,Math.max(0,(e-.12-Se.near)/(Se.far-Se.near)));return Math.ceil(Se[t]*Math.min(1,1.6*(1-o*o*(3-2*o)))/et)},Sn=e=>yn[e].map(([t,o],i,l)=>{let s=i?l[i-1][0]:0;return{to:t,pairs:o,from:s,blades:Math.ceil(uo[e]*mo(s,e))}});function Mn(e,t,o,i=320){let l=new Uint16Array(i*i*4),s=ro.toHalfFloat;for(let u=0,_=0;u<i;u++)for(let M=0;M<i;M++){let x=e.x+(M+.5)/i*e.z,d=e.y+(u+.5)/i*e.w,w=t(x,d);l[_++]=s(w),l[_++]=s(w>-.06?Math.max(-.5,Math.min(1,o(x,d))):-.5),l[_++]=s(Ir(x,d)[0]),l[_++]=s(Ur(x,d))}let f=new ar(l,i,i,jo,Lt);return f.magFilter=f.minFilter=Io,f.generateMipmaps=!1,f.needsUpdate=!0,f.name="turf-map",f}var kn=$r,zn=Kr,Pn=`
uniform float uMost, uReach, uPx, uFull;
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

  // blades in five stand loose, and the rest belong to one of the square's ${co} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${co}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${co}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
  vec2 root=aSquare.xy+fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910))+.10*(h.xy-.5);
  vec2 stand=root;
  if(g.z>.60){ stand=heart; from=wide*pow(h.x,.62)*vec2(cos(turn),sin(turn)); root=heart+from; } else { from=vec2(0.); tuft=vec3(h.y,h.z,.55*g.x+.15); }
  if(low){ root=aSquare.xy+fract(aSquare.z+(float(n-LOW_FROM)+1.)*vec2(.7548776662,.5698402910))+.04*(h.xy-.5); stand=root; from=vec2(0.); tuft=vec3(h.y,h.z,.5); }
  vec2 off=root-cameraPosition.xz; vec4 soil=texture2D(uTurf,(root-uGroundBox.xy)/uGroundBox.zw);
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(uFull/max(length(vec3(clamp(root,aSquare.xy,aSquare.xy+1.)-cameraPosition.xz,cameraPosition.y-soil.r)),uFull),TURF_FALL), come=low?1.6*(1.-smoothstep(LOW_NEAR,LOW_FAR,length(vec3(clamp(root,aSquare.xy,aSquare.xy+1.)-cameraPosition.xz,cameraPosition.y-soil.r))))+1e-4:share;




  if(low){ if(walkEdge(root)>-EDGE_IN)come=share; else if(d>LOW_FAR+1.5)return; }
  #ifdef EASED
  float grow=clamp((come-rank)/(.90*come),0.,1.)*(1.-smoothstep(.62,1.,d/uReach)), seen=smoothstep(0.,.56,grow);
  #else
  float grow=clamp((come-rank)/(.55*come),0.,1.)*(1.-smoothstep(mix(.55,DAY_REACH,byDay()),1.,d/uReach)), seen=smoothstep(0.,.7,grow);
  #endif


  { float aloft_=turfAloft(root,soil.r); grow*=1.-aloft_; seen*=1.-aloft_; }
  if(grow<=0.||soil.g<=.01)return;
  float sink, slim, held=groundBladeScale(root,d,sink,slim);

  vec2 trod=footTraffic(root); float worn=dot(trod,vec2(.69,.31)), tough=.55*tuft.y+.45*h.x, over_=0., in_=worn>.002?walkEdge(root):-1.; vec2 off_=vec2(0.);

  if(worn>.004){ vec2 rise_=vec2(dot(footTraffic(root+vec2(.12,0.)),vec2(.69,.31)),dot(footTraffic(root+vec2(0.,.12)),vec2(.69,.31)))-worn; float steep=length(rise_); over_=smoothstep(.004,.030,steep); off_=rise_/max(steep,1e-4); }


  float rock_=0., nigh_=0.; vec2 away_=vec2(0.);
  if(in_>-.40){ vec2 cell_=(root-uWalkStoneBox.xy)/${Ot.toFixed(2)}-.5; for(int k_=0;k_<4;k_++){ vec2 c_=floor(cell_)+vec2(k_-2*(k_/2),k_/2)+.5; vec4 st_=texture2D(uWalkStones,c_*${Ot.toFixed(2)}/uWalkStoneBox.zw); if(st_.b>0.){ vec2 o_=root-uWalkStoneBox.xy-c_*${Ot.toFixed(2)}-(st_.rg*2.-1.)*${Xr.toFixed(2)}; float r_=st_.b*${Yr.toFixed(2)}, d_=length(o_); if(d_<r_+.010)return; float p_=1.-smoothstep(r_,r_+.34,d_); nigh_=max(nigh_,1.-smoothstep(r_*1.3,r_+.34,d_)); if(p_>rock_){ rock_=p_; away_=o_/max(d_,1e-4); } } } }


  float hang_=in_>-.36?smoothstep(.56,.72,gpNoise(root*.85+131.)+.10*(gpNoise(root*3.1+17.)-.5))*(1.-nigh_):0.;
  float verge_=0., step_=0.; if(in_>-.36){ verge_=vergeAt(root,in_); if(verge_>.01&&vergeBare(root,verge_)>.61-.16*h.y)return; step_=smoothstep(-.25,.015,in_+.09*(gpNoise(root*2.7+61.)-.5)); if(h.z>1.-.10*step_*step_*(1.-hang_))return; held=mix(1.,mix(.33,.92,hang_),step_)*(.80+.40*tuft.y); sink=-.022*smoothstep(.45,1.,verge_); }
  else if(worn>.002){ held=max(held,.70*(.80+.40*tuft.y)); sink=0.; }


  float lip_=turfLip(root,soil.r), fr_=(1.-smoothstep(.45,.70,soil.r))*smoothstep(-.12,-.40,in_)*(1.-smoothstep(.05,1.30,max(0.,(.5-groundMask(coastPoint(root)).a)*16.)+.50*(gpNoise(root*1.3+41.)-.5)+.20*(gpNoise(root*4.3+5.)-.5)));
  fr_*=1.-smoothstep(.72,.98,lip_);
  if(fr_>.01&&(t2.y<.55*fr_*fr_||h.z<.38*fr_))return;
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05&&(lip_<.16||in_>-.40||h.z<.62+.34*smoothstep(.46,.16,lip_)))return;

  float mass=turfMass(stand,.10);
  float day_=greenSun(stand); mass=mix(mass,1.,.82*day_);

  

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.150+.120*h.x*h.x+.02*h.y)*(.76+.46*swell)*mix(.86,1.12,hill)*(.80+.42*smoothstep(.30,.72,gpNoise(root*1.7+13.)))*held*(1.-.12*over_)*smoothstep(.0,.07,soil.g)*mix(mix(.46,1.16,tuft.x*tuft.x),1.,smoothstep(.10,.42,soil.g))*mix(.94,1.,smoothstep(.05,.36,soil.r))*mix(.86,1.06,rim*(2.-rim));

  vec2 home_=vec2(.6436*root.x-.7654*(root.y+1.),.7654*root.x+.6436*(root.y+1.)); float bank_=max(${[kn,zn].map(({x:e,z:t})=>`min(min(home_.x-(${e[0].toFixed(2)}),${e[1].toFixed(2)}-home_.x),min(${t[1].toFixed(2)}-home_.y,home_.y-${(t[0]-.4).toFixed(2)}))`)});
  L*=1.-.57*smoothstep(0.,.17,bank_+.07*(t2.y-.5));
  float bed_=bedLine(root), bb_=bedBand(root,bed_); if(bed_>0.&&bb_<0.)return; if(bb_>0.&&h.z<.45)return; L*=1.-.62*smoothstep(-.02,.06,bb_);
  L*=mix(.90,1.,mass);
  L*=mix(1.,.30+.32*tuft.x,fr_*(2.-fr_));
  L*=mix(.42+.30*tuft.x,1.,smoothstep(.50,.76,lip_));
  L*=1.-.62*rock_*(.5+.5*rock_);

  float ramp_=in_>-.85?smoothstep(.02,-.75,in_+.16*(gpNoise(root*2.1+77.)-.5)):1.; L*=mix(.18+.78*h.y*h.y*h.y,1.,ramp_*ramp_*(3.-2.*ramp_));
  float wk_=in_>-.45?wornBand(root):0.; if(h.x>1.-.40*wk_)return; L*=1.-.50*wk_;
  if(low){ sink=0.; L=mix(.070,.120,h.x)*smoothstep(0.,.07,soil.g)*mix(.62,1.,min(held,1.))*rim*(2.-rim); }

  if(L<(1.-.55*step_)*mix(mix(.045,.022,smoothstep(.55,.95,rim)),.012,smoothstep(.06,.14,soil.r)))return;
  L=mix(L,min(L,.095+.045*h.y),step_*step_*(1.-hang_));


  vec4 foot_=projectionMatrix*viewMatrix*vec4(root.x,soil.r+sink,root.y,1.); float far_=2.6*L+.12; vec2 out2_=abs(foot_.xy)-foot_.w-far_*(1.+vec2(length(vec2(projectionMatrix[0][0],projectionMatrix[2][0])),length(vec2(projectionMatrix[1][1],projectionMatrix[2][1]))));
  if(max(out2_.x,out2_.y)>0.)return;

  float a=${Vr.toFixed(3)}+.42*sin(.21*root.x+.13*root.y)+.30*sin(.37*root.y-.16*root.x+1.7)+2.6*(h.z-.5)+.9*(gpNoise(root*.9+41.)-.5); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.22*out_*smoothstep(.0,.05,length(from))+.001);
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
  broad*=grow*(2.-grow)*(1.+.40*over_)*mix(.38,1.,smoothstep(.03,.17,L))*(1.+full_);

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
 c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(2.3,2.05,1.60),atDusk(uHourAt)*.50*smoothstep(-.36,-.04,in_)*t);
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
    for(int k_=0;k_<4;k_++){ vec3 o_=k_==0?u_:k_==1?-u_:k_==2?w_:-w_; q_=uShMatrix*vec4(at+.22*o_,1.); r_+=pointShade(q_.xyz/q_.w); q_=uShMatrix*vec4(at+.35*(o_+(k_<2?w_:u_)),1.); r_+=pointShade(q_.xyz/q_.w); }
    lit=.20*lit+.10*r_;
  #endif
  }

  { float vk_=TURF_VIBE*byDay(), l_=dot(c,vec3(.2126,.7152,.0722)); c*=mix(vec3(1.),vec3(1.24,1.14,.62),vk_*.70*lit*mass*smoothstep(.55,1.,t));
    c=mix(c,l_*mix(vec3(.46,.96,.92),vec3(.80,.98,1.10),1.-lit),vk_*(.10*(1.-smoothstep(.0,.35,t))+.36*(1.-lit))*mix(.40,1.,smoothstep(.45,1.35,d)));
    vec2 s_=normalize(uTurfSun.xz+vec2(1e-4))*.30, q_=stand*.85+vec2(13.,7.); float k_=gpNoise(q_), face_=clamp(3.*(gpNoise(q_-s_*.85)-gpNoise(q_+s_*.85)),-1.,1.)*MASS_CALM*byDay();
    c*=mix(1.,mix(.88,1.10,smoothstep(.30,.70,k_)),MASS_CALM*byDay()); c*=mix(vec3(1.),vec3(1.16,1.14,.86),max(face_,0.)*lit); c*=mix(vec3(1.),vec3(.66,.84,.90),.60*max(-face_,0.)); }
  { float l_=dot(c,vec3(.2126,.7152,.0722)); c*=mix(vec3(1.),vec3(1.08,1.06,1.02),.55*wk_*byDay()); }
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
    vC*=mix(1.,mix(.76,1.24,v_)*mix(.70,1.08,smoothstep(0.,.75,t)),ev_);
    vC+=ev_*smoothstep(.55,1.,t)*smoothstep(.40,.85,v_)*step(.45,h.z)*vec3(.034,.032,.016);
    vec2 to_=at.xz-cameraPosition.xz; float west_=max(0.,dot(to_/max(length(to_),.05),normalize(uTurfSun.xz)));
    vGlow+=ev_*smoothstep(.35,.95,west_)*smoothstep(.45,1.,t)*(.30+.9*h.z*h.z)*vec3(.085,.072,.060); vC+=.30*vGlow; } }


  { float low_=(1.-byDay())*(1.-sunGone(uHourAt))*(1.-fullNight(uHourAt)); if(low_>.003){ vGlow=smoothstep(.60,.97,through)*low_*lit*lit*seen*smoothstep(.35,1.,t)*(.65+1.4*gust)*(.25+1.1*h.z*h.z)*vec3(.20,.19,.075); vC+=.40*vGlow; } }
}
`,Ln=`
varying vec3 vC, vGlow; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.-.10*smoothstep(-.35,.35,-vAcross))+vGlow*smoothstep(.40,1.,abs(vAcross)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Dn=[],It=[],En=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function An(e,t,o,i,l){for(let s=0;s<e.length;s++){let{normal:f,constant:u}=e[s];if(!(f.x*(t+(f.x>0?ce+.35:-.35))+f.y*(f.y>0?l+.35:i)+f.z*(o+(f.z>0?ce+.35:-.35))+u>0))return!1}return!0}function Wn(e,t){let o=e.image.width,i=e.image.data,l=ro.fromHalfFloat,s=a=>Math.floor((t.x+(a+.5)/o*t.z)/ce),f=a=>Math.floor((t.y+(a+.5)/o*t.w)/ce),u=s(0),_=f(0),M=s(o-1)-u+1,x=f(o-1)-_+1,d=new Float64Array(M*x).fill(1/0),w=new Float64Array(M*x).fill(-1/0);for(let a=0;a<o;a++)for(let c=0;c<o;c++){let P=(a*o+c)*4,k=l(i[P]);if(l(i[P+1])<=0||k<.05)continue;let v=(s(c)-u)*x+f(a)-_;d[v]=Math.min(d[v],k),w[v]=Math.max(w[v],k)}return{a:u,c:_,w:M,h:x,low:d,high:w}}function Tn(e,t,o,i,l){let{a:s,c:f,w:u,h:_,low:M,high:x}=i,d=o.at(-1).to,w=0,a=Math.max(s,Math.floor((e.x-d)/ce)),c=Math.min(s+u-1,Math.floor((e.x+d)/ce)),P=Math.max(f,Math.floor((e.z-d)/ce)),k=Math.min(f+_-1,Math.floor((e.z+d)/ce));for(let v=a;v<=c;v++)for(let p=P;p<=k;p++){let h=v*ce,r=p*ce,n=Math.max(h-e.x,0,e.x-h-ce),m=Math.max(r-e.z,0,e.z-r-ce);if(n*n+m*m>d*d*1.0001)continue;let y=(v-s)*_+p-f,g=M[y],b=x[y];if(b<g)continue;let S=Math.max(g-e.y,0,e.y-b),z=Math.sqrt(n*n+S*S+m*m);if(z>=d||t&&!An(t,h,r,g,b))continue;let L=Dn[w]||={x:.5,z:.5,d:.5,level:0},D=0;for(;D<o.length&&!(z<o[D].to);)D++;L.x=h,L.z=r,L.d=z,L.level=D,It[w++]=L}It.length=w,It.sort(En);for(let v=0;v<w;v++)l(It[v]);return w}var Nn=(e,{from:t,to:o})=>{let i=Math.max(t,.4*o),l=Math.min(1,Math.max(0,(e-i)/(.99*o-i)));return l*l*(3-2*l)};function Rn(e,t,o){let i=new Uint8Array(e.w*e.h),{width:l,height:s,data:f}=t?.image||{};if(!f||!o)return i;for(let u=0,_=2;u<s;u++)for(let M=0;M<l;M++,_+=4){let x=(f[_]/255-.5)*2*Gr;if(x<-Da||x>.06)continue;let d=Math.floor((o.x+(M+.5)/l*o.z)/ce)-e.a,w=Math.floor((o.y+(u+.5)/s*o.w)/ce)-e.c;d>=0&&w>=0&&d<e.w&&w<e.h&&(i[d*e.h+w]=1)}return i}function Cn(e,t,o,i){t.uTurf.value=o;let l=Sn(e),s=new or,f=new ue,u=new it,_=new ke;s.name="fine_turf";let M=new Dt({side:Ie,defines:{SHADE_AT_POINTS:1,LOW_FROM:za,LOW_MOST:Se[e].toFixed(1),LOW_NEAR:Se.near.toFixed(1),LOW_FAR:Se.far.toFixed(1),EDGE_IN:Da.toFixed(2),TURF_FALL:La[e].toFixed(3),DAY_REACH:e==="phone"?".55":".68",...e==="phone"?{EASED:1}:{}},vertexShader:jr+Ht+Cr+va()+qt+ta+ea+Pn,fragmentShader:Ln,uniforms:{...t,uMost:{value:uo[e]},uReach:{value:l.at(-1).to},uFull:{value:fo[e]},uPx:{value:.001}}});M.name="fine turf";let x=Wn(o,i),d=(r,n)=>(Math.round(r/ce)-x.a)*x.h+Math.round(n/ce)-x.c,w=Rn(x,t.uTread?.value,t.uTreadFrame?.value),a=w.reduce((r,n)=>r+n,0),c=[...l,{from:0,to:Se.far,pairs:e==="phone"?2:3,blades:Se[e]}].map((r,n)=>{let m=new lr,y=n<l.length?l[n+1]:null,g=r.pairs+(y&&y.pairs<r.pairs?10*y.pairs:0),b=[],S=[],z=Math.ceil(r.blades/et)*Math.ceil(Math.PI*((r.to/ce+1.5)**2-Math.max(0,r.from/ce-1)**2))+(n<l.length?0:a*Pa(Se.far,e));for(let T=0,R=0;T<et;T++,R+=r.pairs*2)for(let A=0;A<r.pairs;A++)b.push(A,-1,g,A,1,g),A&&(S.push(R+A*2-2,R+A*2-1,R+A*2),A<r.pairs-1&&S.push(R+A*2-1,R+A*2+1,R+A*2));m.setAttribute("position",new Je(b,3)),m.setIndex(S);let L=new nr(new Float32Array(z*4),4);L.setUsage(Ko),m.setAttribute("aSquare",L),m.instanceCount=0;let D=new xe(m,M);return D.name="fine_turf",D.frustumCulled=D.castShadow=D.matrixAutoUpdate=!1,D.raycast=()=>{},D.renderOrder=-1,D.layers.set(ka),s.add(D),{m:D,g:m,squares:L,most:z,count:0}}),P=()=>{for(let r of c)r.m.visible=r.count>0,r.g.instanceCount=r.count,r.count&&(r.squares.clearUpdateRanges(),r.squares.addUpdateRange(0,r.count*4),r.squares.needsUpdate=!0)},k=({x:r,z:n,d:m,level:y})=>{let g=c[y],b=Math.sin(r*12.9898+n*78.233)*43758.5453,S=g.squares.array,z=.99*Nn(m,l[y]);for(let D=0,T=Math.min(wn(m,l[y],e),g.most-g.count);D<T;D++){let R=g.count++*4;S[R]=r,S[R+1]=n,S[R+2]=b-Math.floor(b),S[R+3]=D*et+z}let L=w[d(r,n)];if(L||m<Se.far){let D=c.at(-1),T=D.squares.array,R=Math.max(m<Se.far?bn(m,e):0,L?Pa(m,e):0);for(let A=0,E=Math.min(R,D.most-D.count);A<E;A++){let N=D.count++*4;T[N]=r,T[N+1]=n,T[N+2]=b-Math.floor(b),T[N+3]=za+A*et}}},v=new Map,p=(r,n)=>{let m=d(r,n),y=v.get(m);return y||v.set(m,y=new nt(new Y(r-.35,x.low[m]-.05,n-.35),new Y(r+ce+.35,x.high[m]+.5,n+ce+.35))),y},h={group:s,levels:l,material:M,on:!0,squares:0,update(r,n){let m=Math.round(r.position.x/ce)-x.a,y=Math.round(r.position.z/ce)-x.c,g=m>=0&&m<x.w&&y>=0&&y<x.h?x.low[m*x.h+y]:0;if(s.visible=h.on&&r.position.y-Math.max(0,Number.isFinite(g)?g:0)<9,!!s.visible){r.layers.enable(ka),r.updateMatrixWorld(),u.setFromProjectionMatrix(f.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),n.getDrawingBufferSize(_),M.uniforms.uPx.value=2/(r.projectionMatrix.elements[5]*_.y);for(let b of c)b.count=0;h.squares=Tn(r.position,u.planes,l,x,k),P()}},cut(r){if(!r||!s.visible)return;let n=NaN,m=NaN,y=!1;h.squares=0;for(let g of c){let b=g.squares.array,S=0;n=NaN;for(let z=0;z<g.count;z++){let L=z*4;(b[L]!==n||b[L+1]!==m)&&(n=b[L],m=b[L+1],y=r.hides(p(n,m)),!y&&g!==c.at(-1)&&h.squares++),!y&&(S!==z&&b.copyWithin(S*4,L,L+4),S++)}g.count=S}P()}};return h}var Aa=`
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
          float und_=(.55*smoothstep(.0,.5,fan_)*(1.-.8*front_)+.45*hwNoise(vec2(a_*5.3,h_*7.1))-.5+.22*front_)*.14;
          float wash_=smoothstep(.60,.70,hwNoise(vec2(a_*.42,h_*.65)+7.)+.12*(hwNoise(vec2(a_*7.,h_*2.2))-.5));
          float hx_=(wall>.5||behind<.5)?9.:min(abs(a_-${(.916-.07).toFixed(3)}),abs(a_-${(2.016+.07).toFixed(3)})), hand_=exp(-pow(hx_/.22,2.))*exp(-pow((h_-1.05)/.32,2.))+.6*exp(-pow((a_-1.84)/.12,2.))*exp(-pow((h_-1.02)/.10,2.));
          hand_*=.55+.45*hwNoise(vec2(a_*23.,h_*23.));
          vec3 lf_=vec3(1.+und_)*mix(vec3(1.),vec3(1.10,1.10,1.12),wash_*.85)*mix(vec3(1.),vec3(.78,.76,.73),min(1.,hand_)*.75);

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
`,Ta=`
      { float lo_=dot(square,key), a_=wall>.5?vPlasterLocal.y:vPlasterLocal.x, h_=vPlasterLocal.z, near_=1.-smoothstep(.012,.032,length(fwidth(vec2(a_,h_))));
        float rake_=(1.-smoothstep(.12,.60,lo_))*smoothstep(.0,.06,lo_)*smoothstep(.02,.30,light)*near_*(1.-uNoSun);
        if(rake_>.004){
          vec2 s_=vec2(a_*1.7+.30*sin(h_*2.3),h_*4.6+.40*sin(a_*1.9));
          float H_=.0065*hwNoise(s_)+.0030*hwNoise(s_*2.3+3.1)+.0010*hwNoise(vec2(a_*13.,h_*17.));
          vec3 dx_=dFdx(vPlasterWorld), dy_=dFdy(vPlasterWorld), r1_=cross(dy_,square), r2_=cross(square,dx_); float det_=dot(dx_,r1_);
          vec3 gr_=(dFdx(H_)*r1_+dFdy(H_)*r2_)/(abs(det_)>1e-9?det_:1e-9);
          float ratio_=clamp(dot(normalize(square-gr_),key)/max(lo_,.06),.55,1.45);
          outgoingLight*=mix(1.,ratio_,rake_); } }
`,Ut=e=>e<0?`(${e.toFixed(3)})`:e.toFixed(3),Ea=[...Et.filter(e=>e[0]==="back").map(e=>[e[1],e[2],e[3],e[4]]),[.916,2.016,.25,2.7]],Na=`
      if(uNoSun>0.&&behind>.5){
        float a_=vPlasterLocal.x, h_=vPlasterLocal.z, keep_=0.;
        ${Ea.map(([e,t,o,i],l)=>`{ vec2 d_=vec2(max(max(${Ut(e)}-a_,a_-${Ut(t)}),0.),.62*max(${Ut(o)}-h_,0.)+1.6*max(h_-${Ut(i)},0.)); keep_=max(keep_,exp(-dot(d_,d_)/${(l===Ea.length-1?.5:.22).toFixed(2)})); }`).join(`
        `)}
        keep_=max(keep_,smoothstep(.0,.05,dot(lamp_,eye_)));
        outgoingLight*=mix(vec3(1.),vec3(.27,.33,.50),uNoSun*smoothstep(.0,.5,long_)*(1.-light)*(1.-keep_));
      }
`,Ra=`
      { float east_=wall*step(.5*(uWearBounds.x+uWearBounds.z),q.x), k_=uCleanDay*(1.-smoothstep(.10,.55,light))*max(east_*(1.-long_),behind*(1.-wall)*long_*smoothstep(uWearBounds.x+.55,uWearBounds.x+.95,q.x))*2.*(1.-smoothstep(.0,.03,wall*(1.-east_)));


        float l_=dot(outgoingLight,vec3(.30,.55,.15)), up_=1.-smoothstep(.0,1.8,vPlasterLocal.z);
        float lc_=.15*pow(max(l_,1e-4)/.15,.55);
        vec3 cream_=lc_*(mix(vec3(2.52,2.06,1.52),vec3(1.36,1.20,1.02),smoothstep(.14,.40,lc_))+up_*vec3(.08,.16,-.03))+.10*(outgoingLight-l_);
        outgoingLight=mix(outgoingLight,cream_,min(k_,1.)); }
`;var Ca=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var Vt=mr?"*(1.-dmMask(vPlasterLocal.xy))":"",Bn=Fr.has("house"),Ba={front:4.24,rear:4.28};function Hn(e,t,o,i,l,s,f){let u=M=>new t.Color(...M.map(x=>x/255)).convertSRGBToLinear(),_={uPlasterCenter:{value:new t.Vector3(...o.center)},uPlasterLit:{value:u(o.lit_srgb)},uFrontLit:{value:u(o.front_lit_srgb||o.lit_srgb)},uPlasterShade:{value:u(o.shade_srgb)},uRearShade:{value:u(o.rear_shade_srgb)},uPlasterMedian:{value:u(o.source_median_srgb)},uWearBounds:{value:new t.Vector4(...o.weathered_corners)},uSideTextureStrength:{value:o.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:u([127,128,110])},uPlasterSun:i,uPlasterLive:f,uWallSun:At,uNoSun:Wt,uLanternOn:ct,uCleanDay:hr,uLimeTile:Rt.lime,uWallTile:ze,uShMatrix:l.matrix,uShMap:l.map,uShNear:l.near,uShSize:l.size,uShOn:l.on,uShLite:l.lite,uHwOpen:_t.rect,uHwOpenSpan:_t.span,uHwOpenNo:_t.no,uHwOpenKind:_t.kind};no.sun=i,no.live=f,e.onBeforeCompile=M=>{Object.assign(M.uniforms,_),M.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),M.fragmentShader=M.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),M.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint,uWallSun; uniform vec3 uGableMedian; uniform float uNoSun,uCleanDay; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+Qr+yr+kr+zr+ft+Ca+br+Er+s.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+M.fragmentShader.replace("#include <opaque_fragment>",`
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

      visibility*=1.-min(1.,2.*turn)*smoothstep(4.36,4.50,vPlasterLocal.z)${Vt};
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



      float nearEave=(1.-smoothstep(.06,.42,4.39-vPlasterLocal.z))*step(vPlasterLocal.z,4.43)${Vt};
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
      ${Pr}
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
        outgoingLight*=mix(vec3(1.),vec3(.35,.393,.382)*mix(vec3(1.),vec3(1.46,1.53,1.64),mix(sideDabs(side_,max(fwidth(side_.x),fwidth(side_.y))),.4,meld*dim_)),own); }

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


${Na}
${Ra}

${Ta}
${Mr}

${Aa}

${Wa}


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z)${Vt});
      ${Bn?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${Ba.rear},${Ba.front},front),4.16,smoothstep(.055,.14,fw));
        float band=smoothstep(eaveEdge-fw,eaveEdge+fw,zb)*step(zb,4.43)*longWall${Vt};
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var{sin:qe,cos:jt,PI:On,abs:bt,min:qn,max:Fn}=Math,ge=(e,t,o)=>new Y(e,t,o),po=On*2,se={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Pe={t:.335,w:.083,y:[.118,.283]},oe={t:.372,w:.078,y:[.34,.418]},De={r:.086,top:.876,foot:-1.25},Ee={r:.097,top:.868,tie:.735},tt={s:.092,t:.052,foot:-1.15},Me={s:.128,w:.04,y:[.028,.078],t:.7},fe={s:-2.894,w:.146,t:.392,board:.072,thick:.016,bear:.265,over:.022,sand:[.038,-.0099,.0484]},Gn=(e,t)=>fe.sand[0]+fe.sand[1]*(e-fe.s)+fe.sand[2]*t,Oa=200,Kt=150,ho=100,In=()=>{let e=[],[t,o]=se.s,i=29,l=t,s=Array.from({length:i},(_,M)=>.15+.062*$e(M+3)),f=Array.from({length:i-1},(_,M)=>.007+.01*$e(M+71)),u=(o-t-f.reduce((_,M)=>_+M,0))/s.reduce((_,M)=>_+M,0);return s.forEach((_,M)=>{e.push({s:l+_*u/2,w:_*u/2,k:M}),l+=_*u+(f[M]||0)}),e};function Un(e=!1){let{piece:t,bolt:o,put:i,index:l,mesh:s}=Or(ge(1,1,1),e,Oa),[f,u]=Q.centre,[_,M]=Q.axis,x=ge(_,0,M),d=ge(-M,0,_),w=ge(0,1,0),a=(n,m,y)=>ge(f+_*n-M*m,y,u+M*n+_*m),c=1;for(let n of[-1,1])t(c++,a(se.s[0]+.035,n*Pe.t,(Pe.y[0]+Pe.y[1])/2),a(se.s[1]-.04,n*Pe.t,(Pe.y[0]+Pe.y[1])/2),w,(Pe.y[1]-Pe.y[0])/2,Pe.w,{rows:14,r:.012,dark:(m,y)=>m>.02?.62:y*n>0?.8:.92});c=10;for(let{s:n,w:m,k:y}of In()){let g=z=>$e(y*7+z)-.5,b=se.top-se.thick/2+.004*g(1),S=se.t;t(c++,a(n+.006*g(2),-S+.02*g(3),b+.003*g(4)),a(n-.006*g(2),S+.02*g(5),b-.003*g(4)),x,m,se.thick/2,{rows:6,r:.009,dark:(z,L,D,T)=>bt(D)>S-.014?.5:(bt(T)>.5?.5:1)*(L>0?.55:1)})}c=50;for(let n of[-1,1]){let m=n<0?.42:-.36,y=(oe.y[0]+oe.y[1])/2;for(let[g,b]of[[se.s[0]-.012,m-.004],[m+.004,se.s[1]+.012]]){let S=$e(c*3)-.5;t(c++,a(g,n*oe.t+.006*S,y),a(b,n*oe.t-.006*S,y+.003*S),d,oe.w,(oe.y[1]-oe.y[0])/2,{rows:16,r:.013,dark:(L,D)=>D>.01?.66:1});let z=Math.round((b-g)/.85);for(let L=0;L<z;L++)o(a(g+(b-g)*(L+.5)/z+.05*($e(c*5+L)-.5),n*oe.t,oe.y[1]-6e-4),w,c*9+L-450)}}c=60;for(let n of[-1,1])for(let m of[-1,1])t(c++,a(n*Q.end[0],m*Q.end[1],tt.foot),a(n*Q.end[0],m*Q.end[1],Pe.y[0]+.004),x,tt.s,tt.t,{rows:6,r:.012,dark:(y,g,b)=>b>.52?.62:1});for(let n of[-1,1])t(c++,a(n*Me.s,-Me.t-.012*n,(Me.y[0]+Me.y[1])/2),a(n*Me.s,Me.t-.01*n,(Me.y[0]+Me.y[1])/2),x,Me.w,(Me.y[1]-Me.y[0])/2,{rows:9,r:.013,rake:.55,dark:(m,y,g)=>bt(g)<.44?.52:1});let P=60;for(let n of[-1,1])for(let m of[-1,1])o(a(n*(Me.s+Me.w-4e-4),m*Q.middle,.053),x.clone().multiplyScalar(n),P++);c=66,t(c++,a(se.s[0]+.023,-.417,.112),a(se.s[0]+.023,.417,.112),w,.171,.02,{rows:4,r:.006,dark:n=>n>.15?.5:n<-.02?.7:.88});let k=(n,m)=>Gn(n,m)+fe.over;for(let n of[-1,1]){let m=fe.s+n*(fe.w-fe.board)-.002*n,y=$e(n+41)-.5,g=b=>k(m,b)+fe.thick;t(c++,a(m,-fe.t+.006*y,g(-fe.t)+.002*y),a(m-.004*n,fe.t-.01*y,g(fe.t)-.002*y),x,fe.board-.006,fe.thick,{rows:4,r:.007,wear:1.1,dark:(b,S,z)=>bt(z)>fe.t-.012?.62:S<-.006?.58:1})}for(let n of[-1,1]){let m=n*fe.bear,y=-.07,g=k(fe.s,m),b=(g-y)/2;t(c++,a(fe.s-fe.w+.02,m,(y+g)/2),a(fe.s+fe.w-.02,m+.004*n,(y+g)/2),d,.052,b,{rows:4,r:.008,dark:(S,z)=>z>b-.006?.5:.42+.18*(z+b)/(2*b)})}c=ho;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((n,m)=>t(c++,a(0,n*Q.middle,De.foot),a(v[m][0],n*Q.middle+v[m][1],De.top-.02*m),x,De.r,De.r,{round:!0,taper:.045,rows:14,r:.014,dark:(y,g,b)=>{let S=(De.foot+De.top)/2+b;return S<.42&&S>.1&&g*n<0?.74:1}}));let[p,h]=Q.mooring;t(c++,a(p,h,De.foot),a(p-.004,h+.006,Ee.top),x,Ee.r,Ee.r,{round:!0,taper:.03,rows:14,r:.016,dark:(n,m,y)=>{let g=(De.foot+Ee.top)/2+y;return bt(g-Ee.tie+.03)<.075?.66:1}});let r=oa.value?.[e?"hitch_light":"hitch"];if(r){let{pos:n,made:m,index:y,seams:g}=r,b=n.length/3,S=new Float32Array(b*3),z=ge(0,0,0),L=ge(0,0,0),D=ge(0,0,0),T=ge(0,0,0);for(let A=0;A<y.length;A+=3){let[E,N,O]=[y[A],y[A+1],y[A+2]];z.fromArray(n,E*3),L.fromArray(n,N*3).sub(z),D.fromArray(n,O*3).sub(z),T.crossVectors(L,D);for(let C of[E,N,O])for(let H=0;H<3;H++)S[C*3+H]+=T.getComponent(H)}for(let A=0;A<g.length;A+=2)for(let E=0;E<3;E++){let N=S[g[A]*3+E]+S[g[A+1]*3+E];S[g[A]*3+E]=S[g[A+1]*3+E]=N}let R=[];for(let A=0;A<b;A++){let[E,N,O]=[n[A*3],n[A*3+1],n[A*3+2]],[C,H,q]=[S[A*3],S[A*3+1],S[A*3+2]];R.push(i(a(p+E,h+O,N),ge(_*C-M*q,H,M*C+_*q),[m[A*3],m[A*3+1],0,Kt],[.0135,.0135,1,m[A*3+2]]))}for(let A=0;A<y.length;A++)l.push(R[y[A]]);return s()}{let m=e?40:76,y=e?5:8,g=Ee.r*.985+.0135*.82,b=2.62,S=Math.atan2(.48-h,2.645-p),z=[],L=0,D=null,T=null;for(let E=0;E<=m;E++){let N=E/m,O=S-N*b*po,C=ge(p+jt(O)*(g+.004*qe(N*40)),h+qe(O)*(g+.004*qe(N*40)),Ee.tie-.003-N*b*.0135*1.92+.004*qe(O*2+1));z.push(C)}{let E=z[m],N=S-b*po,O=ge(jt(N),qe(N),0),C=ge(qe(N),-jt(N),0);for(let H=1;H<=10;H++){let q=H/10;z.push(E.clone().addScaledVector(O,.016*qe(q*2.4)).addScaledVector(C,.04*qe(q*1.6)).add(ge(0,0,-.19*q*(.45+.55*q))))}}let R=[];z.forEach((E,N)=>{let O=a(E.x,E.y,E.z),C=z[qn(N+1,z.length-1)],H=z[Fn(N-1,0)],q=a(C.x,C.y,C.z).sub(a(H.x,H.y,H.z)).normalize(),B=ge(0,0,0);T=(T||w.clone()).addScaledVector(q,-(T||w).dot(q)).normalize(),B.crossVectors(q,T),D&&(L+=O.distanceTo(D)),D=O;let F=N===z.length-1,G=N>z.length-3?1.22:1;for(let Z=0;Z<y;Z++){let V=Z/y*po,J=T.clone().multiplyScalar(jt(V)).addScaledVector(B,qe(V));R.push(i(O.clone().addScaledVector(J,.0135*(F?.55:G)),J,[L,V,0,Kt],[.0135,.0135,1,N<m?.86:1]))}});for(let E=0;E+1<z.length;E++)for(let N=0;N<y;N++){let O=R[E*y+N],C=R[E*y+(N+1)%y],H=R[(E+1)*y+N],q=R[(E+1)*y+(N+1)%y];l.push(O,C,H,C,q,H)}let A=(z.length-1)*y;for(let E=1;E+1<y;E++)l.push(R[A],R[A+E+1],R[A+E])}return s()}function Vn(){let[e,t]=Q.centre,[o,i]=Q.axis,l=[],s=[],f=(d,w,a)=>l.push(e+o*d-i*w,a,t+i*d+o*w),u=(d,w,a,c,P,k)=>{let v=l.length/3;for(let p of[P,k])for(let[h,r]of[[d,a],[w,a],[w,c],[d,c]])f(h,r,p);for(let p of[[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]])s.push(v+p[0],v+p[1],v+p[2],v+p[0],v+p[2],v+p[3])},_=(d,w,a,c,P,k=10)=>{let v=l.length/3;for(let p of[c,P])for(let h=0;h<k;h++){let r=h/k*Math.PI*2;f(d+a*Math.cos(r),w+a*Math.sin(r),p)}for(let p=0;p<k;p++){let h=(p+1)%k;s.push(v+p,v+k+p,v+h,v+h,v+k+p,v+k+h),p>1&&s.push(v+k,v+k+p,v+k+p-1)}};u(se.s[0]+.01,se.s[1]-.01,-se.t+.01,se.t-.01,Pe.y[0]+.006,se.top-.012);for(let d of[-1,1])u(se.s[0]+.01,se.s[1]-.01,d*(oe.t-oe.w+.01),d*(oe.t+oe.w-.01),oe.y[0]-.004,oe.y[1]-.012);for(let d of[-1,1])_(0,d*Q.middle,De.r-.01,-.4,oe.y[1]-.012);_(Q.mooring[0],Q.mooring[1],Ee.r-.01,-.4,oe.y[1]-.012);for(let d of[-1,1])for(let w of[-1,1])u(d*Q.end[0]-tt.s+.01,d*Q.end[0]+tt.s-.01,w*Q.end[1]-tt.t+.01,w*Q.end[1]+tt.t-.01,-.4,Pe.y[0]+.01);let M=new Oe;M.setAttribute("position",new Je(l,3)),M.setIndex(s);let x=new xe(M,new Ve({colorWrite:!1,depthWrite:!1,side:Ie}));return x.name="Jetty shade",x.castShadow=!0,x.layers.set(gr),x.userData.shadowStatic=!0,x}var Ha=[.04,-.92],$t=(()=>{let e=[],t=50;for(let o of[-1,1]){let i=o<0?.42:-.36;for(let[l,s]of[[se.s[0]-.012,i-.004],[i+.004,se.s[1]+.012]]){t++;let f=Math.round((s-l)/.85);for(let u=0;u<f;u++)e.push([l+(s-l)*(u+.5)/f+.05*($e(t*5+u)-.5),o])}}return e})(),jn=`
uniform sampler2D uWoodTile; uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${Ha[0]},${Ha[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${oe.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(oe.t-oe.w).toFixed(4)}+lean.y*up),${(oe.t-oe.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${Q.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(De.top-.02).toFixed(3)}-y)); if(q.y<${Q.middle}) in_=max(in_,${De.r}-length(a-lean*t));
  a=q-vec2(${Q.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${Ee.top.toFixed(3)}-y)); if(q.y<${Q.mooring[1]}) in_=max(in_,${Ee.r}+.012*step(abs(t-${(Ee.tie-se.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${Oa-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${Kt-.5}&&id<${Kt+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.06*bnNoise(vec2(o.x*21.,o.y*2.)),      /* (the strands straight about it, as the line's are: a wobble of a third of a strand had painted them in zigzags, a snake's back at a stride) */k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);

    float fib=bnNoise(vec2(lay*26.+floor(lay)*7.,o.x*24.+o.y*.6)),fuzz=smoothstep(.74,.82,bnNoise(vec2(lay*41.,o.x*61.)))*back,worn=back*smoothstep(.45,.62,bnNoise(vec2(o.x*9.,floor(lay)*3.1)));
    c*=1.+.26*near*(fib-.5)*(1.-cleft); c=mix(c,vec3(.560,.455,.320),.34*near*fuzz); c=mix(c,vec3(.470,.360,.235),.30*worn*(1.-far));
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${ho-.5}&&id<${ho+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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

  if(!round_){ float wide=.0030+.0085*slow, found=bnNoise(vec2(o.x*3.1+id,o.y*6.+o.z*5.+id)); c=mix(c,mix(vec3(.620,.470,.290),vec3(.560,.500,.390),own.y),(1.-smoothstep(wide-soft,wide+soft,arris))*smoothstep(.34,.40,found)*(kerb?.80:.58)*(1.-.6*end)*step(-.2,n.y)); }

  if(!plank){ float torn=(round_?.030:.030)+(round_?.010:.070)*(t.r-.42)+(round_?.004:.010)*(rag-.5),fall=round_?.020:0.; c=mix(c,silver*(round_?1.08:1.30),(1.-smoothstep(torn-soft-fall,torn+soft+fall,endd))*(1.-end)*(round_?.50:.80)); }
  if(round_){ float dim=smoothstep(-soft,soft,.50+.34*(t.r-.5)+.03*(rag-.5)-at.y); c*=mix(vec3(1.),vec3(.60,.60,.56),dim); }

  if(plank){ vec2 nl=vec2(abs(o.x)-.262-.010*(own.x-.5),abs(o.y)-.56*h.x); float d=length(nl),up=step(.5,n.y),tear=(1.-smoothstep(.0030,.0034+soft,abs(nl.y+.001*(rag-.5))+.045*abs(nl.x)))*smoothstep(.0,.004,abs(nl.x)); c*=1.-up*vec3(.18,.34,.44)*tear*fine;
    c=mix(c,vec3(.074,.060,.054),up*(1.-smoothstep(.0044,.0048+px*.6,d))); c=mix(c,vec3(.330,.290,.250),up*near*(1.-smoothstep(.0010,.0016,length(nl*sign(vec2(o.x,o.y))+vec2(.0012,-.0014))))); }


  vec2 q=pierFrame(at.xz-pierCentre);

  if(plank&&n.y>.5){ float lane=abs(q.y-.04*sin(q.x*1.1+.6)+.02*(slow-.5)),walk=(1.-smoothstep(.04,.19,lane))*(.62+.38*smoothstep(-1.2,-2.6,q.x)+.30*smoothstep(1.6,2.5,q.x));
    c=mix(c,mix(c*1.10,silver*1.55,.58),min(1.,walk)*(.60+.24*smoothstep(.35,.60,slow))*(1.-end)); }

  if(kerb){ const vec2 KB[${$t.length}]=vec2[${$t.length}](${$t.map(([e,t])=>`vec2(${e.toFixed(4)},${t.toFixed(1)})`).join(",")}); float wp=0.;
    for(int i=0;i<${$t.length};i++){ vec2 b=KB[i]; if(b.y*q.y<0.) continue; float dx=q.x-b.x; if(abs(dx)>.20) continue; float my=bnHash(b*13.1);
      if(n.y>.5){ float r=length(vec2(dx*.42,q.y-b.y*${oe.t.toFixed(3)}))+.004*(bnNoise(vec2(q.x*70.,q.y*90.))-.5); wp=max(wp,(1.-smoothstep(.016,.034+.008*my,r))*.85); }
      else if(abs(n.y)<.5){ float dn=${oe.y[1].toFixed(3)}-at.y,run=abs(dx+.003*sin(dn*90.+my*6.)-.006*(my-.5)),wd=.0035+.10*dn; wp=max(wp,(1.-smoothstep(wd*.4,wd,run))*(1.-smoothstep(.010,.060+.02*my,dn))*.70); } }
    c=mix(c,c*vec3(.70,.56,.46)+vec3(.050,.016,.004),wp); }
  float day=(1.-uPierNone)*(1.-.75*uPierLow)*(1.-.75*smoothstep(.008,.034,px));
  float face=dot(normalize(n),normalize(vec3(.66,.60,.42)))+(round_?.16:.06)*(slow-.5)+.05*(rag-.5)+(round_?.22*(bnNoise(vec2(o.x*6.5+id*3.,s*5.))-.5)+.10*(bnNoise(vec2(o.x*19.+id,s*17.))-.5):0.),fw=max(.012,1.5*fwidth(face)),lit=smoothstep(.16-fw,.16+fw,face); if(round_) lit=.45*lit+.55*smoothstep(.52-fw,.52+fw,face);
  if(at.y<${(se.top+.012).toFixed(3)}&&at.y>${(se.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
  c*=mix(vec3(1.),mix(round_?vec3(.500,.470,.550):vec3(.455,.430,.560),vec3(1.17,1.11,.99),lit),day);

  float last=smoothstep(.19,.24,uPierHour)*(1.-smoothstep(.31,.38,uPierHour)); if(last>0.&&(kerb||round_)){ float west=dot(normalize(n),normalize(vec3(-.90,.12,-.42))),e_=round_?smoothstep(.70-fw,.70+fw,west+.22*(slow-.5)):smoothstep(.42-fw,.42+fw,west)*.75+step(.5,n.y)*(1.-smoothstep(.010+.012*slow-soft,.010+.012*slow+soft,arris));
    c=mix(c,c*vec3(2.60,1.50,1.05)+vec3(.120,.040,.016),.80*last*min(1.,e_)*(1.-.75*end)*smoothstep(.30,.38,bnNoise(vec2(o.x*2.3+id,3.)))); }
  if(plank) c*=1.-.55*step(.5,n.y)*(1.-smoothstep(.006-soft,.006+soft,${(oe.t-oe.w).toFixed(4)}-abs(q.y)+.006*(slow-.5)));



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
`;function $n(e,t){let o=e.onBeforeCompile;e.onBeforeCompile=i=>{o.call(e,i),Object.assign(i.uniforms,{uPierSea:t,uWoodTile:ze,uPierLow:At,uPierNone:Wt,uPierHour:vr}),i.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),i.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Nr+qr+jn+i.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-cut-planes"}var{sin:Ae,cos:ot,PI:Ne,min:dt,max:Xt,hypot:qa}=Math,vo=2*Ne,Ua=100,Va=200,Kn={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},U=Kn,xo={front:{planks:[.212,.222,.236,.216,.206],straps:[.268,1.622],ledge:.062,light:io.front,hand:[.962,.985],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:io.rear,hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},go=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function ja(e,t){let[o,i]=go(t),l=(M,x,d)=>[t.x[0]+M,t.y[0]+x,t.hinge[1]+t.side*d],s=[],f=e.count;e.shift=M=>{let x=l(...M);return s.push(x),x};function u(M,x){let d=e.index.length,w=l(...M);x();let a=0;for(let c=d;c<e.index.length;c+=3){let[P,k,v]=[0,1,2].map(p=>s[e.index[c+p]-f].map((h,r)=>h-w[r]));a+=P[0]*(k[1]*v[2]-k[2]*v[1])+P[1]*(k[2]*v[0]-k[0]*v[2])+P[2]*(k[0]*v[1]-k[1]*v[0])}if(a<0)for(let c=d;c<e.index.length;c+=3){let P=e.index[c+1];e.index[c+1]=e.index[c+2],e.index[c+2]=P}}function _(M,[x,d],w,a,{r:c=.005,id:P=1,kind:k=U.wood,edges:v=[k,k],rows:p=4,dip:h=0,ends:r=!0}={}){let n=(w[0]+w[1])/2,m=(w[1]-w[0])/2,y=(x+d)/2,g=(T,R)=>h&&R>n?h*Xt(0,1-((T-y)/(.4*(d-x)))**2)**2:0,b=(T,R,A)=>{let E=R-g(T,R);return M==="y"?[R,T,A]:[T,E,A]},S=c>0,z=S?[[[w[0]+c,a[1]],[w[1]-c,a[1]],k],[[w[1]-c,a[1]],[w[1],a[1]-c],U.arris],[[w[1],a[1]-c],[w[1],a[0]+c],v[1]],[[w[1],a[0]+c],[w[1]-c,a[0]],U.arris],[[w[1]-c,a[0]],[w[0]+c,a[0]],k],[[w[0]+c,a[0]],[w[0],a[0]+c],U.arris],[[w[0],a[0]+c],[w[0],a[1]-c],v[0]],[[w[0],a[1]-c],[w[0]+c,a[1]],U.arris]]:[[[w[0],a[1]],[w[1],a[1]],k],[[w[1],a[1]],[w[1],a[0]],v[1]],[[w[1],a[0]],[w[0],a[0]],k],[[w[0],a[0]],[w[0],a[1]],v[0]]],L=([T,R])=>[dt(w[1]-c,Xt(w[0]+c,T)),dt(a[1]-c,Xt(a[0]+c,R))],D=S?[[x,x+c,1,0],[x+c,d-c,p],[d-c,d,1,1]]:[[x,d,p]];e.id=P,u(b(y,n,(a[0]+a[1])/2),()=>{for(let[T,R,A]of z)for(let[E,N,O,C]of D)e.net(O,1,(H,q)=>{let B=[T[0]+(R[0]-T[0])*H,T[1]+(R[1]-T[1])*H],F=E+(N-E)*q;(C===0&&q===0||C===1&&q===1)&&(B=L(B)),e.put(b(F,...B),F-y,B[0]-n,C===void 0?A:U.arris)});if(r)for(let T of[x,d])e.net(1,1,(R,A)=>e.put(b(T,w[0]+c+R*2*(m-c),a[0]+c+A*(a[1]-a[0]-2*c)),R*2*m,A*(a[1]-a[0]),U.end));if(r){let T=e.index.length;for(let R=T-6;R<T;R+=3){let A=e.index[R+1];e.index[R+1]=e.index[R+2],e.index[R+2]=A}}})}return{W:o,H:i,at:l,solid:u,stock:_}}function Fa(e,t,o){let{a:i,y:l,w:s,tall:f}=e,u=s+o;if(!f)return Array.from({length:t+1},(x,d)=>[i+u*ot(d/t*vo),l+u*Ae(d/t*vo)]);let _=Array.from({length:t-5},(x,d)=>[i+u*ot(d/(t-6)*Ne),l+.04+u*Ae(d/(t-6)*Ne)]),M=l-f-o;return[..._,_.at(-1),[i-u,M],[i-u,M],[i+u,M],[i+u,M],_[0]]}function Xn(e,t,o){let i=xo[t.id],{W:l,H:s,solid:f,stock:u}=ja(e,t),_=-.045,M=o&&st.value,x=0;i.planks.forEach((p,h)=>{let r=h===i.planks.length-1,n=r?l:x+p,m=.0011*Ae(h*2.4+1);u("y",[.004,s],[x,n],[_-m,m],{r:o?.0058:0,id:h+1,edges:[h?U.dark:U.wood,r?U.wood:U.dark],rows:4}),x=n});for(let[p,h]of i.straps.entries()){let r=(i.ledges||i.straps)[p];u("a",[.046,l-.046],[r-i.ledge,r+i.ledge],[_-.03,_+.001],{r:o?.009:0,id:8+p,rows:4});let n=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],m=o?n:n.filter((y,g)=>[0,1,4,6,9,11,13].includes(g));if(e.id=20+p,f([.11,h,-.002],()=>{for(let y=0;y<(o?4:1);y++)e.net(m.length-1,1,(g,b,S,z)=>{let[L,D]=m[z],T=dt(.0042,D*.45),R=.0062-.0016*L/.23,A=o?[[-D,-.002],[-D+T,R],[0,R+(L>.176?.0036:.0012)],[D-T,R],[D,-.002]][y+S]:[S?D:-D,.005];e.put([L,h+A[0],A[1]],L,A[0],U.iron)})}),M?f([0,h,0],()=>lt(M.knuckle,([y,g,b])=>[y,h+g,b],e.put,e.index)):f([0,h,0],()=>e.turned([0,h,0],[0,1,0],o?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],U.iron,o?8:5)),o)for(let y of[.046,.118])f([y,h,.004],()=>e.turned([y,h,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],U.iron,7));if(o)for(let y=0;y<5;y++){let g=.105+y*(l-.21)/4;f([g,r,_-.029],()=>e.turned([g,r,_-.029],[0,0,-1],[[0,.008],[.0046,0]],U.iron,6))}}if(M){e.id=10;let p=M["brace_"+t.id];f([l/2,s/2,_-.011],()=>lt(p,([h,r,n])=>[h,r,_-n],e.put,e.index))}e.id=9,M?f([l/2,.03,.015],()=>{let{pos:p,index:h}=M.weather,r=[];for(let n=0;n<p.length;n+=3){let m=p[n]<0?.035+p[n]+.1:l-.01+p[n]-.1;r.push(e.put([m,p[n+1],p[n+2]],m-l/2,p[n+1],U.wood))}for(let n of h)e.index.push(r[n])}):u("a",[.035,l-.01],[.006,o?.056:.05],[0,.028],{r:o?.004:0,id:9,rows:o?3:1,ends:o});let{light:d}=i,w=o?d.tall?30:28:14;for(let[p,h]of[[.001,1],[_-.001,-1]]){e.id=30+h;let r=o?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],n=0,m=r.map(([S])=>Fa(d,w,S));f([d.a,d.y,p],()=>e.net(r.length-1,m[0].length-1,(S,z,L,D)=>{L||(n=D?n+qa(r[D][0]-r[D-1][0],r[D][1]-r[D-1][1]):0),e.put([...m[D][L],p+h*r[D][1]],S*(d.tall?1.05:.75),n,U.turned)}));let y=Fa(d,w,.001),g=p+h*.003;f([d.a,d.y,p-h*.02],()=>{let S=e.put([d.a,d.y,g],0,0,U.pane),z=y.map(([L,D])=>e.put([L,D,g],L-d.a,D-d.y,U.pane));for(let L=1;L<z.length;L++)e.index.push(S,z[L-1],z[L])});let b=(S,z,L)=>u(S,z,[L-.0055,L+.0055],h>0?[g-.002,g+.0105]:[g-.0105,g+.002],{r:o?.003:0,id:40,kind:U.turned,rows:1,ends:!1});d.tall?(b("y",[d.y-d.tall,d.y+.04+d.w],d.a),b("a",[d.a-d.w,d.a+d.w],d.y+.012)):(b("y",[d.y-d.w,d.y+d.w],d.a),b("a",[d.a-d.w,d.a+d.w],d.y))}let[a,c]=i.hand,P=o&&st.value;for(let[p,h]of[[.001,1],[_-.001,-1]]){e.id=50;let r=(m,y)=>f(y,()=>lt(P[m],([g,b,S])=>[a+g,c+b,p+h*S],e.put,e.index)),n=(m,y)=>1+(y<.45?(i.ring?.115:.05)*ot((i.ring?4:6)*m):0);if(P?r(i.ring?"rose4":"rose6",[a,c,p+h*.004]):f([a,c,p],()=>e.turned([a,c,p],[0,0,h],o?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],U.iron,o?20:8,n)),o){let m=c-.118;f([a,m,p],()=>e.turned([a,m,p],[0,0,h],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],U.iron,18,y=>1/qa(ot(y)/.62,Ae(y)/1.25)*1)),f([a,m,p],()=>e.turned([a,m+.006,p+h*.0046],[0,0,h],[[0,.0058],[2e-4,0]],U.dark,10)),f([a,m,p],()=>e.net(1,1,(y,g)=>e.put([a+(y-.5)*(.004+.004*(1-g)),m-.013+g*.018,p+h*.0048],0,0,U.dark)))}if(e.id=50+Ua,P)r("boss",[a,c,p+h*.033]),i.ring?r("ring",[a,c-.04,p+h*.028]):r("lever",[a-.07,c,p+h*.04]);else if(f([a,c,p+h*.019],()=>e.turned([a,c,p+h*.019],[0,0,h],o?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],U.iron,o?12:6)),i.ring){let y=o?20:10,g=Array.from({length:y+1},(b,S)=>{let z=S/y*vo+Ne/2;return[a+.046*ot(z),c-.046+.006+.046*Ae(z),p+h*(.03-.012*(1-Ae(z)))]});f([a,c-.046,p+h*.03],()=>e.cord(g,b=>.0056+.0026*Ae(Ne*b)**4,U.iron,o?6:4,null,[0,0,1]))}else{let m=o?15:6,y=Array.from({length:m+1},(g,b)=>{let S=b/m,z=Xt(0,S-.8)/.2;return[a-.15*dt(S/.8,1)-.013*Ae(z*Ne*.9),c+.01*Ae(S*Ne)-.005*S-.016*(1-ot(z*Ne*.9)),p+h*(.034+.01*Ae(dt(1,S*2.2)*Ne/2))]});f([a-.07,c,p+h*.04],()=>e.cord(y,g=>g<.001||g>.999?4e-4:.0118-.0052*g+.0022*Ae(Ne*dt(1,g/.8))**2,U.iron,o?8:5,g=>1+.16*ot(2*g),[0,0,1]))}}let k=_-.003,v=c+.064;if(u("a",[l-.315,l-(st.value?.049:.031)],[v-.0085,v+.0085],[k-.0085,k],{r:o?.0022:0,id:60+Va,kind:U.iron,rows:2}),e.id=61,o){f([l-.315,v,_],()=>e.turned([l-.305,v,_],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],U.iron,12));let p=l-.165;f([p,v+.012,_-.008],()=>e.cord([[p,v-.024,_+.002],[p,v-.024,_-.012],[p,v-.016,_-.0185],[p,v+.032,_-.0185],[p,v+.04,_-.012],[p,v+.04,_+.002]],.0048,U.iron,6,null,[1,0,0]))}}function Yn(e,t,o){let i=xo[t.id],{W:l,solid:s,stock:f}=ja(e,t),u=-.045,_=i.hand[1]+.064;f("a",[-.055,l+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:o?.008:.004,id:70,kind:U.sill,rows:o?16:6,dip:o?.0085:.006});let M=o&&st.value;if(M){e.id=71;for(let d of i.straps)s([-.02,d-.04,0],()=>lt(M.pintle,([w,a,c])=>[w,d+a,c],e.put,e.index));s([l-.038,_,u-.015],()=>lt(M.keep,([d,w,a])=>[l-.018+d,_+w,u-a],e.put,e.index))}else o&&(e.id=71,f("y",[_-.038,_+.034],[l-.0275,l-.024],[u-.036,u-.004],{r:.001,id:71,kind:U.iron,rows:1}),f("y",[_-.02,_-.009],[l-.04,l-.026],[u-.03,u-.003],{r:.002,id:71,kind:U.iron,rows:1}),s([l-.038,_,u-.016],()=>e.cord([[l-.036,_-.014,u-.016],[l-.043,_-.008,u-.016],[l-.046,_+.006,u-.016]],d=>.0045-.0015*d,U.iron,5,null,[0,0,1])));{let[,d]=go(t),w=u-.001,a=(c,P,k,v)=>{let p=[[c,k],[P,k],[P,v],[c,v]].map(([h,r])=>e.put([h,r,w],0,0,U.dark));e.index.push(p[0],p[1],p[2],p[0],p[2],p[3],p[0],p[2],p[1],p[0],p[3],p[2])};e.id=72,a(l-.012,l+.06,0,d+.06),a(-.06,.012,0,d+.06),a(-.06,l+.06,d-.012,d+.06)}let x=ao[t.id];e.shift=d=>d,Lr(e,x,t.side,o)}function $a(e,t,o){let i=Bt();t(i,e,!0);let l=i.index.length;t(i,e,!1);let s=i.geometry(),f=s.index.array,u=new pe(f.slice(0,l),1),_=new pe(f.slice(l),1);return s.setIndex(u),s.computeBoundingBox(),s.computeBoundingSphere(),{geometry:s,lod:{near:u,far:null,on:"near",fine:[{error:o,index:_}]}}}var Qn=e=>$a(e,Xn,.006),Zn=e=>$a(e,Yn,.006),Jn=`
uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorLight; uniform vec4 uDoorHand; uniform vec2 uDoorStraps, uDoorLedges; uniform vec4 uDoorCuts; uniform vec3 uDoorPale, uDoorDeep, uDoorMoves, uDoorLamp; uniform float uDoorStop; uniform sampler2D uWindowSky; uniform mat4 uDoorHome; varying vec3 vDoorWorld;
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
  return day*mix(.62,1.,shade);
}
${Dr}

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

`;function Ga(e,t,o,i,l=null,s={}){let f=xo[e.id],[u,_]=go(e),M=ao[e.id],x=(P,k,v,p)=>({value:new He(P,k,v,p)}),d=new Ve({name:o?"door "+e.id+" still":e.paint}),w={uDoorAt:x(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new ke(u,_)},uDoorLight:x(f.light.a,f.light.y,f.light.w,f.light.tall),uDoorHand:x(...f.hand,f.ring?1:0,f.ledge),uDoorStop:{value:st.value?.stop?.0362:0},uDoorStraps:{value:new ke(...f.straps)},uDoorLedges:{value:new ke(...f.ledges||f.straps)},uDoorCuts:{value:new He(...f.planks.slice(0,4).map((P,k)=>f.planks.slice(0,k+1).reduce((v,p)=>v+p,0)))},uDoorPale:{value:new Y(...f.pale)},uDoorDeep:{value:new Y(...f.deep)},uDoorLamp:{value:new Y(M.x,M.y,M.z)},uDoorMoves:i,uLanternOn:ct,uDoorHome:{value:new ue},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...s};d.onBeforeCompile=P=>{l&&(l.updateWorldMatrix(!0,!1),w.uDoorHome.value.copy(l.matrixWorld).invert()),Object.assign(P.uniforms,w,{uWoodTile:ze}),P.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+P.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${Ua}.?0.:own<${Va}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),P.fragmentShader=ft+je+Wr+Jn+P.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},d.customProgramCacheKey=()=>"the doors",t(d);let a=d.onBeforeCompile,c=d.customProgramCacheKey.bind(d);return d.onBeforeCompile=(P,k)=>{a(P,k),P.fragmentShader=P.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},d.customProgramCacheKey=()=>c()+"-doors",Ct(d,.744,"(1.-smoothstep(.45,.95,uDoorMoves.x))*smoothstep(-.030,-.012,vDoorP.z)","(uDoorHome*vec4(vDoorWorld,1.))"),d}function ei(e,t,o,i,l){let s={value:new Y},f=Qn(t),u=Zn(t);e.geometry.dispose(),e.geometry=f.geometry,e.material=Ga(t,o,!1,s,i,l);let _=new xe(u.geometry,Ga(t,o,!0,s,i,l));_.name="IQ_door_"+t.id;for(let[M,x]of[[e,f.lod],[_,u.lod]])Object.assign(M.userData,{lod:x,houseWarp:!0,keepPainted:!0,basic:M.material,doorMoves:s.value,doorHardware:M!==e}),M.receiveShadow=!0;return e.userData.beside=_,i.add(_),[e,_]}var ti=e=>e!==0&&(e&1)===0,Ka=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,Xa=(e,t,o)=>(e===4||e===6)&&t.length===(e-2)*3&&o.startsWith(t.join()+",");function Ya(e,t,o,i,l,s){if(e.getY(t+o-1)===e.getY(t)&&e.getX(t+o-1)===e.getX(t))return 0;let f=i+Math.min(e.getY(t),e.getY(t+1))*s.y-l;if(!(f>.05&&f<.8))return 0;for(let u=t;u<t+2;u++)e.setY(u,e.getY(u)-(f+.02)/s.y);return f}function Qa(e,t,o,i,l){let s=1/0,f=-1/0;for(let _=t;_<t+o;_++){let M=e.getY(_);M<s&&(s=M),M>f&&(f=M)}let u=i+s*l;return u>.03&&u<1&&(f-s)*l>.02?u+.02:0}function Za(e,t,o,i,l){if(!(i>.05&&i<1))return 0;let s=1/0,f=-1/0;for(let u=t;u<t+o;u++){let _=e.getY(u);_<s&&(s=_),_>f&&(f=_)}if(i+s*l>.06||(f-s)*l<.02)return 0;for(let u=t;u<t+o;u++)e.setY(u,e.getY(u)+i/l);return i}function Ja(e,t,o){let i=l=>Math.max(-32767,Math.min(32767,Math.round(l)));for(let l=0;l<t.length;l++){let s=3*(t[l]+o[l]-2),f=s+3,u=s-6,_=s-3,M=0,x=0;for(let w=0;w<3;w++){let a=e[s+w]+e[f+w]-e[u+w]-e[_+w],c=e[f+w]-e[s+w];M+=a*a/4,x+=c*c}let d=Math.min(.8,.9*Math.sqrt(x)/Math.max(1,Math.sqrt(M)));for(let w=0;w<3;w++){let a=(e[s+w]+e[f+w])/2,c=a+d*(a-(e[u+w]+e[_+w])/2),P=.03*(e[f+w]-e[s+w]);e[s+w]=i(c-P),e[f+w]=i(c+P)}}}var oi=.27,ri=.23,_o=.22;function en(e,t,o,i){let l=0,s=[0,0,0,0];for(let f=o;f<i;){if(!ti(t[f*4+3])){f++;continue}let u=f*3;f+=8;let _=0,M=0,x=!1,d=0,w=0,a=0,c=0,P=0,k=0;for(let n=0;n<4;n++){let m=u+n*6,y=e[m+3]-e[m],g=e[m+4]-e[m+1],b=e[m+5]-e[m+2],S=(e[m]+e[m+3])/2,z=(e[m+1]+e[m+4])/2,L=(e[m+2]+e[m+5])/2;s[n]=Math.sqrt(y*y+g*g+b*b),s[n]>M&&(M=s[n]),n&&(_+=Math.sqrt((S-c)**2+(z-P)**2+(L-k)**2),y*d+g*w+b*a<0&&(x=!0)),d=y,w=g,a=b,c=S,P=z,k=L}if(!_||!x&&M<=oi*_&&s[3]<=_o*1.6*M)continue;l++;let v=Math.min(1,ri*_/M),p=0,h=0,r=0;for(let n=0;n<4;n++){let m=u+n*6,y=(e[m+3]-e[m])*p+(e[m+4]-e[m+1])*h+(e[m+5]-e[m+2])*r<0?-1:1,g=y*.5*v*(n===3&&s[3]>_o*M?_o*M/s[3]:1);for(let b=0;b<3;b++){let S=(e[m+b]+e[m+b+3])/2,z=g*(e[m+b+3]-e[m+b]);e[m+b]=Math.round(S-z),e[m+b+3]=Math.round(S+z)}p=e[m+3]-e[m],h=e[m+4]-e[m+1],r=e[m+5]-e[m+2]}}return l}async function tn(e,t,o,i){let l=new Uint32Array(e.count+1),s=new Uint16Array(e.count),f=0;for(let u=0;u<e.count;u++){u&&!(u&16383)&&await i();let _=e.getX(u);l[u+1]=l[u]+_,s[u]=Math.round(t.getX(u)*65535),(!o||s[u]<32768||s[u]===65535)&&(f+=_)}return{fileStart:l,bph:s,capacity:f}}async function on(e,t,o,i,l=!1){let s=e.position,f=e.color,u=e._height4;if(Object.keys(e).length!==3||!s?.normalized||!f?.normalized||!u?.normalized||s.itemSize!==3||f.itemSize!==3||u.itemSize!==4||s.data?.stride!==4||f.data?.stride!==4||s.offset||f.offset||u.isInterleavedBufferAttribute||s.count!==f.count||s.count!==u.count||!(s.array instanceof Int16Array&&f.array instanceof Uint8Array&&u.array instanceof Uint8Array))return null;let _=s.array,M=f.array,x=u.array,d=t.length-1,w=t[d],a=l||w===s.count,c=a?_:new Int16Array(3*w),P=a?M:new Uint8Array(4*w);function k(v,p){let h=3*t[v],r=4*t[v];for(let n=v;n<p;n++){let m=4*t[n+1];for(let y=4*o[n];r<m;y+=4)c[h++]=_[y],c[h++]=_[y+1],c[h++]=_[y+2],P[r++]=M[y],P[r++]=M[y+1],P[r++]=M[y+2],P[r++]=x[y]}}for(let v=0;v<d;v+=8192)v&&await i(),k(v,Math.min(v+8192,d));return{position:new pe(c.subarray(0,3*w),3,!0),paint(v,p,h){let r=new rr(P.subarray(4*p,4*h),4);v.setAttribute("color",new vt(r,3,0,!0)),v.setAttribute("_height4",new vt(r,1,3,!0))}}}async function ai({o:e,mat:t,name:o,table:i,meshes:l,homeInverse:s,groundY:f,ground:u,footprint:_,half:M,maxWidth:x,knobs:d,rootQuant:w,windify:a,breathe:c,expanded:P}){let k=e.geometry,v=i.geometry||i.children[0]?.geometry,p=k.userData||{};sa({type:"stage",stage:"expanding"});let h=p.patterns||[],r={root:v.attributes.position,col:v.attributes.color||null,ph:v.attributes._phase,cnt:v.attributes._count,pat:v.attributes._pattern},n=!!k.attributes.color,m=r.root.count,y=k.attributes.position.count,g=performance.now();i.updateWorldMatrix(!0,!1);let b=(i.geometry?i:i.children[0]).matrixWorld,S=new Y,z=Uint16Array.from({length:m},(W,I)=>r.pat.getX(I)),L=h.map(W=>W.join()===Ft),D=h.map(W=>W.length/3),T=h.map(W=>W.join()===Ft?M?da:ma:W),R=ca(k,e.scale,s,u,_),A=M,{fileStart:E,bph:N,capacity:O}=await tn(r.cnt,r.ph,A,c),C=new Int16Array(O*4),H=n?null:new Uint8Array(O*3),q=new Uint16Array(O),B=0,F=h.map(W=>Xa(Math.max(...W)+1,W,Ft)),G=[],Z=[],V=new Uint32Array(m+1),J=new Float32Array(m*3);for(let W=0;W<m;W++){(W&16383)===0&&W&&await c({type:"stage",stage:"expanding",frac:.6*W/m});let I=Math.round(r.root.getX(W)*32767),j=Math.round(r.root.getY(W)*32767),de=Math.round(r.root.getZ(W)*32767);S.set(I,j,de).divideScalar(32767).applyMatrix4(b),J[W*3]=S.x,J[W*3+1]=S.y,J[W*3+2]=S.z;let K=E[W+1]-E[W],he=N[W];if(V[W]=B,N[W]=he===65535?0:he,A&&N[W]>=ha)continue;let ie=R(S.x,S.y,S.z,E[W],K,N[W]/65535),le=ie?K:A?0:K&1;if(!le)continue;let $=ie?la(S.x,S.y,S.z,s,f,k.attributes.position,E[W],e.scale):0;ie&&!F[z[W]]&&($-=Qa(k.attributes.position,E[W],K,S.y+$-f(S.x,S.z),e.scale.y)),ie&&F[z[W]]&&(G.push(B),Z.push(K),Ya(k.attributes.position,E[W],K,S.y,f(S.x,S.z),e.scale)),ie&&($-=Za(k.attributes.position,E[W],K,S.y+$-f(S.x,S.z),e.scale.y));let ee=j+Math.round($*(32767/b.elements[5])),Te=Ka(ie,K===8&&L[z[W]]);for(let ve=0;ve<le;ve++){let we=(B+ve)*4;C[we]=I,C[we+1]=ee,C[we+2]=de,C[we+3]=Te,q[B+ve]=he}if(H){let ve=Math.round(r.col.getX(W)*255),we=Math.round(r.col.getY(W)*255),Pt=Math.round(r.col.getZ(W)*255);for(let Be=0;Be<le;Be++)H[(B+Be)*3]=ve,H[(B+Be)*3+1]=we,H[(B+Be)*3+2]=Pt}B+=le}V[m]=B,E[m]!==y&&console.warn("meadow repack: vertex count mismatch",E[m],y);let re=W=>V[W+1]>V[W]&&C[V[W]*4+3]!==0;{let W=new Y,I=new oo,j=new Y;b.decompose(W,I,j),Math.abs(I.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),w.c.value.copy(W),w.h.value.copy(j)}k.attributes._height&&!k.attributes._height4&&(k.setAttribute("_height4",k.attributes._height),k.deleteAttribute("_height"));let X={},We=W=>{let I=W.isInterleavedBufferAttribute?W.data.array:W.array,j=W.itemSize,de=W.isInterleavedBufferAttribute?W.data.stride:j,K=W.isInterleavedBufferAttribute?W.offset:0,he=new I.constructor(B*j);for(let ie=0;ie<m;ie++){let le=V[ie+1]-V[ie];if(!le)continue;let $=V[ie]*j,ee=E[ie]*de+K;for(let Te=0;Te<le;Te++,$+=j,ee+=de)for(let ve=0;ve<j;ve++)he[$+ve]=I[ee+ve]}return new pe(he,j,W.normalized)},me=await on(k.attributes,V,E,c,!A);if(me){X.position=me.position,Ja(me.position.array,G,Z);for(let W=0;W<m;W+=32768)en(me.position.array,C,V[W],V[Math.min(m,W+32768)]),await c()}else for(let[W,I]of Object.entries(k.attributes))X[W]=B<y?We(I):I;A&&await c(),X._root3q=new pe(C.subarray(0,B*4),4,!0),X._phase=new pe(q.subarray(0,B),1,!0),H&&(X.color=new pe(H.subarray(0,B*3),3,!0));let ne=(W,I,j)=>W.isInterleavedBufferAttribute?new vt(W.data,W.itemSize,W.offset+I*W.data.stride,W.normalized):new pe(W.array.subarray(I*W.itemSize,j*W.itemSize),W.itemSize,W.normalized),Le=v.userData||{},zt=ua(X,V,e.scale,b,x,d),rt=Le.bladeChunks&&Le.bladeChunks.length?Le.bladeChunks:[{bladeStart:0,bladeCount:m}],Re=(W,I)=>S.set(W[I],W[I+1],W[I+2]).divideScalar(32767).applyMatrix4(b).toArray().map(Math.fround),Ce=(W,I,j)=>{if(!W.runs)return ae(I,j);let de=Math.ceil(W.bladeCount/4),K=W.runs.slice(Math.floor((I-W.bladeStart)/de),Math.ceil((j-W.bladeStart)/de)),he=K.map(le=>Re(le,0)),ie=K.map(le=>Re(le,3));return{min:[0,1,2].map(le=>Math.min(...he.map($=>$[le]))),max:[0,1,2].map(le=>Math.max(...ie.map($=>$[le])))}};function ae(W,I){let j=1/0,de=1/0,K=1/0,he=-1/0,ie=-1/0,le=-1/0;for(let $=W*3;$<I*3;$+=3){let ee=J[$],Te=J[$+1],ve=J[$+2];j=Math.min(j,ee),de=Math.min(de,Te),K=Math.min(K,ve),he=Math.max(he,ee),ie=Math.max(ie,Te),le=Math.max(le,ve)}return{min:[j,de,K],max:[he,ie,le]}}let Ye=[];for(let W=0;W<rt.length;W++){let I=rt[W],j=I.bladeStart+I.bladeCount,{min:de,max:K}=Ce(I,I.bladeStart,j),he=I.max?[0,1,2].map(ee=>Math.max(I.max[ee]-K[ee],de[ee]-I.min[ee],0)):[1,1,1],ie=Math.ceil(I.bladeCount/4),le=A?V:E,$=I.bladeStart;for(;$<j;){let ee=$,Te=0;for(;ee<j&&ee-$<ie;){let te=le[ee+1]-le[ee];if(Te+te>65535)break;Te+=te,ee++}ee===$&&(ee=$+1);let ve=1048576,we=zt($,ee),{tileOf:Pt}=we,Be=new Float64Array(ee-$),Qe=0,eo=0,ko=0;for(let te=$;te<ee;te++)re(te)&&(Be[Qe++]=(Pt[te-$]*65536+N[te])*ve+(te-$),eo+=D[z[te]]||0,ko+=T[z[te]]?.length||0);Be.subarray(0,Qe).sort();let to=new Uint16Array(eo*3+ko),zo=new Float32Array(Qe),Po=new Uint32Array(Qe),Lo=new Uint32Array(Qe),Do=eo*3,Eo=V[$],pn=V[ee],Ao=0,Wo=0,To=Do;we.first=new Uint32Array(we.groups[0].length+1).fill(Qe),delete we.tileOf;for(let te=0;te<Qe;te++){let pt=$+Be[te]%ve,hn=N[pt];for(;Wo<=Pt[pt-$];)we.first[Wo++]=te;let Co=h[z[pt]],Bo=V[pt]-Eo;for(let Ze=0;Ze<Co.length;Ze++)to[Ao++]=Bo+Co[Ze];zo[te]=Math.fround(hn/65535),Po[te]=Ao;let Ho=T[z[pt]];for(let Ze=0;Ze<Ho.length;Ze++)to[To++]=Bo+Ho[Ze];Lo[te]=To}let{min:No,max:Ro}=Ce(I,$,ee);for(let te=0;te<3;te++)No[te]-=he[te],Ro[te]+=he[te];Ye.push({vA:Eo,vB:pn,index:to,min:No,max:Ro,lodR1:zo,lodEnd:Po,slimEnd:Lo,whole:Do,cells:we}),$=ee}await c({type:"stage",stage:"expanding",frac:.6+.4*(W+1)/rt.length})}i.removeFromParent(),v.dispose(),P(),console.info(`meadow repack: ${m} blades, ${B+" of "+y+(A?" verts (phone: half the blades)":" verts")}, ${h.length} patterns, ${Ye.length} sub-chunks (uint16) expanded in ${(performance.now()-g).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let at=new Y;e.matrixWorld.decompose(new Y,new oo,at),t.vertexColors=!0,t.needsUpdate=!0,a(t,"blade",!0,at.toArray(),!0,!0,!0);let ut=[];Ye.forEach((W,I)=>{let j=new Oe;for(let[he,ie]of Object.entries(X))j.setAttribute(he,ne(ie,W.vA,W.vB));me&&me.paint(j,W.vA,W.vB),j.setIndex(new pe(W.index,1)),W.index=null;let de=new nt;de.min.set(...W.min).divide(e.scale),de.max.set(...W.max).divide(e.scale),j.boundingBox=de,j.boundingSphere=de.getBoundingSphere(new Yo),j.userData=k.userData;let K;I===0?(K=e,e.geometry=j):(K=new xe(j,e.material),K.name=e.name+"_c"+I,K.userData=e.userData,K.castShadow=e.castShadow,K.receiveShadow=e.receiveShadow,e.parent.add(K),K.position.copy(e.position),K.quaternion.copy(e.quaternion),K.scale.copy(e.scale),l.push(K)),ut.push(K),fa.push({mesh:K,c:W})}),k.dispose(),console.info(`blades: ${ut.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:o,cast:!1,receive:!0,response:"meadow"}}var ni=`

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
}`,ii=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function si(e,t,o,i,l,s=null,f=!1){e.onBeforeCompile=u=>{Object.assign(u.uniforms,{uGardenSun:t,uGardenLive:l,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),f&&(u.uniforms.uTimber=Br(),u.uniforms.uWoodTile=ze,u.uniforms.uLanternOn=ct,u.vertexShader=`varying vec3 vPlank;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),u.fragmentShader=`uniform mat4 modelMatrix;
`+ft+Hr+ii+ni+je+na+fr+`varying vec3 vPlank;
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
        }`)),f&&(u.uniforms.uGardenBrush=Nt()),s&&(u.uniforms.uSillFlowerDetail={value:s},u.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),u.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+u.fragmentShader),u.vertexShader=u.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),u.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+u.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),u.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+i+u.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uGardenSun,uGardenLive));
      float facing=sceneFacing(vGardenNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uGardenLive);
      outgoingLight=diffuseColor.rgb*(.72+.60*facing*visibility)*sceneShadowContrast(facing*visibility);
      ${f?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${s?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v924-"+!!s+"-"+f}function li(e,t,o,i=[],l=!1,s=!0){let f=(g,b,S)=>new e.Vector3(g,b,S),u=[],_=[],M=[],x=null;function d(g,b,S,z){let L=new e.Color(z);for(let D of[g,b,S])u.push(D.x,D.y,D.z),_.push(L.r,L.g,L.b),x?M.push(...x(D)):M.push(0,0,0)}function w(g,b,S,z){let L=b.clone().sub(g).normalize(),D=L.clone().cross(Math.abs(L.z)<.9?f(0,0,1):f(0,1,0)).normalize(),T=L.clone().cross(D),R=A=>D.clone().multiplyScalar(S*Math.cos(A*Math.PI/3)).addScaledVector(T,S*Math.sin(A*Math.PI/3));for(let A=0;A<6;A++){let E=R(A),N=R(A+1),O=g.clone().add(E),C=b.clone().add(E),H=g.clone().add(N),q=b.clone().add(N);d(O,H,C,z),d(H,q,C,z),d(b,C,q,z)}}function a(g){let b=new e.BufferGeometry;b.setAttribute("position",new e.Float32BufferAttribute(u,3)),b.setAttribute("color",new e.Float32BufferAttribute(_,3)),b.computeVertexNormals(),b.computeBoundingBox(),b.computeBoundingSphere();let S=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});b.setAttribute("mill",new e.Float32BufferAttribute(M,3)),S.customProgramCacheKey=()=>"painted-sills",S.onBeforeCompile=L=>{L.uniforms.uWoodTile=ze,L.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),L.fragmentShader=je+`varying vec3 vMill;
`+L.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(S),Ct(S);let z=new e.Mesh(b,S);return z.name=g,z.userData.doorHardware=!1,z.userData.houseWarp=!0,z.userData.keepPainted=!0,z.receiveShadow=!0,o.add(z),z}let c=g=>{let b=g.geometry.boundingBox;return b.max.x-b.min.x<b.max.z-b.min.z?"gable":b.min.z>-3.52?"front":"rear"},P=0;function k(g,b,S,{door:z,pair:L,wall:D,underEave:T,sunk:R=0}){let A=b/2,E=S/2,N=z?.092:.066,O=[4601385,11045210,7760717,11835493,5589042];function C(F,G,Z,V,J,re,X,We=O){let me=J/2,ne=Math.min(.011,me*.42),Le=[[-me,re],[-me,X-ne],[-me+ne,X],[me-ne,X],[me,X-ne],[me,re]],zt=++P*.381;function rt(ae){return Le.map(([Ye,at])=>{let ut=F?g(G+Ye,Z+ae,at):g(G+ae,Z+Ye,at);return ut.boardUV=[ae+zt,Ye+at*.46+zt*.37,1],ut})}let Re=rt((F?-1:1)*V/2),Ce=rt((F?1:-1)*V/2);x=ae=>ae.boardUV;for(let ae=0;ae<5;ae++)d(Re[ae],Re[ae+1],Ce[ae],We[ae]),d(Ce[ae],Re[ae+1],Ce[ae+1],We[ae]),ae>0&&ae<5&&(d(Re[0],Re[ae],Re[ae+1],6047541),d(Ce[0],Ce[ae],Ce[ae+1],7559744));x=null}let H=[3615524,7821113,5325358,8874305,4272676],q=A+(z?.006:-.025),B=2*(q+N);for(let F of[-1,1]){let G=F*(q+N/2);C(!0,G,0,S,N,-.028,.053-R),C(!0,F*(q+.008),0,S,.016,.049,.067,H);for(let Z of[E-.072,.082-E])w(g(G,Z,.05),g(G,Z,.058),.007,5193004)}if(T)D==="front"?(C(!1,0,E+.028,B,.056,-.026,.065),P+=2,C(!1,0,E+.064,B+.056,.022,.008,.094,H)):(P+=3,C(!1,0,E+.069,B+.104,.022,.008,.118,H));else{if(C(!1,0,E+.031,B,.062,-.026,.064),C(!1,0,E+.069,B+.044,.018,-.019,.077,H),C(!1,0,E+.095,B+.106,.034,-.025,z?.16:.108),L&&C(!0,0,0,S,.082,-.012,.063),z||L)return;C(!1,0,E+.117,B+.119,.013,.008,.116,H)}for(let F of[-E*.685,E*.67]){let G=q-.011;w(g(G,F-.042,.071),g(G,F+.042,.071),.012,5784622),w(g(G,F+.028,.071),g(G,F+.043,.071),.013,12095838)}if(D==="front"){C(!1,0,-E-.026,B,.055,-.026,.053);return}C(!1,0,-E-.063,B-.071,.072,-.032,.054,H),C(!1,0,-E-.015,B+.102,.049,-.036,.157),C(!1,0,-E-.047,B+.067,.017,.021,.135,H);for(let F of[-1,1]){let G=F*(A-.053),Z=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],V=X=>Z.map(([We,me])=>g(G+X*.025,We-E,me)),J=V(-1),re=V(1);for(let X=1;X<J.length;X++)d(J[X-1],re[X-1],J[X],5323305),d(re[X],re[X-1],J[X],6769974),X>1&&(d(J[0],J[X-1],J[X],5654063),d(re[0],re[X-1],re[X],8480330))}}let v={front:"front",rear:"back"};function p(g,b){let S=Et.findIndex(([z,L,D,T,R])=>{let A=g==="gable"?b.z:b.x;return(g==="gable"?(z==="east"||z==="west")&&z==="east"==b.x>1.47:z===v[g])&&A>L-.01&&A<D+.01&&b.y>T&&b.y<R});return S<0?null:gt.value?.[ur(S)+(s?"":"_far")]??null}let h={11:[4601385,9072976,11835493],12:[6642800,9076104,10916995],13:[4864555,9072976,10783328],14:[4075558,9072976,11046498],15:[4601385,9072976,11835493],16:[4864555,8021064,11046498]};function r({pos:g,made:b,index:S}){let z=T=>{let R=f(g[T*3],g[T*3+1],g[T*3+2]);return R.boardUV=[b[T*3],b[T*3+1]*2.2,1],R},L=f(),D=f();x=T=>T.boardUV;for(let T=0;T<S.length;T+=3){let R=z(S[T]),A=z(S[T+1]),E=z(S[T+2]),N=L.subVectors(A,R).cross(D.subVectors(E,R)).normalize(),O=Math.round(b[S[T]*3+2]),[C,H,q]=h[O]??h[11],B=new e.Color(N.y<-.55?C:N.y>.55?q:H);N.y>-.55&&N.y<.55&&B.lerp(new e.Color(C),.35*Math.max(0,-N.y)/.55).lerp(new e.Color(q),.25*Math.max(0,N.y)/.55);let F=x;O===12&&(x=null),d(R,A,E,B.getHex()),x=F}x=null}function n(g,b,S){let z=b/2,L=S/2,D=z-.025-.011;for(let T of[-L*.685,L*.67])w(g(D,T-.042,.03),g(D,T+.042,.03),.012,5784622),w(g(D,T+.028,.03),g(D,T+.043,.03),.013,12095838)}let m=ia({v:f,tri:d,grain:g=>{x=g}}),y={};for(let g of[...i].sort((b,S)=>c(b).localeCompare(c(S)))){let O=function(B,F,G,Z,V){let J=G*.5,re=[[-Z,-.003],[-Z,V-.005],[-Z*.65,V],[Z*.65,V],[Z,V-.005],[Z,-.003]],X=re.map(([ne,Le])=>B?N(F+ne,-J,Le):N(-J,F+ne,Le)),We=re.map(([ne,Le])=>B?N(F+ne,J,Le):N(J,F+ne,Le)),me=B?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let ne=0;ne<5;ne++)d(X[ne],X[ne+1],We[ne],me[ne]),d(We[ne],X[ne+1],We[ne+1],me[ne])},b=c(g),S=y[b]??={start:u.length/3,count:0};if(!S.count&&l&&b!=="gable"){b==="front"?m.porch():m.rear();let B=Sr[b==="front"?0:1];k((F,G,Z)=>f((B.x[0]+B.x[1])/2+B.side*F,(B.y[0]+B.y[1])/2+G,B.hinge[1]+B.side*Z),B.x[1]-B.x[0],B.y[1]-B.y[0],{door:!0,sunk:b==="rear"?.035:0})}let z=g.geometry.boundingBox,L=z.getCenter(f()),D=z.getSize(f()),T=D.z>D.x,R=T?f(Math.sign(L.x-1.47),0,0):f(0,0,Math.sign(L.z+3.52)),A=f(0,1,0).cross(R),E=Math.max(D.x,D.z),N=(B,F,G)=>L.clone().addScaledVector(A,B).addScaledVector(R,G).setY(L.y+F),C=dr(L,D);w(N(-.038,C.at+.005,.036),N(.022,C.at+.005,.036),.009,6705206),w(N(.018,C.at+.005,.036),N(.03,C.at+.028,.04),.01,11962696),O(!0,0,.94*D.y,.016*E,.026),O(!1,C.at,.91*E,.009*C.size,.02);for(let B of[-1,1])O(!0,B*.452*E,.94*D.y,.012*E,.022),O(!1,B*.462*D.y,.92*E,.008*D.y,.023);let H=b==="rear"&&L.y<2.4&&L.x>3,q=p(b,L);q?(H?L.x<4.666&&r(q):n(N,E,D.y),H||r(q)):H?L.x<4.666&&k((B,F,G)=>N(B-E*.5,F,G),2*E,D.y,{pair:!0}):k(N,E,D.y,{wall:b,underEave:!T&&L.y>2.4}),S.count=u.length/3-S.start}u.length&&(a("window_beads").userData.sashRanges=y)}var{cos:ci,sin:Yt,PI:fi}=Math,mi=1.09;function di(){let e=cr({lod:!0}),t=[],o=new Ue,i=new Ue,l=xt(0,0,0),s=(a,c,P)=>o.set(a).lerp(i.set(c),P),f=[{vertex:0,near:0,far:0}],u=0,_=0;function M(a,c,P=1,k=0,v=0,p=0,h=0){let r=e.point(l.set(a.x+u,a.y-_,a.z),c,P);return t.push(Math.round(127*k),Math.round(127*v),p,Math.round(125*Yt(h*19.3))),r}e.grid(3,24,(a,c)=>{M(xt(3.71+1.91*a,mi+.007*Yt(fi*c)+.0035*Yt(41*a+4*c)+.003*ci(29*c+23*a),-8.178+.332*c),s(4140828,5915949,Math.min(1,c*1.55)),.62+.17*Yt(31*a+6*c),2*a-1,c,-85,0)},[3,3]);let x=gt.value?.wbox;for(let[a,c]of[[lo,0],[5.838,.043]])f.push(e.mark()),u=a-lo,_=c,x?ya(e,M,x,gt.value.wbox_far):_a(e,M,s);let d=e.finish("The boxes under the windows");return d.geometry.setAttribute("floret",new Qo(new Int8Array(t),4,!0)),ui(d,f,e.mark()),d}function ui(e,t,o){let i=e.geometry,l=i.attributes.position,s=xt(0,0,0),f=xt(0,0,0),{near:u,far:_}=e.userData.lod,M=new ue,x=new it;for(let c=0;c<t.length;c++){let P=t[c],k=(t[c+1]??o).vertex;P.box=new nt;for(let v=P.vertex;v<k;v++)P.box.expandByPoint(s.fromBufferAttribute(l,v));P.box.expandByScalar(.1),P.wide=P.box.clone().expandByScalar(.15)}let d=!1,w=!1,a=null;e.onBeforeRender=(c,P,k)=>{if(i.drawRange.start||i.drawRange.count!==1/0||k.isArrayCamera||i.index!==u&&i.index!==_)return;f.setFromMatrixPosition(k.matrixWorld);let v=i.index===u?"near":"far";v==="near"&&t.every(y=>y.box.getCenter(s).applyMatrix4(e.matrixWorld).distanceToSquared(f)>36)&&(v="far",i.setIndex(_),w=!0),M.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse).multiply(e.matrixWorld),x.setFromProjectionMatrix(M);let p=0,h=t.length;a||=pa(new ue);let r=!e.userData.seenThrough?.()&&a.from(s.copy(f).applyMatrix4(M.copy(e.matrixWorld).invert())),n=y=>!x.intersectsBox(y.box)||r&&a.self.hides(y.wide);for(;p<h&&n(t[p]);)p++;for(;h>p+1&&n(t[h-1]);)h--;if(!p&&h===t.length)return;let m=(t[p]??o)[v];i.setDrawRange(m,(t[h]??o)[v]-m),d=!0},e.onAfterRender=()=>{w&&i.setIndex(u),d&&i.setDrawRange(0,1/0),w=d=!1}}function pi(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.onBeforeCompile=i=>{t(i),i.uniforms.uGardenBrush=Nt(),i.uniforms.uWoodTile=ze,i.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),i.fragmentShader=_r+je+`varying vec4 vFloret;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>o()+"-window-box"}var{sin:Mt,cos:hi,PI:rn}=Math,vi={low:{top:.135,half:.918,from:8.1,pitch:.19666},high:{top:.25,half:.757,from:7.67,pitch:.18},x:1.466,thick:.045,gap:.007,set:.028,ground:-.85};function xi(e,t,o){let l=[[e-.003,0]];if(o>0)for(let s=0;s<=4;s++){let f=s/4*rn/2;l.push([o-o*Mt(f),o-o*hi(f)])}else l.push([.003,0],[0,.003]);return l.push([0,t-.004],[.004,t],[e-.003,t],[e,t-.003],[e,.003]),l}function gi(e,t,o,i,l,s,f,u,_,M=6){let x=xi(l,f,u),d=x.length,w=[];for(let a=0;a<=M;a++){let c=a/M,P=t+(o-t)*c,k=.0024*Mt(rn*c)+9e-4*Mt(_*3.1)+.0011*(c-.5)*Mt(_*5.3);w.push(x.map(([v,p])=>[P,s-p-k*(1-v/l*.4)-.0012*(v/l)*Mt(_*7.7),-(i-v)]))}for(let a=0;a<M;a++)for(let c=0;c<d;c++){let P=w[a][c],k=w[a][(c+1)%d],v=w[a+1][(c+1)%d],p=w[a+1][c];e.push(P,k,v,P,v,p)}for(let[a,c]of[[w[0],!0],[w[M],!1]])for(let P=1;P<d-1;P++)e.push(...c?[a[0],a[P+1],a[P]]:[a[0],a[P],a[P+1]])}function St(e,[t,o,i],[l,s,f]){let u=[t,l],_=[o,s],M=[i,f],x=(w,a,c)=>[u[w],_[a],M[c]],d=[[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],[[0,1,0],[0,1,1],[1,1,1],[1,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]];for(let w of d){let a=w.map(([c,P,k])=>x(c,P,k));e.push(a[0],a[1],a[2],a[0],a[2],a[3])}}function _i(e,t){let o=[0,1,2].map(i=>e.slice(t).reduce((l,s)=>l+s[i],0)/(e.length-t));for(let i=t;i<e.length;i+=3){let[l,s,f]=[e[i],e[i+1],e[i+2]],u=l.map((x,d)=>s[d]-x),_=l.map((x,d)=>f[d]-x);[u[1]*_[2]-u[2]*_[1],u[2]*_[0]-u[0]*_[2],u[0]*_[1]-u[1]*_[0]].reduce((x,d,w)=>x+d*(l[w]+s[w]+f[w]-3*o[w]),0)<0&&(e[i+1]=f,e[i+2]=s)}}function an(){let e=[],t=vi,o=i=>{let l=e.length;i(),_i(e,l)};for(let[i,l]of[["low",t.ground],["high",t.low.top]]){let s=t[i],f=t.x-s.half,u=t.x+s.half,_=s.from+3*s.pitch;for(let a=0;a<3;a++){let c=s.from+a*s.pitch+(a?t.gap/2:0),P=s.from+(a+1)*s.pitch-(a<2?t.gap/2:0);o(()=>gi(e,f,u,P,P-c,s.top,t.thick,a===2?.017:0,a+(i==="high"?4:0)))}let M=-(_-t.set),x=s.top-t.thick,d=-7.62,w=-t.low.from;o(()=>St(e,[f+.012,l,M],[u-.012,x,M+.022]));for(let a of[f+.006,u-.046])i==="low"?o(()=>St(e,[a,l,M],[a+.04,x,d])):(o(()=>St(e,[a,t.ground,w+.002],[a+.04,x,d])),o(()=>St(e,[a,l,M],[a+.04,x,w+.002])));if(i==="low")for(let[a,c]of[[f+.006,t.x-t.high.half+.006],[t.x+t.high.half-.006,u-.006]])o(()=>St(e,[a,x,w+.002],[c,s.top-.002,d]))}return e}function Qt(e,t){let o=new Oe;for(let[i,l]of Object.entries(e.attributes)){let s=l.itemSize,f=new l.array.constructor(t.length*3*s);t.forEach((u,_)=>f.set(l.array.subarray(u*s,(u+3)*s),_*3*s)),o.setAttribute(i,new pe(f,s,l.normalized))}return o}function yo(e,t,o,i){let l=new xe(t,o);l.name=i,l.castShadow=e.castShadow,l.receiveShadow=e.receiveShadow,l.userData={...e.userData},l.position.copy(e.position),l.quaternion.copy(e.quaternion),l.scale.copy(e.scale),e.parent.add(l)}function yi({planks:e,house:t,slab:o,light:i,rear:l}){e.updateWorldMatrix(!0,!1);let s=t.matrixWorld.clone().invert().multiply(e.matrixWorld),f=new Y;u(),l&&(M(),_()),so(e.geometry);function u(){let x=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),d=x.attributes.position,w=[],a=-1e9,c=1e9;for(let p=0;p<d.count;p+=3){if([0,1,2].every(n=>(f.fromBufferAttribute(d,p+n).applyMatrix4(s),pr.old(f.x,f.y,f.z))))continue;let h=0,r=0;for(let n=0;n<3;n++)f.fromBufferAttribute(d,p+n).applyMatrix4(s),h+=f.x/3,r+=f.z/3;if(!(h>1.3&&h<3.16&&r>.62&&r<1.56)){w.push(p);continue}for(let n=0;n<3;n++)f.fromBufferAttribute(d,p+n).applyMatrix4(e.matrixWorld),a=Math.max(a,f.y),c=Math.min(c,f.y)}if(a<=-1e8)return;e.geometry.dispose(),e.geometry=Qt(x,w),c-=.23;let P=a-c,k=ra(o.w,P,o.d);k.applyMatrix4(new ue().makeBasis(o.x,new Y(0,1,0),o.z).setPosition(o.at.x,c+P/2,o.at.z)),k.applyMatrix4(e.matrixWorld.clone().invert());let v=e.material.clone();i(v),aa(v),yo(e,k,v,"IQ_door_step_stone")}function _(){let x=e.geometry.index?e.geometry.toNonIndexed():e.geometry,d=x.attributes.position,w=[],a=-1;for(let v=0;v<d.count;v+=3){let p=0,h=0,r=0;for(let n=0;n<3;n++)f.fromBufferAttribute(d,v+n).applyMatrix4(s),p+=f.x/3,h+=f.y/3,r+=f.z/3;if(p>.45&&p<2.5&&r<-7.62&&r>-8.8&&h<.3&&h>-.95){a<0&&(a=v);continue}w.push(v)}if(a<0)return;let c=an(),P=new Oe,k=s.clone().invert();for(let[v,p]of Object.entries(x.attributes)){if(v==="normal")continue;let h=p.itemSize,r=new Float32Array(c.length*h);c.forEach((n,m)=>{if(v==="position")f.set(...n).applyMatrix4(k),r.set([f.x,f.y,f.z],m*3);else for(let y=0;y<h;y++)r[m*h+y]=p.getComponent(a,y)}),P.setAttribute(v,new pe(r,h))}P.computeVertexNormals(),e.geometry.dispose(),e.geometry=Qt(x,w),yo(e,P,e.material,"IQ_back_steps")}function M(){let x=e.geometry.index?e.geometry.toNonIndexed():e.geometry,d=x.attributes.position,w=[],a=[];for(let v=0;v<d.count;v+=3){let p=0,h=0,r=0,n=1e9;for(let y=0;y<3;y++)f.fromBufferAttribute(d,v+y).applyMatrix4(s),p+=f.x/3,h+=f.y/3,r+=f.z/3,n=Math.min(n,f.y);(p>l.x[0]-.08&&p<l.x[1]+.08&&r>l.hinge[1]-.105&&r<l.hinge[1]+.035&&n>l.y[0]-.025&&h>l.y[0]+.01?a:w).push(v)}if(!a.length)return;let c=Qt(x,w),P=Qt(x,a);for(let v of[c,P])v.computeBoundingSphere(),v.computeBoundingBox();x!==e.geometry&&x.dispose(),e.geometry.dispose(),e.geometry=c;let k=e.material.clone();k.onBeforeCompile=e.material.onBeforeCompile,k.customProgramCacheKey=e.material.customProgramCacheKey,k.color.multiply(new Ue(...l.tint)),k.name=e.material.name+"_frame",yo(e,P,k,"IQ_rear_door_frame"),so(P)}}var{sin:Fe,cos:Ge,PI:ln,min:wi,max:Zt}=Math,bi=(e,t,o)=>e+(t-e)*o,Xe=ln*2,kt=(e,t,o)=>{let i=wi(1,Zt(0,(o-e)/(t-e)));return i*i*(3-2*i)},_e={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032,jaw:-.04,pivot:.014,coil:.0036},nn=(e,t,o)=>[be.mid[0]+e*be.along[0]+(t+be.off)*be.across[0],o+Tt(e),be.mid[1]+e*be.along[1]+(t+be.off)*be.across[1]],Si=0,Mi=1,sn=2,ki=3;function zi(){let e=Bt(),t=s=>{xr.forEach(([_,M,x],d)=>{e.id=d;let w=1+.05*Fe(d*5.1),a=Ge(M),c=Fe(M),P=Ge(x),k=Fe(x);e.shift=([g,b,S])=>{let z=g*a-S*c,L=g*c+S*a;return nn(_+z,b*P-L*k,b*k+L*P+Tt(_)-Tt(_+z))};let v=_e.head*w,p=_e.jaw,h=g=>(g>_e.pivot?.005-7e-4*kt(_e.pivot,v,g):.005-6e-4*kt(_e.pivot,p,g))*(g>v-.004?Math.sqrt(Zt(.3,1-((g-v+.004)/.0046)**2)):1),r=g=>{let b=be.r+9e-4,S=Math.abs(g)<b?2*Math.sqrt(b*b-g*g):0;return Zt(g<_e.pivot?.0012:.0016+.0024*kt(_e.pivot,v,g),S)},n=g=>(g>_e.pivot?.0048-.001*kt(_e.pivot,v,g):.0046-8e-4*kt(-.004,p,g))*(g<p+.003?Math.sqrt(Zt(.15,1-((p+.003-g)/.0032)**2)):1),m=s?[p,p+.003,-.024,-.012,-.0068,-.0035,0,.0035,.0068,.0128,.0152,.025,.036,v-.003,v]:[p,0,_e.pivot,v],y=(g,b,S,z)=>{let L=g*Xe+ln/8,D=Ge(L),T=Fe(L),R=s?.45:1;return[b*Math.sign(D)*Math.abs(D)**R,(S+z)/2+(z-S)/2*Math.sign(T)*Math.abs(T)**R]};for(let g of[-1,1])e.net(m.length-1,s?8:4,(b,S,z,L)=>{let D=m[L],T=r(D)/2,R=s&&Math.abs(D-_e.pivot)<.0016?9e-4*(1-Math.abs(D-_e.pivot)/.0016):0,[A,E]=y(b,h(D),T,T+n(D)-R);e.put([A,g*E,D],b,D,Math.abs(E-T)<4e-4?Mi:Si)});if(s){let g=_e.coil,b=75e-5,S=4.5,z=L=>[-.0064+.0128*L,g*Ge(L*S*Xe),_e.pivot+g*Fe(L*S*Xe)];e.net(30,3,(L,D)=>{let T=z(D),R=L*Xe,A=[0,Ge(D*S*Xe),Fe(D*S*Xe)];e.put([T[0]+b*Fe(R),T[1]+b*Ge(R)*A[1],T[2]+b*Ge(R)*A[2]],L,D,sn)});for(let L of[-1,1]){let D=L*(r(.024)/2+n(.024)+b*.6);e.net(1,6,(T,R)=>{let A=T*Xe;e.put([L*.004+b*Ge(A),D+b*Fe(A),bi(_e.pivot+.002,.03,R)],T,R,sn)})}}}),e.shift=_=>_,e.id=20;let f=s?140:40,u=s?9:4;e.net(f,u,(_,M)=>{let x=be.end*(2*M-1),d=_*Xe;e.put(nn(x,be.r*Ge(d),be.r*Fe(d)),_,x,ki)})};t(!0);let o=e.index.length;t(!1);let i=e.mesh("","",null,"","").geometry,l=i.index.array;return{geometry:i,near:new pe(l.slice(0,o),1),far:new pe(l.slice(o),1)}}var Pi=`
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
`;function Li(e){let{geometry:t,near:o,far:i}=zi(),l=new Ve({side:Ie,fog:!0});t.setIndex(o),t.computeBoundingSphere(),l.name="line-pegs",e(l);let s=l.onBeforeCompile,f=l.customProgramCacheKey.bind(l);l.onBeforeCompile=(_,M)=>{s.call(l,_,M),_.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),_.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+Pi+_.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},l.customProgramCacheKey=()=>f()+"|line-pegs";let u=new xe(t,l);return u.name="The line and its pegs",u.castShadow=!0,u.receiveShadow=!1,u.userData.keepPainted=!0,u.userData.lod={near:o,far:i,on:"near"},u}function Di(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var Ei=`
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
`;var Ai=.07,cn=.05,Wi=.14,Ti=.05,Ni=.05,fn={x:-9,z:-3,r:13,up:.15},mn={x:29.5,z:-3.1,r:19,up:.08},wo={x:6.5,z:16.5,r:7},bo={x:42.45,z:-12.6,r:7},dn=(e,t,o)=>Math.exp(-((e-o.x)**2+(t-o.z)**2)/(o.r*o.r));function So(e,t){let o=Ti+Ni*Ri(e*.35,t*.35)+fn.up*dn(e,t,fn)+mn.up*dn(e,t,mn),i=Math.hypot(e-wo.x,t-wo.z)/wo.r,l=Math.hypot(e-bo.x,t-bo.z)/bo.r;return o*Math.min(1,Math.max(0,(i-.55)/.45))*Math.min(1,Math.max(0,(l-.55)/.45))}var Jt=(e,t)=>{let o=Math.sin(e*12.9898+t*78.233)*43758.5453;return o-Math.floor(o)};function Ri(e,t){let o=Math.floor(e),i=Math.floor(t),l=e-o,s=t-i,f=Jt(o,i),u=Jt(o+1,i),_=Jt(o,i+1),M=Jt(o+1,i+1),x=l*l*(3-2*l),d=s*s*(3-2*s);return f+(u-f)*x+(_-f)*d+(f-u-_+M)*x*d}function Ci({N:e,x0:t,z0:o,cw:i,ch:l,h:s},f){let u=(k,v)=>s[Math.min(e-1,Math.max(0,v))*e+Math.min(e-1,Math.max(0,k))],_=(k,v)=>{let p=(k-t)/i-.5,h=(v-o)/l-.5,r=Math.floor(p),n=Math.floor(h),m=p-r,y=h-n;return(u(r,n)*(1-m)+u(r+1,n)*m)*(1-y)+(u(r,n+1)*(1-m)+u(r+1,n+1)*m)*y},M=[],x=[],d=f+.004,w=(k,v,p)=>{let h=_(k+.35,v)-_(k-.35,v),r=_(k,v+.35)-_(k,v-.35),n=Math.hypot(h,r)||1;h/=n,r/=n;let m=So(k,v),y=-h,g=-r,b=Wi*Math.min(1,m/.08),S=p?k-y*b:k+y*cn,z=p?v-g*b:v+g*cn,L=p?f+m-.012:f-Ai;M.push(S,L,z),x.push(p,m)},a=(k,v,p,h)=>{if(So(k,v)<.004&&So(p,h)<.004)return;let r=[[k,v,0],[p,h,0],[p,h,1],[k,v,0],[p,h,1],[k,v,1]],n=(k+p)/2,m=(v+h)/2,y=_(n+.3,m)-_(n-.3,m),g=_(n,m+.3)-_(n,m-.3),b=(p-k)*g-(h-v)*y;for(let[S,z,L]of b>0?r:[r[0],r[2],r[1],r[3],r[5],r[4]])w(S,z,L)},c=(k,v,p,h,r,n)=>{let m=(d-p)/(n-p);return[k+(h-k)*m,v+(r-v)*m]};for(let k=0;k<e-1;k++)for(let v=0;v<e-1;v++){let p=t+(v+.5)*i,h=o+(k+.5)*l,r=[u(v,k),u(v+1,k),u(v+1,k+1),u(v,k+1)],n=[[p,h],[p+i,h],[p+i,h+l],[p,h+l]],m=r[0]>d|(r[1]>d)<<1|(r[2]>d)<<2|(r[3]>d)<<3;if(m===0||m===15)continue;let y=[];for(let g=0;g<4;g++){let b=(g+1)%4;r[g]>d!=r[b]>d&&y.push(c(n[g][0],n[g][1],r[g],n[b][0],n[b][1],r[b]))}y.length===2?a(y[0][0],y[0][1],y[1][0],y[1][1]):y.length===4&&(a(y[0][0],y[0][1],y[1][0],y[1][1]),a(y[2][0],y[2][1],y[3][0],y[3][1]))}let P=new Oe;return P.setAttribute("position",new Je(M,3)),P.setAttribute("lip",new Je(x,2)),P.computeBoundingSphere(),P}var Bi=`attribute vec2 lip; varying vec2 vLip; varying vec3 vLipAt;
`,Hi=`vLip = lip; vLipAt = (modelMatrix * vec4(transformed, 1.)).xyz;
`,Oi=e=>`
  { float s_ = ${e.toFixed(3)}; vec2 w_ = vLipAt.xz;
    float n1 = lipNoise(w_*1.3), n2 = lipNoise(w_*5.1 + 7.), tuft = lipNoise(w_*23. + 3.);
    float y_ = vLipAt.y - s_, top_ = vLip.x;
    vec3 earth = mix(vec3(.200,.185,.088), vec3(.250,.225,.110), n1) * (.94 + .12*n2);
    vec3 grass = mix(vec3(.180,.270,.070), vec3(.225,.315,.085), n2);

    vec3 c = mix(earth, grass, smoothstep(.0, .22, top_ - (.52 + .30*tuft)));

    c *= mix(.80, 1., smoothstep(.0, .03 + .015*n2, y_));
    diffuseColor.rgb = c; }
`,qi=`float lipHash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float lipNoise(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*(3. - 2.*f); return mix(mix(lipHash(i), lipHash(i + vec2(1., 0.)), u.x), mix(lipHash(i + vec2(0., 1.)), lipHash(i + 1.), u.x), u.y); }
`;function Fi(e,t,o){let i=new Ve({color:16777215,side:Ie});o&&(i.defines={SHADE_AT_POINTS:1}),i.onBeforeCompile=s=>{let f=Hi,u=Oi(t);o&&(Object.assign(s.uniforms,{uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),s.vertexShader=`uniform mat4 uShMatrix;
`+qt+s.vertexShader,f+=`{ vec4 s_ = uShMatrix * vec4(vLipAt + vec3(0., .03, 0.), 1.); vShade = pointShade(s_.xyz / s_.w); }
`,u=u.replace("diffuseColor.rgb = c; }","diffuseColor.rgb = c * mix(vec3(.56, .60, .70), vec3(1.), vShade); }"),s.fragmentShader=`varying float vShade;
`+s.fragmentShader),s.vertexShader=Bi+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+f),s.fragmentShader=`varying vec2 vLip; varying vec3 vLipAt;
`+qi+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+u)},i.customProgramCacheKey=()=>"the shore lip"+(o?", shaded":"");let l=new xe(Ci(e,t),i);return l.name="the shore lip",l.frustumCulled=!0,l.matrixAutoUpdate=!1,l.updateMatrix(),l}function Gi(e,t){let o=e.index,i=e.attributes.position;if(!o)return 0;let l=new Map,s=[],f=new Int32Array(i.count);for(let h=0;h<i.count;h++){let r=[i.getX(h),i.getY(h),i.getZ(h)],n=r.map(m=>Math.round(m*1e4)).join();l.has(n)||(l.set(n,s.length),s.push(r)),f[h]=l.get(n)}let u=s.length,_=(h,r)=>h<r?h*u+r:r*u+h,M=new Map;for(let h=0;h<o.count;h+=3)for(let r=0;r<3;r++){let n=f[o.getX(h+r)],m=f[o.getX(h+(r+1)%3)];n!==m&&M.set(_(n,m),(M.get(_(n,m))||0)+1)}let x=[...M].filter(([,h])=>h===1).map(([h])=>[Math.floor(h/u),h%u]),d=[...new Set(x.flat())],w=new Map;for(let[h,r]of x){let n=s[h],m=s[r].map((b,S)=>b-n[S]),y=Math.hypot(...m);if(y<2*.004)continue;let g=[];for(let b of d){let S=[s[b][0]-n[0],s[b][1]-n[1],s[b][2]-n[2]],z=(S[0]*m[0]+S[1]*m[1]+S[2]*m[2])/y/y;z*y<.004||(1-z)*y<.004||Math.hypot(S[0]-z*m[0],S[1]-z*m[1],S[2]-z*m[2])<.001&&g.push(b)}g.length&&w.set(_(h,r),g)}if(!w.size)return 0;let a=[],c=[...f],P=[],k=h=>s[c[h]],v=h=>{for(let r=0;r<3;r++){let n=h[r],m=h[(r+1)%3],y=h[(r+2)%3],g=k(n),b=k(m),S=w.get(_(c[n],c[m]))||w.get(h.cut?.[r]);if(!S)continue;let z=b.map((H,q)=>H-g[q]),L=z[0]**2+z[1]**2+z[2]**2,D=H=>((s[H][0]-g[0])*z[0]+(s[H][1]-g[1])*z[1]+(s[H][2]-g[2])*z[2])/L,T=S.map(H=>[D(H),H]).filter(([H])=>H>1e-4&&H<1-1e-4).sort((H,q)=>H[0]-q[0]);if(!T.length)continue;let[R,A]=T[T.length>>1],E=i.count+a.length,N=h.cut?.[r]??_(c[n],c[m]);a.push([n,m,R]),c.push(A);let O=[n,E,y],C=[E,m,y];O.cut=[N,void 0,h.cut?.[(r+2)%3]],C.cut=[N,h.cut?.[(r+1)%3],void 0],v(O),v(C);return}P.push(h[0],h[1],h[2])};for(let h=0;h<o.count;h+=3)v([o.getX(h),o.getX(h+1),o.getX(h+2)]);let p=i.count+a.length;for(let[h,r]of Object.entries(e.attributes)){let n=r.itemSize,m=new t(new r.array.constructor(p*n),n,r.normalized);for(let y=0;y<i.count;y++)for(let g=0;g<n;g++)m.setComponent(y,g,r.getComponent(y,g));a.forEach(([y,g,b],S)=>{let z=i.count+S;for(let L=0;L<n;L++)m.setComponent(z,L,h==="position"?s[c[z]][L]:m.getComponent(y,L)*(1-b)+m.getComponent(g,L)*b)}),e.setAttribute(h,m)}return e.setIndex(new t(new(p>65535?Uint32Array:Uint16Array)(P),1)),a.length}function Ii(e){let t=e.index,o=e.attributes.position;if(!t)return 0;let i=new Map,l=Int32Array.from({length:o.count},(x,d)=>d),s=x=>{for(;l[x]!==x;)x=l[x]=l[l[x]];return x};for(let x=0;x<o.count;x++){let d=[o.getX(x),o.getY(x),o.getZ(x)].map(w=>Math.round(w*1e3)).join();i.has(d)?l[s(x)]=s(i.get(d)):i.set(d,x)}for(let x=0;x<t.count;x+=3){let d=s(t.getX(x));l[s(t.getX(x+1))]=d,l[s(t.getX(x+2))]=d}let f=new Map;for(let x=0;x<t.count;x+=3){let d=s(t.getX(x)),w=f.get(d)||f.set(d,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(d);w.n++;for(let a=0;a<3;a++){let c=t.getX(x+a);[o.getX(c),o.getY(c),o.getZ(c)].forEach((P,k)=>{w.lo[k]=Math.min(w.lo[k],P),w.hi[k]=Math.max(w.hi[k],P)})}}let u=x=>{let d=f.get(x),[w,a,c]=d.hi.map((P,k)=>P-d.lo[k]);return d.n<=24&&w<.4&&c<.4&&w>.1&&c>.1&&a>4},_=[];for(let x=0;x<t.count;x+=3)u(s(t.getX(x)))||_.push(t.getX(x),t.getX(x+1),t.getX(x+2));let M=(t.count-_.length)/3;return M&&e.setIndex(new t.constructor(new t.array.constructor(_),1)),M}var ye=512,Ui={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},Vi=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],un=e=>e-ye*Math.round(e/ye);function ji(e,t){let{ground:o,tones:i,knots:l,cracks:s,worn:f=0,bare:u}=Ui[t],_=756,M=()=>(_=Math.imul(_,1664525)+1013904223>>>0)/4294967296,x=(a,c)=>a+(c-a)*M(),d=(a,c)=>{let P=c;for(let[k,v,p]of l){let h=un(a-k)/(p*3.4),r=un(c-v);P+=Math.sign(r||1)*p*1.05*Math.exp(-h*h)*Math.exp(-Math.abs(r)/(p*1.7))}return P},w=(a,c,P)=>{for(let k of[-ye,0,ye])for(let v of[-ye,0,ye])if(!(a.every(([p,h])=>p+k<-20||h+v<-20)||a.every(([p])=>p+k>ye+20)||a.every(([,p])=>p+v>ye+20))){e.beginPath(),a.forEach(([p,h],r)=>e.lineTo(p+k,h+v-c(r)/2));for(let p=a.length-1;p>=0;p--)e.lineTo(a[p][0]+k,a[p][1]+v+c(p)/2*P);e.fill()}};e.fillStyle=`rgb(${o})`,e.fillRect(0,0,ye,ye);for(let[a,c,P,k,v,p]of Vi)for(let h=0;h<a;h++){let r=M()*ye,n=M()*ye,m=x(c,P),y=x(k,v),g=(M()-.5)*5,b=9;e.fillStyle=`rgba(${i[Math.floor(M()*i.length)]},${(p*x(.55,1)).toFixed(2)})`,w(Array.from({length:b+1},(S,z)=>{let L=r+(z/b-.5)*m;return[L,d(L,n+g*(z/b-.5))]}),S=>y*Math.sin(Math.PI*(.06+.88*S/b))**.6,1)}for(let a=0;a<f;a++){let c=M()*ye,P=M()*ye,k=x(40,120),v=x(3,14);for(let p=0;p<26;p++){let h=M()+M()-1,r=M()+M()-1,n=x(10,62)*(1-.5*Math.abs(r)),m=x(.5,1.7),y=c+h*k,g=P+r*v;e.fillStyle=`rgba(${u[Math.floor(M()*u.length)]},${x(.35,.8).toFixed(2)})`,w(Array.from({length:6},(b,S)=>[y+(S/5-.5)*n,g+(M()-.5)*.7]),b=>m*Math.sin(Math.PI*(.08+.84*b/5)),1)}}for(let[a,c,P]of l)for(let k=5;k>0;k--)e.fillStyle=k>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(a+k*.4,c,P*k*.22,P*k*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[a,c,P]of s){let k=0,v=26,p=Array.from({length:v+1},(r,n)=>{let m=a+(n/v-.5)*P;return M()<.34&&(k+=(M()-.5)*3.4),[m,d(m,c+k+(n/v-.5)*9)]}),h=p.map((r,n)=>Math.max(.35,Math.sin(Math.PI*n/v)*x(.8,2.5)));w(p,r=>h[r],1)}}var Mo={};function $i(e){if(Mo[e])return Mo[e];let t=document.createElement("canvas");t.width=t.height=ye,ji(t.getContext("2d"),e);let o=Mo[e]=new ir(t);return o.name="painted "+e,o.wrapS=o.wrapT=Go,o.colorSpace=$o,o}export{Ei as DRAPES,pi as boxPigment,Gi as closeSeams,Fi as createShoreLip,gn as createWater,yi as cutPlanks,Di as drapeCut,li as dressCottage,Ii as dropPosts,ai as expandMeadow,Cn as fineTurf,si as gardenLighting,ei as hangLeaf,Vn as jettyCaster,Un as jettyGeometry,Li as linePegs,$i as paintedWood,$n as pierFinish,Hn as plasterLighting,vn as sculptFootpath,Mn as turfMap,xn as vergeGrass,di as windowBoxes};
