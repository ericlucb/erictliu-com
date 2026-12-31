import{a as ie}from"./chunk-T2AZ2MK6.js";import{c as Ke}from"./chunk-CXJNPVR5.js";import{a as Q,b as Ve,f as xe,o as he,p as Me}from"./chunk-DMOBLLP3.js";import{Aa as B,B as Ce,Ca as ce,Cb as je,Ea as Z,Ga as qe,Ha as de,Ia as ne,Rb as ve,aa as Fe,f as Te,ia as Ue,oa as Ge,sa as We,v as Ae,w as He,xb as Ye}from"./chunk-JSTL4IB7.js";var pt="7561c156",ut="c1bb32b0",ft="6edfeae6",{sin:Be,PI:De,max:Qe,min:le}=Math,mt=.875,ye=(e,t)=>{let n=Be(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},F=(e,t,n)=>{let o=le(1,Qe(0,(n-e)/(t-e)));return o*o*(3-2*o)},dt=new B(10246718),vt=new B(8275504),Re=new B(3812391),xt=new B(9077624),ht=new B(7104095),yt=new B(7027234),wt=new B(1447958),J=new B,Xe=new B(3095094),Ze=new B(4870732),Le=new B(5910042),gt=new B(9391912),St=new B(2761755),bt=new B(9144188),kt=new B(7105122),_t=new B(5200428),Et=new B(3946544);function Tt(e,t,n,o){let r=ye(o[0]*31+o[2]*7,o[1]*13),f=.5+.5*Be(t*2*De*3+o[0]);switch(Math.round(e)){case 1:{let l=Math.floor(t*7+.5*ye(o[0],2)),y=Qe(0,Math.cos((t-mt)*2*De))**1.6,i=.38+.34*ye(l,7),c=F(.25,.85,.5+.5*Be(t*2*De*7+2.3*ye(l,3)))*F(i,.93,n)*y;return J.copy(dt).lerp(vt,.35*r+.25*f*F(.1,.6,n)).lerp(Re,le(.92,.72*F(.95,1.03,n)+.12*F(.75,1,n)+.62*c*(.75+.25*r)))}case 2:return J.copy(Re).multiplyScalar(.55+.3*r);case 3:return J.copy(xt).lerp(ht,.45*r+.3*F(.6,1,n)).lerp(Re,.18*F(.75,1,n));case 4:{let l=le(1,n*(.7+.6*r));return J.copy(Xe).lerp(Ze,.25*r).lerp(Le,F(.15,.55,l)*.75).lerp(gt,F(.55,.95,l)*.5)}case 5:return J.copy(wt).lerp(St,le(1,n)*(.6+.4*r)).lerp(Le,.25*r);case 7:return J.copy(bt).lerp(kt,.45*r+.35*F(.3,0,Math.abs(t-.5))).lerp(_t,.55*F(.82,1,n)*(.5+.5*r)+.3*F(.6,1,Math.abs(t-.5)*2)*r);case 8:return J.copy(Et).lerp(yt,.5*r);default:return J.copy(Xe).lerp(Ze,.2*r).lerp(Le,le(1,n+.3*r)*.55)}}function At(e){let t=e.reduce((c,x)=>c+x.pos.length/3,0),n=new Float32Array(t*3),o=new Float32Array(t*3),r=new(t<65536?Uint16Array:Uint32Array)(e.reduce((c,x)=>c+x.index.length,0)),f=new Float32Array(t*3),l=0,y=0;for(let c of e){n.set(c.pos,l*3),o.set(c.made,l*3);for(let x=0;x<c.index.length;x++)r[y+x]=c.index[x]+l;l+=c.pos.length/3,y+=c.index.length}for(let c=0;c<t;c++){let x=Tt(o[c*3+2],o[c*3],o[c*3+1],[n[c*3],n[c*3+1],n[c*3+2]]);f.set([x.r,x.g,x.b],c*3)}let i=new de;return i.setAttribute("position",new Z(n,3)),i.setAttribute("color",new Z(f,3)),i.setIndex(new Z(r,1)),i.computeVertexNormals(),i.computeBoundingBox(),i.computeBoundingSphere(),i}var we=.15;function ao(e){e.boundingBox||e.computeBoundingBox();let t=e.boundingBox,n=t.max.z-t.min.z<t.max.x-t.min.x,o=n?t.min.z:t.min.x,r=n?o>-3.52?ie.front+we:ie.back-we:o>1.47?ie.east+we:ie.west-we;return n?e.translate(0,0,r-o):e.translate(r-o,0,0),e.computeBoundingBox(),e.computeBoundingSphere(),r-o}var $e={value:null},Mt=null;function Dt(e="./interior/",t=pt,n=ft,o=ut){return Mt??=(async()=>{let{MeshoptDecoder:r}=await Q(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the outside's reader"),f=typeof WebAssembly=="object"&&r.supported?r:(await Q(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the outside's reader")).MeshoptDecoder,l=(u,v)=>fetch(e+u+"?v="+v).then(S=>{if(!S.ok)throw new Error(u+" "+S.status);return S.arrayBuffer()}),y=Q(()=>l("outside-wood.bin",n),"the outside's joinery",3).catch(u=>(console.warn("the boxes and shutters are the code's own:",u),null)),i=Q(()=>l("outside-lamp.bin",o),"the doors' lanterns",3).catch(u=>(console.warn("the lanterns are the code's own:",u),null)),c=await Q(()=>l("outside.bin",t),"the outside's pieces"),x=await y,a=await i;return await f.ready,$e.value={...he(f,c),...x?he(f,x):{},...a?he(f,a):{}}})().catch(r=>(console.warn("the outside's made pieces are not laid:",r),null))}var Je=typeof location<"u"&&new URLSearchParams(location.search).get("dormer")==="1",so=(e,t=Je)=>t&&e===2?"casing_dormer":`casing_${e}`;function co(e,t,n){return Dt().then(o=>{if(!o)return[];let r=new ce({vertexColors:!0,name:"the outside made"});t(r);let f=["pots","gutter",Je?"gutter_stops":"gutter_span","brackets","hopper","pipe","splash"].map(y=>o[n?y:y+"_far"]||o[y]).filter(Boolean),l=new ne(At(f),r);return l.name="IQ_made_outside",l.castShadow=l.receiveShadow=!0,l.matrixAutoUpdate=!1,l.userData.houseWarp=!0,e.add(l),[l]})}var pe=[2.377,1.745,-8.098],Rt={value:0},Lt=e=>e.toFixed(3),lo=`
uniform float uLanternOn;
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${pe.map(Lt).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away))*uLanternOn;
}
`;var{sin:W,cos:C,PI:ee,min:Bt}=Math,$t=2*ee,d=.235,et=.1,Ot={front:{x:1.119,y:1.335,z:.978,wall:.76},rear:{x:pe[0],y:pe[1]-et,z:pe[2],wall:-7.785}};function zt(e,{x:t,y:n,z:o,wall:r},f,l,y){let i=$e.value,c=l?"":"_far",x=i?.["lantern"+c],a=i?.[`lantern_arm_${y}${c}`];if(!x||!a)return!1;let u=e.index.length;if(e.id=80,Me(x,([v,S,g])=>[t+v,n+S,o+f*g],e.put,e.index),e.id=87,Me(a,([v,S,g])=>[t+v,n+S,r+f*g],e.put,e.index),f<0)for(let v=u;v<e.index.length;v+=3){let S=e.index[v+1];e.index[v+1]=e.index[v+2],e.index[v+2]=S}return!0}function vo(e,t,n,o){if(zt(e,t,n,o,t===Ot.front?"front":"rear"))return;let{x:r,y:f,z:l}=t,y=Math.abs(t.z-t.wall),i={iron:3,dark:7,lamp:8,copper:9},c=(s,p,w)=>[r+s,f+p,t.wall+n*w],x=s=>s.map(p=>c(...p)),a=(s,p)=>{let w=e.index.length,b=[],E=e.put;e.put=(h,...L)=>{let T=E(h,...L);return b[T]=h,T},p(),e.put=E;let M=0;for(let h=w;h<e.index.length;h+=3){let[L,T,D]=[0,1,2].map(q=>b[e.index[h+q]].map((re,m)=>re-s[m]));M+=L[0]*(T[1]*D[2]-T[2]*D[1])+L[1]*(T[2]*D[0]-T[0]*D[2])+L[2]*(T[0]*D[1]-T[1]*D[0])}if(M<0)for(let h=w;h<e.index.length;h+=3){let L=e.index[h+1];e.index[h+1]=e.index[h+2],e.index[h+2]=L}},u=(s,p,w=!1)=>a([r,f+(s[0][0]+s.at(-1)[0])/2,l],()=>{for(let b=0;b<6;b++)e.net(s.length-1,1,(E,M,h,L)=>{let T=(b+h)*ee/3,[D,q]=s[L];e.put([r+q*C(T),f+D,l+q*W(T)],w?E*2-1:q*E,w?D/d:D,p)})}),v=(s,p,w)=>a([r,f+s[0][0],l],()=>e.turned([r,f,l],[0,1,0],s,p,w)),S=s=>.074+.029*s/d;e.id=80,u([[0,S(0)-.004],[d,S(d)-.004]],i.lamp,!0),e.id=81,u(o?[[-.05,.01],[-.046,.03],[-.031,.05],[-.017,.08],[-.007,.087],[.003,.087],[.004,.066]]:[[-.05,.01],[-.017,.08],[.003,.087],[.004,.066]],i.iron),o&&v([[-.086,0],[-.083,.0065],[-.075,.0098],[-.067,.0065],[-.062,.005],[-.05,.014]],i.iron,9);for(let s=0;s<6;s++){let p=s*ee/3,w=b=>[r+S(b)*C(p),f+b,l+S(b)*W(p)];a([r+.09*C(p),f+d/2,l+.09*W(p)],()=>e.cord([w(-.004),w(d+.002)],o?.0066:.006,i.iron,o?6:3,null,[C(p),0,W(p)]))}if(o){let s=d*.7,p=S(s);u([[s-.0042,p-.01],[s-.0042,p+.0022],[s+.0042,p+.0028],[s+.0042,p-.01]],i.iron)}if(u([[d-.005,.092],[d-.005,.112],[d+.01,.112]],i.iron),e.id=82,u(o?[[d+.012,.1],[d+.004,.134],[d+.01,.135],[d+.023,.113],[d+.041,.083],[d+.06,.057],[d+.08,.043],[d+.082,.02]]:[[d+.004,.134],[d+.041,.083],[d+.08,.043]],i.copper),e.id=83,v([[d+.076,.03],[d+.108,.03]],i.dark,o?10:6),o)for(let s=0;s<6;s++){let p=(s+.5)*ee/3,w=.034;a([r+w*C(p),f+d+.09,l+w*W(p)],()=>e.cord([[r+w*C(p),f+d+.074,l+w*W(p)],[r+w*C(p),f+d+.108,l+w*W(p)]],.005,i.copper,4,null,[C(p),0,W(p)]))}e.id=84,u([[d+.104,.03],[d+.102,.053],[d+.107,.054],[d+.12,.035],[d+.133,.015],[d+.139,.008]],i.copper),o&&v([[d+.134,.008],[d+.141,.0125],[d+.149,.0125],[d+.156,.006],[d+.158,.004],[d+.16,0]],i.copper,10),e.id=85;let g=d+.222,_=(s,p,w)=>Array.from({length:o?15:7},(b,E,M=o?14:6)=>{let h=E/M*$t;return[r+(w?s*C(h):0),p+s*W(h),l+(w?0:s*C(h))]});a([r,f+d+.172,l],()=>e.cord(_(.0165,f+d+.173,!0),.0032,i.iron,o?6:3,null,[0,.01,1])),o&&a([r,f+d+.2,l],()=>e.cord(_(.015,f+d+.2005,!1),.0032,i.iron,6,null,[1,.01,0]));let A=g-.07,$=[[-.15,8e-4],[-.141,.0085],[-.126,.0165],[-.11,.015],[-.098,.0085],[-.09,.01],[-.078,.0205],[.078,.0205],[.09,.01],[.098,.0085],[.11,.015],[.126,.0165],[.141,.0085],[.15,8e-4]],O=o?$:[$[0],$[2],$[4],$[6],$[7],$[9],$[11],$[13]];if(e.id=86,a(c(0,A,-.004),()=>{for(let s=0;s<(o?4:1);s++)e.net(O.length-1,1,(p,w,b,E)=>{let[M,h]=O[E],L=Bt(.004,h*.45),T=.0085,D=o?[[-h,-.004],[-h+L,T],[0,T+(Math.abs(M)>.1?.0034:6e-4)],[h-L,T],[h,-.004]][s+b]:[b?h:-h,T];e.put(c(D[0],A+M,D[1]),D[0],M,i.iron)})}),o)for(let s of[-.05,.05]){let p=c(0,A+s,.008);a(p,()=>e.turned(p,[0,0,n],[[0,.0098],[.002,.0098],[.0025,.008],[.0062,.007],[.0085,.004],[.0092,0]],i.copper,9))}let I=(s,p,w,b,E,M,h)=>Array.from({length:h+1},(L,T)=>{let D=T/h,q=E+M*D,re=w+(b-w)*D**.8;return[0,p+re*W(q),s+re*C(q)]}),j=(s,p)=>{let w=x(s),b=w[w.length>>1];a(b,()=>e.cord(w,p,i.iron,o?6:3,o?E=>1+.1*C(4*E):null,[1,0,0]))};e.id=87,j([[0,g,.004],[0,g,y*.5],[0,g,y-.004],...I(y+.004,g+.031,.031,.007,-ee/2,o?8.4:5,o?22:6)],s=>.0078-.0036*s);let z=.02,P=g-.15,N=y*.66-z,R=.137,H=Array.from({length:o?11:4},(s,p,w=o?10:3)=>{let b=p/w*ee/2;return[0,P+R*W(b),z+N*(1-C(b))]});if(j([...I(z+.021,P,.021,.005,ee,o?7.2:4,o?16:4).reverse(),...H.slice(1),...I(z+N,P+R-.02,.02,.005,ee/2,o?-7:-4,o?16:4).slice(1)],s=>.0068-.003*Math.abs(2*s-1)),o){let s=c(0,g-.006,z+N*.93);a(s,()=>e.turned(c(0,g-.0185,z+N*.93),[0,1,0],[[0,.0095],[.003,.0112],[.024,.0112],[.027,.0095]],i.copper,8))}}var ue=e=>e.toFixed(4),xo=`
vec3 lampGlass(vec3 p,vec4 m,vec3 n,vec3 e,float px){
  vec3 q=vec3(uDoorAt.xy+p.xy-uDoorLamp.xy,p.z-(uDoorLamp.z-uDoorAt.z)*uDoorAt.w); float u=m.x,v=m.y,sunny=step(0.,uDoorAt.w), facet=floor(atan(n.z,n.x)*.955+3.);

  vec2 lean=.0022*vec2(sin(v*6.+facet*2.1)+.4*sin(v*13.+u*2.),sin(u*3.+facet*1.7)*.8);
  vec3 s=q+vec3(lean.x*n.z,lean.y,-lean.x*n.x), eye=e;
  vec3 cup=s-eye*(dot(s.xz,eye.xz)/max(.03,dot(eye.xz,eye.xz))), back=2.*cup-s;
  float r=length(cup.xz), aa=px*.8;
  vec2 fl=vec2(r,cup.y-${ue(et+.004)}); float tall=fl.y>0.?.36:.95; float flame=length(vec2(fl.x*(1.+13.*max(0.,fl.y)),fl.y*tall));
  float halo=exp(-15.*length(vec2(fl.x,fl.y*.66))), core=exp(-34.*length(vec2(fl.x,fl.y*.80))), on=uLanternOn;



  vec3 c=mix(mix(vec3(.105,.085,.070),vec3(.150,.120,.090),clamp(.6*halo,0.,1.)),mix(mix(vec3(.085,.026,.006),vec3(.30,.115,.024),clamp(1.5*halo*halo,0.,1.)),vec3(.98,.62,.24),clamp(1.3*core*core,0.,1.))*mix(.62,.86,smoothstep(.95,.35,v)),on);
  c*=.90+.20*drNoise(vec2(u*2.+facet*3.,v*5.));

  float g=mod(atan(back.z,back.x)+.5236,1.0472)-.5236, post=length(back.xz)*abs(sin(g)), rail=abs(back.y-${ue(d*.7)});
  float inside=smoothstep(.0,.006,back.y)*smoothstep(${ue(d)},${ue(d-.006)},back.y);
  c*=1.-.34*inside*max(1.-smoothstep(.0050,.0085+aa,post),1.-smoothstep(.0035,.0065+aa,rail));
  c*=mix(.46,1.,smoothstep(-.012,.012,back.y));
  float wax=(1.-smoothstep(.0150,.0170+aa,r))*(1.-smoothstep(.072,.0745+aa,cup.y))*step(-.01,cup.y);
  c=mix(c,mix(mix(vec3(.50,.45,.36),vec3(.82,.77,.66),smoothstep(-.01,.075,cup.y)),mix(vec3(.50,.27,.10),vec3(1.10,.80,.46),smoothstep(-.01,.075,cup.y)),on)*(.78+.22*smoothstep(.016,.004,r)),wax);
  c=mix(c,vec3(.05,.03,.02),(1.-smoothstep(.0012,.0022+aa,r))*step(.072,cup.y)*(1.-step(.086,cup.y)));
  c=mix(c,vec3(1.32,1.10,.70),(1.-smoothstep(.0085,.0140+aa,flame))*on);

  float face=1.-clamp(abs(dot(n,e)),0.,1.); vec3 ray=reflect(-e,n);
  float up=smoothstep(-.1,1.1,v+.30*ray.y+.18*u), k=(.08+.08*sunny)*up*up+.42*face*face;
  c=mix(c,mix(vec3(.44,.56,.66),vec3(.94,.86,.68),sunny*(1.-face)),clamp(k,0.,.62));
  float line=u*.55+.10*sin(v*4.+facet)+.34*(v-.5)+.30*ray.x;
  c+=vec3(.24,.23,.20)*((1.-smoothstep(.02,.10+aa*8.,abs(line-.26)))*.55+(1.-smoothstep(.005,.035+aa*8.,abs(line-.42)))*.5)*smoothstep(.04,.2,v)*smoothstep(1.,.8,v);

  float edge=min((1.-abs(u))*.042,min(v,1.-v)*${ue(d)});
  return c*mix(.42,1.,smoothstep(.0045,.0150,edge));
}
`;var Oe=`
uniform vec3 uVisibleSun;
uniform float uVisibleSunOn;
vec3 paintedSun(vec3 direction, vec3 sky, float shift) {
 vec3 ray=normalize(direction), sun=normalize(uVisibleSun);
 float r=length(ray-sun);
 float aa=clamp(.74*fwidth(r),.00048,.005);
 if (r>.44 || uVisibleSunOn<.5) return sky;
 float clearSky=smoothstep(.018,.152,sky.b-sky.r)
               *smoothstep(.89,1.13,sky.b/max(sky.g,.001));
 float edge=1.-smoothstep(.0184-aa,.0184+aa,r);
 float halo=.19*exp(-r*r/.0048)+.25*exp(-r*r/.00105)+.046*exp(-r*r/.033);


 float ro=r+.008*sin(ray.y*17.+11.*ray.x), air=(.38*(1.-smoothstep(.035,.115,ro))+.34*(1.-smoothstep(.115,.215,ro))+.28*(1.-smoothstep(.21,.36,ro)))*smoothstep(.0,.05,ray.y);
 vec3 ivory=vec3(1.,.938,.721)-smoothstep(.011,.019,r)*vec3(.025,.073,.133);
 vec3 wash=mix(sky,ivory,edge*clearSky);
 wash+=vec3(1.,.735,.43)*halo*clearSky*(1.-.79*edge);
 wash=mix(wash,mix(vec3(.98,.90,.70),vec3(.56,.87,.97),smoothstep(.05,.24,r)),(cameraPosition.y<0.?.025:.25+.13*exp(-r*r/.011))*air*(.16+.84*clearSky)*(1.-edge));
 return mix(sky,wash,uVisibleSunOn);
}
`;var Nt=e=>fetch(e).then(t=>t.ok?t.arrayBuffer():null).catch(()=>null),tt=(e,t)=>Q(async()=>{let n=await fetch(`./${e}?v=${t}`);if(!n.ok)throw new Error(`${e} ${n.status}`);return n.arrayBuffer()},e,Ve).catch(()=>null),So=e=>({crown:tt("crown.bin",e),foot:tt("tree-foot.bin",e)}),bo=()=>[fetch("./basis/basis_transcoder.js").then(e=>e.ok?e.text():null).catch(()=>null),Nt("./basis/basis_transcoder.wasm")];function ot(e,t){let n=!1,o=null,r=xe(new ve,(e?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,"the sky",()=>{n=!0,o?.(r)});return{map:r,phone:e,here(f){n?f(r):o=f}}}var fe={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var Pt=1.5,rt=[378,137],nt=[.85,.15],Ht=2.35,Ct=[150,118,176],Ft=[31,47,71],ge=e=>e.toFixed(5),Ut="float skyRate(float v){ float r = "+ge(fe.rateStops[0][1])+`;
`+fe.rateStops.slice(1).map(([e,t],n)=>{let[o]=fe.rateStops[n];return` r = mix(r, ${ge(t)}, clamp((v - ${ge(o)}) / ${ge(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,Gt=`uniform float uSkyShift, uSkyNear;
`+Ut+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,Se=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],at=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,Wt=[[44,.84,.2,1.15,.52,.105,.62],[-70,.76,-.16,-1.25,.46,.095,.5],[168,.84,.18,1.2,.44,.09,.5]],ae=e=>e.toFixed(4),qt=Wt.map(([e,t,n,o,r,f,l])=>{let y=e*Math.PI/180,i=[Math.cos(y),Math.sin(y)],c=Math.abs(o),x=Math.sign(o),a=[Math.cos(y+n),Math.sin(y+n)];return{at:[i[0]*t-x*a[0]*c,i[1]*t-x*a[1]*c],R:c,out:a.map(u=>u*x),half:r/c,wide:f,strong:l}}),Yt=`uniform sampler2D uAirTile; uniform float uAirDrift; varying vec3 vDomeDirection;
void wisp(vec2 p, vec2 at, float R, vec2 way, float part, float wide, float strong, inout float body, inout vec2 on){
  vec2 v = p - at; float r = length(v), a = atan(way.x * v.y - way.y * v.x, dot(way, v)) / part, k = max(0., 1. - a * a); if(k <= 0.) return;
  float w = wide * (.50 + .32 * (a + 1.)), soft = textureLod(uAirTile, p * .37 + at, 4.).g - .5, s = (r - R + .030 * sin(a * 2.3 + 1.1) + .16 * soft) / w, b = strong * k * k * exp(-s * s);
  if(b > body){ body = b; on = vec2(a * part * R * .42, (r - R) * .85 + .10 * a * a) + at; }
}
vec3 highSky(vec3 c){
  vec3 d = normalize(vDomeDirection); if(d.y <= .36) return c;
  float up = smoothstep(.36, .60, d.y), sun = smoothstep(.1, .95, dot(d, uVisibleSun)), ice = 0.; vec3 tone = vec3(0.);
  float aside = 1. - smoothstep(.09, .64, dot(d.xz / max(length(d.xz), 1e-4), vec2(-.0872, -.9962))), over = max(smoothstep(.54, .68, d.y), aside * smoothstep(.36, .50, d.y));
  if(over < 1.){
    vec2 q = d.xz / (max(d.y, 0.) + .22); q = vec2(.891 * q.x + .454 * q.y, .891 * q.y - .454 * q.x);
    vec3 wide = texture2D(uAirTile, q * .29 + vec2(.13 + uAirDrift, .37)).rgb, near_ = texture2D(uAirTile, q * .83 + vec2(.61 + uAirDrift * 1.7, .08)).rgb;
    float stroke = (wide.g - .5) * 1.3 + (near_.g - .5) * .9;
    tone = up * stroke * vec3(.30, .17, .10);
    float fine = texture2D(uAirTile, q * vec2(1.3, 2.1) + vec2(.27 + uAirDrift * 1.7, .44)).g;
    ice = up * clamp(wide.r * smoothstep(.22, .78, .55 * near_.g + .45 * fine) * 1.25 + .10 * wide.b, 0., 1.);
  }
  if(over > 0.){
    vec2 p = d.xz / max(length(d.xz), 1e-4) * acos(min(d.y, 1.)); float body = 0.; vec2 on = p;
${qt.map(e=>`    wisp(p, vec2(${e.at.map(ae)}), ${ae(e.R)}, vec2(${e.out.map(ae)}), ${ae(e.half)}, ${ae(e.wide)}, ${ae(e.strong)}, body, on);`).join(`
`)}
    tone = mix(tone, (textureLod(uAirTile, p * .19 + vec2(.13 + uAirDrift, .37), 4.).g - .5) * 1.1 * vec3(.30, .17, .10), over);
    ice = mix(ice, body * (.55 + .80 * smoothstep(.25, .80, textureLod(uAirTile, on + vec2(uAirDrift * 1.7, .44), 1.5).g)), over);
  }
  c *= 1. + tone;
  return c + ice * mix(vec3(62., 62., 46.), vec3(96., 76., 48.), sun);
}
`,jt=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${at(Se[0][1])};
  ${Se.slice(1).map(([e,t],n)=>`c = mix(c, ${at(t)}, clamp((t - ${Se[n][0].toFixed(2)}) / ${(e-Se[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,be=[.16,.72],ze=(()=>{let t=1867.5*Math.tan(-12.196*Math.PI/180);return{r:2500,foot:t,high:2500*.747*Math.tan(28.74*Math.PI/180)-t,shore:.717,drawn:1.22}})(),me={y:680,far:300,high:60};function Vt(e,t,n){let o=Array.from(e.index.array),r=e.attributes.position,f=[],l=[],y=Object.fromEntries(Object.entries(e.attributes).map(([a,u])=>[a,Array.from(u.array)])),i=new Map,c=(a,u)=>{a>u&&([a,u]=[u,a]);let v=a+"|"+u;if(!i.has(v)){let S=(me.y-r.getY(a))/(r.getY(u)-r.getY(a));for(let[g,{itemSize:_}]of Object.entries(e.attributes))for(let A=0;A<_;A++)y[g].push(y[g][a*_+A]+(y[g][u*_+A]-y[g][a*_+A])*S);i.set(v,y.position.length/3-1)}return i.get(v)},x=(a,u)=>{for(let v=2;v<a.length;v++)u.push(a[0],a[v-1],a[v])};for(let a=t-n;a<t;a+=3){let u=[],v=[];for(let S=0;S<3;S++){let g=o[a+S],_=o[a+(S+1)%3],A=r.getY(g)>me.y;if((A?u:v).push(g),A!==r.getY(_)>me.y){let $=c(g,_);u.push($),v.push($)}}x(u,f),x(v,l)}for(let[a,u]of Object.entries(e.attributes))e.setAttribute(a,new qe(y[a],u.itemSize));return e.setIndex([...o.slice(0,t-n),...f,...o.slice(t+2*n),...o.slice(t+n,t+2*n),...o.slice(t,t+n),...l]),l.length}function Lo({scene:e,build:t,plate:n=null,phone:o=!1,halve:r,visibleSun:f,visibleSunOn:l,billow:y=!0,still:i=!1}){let c=new ne(new je(2900,48,32),new ce({side:Te,fog:!1,depthWrite:!1}));c.material.defines={USE_UV:""};let x={value:0};c.material.onBeforeCompile=m=>{m.uniforms.uAirTile=Ke.air,m.uniforms.uAirDrift=x,m.uniforms.uVisibleSun=f,m.uniforms.uVisibleSunOn=l,m.vertexShader=`varying vec3 vDomeDirection;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),m.fragmentShader=Oe+Yt+jt+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = paintedSun(vDomeDirection, domeBlue(1.0 - vUv.y, gl_FragCoord.xy), 0.);`)},c.material.customProgramCacheKey=()=>"sky-dome",c.renderOrder=2,e.add(c);let a=m=>{r&&!o&&r(m),s.visible=!0},u=n?.phone===o?n:ot(o,t),v=u.map;o&&(v.userData.halved=!0),v.colorSpace=Fe,v.wrapS=Ae;let S={value:0},g={value:0},_={value:new Ge},A={value:0},$={value:new We},O=null;y&&(O=xe(new ve,"./sky_billow.png?v="+t,"the clouds' slow life"),O.wrapS=Ae,O.wrapT=He,O.minFilter=Ce,O.generateMipmaps=!1);let I=ze.r,j=ze.high,z=m=>new ce({map:v,side:Te,fog:!1,depthWrite:!1,transparent:m}),P=z(!0),N=z(!1);P.onBeforeCompile=N.onBeforeCompile=m=>{m.uniforms.uVisibleSun=f,m.uniforms.uVisibleSunOn=l,m.uniforms.uSkyShift=S,m.uniforms.uSkyNear=g,m.uniforms.uSkyHeads=_,O&&(m.uniforms.uSkyBillow=$,m.uniforms.uSkyBillowMap={value:O}),m.vertexShader=`varying vec3 vSkyDirection;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),m.fragmentShader=Oe+`varying vec3 vSkyDirection; uniform vec4 uSkyHeads;
`+Gt+(O?`#define SKY_BILLOW
uniform vec3 uSkyBillow; uniform sampler2D uSkyBillowMap;
`:"")+m.fragmentShader,m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>",`{ float hv = 0.717; float v = vMapUv.y;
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
         sampledDiffuseColor.rgb=paintedSun(vSkyDirection,cloudWash(c,vv),uSkyShift);
         diffuseColor *= sampledDiffuseColor; }`),m.fragmentShader=m.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(${be[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${be[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let R=new ne(new Ye(I,I,j,96,3,!0),P),H=R.geometry,s=new ne(H.clone(),N);for(let m of[H,s.geometry]){let{position:te,uv:U}=m.attributes,G=97,X=[];[be[1],be[0]].forEach((oe,V)=>{for(let K=(V+1)*G;K<(V+2)*G;K++)te.setY(K,(oe-.5)*j),U.setY(K,oe)});for(let oe of m===H?[0,2]:[1])for(let V=0;V<G-1;V++){let K=oe*G+V,Ee=K+G;X.push(K,Ee,K+1,Ee,Ee+1,K+1)}m.setIndex(X)}s.renderOrder=3,s.visible=!!v.version,R.add(s),u.here(a),R.position.y=ze.foot+j/2,R.renderOrder=-2,R.onBeforeRender=s.onBeforeRender=(m,te,U)=>{let G=U.matrixWorld.elements;g.value=1-Ue.smoothstep(Math.hypot(G[12]-14,G[14]),45,100)},e.add(R);let p=c.geometry.parameters.widthSegments*6,w=13.5*p,b=Vt(c.geometry,w,p);c.material.onBeforeRender=(m,te,U,G)=>{let X=U.matrixWorld.elements,oe=0;if(v.version&&R.visible&&P.visible&&P.opacity===1&&R.layers.test(U.layers)&&U.isPerspectiveCamera&&U.near<5&&X[12]**2+X[14]**2<me.far**2&&X[13]>-100&&X[13]<me.high){let V=U.projectionMatrix.elements;oe=X[13]<0||V[2]||V[6]?p+b:2*p+b}G.setDrawRange(0,G.index.count-oe)};let E=0,M=Math.PI*2,h=Ht*fe.billowPeak/Math.sqrt(1.5);function L(m){E=m;let te=nt[0]*Math.sin(M*E/rt[0])+nt[1]*Math.sin(M*E/rt[1]);S.value=Pt/360*te,x.value=E/9e3,$.value.set(...Ft.map(U=>h*Math.sin(M*E/U)))}let T=!1,D=0;function q(m){if(!A.value){_.value.w=D=0;return}D+=m,_.value.set(...Ct.map(te=>A.value*.095*(.5-.5*Math.cos(M*D/te))),A.value)}function re(m){i||(T||L(E+m),q(m))}return{hold(m){T=m},airDrift:x,panoTex:v,billowTex:O,dome:c,band:R,mid:s,shift:S,near:g,grown:A,update:re,setTime:L,get t(){return E},set still(m){i=m}}}var{sin:Ne,cos:Ie,PI:Kt,floor:ke}=Math,Xt=[[-1.7015,-3.519],[5.169,-3.519]],st=.212,Oo={value:0},Zt=(e,t,n)=>{let o=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,1440662683);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},Pe=(e,t,n)=>{let o=ke(e),r=ke(t),f=ke(n),l=a=>a*a*(3-2*a),y=l(e-o),i=l(t-r),c=l(n-f),x=0;for(let a=0;a<8;a++)x+=Zt(o+(a&1),r+(a>>1&1),f+(a>>2))*(a&1?y:1-y)*(a&2?i:1-i)*(a&4?c:1-c);return x-.5},ct=[[7.72,.36,.026,.01],[7.98,.36,.03,.014],[8.16,.36,.026,.015],[8.34,.36,.034,.016],[8.52,.36,.028,.015],[8.7,.36,.036,.014],[8.86,.36,.03,.011],[8.975,.36,.03,.007],[9.012,.364,.03,.005],[9.04,.381,.03,.006],[9.062,.388,.03,.007],[9.105,.39,.032,.008],[9.143,.388,.032,.006],[9.158,.4,.034,.005],[9.17,.416,.036,.006],[9.205,.42,.04,.01],[9.234,.416,.044,.011],[9.249,.402,.05,.01],[9.258,.35,.06,.009],[9.266,.285,.05,.008],[9.266,.232,.024,.004],[9.256,st,.012,0],[9.12,st,.012,0]];function zo(e=!1){let t=e?2:5,n=e?2:3,o=e?ct.filter((x,a)=>![1,3,5,8,10,11,13,19].includes(a)):ct,r=4*(t+n),f=[],l=[],y=[];Xt.forEach(([x,a],u)=>{let v=f.length/3,S=u?-.01:.012;o.forEach(([g,_,A,$],O)=>{for(let I=0;I<=r;I++){let j=ke(I%r/(t+n)),z=I%r%(t+n),P=_-A,N,R;if(z<t)N=_,R=-P+2*P*z/t;else{let L=(z-t)/n*Kt/2;N=P+A*Ie(L),R=P+A*Ne(L)}let[H,s]=[[N,R],[-R,N],[-N,-R],[R,-N]][j],p=g>9.15,w=z>=t||z===0?.55:1,b=1+$*(1.5*Pe(H*3.1+7*u,g*2.3,s*3.1+5)+1*Pe(H*9+3,g*7,s*9+11*u))/_*w,E=p?(.008*H/_*(u?1:-1)+.005*s/_)*(_>.3?1:Math.max(0,(_-.215)/.085))*(g>9.2?1:.55)+(_>.25?.01*Pe(H*6,3+u,s*6)-.004:0):0,M=S*(p?-1.3:1);if(H*=b,s*=b,f.push(x+H*Ie(M)-s*Ne(M),g+E,a+s*Ie(M)+H*Ne(M)),l.push(.13+.37*u+(j%2?.22:0)+.24*R,.1+.4*(g-7.7)),!O||I===r)continue;let h=v+O*(r+1)+I;y.push(h-r-1,h,h+1,h-r-1,h+1,h-r)}})});let i=new de;i.setAttribute("position",new Z(new Float32Array(f),3)),i.setAttribute("uv",new Z(new Float32Array(l),2)),i.setIndex(y),i.computeVertexNormals();let c=i.attributes.normal;for(let x=0;x<c.count;x+=r+1){let a=x,u=x+r,v=[c.getX(a)+c.getX(u),c.getY(a)+c.getY(u),c.getZ(a)+c.getZ(u)],S=Math.hypot(...v)||1;for(let g of[a,u])c.setXYZ(g,v[0]/S,v[1]/S,v[2]/S)}return i.setAttribute("color",new Z(new Uint8Array(c.count*4).fill(255),4,!0)),i.computeBoundingBox(),i.computeBoundingSphere(),i}var No=`
uniform sampler2D uTrowelTile,uStackTile;uniform float uTrowelOn,uStackPot;
float stackCoat(float f,float px,float mean){float w=clamp(.75*px/.0766,.004,.6);return mix(smoothstep(.5-w,.5+w,f),mean,smoothstep(.10,.45,w));}
vec3 stackLime(vec3 p,vec3 n,vec3 key,float lit,float far){
  float second=step(1.7,p.x);vec2 d=p.xz-vec2(mix(-1.7015,5.169,second),-3.519);float top=smoothstep(.55,.85,n.y),wide=max(abs(d.x),abs(d.y));vec3 flue=mix(mix(vec3(.15,.13,.125),vec3(1.),smoothstep(.214,.236,wide)),vec3(1.),uStackPot);
  float on = uTrowelOn * (1. - smoothstep(17., 32., far)); if (on <= 0.) return flue;
  float least=min(abs(d.x),abs(d.y)),face=step(abs(d.x),abs(d.y));
  vec2 at=mix(vec2(mix(d.y,d.x+1.3,face)+2.7*second,p.y),d+4.1,step(.5,top));vec4 w=texture2D(uTrowelTile,at/1.7);
  vec3 c=vec3(1.+clamp(-dot((w.rg-.5)*2.2,mix(vec2(.2,.7),vec2(.55,.55),lit)),-.24,.22)+.30*(w.b-.5)+.24*(w.a-.5));c*=mix(vec3(.97,.99,1.05),vec3(1.03,1.005,.95),w.b);

  float px=max(length(dFdx(p)),length(dFdy(p)));vec4 t=textureGrad(uStackTile,at/2.6+.37,clamp(dFdx(at),-px,px)/2.6,clamp(dFdy(at),-px,px)/2.6);
  c*=mix(vec3(.95,.94,1.),vec3(1.04,1.03,.99),stackCoat(t.r+.18*(t.a-.5)*smoothstep(.008,.002,px),px,.52))*mix(vec3(.96,.95,1.10),vec3(1.36,1.38,1.48),lit);

  {float s_=8.*px,lies=smoothstep(.04,.16+s_,abs(fract(p.y*8.+.7*hwNoise(at*2.6))-.5)),thin=smoothstep(-.05,.05,hwNoise(at*vec2(1.7,3.3)+9.)+.3*t.r-.84)*(1.-top);
    c*=mix(vec3(1.),vec3(.87,.76,.69),mix(.3,.75,lit)*thin*lies);}
  {float drop=9.02-p.y+.50*(t.r-.6)+.34*(t.g-.42),w_=.012+1.5*px;c*=mix(vec3(1.),vec3(.72,.69,.74),(1.-top)*(.75*smoothstep(.20+w_,.20-w_,drop)+.5*smoothstep(.46+w_,.46-w_,drop)));}
  float edge=smoothstep(.055,.012,wide-least)*(1.-top),rub=smoothstep(.34,.70,.55*w.b+.45*hwNoise(vec2(p.y*6.3,3.*second+sign(d.x)+2.*sign(d.y))));c*=1.+.20*edge*rub;
  float run=.6*hwNoise(vec2(at.x*13.+.5*sin(p.y*5.+at.x*3.),2.+p.y*.6))+.4*hwNoise(vec2(at.x*41.,p.y*1.7)),stain=smoothstep(.50,.82,run)*smoothstep(8.10+.7*hwNoise(vec2(at.x*9.,9.)),9.05,p.y)*(1.-top);
  c*=mix(vec3(1.),vec3(.60,.575,.56),.62*stain);{float w_=.010+1.1*px,foot=8.90+.10*(t.r-.6)+.05*(t.g-.42);c*=mix(vec3(1.13,1.10,1.06),vec3(.47,.42,.47),(1.-top)*step(p.y,9.05)*smoothstep(foot-w_,foot+w_,p.y));}
  float mouth=1.-smoothstep(.235,.40,wide+.07*(hwNoise(d*17.+5.)-.5));c*=mix(vec3(1.),vec3(.40,.375,.37),.80*mouth*top*(1.-uStackPot));
  {float fil=uStackPot*smoothstep(9.155,9.175,p.y)*smoothstep(.44,.41,wide),g=hwNoise(d*23.+3.*second)+.5*hwNoise(d*61.+7.);c*=mix(vec3(1.),vec3(.84,.835,.82)*(.94+.14*g),fil);c*=mix(vec3(1.),vec3(.52,.49,.49),.55*fil*smoothstep(.27,.19,wide+.03*g)*smoothstep(9.31,9.385,p.y));}
  return mix(vec3(1.),c,on)*flue;
}
`;var it=[4.6655,-1.6345],Qt=.857,se=.099,Jt=1.277;var Y=[.19,1.071],_e={back:-7.812,face:-7.838,ledge:-7.861,iron:-7.866},lt=2.5*se-.016,Po=e=>2.815+.011*Math.sin(6*e),Ho=(e,t)=>[.0035*Math.sin((t*13+e)*4),.0045*Math.sin((t*13+e)*7)],k=e=>e.toFixed(4),Co=`
vec3 shutterPaint(vec3 c, vec3 p, vec3 n){
  if(p.z<${k(_e.ledge-3e-4)}) return c;
  float cx=p.x>1.5?${k(it[0])}:${k(it[1])}, left=p.x>cx?1.:-1., centre=cx+left*${k(Qt)}, v=p.y-2.815-.011*sin(6.*centre), s_=(p.x-centre)*left;
  if(abs(s_)>${k(2.5*se+8e-4)}||p.z<${k(_e.face-4e-4)}&&p.z>${k(_e.face-.0075)}&&v<.14) return c;
  bool batten=p.z<${k(_e.face-4e-4)}, ledge=batten&&min(abs(v-${k(Y[0])}),abs(v-${k(Y[1])}))<.0400;

  vec2 b0=vec2(-${k(2.5*se-.04)},${k(Y[0]+.0395)}), bd=normalize(vec2(${k(lt-.04)},${k(Y[1]-.0395)})-b0), bq=vec2(s_,v)-b0;
  float at=(p.x-centre)/${k(se)}+2.5, i=batten?9.+step(.6,v)+(ledge?0.:3.):floor(at), id=fract(sin(i*12.989+centre*7.31)*4375.85), id2=fract(id*37.7);
  vec2 g=ledge?vec2(p.x,p.y):batten?vec2(dot(bq,bd),dot(bq,vec2(-bd.y,bd.x))):vec2(p.y,p.x), s=vec2(.52,1.9), gx=dFdx(g), gy=dFdy(g); float px=max(length(dFdx(p)),length(dFdy(p)));
  vec4 t=textureGrad(uWoodTile,g*s+vec2(id*.71,id2),gx*s,gy*s); float hair=t.a-.5, fine=1.-smoothstep(.0012,.0050,px), k=px/.0195;

  c*=mix(vec3(.93,.98,1.04),vec3(1.07,1.03,.93),id);
  c*=mix(vec3(.86,.88,.92),vec3(1.06,1.05,1.02),woodCoat(t.r+.24*hair*fine,k,.52)); c*=mix(vec3(1.),vec3(.80,.85,.90),woodCoat(t.g+.24*hair*fine,k,.34)*.8); c*=mix(vec3(1.),vec3(1.20,1.19,1.12),woodCoat(t.b+.24*hair*fine,k,.22)*.75);
  c*=1.+.20*hair*fine;
  vec3 bare=mix(vec3(.335,.285,.215),vec3(.42,.345,.245),t.r)*(.92+.16*id2)*(1.+.55*hair*fine); bare=mix(bare,c,.36);
  float w=.0010+.8*px, nz=abs(.7654*n.x+.6436*n.z), arris=smoothstep(.10,.24,1.-nz)*(1.-smoothstep(.40,.62,1.-nz));
  c=mix(c,bare,arris*smoothstep(.30,.62,t.g)*(.45+.4*fine));
  if(batten){ float worn=ledge?.0015+.007*(t.g-.42)-min(${k(lt)}-abs(p.x-centre),.0395-abs(v-(v>.6?${k(Y[1])}:${k(Y[0])}))):.0010+.006*(t.g-.42)-(.036-abs(dot(bq,vec2(-bd.y,bd.x)))); return mix(c,bare,smoothstep(-w,w,worn)*.85); }
  float u=(fract(at)-.5)*${k(se)}, foot=v, head=${k(Jt)}-v, end_=min(foot,head), low=step(foot,head), deep_=mix(id,id2,low);

  float tongue=(.0025+.015*deep_*deep_)*(.65+.7*t.r)+.006*(t.a-.5)*fine-end_, edge_=.0485-abs(u), nick=.024*(t.b-.56)+.005*(id2-.5)-edge_, gone=max(tongue,nick);

  float free_=${k(2.5*se)}-s_, grip=(.034+.026*(t.g-.5)+.012*(t.a-.5)*fine)-free_-.55*max(0.,abs(v-.70)-.11), turn=(.020+.014*(t.g-.5))-length(vec2(free_,max(0.,v-.06)))*.55;
  gone=max(gone,max(grip,turn)); c*=1.-.10*smoothstep(-.04,0.,max(grip,turn));
  c=mix(c,bare,smoothstep(-w,w,gone)); c*=1.-.30*fine*smoothstep(.0045,.0,abs(gone+.0030));

  c*=1.-.60*(1.-smoothstep(.0010,.0030+px,edge_))/(1.+px*180.); c*=1.+.20*smoothstep(.0012,.0,abs(edge_-.0065)-.0012)*step(px,.006)*step(u,0.);
  float under=min(v<${k(Y[0])}?${k(Y[0]-.0395)}-v:9.,v<${k(Y[1])}?${k(Y[1]-.0395)}-v:9.); c*=mix(vec3(1.),vec3(.55,.60,.72),step(0.,under)*smoothstep(w,-w,under-.016-.012*t.r));
  return abs(n.y)>.7?bare*.72:c; }
`;var eo={front:{a:.546,y:1.332,w:.104,tall:0},rear:{a:.55,y:1.332,w:.118,tall:.15}},Uo=(e,t=eo[e.id])=>({at:[e.x[0]+t.a,e.y[0]+t.y+(t.tall?.04:0)],r:t.w,...t.tall?{foot:e.y[0]+t.y-t.tall}:{}});export{it as a,Qt as b,se as c,Jt as d,Y as e,_e as f,lt as g,Po as h,Ho as i,Co as j,ao as k,$e as l,Dt as m,Je as n,so as o,co as p,Rt as q,lo as r,Ot as s,vo as t,xo as u,Oe as v,So as w,bo as x,ot as y,Gt as z,Se as A,ze as B,Lo as C,Xt as D,Oo as E,zo as F,No as G,eo as H,Uo as I};
