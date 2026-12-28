import{a as Re,b as Le,f as ne}from"./chunk-3U6JVE7L.js";import{a as De}from"./chunk-B3OIH7K6.js";import{C as Se,Da as de,Eb as Ae,Fa as ae,Ia as Te,Ja as se,Tb as re,ba as ke,f as me,ja as be,pa as _e,ta as Ee,w as ve,x as we,zb as Me}from"./chunk-ZGNZQBAB.js";var $e=`
uniform vec3 uVisibleSun;
uniform float uVisibleSunOn;
vec3 paintedSun(vec3 direction, vec3 sky, float shift) {
 vec3 ray=normalize(direction), sun=normalize(uVisibleSun);
 float r=length(ray-sun);
 float aa=clamp(.74*fwidth(r),.00048,.005);
 if (r>.69 || uVisibleSunOn<.5) return sky;
 float clearSky=smoothstep(.018,.152,sky.b-sky.r)
               *smoothstep(.89,1.13,sky.b/max(sky.g,.001));
 float edge=1.-smoothstep(.0184-aa,.0184+aa,r);
 float halo=.19*exp(-r*r/.0048)+.25*exp(-r*r/.00105)+.046*exp(-r*r/.033);
 float elev=sun.y-ray.y;


 float beside=dot(ray,normalize(vec3(sun.z,0.,-sun.x)))+.03*sin(ray.y*17.+shift*40.), low=smoothstep(-.10,.24,elev);
 float air=exp(-beside*beside/mix(.018,.115,low)-elev*elev/mix(.012,.085,step(0.,elev)))*(.90+.10*sin(ray.y*52.+3.*beside))*smoothstep(.0,.05,ray.y);
 vec3 ivory=vec3(1.,.938,.721)-smoothstep(.011,.019,r)*vec3(.025,.073,.133);
 vec3 wash=mix(sky,ivory,edge*clearSky);
 wash+=vec3(1.,.735,.43)*halo*clearSky*(1.-.79*edge);
 wash=mix(wash,mix(vec3(.98,.90,.70),vec3(1.,.80,.49),smoothstep(.05,.30,r)),(cameraPosition.y<0.?.025:.25+.13*exp(-r*r/.011))*air*(.16+.84*clearSky)*(1.-edge));
 return mix(sky,wash,uVisibleSunOn);
}
`;var We=e=>fetch(e).then(c=>c.ok?c.arrayBuffer():null).catch(()=>null),Be=(e,c)=>Re(async()=>{let m=await fetch(`./${e}?v=${c}`);if(!m.ok)throw new Error(`${e} ${m.status}`);return m.arrayBuffer()},e,Le).catch(()=>null),mt=e=>({crown:Be("crown.bin",e),foot:Be("tree-foot.bin",e)}),vt=()=>[fetch("./basis/basis_transcoder.js").then(e=>e.ok?e.text():null).catch(()=>null),We("./basis/basis_transcoder.wasm")];function ze(e,c){let m=!1,o=null,p=ne(new re,(e?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+c,"the sky",()=>{m=!0,o?.(p)});return{map:p,phone:e,here(v){m?v(p):o=v}}}var ee={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var qe=1.5,He=[378,137],Ce=[.85,.15],Ye=2.35,Ve=[150,118,176],je=[31,47,71],ce=e=>e.toFixed(5),Ke="float skyRate(float v){ float r = "+ce(ee.rateStops[0][1])+`;
`+ee.rateStops.slice(1).map(([e,c],m)=>{let[o]=ee.rateStops[m];return` r = mix(r, ${ce(c)}, clamp((v - ${ce(o)}) / ${ce(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,Xe=`uniform float uSkyShift, uSkyNear;
`+Ke+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,Je=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,ie=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],Pe=e=>`vec3(${[e>>16,e>>8&255,e&255].map(c=>c.toFixed(1)).join(",")})`,Ze=[[44,.84,.2,1.15,.52,.105,.62],[-70,.76,-.16,-1.25,.46,.095,.5],[168,.84,.18,1.2,.44,.09,.5]],Z=e=>e.toFixed(4),Qe=Ze.map(([e,c,m,o,p,v,h])=>{let M=e*Math.PI/180,f=[Math.cos(M),Math.sin(M)],u=Math.abs(o),S=Math.sign(o),l=[Math.cos(M+m),Math.sin(M+m)];return{at:[f[0]*c-S*l[0]*u,f[1]*c-S*l[1]*u],R:u,out:l.map(y=>y*S),half:p/u,wide:v,strong:h}}),et=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
void wisp(vec2 p, vec2 at, float R, vec2 way, float part, float wide, float strong, inout float body, inout vec2 on){
  vec2 v = p - at; float r = length(v), a = atan(way.x * v.y - way.y * v.x, dot(way, v)) / part, k = max(0., 1. - a * a);
  float w = wide * (.50 + .32 * (a + 1.)), soft = textureLod(uAirTile, p * .37 + at, 4.).g - .5, s = (r - R + .030 * sin(a * 2.3 + 1.1) + .16 * soft) / w, b = strong * k * k * exp(-s * s);
  if(b > body){ body = b; on = vec2(a * part * R * .42, (r - R) * .85 + .10 * a * a) + at; }
}
vec3 highSky(vec3 c){
  vec3 d = normalize(vDomeDirection); float up = smoothstep(.36, .60, d.y);
  vec2 q = d.xz / (max(d.y, 0.) + .22); q = vec2(.891 * q.x + .454 * q.y, .891 * q.y - .454 * q.x);
  vec3 wide = texture2D(uAirTile, q * .29 + vec2(.13 + uAirDrift, .37)).rgb, near_ = texture2D(uAirTile, q * .83 + vec2(.61 + uAirDrift * 1.7, .08)).rgb;
  float stroke = (wide.g - .5) * 1.3 + (near_.g - .5) * .9, sun = smoothstep(.1, .95, dot(d, uVisibleSun));
  vec3 tone = up * stroke * vec3(.30, .17, .10);
  float fine = texture2D(uAirTile, q * vec2(1.3, 2.1) + vec2(.27 + uAirDrift * 1.7, .44)).g;
  float ice = up * clamp(wide.r * smoothstep(.22, .78, .55 * near_.g + .45 * fine) * 1.25 + .10 * wide.b, 0., 1.);
  float aside = 1. - smoothstep(.09, .64, dot(d.xz / max(length(d.xz), 1e-4), vec2(-.0872, -.9962))), over = max(smoothstep(.54, .68, d.y), aside * smoothstep(.36, .50, d.y));
  if(over > 0.){
    vec2 p = d.xz / max(length(d.xz), 1e-4) * acos(min(d.y, 1.)); float body = 0.; vec2 on = p;
${Qe.map(e=>`    wisp(p, vec2(${e.at.map(Z)}), ${Z(e.R)}, vec2(${e.out.map(Z)}), ${Z(e.half)}, ${Z(e.wide)}, ${Z(e.strong)}, body, on);`).join(`
`)}
    tone = mix(tone, (textureLod(uAirTile, p * .19 + vec2(.13 + uAirDrift, .37), 4.).g - .5) * 1.1 * vec3(.30, .17, .10), over);
    ice = mix(ice, body * (.55 + .80 * smoothstep(.25, .80, textureLod(uAirTile, on + vec2(uAirDrift * 1.7, .44), 1.5).g)), over);
  }
  c *= 1. + tone;
  return c + ice * mix(vec3(62., 62., 46.), vec3(96., 76., 48.), sun);
}
`,tt=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${Pe(ie[0][1])};
  ${ie.slice(1).map(([e,c],m)=>`c = mix(c, ${Pe(c)}, clamp((t - ${ie[m][0].toFixed(2)}) / ${(e-ie[m][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,le=[.16,.72],xe=(()=>{let c=1867.5*Math.tan(-12.196*Math.PI/180);return{r:2500,foot:c,high:2500*.747*Math.tan(28.74*Math.PI/180)-c,shore:.717,drawn:1.22}})();function bt({scene:e,build:c,plate:m=null,phone:o=!1,halve:p,visibleSun:v,visibleSunOn:h,billow:M=!0,still:f=!1}){let u=new se(new Ae(2900,48,32),new de({side:me,fog:!1,depthWrite:!1}));u.material.defines={USE_UV:""};let S={value:0};u.material.onBeforeCompile=r=>{r.uniforms.uAirTile=De.air,r.uniforms.uAirDrift=S,r.uniforms.uVisibleSun=v,r.vertexShader=`varying vec3 vDomeDirection;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),r.fragmentShader=et+tt+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},u.material.customProgramCacheKey=()=>"sky-dome",u.renderOrder=2,e.add(u);let l=r=>{p&&!o&&p(r),t.visible=!0},y=m?.phone===o?m:ze(o,c),_=y.map;o&&(_.userData.halved=!0),_.colorSpace=ke,_.wrapS=ve;let A={value:0},w={value:0},D={value:new _e},I={value:0},$={value:new Ee},R=null;M&&(R=ne(new re,"./sky_billow.png?v="+c,"the clouds' slow life"),R.wrapS=ve,R.wrapT=we,R.minFilter=Se,R.generateMipmaps=!1);let z=xe.r,U=xe.high,L=r=>new de({map:_,side:me,fog:!1,depthWrite:!1,transparent:r}),H=L(!0),B=L(!1);H.onBeforeCompile=B.onBeforeCompile=r=>{r.uniforms.uVisibleSun=v,r.uniforms.uVisibleSunOn=h,r.uniforms.uSkyShift=A,r.uniforms.uSkyNear=w,r.uniforms.uSkyHeads=D,R&&(r.uniforms.uSkyBillow=$,r.uniforms.uSkyBillowMap={value:R}),r.vertexShader=`varying vec3 vSkyDirection;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),r.fragmentShader=$e+`varying vec3 vSkyDirection; uniform vec4 uSkyHeads;
`+Xe+Je+(R?`#define SKY_BILLOW
uniform vec3 uSkyBillow; uniform sampler2D uSkyBillowMap;
`:"")+r.fragmentShader,r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`{ float hv = 0.717; float v = vMapUv.y;
         float vv = v < hv ? v : hv + (v - hv) / 1.22;
         vec2 suv = skySway(vec2(vMapUv.x, vv));
#ifdef SKY_BILLOW
         vec4 bA = texture2D(uSkyBillowMap, suv), bB = texture2D(uSkyBillowMap, suv + vec2(0.5, 0.0));
         vec2 bd = (bA.rg * 2.0 - 1.0) * uSkyBillow.x + (bA.ba * 2.0 - 1.0) * uSkyBillow.y + (bB.rg * 2.0 - 1.0) * uSkyBillow.z;
         suv += bd * vec2(1.0 / 8192.0, -1.0 / 1024.0);
#endif


         float bank=smoothstep(.30,.37,vv)*(1.-smoothstep(.50,.65,vv));
         float scallop=sin(94.25*suv.x+uSkyShift*15.)+.48*sin(175.93*suv.x-uSkyShift*48.);
         suv.y+=bank*.0027*scallop;


         if(uSkyHeads.w>0.){ float at_=fract(suv.x); vec3 far_=(vec3(.715,.630,.585)-at_), k_=1.-smoothstep(vec3(.55),vec3(1.),abs(far_)/vec3(.034,.022,.034)); float up_=max(suv.y-.352,0.), g=dot(k_,uSkyHeads.xyz)*(1.-smoothstep(.20,.36,up_));
           suv.y-=up_*g; suv.x+=dot(k_*far_,uSkyHeads.xyz)*.55*smoothstep(0.,.10,up_); }
         vec4 sampledDiffuseColor = texture2D(map,suv);


         vec3 c=sampledDiffuseColor.rgb;
         vec3 soft=texture2D(map,suv,1.55).rgb;
         float clouds=smoothstep(-.25,.06,c.r-c.b)*smoothstep(.27,.37,vv);
         c+=clamp(c-soft,-.085,.085)*.62*clouds;
         sampledDiffuseColor.rgb=paintedSun(vSkyDirection,cloudWash(skyJoin(c,suv),vv),uSkyShift);
         diffuseColor *= sampledDiffuseColor; }`),r.fragmentShader=r.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(${le[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${le[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let k=new se(new Me(z,z,U,96,3,!0),H),C=k.geometry,t=new se(C.clone(),B);for(let r of[C,t.geometry]){let{position:K,uv:O}=r.attributes,G=97,V=[];[le[1],le[0]].forEach((X,q)=>{for(let Y=(q+1)*G;Y<(q+2)*G;Y++)K.setY(Y,(X-.5)*U),O.setY(Y,X)});for(let X of r===C?[0,2]:[1])for(let q=0;q<G-1;q++){let Y=X*G+q,ue=Y+G;V.push(Y,ue,Y+1,ue,ue+1,Y+1)}r.setIndex(V)}t.renderOrder=3,t.visible=!!_.version,k.add(t),y.here(l),k.position.y=xe.foot+U/2,k.renderOrder=-2,k.onBeforeRender=t.onBeforeRender=(r,K,O)=>{let G=O.matrixWorld.elements;w.value=1-be.smoothstep(Math.hypot(G[12]-14,G[14]),45,100)},e.add(k);let a=u.geometry.index.array,n=u.geometry.parameters.widthSegments*6,d=13.5*n,E=a.slice(d,d+2*n);a.copyWithin(d,d+2*n),a.set(E.subarray(n),a.length-2*n),a.set(E.subarray(0,n),a.length-n),u.material.onBeforeRender=(r,K,O,G)=>{let V=O.matrixWorld.elements,X=0;if(_.version&&k.visible&&H.visible&&H.opacity===1&&k.layers.test(O.layers)&&O.isPerspectiveCamera&&O.near<5&&V[12]**2+V[14]**2<1e6&&V[13]>-100&&V[13]<500){let q=O.projectionMatrix.elements;X=V[13]<0||q[2]||q[6]?1:2}G.setDrawRange(0,G.index.count-n*X)};let x=0,i=Math.PI*2,T=Ye*ee.billowPeak/Math.sqrt(1.5);function g(r){x=r;let K=Ce[0]*Math.sin(i*x/He[0])+Ce[1]*Math.sin(i*x/He[1]);A.value=qe/360*K,S.value=x/9e3,$.value.set(...je.map(O=>T*Math.sin(i*x/O)))}let b=!1,F=0;function J(r){if(!I.value){D.value.w=F=0;return}F+=r,D.value.set(...Ve.map(K=>I.value*.095*(.5-.5*Math.cos(i*F/K))),I.value)}function fe(r){f||(b||g(x+r),J(r))}return{hold(r){b=r},airDrift:S,panoTex:_,billowTex:R,dome:u,band:k,mid:t,shift:A,near:w,grown:I,update:fe,setTime:g,get t(){return x},set still(r){f=r}}}var{sin:he,cos:ye,PI:ot,floor:pe}=Math,at=[[-1.7015,-3.519],[5.169,-3.519]],Ie=.212,st=(e,c,m)=>{let o=Math.imul(e,374761393)^Math.imul(c,668265263)^Math.imul(m,1440662683);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},ge=(e,c,m)=>{let o=pe(e),p=pe(c),v=pe(m),h=l=>l*l*(3-2*l),M=h(e-o),f=h(c-p),u=h(m-v),S=0;for(let l=0;l<8;l++)S+=st(o+(l&1),p+(l>>1&1),v+(l>>2))*(l&1?M:1-M)*(l&2?f:1-f)*(l&4?u:1-u);return S-.5},Fe=[[7.72,.36,.026,.01],[7.98,.36,.03,.014],[8.16,.36,.026,.015],[8.34,.36,.034,.016],[8.52,.36,.028,.015],[8.7,.36,.036,.014],[8.86,.36,.03,.011],[8.975,.36,.03,.007],[9.012,.364,.03,.005],[9.04,.381,.03,.006],[9.062,.388,.03,.007],[9.105,.39,.032,.008],[9.143,.388,.032,.006],[9.158,.4,.034,.005],[9.17,.416,.036,.006],[9.205,.42,.04,.01],[9.234,.416,.044,.011],[9.249,.402,.05,.01],[9.258,.35,.06,.009],[9.266,.285,.05,.008],[9.266,.232,.024,.004],[9.256,Ie,.012,0],[9.12,Ie,.012,0]];function Tt(e=!1){let c=e?2:5,m=e?2:3,o=e?Fe.filter((S,l)=>![1,3,5,8,10,11,13,19].includes(l)):Fe,p=4*(c+m),v=[],h=[],M=[];at.forEach(([S,l],y)=>{let _=v.length/3,A=y?-.01:.012;o.forEach(([w,D,I,$],R)=>{for(let z=0;z<=p;z++){let U=pe(z%p/(c+m)),L=z%p%(c+m),H=D-I,B,k;if(L<c)B=D,k=-H+2*H*L/c;else{let T=(L-c)/m*ot/2;B=H+I*ye(T),k=H+I*he(T)}let[C,t]=[[B,k],[-k,B],[-B,-k],[k,-B]][U],a=w>9.15,n=L>=c||L===0?.55:1,d=1+$*(1.5*ge(C*3.1+7*y,w*2.3,t*3.1+5)+1*ge(C*9+3,w*7,t*9+11*y))/D*n,E=a?(.008*C/D*(y?1:-1)+.005*t/D)*(D>.3?1:Math.max(0,(D-.215)/.085))*(w>9.2?1:.55)+(D>.25?.01*ge(C*6,3+y,t*6)-.004:0):0,x=A*(a?-1.3:1);if(C*=d,t*=d,v.push(S+C*ye(x)-t*he(x),w+E,l+t*ye(x)+C*he(x)),h.push(.13+.37*y+(U%2?.22:0)+.24*k,.1+.4*(w-7.7)),!R||z===p)continue;let i=_+R*(p+1)+z;M.push(i-p-1,i,i+1,i-p-1,i+1,i-p)}})});let f=new Te;f.setAttribute("position",new ae(new Float32Array(v),3)),f.setAttribute("uv",new ae(new Float32Array(h),2)),f.setIndex(M),f.computeVertexNormals();let u=f.attributes.normal;for(let S=0;S<u.count;S+=p+1){let l=S,y=S+p,_=[u.getX(l)+u.getX(y),u.getY(l)+u.getY(y),u.getZ(l)+u.getZ(y)],A=Math.hypot(..._)||1;for(let w of[l,y])u.setXYZ(w,_[0]/A,_[1]/A,_[2]/A)}return f.setAttribute("color",new ae(new Uint8Array(u.count*4).fill(255),4,!0)),f.computeBoundingBox(),f.computeBoundingSphere(),f}var Mt=`
uniform sampler2D uTrowelTile, uStackTile; uniform float uTrowelOn;
float stackCoat(float f, float px, float mean) { float w = clamp(.75 * px / .0766, .004, .6); return mix(smoothstep(.5 - w, .5 + w, f), mean, smoothstep(.10, .45, w)); }
vec3 stackLime(vec3 p, vec3 n, vec3 key, float lit, float far) {
  float second = step(1.7, p.x); vec2 d = p.xz - vec2(mix(-1.7015, 5.169, second), -3.519); float top = smoothstep(.55, .85, n.y), wide = max(abs(d.x), abs(d.y)); vec3 flue = mix(vec3(.15, .13, .125), vec3(1.), smoothstep(.214, .236, wide));
  float on = uTrowelOn * (1. - smoothstep(17., 32., far)); if (on <= 0.) return flue;
  float least = min(abs(d.x), abs(d.y)), face = step(abs(d.x), abs(d.y));
  vec2 at = mix(vec2(mix(d.y, d.x + 1.3, face) + 2.7 * second, p.y), d + 4.1, step(.5, top)); vec4 w = texture2D(uTrowelTile, at / 1.7);
  vec3 c = vec3(1. + clamp(-dot((w.rg - .5) * 2.2, mix(vec2(.2, .7), vec2(.55, .55), lit)), -.24, .22) + .30 * (w.b - .5) + .24 * (w.a - .5)); c *= mix(vec3(.97, .99, 1.05), vec3(1.03, 1.005, .95), w.b);

  float px = max(length(dFdx(p)), length(dFdy(p))); vec4 t = textureGrad(uStackTile, at / 2.6 + .37, clamp(dFdx(at), -px, px) / 2.6, clamp(dFdy(at), -px, px) / 2.6); vec3 f = t.rgb + .18 * (t.a - .5) * smoothstep(.008, .002, px);
  c *= mix(vec3(.78, .76, .88), vec3(1.12, 1.08, .97), stackCoat(f.r, px, .52)) * mix(vec3(1.), vec3(.76, .75, .93), .8 * stackCoat(f.g, px, .34)) * mix(vec3(1.), vec3(1.28, 1.26, 1.18), stackCoat(f.b, px, .22)) / vec3(.946, .909, .946);
  { float drop = (9.02 - p.y) + .50 * (t.r - .6) + .34 * (t.g - .42), w_ = .012 + 1.5 * px; c *= mix(vec3(1.), vec3(.72, .69, .74), (1. - top) * (.75 * smoothstep(.20 + w_, .20 - w_, drop) + .5 * smoothstep(.46 + w_, .46 - w_, drop))); }
  float edge = smoothstep(.055, .012, wide - least) * (1. - top), rub = smoothstep(.34, .70, .55 * w.b + .45 * hwNoise(vec2(p.y * 6.3, 3. * second + sign(d.x) + 2. * sign(d.y)))); c *= 1. + .20 * edge * rub;
  float run = .6 * hwNoise(vec2(at.x * 13. + .5 * sin(p.y * 5. + at.x * 3.), 2. + p.y * .6)) + .4 * hwNoise(vec2(at.x * 41., p.y * 1.7)), stain = smoothstep(.50, .82, run) * smoothstep(8.10 + .7 * hwNoise(vec2(at.x * 9., 9.)), 9.05, p.y) * (1. - top);
  c *= mix(vec3(1.), vec3(.60, .575, .56), .62 * stain); { float w_ = .010 + 1.1 * px, foot = 8.90 + .10 * (t.r - .6) + .05 * (t.g - .42); c *= mix(vec3(1.13, 1.10, 1.06), vec3(.47, .42, .47), (1. - top) * step(p.y, 9.05) * smoothstep(foot - w_, foot + w_, p.y)); }
  float mouth = 1. - smoothstep(.235, .40, wide + .07 * (hwNoise(d * 17. + 5.) - .5)); c *= mix(vec3(1.), vec3(.40, .375, .37), .80 * mouth * top);
  float rain = smoothstep(.55, .9, hwNoise(vec2(at.x * 4.1 + 7., p.y * .8))) * (1. - smoothstep(8.0, 8.7, p.y)); c *= mix(vec3(1.), vec3(1.08, 1.065, 1.03), rain * (1. - top));
  return mix(vec3(1.), c, on) * flue;
}
`;var Ne=[4.6655,-1.6345],rt=.857,Oe=.099,nt=1.277,Dt=-7.8845,Q=[.19,1.071],Rt=e=>2.815+.011*Math.sin(6*e),Lt=(e,c)=>[.0035*Math.sin((c*13+e)*4),.0045*Math.sin((c*13+e)*7)],N=e=>e.toFixed(4),$t=`
vec3 shutterPaint(vec3 c, vec3 p, vec3 n){
  if(p.z<-7.9207) return c;
  float cx=p.x>1.5?${N(Ne[0])}:${N(Ne[1])}, left=p.x>cx?1.:-1., centre=cx+left*${N(rt)}, v=p.y-2.815-.011*sin(6.*centre);
  bool batten=p.z<-7.8885; float at=(p.x-centre)/${N(Oe)}+2.5, i=batten?9.+step(.6,v):floor(at), id=fract(sin(i*12.989+centre*7.31)*4375.85), id2=fract(id*37.7);
  vec2 g=batten?vec2(p.x,p.y):vec2(p.y,p.x), s=vec2(.52,1.9), gx=dFdx(g), gy=dFdy(g); float px=max(length(dFdx(p)),length(dFdy(p)));
  vec4 t=textureGrad(uWoodTile,g*s+vec2(id*.71,id2),gx*s,gy*s); float hair=t.a-.5, fine=1.-smoothstep(.0012,.0050,px), k=px/.0195;

  c*=mix(vec3(.93,.98,1.04),vec3(1.07,1.03,.93),id);
  c*=mix(vec3(.86,.88,.92),vec3(1.06,1.05,1.02),woodCoat(t.r+.24*hair*fine,k,.52)); c*=mix(vec3(1.),vec3(.80,.85,.90),woodCoat(t.g+.24*hair*fine,k,.34)*.8); c*=mix(vec3(1.),vec3(1.20,1.19,1.12),woodCoat(t.b+.24*hair*fine,k,.22)*.75);
  c*=1.+.20*hair*fine;
  vec3 bare=mix(vec3(.335,.285,.215),vec3(.42,.345,.245),t.r)*(.92+.16*id2)*(1.+.55*hair*fine); bare=mix(bare,c,.36);
  float w=.0010+.8*px;
  if(batten){ float worn=.0015+.007*(t.g-.42)-min(.5*.50-abs(p.x-centre),.0395-abs(v-(v>.6?${N(Q[1])}:${N(Q[0])}))); return mix(c,bare,smoothstep(-w,w,worn)*.85); }
  float u=(fract(at)-.5)*${N(Oe)}, foot=v, head=${N(nt)}-v, end_=min(foot,head), low=step(foot,head), deep_=mix(id,id2,low);

  float tongue=(.0025+.015*deep_*deep_)*(.65+.7*t.r)+.006*(t.a-.5)*fine-end_, edge_=.0485-abs(u), nick=.024*(t.b-.56)+.005*(id2-.5)-edge_, gone=max(tongue,nick);
  c=mix(c,bare,smoothstep(-w,w,gone)); c*=1.-.30*fine*smoothstep(.0045,.0,abs(gone+.0030));

  c*=1.-.60*(1.-smoothstep(.0010,.0030+px,edge_))/(1.+px*180.); c*=1.+.20*smoothstep(.0012,.0,abs(edge_-.0065)-.0012)*step(px,.006)*step(u,0.);
  float under=min(v<${N(Q[0])}?${N(Q[0]-.0395)}-v:9.,v<${N(Q[1])}?${N(Q[1]-.0395)}-v:9.); c*=mix(vec3(1.),vec3(.55,.60,.72),step(0.,under)*smoothstep(w,-w,under-.016-.012*t.r));
  return abs(n.y)>.7?bare*.72:c; }
`;var te=[2.377,1.745,-8.098],ct=e=>e.toFixed(3),zt=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${te.map(ct).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{sin:W,cos:P,PI:j,min:it}=Math,lt=2*j,s=.235,Ge=.1,Pt={front:{x:1.119,y:1.335,z:.978,wall:.76},rear:{x:te[0],y:te[1]-Ge,z:te[2],wall:-7.785}};function It(e,c,m,o){let{x:p,y:v,z:h}=c,M=Math.abs(c.z-c.wall),f={iron:3,dark:7,lamp:8,copper:9},u=(t,a,n)=>[p+t,v+a,c.wall+m*n],S=t=>t.map(a=>u(...a)),l=(t,a)=>{let n=e.index.length,d=[],E=e.put;e.put=(i,...T)=>{let g=E(i,...T);return d[g]=i,g},a(),e.put=E;let x=0;for(let i=n;i<e.index.length;i+=3){let[T,g,b]=[0,1,2].map(F=>d[e.index[i+F]].map((J,fe)=>J-t[fe]));x+=T[0]*(g[1]*b[2]-g[2]*b[1])+T[1]*(g[2]*b[0]-g[0]*b[2])+T[2]*(g[0]*b[1]-g[1]*b[0])}if(x<0)for(let i=n;i<e.index.length;i+=3){let T=e.index[i+1];e.index[i+1]=e.index[i+2],e.index[i+2]=T}},y=(t,a,n=!1)=>l([p,v+(t[0][0]+t.at(-1)[0])/2,h],()=>{for(let d=0;d<6;d++)e.net(t.length-1,1,(E,x,i,T)=>{let g=(d+i)*j/3,[b,F]=t[T];e.put([p+F*P(g),v+b,h+F*W(g)],n?E*2-1:F*E,n?b/s:b,a)})}),_=(t,a,n)=>l([p,v+t[0][0],h],()=>e.turned([p,v,h],[0,1,0],t,a,n)),A=t=>.074+.029*t/s;e.id=80,y([[0,A(0)-.004],[s,A(s)-.004]],f.lamp,!0),e.id=81,y(o?[[-.05,.01],[-.046,.03],[-.031,.05],[-.017,.08],[-.007,.087],[.003,.087],[.004,.066]]:[[-.05,.01],[-.017,.08],[.003,.087],[.004,.066]],f.iron),o&&_([[-.086,0],[-.083,.0065],[-.075,.0098],[-.067,.0065],[-.062,.005],[-.05,.014]],f.iron,9);for(let t=0;t<6;t++){let a=t*j/3,n=d=>[p+A(d)*P(a),v+d,h+A(d)*W(a)];l([p+.09*P(a),v+s/2,h+.09*W(a)],()=>e.cord([n(-.004),n(s+.002)],o?.0066:.006,f.iron,o?6:3,null,[P(a),0,W(a)]))}if(o){let t=s*.7,a=A(t);y([[t-.0042,a-.01],[t-.0042,a+.0022],[t+.0042,a+.0028],[t+.0042,a-.01]],f.iron)}if(y([[s-.005,.092],[s-.005,.112],[s+.01,.112]],f.iron),e.id=82,y(o?[[s+.012,.1],[s+.004,.134],[s+.01,.135],[s+.023,.113],[s+.041,.083],[s+.06,.057],[s+.08,.043],[s+.082,.02]]:[[s+.004,.134],[s+.041,.083],[s+.08,.043]],f.copper),e.id=83,_([[s+.076,.03],[s+.108,.03]],f.dark,o?10:6),o)for(let t=0;t<6;t++){let a=(t+.5)*j/3,n=.034;l([p+n*P(a),v+s+.09,h+n*W(a)],()=>e.cord([[p+n*P(a),v+s+.074,h+n*W(a)],[p+n*P(a),v+s+.108,h+n*W(a)]],.005,f.copper,4,null,[P(a),0,W(a)]))}e.id=84,y([[s+.104,.03],[s+.102,.053],[s+.107,.054],[s+.12,.035],[s+.133,.015],[s+.139,.008]],f.copper),o&&_([[s+.134,.008],[s+.141,.0125],[s+.149,.0125],[s+.156,.006],[s+.158,.004],[s+.16,0]],f.copper,10),e.id=85;let w=s+.222,D=(t,a,n)=>Array.from({length:o?15:7},(d,E,x=o?14:6)=>{let i=E/x*lt;return[p+(n?t*P(i):0),a+t*W(i),h+(n?0:t*P(i))]});l([p,v+s+.172,h],()=>e.cord(D(.0165,v+s+.173,!0),.0032,f.iron,o?6:3,null,[0,.01,1])),o&&l([p,v+s+.2,h],()=>e.cord(D(.015,v+s+.2005,!1),.0032,f.iron,6,null,[1,.01,0]));let I=w-.07,$=[[-.15,8e-4],[-.141,.0085],[-.126,.0165],[-.11,.015],[-.098,.0085],[-.09,.01],[-.078,.0205],[.078,.0205],[.09,.01],[.098,.0085],[.11,.015],[.126,.0165],[.141,.0085],[.15,8e-4]],R=o?$:[$[0],$[2],$[4],$[6],$[7],$[9],$[11],$[13]];if(e.id=86,l(u(0,I,-.004),()=>{for(let t=0;t<(o?4:1);t++)e.net(R.length-1,1,(a,n,d,E)=>{let[x,i]=R[E],T=it(.004,i*.45),g=.0085,b=o?[[-i,-.004],[-i+T,g],[0,g+(Math.abs(x)>.1?.0034:6e-4)],[i-T,g],[i,-.004]][t+d]:[d?i:-i,g];e.put(u(b[0],I+x,b[1]),b[0],x,f.iron)})}),o)for(let t of[-.05,.05]){let a=u(0,I+t,.008);l(a,()=>e.turned(a,[0,0,m],[[0,.0098],[.002,.0098],[.0025,.008],[.0062,.007],[.0085,.004],[.0092,0]],f.copper,9))}let z=(t,a,n,d,E,x,i)=>Array.from({length:i+1},(T,g)=>{let b=g/i,F=E+x*b,J=n+(d-n)*b**.8;return[0,a+J*W(F),t+J*P(F)]}),U=(t,a)=>{let n=S(t),d=n[n.length>>1];l(d,()=>e.cord(n,a,f.iron,o?6:3,o?E=>1+.1*P(4*E):null,[1,0,0]))};e.id=87,U([[0,w,.004],[0,w,M*.5],[0,w,M-.004],...z(M+.004,w+.031,.031,.007,-j/2,o?8.4:5,o?22:6)],t=>.0078-.0036*t);let L=.02,H=w-.15,B=M*.66-L,k=.137,C=Array.from({length:o?11:4},(t,a,n=o?10:3)=>{let d=a/n*j/2;return[0,H+k*W(d),L+B*(1-P(d))]});if(U([...z(L+.021,H,.021,.005,j,o?7.2:4,o?16:4).reverse(),...C.slice(1),...z(L+B,H+k-.02,.02,.005,j/2,o?-7:-4,o?16:4).slice(1)],t=>.0068-.003*Math.abs(2*t-1)),o){let t=u(0,w-.006,L+B*.93);l(t,()=>e.turned(u(0,w-.0185,L+B*.93),[0,1,0],[[0,.0095],[.003,.0112],[.024,.0112],[.027,.0095]],f.copper,8))}}var oe=e=>e.toFixed(4),Ft=`
vec3 lampGlass(vec3 p,vec4 m,vec3 n,vec3 e,float px){
  vec3 q=vec3(uDoorAt.xy+p.xy-uDoorLamp.xy,p.z-(uDoorLamp.z-uDoorAt.z)*uDoorAt.w); float u=m.x,v=m.y,sunny=step(0.,uDoorAt.w), facet=floor(atan(n.z,n.x)*.955+3.);

  vec2 lean=.0022*vec2(sin(v*6.+facet*2.1)+.4*sin(v*13.+u*2.),sin(u*3.+facet*1.7)*.8);
  vec3 s=q+vec3(lean.x*n.z,lean.y,-lean.x*n.x), eye=e;
  vec3 cup=s-eye*(dot(s.xz,eye.xz)/max(.03,dot(eye.xz,eye.xz))), back=2.*cup-s;
  float r=length(cup.xz), aa=px*.8;
  vec2 fl=vec2(r,cup.y-${oe(Ge+.004)}); float tall=fl.y>0.?.36:.95; float flame=length(vec2(fl.x*(1.+13.*max(0.,fl.y)),fl.y*tall));
  float halo=exp(-15.*length(vec2(fl.x,fl.y*.66)));
  vec3 c=mix(vec3(.36,.150,.036),vec3(1.08,.62,.205),clamp(.10+1.12*halo,0.,1.));
  c*=.90+.20*drNoise(vec2(u*2.+facet*3.,v*5.));

  float g=mod(atan(back.z,back.x)+.5236,1.0472)-.5236, post=length(back.xz)*abs(sin(g)), rail=abs(back.y-${oe(s*.7)});
  float inside=smoothstep(.0,.006,back.y)*smoothstep(${oe(s)},${oe(s-.006)},back.y);
  c*=1.-.34*inside*max(1.-smoothstep(.0050,.0085+aa,post),1.-smoothstep(.0035,.0065+aa,rail));
  c*=mix(.46,1.,smoothstep(-.012,.012,back.y));
  float wax=(1.-smoothstep(.0150,.0170+aa,r))*(1.-smoothstep(.072,.0745+aa,cup.y))*step(-.01,cup.y);
  c=mix(c,mix(vec3(.50,.27,.10),vec3(1.10,.80,.46),smoothstep(-.01,.075,cup.y))*(.78+.22*smoothstep(.016,.004,r)),wax);
  c=mix(c,vec3(.05,.03,.02),(1.-smoothstep(.0012,.0022+aa,r))*step(.072,cup.y)*(1.-step(.086,cup.y)));
  c=mix(c,vec3(1.32,1.10,.70),1.-smoothstep(.0085,.0140+aa,flame));

  float face=1.-clamp(abs(dot(n,e)),0.,1.); vec3 ray=reflect(-e,n);
  float up=smoothstep(-.1,1.1,v+.30*ray.y+.18*u), k=(.08+.08*sunny)*up*up+.42*face*face;
  c=mix(c,mix(vec3(.44,.56,.66),vec3(.94,.86,.68),sunny*(1.-face)),clamp(k,0.,.62));
  float line=u*.55+.10*sin(v*4.+facet)+.34*(v-.5)+.30*ray.x;
  c+=vec3(.24,.23,.20)*((1.-smoothstep(.02,.10+aa*8.,abs(line-.26)))*.55+(1.-smoothstep(.005,.035+aa*8.,abs(line-.42)))*.5)*smoothstep(.04,.2,v)*smoothstep(1.,.8,v);

  float edge=min((1.-abs(u))*.042,min(v,1.-v)*${oe(s)});
  return c*mix(.42,1.,smoothstep(.0045,.0150,edge));
}
`;export{Ne as a,rt as b,Oe as c,nt as d,Dt as e,Q as f,Rt as g,Lt as h,$t as i,zt as j,Pt as k,It as l,Ft as m,$e as n,mt as o,vt as p,ze as q,Xe as r,Je as s,ie as t,xe as u,bt as v,at as w,Tt as x,Mt as y};
