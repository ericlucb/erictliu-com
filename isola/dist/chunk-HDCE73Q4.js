import{a as be}from"./chunk-LNWIJK54.js";import{Ca as Se,Da as ee,Gb as le,Z as he,f as ne,fa as xe,ka as ye,oa as ge,pb as we,s as ie,t as fe,tb as ke,xa as ce,y as de,za as Q}from"./chunk-HVZF5DDO.js";var _e=`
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
`;var X={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var Be=1.5,Ee=[378,137],Me=[.85,.15],ze=2.35,He=[150,118,176],Pe=[31,47,71],te=e=>e.toFixed(5),Ne="float skyRate(float v){ float r = "+te(X.rateStops[0][1])+`;
`+X.rateStops.slice(1).map(([e,p],d)=>{let[a]=X.rateStops[d];return` r = mix(r, ${te(p)}, clamp((v - ${te(a)}) / ${te(e-a)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,Ie=`uniform float uSkyShift, uSkyNear;
`+Ne+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,$e=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,oe=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],Te=e=>`vec3(${[e>>16,e>>8&255,e&255].map(p=>p.toFixed(1)).join(",")})`,Ce=[[44,.84,.2,1.15,.52,.105,.62],[-70,.76,-.16,-1.25,.46,.095,.5],[168,.84,.18,1.2,.44,.09,.5]],K=e=>e.toFixed(4),Oe=Ce.map(([e,p,d,a,u,f,y])=>{let T=e*Math.PI/180,n=[Math.cos(T),Math.sin(T)],v=Math.abs(a),h=Math.sign(a),c=[Math.cos(T+d),Math.sin(T+d)];return{at:[n[0]*p-h*c[0]*v,n[1]*p-h*c[1]*v],R:v,out:c.map(x=>x*h),half:u/v,wide:f,strong:y}}),Ge=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
${Oe.map(e=>`    wisp(p, vec2(${e.at.map(K)}), ${K(e.R)}, vec2(${e.out.map(K)}), ${K(e.half)}, ${K(e.wide)}, ${K(e.strong)}, body, on);`).join(`
`)}
    tone = mix(tone, (textureLod(uAirTile, p * .19 + vec2(.13 + uAirDrift, .37), 4.).g - .5) * 1.1 * vec3(.30, .17, .10), over);
    ice = mix(ice, body * (.55 + .80 * smoothstep(.25, .80, textureLod(uAirTile, on + vec2(uAirDrift * 1.7, .44), 1.5).g)), over);
  }
  c *= 1. + tone;
  return c + ice * mix(vec3(62., 62., 46.), vec3(96., 76., 48.), sun);
}
`,We=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${Te(oe[0][1])};
  ${oe.slice(1).map(([e,p],d)=>`c = mix(c, ${Te(p)}, clamp((t - ${oe[d][0].toFixed(2)}) / ${(e-oe[d][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,ae=[.16,.72],pe=(()=>{let p=1867.5*Math.tan(-12.196*Math.PI/180);return{r:2500,foot:p,high:2500*.747*Math.tan(28.74*Math.PI/180)-p,shore:.717,drawn:1.22}})();function tt({scene:e,build:p,phone:d=!1,halve:a,visibleSun:u,visibleSunOn:f,billow:y=!0,still:T=!1}){let n=new ee(new ke(2900,48,32),new ce({side:ne,fog:!1,depthWrite:!1}));n.material.defines={USE_UV:""};let v={value:0};n.material.onBeforeCompile=o=>{o.uniforms.uAirTile=be.air,o.uniforms.uAirDrift=v,o.uniforms.uVisibleSun=u,o.vertexShader=`varying vec3 vDomeDirection;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),o.fragmentShader=Ge+We+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},n.material.customProgramCacheKey=()=>"sky-dome",n.renderOrder=2,e.add(n);let h=new le().load((d?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+p,o=>{a&&!d&&a(o),_.visible=!0});d&&(h.userData.halved=!0),h.colorSpace=he,h.wrapS=ie;let c={value:0},x={value:0},H={value:new ye},L={value:0},k={value:new ge},S=null;y&&(S=new le().load("./sky_billow.png?v="+p),S.wrapS=ie,S.wrapT=fe,S.minFilter=de,S.generateMipmaps=!1);let G=pe.r,B=pe.high,F=o=>new ce({map:h,side:ne,fog:!1,depthWrite:!1,transparent:o}),z=F(!0),U=F(!1);z.onBeforeCompile=U.onBeforeCompile=o=>{o.uniforms.uVisibleSun=u,o.uniforms.uVisibleSunOn=f,o.uniforms.uSkyShift=c,o.uniforms.uSkyNear=x,o.uniforms.uSkyHeads=H,S&&(o.uniforms.uSkyBillow=k,o.uniforms.uSkyBillowMap={value:S}),o.vertexShader=`varying vec3 vSkyDirection;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),o.fragmentShader=_e+`varying vec3 vSkyDirection; uniform vec4 uSkyHeads;
`+Ie+$e+(S?`#define SKY_BILLOW
uniform vec3 uSkyBillow; uniform sampler2D uSkyBillowMap;
`:"")+o.fragmentShader,o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`{ float hv = 0.717; float v = vMapUv.y;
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
         diffuseColor *= sampledDiffuseColor; }`),o.fragmentShader=o.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(${ae[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${ae[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let g=new ee(new we(G,G,B,96,3,!0),z),I=g.geometry,_=new ee(I.clone(),U);for(let o of[I,_.geometry]){let{position:$,uv:P}=o.attributes,C=97,Y=[];[ae[1],ae[0]].forEach((j,W)=>{for(let q=(W+1)*C;q<(W+2)*C;q++)$.setY(q,(j-.5)*B),P.setY(q,j)});for(let j of o===I?[0,2]:[1])for(let W=0;W<C-1;W++){let q=j*C+W,re=q+C;Y.push(q,re,q+1,re,re+1,q+1)}o.setIndex(Y)}_.renderOrder=3,_.visible=!!h.version,g.add(_),g.position.y=pe.foot+B/2,g.renderOrder=-2,g.onBeforeRender=_.onBeforeRender=(o,$,P)=>{let C=P.matrixWorld.elements;x.value=1-xe.smoothstep(Math.hypot(C[12]-14,C[14]),45,100)},e.add(g);let D=n.geometry.index.array,A=n.geometry.parameters.widthSegments*6,t=13.5*A,s=D.slice(t,t+2*A);D.copyWithin(t,t+2*A),D.set(s.subarray(A),D.length-2*A),D.set(s.subarray(0,A),D.length-A),n.material.onBeforeRender=(o,$,P,C)=>{let Y=P.matrixWorld.elements,j=0;if(h.version&&g.visible&&z.visible&&z.opacity===1&&g.layers.test(P.layers)&&P.isPerspectiveCamera&&P.near<5&&Y[12]**2+Y[14]**2<1e6&&Y[13]>-100&&Y[13]<500){let W=P.projectionMatrix.elements;j=Y[13]<0||W[2]||W[6]?1:2}C.setDrawRange(0,C.index.count-A*j)};let i=0,m=Math.PI*2,R=ze*X.billowPeak/Math.sqrt(1.5);function E(o){i=o;let $=Me[0]*Math.sin(m*i/Ee[0])+Me[1]*Math.sin(m*i/Ee[1]);c.value=Be/360*$,v.value=i/9e3,k.value.set(...Pe.map(P=>R*Math.sin(m*i/P)))}let l=!1,b=0;function w(o){if(!L.value){H.value.w=b=0;return}b+=o,H.value.set(...He.map($=>L.value*.095*(.5-.5*Math.cos(m*b/$))),L.value)}function M(o){T||(l||E(i+o),w(o))}return{hold(o){l=o},airDrift:v,panoTex:h,billowTex:S,dome:n,band:g,mid:_,shift:c,near:x,grown:L,update:M,setTime:E,get t(){return i},set still(o){T=o}}}var{sin:ue,cos:me,PI:qe,floor:se}=Math,Fe=[[-1.7015,-3.519],[5.169,-3.519]],Ae=.212,Ue=(e,p,d)=>{let a=Math.imul(e,374761393)^Math.imul(p,668265263)^Math.imul(d,1440662683);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296},ve=(e,p,d)=>{let a=se(e),u=se(p),f=se(d),y=c=>c*c*(3-2*c),T=y(e-a),n=y(p-u),v=y(d-f),h=0;for(let c=0;c<8;c++)h+=Ue(a+(c&1),u+(c>>1&1),f+(c>>2))*(c&1?T:1-T)*(c&2?n:1-n)*(c&4?v:1-v);return h-.5},De=[[7.72,.36,.026,.01],[7.98,.36,.03,.014],[8.16,.36,.026,.015],[8.34,.36,.034,.016],[8.52,.36,.028,.015],[8.7,.36,.036,.014],[8.86,.36,.03,.011],[8.975,.36,.03,.007],[9.012,.364,.03,.005],[9.04,.381,.03,.006],[9.062,.388,.03,.007],[9.105,.39,.032,.008],[9.143,.388,.032,.006],[9.158,.4,.034,.005],[9.17,.416,.036,.006],[9.205,.42,.04,.01],[9.234,.416,.044,.011],[9.249,.402,.05,.01],[9.258,.35,.06,.009],[9.266,.285,.05,.008],[9.266,.232,.024,.004],[9.256,Ae,.012,0],[9.12,Ae,.012,0]];function st(e=!1){let p=e?2:5,d=e?2:3,a=e?De.filter((h,c)=>![1,3,5,8,10,11,13,19].includes(c)):De,u=4*(p+d),f=[],y=[],T=[];Fe.forEach(([h,c],x)=>{let H=f.length/3,L=x?-.01:.012;a.forEach(([k,S,G,B],F)=>{for(let z=0;z<=u;z++){let U=se(z%u/(p+d)),g=z%u%(p+d),I=S-G,_,D;if(g<p)_=S,D=-I+2*I*g/p;else{let b=(g-p)/d*qe/2;_=I+G*me(b),D=I+G*ue(b)}let[A,t]=[[_,D],[-D,_],[-_,-D],[D,-_]][U],s=k>9.15,i=g>=p||g===0?.55:1,m=1+B*(1.5*ve(A*3.1+7*x,k*2.3,t*3.1+5)+1*ve(A*9+3,k*7,t*9+11*x))/S*i,R=s?(.008*A/S*(x?1:-1)+.005*t/S)*(S>.3?1:Math.max(0,(S-.215)/.085))*(k>9.2?1:.55)+(S>.25?.01*ve(A*6,3+x,t*6)-.004:0):0,E=L*(s?-1.3:1);if(A*=m,t*=m,f.push(h+A*me(E)-t*ue(E),k+R,c+t*me(E)+A*ue(E)),y.push(.13+.37*x+(U%2?.22:0)+.24*D,.1+.4*(k-7.7)),!F||z===u)continue;let l=H+F*(u+1)+z;T.push(l-u-1,l,l+1,l-u-1,l+1,l-u)}})});let n=new Se;n.setAttribute("position",new Q(new Float32Array(f),3)),n.setAttribute("uv",new Q(new Float32Array(y),2)),n.setIndex(T),n.computeVertexNormals();let v=n.attributes.normal;for(let h=0;h<v.count;h+=u+1){let c=h,x=h+u,H=[v.getX(c)+v.getX(x),v.getY(c)+v.getY(x),v.getZ(c)+v.getZ(x)],L=Math.hypot(...H)||1;for(let k of[c,x])v.setXYZ(k,H[0]/L,H[1]/L,H[2]/L)}return n.setAttribute("color",new Q(new Uint8Array(v.count*4).fill(255),4,!0)),n.computeBoundingBox(),n.computeBoundingSphere(),n}var rt=`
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
`;var J=[2.377,1.745,-8.098],Ye=e=>e.toFixed(3),it=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${J.map(Ye).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{sin:O,cos:N,PI:V,min:Ve}=Math,je=2*V,r=.235,Re=.1,pt={front:{x:1.119,y:1.335,z:.978,wall:.76},rear:{x:J[0],y:J[1]-Re,z:J[2],wall:-7.785}};function ut(e,p,d,a){let{x:u,y:f,z:y}=p,T=Math.abs(p.z-p.wall),n={iron:3,dark:7,lamp:8,copper:9},v=(t,s,i)=>[u+t,f+s,p.wall+d*i],h=t=>t.map(s=>v(...s)),c=(t,s)=>{let i=e.index.length,m=[],R=e.put;e.put=(l,...b)=>{let w=R(l,...b);return m[w]=l,w},s(),e.put=R;let E=0;for(let l=i;l<e.index.length;l+=3){let[b,w,M]=[0,1,2].map(o=>m[e.index[l+o]].map(($,P)=>$-t[P]));E+=b[0]*(w[1]*M[2]-w[2]*M[1])+b[1]*(w[2]*M[0]-w[0]*M[2])+b[2]*(w[0]*M[1]-w[1]*M[0])}if(E<0)for(let l=i;l<e.index.length;l+=3){let b=e.index[l+1];e.index[l+1]=e.index[l+2],e.index[l+2]=b}},x=(t,s,i=!1)=>c([u,f+(t[0][0]+t.at(-1)[0])/2,y],()=>{for(let m=0;m<6;m++)e.net(t.length-1,1,(R,E,l,b)=>{let w=(m+l)*V/3,[M,o]=t[b];e.put([u+o*N(w),f+M,y+o*O(w)],i?R*2-1:o*R,i?M/r:M,s)})}),H=(t,s,i)=>c([u,f+t[0][0],y],()=>e.turned([u,f,y],[0,1,0],t,s,i)),L=t=>.074+.029*t/r;e.id=80,x([[0,L(0)-.004],[r,L(r)-.004]],n.lamp,!0),e.id=81,x(a?[[-.05,.01],[-.046,.03],[-.031,.05],[-.017,.08],[-.007,.087],[.003,.087],[.004,.066]]:[[-.05,.01],[-.017,.08],[.003,.087],[.004,.066]],n.iron),a&&H([[-.086,0],[-.083,.0065],[-.075,.0098],[-.067,.0065],[-.062,.005],[-.05,.014]],n.iron,9);for(let t=0;t<6;t++){let s=t*V/3,i=m=>[u+L(m)*N(s),f+m,y+L(m)*O(s)];c([u+.09*N(s),f+r/2,y+.09*O(s)],()=>e.cord([i(-.004),i(r+.002)],a?.0066:.006,n.iron,a?6:3,null,[N(s),0,O(s)]))}if(a){let t=r*.7,s=L(t);x([[t-.0042,s-.01],[t-.0042,s+.0022],[t+.0042,s+.0028],[t+.0042,s-.01]],n.iron)}if(x([[r-.005,.092],[r-.005,.112],[r+.01,.112]],n.iron),e.id=82,x(a?[[r+.012,.1],[r+.004,.134],[r+.01,.135],[r+.023,.113],[r+.041,.083],[r+.06,.057],[r+.08,.043],[r+.082,.02]]:[[r+.004,.134],[r+.041,.083],[r+.08,.043]],n.copper),e.id=83,H([[r+.076,.03],[r+.108,.03]],n.dark,a?10:6),a)for(let t=0;t<6;t++){let s=(t+.5)*V/3,i=.034;c([u+i*N(s),f+r+.09,y+i*O(s)],()=>e.cord([[u+i*N(s),f+r+.074,y+i*O(s)],[u+i*N(s),f+r+.108,y+i*O(s)]],.005,n.copper,4,null,[N(s),0,O(s)]))}e.id=84,x([[r+.104,.03],[r+.102,.053],[r+.107,.054],[r+.12,.035],[r+.133,.015],[r+.139,.008]],n.copper),a&&H([[r+.134,.008],[r+.141,.0125],[r+.149,.0125],[r+.156,.006],[r+.158,.004],[r+.16,0]],n.copper,10),e.id=85;let k=r+.222,S=(t,s,i)=>Array.from({length:a?15:7},(m,R,E=a?14:6)=>{let l=R/E*je;return[u+(i?t*N(l):0),s+t*O(l),y+(i?0:t*N(l))]});c([u,f+r+.172,y],()=>e.cord(S(.0165,f+r+.173,!0),.0032,n.iron,a?6:3,null,[0,.01,1])),a&&c([u,f+r+.2,y],()=>e.cord(S(.015,f+r+.2005,!1),.0032,n.iron,6,null,[1,.01,0]));let G=k-.07,B=[[-.15,8e-4],[-.141,.0085],[-.126,.0165],[-.11,.015],[-.098,.0085],[-.09,.01],[-.078,.0205],[.078,.0205],[.09,.01],[.098,.0085],[.11,.015],[.126,.0165],[.141,.0085],[.15,8e-4]],F=a?B:[B[0],B[2],B[4],B[6],B[7],B[9],B[11],B[13]];if(e.id=86,c(v(0,G,-.004),()=>{for(let t=0;t<(a?4:1);t++)e.net(F.length-1,1,(s,i,m,R)=>{let[E,l]=F[R],b=Ve(.004,l*.45),w=.0085,M=a?[[-l,-.004],[-l+b,w],[0,w+(Math.abs(E)>.1?.0034:6e-4)],[l-b,w],[l,-.004]][t+m]:[m?l:-l,w];e.put(v(M[0],G+E,M[1]),M[0],E,n.iron)})}),a)for(let t of[-.05,.05]){let s=v(0,G+t,.008);c(s,()=>e.turned(s,[0,0,d],[[0,.0098],[.002,.0098],[.0025,.008],[.0062,.007],[.0085,.004],[.0092,0]],n.copper,9))}let z=(t,s,i,m,R,E,l)=>Array.from({length:l+1},(b,w)=>{let M=w/l,o=R+E*M,$=i+(m-i)*M**.8;return[0,s+$*O(o),t+$*N(o)]}),U=(t,s)=>{let i=h(t),m=i[i.length>>1];c(m,()=>e.cord(i,s,n.iron,a?6:3,a?R=>1+.1*N(4*R):null,[1,0,0]))};e.id=87,U([[0,k,.004],[0,k,T*.5],[0,k,T-.004],...z(T+.004,k+.031,.031,.007,-V/2,a?8.4:5,a?22:6)],t=>.0078-.0036*t);let g=.02,I=k-.15,_=T*.66-g,D=.137,A=Array.from({length:a?11:4},(t,s,i=a?10:3)=>{let m=s/i*V/2;return[0,I+D*O(m),g+_*(1-N(m))]});if(U([...z(g+.021,I,.021,.005,V,a?7.2:4,a?16:4).reverse(),...A.slice(1),...z(g+_,I+D-.02,.02,.005,V/2,a?-7:-4,a?16:4).slice(1)],t=>.0068-.003*Math.abs(2*t-1)),a){let t=v(0,k-.006,g+_*.93);c(t,()=>e.turned(v(0,k-.0185,g+_*.93),[0,1,0],[[0,.0095],[.003,.0112],[.024,.0112],[.027,.0095]],n.copper,8))}}var Z=e=>e.toFixed(4),mt=`
vec3 lampGlass(vec3 p,vec4 m,vec3 n,vec3 e,float px){
  vec3 q=vec3(uDoorAt.xy+p.xy-uDoorLamp.xy,p.z-(uDoorLamp.z-uDoorAt.z)*uDoorAt.w); float u=m.x,v=m.y,sunny=step(0.,uDoorAt.w), facet=floor(atan(n.z,n.x)*.955+3.);

  vec2 lean=.0022*vec2(sin(v*6.+facet*2.1)+.4*sin(v*13.+u*2.),sin(u*3.+facet*1.7)*.8);
  vec3 s=q+vec3(lean.x*n.z,lean.y,-lean.x*n.x), eye=e;
  vec3 cup=s-eye*(dot(s.xz,eye.xz)/max(.03,dot(eye.xz,eye.xz))), back=2.*cup-s;
  float r=length(cup.xz), aa=px*.8;
  vec2 fl=vec2(r,cup.y-${Z(Re+.004)}); float tall=fl.y>0.?.36:.95; float flame=length(vec2(fl.x*(1.+13.*max(0.,fl.y)),fl.y*tall));
  float halo=exp(-15.*length(vec2(fl.x,fl.y*.66)));
  vec3 c=mix(vec3(.36,.150,.036),vec3(1.08,.62,.205),clamp(.10+1.12*halo,0.,1.));
  c*=.90+.20*drNoise(vec2(u*2.+facet*3.,v*5.));

  float g=mod(atan(back.z,back.x)+.5236,1.0472)-.5236, post=length(back.xz)*abs(sin(g)), rail=abs(back.y-${Z(r*.7)});
  float inside=smoothstep(.0,.006,back.y)*smoothstep(${Z(r)},${Z(r-.006)},back.y);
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

  float edge=min((1.-abs(u))*.042,min(v,1.-v)*${Z(r)});
  return c*mix(.42,1.,smoothstep(.0045,.0150,edge));
}
`;export{it as a,pt as b,ut as c,mt as d,_e as e,Ie as f,$e as g,oe as h,pe as i,tt as j,Fe as k,st as l,rt as m};
