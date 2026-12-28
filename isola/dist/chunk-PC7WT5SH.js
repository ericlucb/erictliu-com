import{a as Te}from"./chunk-ORRF3XD4.js";import{Ca as _e,Da as oe,Gb as se,Z as Se,f as pe,fa as we,ka as ke,oa as be,pb as Ee,s as ue,t as ye,tb as Me,xa as me,y as ge,za as te}from"./chunk-HVZF5DDO.js";var Ae=`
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
`;var fe=e=>fetch(e).then(l=>l.ok?l.arrayBuffer():null).catch(()=>null),ot=e=>({crown:fe("./crown.bin?v="+e),foot:fe("./tree-foot.bin?v="+e)}),st=()=>[fetch("./basis/basis_transcoder.js").then(e=>e.ok?e.text():null).catch(()=>null),fe("./basis/basis_transcoder.wasm")];function De(e,l){let d=!1,o=null,p=new se().load((e?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+l,()=>{d=!0,o?.(p)});return{map:p,phone:e,here(f){d?f(p):o=f}}}var Z={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var Ie=1.5,Re=[378,137],Le=[.85,.15],$e=2.35,Ce=[150,118,176],Oe=[31,47,71],ae=e=>e.toFixed(5),Ge="float skyRate(float v){ float r = "+ae(Z.rateStops[0][1])+`;
`+Z.rateStops.slice(1).map(([e,l],d)=>{let[o]=Z.rateStops[d];return` r = mix(r, ${ae(l)}, clamp((v - ${ae(o)}) / ${ae(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,We=`uniform float uSkyShift, uSkyNear;
`+Ge+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,qe=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,re=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],Be=e=>`vec3(${[e>>16,e>>8&255,e&255].map(l=>l.toFixed(1)).join(",")})`,Fe=[[44,.84,.2,1.15,.52,.105,.62],[-70,.76,-.16,-1.25,.46,.095,.5],[168,.84,.18,1.2,.44,.09,.5]],J=e=>e.toFixed(4),Ue=Fe.map(([e,l,d,o,p,f,x])=>{let T=e*Math.PI/180,u=[Math.cos(T),Math.sin(T)],m=Math.abs(o),w=Math.sign(o),c=[Math.cos(T+d),Math.sin(T+d)];return{at:[u[0]*l-w*c[0]*m,u[1]*l-w*c[1]*m],R:m,out:c.map(y=>y*w),half:p/m,wide:f,strong:x}}),Ye=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
${Ue.map(e=>`    wisp(p, vec2(${e.at.map(J)}), ${J(e.R)}, vec2(${e.out.map(J)}), ${J(e.half)}, ${J(e.wide)}, ${J(e.strong)}, body, on);`).join(`
`)}
    tone = mix(tone, (textureLod(uAirTile, p * .19 + vec2(.13 + uAirDrift, .37), 4.).g - .5) * 1.1 * vec3(.30, .17, .10), over);
    ice = mix(ice, body * (.55 + .80 * smoothstep(.25, .80, textureLod(uAirTile, on + vec2(uAirDrift * 1.7, .44), 1.5).g)), over);
  }
  c *= 1. + tone;
  return c + ice * mix(vec3(62., 62., 46.), vec3(96., 76., 48.), sun);
}
`,Ve=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${Be(re[0][1])};
  ${re.slice(1).map(([e,l],d)=>`c = mix(c, ${Be(l)}, clamp((t - ${re[d][0].toFixed(2)}) / ${(e-re[d][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,ne=[.16,.72],ve=(()=>{let l=1867.5*Math.tan(-12.196*Math.PI/180);return{r:2500,foot:l,high:2500*.747*Math.tan(28.74*Math.PI/180)-l,shore:.717,drawn:1.22}})();function ut({scene:e,build:l,plate:d=null,phone:o=!1,halve:p,visibleSun:f,visibleSunOn:x,billow:T=!0,still:u=!1}){let m=new oe(new Me(2900,48,32),new me({side:pe,fog:!1,depthWrite:!1}));m.material.defines={USE_UV:""};let w={value:0};m.material.onBeforeCompile=r=>{r.uniforms.uAirTile=Te.air,r.uniforms.uAirDrift=w,r.uniforms.uVisibleSun=f,r.vertexShader=`varying vec3 vDomeDirection;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),r.fragmentShader=Ye+Ve+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},m.material.customProgramCacheKey=()=>"sky-dome",m.renderOrder=2,e.add(m);let c=r=>{p&&!o&&p(r),t.visible=!0},y=d?.phone===o?d:De(o,l),_=y.map;o&&(_.userData.halved=!0),_.colorSpace=Se,_.wrapS=ue;let A={value:0},S={value:0},D={value:new ke},$={value:0},B={value:new be},R=null;T&&(R=new se().load("./sky_billow.png?v="+l),R.wrapS=ue,R.wrapT=ye,R.minFilter=ge,R.generateMipmaps=!1);let H=ve.r,q=ve.high,L=r=>new me({map:_,side:pe,fog:!1,depthWrite:!1,transparent:r}),P=L(!0),z=L(!1);P.onBeforeCompile=z.onBeforeCompile=r=>{r.uniforms.uVisibleSun=f,r.uniforms.uVisibleSunOn=x,r.uniforms.uSkyShift=A,r.uniforms.uSkyNear=S,r.uniforms.uSkyHeads=D,R&&(r.uniforms.uSkyBillow=B,r.uniforms.uSkyBillowMap={value:R}),r.vertexShader=`varying vec3 vSkyDirection;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),r.fragmentShader=Ae+`varying vec3 vSkyDirection; uniform vec4 uSkyHeads;
`+We+qe+(R?`#define SKY_BILLOW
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
       diffuseColor.a *= 1.0 - smoothstep(${ne[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${ne[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let k=new oe(new Ee(H,H,q,96,3,!0),P),N=k.geometry,t=new oe(N.clone(),z);for(let r of[N,t.geometry]){let{position:j,uv:O}=r.attributes,G=97,Y=[];[ne[1],ne[0]].forEach((K,F)=>{for(let U=(F+1)*G;U<(F+2)*G;U++)j.setY(U,(K-.5)*q),O.setY(U,K)});for(let K of r===N?[0,2]:[1])for(let F=0;F<G-1;F++){let U=K*G+F,le=U+G;Y.push(U,le,U+1,le,le+1,U+1)}r.setIndex(Y)}t.renderOrder=3,t.visible=!!_.version,k.add(t),y.here(c),k.position.y=ve.foot+q/2,k.renderOrder=-2,k.onBeforeRender=t.onBeforeRender=(r,j,O)=>{let G=O.matrixWorld.elements;S.value=1-we.smoothstep(Math.hypot(G[12]-14,G[14]),45,100)},e.add(k);let s=m.geometry.index.array,n=m.geometry.parameters.widthSegments*6,v=13.5*n,E=s.slice(v,v+2*n);s.copyWithin(v,v+2*n),s.set(E.subarray(n),s.length-2*n),s.set(E.subarray(0,n),s.length-n),m.material.onBeforeRender=(r,j,O,G)=>{let Y=O.matrixWorld.elements,K=0;if(_.version&&k.visible&&P.visible&&P.opacity===1&&k.layers.test(O.layers)&&O.isPerspectiveCamera&&O.near<5&&Y[12]**2+Y[14]**2<1e6&&Y[13]>-100&&Y[13]<500){let F=O.projectionMatrix.elements;K=Y[13]<0||F[2]||F[6]?1:2}G.setDrawRange(0,G.index.count-n*K)};let h=0,i=Math.PI*2,M=$e*Z.billowPeak/Math.sqrt(1.5);function g(r){h=r;let j=Le[0]*Math.sin(i*h/Re[0])+Le[1]*Math.sin(i*h/Re[1]);A.value=Ie/360*j,w.value=h/9e3,B.value.set(...Oe.map(O=>M*Math.sin(i*h/O)))}let b=!1,C=0;function X(r){if(!$.value){D.value.w=C=0;return}C+=r,D.value.set(...Ce.map(j=>$.value*.095*(.5-.5*Math.cos(i*C/j))),$.value)}function ce(r){u||(b||g(h+r),X(r))}return{hold(r){b=r},airDrift:w,panoTex:_,billowTex:R,dome:m,band:k,mid:t,shift:A,near:S,grown:$,update:ce,setTime:g,get t(){return h},set still(r){u=r}}}var{sin:de,cos:he,PI:je,floor:ie}=Math,Ke=[[-1.7015,-3.519],[5.169,-3.519]],ze=.212,Xe=(e,l,d)=>{let o=Math.imul(e,374761393)^Math.imul(l,668265263)^Math.imul(d,1440662683);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},xe=(e,l,d)=>{let o=ie(e),p=ie(l),f=ie(d),x=c=>c*c*(3-2*c),T=x(e-o),u=x(l-p),m=x(d-f),w=0;for(let c=0;c<8;c++)w+=Xe(o+(c&1),p+(c>>1&1),f+(c>>2))*(c&1?T:1-T)*(c&2?u:1-u)*(c&4?m:1-m);return w-.5},He=[[7.72,.36,.026,.01],[7.98,.36,.03,.014],[8.16,.36,.026,.015],[8.34,.36,.034,.016],[8.52,.36,.028,.015],[8.7,.36,.036,.014],[8.86,.36,.03,.011],[8.975,.36,.03,.007],[9.012,.364,.03,.005],[9.04,.381,.03,.006],[9.062,.388,.03,.007],[9.105,.39,.032,.008],[9.143,.388,.032,.006],[9.158,.4,.034,.005],[9.17,.416,.036,.006],[9.205,.42,.04,.01],[9.234,.416,.044,.011],[9.249,.402,.05,.01],[9.258,.35,.06,.009],[9.266,.285,.05,.008],[9.266,.232,.024,.004],[9.256,ze,.012,0],[9.12,ze,.012,0]];function vt(e=!1){let l=e?2:5,d=e?2:3,o=e?He.filter((w,c)=>![1,3,5,8,10,11,13,19].includes(c)):He,p=4*(l+d),f=[],x=[],T=[];Ke.forEach(([w,c],y)=>{let _=f.length/3,A=y?-.01:.012;o.forEach(([S,D,$,B],R)=>{for(let H=0;H<=p;H++){let q=ie(H%p/(l+d)),L=H%p%(l+d),P=D-$,z,k;if(L<l)z=D,k=-P+2*P*L/l;else{let M=(L-l)/d*je/2;z=P+$*he(M),k=P+$*de(M)}let[N,t]=[[z,k],[-k,z],[-z,-k],[k,-z]][q],s=S>9.15,n=L>=l||L===0?.55:1,v=1+B*(1.5*xe(N*3.1+7*y,S*2.3,t*3.1+5)+1*xe(N*9+3,S*7,t*9+11*y))/D*n,E=s?(.008*N/D*(y?1:-1)+.005*t/D)*(D>.3?1:Math.max(0,(D-.215)/.085))*(S>9.2?1:.55)+(D>.25?.01*xe(N*6,3+y,t*6)-.004:0):0,h=A*(s?-1.3:1);if(N*=v,t*=v,f.push(w+N*he(h)-t*de(h),S+E,c+t*he(h)+N*de(h)),x.push(.13+.37*y+(q%2?.22:0)+.24*k,.1+.4*(S-7.7)),!R||H===p)continue;let i=_+R*(p+1)+H;T.push(i-p-1,i,i+1,i-p-1,i+1,i-p)}})});let u=new _e;u.setAttribute("position",new te(new Float32Array(f),3)),u.setAttribute("uv",new te(new Float32Array(x),2)),u.setIndex(T),u.computeVertexNormals();let m=u.attributes.normal;for(let w=0;w<m.count;w+=p+1){let c=w,y=w+p,_=[m.getX(c)+m.getX(y),m.getY(c)+m.getY(y),m.getZ(c)+m.getZ(y)],A=Math.hypot(..._)||1;for(let S of[c,y])m.setXYZ(S,_[0]/A,_[1]/A,_[2]/A)}return u.setAttribute("color",new te(new Uint8Array(m.count*4).fill(255),4,!0)),u.computeBoundingBox(),u.computeBoundingSphere(),u}var dt=`
uniform sampler2D uTrowelTile; uniform float uTrowelOn;
vec3 stackLime(vec3 p, vec3 n, vec3 key, float lit, float far) {
  float second = step(1.7, p.x); vec2 d = p.xz - vec2(mix(-1.7015, 5.169, second), -3.519); float top = smoothstep(.55, .85, n.y), wide = max(abs(d.x), abs(d.y)); vec3 flue = mix(vec3(.15, .13, .125), vec3(1.), smoothstep(.214, .236, wide));
  float on = uTrowelOn * (1. - smoothstep(17., 32., far)); if (on <= 0.) return flue;
  float least = min(abs(d.x), abs(d.y)), face = step(abs(d.x), abs(d.y));
  vec2 at = mix(vec2(mix(d.y, d.x + 1.3, face) + 2.7 * second, p.y), d + 4.1, step(.5, top)); vec4 w = texture2D(uTrowelTile, at / 1.7);
  vec3 c = vec3(1. + clamp(-dot((w.rg - .5) * 2.2, mix(vec2(.2, .7), vec2(.55, .55), lit)), -.24, .22) + .30 * (w.b - .5) + .24 * (w.a - .5)); c *= mix(vec3(.97, .99, 1.05), vec3(1.03, 1.005, .95), w.b);
  float edge = smoothstep(.055, .012, wide - least) * (1. - top), rub = smoothstep(.34, .70, .55 * w.b + .45 * hwNoise(vec2(p.y * 6.3, 3. * second + sign(d.x) + 2. * sign(d.y)))); c *= 1. + .20 * edge * rub;
  float run = .6 * hwNoise(vec2(at.x * 13. + .5 * sin(p.y * 5. + at.x * 3.), 2. + p.y * .6)) + .4 * hwNoise(vec2(at.x * 41., p.y * 1.7)), under = 1. - smoothstep(.02, .10, 9.06 - p.y), stain = smoothstep(.50, .82, run) * smoothstep(8.10 + .7 * hwNoise(vec2(at.x * 9., 9.)), 9.05, p.y) * (1. - top);
  c *= mix(vec3(1.), vec3(.60, .575, .56), .62 * stain); c *= 1. - .22 * under * step(p.y, 9.045);
  float mouth = 1. - smoothstep(.235, .40, wide + .07 * (hwNoise(d * 17. + 5.) - .5)); c *= mix(vec3(1.), vec3(.40, .375, .37), .80 * mouth * top);
  float rain = smoothstep(.55, .9, hwNoise(vec2(at.x * 4.1 + 7., p.y * .8))) * (1. - smoothstep(8.0, 8.7, p.y)); c *= mix(vec3(1.), vec3(1.08, 1.065, 1.03), rain * (1. - top));
  return mix(vec3(1.), c, on) * flue;
}
`;var Q=[2.377,1.745,-8.098],Je=e=>e.toFixed(3),xt=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${Q.map(Je).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{sin:W,cos:I,PI:V,min:Ze}=Math,Qe=2*V,a=.235,Pe=.1,St={front:{x:1.119,y:1.335,z:.978,wall:.76},rear:{x:Q[0],y:Q[1]-Pe,z:Q[2],wall:-7.785}};function wt(e,l,d,o){let{x:p,y:f,z:x}=l,T=Math.abs(l.z-l.wall),u={iron:3,dark:7,lamp:8,copper:9},m=(t,s,n)=>[p+t,f+s,l.wall+d*n],w=t=>t.map(s=>m(...s)),c=(t,s)=>{let n=e.index.length,v=[],E=e.put;e.put=(i,...M)=>{let g=E(i,...M);return v[g]=i,g},s(),e.put=E;let h=0;for(let i=n;i<e.index.length;i+=3){let[M,g,b]=[0,1,2].map(C=>v[e.index[i+C]].map((X,ce)=>X-t[ce]));h+=M[0]*(g[1]*b[2]-g[2]*b[1])+M[1]*(g[2]*b[0]-g[0]*b[2])+M[2]*(g[0]*b[1]-g[1]*b[0])}if(h<0)for(let i=n;i<e.index.length;i+=3){let M=e.index[i+1];e.index[i+1]=e.index[i+2],e.index[i+2]=M}},y=(t,s,n=!1)=>c([p,f+(t[0][0]+t.at(-1)[0])/2,x],()=>{for(let v=0;v<6;v++)e.net(t.length-1,1,(E,h,i,M)=>{let g=(v+i)*V/3,[b,C]=t[M];e.put([p+C*I(g),f+b,x+C*W(g)],n?E*2-1:C*E,n?b/a:b,s)})}),_=(t,s,n)=>c([p,f+t[0][0],x],()=>e.turned([p,f,x],[0,1,0],t,s,n)),A=t=>.074+.029*t/a;e.id=80,y([[0,A(0)-.004],[a,A(a)-.004]],u.lamp,!0),e.id=81,y(o?[[-.05,.01],[-.046,.03],[-.031,.05],[-.017,.08],[-.007,.087],[.003,.087],[.004,.066]]:[[-.05,.01],[-.017,.08],[.003,.087],[.004,.066]],u.iron),o&&_([[-.086,0],[-.083,.0065],[-.075,.0098],[-.067,.0065],[-.062,.005],[-.05,.014]],u.iron,9);for(let t=0;t<6;t++){let s=t*V/3,n=v=>[p+A(v)*I(s),f+v,x+A(v)*W(s)];c([p+.09*I(s),f+a/2,x+.09*W(s)],()=>e.cord([n(-.004),n(a+.002)],o?.0066:.006,u.iron,o?6:3,null,[I(s),0,W(s)]))}if(o){let t=a*.7,s=A(t);y([[t-.0042,s-.01],[t-.0042,s+.0022],[t+.0042,s+.0028],[t+.0042,s-.01]],u.iron)}if(y([[a-.005,.092],[a-.005,.112],[a+.01,.112]],u.iron),e.id=82,y(o?[[a+.012,.1],[a+.004,.134],[a+.01,.135],[a+.023,.113],[a+.041,.083],[a+.06,.057],[a+.08,.043],[a+.082,.02]]:[[a+.004,.134],[a+.041,.083],[a+.08,.043]],u.copper),e.id=83,_([[a+.076,.03],[a+.108,.03]],u.dark,o?10:6),o)for(let t=0;t<6;t++){let s=(t+.5)*V/3,n=.034;c([p+n*I(s),f+a+.09,x+n*W(s)],()=>e.cord([[p+n*I(s),f+a+.074,x+n*W(s)],[p+n*I(s),f+a+.108,x+n*W(s)]],.005,u.copper,4,null,[I(s),0,W(s)]))}e.id=84,y([[a+.104,.03],[a+.102,.053],[a+.107,.054],[a+.12,.035],[a+.133,.015],[a+.139,.008]],u.copper),o&&_([[a+.134,.008],[a+.141,.0125],[a+.149,.0125],[a+.156,.006],[a+.158,.004],[a+.16,0]],u.copper,10),e.id=85;let S=a+.222,D=(t,s,n)=>Array.from({length:o?15:7},(v,E,h=o?14:6)=>{let i=E/h*Qe;return[p+(n?t*I(i):0),s+t*W(i),x+(n?0:t*I(i))]});c([p,f+a+.172,x],()=>e.cord(D(.0165,f+a+.173,!0),.0032,u.iron,o?6:3,null,[0,.01,1])),o&&c([p,f+a+.2,x],()=>e.cord(D(.015,f+a+.2005,!1),.0032,u.iron,6,null,[1,.01,0]));let $=S-.07,B=[[-.15,8e-4],[-.141,.0085],[-.126,.0165],[-.11,.015],[-.098,.0085],[-.09,.01],[-.078,.0205],[.078,.0205],[.09,.01],[.098,.0085],[.11,.015],[.126,.0165],[.141,.0085],[.15,8e-4]],R=o?B:[B[0],B[2],B[4],B[6],B[7],B[9],B[11],B[13]];if(e.id=86,c(m(0,$,-.004),()=>{for(let t=0;t<(o?4:1);t++)e.net(R.length-1,1,(s,n,v,E)=>{let[h,i]=R[E],M=Ze(.004,i*.45),g=.0085,b=o?[[-i,-.004],[-i+M,g],[0,g+(Math.abs(h)>.1?.0034:6e-4)],[i-M,g],[i,-.004]][t+v]:[v?i:-i,g];e.put(m(b[0],$+h,b[1]),b[0],h,u.iron)})}),o)for(let t of[-.05,.05]){let s=m(0,$+t,.008);c(s,()=>e.turned(s,[0,0,d],[[0,.0098],[.002,.0098],[.0025,.008],[.0062,.007],[.0085,.004],[.0092,0]],u.copper,9))}let H=(t,s,n,v,E,h,i)=>Array.from({length:i+1},(M,g)=>{let b=g/i,C=E+h*b,X=n+(v-n)*b**.8;return[0,s+X*W(C),t+X*I(C)]}),q=(t,s)=>{let n=w(t),v=n[n.length>>1];c(v,()=>e.cord(n,s,u.iron,o?6:3,o?E=>1+.1*I(4*E):null,[1,0,0]))};e.id=87,q([[0,S,.004],[0,S,T*.5],[0,S,T-.004],...H(T+.004,S+.031,.031,.007,-V/2,o?8.4:5,o?22:6)],t=>.0078-.0036*t);let L=.02,P=S-.15,z=T*.66-L,k=.137,N=Array.from({length:o?11:4},(t,s,n=o?10:3)=>{let v=s/n*V/2;return[0,P+k*W(v),L+z*(1-I(v))]});if(q([...H(L+.021,P,.021,.005,V,o?7.2:4,o?16:4).reverse(),...N.slice(1),...H(L+z,P+k-.02,.02,.005,V/2,o?-7:-4,o?16:4).slice(1)],t=>.0068-.003*Math.abs(2*t-1)),o){let t=m(0,S-.006,L+z*.93);c(t,()=>e.turned(m(0,S-.0185,L+z*.93),[0,1,0],[[0,.0095],[.003,.0112],[.024,.0112],[.027,.0095]],u.copper,8))}}var ee=e=>e.toFixed(4),kt=`
vec3 lampGlass(vec3 p,vec4 m,vec3 n,vec3 e,float px){
  vec3 q=vec3(uDoorAt.xy+p.xy-uDoorLamp.xy,p.z-(uDoorLamp.z-uDoorAt.z)*uDoorAt.w); float u=m.x,v=m.y,sunny=step(0.,uDoorAt.w), facet=floor(atan(n.z,n.x)*.955+3.);

  vec2 lean=.0022*vec2(sin(v*6.+facet*2.1)+.4*sin(v*13.+u*2.),sin(u*3.+facet*1.7)*.8);
  vec3 s=q+vec3(lean.x*n.z,lean.y,-lean.x*n.x), eye=e;
  vec3 cup=s-eye*(dot(s.xz,eye.xz)/max(.03,dot(eye.xz,eye.xz))), back=2.*cup-s;
  float r=length(cup.xz), aa=px*.8;
  vec2 fl=vec2(r,cup.y-${ee(Pe+.004)}); float tall=fl.y>0.?.36:.95; float flame=length(vec2(fl.x*(1.+13.*max(0.,fl.y)),fl.y*tall));
  float halo=exp(-15.*length(vec2(fl.x,fl.y*.66)));
  vec3 c=mix(vec3(.36,.150,.036),vec3(1.08,.62,.205),clamp(.10+1.12*halo,0.,1.));
  c*=.90+.20*drNoise(vec2(u*2.+facet*3.,v*5.));

  float g=mod(atan(back.z,back.x)+.5236,1.0472)-.5236, post=length(back.xz)*abs(sin(g)), rail=abs(back.y-${ee(a*.7)});
  float inside=smoothstep(.0,.006,back.y)*smoothstep(${ee(a)},${ee(a-.006)},back.y);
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

  float edge=min((1.-abs(u))*.042,min(v,1.-v)*${ee(a)});
  return c*mix(.42,1.,smoothstep(.0045,.0150,edge));
}
`;export{xt as a,St as b,wt as c,kt as d,Ae as e,ot as f,st as g,De as h,We as i,qe as j,re as k,ve as l,ut as m,Ke as n,vt as o,dt as p};
