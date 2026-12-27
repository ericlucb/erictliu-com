import{a as me}from"./chunk-3P6HR4XO.js";import{Ca as J,Eb as re,Y as ie,ea as ce,f as te,na as le,nb as pe,r as oe,rb as ue,s as se,wa as ae,x as ne}from"./chunk-2KHC4XDT.js";var fe=`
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
`;var Y={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var Se=1.5,ve=[378,137],de=[.85,.15],ge=2.35,ke=[31,47,71],X=o=>o.toFixed(5),we="float skyRate(float v){ float r = "+X(Y.rateStops[0][1])+`;
`+Y.rateStops.slice(1).map(([o,w],T)=>{let[n]=Y.rateStops[T];return` r = mix(r, ${X(w)}, clamp((v - ${X(n)}) / ${X(o-n)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,Ee=`uniform float uSkyShift, uSkyNear;
`+we+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,be=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,Q=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],ye=o=>`vec3(${[o>>16,o>>8&255,o&255].map(w=>w.toFixed(1)).join(",")})`,_e=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
`,De=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${ye(Q[0][1])};
  ${Q.slice(1).map(([o,w],T)=>`c = mix(c, ${ye(w)}, clamp((t - ${Q[T][0].toFixed(2)}) / ${(o-Q[T][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,Z=[.16,.72];function Ce({scene:o,build:w,phone:T=!1,halve:n,visibleSun:m,visibleSunOn:f,billow:S=!0,still:G=!1}){let c=new J(new ue(2900,48,32),new ae({side:te,fog:!1,depthWrite:!1}));c.material.defines={USE_UV:""};let A={value:0};c.material.onBeforeCompile=e=>{e.uniforms.uAirTile=me.air,e.uniforms.uAirDrift=A,e.uniforms.uVisibleSun=m,e.vertexShader=`varying vec3 vDomeDirection;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),e.fragmentShader=_e+De+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},c.material.customProgramCacheKey=()=>"sky-dome",c.renderOrder=2,o.add(c);let z=new re().load((T?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+w,e=>{n&&!T&&n(e),D.visible=!0});T&&(z.userData.halved=!0),z.colorSpace=ie,z.wrapS=oe;let g={value:0},R={value:0},N={value:new le},y=null;S&&(y=new re().load("./sky_billow.png?v="+w),y.wrapS=oe,y.wrapT=se,y.minFilter=ne,y.generateMipmaps=!1);let E=2500,K=Math.tan(28.74*Math.PI/180),q=Math.tan(-12.196*Math.PI/180),b=E*.747*(K-q),U=e=>new ae({map:z,side:te,fog:!1,depthWrite:!1,transparent:e}),O=U(!0),F=U(!1);O.onBeforeCompile=F.onBeforeCompile=e=>{e.uniforms.uVisibleSun=m,e.uniforms.uVisibleSunOn=f,e.uniforms.uSkyShift=g,e.uniforms.uSkyNear=R,y&&(e.uniforms.uSkyBillow=N,e.uniforms.uSkyBillowMap={value:y}),e.vertexShader=`varying vec3 vSkyDirection;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),e.fragmentShader=fe+`varying vec3 vSkyDirection;
`+Ee+be+(y?`#define SKY_BILLOW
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
       diffuseColor.a *= smoothstep(0.02, ${Z[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let v=new J(new pe(E,E,b,96,3,!0),O),I=v.geometry,D=new J(I.clone(),F);for(let e of[I,D.geometry]){let{position:p,uv:u}=e.attributes,d=97,B=[];[Z[1],Z[0]].forEach(($,P)=>{for(let C=(P+1)*d;C<(P+2)*d;C++)p.setY(C,($-.5)*b),u.setY(C,$)});for(let $ of e===I?[0,2]:[1])for(let P=0;P<d-1;P++){let C=$*d+P,ee=C+d;B.push(C,ee,C+1,ee,ee+1,C+1)}e.setIndex(B)}D.renderOrder=3,D.visible=!!z.version,v.add(D),v.position.y=E*.747*q+b/2,v.renderOrder=-2,v.onBeforeRender=D.onBeforeRender=(e,p,u)=>{let d=u.matrixWorld.elements;R.value=1-ce.smoothstep(Math.hypot(d[12]-14,d[14]),45,100)},o.add(v);let H=c.geometry.index.array,L=c.geometry.parameters.widthSegments*6,t=13.5*L,r=H.slice(t,t+2*L);H.copyWithin(t,t+2*L),H.set(r.subarray(L),H.length-2*L),H.set(r.subarray(0,L),H.length-L),c.material.onBeforeRender=(e,p,u,d)=>{let B=u.matrixWorld.elements,$=0;if(z.version&&v.visible&&O.visible&&O.opacity===1&&v.layers.test(u.layers)&&u.isPerspectiveCamera&&u.near<5&&B[12]**2+B[14]**2<1e6&&B[13]>-100&&B[13]<500){let P=u.projectionMatrix.elements;$=B[13]<0||P[2]||P[6]?1:2}d.setDrawRange(0,d.index.count-L*$)};let s=0,l=Math.PI*2,h=ge*Y.billowPeak/Math.sqrt(1.5);function k(e){s=e;let p=de[0]*Math.sin(l*s/ve[0])+de[1]*Math.sin(l*s/ve[1]);g.value=Se/360*p,A.value=s/9e3,N.value.set(...ke.map(u=>h*Math.sin(l*s/u)))}let i=!1;function x(e){!G&&!i&&k(s+e)}return{hold(e){i=e},airDrift:A,panoTex:z,billowTex:y,dome:c,band:v,mid:D,shift:g,near:R,update:x,setTime:k,get t(){return s}}}var V=[2.377,1.745,-8.098],Te=o=>o.toFixed(3),We=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${V.map(Te).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{sin:M,cos:_,PI:W,min:Me}=Math,Ae=2*W,a=.235,he=.1,Ge={front:{x:1.119,y:1.335,z:.978,wall:.76},rear:{x:V[0],y:V[1]-he,z:V[2],wall:-7.785}};function Ne(o,w,T,n){let{x:m,y:f,z:S}=w,G=Math.abs(w.z-w.wall),c={iron:3,dark:7,lamp:8,copper:9},A=(t,r,s)=>[m+t,f+r,w.wall+T*s],z=t=>t.map(r=>A(...r)),g=(t,r)=>{let s=o.index.length,l=[],h=o.put;o.put=(i,...x)=>{let e=h(i,...x);return l[e]=i,e},r(),o.put=h;let k=0;for(let i=s;i<o.index.length;i+=3){let[x,e,p]=[0,1,2].map(u=>l[o.index[i+u]].map((d,B)=>d-t[B]));k+=x[0]*(e[1]*p[2]-e[2]*p[1])+x[1]*(e[2]*p[0]-e[0]*p[2])+x[2]*(e[0]*p[1]-e[1]*p[0])}if(k<0)for(let i=s;i<o.index.length;i+=3){let x=o.index[i+1];o.index[i+1]=o.index[i+2],o.index[i+2]=x}},R=(t,r,s=!1)=>g([m,f+(t[0][0]+t.at(-1)[0])/2,S],()=>{for(let l=0;l<6;l++)o.net(t.length-1,1,(h,k,i,x)=>{let e=(l+i)*W/3,[p,u]=t[x];o.put([m+u*_(e),f+p,S+u*M(e)],s?h*2-1:u*h,s?p/a:p,r)})}),N=(t,r,s)=>g([m,f+t[0][0],S],()=>o.turned([m,f,S],[0,1,0],t,r,s)),y=t=>.074+.029*t/a;o.id=80,R([[0,y(0)-.004],[a,y(a)-.004]],c.lamp,!0),o.id=81,R(n?[[-.05,.01],[-.046,.03],[-.031,.05],[-.017,.08],[-.007,.087],[.003,.087],[.004,.066]]:[[-.05,.01],[-.017,.08],[.003,.087],[.004,.066]],c.iron),n&&N([[-.086,0],[-.083,.0065],[-.075,.0098],[-.067,.0065],[-.062,.005],[-.05,.014]],c.iron,9);for(let t=0;t<6;t++){let r=t*W/3,s=l=>[m+y(l)*_(r),f+l,S+y(l)*M(r)];g([m+.09*_(r),f+a/2,S+.09*M(r)],()=>o.cord([s(-.004),s(a+.002)],n?.0066:.006,c.iron,n?6:3,null,[_(r),0,M(r)]))}if(n){let t=a*.7,r=y(t);R([[t-.0042,r-.01],[t-.0042,r+.0022],[t+.0042,r+.0028],[t+.0042,r-.01]],c.iron)}if(R([[a-.005,.092],[a-.005,.112],[a+.01,.112]],c.iron),o.id=82,R(n?[[a+.012,.1],[a+.004,.134],[a+.01,.135],[a+.023,.113],[a+.041,.083],[a+.06,.057],[a+.08,.043],[a+.082,.02]]:[[a+.004,.134],[a+.041,.083],[a+.08,.043]],c.copper),o.id=83,N([[a+.076,.03],[a+.108,.03]],c.dark,n?10:6),n)for(let t=0;t<6;t++){let r=(t+.5)*W/3,s=.034;g([m+s*_(r),f+a+.09,S+s*M(r)],()=>o.cord([[m+s*_(r),f+a+.074,S+s*M(r)],[m+s*_(r),f+a+.108,S+s*M(r)]],.005,c.copper,4,null,[_(r),0,M(r)]))}o.id=84,R([[a+.104,.03],[a+.102,.053],[a+.107,.054],[a+.12,.035],[a+.133,.015],[a+.139,.008]],c.copper),n&&N([[a+.134,.008],[a+.141,.0125],[a+.149,.0125],[a+.156,.006],[a+.158,.004],[a+.16,0]],c.copper,10),o.id=85;let E=a+.222,K=(t,r,s)=>Array.from({length:n?15:7},(l,h,k=n?14:6)=>{let i=h/k*Ae;return[m+(s?t*_(i):0),r+t*M(i),S+(s?0:t*_(i))]});g([m,f+a+.172,S],()=>o.cord(K(.0165,f+a+.173,!0),.0032,c.iron,n?6:3,null,[0,.01,1])),n&&g([m,f+a+.2,S],()=>o.cord(K(.015,f+a+.2005,!1),.0032,c.iron,6,null,[1,.01,0]));let q=E-.07,b=[[-.15,8e-4],[-.141,.0085],[-.126,.0165],[-.11,.015],[-.098,.0085],[-.09,.01],[-.078,.0205],[.078,.0205],[.09,.01],[.098,.0085],[.11,.015],[.126,.0165],[.141,.0085],[.15,8e-4]],U=n?b:[b[0],b[2],b[4],b[6],b[7],b[9],b[11],b[13]];if(o.id=86,g(A(0,q,-.004),()=>{for(let t=0;t<(n?4:1);t++)o.net(U.length-1,1,(r,s,l,h)=>{let[k,i]=U[h],x=Me(.004,i*.45),e=.0085,p=n?[[-i,-.004],[-i+x,e],[0,e+(Math.abs(k)>.1?.0034:6e-4)],[i-x,e],[i,-.004]][t+l]:[l?i:-i,e];o.put(A(p[0],q+k,p[1]),p[0],k,c.iron)})}),n)for(let t of[-.05,.05]){let r=A(0,q+t,.008);g(r,()=>o.turned(r,[0,0,T],[[0,.0098],[.002,.0098],[.0025,.008],[.0062,.007],[.0085,.004],[.0092,0]],c.copper,9))}let O=(t,r,s,l,h,k,i)=>Array.from({length:i+1},(x,e)=>{let p=e/i,u=h+k*p,d=s+(l-s)*p**.8;return[0,r+d*M(u),t+d*_(u)]}),F=(t,r)=>{let s=z(t),l=s[s.length>>1];g(l,()=>o.cord(s,r,c.iron,n?6:3,n?h=>1+.1*_(4*h):null,[1,0,0]))};o.id=87,F([[0,E,.004],[0,E,G*.5],[0,E,G-.004],...O(G+.004,E+.031,.031,.007,-W/2,n?8.4:5,n?22:6)],t=>.0078-.0036*t);let v=.02,I=E-.15,D=G*.66-v,H=.137,L=Array.from({length:n?11:4},(t,r,s=n?10:3)=>{let l=r/s*W/2;return[0,I+H*M(l),v+D*(1-_(l))]});if(F([...O(v+.021,I,.021,.005,W,n?7.2:4,n?16:4).reverse(),...L.slice(1),...O(v+D,I+H-.02,.02,.005,W/2,n?-7:-4,n?16:4).slice(1)],t=>.0068-.003*Math.abs(2*t-1)),n){let t=A(0,E-.006,v+D*.93);g(t,()=>o.turned(A(0,E-.0185,v+D*.93),[0,1,0],[[0,.0095],[.003,.0112],[.024,.0112],[.027,.0095]],c.copper,8))}}var j=o=>o.toFixed(4),qe=`
vec3 lampGlass(vec3 p,vec4 m,vec3 n,vec3 e,float px){
  vec3 q=vec3(uDoorAt.xy+p.xy-uDoorLamp.xy,p.z-(uDoorLamp.z-uDoorAt.z)*uDoorAt.w); float u=m.x,v=m.y,sunny=step(0.,uDoorAt.w), facet=floor(atan(n.z,n.x)*.955+3.);

  vec2 lean=.0022*vec2(sin(v*6.+facet*2.1)+.4*sin(v*13.+u*2.),sin(u*3.+facet*1.7)*.8);
  vec3 s=q+vec3(lean.x*n.z,lean.y,-lean.x*n.x), eye=e;
  vec3 cup=s-eye*(dot(s.xz,eye.xz)/max(.03,dot(eye.xz,eye.xz))), back=2.*cup-s;
  float r=length(cup.xz), aa=px*.8;
  vec2 fl=vec2(r,cup.y-${j(he+.004)}); float tall=fl.y>0.?.36:.95; float flame=length(vec2(fl.x*(1.+13.*max(0.,fl.y)),fl.y*tall));
  float halo=exp(-15.*length(vec2(fl.x,fl.y*.66)));
  vec3 c=mix(vec3(.36,.150,.036),vec3(1.08,.62,.205),clamp(.10+1.12*halo,0.,1.));
  c*=.90+.20*drNoise(vec2(u*2.+facet*3.,v*5.));

  float g=mod(atan(back.z,back.x)+.5236,1.0472)-.5236, post=length(back.xz)*abs(sin(g)), rail=abs(back.y-${j(a*.7)});
  float inside=smoothstep(.0,.006,back.y)*smoothstep(${j(a)},${j(a-.006)},back.y);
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

  float edge=min((1.-abs(u))*.042,min(v,1.-v)*${j(a)});
  return c*mix(.42,1.,smoothstep(.0045,.0150,edge));
}
`;export{fe as a,Ee as b,be as c,Q as d,Ce as e,We as f,Ge as g,Ne as h,qe as i};
