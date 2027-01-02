import{b as st}from"./chunk-MM4GZ3CX.js";import{C as Ye,E as Je,Ja as Ze,Ma as et,Ra as tt,Ta as at,Wa as ot,Za as nt,ab as rt,d as Ve,gb as Te,h as qe,qa as Re,ta as ve,va as Qe,w as Xe,xa as ge,z as pe}from"./chunk-VFDOUCKO.js";var O=256,bt=1024,ye=2;function it(e,t,a=0){if(!e)return[0,0,O,O];let n=O/t,i=O,h=O,f=0,r=0;for(let l of e)l[2]>l[0]&&l[3]>l[1]&&(i=Math.min(i,Math.floor((l[0]-a)*n)),h=Math.min(h,Math.floor((l[1]-a)*n)),f=Math.max(f,Math.ceil((l[2]+a)*n)),r=Math.max(r,Math.ceil((l[3]+a)*n)));return i=Math.max(0,i),h=Math.max(0,h),f=Math.min(O,f),r=Math.min(O,r),f>i&&r>h?[i,h,f,r]:null}var Mt=(e,t,a)=>{let n=2*t/e;return Math.ceil((Math.max(a?.25:.5,4.5*n)+n)/(2*t/O))},_t=`ivec2 open(vec4 t){ ivec3 q=ivec3(t.rgb*255.+.5); return ivec2(q.r*16+q.g/16,(q.g%16)*256+q.b); }
vec4 shut(int near,int far,float clear){ return vec4(float(near/16),float((near%16)*16+far/256),float(far%256),clear*255.)/255.; }`;function ct(e,t,a=!1,n=55){let i=new Te(new Uint8Array([0,15,255,0]),1,1);i.needsUpdate=!0,t.value=i;let[h,f]=["sun.cells.own","sun.cells"].map(p=>{let v=new Re(O,O,{minFilter:pe,magFilter:pe,depthBuffer:!1,generateMipmaps:!1});return v.texture.name=p,v}),r=(p,v,u)=>new et({name:p,depthTest:!1,depthWrite:!1,blending:qe,uniforms:v,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; precision highp int; uniform highp sampler2D tMap; uniform int uRing;
      ${_t}
      void main(){ ivec2 here = ivec2(gl_FragCoord.xy); int near = 4095, far = 0; ${u} }`}),l=r("shade cells",{tMap:{value:null}},`
        int n = textureSize(tMap, 0).x / ${O}; float a = 1., b = 0.;
        for (int i = 0; i < n * n; i++) { vec4 d = texelFetch(tMap, here * n + ivec2(i % n, i / n), 0); float z = min(min(d.r, d.g), min(d.b, d.a)) < 1. ? dot(d, vec4(255. / 256.) / vec4(16777216., 65536., 256., 1.)) : 1.; a = min(a, z); b = max(b, z); }
        near = clamp(int(floor(a * 4096. - .05)), 0, 4095); far = clamp(int(ceil(b * 4096. + .05)), 0, 4095); gl_FragColor = shut(near, far, a < 1. ? 0. : 1.);`),M=r("shade cells, with those round them",{tMap:{value:h.texture},uRing:{value:1}},`
        float clear = 1.;
        for (int y = -${ye}; y <= ${ye}; y++) for (int x = -${ye}; x <= ${ye}; x++) { ivec2 at = here + ivec2(x, y); if (min(at.x, at.y) < 0 || max(at.x, at.y) >= ${O}) { far = 4095; continue; }
          vec4 t = texelFetch(tMap, at, 0); ivec2 q = open(t); far = max(far, q.y); clear = min(clear, t.a); if (max(abs(x), abs(y)) <= uRing) near = min(near, q.x); }
        gl_FragColor = shut(near, far, clear);`),L=new rt,_=new ot(-1,1,1,-1,0,1),C=new Ze(new at(2,2),l);C.frustumCulled=!1,L.add(C);let x=null,P=(p,v,u)=>{C.material=p,v.scissor.set(u[0],u[1],u[2]-u[0],u[3]-u[1]),v.scissorTest=!0,e.setRenderTarget(v),e.render(L,_)};return{target:f,unknown(){t.value=i,x=null},read(p,v){if(p.width<bt||p.width!==p.height)return this.unknown();let u=x===p?v:null,T=it(u,p.width);if(!T)return;let c=e.autoClear,d=e.shadowMap,S=d.autoUpdate,H=d.needsUpdate;e.autoClear=!1,d.autoUpdate=d.needsUpdate=!1,l.uniforms.tMap.value=p.texture,M.uniforms.uRing.value=Mt(p.width,n,a);try{P(l,h,T),P(M,f,it(u,p.width,ye*p.width/O))}finally{e.autoClear=c,d.autoUpdate=S,d.needsUpdate=H}t.value=f.texture,x=p}}}var Et=-4,ft=.02,Ae=1.15,Ce=new ge,Fe=new ve,ut=Array.from({length:5},()=>new tt);function Rt(e){let t=Ce.copy(e.projectionMatrix).elements;t[0]/=Ae,t[5]/=Ae,t[8]/=Ae,t[9]/=Ae,Ce.multiply(e.matrixWorldInverse);let a=Ce.elements;[[0,1],[0,-1],[1,1],[1,-1],[2,1]].forEach(([n,i],h)=>ut[h].setComponents(a[3]+i*a[n],a[7]+i*a[4+n],a[11]+i*a[8+n],a[15]+i*a[12+n]).normalize())}function Tt(e,t,a){if(a.y>-.05)return!0;Fe.copy(e).addScaledVector(a,Math.max(0,(e.y+t-Et)/-a.y));for(let n of[1,-1]){let i=!1,h=n*e.y+(n<0?2*ft:0),f=n*Fe.y+(n<0?2*ft:0);for(let{normal:r,constant:l}of ut)if(r.x*e.x+r.y*h+r.z*e.z+l<-t&&r.x*Fe.x+r.y*f+r.z*Fe.z+l<-t){i=!0;break}if(!i)return!0}return!1}var Se=e=>e.userData.castIndex||e.geometry.index,At=new Set,Ft=5;function Ot({renderer:e,light:t,knobs:a,on:n=null,near:i=null,lite:h=!1}){let f=e.shadowMap,r=f.render,l=e.getContext(),M=new nt,L=new WeakSet,_=new WeakMap,C=i&&ct(e,i,h),x=[],P=[],p=[],v=[],u=[],T=[],c=null,d=!0,S=[],H=new Map,B=new Set,V=new ve,G=new Qe,A=new ve,I=new ge,F=new ve,W=!0,ee=null,me=2,le=.1,Y=3;function te(o,w,g,y,s=!1){let m=o.geometry;if(!m||o.isInstancedMesh||o.isBatchedMesh||o.isSkinnedMesh||o.morphTargetInfluences||(!m.boundingSphere&&m.attributes.position?.array&&m.computeBoundingSphere(),!m.boundingSphere||!isFinite(m.boundingSphere.radius)||!w.camera.isOrthographicCamera))return null;G.copy(m.boundingSphere).applyMatrix4(o.matrixWorld);let k=w.camera,ae=g*k.zoom/(k.right-k.left),q=y*k.zoom/(k.top-k.bottom),Ee=m.attributes._flower_root&&m.attributes.flowerWind?.normalized,oe=Ee||s&&!o.customDepthMaterial?.52:me+le*G.radius,K,ne;if((Ee||s)&&m.boundingBox&&!m.boundingBox.isEmpty()){I.multiplyMatrices(w.matrix,o.matrixWorld);let R=I.elements;m.boundingBox.getCenter(A).applyMatrix4(I),m.boundingBox.getSize(F).multiplyScalar(.5),K=(Math.abs(R[0])*F.x+Math.abs(R[4])*F.y+Math.abs(R[8])*F.z)*g+oe*ae,ne=(Math.abs(R[1])*F.x+Math.abs(R[5])*F.y+Math.abs(R[9])*F.z)*y+oe*q}else A.copy(G.center).applyMatrix4(w.matrix),K=(G.radius+oe)*ae,ne=(G.radius+oe)*q;let X=Math.max(0,Math.floor(A.x*g-K)-Y),ue=Math.min(g,Math.ceil(A.x*g+K)+Y),de=Math.max(0,Math.floor(A.y*y-ne)-Y),b=Math.min(y,Math.ceil(A.y*y+ne)+Y);return isFinite(X+de+ue+b)?ue>X&&b>de?[X,de,ue,b]:[0,0,0,0]:null}let ce=(o,w)=>!!te(o,w,1,1)&&!Tt(G.center,G.radius*(1+le)+me,V),$=o=>(o[2]-o[0])*(o[3]-o[1]);function he(o,w){o[0]=Math.min(o[0],w[0]),o[1]=Math.min(o[1],w[1]),o[2]=Math.max(o[2],w[2]),o[3]=Math.max(o[3],w[3])}function be(o,w){if(!S.length)return 0;if(S.length===1)return $(S[0])/(o*w);let g=S[0].slice(),y=0;for(let s of S)he(g,s),y+=$(s);return S.length>1&&$(g)<=y&&(S.length=1,S[0]=g,y=$(g)),y/(o*w)}let E={builds:0,away:0,bare:!1,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},Me=()=>{},_e=o=>!!(o.userData.shadowDynamic||o.customDepthMaterial&&!o.userData.shadowStatic||o.isSkinnedMesh||o.morphTargetInfluences||L.has(o)),z=0,fe=o=>{u[z++]=o,u[z++]=o.visible,u[z++]=o.side,u[z++]=o.shadowSide,u[z++]=o.alphaTest,u[z++]=o.map,u[z++]=o.alphaMap};function N(o){let w=0,g=0;P.length=z=0;let y=t.shadow;u[z++]=y.mapSize.x,u[z++]=y.mapSize.y;for(let s=0;s<16;s++)u[z++]=y.matrix.elements[s];o.traverseVisible(s=>{if(!s.castShadow||!(s.isMesh||s.isLine||s.isPoints))return;let m=_.get(s);if(m&&!L.has(s)&&!s.matrixWorld.equals(m.matrix)&&L.add(s),_e(s)){v[g++]=s;return}x[w++]=s;let k=s.geometry;m&&m.index!==Se(s)&&P.push(s),u[z++]=s,u[z++]=k,u[z++]=k.drawRange.start,u[z++]=k.drawRange.count,u[z++]=s.frustumCulled,u[z++]=s.customDepthMaterial,Array.isArray(s.material)?s.material.forEach(fe):fe(s.material)}),x.length=w,v.length=g,u.length=z,E.staticCasters=x.length,E.dynamicCasters=v.length}let U=o=>o.isMesh&&!o.isInstancedMesh&&!o.isBatchedMesh&&!Array.isArray(o.material)&&!o.material.displacementMap&&(!o.customDepthMaterial||o.customDepthMaterial.userData.warped);function j(o,w,g){let y=null;for(let s of P){let m=s.userData.lod,k=_.get(s).index,ae=Se(s);if(!U(s)||!m||!m.far||!(k===m.far&&ae===m.near||k===m.near&&ae===m.far))return null;let q=te(s,o,w,g,!0);if(!q||!$(q))return null;y?he(y,q):y=q}return y&&$(y)<.5*w*g?y:null}let J=()=>{if(u.length!==T.length)return!0;for(let o=0;o<u.length;o++)if(u[o]!==T[o])return!0;return!1},Ge=(o,w)=>{let g=new Re(o,w,{minFilter:pe,magFilter:pe});return g.texture.name="sun.shadowCache",g},je=(o,w)=>{let g=e.info.render,y=g.triangles,s=g.calls;o(),w.tris=g.triangles-y,w.calls=g.calls-s};f.render=function(o,w,g){let y=a.shadowCache===!1||this.type===Ve;if(y&&c&&(c.dispose(),c=null,T.length=0),y||!this.enabled||!this.autoUpdate&&!this.needsUpdate||o.length!==1||o[0]!==t)return y&&this.enabled&&(this.autoUpdate||this.needsUpdate)&&C?.unknown(),r.call(this,o,w,g);let s=t.shadow,m=s.mapSize.x,k=s.mapSize.y,ae=e.getRenderTarget(),q=e.getActiveCubeFace(),Ee=e.getActiveMipmapLevel();if(s.map||(s.map=Ge(m,k),s.map.texture.name=t.name+".shadowMap",s.camera.updateProjectionMatrix()),s.updateMatrices(t),(!c||c.width!==m||c.height!==k)&&(c&&c.dispose(),c=Ge(m,k),d=!0,E.reason="size"),n&&n.value<.01&&s.map&&ee===s.map&&a.shadowRest!==!1){E.away=1,E.rests=!0,E.frame.tris=E.frame.calls=0,this.needsUpdate=!1;return}if(E.rests=!1,N(w),J()&&(d=!0,E.reason=E.reason||"casters"),B.clear(),E.bare=!1,g?.isPerspectiveCamera&&a.shadowSight!==!1&&!a.shadowHold&&a.shadowEveryFrame!==!1){Rt(g),s.camera.getWorldDirection(V);for(let R of v)ce(R,s)&&B.add(R);let b=B.size===v.length;for(let R=0;b&&R<x.length;R++)b=ce(x[R],s);E.bare=b,b&&n&&(n.value=0)}S.length=0;for(let[b,R]of H)B.has(b)||(S.push(R),H.delete(b));if(d||P.length){let b=d||a.shadowPartial===!1?null:j(s,m,k);if(b){let[D,re,$e,Ke]=b;c.scissor.set(D,re,$e-D,Ke-re),c.scissorTest=!0;for(let De of x){let xe=U(De)&&te(De,s,m,k,!0);xe&&(xe[0]>=$e||xe[1]>=Ke||xe[2]<=D||xe[3]<=re)&&p.push(De)}}let R=s.map;s.map=c;for(let D of v)D.castShadow=!1;for(let D of p)D.castShadow=!1;try{this.needsUpdate=!0,je(()=>r.call(this,o,w,g),E.build)}finally{for(let D of v)D.castShadow=!0;for(let D of p)D.castShadow=!0;p.length=0,s.map=R,c.scissorTest=!1}for(let D of x){let re=_.get(D);re?(re.matrix.copy(D.matrixWorld),re.index=Se(D)):_.set(D,{matrix:D.matrixWorld.clone(),index:Se(D)})}T.length=0;for(let D of u)T.push(D);d=!1,E.builds++,E.builtAt=performance.now(),E.lastReason=E.reason||"indices",E.reason="",b?S.push(b):W=!0}let oe=W||a.shadowPartial===!1||s.map!==ee?1:be(m,k),K=oe>.5;if(ee=s.map,E.copied=K?1:oe,K&&H.clear(),E.away=B.size,B.size){let b=0;for(let R of v)B.has(R)||(v[b++]=R);v.length=b}if(!v.length&&!S.length&&!K){E.frame.tris=E.frame.calls=0,this.needsUpdate=!1;return}e.setRenderTarget(s.map);let ne=e.properties,X=e.state;if(X.setScissorTest(!1),X.bindFramebuffer(l.READ_FRAMEBUFFER,ne.get(c).__webglFramebuffer),X.bindFramebuffer(l.DRAW_FRAMEBUFFER,ne.get(s.map).__webglFramebuffer),K)l.blitFramebuffer(0,0,m,k,0,0,m,k,l.COLOR_BUFFER_BIT|l.DEPTH_BUFFER_BIT,l.NEAREST);else for(let b of S)l.blitFramebuffer(b[0],b[1],b[2],b[3],b[0],b[1],b[2],b[3],l.COLOR_BUFFER_BIT|l.DEPTH_BUFFER_BIT,l.NEAREST);X.bindFramebuffer(l.READ_FRAMEBUFFER,null),X.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),W=!1;let ue=K?null:S.slice();for(let b of v){let R=te(b,s,m,k);if(!R){W=!0;break}$(R)&&(H.set(b,R),ue?.push(R))}M.children=v;let de=e.clear;e.clear=Me;try{this.needsUpdate=!0,je(()=>r.call(this,o,M,g),E.frame)}finally{e.clear=de,M.children=[]}C&&(W||a.shadeCells===!1?C.unknown():C.read(s.map,ue)),e.setRenderTarget(ae,q,Ee),this.needsUpdate=!1};let wt=f.render,Pe=[];return f.render=function(o,w,g){for(let m of At)m.visible||(m.visible=!0,Pe.push(m));let y=g?.layers,s=y?.mask;y?.enable(Ft);try{return wt.call(this,o,w,g)}finally{y&&(y.mask=s);for(let m of Pe)m.visible=!1;Pe.length=0}},{stats:E,invalidate:(o="invalidate")=>{d=!0,E.reason=o},get cache(){return c}}}var St={value:null},zt=`
float strokes(vec2 uv,vec2 N,float seed,float lean,vec2 big,float gaps){
  vec2 at=uv+.026*(vec2(n1(uv*5.,vec2(5.),seed+1.),n1(uv*5.,vec2(5.),seed+2.))-.5)+.0085*(vec2(n1(uv*9.,vec2(9.),seed+3.),n1(uv*9.,vec2(9.),seed+5.))-.5)+.0042*(vec2(n1(uv*37.,vec2(37.),seed+7.),n1(uv*37.,vec2(37.),seed+9.))-.5),q=at*N,c=floor(q);float best=-1.;
  for(int j=-2;j<=2;j++)for(int i=-1;i<=1;i++){
    vec2 o=c+vec2(float(i),float(j));vec4 g=h4(mod(o,N)+seed),r=h4(mod(o,N)+seed+19.);if(r.w<gaps)continue;
    vec2 d=(q-o-.5-vec2(.45,.75)*(g.xy-.5))/N*5.4;float a=lean+(g.z-.5)*.30,s=sin(a),t=cos(a);d=vec2(d.x*t+d.y*s,d.y*t-d.x*s);
    vec2 size=big*vec2(mix(.55,1.15,r.x),mix(.55,1.30,r.y));d.y+=(g.w-.5)*.34*d.x*d.x/size.x;vec2 e=d/size;if(max(abs(e.x),abs(e.y))>1.5)continue;
    float in_=(1.-pow(pow(abs(e.x),2.3)+pow(abs(e.y),2.6),.41))*size.y,firm=smoothstep(-.7,.3,e.y*(r.z>.4?1.:-1.)),dry=smoothstep(.10,.95,e.x*(g.w>.5?1.:-1.));
    float hair=.62*n1(vec2(d.x*1.3+31.*r.x,d.y*13.+17.*g.x),vec2(997.),seed+11.)+.38*n1(vec2(d.x*2.2+7.*r.z,d.y*27.+31.*r.y),vec2(997.),seed+13.)-.5;
    best=max(best,in_*mix(.45,1.,firm)*mix(1.,.6,dry)+hair*(.008+.034*dry*dry*(1.-smoothstep(1.,1.42,abs(e.x)))+.020*(1.-firm)));}
  return clamp(.5+best/.16,0.,1.);
}
vec4 paint(vec2 uv){

  vec2 b=uv+vec2(0.,.016*(n1(uv*vec2(3.,5.),vec2(3.,5.),689.)-.5)+.008*(n1(uv*vec2(9.,13.),vec2(9.,13.),691.)-.5)+.0025*(n1(uv*vec2(19.,23.),vec2(19.,23.),693.)-.5));
  float hairs=.30*n1(b*vec2(5.,61.),vec2(5.,61.),701.)+.34*n1(b*vec2(11.,143.),vec2(11.,143.),703.)+.36*n1(b*vec2(23.,307.),vec2(23.,307.),705.);
  return vec4(strokes(uv,vec2(3.,10.),611.,-.03,vec2(1.20,.27),.0),strokes(uv,vec2(4.,10.),641.,.05,vec2(.80,.20),.25),strokes(uv,vec2(5.,9.),671.,-.09,vec2(.55,.13),.45),clamp(.5+1.5*(hairs-.5),0.,1.));
}`;function $t(e,t){let a=st(e,zt,t,"wall",null);return a.linked().then(()=>{St.value=a.paint(!0,t>512?8:2).texture})}var Kt=`
uniform sampler2D uWallTile;

float coat(float f,float k,float mean){float w=clamp(.75*k,.004,.6);return mix(smoothstep(.5-w,.5+w,f),mean,smoothstep(.10,.42,w));}


vec2 turned(vec2 p, float level) { return level > .5 ? vec2(24. * p.x - 3. * p.y, 3. * p.x + 24. * p.y) / 43.2 : vec2(12. * p.x - 5. * p.y, 5. * p.x + 12. * p.y) / 21.6; }

float turnedLight(float light,vec3 p){


  float w=max(.10,1.2*fwidth(light)),u=p.x-p.y,y=p.z+.35*u,dry=smoothstep(.52,.80,hwNoise(vec2(p.z*1.4+9.,u*.8)));
  float hairs=dry*.055*(hwNoise(vec2(y*9.,u*9.))+hwNoise(vec2(y*23.,u*14.))-1.),on=smoothstep(.0,.25,light)*smoothstep(1.,.75,light);
  float one=light+on*(.46*(hwNoise(vec2(p.z*.83,3.))-.5)+.14*(hwNoise(vec2(p.z*2.3,u+5.))-.5)+hairs),two=light+on*(.52*(hwNoise(vec2(p.z*.61+4.,9.))-.5)+.16*(hwNoise(vec2(p.z*1.9,u+13.))-.5)+1.3*hairs);
  return .74*smoothstep(.36-w,.36+w,one)+.26*smoothstep(.70-w,.70+w,two);
}

vec3 stands(vec3 f,float wide){return smoothstep(vec3(.5-wide),vec3(.5+wide),f);}


vec3 paintedWall(vec2 p,vec2 sun,float lit,float px,float rain,float worn,float crack,vec4 air,float back,float climbs){


  vec2 gx=clamp(dFdx(p),-px,px),gy=clamp(dFdy(p),-px,px),sx=turned(gx,step(0.,p.x)),sy=turned(gy,step(0.,p.x));



  float aslant=step(0.,p.x);
  bool few = textureSize(uWallTile, 0).x < 600; float pulls = few ? smoothstep(.0028, .0045, px) : 1.; bool runs_ = rain > (few || aslant > .5 ? .08 : .01); if (aslant > .5) pulls *= smoothstep(.08, .02, rain);
  vec4 skin=vec4(.5),dab=vec4(.694,.424,.22,.5),run=vec4(.694,.424,.22,.5),far_=textureGrad(uWallTile,p/8.64+vec2(.13,.37),gx/8.64,gy/8.64);
  if (px < .012) skin = textureGrad(uLimeTile, p / 1.6, gx / 1.6, gy / 1.6);
  if (px < .021) dab = textureGrad(uWallTile, turned(p,aslant) + .21, sx, sy);
  if (runs_ || (pulls > .0 && px < .045)) run = textureLod(uWallTile, aslant > .5 && !runs_ ? vec2(p.x / 3.3231 + .3, (p.y + .1364 * p.x) / 1.9636) : vec2(p.y / 9. + .3, p.x / 1.9636), log2(max(px * float(textureSize(uWallTile, 0).x) / 1.9636, 1.)));

  float round_=p.x*.145444;vec3 broad=.46+.38*sin(vec3(11.,17.,23.)*round_+vec3(1.9,2.1,1.7)*sin(vec3(1.3,1.7,1.1)*p.y+vec3(7.,5.,-9.)*round_+vec3(0.,2.,1.))+vec3(0.,1.,4.));
  float fine=1.-smoothstep(.0035,.012,px),mid=1.-smoothstep(.004,.030,px),hair=dab.a-.5;
  float away=smoothstep(.012,.042,px);
  float torn=.050*hair*mid,k=px/.256,kk=px/.0492;

  float high_=(1.-max(air.x,air.y))*smoothstep(2.1,2.9,p.y);
  vec3 at=far_.rgb+torn+vec3(0.,.10*(1.-lit),high_*(1.1*broad.r-.62));float a=coat(at.r,k,.52),b=coat(at.g,k,.34),c=coat(at.b,k,.22);

  vec3 found=smoothstep(vec3(.34,.30,.24),vec3(.62,.52,.40),broad.gbr)*mix(1.,.66,away);

  float even_=max(back,air.x*step(p.x,8.7));a=mix(.52,a,(.18+.82*found.x)*(1.-.90*even_));b=mix(.34,b,(.15+.85*found.y)*(1.-.90*even_));c=mix(.22,c,mix(.25+.75*found.z,smoothstep(.34,.62,broad.r)*smoothstep(.25,.85,far_.r),high_)*(1.-.62*max(air.y,.95*air.x))*(1.-.6*even_));
 

  vec3 o=mix(vec3(.850,.855,.950),vec3(.900,.806,.770),lit);
  o=mix(o,mix(vec3(1.040,1.020,.945),vec3(1.040,1.012,.915),lit),a);
  o=mix(o,mix(vec3(.850,.900,1.085),vec3(.868,.862,1.010),lit),b*.74);
  o=mix(o,mix(vec3(1.105,1.140,1.200),vec3(1.066,1.092,1.070),lit),c*mix(.70,.46,away));

  float laid=broad.r+.30*(far_.r-.5)+.16*(far_.g-.5)+.05*(dab.r-.694)+.5*torn+.15*lit*clamp((p.y-2.3)/2.,-1.,1.),brim=.006+1.6*px;laid=mix(smoothstep(.46-brim,.46+brim,laid),smoothstep(.15,.80,laid),.30);laid=mix(laid,.5,.80*even_);
  o*=mix(mix(vec3(.935,.955,1.065),vec3(1.036,1.004,.940),lit),mix(vec3(1.050,1.030,.960),vec3(.964,.966,1.016),lit),mix(laid,.5,.6*away));


  float dim=max(air.x,air.y)*(1.-lit);

  {vec3 r_=o/vec3(.968,.989,1.066);float y_=dot(r_,vec3(.33,.45,.22));vec3 hue_=r_/y_;hue_+=max(0.,.5*(hue_.r+hue_.g)-hue_.b)*vec3(-.30,-.12,.55)*max(air.x,max(.7*air.y,air.w));o=mix(o,vec3(.968,.989,1.066)*hue_*pow(max(y_,.2),1.+dim*mix(.70,.95,air.x)*(1.-.75*even_)),max(dim,air.w)*(1.-away));}


  float bare=max(back,air.x*step(p.x,8.7))*(1.-lit);
  if(bare>.01){ float rise=smoothstep(.3,4.4,p.y+.9*(far_.r-.5)+.4*(broad.g-.46)), wet_=smoothstep(.70,.34,p.y+.30*(far_.g-.4)+.5*torn), worn_=0.;
    vec4 at_[5]=vec4[5](vec4(3.4,1.75,3.6,.40),vec4(5.2,3.15,3.1,.34),vec4(18.3,1.75,2.2,.30),vec4(11.0,2.75,1.7,.22),vec4(16.6,3.05,1.3,.20));
    for(int i=0;i<5;i++){ vec4 g=at_[i]; vec2 d=p-g.xy; if(abs(d.x)>g.z*1.25) continue; d.y+=.10*d.x+.035*d.x*d.x; d/=g.zw; if(abs(d.y)>1.7) continue;
      float dry=smoothstep(.35,1.1,abs(d.x)), f_=1.-pow(abs(d.y),2.4)-pow(abs(d.x),3.)+(.5+1.6*dry)*(hwNoise(vec2(p.x*1.5+float(i)*7.,(p.y+.10*p.x)*23.))-.5)+.5*(far_.g-.5); worn_=max(worn_,smoothstep(-.05,.22+2.*px+.5*air.x,f_)*(1.-.45*dry)); }
    o*=mix(vec3(1.),mix(mix(vec3(.90,.94,1.01),vec3(1.20,1.105,.93),rise),mix(vec3(.88,.94,1.05),vec3(1.36,1.20,.96),rise),air.x)*mix(vec3(1.),vec3(.82,.90,.94),wet_)*mix(vec3(1.),mix(vec3(1.30,1.25,1.13),vec3(1.36,1.27,1.14),air.x),worn_*.35),bare*(1.-.6*away)); }
  if(dim>.01){float reach=.55*(broad.g-.46)+.62*(far_.r-.5)+.34*(far_.g-.5)+.22*(dab.r-.694)*mid+.9*torn,e=.008+1.5*px;vec3 grass=mix(mix(vec3(.88,1.17,.84),vec3(1.05,1.05,1.06),back),vec3(1.20,1.09,.92),air.x),sky_=vec3(.83,1.02,1.20);
    float g1=smoothstep(.95+e,.95-e,p.y-reach),g2=smoothstep(.52+e,.52-e,p.y-.55*reach),s1=smoothstep(2.9-e,2.9+e,p.y+1.1*reach),s2=smoothstep(4.7-e,4.7+e,p.y+1.3*reach);
    g1=mix(g1,smoothstep(2.0,.5,p.y-.5*reach),.15);s1=mix(s1,smoothstep(1.9,4.1,p.y+.5*reach),.15);
    vec3 wash=mix(vec3(1.),vec3(.996,.972,1.056),air.x)*mix(vec3(1.),grass/1.085,.40*g1+.34*g2)*mix(vec3(1.),sky_/.97,.42*s1+.34*s2);
    o*=mix(vec3(1.),wash,dim*(1.-away));
    float under=air.z+.30*(far_.r-.5)+.16*(far_.g-.5)+.25*torn+bare*(.44*(hwNoise(vec2(p.x*1.3,3.))-.5)+.22*(hwNoise(vec2(p.x*5.+p.y*2.,p.y*3.))-.5));o*=mix(vec3(1.),vec3(.80,.83,.93),dim*(.62*smoothstep(.78+e,.78-e,under)+.75*smoothstep(.30+e,.30-e,under))*(1.-away));}

  vec3 rim=smoothstep(vec3(.040),vec3(.0),abs(at-.522))-.9*smoothstep(vec3(.036),vec3(.0),abs(at-.480));
  o*=1.+dot(rim*found,vec3(.030,.022,.036))*fine;

  o*=mix(vec3(1.),mix(vec3(.945,.955,1.0),vec3(.962,.952,.958),lit),pulls*mix(1.,.55,aslant)*(.25+.75*found.y)*coat(run.g+.10*(run.a-.5),px/.058,.34))*mix(vec3(1.),mix(vec3(1.05,1.06,1.07),vec3(1.022,1.026,1.030),lit),pulls*(.25+.75*found.x)*coat(run.b+.10*(run.a-.5),px/.058,.22));

  vec2 to=normalize(sun+vec2(.001,.22));
  float turn_=gx.x*gy.y-gx.y*gy.x;turn_=abs(turn_)<1e-12?1e-12:turn_;vec2 slant=vec2(to.x*gy.y-to.y*gy.x,gx.x*to.y-gx.y*to.x)/turn_;
  {vec3 toward=dFdx(at)*slant.x+dFdy(at)*slant.y,band=1.-smoothstep(vec3(0.),vec3(max(.045,1.3*k)),abs(at-.5));
    float up=dot(band*clamp(toward*-.256,-1.,1.),vec3(.75,.8,.6)*found);o*=1.+clamp(up,-1.,1.)*mix(.08,up>0.?.13:.15,lit)*(1.-smoothstep(.003,.018,px));}

  float busy=mix(.22,.85,smoothstep(.35,.75,far_.g+.4*(far_.a-.5))*(1.-.8*smoothstep(.4,.7,far_.b)));
  vec3 d=dab.rgb+.08*hair*fine;float da=coat(d.r,kk,.52),db=coat(d.g,kk,.34),dc=coat(d.b,kk,.22);
  o*=mix(vec3(1.),mix(mix(vec3(.925,.930,.940),vec3(.976,.966,.960),lit),mix(vec3(1.035,1.035,1.045),vec3(1.012,1.014,1.016),lit),da)*mix(vec3(1.),mix(vec3(.915,.925,1.020),vec3(.972,.966,.992),lit),db)
    *mix(vec3(1.),mix(vec3(1.095,1.105,1.115),vec3(1.026,1.031,1.028),lit),dc),busy*mix(.85,1.,lit));

  o*=mix(vec3(1.),mix(vec3(.93,.89,1.02),vec3(1.035,1.020,1.0),da)*mix(vec3(1.),vec3(.86,.93,1.09),db)*mix(vec3(1.),vec3(1.10,1.06,1.04),dc),dim*mix(.24,.70,air.x)*smoothstep(.021,.009,px));

  o=mix(o,vec3(.948,.953,.975),.5*uCleanDay*lit);
  vec3 fell=dFdx(d)*slant.x+dFdy(d)*slant.y;
  if (px < .005) { float wide = max(.07, kk), up;
    if (few) up = dot((1. - smoothstep(vec3(0.), vec3(1.3 * wide), abs(d - .5))) * clamp(fell * -.035, -1., 1.), vec3(.6, .8, 1.));
    else { vec4 e = textureGrad(uWallTile, turned(p + to * max(.0035, 1.2 * px), aslant) + .21, sx, sy); up = dot(stands(d, wide) - stands(e.rgb + .08 * hair * fine, wide), vec3(.6, .8, 1.)); }
    o*=1.+clamp(up,-1.,1.)*mix(.085,up>0.?.10:.12,lit)*(.35+busy)*(1.-smoothstep(.0025,.005,px));}
  o*=1.+fine*(.050*hair+.024*(far_.a-.5));

  float close = smoothstep(.0028, .0011, px) * (few ? smoothstep(.08, .02, rain) : 1.);

  close *= 1. - back * (1. - .8 * smoothstep(.56, .74, broad.r) * smoothstep(1.9, .5, air.z + .8 * (far_.r - .5)));
  if (close > 0.) { vec4 t = textureLod(uWallTile, (aslant > .5 ? vec2(5. * p.x - .5 * p.y, .5 * p.x + 5. * p.y) : vec2(4. * p.x - 3. * p.y, 3. * p.x + 4. * p.y)) / 2.4 + .4, log2(max(px * float(textureSize(uWallTile, 0).x) / .48, 1.))); vec3 u = t.rgb + .16 * (t.a - .5); float q = px / .0139;
    vec3 touch=mix(mix(vec3(.942,.936,.918),vec3(.958,.940,.930),lit),vec3(1.016,1.020,1.022),coat(u.r,q,.52))*mix(vec3(1.),mix(vec3(.940,.935,1.010),vec3(.955,.945,.972),lit),coat(u.g,q,.34))
      *mix(vec3(1.),mix(vec3(1.070,1.082,1.100),vec3(1.050,1.058,1.052),lit),coat(u.b,q,.22));o*=mix(vec3(1.),touch*(1.+.07*(t.a-.5)),close*mix(1.+.5*busy,1.,lit));}

  if(runs_){

    float lot=.5+.28*sin(round_*53.+2.1*sin(round_*19.+1.))+.22*sin(round_*131.+1.7*sin(round_*41.)),gather=smoothstep(.52,.86,lot);
    float thread=run.a+.30*(run.r-.5)+.16*(lot-.5),len=rain-.62*(1.-gather)-.25*(1.-smoothstep(.3,.8,run.b)),wet=gather*smoothstep(.0,.55,len)*mix(smoothstep(.54,.74,thread),.30,smoothstep(.5,2.,px/.012));

    float hang=rain+.62*(lot-.62)+.34*(run.b-.30)+.30*(run.r-.5)+.26*(far_.r-.5)+.12*(run.a-.5),edge_=.016+px*2.+.16*(1.-rain);vec3 stain=mix(mix(vec3(.90,.92,.95),vec3(.935,.900,.880),lit),vec3(1.),.9*away);
    o*=mix(vec3(1.),stain,smoothstep(.46-edge_,.46+edge_,hang))*mix(vec3(1.),stain,smoothstep(.76-edge_,.76+edge_,hang))*(1.-.04*fine*smoothstep(.05,.0,abs(hang-.48)));
    o*=mix(vec3(1.),mix(vec3(.80,.84,.90),vec3(.830,.800,.790),lit),wet*(1.-.75*away)*(1.-aslant));}

  float climb=.28+.24*(far_.r-.5)+.20*(far_.g-.5)+.12*(dab.r-.5)+.04*hair,h=p.y-.04,soft=.006+px;
  float low=smoothstep(climb+soft,climb-soft,h),high=smoothstep(climb*1.55+.16+soft,climb*1.55+.16-soft,h+.06*(dab.g-.5));
  o*=mix(vec3(1.),mix(mix(mix(vec3(.88,.92,.90),vec3(.92,.90,.89),back),vec3(.84,.87,.96),air.w),vec3(.895,.842,.775),lit),high*(1.-.55*away))*mix(vec3(1.),mix(mix(mix(vec3(.80,.87,.80),vec3(.86,.83,.82),back),vec3(.77,.82,.94),air.w),vec3(.800,.760,.655),lit),low*(1.-.45*away));

  if(back>.01&&p.y<.75){
    float place=hwNoise(vec2(p.x*.75+3.,2.)),clump=.62*hwNoise(p*vec2(5.,7.)+11.)+.38*hwNoise(p*vec2(13.,17.)+5.),top=.17+.24*smoothstep(.38,.72,place)+.42*climbs*(.55+.45*hwNoise(vec2(p.y*3.,p.x*2.)));
    float in_=(top-p.y)/.20+1.35*(clump-.5)+.70*(dab.g-.424)+.60*hair*mid+climbs*max(climbs,0.)*smoothstep(.14,.36,p.y)*(1.5*hwNoise(vec2(p.x*27.+31.*p.y,p.y*5.-p.x*4.))+.9*hwNoise(vec2(p.x*61.+66.*p.y,p.y*9.-p.x*8.))+1.3*hwNoise(vec2(p.x*11.+3.,7.))-1.75-.6*smoothstep(.34,.58,p.y)),w_=.03+px/.10;
    float moss=smoothstep(-w_,w_,in_)*smoothstep(.60,.48,p.y+.12*(clump-.5)),deep=smoothstep(.34-w_,.34+w_,in_+.5*(dab.r-.694));
    o*=mix(vec3(1.),mix(vec3(.77,.92,.62),vec3(.54,.72,.42),deep)*(1.+.22*hair*mid),moss*back*.92);}

  float thin=coat(.55*worn+.45*dab.g+.30*hair-.22,px/.13,worn*.4)*mix(.55,1.,fine);o*=mix(vec3(1.),mix(vec3(.90,.88,.92),vec3(.935,.880,.845),lit),thin*.85);
  o*=1.-crack*vec3(.26,.30,.32);

  float rake=-dot((skin.rg-.5)/.9,mix(vec2(.06,.62),sun*1.35+vec2(0.,.30),lit));o*=1.+clamp(rake*mix(1.,2.8,even_*smoothstep(.011,.005,px)),-.30,.24)*mix(mix(.40,.72,lit),.45,close)*smoothstep(.012,.007,px);
  return o*mix(vec3(1.),vec3(1.,1.06,1.09),lit*away)/mix(vec3(.968,.989,1.066),vec3(.948,.953,.975),lit);
}
`;var we,ze=null;function qt(){if(we)return we;ze||=pt();for(let e of ze);return we}async function Xt(e){if(!we){ze||=pt();for(let t of ze)await e(t)}}function*pt(){let t=new Uint8Array(589824),a=2*Math.PI,n=366,i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,h=l=>Math.max(0,Math.min(255,Math.round(l*255))),f=Float32Array.from({length:96*384},i);for(let l=0;l<384;l++){l&&!(l%16)&&(yield);let M=l/384,L=a*M;for(let _=0;_<384;_++){let C=_/384,x=a*C,P=4*(l*384+_),p=(C-.32)*14,v=(M-.65)*18,u=p*p+v*v,T=(C-.78)*22,c=(M-.22)*27,d=T*T+c*c,S=v*Math.exp(-.27*u)*.067+c*Math.exp(-.29*d)*.044,H=L+S*6.28+.057*Math.sin(x+2*L)+.013*Math.sin(3*x-L),B=32*H+2.4*Math.cos(H*6+Math.sin(x))+.24*Math.sin(x*7+L*17),V=Math.min(u,d),G=Math.exp(-3.2*V),A=f[Math.floor((C*96+Math.sin(55*H)+1)%96)+96*(Math.floor(H*384/a+384)%384)],I=Math.pow(.5+.5*Math.sin(B),5);t[P]=h(.56+.14*Math.sin(H*9)+.08*Math.sin(B*.5)-.26*I+.18*Math.sin(21*V)*Math.exp(-V)-.52*G+.14*(i()-.5)),t[P+1]=h((A>.84?1:0)*i()),t[P+2]=h(.25+.17*Math.cos(L*13+x*3)+.16*Math.sin(B)+.29*A+.13*i()),t[P+3]=255}}let r=new Te(t,384,384);return r.wrapS=r.wrapT=Xe,r.generateMipmaps=!0,r.minFilter=Je,r.magFilter=Ye,r.needsUpdate=!0,we={value:r}}var Yt=`
uniform sampler2D uTimber;
vec3 timberFinish(vec3 base,vec2 metres,float paint){
  vec3 g=texture2D(uTimber,metres*vec2(.72,1.94)).rgb;
  float grain=(g.r-.49)*.96-(g.g-.08)*.49;
  vec3 oil=base*(1.+grain*vec3(.77,.91,1.06));
  vec3 exposed=vec3(.45,.252,.108)*(.68+.57*g.r);
  return mix(oil,exposed,paint*smoothstep(.69,.85,g.b));
}
`;var Qt=`
#ifndef SOFT_PIC
#define SOFT_PIC
vec4 softPic(sampler2D pic, vec2 uv, float blur) {
  vec2 n = vec2(textureSize(pic, 0)), a = dFdx(uv) * n, b = dFdy(uv) * n;
  float big = max(max(dot(a, a), dot(b, b)), 1e-9), d = a.x * b.y - a.y * b.x;
  return textureLod(pic, uv, .5 * log2(max(d * d / big, big / 64.)) + blur);
}
#endif
`;var Ne=[],ke=1,ht=.25,Ue=45,dt=110,Ie=[2.5,7],ea={desk:{bare:[9,24],kin:[.5,.3,22,66],rise:[62,98]},phone:{bare:[6,15],kin:[.4,.32,16,60],rise:[62,98]}},Z=null;function ta(e){Z=e,Oe++}function kt(e){if(!Z)return 1;let t=Math.min(1,Math.max(0,(e-Z[0])/(Z[1]-Z[0])));return t*t*(3-2*t)}var Le=0,Oe=0;function aa({near:e=1,far:t,from:a,to:n,feet:i=0}){ke=e,ht=t,Ue=a,dt=n,Le=i,Oe++}var oa="0,1,2,1,3,2,2,3,4,3,5,4,4,5,6,5,7,6",na=[0,1,2,1,3,2,2,3,6],ra=[2,3,6],Be={on:!0,eye:22,mirror:12};function xt(e){let t=Math.min(Math.max((e-Ue)/(dt-Ue),0),1),a=ke+(ht-ke)*t*t*(3-2*t);if(Le<=ke)return a;let n=Math.min(Math.max((e-Ie[0])/(Ie[1]-Ie[0]),0),1);return Le+(a-Le)*n*n*(3-2*n)}var ie={value:0};function Lt(e,t){let a=Math.min(1,Math.max(0,(t-2.6)/5.4));return e+(Math.min(e,.085)-e)*a*a*(3-2*a)}function Pt(e,t,a){let n=ie.value?Lt(t,e*ie.value):t;return a?Math.min(n,xt(e)):n}var Dt={on:!0},We=6,He=new WeakMap,vt=new WeakMap;function gt(e){let t=He.get(e);return t||(t=e.clone(),t.onBeforeCompile=e.onBeforeCompile,Object.prototype.hasOwnProperty.call(e,"customProgramCacheKey")&&(t.customProgramCacheKey=e.customProgramCacheKey),t.defines=Object.assign({},e.defines,{BLADE_FAR:""}),t.alphaToCoverage=!1,t.name=(e.name||"blade")+" far",He.set(e,t),vt.set(t,e)),t}var sa=e=>He.get(e)||vt.get(e)||null;function ia(){let e=new Set;for(let t of Ne){let a=t.near||t.mesh.material;e.add(a),e.add(gt(a))}return[...e]}function la(e,t,a,n,i=!1,h=0){if(ie.value=i&&h&&a?h/Math.max(2.8,e.projectionMatrix.elements[5]):0,!Ne.length)return;let f=n||!a&&t>=1,r=e.position.x,l=e.position.y,M=e.position.z,L=x=>({bare:Z&&a&&!i,set:Oe,cx:r,cy:l,cz:M,cap:t,lodOn:a,full:f,taper:ie.value,slim:x}),_=L(1/0),C=L(i?Be.mirror:Be.eye);for(let x of Ne){let{mesh:P,c:p}=x;x.near||(x.near=P.material);let v=i||a&&Z&&Z[0]>=We;if(!v){let T=Math.max(p.min[0]-r,0,r-p.max[0]),c=Math.max(p.min[1]-l,0,l-p.max[1]),d=Math.max(p.min[2]-M,0,M-p.max[2]);v=T*T+c*c+d*d>We*We}let u=gt(x.near);if(u.clippingPlanes!==x.near.clippingPlanes){let T=x.near.clippingPlanes?x.near:u;for(let c of[x.near,u])c.clippingPlanes=T.clippingPlanes,c.clipIntersection=T.clipIntersection,c.needsUpdate=!0}if(P.material=v&&Dt.on?u:x.near,p.cells?.groups.length>1){let T=Math.max(r-p.min[0],p.max[0]-r),c=Math.max(M-p.min[2],p.max[2]-M),d=a?Math.min(t,xt(Math.hypot(T,c))):t;x.width=d>=1?0:d>=.25?1:2}else x.width=0;x.pass=!p.slimEnd||n||!Be.on?_:C,P.geometry.setDrawRange(0,p.slimEnd?p.whole:1/0)}}var ca=(e,t)=>e===t||!!e&&e.set===t.set&&e.cx===t.cx&&e.cy===t.cy&&e.cz===t.cz&&e.cap===t.cap&&e.lodOn===t.lodOn&&e.full===t.full&&e.taper===t.taper&&e.slim===t.slim&&e.bare===t.bare,mt=new WeakMap,Q=new Float64Array(24),se={min:{x:0,y:0,z:0},max:{x:0,y:0,z:0}};function Ct(e){let t=mt.get(e);if(t)return t;t=new Float64Array(e.length*6+6);let a=e.length*6;return t.fill(1/0,a,a+3),t.fill(-1/0,a+3),e.forEach(({min:n,max:i},h)=>{[n.x,n.y,n.z,i.x,i.y,i.z].forEach((f,r)=>{t[h*6+r]=f,t[a+r]=r<3?Math.min(t[a+r],f):Math.max(t[a+r],f)})}),mt.set(e,t),t}function fa(e,t,a,n,i){let{cx:h,cy:f,cz:r,cap:l,lodOn:M,full:L,taper:_,slim:C,bare:x}=e.pass,{lodR1:P,lodEnd:p,slimEnd:v,whole:u,cells:{first:T}}=e.c,c=Ct(t),d=t.length*6,S=0,H=-1,B=0;if(i.count=0,a)for(let{normal:{x:A,y:I,z:F},constant:W}of a.planes){if(A*c[d+(A>0?3:0)]+I*c[d+(I>0?4:1)]+F*c[d+(F>0?5:2)]+W<0)return;A*c[d+(A>0?0:3)]+I*c[d+(I>0?1:4)]+F*c[d+(F>0?2:5)]+W>=1e-6||(Q[B]=A,Q[B+1]=I,Q[B+2]=F,Q[B+3]=W,B+=4)}n?.apart&&(se.min.x=c[d],se.min.y=c[d+1],se.min.z=c[d+2],se.max.x=c[d+3],se.max.y=c[d+4],se.max.z=c[d+5],n.apart(se)&&(n=null));let V=L?null:i.ends||=new Int32Array(T.length).fill(-1),G=ie.value;ie.value=_;e:for(let A=0;A+1<T.length;A++){let I=T[A],F=T[A+1];if(I===F)continue;let W=A*6,ee=c[W],me=c[W+1],le=c[W+2],Y=c[W+3],te=c[W+4],ce=c[W+5];for(let N=0;N<B;N+=4){let U=Q[N],j=Q[N+1],J=Q[N+2];if(U*(U>0?Y:ee)+j*(j>0?te:me)+J*(J>0?ce:le)+Q[N+3]<0)continue e}let $=Math.max(ee-h,0,h-Y),he=Math.max(le-r,0,r-ce),be=$*$+he*he;if(!L){let N=Pt(Math.sqrt(be),l,M);if(x){let U=Math.max(h-ee,Y-h),j=Math.max(r-le,ce-r);if(N*=kt(Math.sqrt(U*U+j*j)),N<=0)continue}if(N+=3e-5,N<1){let U=V[A];if(U>=I&&U<=F&&(U===I||P[U-1]<=N)&&(U===F||P[U]>N))F=U;else{let j=I;for(;j<F;){let J=j+F>>1;P[J]>N?F=J:j=J+1}V[A]=F}}if(I===F)continue}if(n&&n.hides(t[A]))continue;let E=Math.max(me-f,0,f-te),Me=C<1/0&&be+E*E>C*C,_e=Me?v:p,z=I?_e[I-1]:Me?u:0,fe=_e[F-1];z===H?i.counts[S-1]+=fe-z:(i.starts[S]=z*2,i.counts[S++]=fe-z),H=fe}ie.value=G,i.count=S}function ma(e,t){let a=[],n=new Set([t.materials.roofPaint1,t.materials.roofPaint2,t.materials.pier,t.materials.boat,t.materials.rope]);for(let i of e){let h=i.material?.name,f=i.geometry;if(!h||!f?.attributes.position)continue;let r;if(i.userData.treeBark||i.userData.treeCards)r=2.5;else if(i.name.includes(t.substrings.clothes))r=1.8;else if(n.has(h)||i.name.includes(t.substrings.bench))r=.45;else continue;!f.boundingBox&&f.attributes.position.array&&f.computeBoundingBox(),f.boundingBox&&a.push({mesh:i,drift:r})}return a}function ha(e){let t=new WeakMap,a=[],n=new ge;function i(r,l){let M=t.get(r);return M||(r.updateWorldMatrix(!0,!1),n.multiplyMatrices(e,r.matrixWorld),M=r.geometry.boundingBox.clone().applyMatrix4(n).expandByScalar(l),t.set(r,M)),M}function h(r){r.isolaOccluded!==!0&&(r.isolaOccluded=!0,a.push(r))}function f(){for(;a.length;)a.pop().isolaOccluded=!1}return{local:i,omit:h,end:f}}var xa=[.002,.006,.016];var It=2400,va={errors:[.002,.004,.008,.016],px:.55,ease:.75,keep:[.86,.74,.56,.45]},ga={px:.42};var Bt=new Set(["The tiles behind the stove","The cookware","The icebox and the hood","The range's top","The stove and its wood","The record player, the wireless, the records and the jars"]),yt=new Set(["The cookware","The range's top"]),Wt=e=>yt.has(e.name)?2:0;function ya(e,t,a=!1){let n=e.geometry,i=n?.attributes.position,h=t.clone().multiply(e.matrixWorld).elements;return!!(e.isMesh&&(!Bt.has(e.name)||a&&yt.has(e.name))&&n.index?.array&&n.index.count>=It*3&&i.array instanceof Float32Array&&!i.isInterleavedBufferAttribute&&n.drawRange.start===0&&n.drawRange.count===1/0&&[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1].every((f,r)=>Math.abs(h[r]-f)<1e-4)&&Object.values(n.attributes).every(f=>!f.isInterleavedBufferAttribute&&f.array instanceof Float32Array&&!f.normalized&&!f.isInstancedBufferAttribute))}var wa=e=>{let t=e.geometry;return{o:e,late:Wt(e),index:t.index.array.slice(),positions:t.attributes.position.array,attributes:Object.entries(t.attributes).filter(([a])=>a!=="position").map(([a,n])=>({name:a,size:n.itemSize,array:n.array}))}};function ba(e,t,a,{errors:n,ease:i,keep:h}={}){return new Promise((f,r)=>{if(!e.length)return f(0);let l=new Worker(t,{type:"module"}),M=0,L=()=>{let _=e[M];l.postMessage({grade:{index:_.index,positions:_.positions,attributes:_.attributes},errors:n,ease:i,keep:h,late:_.late}),_.index=_.positions=_.attributes=null};l.onerror=_=>{l.terminate(),r(_.error||new Error(_.message))},l.onmessage=({data:_})=>{a(e[M].o,_),++M<e.length?L():(l.terminate(),f(M))},L()})}export{At as a,Ft as b,Ot as c,St as d,$t as e,Kt as f,qt as g,Xt as h,Yt as i,Qt as j,Ne as k,Ie as l,ea as m,ta as n,aa as o,oa as p,na as q,ra as r,Be as s,ie as t,sa as u,ia as v,la as w,ca as x,fa as y,ma as z,ha as A,xa as B,va as C,ga as D,ya as E,wa as F,ba as G};
