import{a as ye}from"./chunk-BAVQYEY7.js";import{Ca as de,Da as X,Fb as re,Z as me,f as oe,fa as fe,oa as ve,ob as he,s as se,sb as xe,t as pe,xa as ae,y as ue,za as K}from"./chunk-3CJ6TN35.js";var ge=`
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
`;var Y={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var Ae=1.5,Se=[378,137],we=[.85,.15],De=2.35,_e=[31,47,71],J=t=>t.toFixed(5),Re="float skyRate(float v){ float r = "+J(Y.rateStops[0][1])+`;
`+Y.rateStops.slice(1).map(([t,l],h)=>{let[a]=Y.rateStops[h];return` r = mix(r, ${J(l)}, clamp((v - ${J(a)}) / ${J(t-a)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,Le=`uniform float uSkyShift, uSkyNear;
`+Re+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,Be=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,Z=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],ke=t=>`vec3(${[t>>16,t>>8&255,t&255].map(l=>l.toFixed(1)).join(",")})`,ze=[[44,.84,.2,1.15,.52,.105,.62],[-70,.76,-.16,-1.25,.46,.095,.5],[168,.84,.18,1.2,.44,.09,.5]],U=t=>t.toFixed(4),He=ze.map(([t,l,h,a,p,d,g])=>{let D=t*Math.PI/180,n=[Math.cos(D),Math.sin(D)],f=Math.abs(a),x=Math.sign(a),i=[Math.cos(D+h),Math.sin(D+h)];return{at:[n[0]*l-x*i[0]*f,n[1]*l-x*i[1]*f],R:f,out:i.map(y=>y*x),half:p/f,wide:d,strong:g}}),Pe=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
${He.map(t=>`    wisp(p, vec2(${t.at.map(U)}), ${U(t.R)}, vec2(${t.out.map(U)}), ${U(t.half)}, ${U(t.wide)}, ${U(t.strong)}, body, on);`).join(`
`)}
    tone = mix(tone, (textureLod(uAirTile, p * .19 + vec2(.13 + uAirDrift, .37), 4.).g - .5) * 1.1 * vec3(.30, .17, .10), over);
    ice = mix(ice, body * (.55 + .80 * smoothstep(.25, .80, textureLod(uAirTile, on + vec2(uAirDrift * 1.7, .44), 1.5).g)), over);
  }
  c *= 1. + tone;
  return c + ice * mix(vec3(62., 62., 46.), vec3(96., 76., 48.), sun);
}
`,Ne=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${ke(Z[0][1])};
  ${Z.slice(1).map(([t,l],h)=>`c = mix(c, ${ke(l)}, clamp((t - ${Z[h][0].toFixed(2)}) / ${(t-Z[h][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,Q=[.16,.72],ne=(()=>{let l=1867.5*Math.tan(-12.196*Math.PI/180);return{r:2500,foot:l,high:2500*.747*Math.tan(28.74*Math.PI/180)-l,shore:.717,drawn:1.22}})();function Ke({scene:t,build:l,phone:h=!1,halve:a,visibleSun:p,visibleSunOn:d,billow:g=!0,still:D=!1}){let n=new X(new xe(2900,48,32),new ae({side:oe,fog:!1,depthWrite:!1}));n.material.defines={USE_UV:""};let f={value:0};n.material.onBeforeCompile=e=>{e.uniforms.uAirTile=ye.air,e.uniforms.uAirDrift=f,e.uniforms.uVisibleSun=p,e.vertexShader=`varying vec3 vDomeDirection;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),e.fragmentShader=Pe+Ne+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},n.material.customProgramCacheKey=()=>"sky-dome",n.renderOrder=2,t.add(n);let x=new re().load((h?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+l,e=>{a&&!h&&a(e),E.visible=!0});h&&(x.userData.halved=!0),x.colorSpace=me,x.wrapS=se;let i={value:0},y={value:0},H={value:new ve},w=null;g&&(w=new re().load("./sky_billow.png?v="+l),w.wrapS=se,w.wrapT=pe,w.minFilter=ue,w.generateMipmaps=!1);let k=ne.r,L=ne.high,O=e=>new ae({map:x,side:oe,fog:!1,depthWrite:!1,transparent:e}),R=O(!0),q=O(!1);R.onBeforeCompile=q.onBeforeCompile=e=>{e.uniforms.uVisibleSun=p,e.uniforms.uVisibleSunOn=d,e.uniforms.uSkyShift=i,e.uniforms.uSkyNear=y,w&&(e.uniforms.uSkyBillow=H,e.uniforms.uSkyBillowMap={value:w}),e.vertexShader=`varying vec3 vSkyDirection;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),e.fragmentShader=ge+`varying vec3 vSkyDirection;
`+Le+Be+(w?`#define SKY_BILLOW
uniform vec3 uSkyBillow; uniform sampler2D uSkyBillowMap;
`:"")+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`{ float hv = 0.717; float v = vMapUv.y;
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
         vec4 sampledDiffuseColor = texture2D(map,suv);


         vec3 c=sampledDiffuseColor.rgb;
         vec3 soft=texture2D(map,suv,1.55).rgb;
         float clouds=smoothstep(-.25,.06,c.r-c.b)*smoothstep(.27,.37,vv);
         c+=clamp(c-soft,-.085,.085)*.62*clouds;
         sampledDiffuseColor.rgb=paintedSun(vSkyDirection,cloudWash(skyJoin(c,suv),vv),uSkyShift);
         diffuseColor *= sampledDiffuseColor; }`),e.fragmentShader=e.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(${Q[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${Q[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let b=new X(new he(k,k,L,96,3,!0),R),G=b.geometry,E=new X(G.clone(),q);for(let e of[G,E.geometry]){let{position:S,uv:u}=e.attributes,m=97,_=[];[Q[1],Q[0]].forEach((I,$)=>{for(let W=($+1)*m;W<($+2)*m;W++)S.setY(W,(I-.5)*L),u.setY(W,I)});for(let I of e===G?[0,2]:[1])for(let $=0;$<m-1;$++){let W=I*m+$,te=W+m;_.push(W,te,W+1,te,te+1,W+1)}e.setIndex(_)}E.renderOrder=3,E.visible=!!x.version,b.add(E),b.position.y=ne.foot+L/2,b.renderOrder=-2,b.onBeforeRender=E.onBeforeRender=(e,S,u)=>{let m=u.matrixWorld.elements;y.value=1-fe.smoothstep(Math.hypot(m[12]-14,m[14]),45,100)},t.add(b);let B=n.geometry.index.array,M=n.geometry.parameters.widthSegments*6,z=13.5*M,N=B.slice(z,z+2*M);B.copyWithin(z,z+2*M),B.set(N.subarray(M),B.length-2*M),B.set(N.subarray(0,M),B.length-M),n.material.onBeforeRender=(e,S,u,m)=>{let _=u.matrixWorld.elements,I=0;if(x.version&&b.visible&&R.visible&&R.opacity===1&&b.layers.test(u.layers)&&u.isPerspectiveCamera&&u.near<5&&_[12]**2+_[14]**2<1e6&&_[13]>-100&&_[13]<500){let $=u.projectionMatrix.elements;I=_[13]<0||$[2]||$[6]?1:2}m.setDrawRange(0,m.index.count-M*I)};let o=0,s=Math.PI*2,c=De*Y.billowPeak/Math.sqrt(1.5);function v(e){o=e;let S=we[0]*Math.sin(s*o/Se[0])+we[1]*Math.sin(s*o/Se[1]);i.value=Ae/360*S,f.value=o/9e3,H.value.set(..._e.map(u=>c*Math.sin(s*o/u)))}let T=!1;function A(e){!D&&!T&&v(o+e)}return{hold(e){T=e},airDrift:f,panoTex:x,billowTex:w,dome:n,band:b,mid:E,shift:i,near:y,update:A,setTime:v,get t(){return o}}}var{sin:ie,cos:ce,PI:Ie,floor:ee}=Math,$e=[[-1.7015,-3.519],[5.169,-3.519]],be=.212,Ce=(t,l,h)=>{let a=Math.imul(t,374761393)^Math.imul(l,668265263)^Math.imul(h,1440662683);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296},le=(t,l,h)=>{let a=ee(t),p=ee(l),d=ee(h),g=i=>i*i*(3-2*i),D=g(t-a),n=g(l-p),f=g(h-d),x=0;for(let i=0;i<8;i++)x+=Ce(a+(i&1),p+(i>>1&1),d+(i>>2))*(i&1?D:1-D)*(i&2?n:1-n)*(i&4?f:1-f);return x-.5},Ee=[[7.72,.36,.026,.01],[7.98,.36,.03,.014],[8.16,.36,.026,.015],[8.34,.36,.034,.016],[8.52,.36,.028,.015],[8.7,.36,.036,.014],[8.86,.36,.03,.011],[8.975,.36,.03,.007],[9.012,.364,.03,.005],[9.04,.381,.03,.006],[9.062,.388,.03,.007],[9.105,.39,.032,.008],[9.143,.388,.032,.006],[9.158,.4,.034,.005],[9.17,.416,.036,.006],[9.205,.42,.04,.01],[9.234,.416,.044,.011],[9.249,.402,.05,.01],[9.258,.35,.06,.009],[9.266,.285,.05,.008],[9.266,.232,.024,.004],[9.256,be,.012,0],[9.12,be,.012,0]];function Ze(t=!1){let l=t?2:5,h=t?2:3,a=t?Ee.filter((x,i)=>![1,3,5,8,10,11,13,19].includes(i)):Ee,p=4*(l+h),d=[],g=[],D=[];$e.forEach(([x,i],y)=>{let H=d.length/3,w=y?-.01:.012;a.forEach(([k,L,O,R],q)=>{for(let b=0;b<=p;b++){let G=ee(b%p/(l+h)),E=b%p%(l+h),B=L-O,M,z;if(E<l)M=L,z=-B+2*B*E/l;else{let S=(E-l)/h*Ie/2;M=B+O*ce(S),z=B+O*ie(S)}let[N,o]=[[M,z],[-z,M],[-M,-z],[z,-M]][G],s=k>9.15,c=E>=l||E===0?.55:1,v=1+R*(1.5*le(N*3.1+7*y,k*2.3,o*3.1+5)+1*le(N*9+3,k*7,o*9+11*y))/L*c,T=s?(.008*N/L*(y?1:-1)+.005*o/L)*(L>.3?1:Math.max(0,(L-.215)/.085))*(k>9.2?1:.55)+(L>.25?.01*le(N*6,3+y,o*6)-.004:0):0,A=w*(s?-1.3:1);if(N*=v,o*=v,d.push(x+N*ce(A)-o*ie(A),k+T,i+o*ce(A)+N*ie(A)),g.push(.13+.37*y+(G%2?.22:0)+.24*z,.1+.4*(k-7.7)),!q||b===p)continue;let e=H+q*(p+1)+b;D.push(e-p-1,e,e+1,e-p-1,e+1,e-p)}})});let n=new de;n.setAttribute("position",new K(new Float32Array(d),3)),n.setAttribute("uv",new K(new Float32Array(g),2)),n.setIndex(D),n.computeVertexNormals();let f=n.attributes.normal;for(let x=0;x<f.count;x+=p+1){let i=x,y=x+p,H=[f.getX(i)+f.getX(y),f.getY(i)+f.getY(y),f.getZ(i)+f.getZ(y)],w=Math.hypot(...H)||1;for(let k of[i,y])f.setXYZ(k,H[0]/w,H[1]/w,H[2]/w)}return n.setAttribute("color",new K(new Uint8Array(f.count*4).fill(255),4,!0)),n.computeBoundingBox(),n.computeBoundingSphere(),n}var Qe=`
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
`;var V=[2.377,1.745,-8.098],Oe=t=>t.toFixed(3),t0=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${V.map(Oe).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{sin:C,cos:P,PI:F,min:Ge}=Math,We=2*F,r=.235,Me=.1,a0={front:{x:1.119,y:1.335,z:.978,wall:.76},rear:{x:V[0],y:V[1]-Me,z:V[2],wall:-7.785}};function r0(t,l,h,a){let{x:p,y:d,z:g}=l,D=Math.abs(l.z-l.wall),n={iron:3,dark:7,lamp:8,copper:9},f=(o,s,c)=>[p+o,d+s,l.wall+h*c],x=o=>o.map(s=>f(...s)),i=(o,s)=>{let c=t.index.length,v=[],T=t.put;t.put=(e,...S)=>{let u=T(e,...S);return v[u]=e,u},s(),t.put=T;let A=0;for(let e=c;e<t.index.length;e+=3){let[S,u,m]=[0,1,2].map(_=>v[t.index[e+_]].map((I,$)=>I-o[$]));A+=S[0]*(u[1]*m[2]-u[2]*m[1])+S[1]*(u[2]*m[0]-u[0]*m[2])+S[2]*(u[0]*m[1]-u[1]*m[0])}if(A<0)for(let e=c;e<t.index.length;e+=3){let S=t.index[e+1];t.index[e+1]=t.index[e+2],t.index[e+2]=S}},y=(o,s,c=!1)=>i([p,d+(o[0][0]+o.at(-1)[0])/2,g],()=>{for(let v=0;v<6;v++)t.net(o.length-1,1,(T,A,e,S)=>{let u=(v+e)*F/3,[m,_]=o[S];t.put([p+_*P(u),d+m,g+_*C(u)],c?T*2-1:_*T,c?m/r:m,s)})}),H=(o,s,c)=>i([p,d+o[0][0],g],()=>t.turned([p,d,g],[0,1,0],o,s,c)),w=o=>.074+.029*o/r;t.id=80,y([[0,w(0)-.004],[r,w(r)-.004]],n.lamp,!0),t.id=81,y(a?[[-.05,.01],[-.046,.03],[-.031,.05],[-.017,.08],[-.007,.087],[.003,.087],[.004,.066]]:[[-.05,.01],[-.017,.08],[.003,.087],[.004,.066]],n.iron),a&&H([[-.086,0],[-.083,.0065],[-.075,.0098],[-.067,.0065],[-.062,.005],[-.05,.014]],n.iron,9);for(let o=0;o<6;o++){let s=o*F/3,c=v=>[p+w(v)*P(s),d+v,g+w(v)*C(s)];i([p+.09*P(s),d+r/2,g+.09*C(s)],()=>t.cord([c(-.004),c(r+.002)],a?.0066:.006,n.iron,a?6:3,null,[P(s),0,C(s)]))}if(a){let o=r*.7,s=w(o);y([[o-.0042,s-.01],[o-.0042,s+.0022],[o+.0042,s+.0028],[o+.0042,s-.01]],n.iron)}if(y([[r-.005,.092],[r-.005,.112],[r+.01,.112]],n.iron),t.id=82,y(a?[[r+.012,.1],[r+.004,.134],[r+.01,.135],[r+.023,.113],[r+.041,.083],[r+.06,.057],[r+.08,.043],[r+.082,.02]]:[[r+.004,.134],[r+.041,.083],[r+.08,.043]],n.copper),t.id=83,H([[r+.076,.03],[r+.108,.03]],n.dark,a?10:6),a)for(let o=0;o<6;o++){let s=(o+.5)*F/3,c=.034;i([p+c*P(s),d+r+.09,g+c*C(s)],()=>t.cord([[p+c*P(s),d+r+.074,g+c*C(s)],[p+c*P(s),d+r+.108,g+c*C(s)]],.005,n.copper,4,null,[P(s),0,C(s)]))}t.id=84,y([[r+.104,.03],[r+.102,.053],[r+.107,.054],[r+.12,.035],[r+.133,.015],[r+.139,.008]],n.copper),a&&H([[r+.134,.008],[r+.141,.0125],[r+.149,.0125],[r+.156,.006],[r+.158,.004],[r+.16,0]],n.copper,10),t.id=85;let k=r+.222,L=(o,s,c)=>Array.from({length:a?15:7},(v,T,A=a?14:6)=>{let e=T/A*We;return[p+(c?o*P(e):0),s+o*C(e),g+(c?0:o*P(e))]});i([p,d+r+.172,g],()=>t.cord(L(.0165,d+r+.173,!0),.0032,n.iron,a?6:3,null,[0,.01,1])),a&&i([p,d+r+.2,g],()=>t.cord(L(.015,d+r+.2005,!1),.0032,n.iron,6,null,[1,.01,0]));let O=k-.07,R=[[-.15,8e-4],[-.141,.0085],[-.126,.0165],[-.11,.015],[-.098,.0085],[-.09,.01],[-.078,.0205],[.078,.0205],[.09,.01],[.098,.0085],[.11,.015],[.126,.0165],[.141,.0085],[.15,8e-4]],q=a?R:[R[0],R[2],R[4],R[6],R[7],R[9],R[11],R[13]];if(t.id=86,i(f(0,O,-.004),()=>{for(let o=0;o<(a?4:1);o++)t.net(q.length-1,1,(s,c,v,T)=>{let[A,e]=q[T],S=Ge(.004,e*.45),u=.0085,m=a?[[-e,-.004],[-e+S,u],[0,u+(Math.abs(A)>.1?.0034:6e-4)],[e-S,u],[e,-.004]][o+v]:[v?e:-e,u];t.put(f(m[0],O+A,m[1]),m[0],A,n.iron)})}),a)for(let o of[-.05,.05]){let s=f(0,O+o,.008);i(s,()=>t.turned(s,[0,0,h],[[0,.0098],[.002,.0098],[.0025,.008],[.0062,.007],[.0085,.004],[.0092,0]],n.copper,9))}let b=(o,s,c,v,T,A,e)=>Array.from({length:e+1},(S,u)=>{let m=u/e,_=T+A*m,I=c+(v-c)*m**.8;return[0,s+I*C(_),o+I*P(_)]}),G=(o,s)=>{let c=x(o),v=c[c.length>>1];i(v,()=>t.cord(c,s,n.iron,a?6:3,a?T=>1+.1*P(4*T):null,[1,0,0]))};t.id=87,G([[0,k,.004],[0,k,D*.5],[0,k,D-.004],...b(D+.004,k+.031,.031,.007,-F/2,a?8.4:5,a?22:6)],o=>.0078-.0036*o);let E=.02,B=k-.15,M=D*.66-E,z=.137,N=Array.from({length:a?11:4},(o,s,c=a?10:3)=>{let v=s/c*F/2;return[0,B+z*C(v),E+M*(1-P(v))]});if(G([...b(E+.021,B,.021,.005,F,a?7.2:4,a?16:4).reverse(),...N.slice(1),...b(E+M,B+z-.02,.02,.005,F/2,a?-7:-4,a?16:4).slice(1)],o=>.0068-.003*Math.abs(2*o-1)),a){let o=f(0,k-.006,E+M*.93);i(o,()=>t.turned(f(0,k-.0185,E+M*.93),[0,1,0],[[0,.0095],[.003,.0112],[.024,.0112],[.027,.0095]],n.copper,8))}}var j=t=>t.toFixed(4),n0=`
vec3 lampGlass(vec3 p,vec4 m,vec3 n,vec3 e,float px){
  vec3 q=vec3(uDoorAt.xy+p.xy-uDoorLamp.xy,p.z-(uDoorLamp.z-uDoorAt.z)*uDoorAt.w); float u=m.x,v=m.y,sunny=step(0.,uDoorAt.w), facet=floor(atan(n.z,n.x)*.955+3.);

  vec2 lean=.0022*vec2(sin(v*6.+facet*2.1)+.4*sin(v*13.+u*2.),sin(u*3.+facet*1.7)*.8);
  vec3 s=q+vec3(lean.x*n.z,lean.y,-lean.x*n.x), eye=e;
  vec3 cup=s-eye*(dot(s.xz,eye.xz)/max(.03,dot(eye.xz,eye.xz))), back=2.*cup-s;
  float r=length(cup.xz), aa=px*.8;
  vec2 fl=vec2(r,cup.y-${j(Me+.004)}); float tall=fl.y>0.?.36:.95; float flame=length(vec2(fl.x*(1.+13.*max(0.,fl.y)),fl.y*tall));
  float halo=exp(-15.*length(vec2(fl.x,fl.y*.66)));
  vec3 c=mix(vec3(.36,.150,.036),vec3(1.08,.62,.205),clamp(.10+1.12*halo,0.,1.));
  c*=.90+.20*drNoise(vec2(u*2.+facet*3.,v*5.));

  float g=mod(atan(back.z,back.x)+.5236,1.0472)-.5236, post=length(back.xz)*abs(sin(g)), rail=abs(back.y-${j(r*.7)});
  float inside=smoothstep(.0,.006,back.y)*smoothstep(${j(r)},${j(r-.006)},back.y);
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

  float edge=min((1.-abs(u))*.042,min(v,1.-v)*${j(r)});
  return c*mix(.42,1.,smoothstep(.0045,.0150,edge));
}
`;export{ge as a,Le as b,Be as c,Z as d,ne as e,Ke as f,t0 as g,$e as h,Ze as i,Qe as j,a0 as k,r0 as l,n0 as m};
