import{a as xe}from"./chunk-BAVQYEY7.js";import{Ca as ve,Da as j,Fb as re,Z as ue,f as te,fa as me,oa as fe,ob as de,s as oe,sb as he,t as le,xa as se,y as pe,za as K}from"./chunk-3CJ6TN35.js";var ye=`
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
`;var Y={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var _e=1.5,Se=[378,137],ge=[.85,.15],De=2.35,Me=[31,47,71],X=o=>o.toFixed(5),Ae="float skyRate(float v){ float r = "+X(Y.rateStops[0][1])+`;
`+Y.rateStops.slice(1).map(([o,u],y)=>{let[a]=Y.rateStops[y];return` r = mix(r, ${X(u)}, clamp((v - ${X(a)}) / ${X(o-a)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,Re=`uniform float uSkyShift, uSkyNear;
`+Ae+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,Le=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,J=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],we=o=>`vec3(${[o>>16,o>>8&255,o&255].map(u=>u.toFixed(1)).join(",")})`,Be=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
`,ze=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${we(J[0][1])};
  ${J.slice(1).map(([o,u],y)=>`c = mix(c, ${we(u)}, clamp((t - ${J[y][0].toFixed(2)}) / ${(o-J[y][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,Z=[.16,.72],ae=(()=>{let u=1867.5*Math.tan(-12.196*Math.PI/180);return{r:2500,foot:u,high:2500*.747*Math.tan(28.74*Math.PI/180)-u,shore:.717,drawn:1.22}})();function Fe({scene:o,build:u,phone:y=!1,halve:a,visibleSun:p,visibleSunOn:v,billow:S=!0,still:N=!1}){let n=new j(new he(2900,48,32),new se({side:te,fog:!1,depthWrite:!1}));n.material.defines={USE_UV:""};let d={value:0};n.material.onBeforeCompile=e=>{e.uniforms.uAirTile=xe.air,e.uniforms.uAirDrift=d,e.uniforms.uVisibleSun=p,e.vertexShader=`varying vec3 vDomeDirection;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),e.fragmentShader=Be+ze+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},n.material.customProgramCacheKey=()=>"sky-dome",n.renderOrder=2,o.add(n);let w=new re().load((y?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+u,e=>{a&&!y&&a(e),E.visible=!0});y&&(w.userData.halved=!0),w.colorSpace=ue,w.wrapS=oe;let i={value:0},h={value:0},z={value:new fe},g=null;S&&(g=new re().load("./sky_billow.png?v="+u),g.wrapS=oe,g.wrapT=le,g.minFilter=pe,g.generateMipmaps=!1);let k=ae.r,R=ae.high,G=e=>new se({map:w,side:te,fog:!1,depthWrite:!1,transparent:e}),A=G(!0),q=G(!1);A.onBeforeCompile=q.onBeforeCompile=e=>{e.uniforms.uVisibleSun=p,e.uniforms.uVisibleSunOn=v,e.uniforms.uSkyShift=i,e.uniforms.uSkyNear=h,g&&(e.uniforms.uSkyBillow=z,e.uniforms.uSkyBillowMap={value:g}),e.vertexShader=`varying vec3 vSkyDirection;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),e.fragmentShader=ye+`varying vec3 vSkyDirection;
`+Re+Le+(g?`#define SKY_BILLOW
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
       diffuseColor.a *= 1.0 - smoothstep(${Z[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${Z[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let b=new j(new de(k,k,R,96,3,!0),A),W=b.geometry,E=new j(W.clone(),q);for(let e of[W,E.geometry]){let{position:x,uv:l}=e.attributes,m=97,M=[];[Z[1],Z[0]].forEach((C,O)=>{for(let $=(O+1)*m;$<(O+2)*m;$++)x.setY($,(C-.5)*R),l.setY($,C)});for(let C of e===W?[0,2]:[1])for(let O=0;O<m-1;O++){let $=C*m+O,ee=$+m;M.push($,ee,$+1,ee,ee+1,$+1)}e.setIndex(M)}E.renderOrder=3,E.visible=!!w.version,b.add(E),b.position.y=ae.foot+R/2,b.renderOrder=-2,b.onBeforeRender=E.onBeforeRender=(e,x,l)=>{let m=l.matrixWorld.elements;h.value=1-me.smoothstep(Math.hypot(m[12]-14,m[14]),45,100)},o.add(b);let L=n.geometry.index.array,T=n.geometry.parameters.widthSegments*6,B=13.5*T,P=L.slice(B,B+2*T);L.copyWithin(B,B+2*T),L.set(P.subarray(T),L.length-2*T),L.set(P.subarray(0,T),L.length-T),n.material.onBeforeRender=(e,x,l,m)=>{let M=l.matrixWorld.elements,C=0;if(w.version&&b.visible&&A.visible&&A.opacity===1&&b.layers.test(l.layers)&&l.isPerspectiveCamera&&l.near<5&&M[12]**2+M[14]**2<1e6&&M[13]>-100&&M[13]<500){let O=l.projectionMatrix.elements;C=M[13]<0||O[2]||O[6]?1:2}m.setDrawRange(0,m.index.count-T*C)};let t=0,s=Math.PI*2,c=De*Y.billowPeak/Math.sqrt(1.5);function f(e){t=e;let x=ge[0]*Math.sin(s*t/Se[0])+ge[1]*Math.sin(s*t/Se[1]);i.value=_e/360*x,d.value=t/9e3,z.value.set(...Me.map(l=>c*Math.sin(s*t/l)))}let _=!1;function D(e){!N&&!_&&f(t+e)}return{hold(e){_=e},airDrift:d,panoTex:w,billowTex:g,dome:n,band:b,mid:E,shift:i,near:h,update:D,setTime:f,get t(){return t}}}var{sin:ne,cos:ie,PI:He,floor:Q}=Math,Ne=[[-1.7015,-3.519],[5.169,-3.519]],ke=.212,Pe=(o,u,y)=>{let a=Math.imul(o,374761393)^Math.imul(u,668265263)^Math.imul(y,1440662683);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296},ce=(o,u,y)=>{let a=Q(o),p=Q(u),v=Q(y),S=i=>i*i*(3-2*i),N=S(o-a),n=S(u-p),d=S(y-v),w=0;for(let i=0;i<8;i++)w+=Pe(a+(i&1),p+(i>>1&1),v+(i>>2))*(i&1?N:1-N)*(i&2?n:1-n)*(i&4?d:1-d);return w-.5},be=[[7.72,.36,.026,.01],[7.98,.36,.03,.014],[8.16,.36,.026,.015],[8.34,.36,.034,.016],[8.52,.36,.028,.015],[8.7,.36,.036,.014],[8.86,.36,.03,.011],[8.975,.36,.03,.007],[9.012,.364,.03,.005],[9.04,.381,.03,.006],[9.062,.388,.03,.007],[9.105,.39,.032,.008],[9.143,.388,.032,.006],[9.158,.4,.034,.005],[9.17,.416,.036,.006],[9.205,.42,.04,.01],[9.234,.416,.044,.011],[9.249,.402,.05,.01],[9.258,.35,.06,.009],[9.266,.285,.05,.008],[9.266,.232,.024,.004],[9.256,ke,.012,0],[9.12,ke,.012,0]];function je(o=!1){let u=o?2:5,y=o?2:3,a=o?be.filter((w,i)=>![1,3,5,8,10,11,13,19].includes(i)):be,p=4*(u+y),v=[],S=[],N=[];Ne.forEach(([w,i],h)=>{let z=v.length/3,g=h?-.01:.012;a.forEach(([k,R,G,A],q)=>{for(let b=0;b<=p;b++){let W=Q(b%p/(u+y)),E=b%p%(u+y),L=R-G,T,B;if(E<u)T=R,B=-L+2*L*E/u;else{let x=(E-u)/y*He/2;T=L+G*ie(x),B=L+G*ne(x)}let[P,t]=[[T,B],[-B,T],[-T,-B],[B,-T]][W],s=k>9.15,c=E>=u||E===0?.55:1,f=1+A*(1.5*ce(P*3.1+7*h,k*2.3,t*3.1+5)+1*ce(P*9+3,k*7,t*9+11*h))/R*c,_=s?(.008*P/R*(h?1:-1)+.005*t/R)*(R>.3?1:Math.max(0,(R-.215)/.085))*(k>9.2?1:.55)+(R>.25?.01*ce(P*6,3+h,t*6)-.004:0):0,D=g*(s?-1.3:1);if(P*=f,t*=f,v.push(w+P*ie(D)-t*ne(D),k+_,i+t*ie(D)+P*ne(D)),S.push(.13+.37*h+(W%2?.22:0)+.24*B,.1+.4*(k-7.7)),!q||b===p)continue;let e=z+q*(p+1)+b;N.push(e-p-1,e,e+1,e-p-1,e+1,e-p)}})});let n=new ve;n.setAttribute("position",new K(new Float32Array(v),3)),n.setAttribute("uv",new K(new Float32Array(S),2)),n.setIndex(N),n.computeVertexNormals();let d=n.attributes.normal;for(let w=0;w<d.count;w+=p+1){let i=w,h=w+p,z=[d.getX(i)+d.getX(h),d.getY(i)+d.getY(h),d.getZ(i)+d.getZ(h)],g=Math.hypot(...z)||1;for(let k of[i,h])d.setXYZ(k,z[0]/g,z[1]/g,z[2]/g)}return n.setAttribute("color",new K(new Uint8Array(d.count*4).fill(255),4,!0)),n.computeBoundingBox(),n.computeBoundingSphere(),n}var Xe=`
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
`;var F=[2.377,1.745,-8.098],Ce=o=>o.toFixed(3),Ze=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${F.map(Ce).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{sin:I,cos:H,PI:U,min:Oe}=Math,Ie=2*U,r=.235,Ee=.1,t0={front:{x:1.119,y:1.335,z:.978,wall:.76},rear:{x:F[0],y:F[1]-Ee,z:F[2],wall:-7.785}};function o0(o,u,y,a){let{x:p,y:v,z:S}=u,N=Math.abs(u.z-u.wall),n={iron:3,dark:7,lamp:8,copper:9},d=(t,s,c)=>[p+t,v+s,u.wall+y*c],w=t=>t.map(s=>d(...s)),i=(t,s)=>{let c=o.index.length,f=[],_=o.put;o.put=(e,...x)=>{let l=_(e,...x);return f[l]=e,l},s(),o.put=_;let D=0;for(let e=c;e<o.index.length;e+=3){let[x,l,m]=[0,1,2].map(M=>f[o.index[e+M]].map((C,O)=>C-t[O]));D+=x[0]*(l[1]*m[2]-l[2]*m[1])+x[1]*(l[2]*m[0]-l[0]*m[2])+x[2]*(l[0]*m[1]-l[1]*m[0])}if(D<0)for(let e=c;e<o.index.length;e+=3){let x=o.index[e+1];o.index[e+1]=o.index[e+2],o.index[e+2]=x}},h=(t,s,c=!1)=>i([p,v+(t[0][0]+t.at(-1)[0])/2,S],()=>{for(let f=0;f<6;f++)o.net(t.length-1,1,(_,D,e,x)=>{let l=(f+e)*U/3,[m,M]=t[x];o.put([p+M*H(l),v+m,S+M*I(l)],c?_*2-1:M*_,c?m/r:m,s)})}),z=(t,s,c)=>i([p,v+t[0][0],S],()=>o.turned([p,v,S],[0,1,0],t,s,c)),g=t=>.074+.029*t/r;o.id=80,h([[0,g(0)-.004],[r,g(r)-.004]],n.lamp,!0),o.id=81,h(a?[[-.05,.01],[-.046,.03],[-.031,.05],[-.017,.08],[-.007,.087],[.003,.087],[.004,.066]]:[[-.05,.01],[-.017,.08],[.003,.087],[.004,.066]],n.iron),a&&z([[-.086,0],[-.083,.0065],[-.075,.0098],[-.067,.0065],[-.062,.005],[-.05,.014]],n.iron,9);for(let t=0;t<6;t++){let s=t*U/3,c=f=>[p+g(f)*H(s),v+f,S+g(f)*I(s)];i([p+.09*H(s),v+r/2,S+.09*I(s)],()=>o.cord([c(-.004),c(r+.002)],a?.0066:.006,n.iron,a?6:3,null,[H(s),0,I(s)]))}if(a){let t=r*.7,s=g(t);h([[t-.0042,s-.01],[t-.0042,s+.0022],[t+.0042,s+.0028],[t+.0042,s-.01]],n.iron)}if(h([[r-.005,.092],[r-.005,.112],[r+.01,.112]],n.iron),o.id=82,h(a?[[r+.012,.1],[r+.004,.134],[r+.01,.135],[r+.023,.113],[r+.041,.083],[r+.06,.057],[r+.08,.043],[r+.082,.02]]:[[r+.004,.134],[r+.041,.083],[r+.08,.043]],n.copper),o.id=83,z([[r+.076,.03],[r+.108,.03]],n.dark,a?10:6),a)for(let t=0;t<6;t++){let s=(t+.5)*U/3,c=.034;i([p+c*H(s),v+r+.09,S+c*I(s)],()=>o.cord([[p+c*H(s),v+r+.074,S+c*I(s)],[p+c*H(s),v+r+.108,S+c*I(s)]],.005,n.copper,4,null,[H(s),0,I(s)]))}o.id=84,h([[r+.104,.03],[r+.102,.053],[r+.107,.054],[r+.12,.035],[r+.133,.015],[r+.139,.008]],n.copper),a&&z([[r+.134,.008],[r+.141,.0125],[r+.149,.0125],[r+.156,.006],[r+.158,.004],[r+.16,0]],n.copper,10),o.id=85;let k=r+.222,R=(t,s,c)=>Array.from({length:a?15:7},(f,_,D=a?14:6)=>{let e=_/D*Ie;return[p+(c?t*H(e):0),s+t*I(e),S+(c?0:t*H(e))]});i([p,v+r+.172,S],()=>o.cord(R(.0165,v+r+.173,!0),.0032,n.iron,a?6:3,null,[0,.01,1])),a&&i([p,v+r+.2,S],()=>o.cord(R(.015,v+r+.2005,!1),.0032,n.iron,6,null,[1,.01,0]));let G=k-.07,A=[[-.15,8e-4],[-.141,.0085],[-.126,.0165],[-.11,.015],[-.098,.0085],[-.09,.01],[-.078,.0205],[.078,.0205],[.09,.01],[.098,.0085],[.11,.015],[.126,.0165],[.141,.0085],[.15,8e-4]],q=a?A:[A[0],A[2],A[4],A[6],A[7],A[9],A[11],A[13]];if(o.id=86,i(d(0,G,-.004),()=>{for(let t=0;t<(a?4:1);t++)o.net(q.length-1,1,(s,c,f,_)=>{let[D,e]=q[_],x=Oe(.004,e*.45),l=.0085,m=a?[[-e,-.004],[-e+x,l],[0,l+(Math.abs(D)>.1?.0034:6e-4)],[e-x,l],[e,-.004]][t+f]:[f?e:-e,l];o.put(d(m[0],G+D,m[1]),m[0],D,n.iron)})}),a)for(let t of[-.05,.05]){let s=d(0,G+t,.008);i(s,()=>o.turned(s,[0,0,y],[[0,.0098],[.002,.0098],[.0025,.008],[.0062,.007],[.0085,.004],[.0092,0]],n.copper,9))}let b=(t,s,c,f,_,D,e)=>Array.from({length:e+1},(x,l)=>{let m=l/e,M=_+D*m,C=c+(f-c)*m**.8;return[0,s+C*I(M),t+C*H(M)]}),W=(t,s)=>{let c=w(t),f=c[c.length>>1];i(f,()=>o.cord(c,s,n.iron,a?6:3,a?_=>1+.1*H(4*_):null,[1,0,0]))};o.id=87,W([[0,k,.004],[0,k,N*.5],[0,k,N-.004],...b(N+.004,k+.031,.031,.007,-U/2,a?8.4:5,a?22:6)],t=>.0078-.0036*t);let E=.02,L=k-.15,T=N*.66-E,B=.137,P=Array.from({length:a?11:4},(t,s,c=a?10:3)=>{let f=s/c*U/2;return[0,L+B*I(f),E+T*(1-H(f))]});if(W([...b(E+.021,L,.021,.005,U,a?7.2:4,a?16:4).reverse(),...P.slice(1),...b(E+T,L+B-.02,.02,.005,U/2,a?-7:-4,a?16:4).slice(1)],t=>.0068-.003*Math.abs(2*t-1)),a){let t=d(0,k-.006,E+T*.93);i(t,()=>o.turned(d(0,k-.0185,E+T*.93),[0,1,0],[[0,.0095],[.003,.0112],[.024,.0112],[.027,.0095]],n.copper,8))}}var V=o=>o.toFixed(4),s0=`
vec3 lampGlass(vec3 p,vec4 m,vec3 n,vec3 e,float px){
  vec3 q=vec3(uDoorAt.xy+p.xy-uDoorLamp.xy,p.z-(uDoorLamp.z-uDoorAt.z)*uDoorAt.w); float u=m.x,v=m.y,sunny=step(0.,uDoorAt.w), facet=floor(atan(n.z,n.x)*.955+3.);

  vec2 lean=.0022*vec2(sin(v*6.+facet*2.1)+.4*sin(v*13.+u*2.),sin(u*3.+facet*1.7)*.8);
  vec3 s=q+vec3(lean.x*n.z,lean.y,-lean.x*n.x), eye=e;
  vec3 cup=s-eye*(dot(s.xz,eye.xz)/max(.03,dot(eye.xz,eye.xz))), back=2.*cup-s;
  float r=length(cup.xz), aa=px*.8;
  vec2 fl=vec2(r,cup.y-${V(Ee+.004)}); float tall=fl.y>0.?.36:.95; float flame=length(vec2(fl.x*(1.+13.*max(0.,fl.y)),fl.y*tall));
  float halo=exp(-15.*length(vec2(fl.x,fl.y*.66)));
  vec3 c=mix(vec3(.36,.150,.036),vec3(1.08,.62,.205),clamp(.10+1.12*halo,0.,1.));
  c*=.90+.20*drNoise(vec2(u*2.+facet*3.,v*5.));

  float g=mod(atan(back.z,back.x)+.5236,1.0472)-.5236, post=length(back.xz)*abs(sin(g)), rail=abs(back.y-${V(r*.7)});
  float inside=smoothstep(.0,.006,back.y)*smoothstep(${V(r)},${V(r-.006)},back.y);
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

  float edge=min((1.-abs(u))*.042,min(v,1.-v)*${V(r)});
  return c*mix(.42,1.,smoothstep(.0045,.0150,edge));
}
`;export{ye as a,Re as b,Le as c,J as d,ae as e,Fe as f,Ze as g,Ne as h,je as i,Xe as j,t0 as k,o0 as l,s0 as m};
