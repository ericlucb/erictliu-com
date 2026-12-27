import{a as ue}from"./chunk-4HZYMVG5.js";import{Ea as j,Gb as oe,_ as ie,f as Z,ga as ne,pa as ce,pb as le,t as ee,tb as pe,u as ae,ya as te,z as se}from"./chunk-DLDDRSCC.js";var me=`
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
`;var U={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var xe=1.5,fe=[378,137],ve=[.85,.15],Se=2.35,ge=[31,47,71],K=o=>o.toFixed(5),ke="float skyRate(float v){ float r = "+K(U.rateStops[0][1])+`;
`+U.rateStops.slice(1).map(([o,f],T)=>{let[s]=U.rateStops[T];return` r = mix(r, ${K(f)}, clamp((v - ${K(s)}) / ${K(o-s)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,we=`uniform float uSkyShift, uSkyNear;
`+ke+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,Ee=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,J=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],de=o=>`vec3(${[o>>16,o>>8&255,o&255].map(f=>f.toFixed(1)).join(",")})`,be=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
`,_e=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${de(J[0][1])};
  ${J.slice(1).map(([o,f],T)=>`c = mix(c, ${de(f)}, clamp((t - ${J[T][0].toFixed(2)}) / ${(o-J[T][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,X=[.16,.72],re=(()=>{let f=1867.5*Math.tan(-12.196*Math.PI/180);return{r:2500,foot:f,high:2500*.747*Math.tan(28.74*Math.PI/180)-f,shore:.717,drawn:1.22}})();function Pe({scene:o,build:f,phone:T=!1,halve:s,visibleSun:v,visibleSunOn:d,billow:x=!0,still:I=!1}){let l=new j(new pe(2900,48,32),new te({side:Z,fog:!1,depthWrite:!1}));l.material.defines={USE_UV:""};let L={value:0};l.material.onBeforeCompile=e=>{e.uniforms.uAirTile=ue.air,e.uniforms.uAirDrift=L,e.uniforms.uVisibleSun=v,e.vertexShader=`varying vec3 vDomeDirection;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),e.fragmentShader=be+_e+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},l.material.customProgramCacheKey=()=>"sky-dome",l.renderOrder=2,o.add(l);let H=new oe().load((T?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+f,e=>{s&&!T&&s(e),k.visible=!0});T&&(H.userData.halved=!0),H.colorSpace=ie,H.wrapS=ee;let S={value:0},B={value:0},W={value:new ce},h=null;x&&(h=new oe().load("./sky_billow.png?v="+f),h.wrapS=ee,h.wrapT=ae,h.minFilter=se,h.generateMipmaps=!1);let M=re.r,G=re.high,$=e=>new te({map:H,side:Z,fog:!1,depthWrite:!1,transparent:e}),g=$(!0),q=$(!1);g.onBeforeCompile=q.onBeforeCompile=e=>{e.uniforms.uVisibleSun=v,e.uniforms.uVisibleSunOn=d,e.uniforms.uSkyShift=S,e.uniforms.uSkyNear=B,h&&(e.uniforms.uSkyBillow=W,e.uniforms.uSkyBillowMap={value:h}),e.vertexShader=`varying vec3 vSkyDirection;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),e.fragmentShader=me+`varying vec3 vSkyDirection;
`+we+Ee+(h?`#define SKY_BILLOW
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
       diffuseColor.a *= 1.0 - smoothstep(${X[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${X[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let w=new j(new le(M,M,G,96,3,!0),g),N=w.geometry,k=new j(N.clone(),q);for(let e of[N,k.geometry]){let{position:u,uv:n}=e.attributes,c=97,m=[];[X[1],X[0]].forEach((D,R)=>{for(let P=(R+1)*c;P<(R+2)*c;P++)u.setY(P,(D-.5)*G),n.setY(P,D)});for(let D of e===N?[0,2]:[1])for(let R=0;R<c-1;R++){let P=D*c+R,Q=P+c;m.push(P,Q,P+1,Q,Q+1,P+1)}e.setIndex(m)}k.renderOrder=3,k.visible=!!H.version,w.add(k),w.position.y=re.foot+G/2,w.renderOrder=-2,w.onBeforeRender=k.onBeforeRender=(e,u,n)=>{let c=n.matrixWorld.elements;B.value=1-ne.smoothstep(Math.hypot(c[12]-14,c[14]),45,100)},o.add(w);let z=l.geometry.index.array,E=l.geometry.parameters.widthSegments*6,O=13.5*E,V=z.slice(O,O+2*E);z.copyWithin(O,O+2*E),z.set(V.subarray(E),z.length-2*E),z.set(V.subarray(0,E),z.length-E),l.material.onBeforeRender=(e,u,n,c)=>{let m=n.matrixWorld.elements,D=0;if(H.version&&w.visible&&g.visible&&g.opacity===1&&w.layers.test(n.layers)&&n.isPerspectiveCamera&&n.near<5&&m[12]**2+m[14]**2<1e6&&m[13]>-100&&m[13]<500){let R=n.projectionMatrix.elements;D=m[13]<0||R[2]||R[6]?1:2}c.setDrawRange(0,c.index.count-E*D)};let t=0,a=Math.PI*2,i=Se*U.billowPeak/Math.sqrt(1.5);function p(e){t=e;let u=ve[0]*Math.sin(a*t/fe[0])+ve[1]*Math.sin(a*t/fe[1]);S.value=xe/360*u,L.value=t/9e3,W.value.set(...ge.map(n=>i*Math.sin(a*t/n)))}let y=!1;function b(e){!I&&!y&&p(t+e)}return{hold(e){y=e},airDrift:L,panoTex:H,billowTex:h,dome:l,band:w,mid:k,shift:S,near:B,update:b,setTime:p,get t(){return t}}}var F=[2.377,1.745,-8.098],De=o=>o.toFixed(3),Oe=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${F.map(De).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{sin:A,cos:_,PI:C,min:Te}=Math,Me=2*C,r=.235,ye=.1,Ge={front:{x:1.119,y:1.335,z:.978,wall:.76},rear:{x:F[0],y:F[1]-ye,z:F[2],wall:-7.785}};function $e(o,f,T,s){let{x:v,y:d,z:x}=f,I=Math.abs(f.z-f.wall),l={iron:3,dark:7,lamp:8,copper:9},L=(t,a,i)=>[v+t,d+a,f.wall+T*i],H=t=>t.map(a=>L(...a)),S=(t,a)=>{let i=o.index.length,p=[],y=o.put;o.put=(e,...u)=>{let n=y(e,...u);return p[n]=e,n},a(),o.put=y;let b=0;for(let e=i;e<o.index.length;e+=3){let[u,n,c]=[0,1,2].map(m=>p[o.index[e+m]].map((D,R)=>D-t[R]));b+=u[0]*(n[1]*c[2]-n[2]*c[1])+u[1]*(n[2]*c[0]-n[0]*c[2])+u[2]*(n[0]*c[1]-n[1]*c[0])}if(b<0)for(let e=i;e<o.index.length;e+=3){let u=o.index[e+1];o.index[e+1]=o.index[e+2],o.index[e+2]=u}},B=(t,a,i=!1)=>S([v,d+(t[0][0]+t.at(-1)[0])/2,x],()=>{for(let p=0;p<6;p++)o.net(t.length-1,1,(y,b,e,u)=>{let n=(p+e)*C/3,[c,m]=t[u];o.put([v+m*_(n),d+c,x+m*A(n)],i?y*2-1:m*y,i?c/r:c,a)})}),W=(t,a,i)=>S([v,d+t[0][0],x],()=>o.turned([v,d,x],[0,1,0],t,a,i)),h=t=>.074+.029*t/r;o.id=80,B([[0,h(0)-.004],[r,h(r)-.004]],l.lamp,!0),o.id=81,B(s?[[-.05,.01],[-.046,.03],[-.031,.05],[-.017,.08],[-.007,.087],[.003,.087],[.004,.066]]:[[-.05,.01],[-.017,.08],[.003,.087],[.004,.066]],l.iron),s&&W([[-.086,0],[-.083,.0065],[-.075,.0098],[-.067,.0065],[-.062,.005],[-.05,.014]],l.iron,9);for(let t=0;t<6;t++){let a=t*C/3,i=p=>[v+h(p)*_(a),d+p,x+h(p)*A(a)];S([v+.09*_(a),d+r/2,x+.09*A(a)],()=>o.cord([i(-.004),i(r+.002)],s?.0066:.006,l.iron,s?6:3,null,[_(a),0,A(a)]))}if(s){let t=r*.7,a=h(t);B([[t-.0042,a-.01],[t-.0042,a+.0022],[t+.0042,a+.0028],[t+.0042,a-.01]],l.iron)}if(B([[r-.005,.092],[r-.005,.112],[r+.01,.112]],l.iron),o.id=82,B(s?[[r+.012,.1],[r+.004,.134],[r+.01,.135],[r+.023,.113],[r+.041,.083],[r+.06,.057],[r+.08,.043],[r+.082,.02]]:[[r+.004,.134],[r+.041,.083],[r+.08,.043]],l.copper),o.id=83,W([[r+.076,.03],[r+.108,.03]],l.dark,s?10:6),s)for(let t=0;t<6;t++){let a=(t+.5)*C/3,i=.034;S([v+i*_(a),d+r+.09,x+i*A(a)],()=>o.cord([[v+i*_(a),d+r+.074,x+i*A(a)],[v+i*_(a),d+r+.108,x+i*A(a)]],.005,l.copper,4,null,[_(a),0,A(a)]))}o.id=84,B([[r+.104,.03],[r+.102,.053],[r+.107,.054],[r+.12,.035],[r+.133,.015],[r+.139,.008]],l.copper),s&&W([[r+.134,.008],[r+.141,.0125],[r+.149,.0125],[r+.156,.006],[r+.158,.004],[r+.16,0]],l.copper,10),o.id=85;let M=r+.222,G=(t,a,i)=>Array.from({length:s?15:7},(p,y,b=s?14:6)=>{let e=y/b*Me;return[v+(i?t*_(e):0),a+t*A(e),x+(i?0:t*_(e))]});S([v,d+r+.172,x],()=>o.cord(G(.0165,d+r+.173,!0),.0032,l.iron,s?6:3,null,[0,.01,1])),s&&S([v,d+r+.2,x],()=>o.cord(G(.015,d+r+.2005,!1),.0032,l.iron,6,null,[1,.01,0]));let $=M-.07,g=[[-.15,8e-4],[-.141,.0085],[-.126,.0165],[-.11,.015],[-.098,.0085],[-.09,.01],[-.078,.0205],[.078,.0205],[.09,.01],[.098,.0085],[.11,.015],[.126,.0165],[.141,.0085],[.15,8e-4]],q=s?g:[g[0],g[2],g[4],g[6],g[7],g[9],g[11],g[13]];if(o.id=86,S(L(0,$,-.004),()=>{for(let t=0;t<(s?4:1);t++)o.net(q.length-1,1,(a,i,p,y)=>{let[b,e]=q[y],u=Te(.004,e*.45),n=.0085,c=s?[[-e,-.004],[-e+u,n],[0,n+(Math.abs(b)>.1?.0034:6e-4)],[e-u,n],[e,-.004]][t+p]:[p?e:-e,n];o.put(L(c[0],$+b,c[1]),c[0],b,l.iron)})}),s)for(let t of[-.05,.05]){let a=L(0,$+t,.008);S(a,()=>o.turned(a,[0,0,T],[[0,.0098],[.002,.0098],[.0025,.008],[.0062,.007],[.0085,.004],[.0092,0]],l.copper,9))}let w=(t,a,i,p,y,b,e)=>Array.from({length:e+1},(u,n)=>{let c=n/e,m=y+b*c,D=i+(p-i)*c**.8;return[0,a+D*A(m),t+D*_(m)]}),N=(t,a)=>{let i=H(t),p=i[i.length>>1];S(p,()=>o.cord(i,a,l.iron,s?6:3,s?y=>1+.1*_(4*y):null,[1,0,0]))};o.id=87,N([[0,M,.004],[0,M,I*.5],[0,M,I-.004],...w(I+.004,M+.031,.031,.007,-C/2,s?8.4:5,s?22:6)],t=>.0078-.0036*t);let k=.02,z=M-.15,E=I*.66-k,O=.137,V=Array.from({length:s?11:4},(t,a,i=s?10:3)=>{let p=a/i*C/2;return[0,z+O*A(p),k+E*(1-_(p))]});if(N([...w(k+.021,z,.021,.005,C,s?7.2:4,s?16:4).reverse(),...V.slice(1),...w(k+E,z+O-.02,.02,.005,C/2,s?-7:-4,s?16:4).slice(1)],t=>.0068-.003*Math.abs(2*t-1)),s){let t=L(0,M-.006,k+E*.93);S(t,()=>o.turned(L(0,M-.0185,k+E*.93),[0,1,0],[[0,.0095],[.003,.0112],[.024,.0112],[.027,.0095]],l.copper,8))}}var Y=o=>o.toFixed(4),Ne=`
vec3 lampGlass(vec3 p,vec4 m,vec3 n,vec3 e,float px){
  vec3 q=vec3(uDoorAt.xy+p.xy-uDoorLamp.xy,p.z-(uDoorLamp.z-uDoorAt.z)*uDoorAt.w); float u=m.x,v=m.y,sunny=step(0.,uDoorAt.w), facet=floor(atan(n.z,n.x)*.955+3.);

  vec2 lean=.0022*vec2(sin(v*6.+facet*2.1)+.4*sin(v*13.+u*2.),sin(u*3.+facet*1.7)*.8);
  vec3 s=q+vec3(lean.x*n.z,lean.y,-lean.x*n.x), eye=e;
  vec3 cup=s-eye*(dot(s.xz,eye.xz)/max(.03,dot(eye.xz,eye.xz))), back=2.*cup-s;
  float r=length(cup.xz), aa=px*.8;
  vec2 fl=vec2(r,cup.y-${Y(ye+.004)}); float tall=fl.y>0.?.36:.95; float flame=length(vec2(fl.x*(1.+13.*max(0.,fl.y)),fl.y*tall));
  float halo=exp(-15.*length(vec2(fl.x,fl.y*.66)));
  vec3 c=mix(vec3(.36,.150,.036),vec3(1.08,.62,.205),clamp(.10+1.12*halo,0.,1.));
  c*=.90+.20*drNoise(vec2(u*2.+facet*3.,v*5.));

  float g=mod(atan(back.z,back.x)+.5236,1.0472)-.5236, post=length(back.xz)*abs(sin(g)), rail=abs(back.y-${Y(r*.7)});
  float inside=smoothstep(.0,.006,back.y)*smoothstep(${Y(r)},${Y(r-.006)},back.y);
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

  float edge=min((1.-abs(u))*.042,min(v,1.-v)*${Y(r)});
  return c*mix(.42,1.,smoothstep(.0045,.0150,edge));
}
`;export{me as a,we as b,Ee as c,J as d,re as e,Pe as f,Oe as g,Ge as h,$e as i,Ne as j};
