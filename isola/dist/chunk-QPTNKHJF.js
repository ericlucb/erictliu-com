import{a as Z}from"./chunk-2Q4SOL5D.js";import{Ca as E,Fb as P,X as j,da as K,f as C,ma as J,nb as X,q as W,r as F,sb as Q,va as O,w as N}from"./chunk-3QNOF7OI.js";var ee=`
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
`;var g={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var pe=1.5,te=[378,137],oe=[.85,.15],me=2.35,ve=[31,47,71],_=t=>t.toFixed(5),fe="float skyRate(float v){ float r = "+_(g.rateStops[0][1])+`;
`+g.rateStops.slice(1).map(([t,c],u)=>{let[h]=g.rateStops[u];return` r = mix(r, ${_(c)}, clamp((v - ${_(h)}) / ${_(t-h)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,de=`uniform float uSkyShift, uSkyNear;
`+fe+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,ye=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,D=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],re=t=>`vec3(${[t>>16,t>>8&255,t&255].map(c=>c.toFixed(1)).join(",")})`,Se=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
vec3 highSky(vec3 c){
  vec3 d = normalize(vDomeDirection); float up = smoothstep(.36, .60, d.y);
  vec2 q = d.xz / (max(d.y, 0.) + .22); q = vec2(.891 * q.x + .454 * q.y, .891 * q.y - .454 * q.x);
  vec3 wide = texture2D(uAirTile, q * .29 + vec2(.13 + uAirDrift, .37)).rgb, near_ = texture2D(uAirTile, q * .83 + vec2(.61 + uAirDrift * 1.7, .08)).rgb;
  float stroke = (wide.g - .5) * 1.3 + (near_.g - .5) * .9, sun = smoothstep(.1, .95, dot(d, uVisibleSun));
  c *= 1. + up * stroke * vec3(.30, .17, .10);
  float fine = texture2D(uAirTile, q * vec2(1.3, 2.1) + vec2(.27 + uAirDrift * 1.7, .44)).g;
  float ice = up * clamp(wide.r * smoothstep(.22, .78, .55 * near_.g + .45 * fine) * 1.25 + .10 * wide.b, 0., 1.);
  return c + ice * mix(vec3(62., 62., 46.), vec3(96., 76., 48.), sun);
}
`,he=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${re(D[0][1])};
  ${D.slice(1).map(([t,c],u)=>`c = mix(c, ${re(c)}, clamp((t - ${D[u][0].toFixed(2)}) / ${(t-D[u][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,T=[.16,.72];function _e({scene:t,build:c,phone:u=!1,halve:h,visibleSun:I,visibleSunOn:ae,billow:ie=!0,still:se=!1}){let a=new E(new Q(2900,48,32),new O({side:C,fog:!1,depthWrite:!1}));a.material.defines={USE_UV:""};let G={value:0};a.material.onBeforeCompile=e=>{e.uniforms.uAirTile=Z.air,e.uniforms.uAirDrift=G,e.uniforms.uVisibleSun=I,e.vertexShader=`varying vec3 vDomeDirection;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),e.fragmentShader=Se+he+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},a.material.customProgramCacheKey=()=>"sky-dome",a.renderOrder=2,t.add(a);let v=new P().load((u?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+c,e=>{h&&!u&&h(e),f.visible=!0});u&&(v.userData.halved=!0),v.colorSpace=j,v.wrapS=W;let M={value:0},R={value:0},Y={value:new J},i=null;ie&&(i=new P().load("./sky_billow.png?v="+c),i.wrapS=W,i.wrapT=F,i.minFilter=N,i.generateMipmaps=!1);let b=2500,ne=Math.tan(28.74*Math.PI/180),U=Math.tan(-12.196*Math.PI/180),B=b*.747*(ne-U),V=e=>new O({map:v,side:C,fog:!1,depthWrite:!1,transparent:e}),k=V(!0),z=V(!1);k.onBeforeCompile=z.onBeforeCompile=e=>{e.uniforms.uVisibleSun=I,e.uniforms.uVisibleSunOn=ae,e.uniforms.uSkyShift=M,e.uniforms.uSkyNear=R,i&&(e.uniforms.uSkyBillow=Y,e.uniforms.uSkyBillowMap={value:i}),e.vertexShader=`varying vec3 vSkyDirection;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),e.fragmentShader=ee+`varying vec3 vSkyDirection;
`+de+ye+(i?`#define SKY_BILLOW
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
       diffuseColor.a *= 1.0 - smoothstep(${T[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${T[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let s=new E(new X(b,b,B,96,3,!0),k),L=s.geometry,f=new E(L.clone(),z);for(let e of[L,f.geometry]){let{position:x,uv:o}=e.attributes,r=97,m=[];[T[1],T[0]].forEach((y,n)=>{for(let l=(n+1)*r;l<(n+2)*r;l++)x.setY(l,(y-.5)*B),o.setY(l,y)});for(let y of e===L?[0,2]:[1])for(let n=0;n<r-1;n++){let l=y*r+n,H=l+r;m.push(l,H,l+1,H,H+1,l+1)}e.setIndex(m)}f.renderOrder=3,f.visible=!!v.version,s.add(f),s.position.y=b*.747*U+B/2,s.renderOrder=-2,s.onBeforeRender=f.onBeforeRender=(e,x,o)=>{let r=o.matrixWorld.elements;R.value=1-K.smoothstep(Math.hypot(r[12]-14,r[14]),45,100)},t.add(s);let S=a.geometry.index.array,p=a.geometry.parameters.widthSegments*6,w=13.5*p,$=S.slice(w,w+2*p);S.copyWithin(w,w+2*p),S.set($.subarray(p),S.length-2*p),S.set($.subarray(0,p),S.length-p),a.material.onBeforeRender=(e,x,o,r)=>{let m=o.matrixWorld.elements,y=0;if(v.version&&s.visible&&k.visible&&k.opacity===1&&s.layers.test(o.layers)&&o.isPerspectiveCamera&&o.near<5&&m[12]**2+m[14]**2<1e6&&m[13]>-100&&m[13]<500){let n=o.projectionMatrix.elements;y=m[13]<0||n[2]||n[6]?1:2}r.setDrawRange(0,r.index.count-p*y)};let d=0,A=Math.PI*2,le=me*g.billowPeak/Math.sqrt(1.5);function q(e){d=e;let x=oe[0]*Math.sin(A*d/te[0])+oe[1]*Math.sin(A*d/te[1]);M.value=pe/360*x,G.value=d/9e3,Y.value.set(...ve.map(o=>le*Math.sin(A*d/o)))}function ce(e){se||q(d+e)}return{panoTex:v,billowTex:i,dome:a,band:s,mid:f,shift:M,near:R,update:ce,setTime:q,get t(){return d}}}export{ee as a,de as b,ye as c,D as d,_e as e};
