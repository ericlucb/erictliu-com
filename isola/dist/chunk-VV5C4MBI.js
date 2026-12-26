import{a as ue}from"./chunk-RYY2Z4TM.js";import{Ca as K,Eb as re,X as ne,da as ie,f as ee,ma as ce,nb as le,q as te,r as ae,rb as pe,va as oe,w as se}from"./chunk-EZHWHZDA.js";var me=`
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
`;var F={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var xe=1.5,fe=[378,137],ve=[.85,.15],Se=2.35,ge=[31,47,71],J=o=>o.toFixed(5),ke="float skyRate(float v){ float r = "+J(F.rateStops[0][1])+`;
`+F.rateStops.slice(1).map(([o,k],T)=>{let[n]=F.rateStops[T];return` r = mix(r, ${J(k)}, clamp((v - ${J(n)}) / ${J(o-n)}, 0.0, 1.0));`}).join(`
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
`,X=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],de=o=>`vec3(${[o>>16,o>>8&255,o&255].map(k=>k.toFixed(1)).join(",")})`,be=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
  vec3 c = ${de(X[0][1])};
  ${X.slice(1).map(([o,k],T)=>`c = mix(c, ${de(k)}, clamp((t - ${X[T][0].toFixed(2)}) / ${(o-X[T][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,Q=[.16,.72];function Pe({scene:o,build:k,phone:T=!1,halve:n,visibleSun:f,visibleSunOn:v,billow:x=!0,still:$=!1}){let l=new K(new pe(2900,48,32),new oe({side:ee,fog:!1,depthWrite:!1}));l.material.defines={USE_UV:""};let L={value:0};l.material.onBeforeCompile=t=>{t.uniforms.uAirTile=ue.air,t.uniforms.uAirDrift=L,t.uniforms.uVisibleSun=f,t.vertexShader=`varying vec3 vDomeDirection;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),t.fragmentShader=be+_e+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},l.material.customProgramCacheKey=()=>"sky-dome",l.renderOrder=2,o.add(l);let B=new re().load((T?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+k,t=>{n&&!T&&n(t),D.visible=!0});T&&(B.userData.halved=!0),B.colorSpace=ne,B.wrapS=te;let S={value:0},A={value:0},G={value:new ce},y=null;x&&(y=new re().load("./sky_billow.png?v="+k),y.wrapS=te,y.wrapT=ae,y.minFilter=se,y.generateMipmaps=!1);let w=2500,j=Math.tan(28.74*Math.PI/180),N=Math.tan(-12.196*Math.PI/180),E=w*.747*(j-N),q=t=>new oe({map:B,side:ee,fog:!1,depthWrite:!1,transparent:t}),O=q(!0),U=q(!1);O.onBeforeCompile=U.onBeforeCompile=t=>{t.uniforms.uVisibleSun=f,t.uniforms.uVisibleSunOn=v,t.uniforms.uSkyShift=S,t.uniforms.uSkyNear=A,y&&(t.uniforms.uSkyBillow=G,t.uniforms.uSkyBillowMap={value:y}),t.vertexShader=`varying vec3 vSkyDirection;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),t.fragmentShader=me+`varying vec3 vSkyDirection;
`+we+Ee+(y?`#define SKY_BILLOW
uniform vec3 uSkyBillow; uniform sampler2D uSkyBillowMap;
`:"")+t.fragmentShader,t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`{ float hv = 0.717; float v = vMapUv.y;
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
         diffuseColor *= sampledDiffuseColor; }`),t.fragmentShader=t.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(${Q[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${Q[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let d=new K(new le(w,w,E,96,3,!0),O),I=d.geometry,D=new K(I.clone(),U);for(let t of[I,D.geometry]){let{position:u,uv:c}=t.attributes,m=97,b=[];[Q[1],Q[0]].forEach((H,P)=>{for(let C=(P+1)*m;C<(P+2)*m;C++)u.setY(C,(H-.5)*E),c.setY(C,H)});for(let H of t===I?[0,2]:[1])for(let P=0;P<m-1;P++){let C=H*m+P,Z=C+m;b.push(C,Z,C+1,Z,Z+1,C+1)}t.setIndex(b)}D.renderOrder=3,D.visible=!!B.version,d.add(D),d.position.y=w*.747*N+E/2,d.renderOrder=-2,d.onBeforeRender=D.onBeforeRender=(t,u,c)=>{let m=c.matrixWorld.elements;A.value=1-ie.smoothstep(Math.hypot(m[12]-14,m[14]),45,100)},o.add(d);let z=l.geometry.index.array,R=l.geometry.parameters.widthSegments*6,e=13.5*R,a=z.slice(e,e+2*R);z.copyWithin(e,e+2*R),z.set(a.subarray(R),z.length-2*R),z.set(a.subarray(0,R),z.length-R),l.material.onBeforeRender=(t,u,c,m)=>{let b=c.matrixWorld.elements,H=0;if(B.version&&d.visible&&O.visible&&O.opacity===1&&d.layers.test(c.layers)&&c.isPerspectiveCamera&&c.near<5&&b[12]**2+b[14]**2<1e6&&b[13]>-100&&b[13]<500){let P=c.projectionMatrix.elements;H=b[13]<0||P[2]||P[6]?1:2}m.setDrawRange(0,m.index.count-R*H)};let s=0,p=Math.PI*2,h=Se*F.billowPeak/Math.sqrt(1.5);function g(t){s=t;let u=ve[0]*Math.sin(p*s/fe[0])+ve[1]*Math.sin(p*s/fe[1]);S.value=xe/360*u,L.value=s/9e3,G.value.set(...ge.map(c=>h*Math.sin(p*s/c)))}function i(t){$||g(s+t)}return{panoTex:B,billowTex:y,dome:l,band:d,mid:D,shift:S,near:A,update:i,setTime:g,get t(){return s}}}var Y=[2.377,1.745,-8.098],De=o=>o.toFixed(3),Oe=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${Y.map(De).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{sin:M,cos:_,PI:W,min:Te}=Math,Me=2*W,r=.235,ye=.1,$e={front:{x:1.119,y:1.335,z:.978,wall:.76},rear:{x:Y[0],y:Y[1]-ye,z:Y[2],wall:-7.785}};function Ge(o,k,T,n){let{x:f,y:v,z:x}=k,$=Math.abs(k.z-k.wall),l={iron:3,dark:7,lamp:8,copper:9},L=(e,a,s)=>[f+e,v+a,k.wall+T*s],B=e=>e.map(a=>L(...a)),S=(e,a)=>{let s=o.index.length,p=[],h=o.put;o.put=(i,...t)=>{let u=h(i,...t);return p[u]=i,u},a(),o.put=h;let g=0;for(let i=s;i<o.index.length;i+=3){let[t,u,c]=[0,1,2].map(m=>p[o.index[i+m]].map((b,H)=>b-e[H]));g+=t[0]*(u[1]*c[2]-u[2]*c[1])+t[1]*(u[2]*c[0]-u[0]*c[2])+t[2]*(u[0]*c[1]-u[1]*c[0])}if(g<0)for(let i=s;i<o.index.length;i+=3){let t=o.index[i+1];o.index[i+1]=o.index[i+2],o.index[i+2]=t}},A=(e,a,s=!1)=>S([f,v+(e[0][0]+e.at(-1)[0])/2,x],()=>{for(let p=0;p<6;p++)o.net(e.length-1,1,(h,g,i,t)=>{let u=(p+i)*W/3,[c,m]=e[t];o.put([f+m*_(u),v+c,x+m*M(u)],s?h*2-1:m*h,s?c/r:c,a)})}),G=(e,a,s)=>S([f,v+e[0][0],x],()=>o.turned([f,v,x],[0,1,0],e,a,s)),y=e=>.074+.029*e/r;o.id=80,A([[0,y(0)-.004],[r,y(r)-.004]],l.lamp,!0),o.id=81,A(n?[[-.05,.01],[-.046,.03],[-.031,.05],[-.017,.08],[-.007,.087],[.003,.087],[.004,.066]]:[[-.05,.01],[-.017,.08],[.003,.087],[.004,.066]],l.iron),n&&G([[-.086,0],[-.083,.0065],[-.075,.0098],[-.067,.0065],[-.062,.005],[-.05,.014]],l.iron,9);for(let e=0;e<6;e++){let a=e*W/3,s=p=>[f+y(p)*_(a),v+p,x+y(p)*M(a)];S([f+.09*_(a),v+r/2,x+.09*M(a)],()=>o.cord([s(-.004),s(r+.002)],n?.0066:.006,l.iron,n?6:3,null,[_(a),0,M(a)]))}if(n){let e=r*.7,a=y(e);A([[e-.0042,a-.01],[e-.0042,a+.0022],[e+.0042,a+.0028],[e+.0042,a-.01]],l.iron)}if(A([[r-.005,.092],[r-.005,.112],[r+.01,.112]],l.iron),o.id=82,A(n?[[r+.012,.1],[r+.004,.134],[r+.01,.135],[r+.023,.113],[r+.041,.083],[r+.06,.057],[r+.08,.043],[r+.082,.02]]:[[r+.004,.134],[r+.041,.083],[r+.08,.043]],l.copper),o.id=83,G([[r+.076,.03],[r+.108,.03]],l.dark,n?10:6),n)for(let e=0;e<6;e++){let a=(e+.5)*W/3,s=.034;S([f+s*_(a),v+r+.09,x+s*M(a)],()=>o.cord([[f+s*_(a),v+r+.074,x+s*M(a)],[f+s*_(a),v+r+.108,x+s*M(a)]],.005,l.copper,4,null,[_(a),0,M(a)]))}o.id=84,A([[r+.104,.03],[r+.102,.053],[r+.107,.054],[r+.12,.035],[r+.133,.015],[r+.139,.008]],l.copper),n&&G([[r+.134,.008],[r+.141,.0125],[r+.149,.0125],[r+.156,.006],[r+.158,.004],[r+.16,0]],l.copper,10),o.id=85;let w=r+.222,j=(e,a,s)=>Array.from({length:n?15:7},(p,h,g=n?14:6)=>{let i=h/g*Me;return[f+(s?e*_(i):0),a+e*M(i),x+(s?0:e*_(i))]});S([f,v+r+.172,x],()=>o.cord(j(.0165,v+r+.173,!0),.0032,l.iron,n?6:3,null,[0,.01,1])),n&&S([f,v+r+.2,x],()=>o.cord(j(.015,v+r+.2005,!1),.0032,l.iron,6,null,[1,.01,0]));let N=w-.07,E=[[-.15,8e-4],[-.141,.0085],[-.126,.0165],[-.11,.015],[-.098,.0085],[-.09,.01],[-.078,.0205],[.078,.0205],[.09,.01],[.098,.0085],[.11,.015],[.126,.0165],[.141,.0085],[.15,8e-4]],q=n?E:[E[0],E[2],E[4],E[6],E[7],E[9],E[11],E[13]];if(o.id=86,S(L(0,N,-.004),()=>{for(let e=0;e<(n?4:1);e++)o.net(q.length-1,1,(a,s,p,h)=>{let[g,i]=q[h],t=Te(.004,i*.45),u=.0085,c=n?[[-i,-.004],[-i+t,u],[0,u+(Math.abs(g)>.1?.0034:6e-4)],[i-t,u],[i,-.004]][e+p]:[p?i:-i,u];o.put(L(c[0],N+g,c[1]),c[0],g,l.iron)})}),n)for(let e of[-.05,.05]){let a=L(0,N+e,.008);S(a,()=>o.turned(a,[0,0,T],[[0,.0098],[.002,.0098],[.0025,.008],[.0062,.007],[.0085,.004],[.0092,0]],l.copper,9))}let O=(e,a,s,p,h,g,i)=>Array.from({length:i+1},(t,u)=>{let c=u/i,m=h+g*c,b=s+(p-s)*c**.8;return[0,a+b*M(m),e+b*_(m)]}),U=(e,a)=>{let s=B(e),p=s[s.length>>1];S(p,()=>o.cord(s,a,l.iron,n?6:3,n?h=>1+.1*_(4*h):null,[1,0,0]))};o.id=87,U([[0,w,.004],[0,w,$*.5],[0,w,$-.004],...O($+.004,w+.031,.031,.007,-W/2,n?8.4:5,n?22:6)],e=>.0078-.0036*e);let d=.02,I=w-.15,D=$*.66-d,z=.137,R=Array.from({length:n?11:4},(e,a,s=n?10:3)=>{let p=a/s*W/2;return[0,I+z*M(p),d+D*(1-_(p))]});if(U([...O(d+.021,I,.021,.005,W,n?7.2:4,n?16:4).reverse(),...R.slice(1),...O(d+D,I+z-.02,.02,.005,W/2,n?-7:-4,n?16:4).slice(1)],e=>.0068-.003*Math.abs(2*e-1)),n){let e=L(0,w-.006,d+D*.93);S(e,()=>o.turned(L(0,w-.0185,d+D*.93),[0,1,0],[[0,.0095],[.003,.0112],[.024,.0112],[.027,.0095]],l.copper,8))}}var V=o=>o.toFixed(4),Ne=`
vec3 lampGlass(vec3 p,vec4 m,vec3 n,vec3 e,float px){
  vec3 q=vec3(uDoorAt.xy+p.xy-uDoorLamp.xy,p.z-(uDoorLamp.z-uDoorAt.z)*uDoorAt.w); float u=m.x,v=m.y,sunny=step(0.,uDoorAt.w), facet=floor(atan(n.z,n.x)*.955+3.);

  vec2 lean=.0022*vec2(sin(v*6.+facet*2.1)+.4*sin(v*13.+u*2.),sin(u*3.+facet*1.7)*.8);
  vec3 s=q+vec3(lean.x*n.z,lean.y,-lean.x*n.x), eye=e;
  vec3 cup=s-eye*(dot(s.xz,eye.xz)/max(.03,dot(eye.xz,eye.xz))), back=2.*cup-s;
  float r=length(cup.xz), aa=px*.8;
  vec2 fl=vec2(r,cup.y-${V(ye+.004)}); float tall=fl.y>0.?.36:.95; float flame=length(vec2(fl.x*(1.+13.*max(0.,fl.y)),fl.y*tall));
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
`;export{me as a,we as b,Ee as c,X as d,Pe as e,Oe as f,$e as g,Ge as h,Ne as i};
