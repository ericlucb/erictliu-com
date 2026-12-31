import{a as fe}from"./chunk-T2AZ2MK6.js";import{c as Je}from"./chunk-CXJNPVR5.js";import{a as Q,b as Qe,f as ge,o as ue,p as Le}from"./chunk-DMOBLLP3.js";import{Aa as S,B as We,Ca as pe,Cb as Ze,Ea as ee,Ga as Ve,Ha as ye,Ia as se,Rb as we,aa as Ke,f as De,ia as Ye,oa as qe,sa as je,v as Be,w as Ue,xb as Xe}from"./chunk-JSTL4IB7.js";var xt="b19cba09",ht="c1bb32b0",yt="afb5c3bd",wt="6edfeae6",{sin:me,PI:ne,max:ke,min:ce}=Math,gt=.875,q=(e,t)=>{let n=me(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},R=(e,t,n)=>{let o=ce(1,ke(0,(n-e)/(t-e)));return o*o*(3-2*o)},bt=new S(10246718),St=new S(8275504),be=new S(3812391),kt=new S(9077624),_t=new S(7104095),At=new S(7027234),Et=new S(1447958),F=new S,et=new S(3095094),tt=new S(4870732),Oe=new S(5910042),Tt=new S(9391912),Mt=new S(2761755),Rt=new S(9144188),Dt=new S(7105122),ot=new S(5200428),rt=new S(3946544),nt=new S(6968896),$e=new S(8748138),Ie=new S(2892827),Bt=new S(4602667),Lt=new S(4608046),Ot=new S(10787462),$t=new S(9325621),It=new S(7026215),zt=new S(10904901),Nt=new S(9071156),Pt=new S(5928033),ze={x:7.5,z:-7.782-.045-.3,tap:-ne/2-.44};function Ht(e,t,n,o){let r=q(o[0]*31+o[2]*7,o[1]*13),u=.5+.5*me(t*2*ne*3+o[0]);switch(Math.round(e)){case 1:{let s=Math.floor(t*7+.5*q(o[0],2)),f=ke(0,Math.cos((t-gt)*2*ne))**1.6,l=.38+.34*q(s,7),c=R(.25,.85,.5+.5*me(t*2*ne*7+2.3*q(s,3)))*R(l,.93,n)*f;return F.copy(bt).lerp(St,.35*r+.25*u*R(.1,.6,n)).lerp(be,ce(.92,.72*R(.95,1.03,n)+.12*R(.75,1,n)+.62*c*(.75+.25*r)))}case 2:return F.copy(be).multiplyScalar(.55+.3*r);case 3:return F.copy(kt).lerp(_t,.45*r+.3*R(.6,1,n)).lerp(be,.18*R(.75,1,n));case 4:{let s=ce(1,n*(.7+.6*r));return F.copy(et).lerp(tt,.25*r).lerp(Oe,R(.15,.55,s)*.75).lerp(Tt,R(.55,.95,s)*.5)}case 5:return F.copy(Et).lerp(Mt,ce(1,n)*(.6+.4*r)).lerp(Oe,.25*r);case 7:return F.copy(Rt).lerp(Dt,.45*r+.35*R(.3,0,Math.abs(t-.5))).lerp(ot,.55*R(.82,1,n)*(.5+.5*r)+.3*R(.6,1,Math.abs(t-.5)*2)*r);case 8:return F.copy(rt).lerp(At,.5*r);case 9:return F.copy(Nt).lerp(rt,.45+.3*r).lerp(Pt,.35*R(.4,1,r));case 21:{let s=Math.floor(t),f=t-s,l=Math.atan2(o[2]-ze.z,o[0]-ze.x),c=Math.abs((l-ze.tap+3*ne)%(2*ne)-ne),m=n,a=R(.1,0,Math.min(f,1-f)),d=R(.18,.02,c)*R(.2,.02,m),v=R(.16,0,m)*(.6+.4*q(s,9)),b=R(-.2,.9,Math.sin(l)),y=[.07,.27,.76,.96].reduce((_,k)=>ke(_,m<k?R(.05,0,k-m):0),0);return F.copy(nt).lerp($e,ke(0,.22+.26*q(s,4)+.1*me(f*9+s)-.25*b)).lerp(Bt,.45*y+.35*b*R(.5,0,m)).lerp(Lt,ce(.85,.7*v+.75*d)).lerp(Ie,.72*a)}case 22:return F.copy(Ot).lerp($e,.4*q(Math.floor(t),5)).lerp(Ie,.25*r);case 23:{let s=Math.floor(n),f=.5+.5*me(t*23+s*4.1+6*q(s,1));return F.copy(nt).lerp($e,.45+.25*f).lerp(Ie,.3*R(.82,1,Math.abs(t))+.1*r)}case 24:{let s=q(Math.floor(t),3),f=q(Math.floor(t),8);return F.copy($t).lerp(s<.5?It:zt,Math.abs(s-.5)*1.3).lerp(ot,.3*R(.07,0,o[1])*f).lerp(be,.1*r)}default:return F.copy(et).lerp(tt,.2*r).lerp(Oe,ce(1,n+.3*r)*.55)}}function Ct(e){let t=e.reduce((c,m)=>c+m.pos.length/3,0),n=new Float32Array(t*3),o=new Float32Array(t*3),r=new(t<65536?Uint16Array:Uint32Array)(e.reduce((c,m)=>c+m.index.length,0)),u=new Float32Array(t*3),s=0,f=0;for(let c of e){n.set(c.pos,s*3),o.set(c.made,s*3);for(let m=0;m<c.index.length;m++)r[f+m]=c.index[m]+s;s+=c.pos.length/3,f+=c.index.length}for(let c=0;c<t;c++){let m=Ht(o[c*3+2],o[c*3],o[c*3+1],[n[c*3],n[c*3+1],n[c*3+2]]);u.set([m.r,m.g,m.b],c*3)}let l=new ye;return l.setAttribute("position",new ee(n,3)),l.setAttribute("color",new ee(u,3)),l.setIndex(new ee(r,1)),l.computeVertexNormals(),l.computeBoundingBox(),l.computeBoundingSphere(),l}var Se=.15;function wo(e){e.boundingBox||e.computeBoundingBox();let t=e.boundingBox,n=t.max.z-t.min.z<t.max.x-t.min.x,o=n?t.min.z:t.min.x,r=n?o>-3.52?fe.front+Se:fe.back-Se:o>1.47?fe.east+Se:fe.west-Se;return n?e.translate(0,0,r-o):e.translate(r-o,0,0),e.computeBoundingBox(),e.computeBoundingSphere(),r-o}var Ne={value:null},Ft=null;function Gt(e="./interior/",t=xt,n=wt,o=ht,r=yt){return Ft??=(async()=>{let{MeshoptDecoder:u}=await Q(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the outside's reader"),s=typeof WebAssembly=="object"&&u.supported?u:(await Q(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the outside's reader")).MeshoptDecoder,f=(y,_)=>fetch(e+y+"?v="+_).then(k=>{if(!k.ok)throw new Error(y+" "+k.status);return k.arrayBuffer()}),l=Q(()=>f("outside-wood.bin",n),"the outside's joinery",3).catch(y=>(console.warn("the boxes and shutters are the code's own:",y),null)),c=Q(()=>f("outside-lamp.bin",o),"the doors' lanterns",3).catch(y=>(console.warn("the lanterns are the code's own:",y),null)),m=Q(()=>f("outside-gable.bin",r),"the butt",3).catch(y=>(console.warn("the butt is not laid:",y),null)),a=await Q(()=>f("outside.bin",t),"the outside's pieces"),d=await l,v=await c,b=await m;return await s.ready,Ne.value={...ue(s,a),...d?ue(s,d):{},...v?ue(s,v):{},...b?ue(s,b):{}}})().catch(u=>(console.warn("the outside's made pieces are not laid:",u),null))}var at=typeof location<"u"&&new URLSearchParams(location.search).get("dormer")==="1",go=(e,t=at)=>t&&e===2?"casing_dormer":`casing_${e}`;function bo(e,t,n){return Gt().then(o=>{if(!o)return[];let r=new pe({vertexColors:!0,name:"the outside made"});t(r);let u=["pots","gutter",at?"gutter_stops":"gutter_span","brackets","hopper","pipe","butt","stand"].map(f=>o[n?f:f+"_far"]||o[f]).filter(Boolean),s=new se(Ct(u),r);return s.name="IQ_made_outside",s.castShadow=s.receiveShadow=!0,s.matrixAutoUpdate=!1,s.userData.houseWarp=!0,e.add(s),[s]})}var de=[2.377,1.745,-8.098],Ut={value:0},Wt=e=>e.toFixed(3),ko=`
uniform float uLanternOn;
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${de.map(Wt).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away))*uLanternOn;
}
`;var{sin:K,cos:G,PI:te,min:Kt}=Math,Yt=2*te,h=.235,st=.1,qt={front:{x:1.119,y:1.335,z:.978,wall:.76},rear:{x:de[0],y:de[1]-st,z:de[2],wall:-7.785}};function jt(e,{x:t,y:n,z:o,wall:r},u,s,f){let l=Ne.value,c=s?"":"_far",m=l?.["lantern"+c],a=l?.[`lantern_arm_${f}${c}`];if(!m||!a)return!1;let d=e.index.length;if(e.id=80,Le(m,([v,b,y])=>[t+v,n+b,o+u*y],e.put,e.index),e.id=87,Le(a,([v,b,y])=>[t+v,n+b,r+u*y],e.put,e.index),u<0)for(let v=d;v<e.index.length;v+=3){let b=e.index[v+1];e.index[v+1]=e.index[v+2],e.index[v+2]=b}return!0}function Mo(e,t,n,o){if(jt(e,t,n,o,t===qt.front?"front":"rear"))return;let{x:r,y:u,z:s}=t,f=Math.abs(t.z-t.wall),l={iron:3,dark:7,lamp:8,copper:9},c=(i,p,g)=>[r+i,u+p,t.wall+n*g],m=i=>i.map(p=>c(...p)),a=(i,p)=>{let g=e.index.length,A=[],T=e.put;e.put=(w,...O)=>{let M=T(w,...O);return A[M]=w,M},p(),e.put=T;let D=0;for(let w=g;w<e.index.length;w+=3){let[O,M,B]=[0,1,2].map(Y=>A[e.index[w+Y]].map((ae,x)=>ae-i[x]));D+=O[0]*(M[1]*B[2]-M[2]*B[1])+O[1]*(M[2]*B[0]-M[0]*B[2])+O[2]*(M[0]*B[1]-M[1]*B[0])}if(D<0)for(let w=g;w<e.index.length;w+=3){let O=e.index[w+1];e.index[w+1]=e.index[w+2],e.index[w+2]=O}},d=(i,p,g=!1)=>a([r,u+(i[0][0]+i.at(-1)[0])/2,s],()=>{for(let A=0;A<6;A++)e.net(i.length-1,1,(T,D,w,O)=>{let M=(A+w)*te/3,[B,Y]=i[O];e.put([r+Y*G(M),u+B,s+Y*K(M)],g?T*2-1:Y*T,g?B/h:B,p)})}),v=(i,p,g)=>a([r,u+i[0][0],s],()=>e.turned([r,u,s],[0,1,0],i,p,g)),b=i=>.074+.029*i/h;e.id=80,d([[0,b(0)-.004],[h,b(h)-.004]],l.lamp,!0),e.id=81,d(o?[[-.05,.01],[-.046,.03],[-.031,.05],[-.017,.08],[-.007,.087],[.003,.087],[.004,.066]]:[[-.05,.01],[-.017,.08],[.003,.087],[.004,.066]],l.iron),o&&v([[-.086,0],[-.083,.0065],[-.075,.0098],[-.067,.0065],[-.062,.005],[-.05,.014]],l.iron,9);for(let i=0;i<6;i++){let p=i*te/3,g=A=>[r+b(A)*G(p),u+A,s+b(A)*K(p)];a([r+.09*G(p),u+h/2,s+.09*K(p)],()=>e.cord([g(-.004),g(h+.002)],o?.0066:.006,l.iron,o?6:3,null,[G(p),0,K(p)]))}if(o){let i=h*.7,p=b(i);d([[i-.0042,p-.01],[i-.0042,p+.0022],[i+.0042,p+.0028],[i+.0042,p-.01]],l.iron)}if(d([[h-.005,.092],[h-.005,.112],[h+.01,.112]],l.iron),e.id=82,d(o?[[h+.012,.1],[h+.004,.134],[h+.01,.135],[h+.023,.113],[h+.041,.083],[h+.06,.057],[h+.08,.043],[h+.082,.02]]:[[h+.004,.134],[h+.041,.083],[h+.08,.043]],l.copper),e.id=83,v([[h+.076,.03],[h+.108,.03]],l.dark,o?10:6),o)for(let i=0;i<6;i++){let p=(i+.5)*te/3,g=.034;a([r+g*G(p),u+h+.09,s+g*K(p)],()=>e.cord([[r+g*G(p),u+h+.074,s+g*K(p)],[r+g*G(p),u+h+.108,s+g*K(p)]],.005,l.copper,4,null,[G(p),0,K(p)]))}e.id=84,d([[h+.104,.03],[h+.102,.053],[h+.107,.054],[h+.12,.035],[h+.133,.015],[h+.139,.008]],l.copper),o&&v([[h+.134,.008],[h+.141,.0125],[h+.149,.0125],[h+.156,.006],[h+.158,.004],[h+.16,0]],l.copper,10),e.id=85;let y=h+.222,_=(i,p,g)=>Array.from({length:o?15:7},(A,T,D=o?14:6)=>{let w=T/D*Yt;return[r+(g?i*G(w):0),p+i*K(w),s+(g?0:i*G(w))]});a([r,u+h+.172,s],()=>e.cord(_(.0165,u+h+.173,!0),.0032,l.iron,o?6:3,null,[0,.01,1])),o&&a([r,u+h+.2,s],()=>e.cord(_(.015,u+h+.2005,!1),.0032,l.iron,6,null,[1,.01,0]));let k=y-.07,$=[[-.15,8e-4],[-.141,.0085],[-.126,.0165],[-.11,.015],[-.098,.0085],[-.09,.01],[-.078,.0205],[.078,.0205],[.09,.01],[.098,.0085],[.11,.015],[.126,.0165],[.141,.0085],[.15,8e-4]],I=o?$:[$[0],$[2],$[4],$[6],$[7],$[9],$[11],$[13]];if(e.id=86,a(c(0,k,-.004),()=>{for(let i=0;i<(o?4:1);i++)e.net(I.length-1,1,(p,g,A,T)=>{let[D,w]=I[T],O=Kt(.004,w*.45),M=.0085,B=o?[[-w,-.004],[-w+O,M],[0,M+(Math.abs(D)>.1?.0034:6e-4)],[w-O,M],[w,-.004]][i+A]:[A?w:-w,M];e.put(c(B[0],k+D,B[1]),B[0],D,l.iron)})}),o)for(let i of[-.05,.05]){let p=c(0,k+i,.008);a(p,()=>e.turned(p,[0,0,n],[[0,.0098],[.002,.0098],[.0025,.008],[.0062,.007],[.0085,.004],[.0092,0]],l.copper,9))}let P=(i,p,g,A,T,D,w)=>Array.from({length:w+1},(O,M)=>{let B=M/w,Y=T+D*B,ae=g+(A-g)*B**.8;return[0,p+ae*K(Y),i+ae*G(Y)]}),V=(i,p)=>{let g=m(i),A=g[g.length>>1];a(A,()=>e.cord(g,p,l.iron,o?6:3,o?T=>1+.1*G(4*T):null,[1,0,0]))};e.id=87,V([[0,y,.004],[0,y,f*.5],[0,y,f-.004],...P(f+.004,y+.031,.031,.007,-te/2,o?8.4:5,o?22:6)],i=>.0078-.0036*i);let z=.02,H=y-.15,N=f*.66-z,L=.137,C=Array.from({length:o?11:4},(i,p,g=o?10:3)=>{let A=p/g*te/2;return[0,H+L*K(A),z+N*(1-G(A))]});if(V([...P(z+.021,H,.021,.005,te,o?7.2:4,o?16:4).reverse(),...C.slice(1),...P(z+N,H+L-.02,.02,.005,te/2,o?-7:-4,o?16:4).slice(1)],i=>.0068-.003*Math.abs(2*i-1)),o){let i=c(0,y-.006,z+N*.93);a(i,()=>e.turned(c(0,y-.0185,z+N*.93),[0,1,0],[[0,.0095],[.003,.0112],[.024,.0112],[.027,.0095]],l.copper,8))}}var ve=e=>e.toFixed(4),Ro=`
vec3 lampGlass(vec3 p,vec4 m,vec3 n,vec3 e,float px){
  vec3 q=vec3(uDoorAt.xy+p.xy-uDoorLamp.xy,p.z-(uDoorLamp.z-uDoorAt.z)*uDoorAt.w); float u=m.x,v=m.y,sunny=step(0.,uDoorAt.w), facet=floor(atan(n.z,n.x)*.955+3.);

  vec2 lean=.0022*vec2(sin(v*6.+facet*2.1)+.4*sin(v*13.+u*2.),sin(u*3.+facet*1.7)*.8);
  vec3 s=q+vec3(lean.x*n.z,lean.y,-lean.x*n.x), eye=e;
  vec3 cup=s-eye*(dot(s.xz,eye.xz)/max(.03,dot(eye.xz,eye.xz))), back=2.*cup-s;
  float r=length(cup.xz), aa=px*.8;
  vec2 fl=vec2(r,cup.y-${ve(st+.004)}); float tall=fl.y>0.?.36:.95; float flame=length(vec2(fl.x*(1.+13.*max(0.,fl.y)),fl.y*tall));
  float halo=exp(-15.*length(vec2(fl.x,fl.y*.66))), core=exp(-34.*length(vec2(fl.x,fl.y*.80))), on=uLanternOn;



  vec3 c=mix(mix(vec3(.105,.085,.070),vec3(.150,.120,.090),clamp(.6*halo,0.,1.)),mix(mix(vec3(.085,.026,.006),vec3(.30,.115,.024),clamp(1.5*halo*halo,0.,1.)),vec3(.98,.62,.24),clamp(1.3*core*core,0.,1.))*mix(.62,.86,smoothstep(.95,.35,v)),on);
  c*=.90+.20*drNoise(vec2(u*2.+facet*3.,v*5.));

  float g=mod(atan(back.z,back.x)+.5236,1.0472)-.5236, post=length(back.xz)*abs(sin(g)), rail=abs(back.y-${ve(h*.7)});
  float inside=smoothstep(.0,.006,back.y)*smoothstep(${ve(h)},${ve(h-.006)},back.y);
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

  float edge=min((1.-abs(u))*.042,min(v,1.-v)*${ve(h)});
  return c*mix(.42,1.,smoothstep(.0045,.0150,edge));
}
`;var Pe=`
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
`;var Vt=e=>fetch(e).then(t=>t.ok?t.arrayBuffer():null).catch(()=>null),ct=(e,t)=>Q(async()=>{let n=await fetch(`./${e}?v=${t}`);if(!n.ok)throw new Error(`${e} ${n.status}`);return n.arrayBuffer()},e,Qe).catch(()=>null),$o=e=>({crown:ct("crown.bin",e),foot:ct("tree-foot.bin",e)}),Io=()=>[fetch("./basis/basis_transcoder.js").then(e=>e.ok?e.text():null).catch(()=>null),Vt("./basis/basis_transcoder.wasm")];function it(e,t){let n=!1,o=null,r=ge(new we,(e?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,"the sky",()=>{n=!0,o?.(r)});return{map:r,phone:e,here(u){n?u(r):o=u}}}var xe={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var Zt=1.5,lt=[378,137],pt=[.85,.15],Qt=2.35,Jt=[150,118,176],eo=[31,47,71],_e=e=>e.toFixed(5),to="float skyRate(float v){ float r = "+_e(xe.rateStops[0][1])+`;
`+xe.rateStops.slice(1).map(([e,t],n)=>{let[o]=xe.rateStops[n];return` r = mix(r, ${_e(t)}, clamp((v - ${_e(o)}) / ${_e(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,oo=`uniform float uSkyShift, uSkyNear;
`+to+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,Ae=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],ut=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,ro=[[44,.84,.2,1.15,.52,.105,.62],[-70,.76,-.16,-1.25,.46,.095,.5],[168,.84,.18,1.2,.44,.09,.5]],ie=e=>e.toFixed(4),no=ro.map(([e,t,n,o,r,u,s])=>{let f=e*Math.PI/180,l=[Math.cos(f),Math.sin(f)],c=Math.abs(o),m=Math.sign(o),a=[Math.cos(f+n),Math.sin(f+n)];return{at:[l[0]*t-m*a[0]*c,l[1]*t-m*a[1]*c],R:c,out:a.map(d=>d*m),half:r/c,wide:u,strong:s}}),ao=`uniform sampler2D uAirTile; uniform float uAirDrift; varying vec3 vDomeDirection;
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
${no.map(e=>`    wisp(p, vec2(${e.at.map(ie)}), ${ie(e.R)}, vec2(${e.out.map(ie)}), ${ie(e.half)}, ${ie(e.wide)}, ${ie(e.strong)}, body, on);`).join(`
`)}
    tone = mix(tone, (textureLod(uAirTile, p * .19 + vec2(.13 + uAirDrift, .37), 4.).g - .5) * 1.1 * vec3(.30, .17, .10), over);
    ice = mix(ice, body * (.55 + .80 * smoothstep(.25, .80, textureLod(uAirTile, on + vec2(uAirDrift * 1.7, .44), 1.5).g)), over);
  }
  c *= 1. + tone;
  return c + ice * mix(vec3(62., 62., 46.), vec3(96., 76., 48.), sun);
}
`,so=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${ut(Ae[0][1])};
  ${Ae.slice(1).map(([e,t],n)=>`c = mix(c, ${ut(t)}, clamp((t - ${Ae[n][0].toFixed(2)}) / ${(e-Ae[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,Ee=[.16,.72],He=(()=>{let t=1867.5*Math.tan(-12.196*Math.PI/180);return{r:2500,foot:t,high:2500*.747*Math.tan(28.74*Math.PI/180)-t,shore:.717,drawn:1.22}})(),he={y:680,far:300,high:60};function co(e,t,n){let o=Array.from(e.index.array),r=e.attributes.position,u=[],s=[],f=Object.fromEntries(Object.entries(e.attributes).map(([a,d])=>[a,Array.from(d.array)])),l=new Map,c=(a,d)=>{a>d&&([a,d]=[d,a]);let v=a+"|"+d;if(!l.has(v)){let b=(he.y-r.getY(a))/(r.getY(d)-r.getY(a));for(let[y,{itemSize:_}]of Object.entries(e.attributes))for(let k=0;k<_;k++)f[y].push(f[y][a*_+k]+(f[y][d*_+k]-f[y][a*_+k])*b);l.set(v,f.position.length/3-1)}return l.get(v)},m=(a,d)=>{for(let v=2;v<a.length;v++)d.push(a[0],a[v-1],a[v])};for(let a=t-n;a<t;a+=3){let d=[],v=[];for(let b=0;b<3;b++){let y=o[a+b],_=o[a+(b+1)%3],k=r.getY(y)>he.y;if((k?d:v).push(y),k!==r.getY(_)>he.y){let $=c(y,_);d.push($),v.push($)}}m(d,u),m(v,s)}for(let[a,d]of Object.entries(e.attributes))e.setAttribute(a,new Ve(f[a],d.itemSize));return e.setIndex([...o.slice(0,t-n),...u,...o.slice(t+2*n),...o.slice(t+n,t+2*n),...o.slice(t,t+n),...s]),s.length}function Wo({scene:e,build:t,plate:n=null,phone:o=!1,halve:r,visibleSun:u,visibleSunOn:s,billow:f=!0,still:l=!1}){let c=new se(new Ze(2900,48,32),new pe({side:De,fog:!1,depthWrite:!1}));c.material.defines={USE_UV:""};let m={value:0};c.material.onBeforeCompile=x=>{x.uniforms.uAirTile=Je.air,x.uniforms.uAirDrift=m,x.uniforms.uVisibleSun=u,x.uniforms.uVisibleSunOn=s,x.vertexShader=`varying vec3 vDomeDirection;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),x.fragmentShader=Pe+ao+so+x.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = paintedSun(vDomeDirection, domeBlue(1.0 - vUv.y, gl_FragCoord.xy), 0.);`)},c.material.customProgramCacheKey=()=>"sky-dome",c.renderOrder=2,e.add(c);let a=x=>{r&&!o&&r(x),i.visible=!0},d=n?.phone===o?n:it(o,t),v=d.map;o&&(v.userData.halved=!0),v.colorSpace=Ke,v.wrapS=Be;let b={value:0},y={value:0},_={value:new qe},k={value:0},$={value:new je},I=null;f&&(I=ge(new we,"./sky_billow.png?v="+t,"the clouds' slow life"),I.wrapS=Be,I.wrapT=Ue,I.minFilter=We,I.generateMipmaps=!1);let P=He.r,V=He.high,z=x=>new pe({map:v,side:De,fog:!1,depthWrite:!1,transparent:x}),H=z(!0),N=z(!1);H.onBeforeCompile=N.onBeforeCompile=x=>{x.uniforms.uVisibleSun=u,x.uniforms.uVisibleSunOn=s,x.uniforms.uSkyShift=b,x.uniforms.uSkyNear=y,x.uniforms.uSkyHeads=_,I&&(x.uniforms.uSkyBillow=$,x.uniforms.uSkyBillowMap={value:I}),x.vertexShader=`varying vec3 vSkyDirection;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),x.fragmentShader=Pe+`varying vec3 vSkyDirection; uniform vec4 uSkyHeads;
`+oo+(I?`#define SKY_BILLOW
uniform vec3 uSkyBillow; uniform sampler2D uSkyBillowMap;
`:"")+x.fragmentShader,x.fragmentShader=x.fragmentShader.replace("#include <map_fragment>",`{ float hv = 0.717; float v = vMapUv.y;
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
         diffuseColor *= sampledDiffuseColor; }`),x.fragmentShader=x.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(${Ee[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${Ee[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let L=new se(new Xe(P,P,V,96,3,!0),H),C=L.geometry,i=new se(C.clone(),N);for(let x of[C,i.geometry]){let{position:oe,uv:U}=x.attributes,W=97,J=[];[Ee[1],Ee[0]].forEach((re,X)=>{for(let Z=(X+1)*W;Z<(X+2)*W;Z++)oe.setY(Z,(re-.5)*V),U.setY(Z,re)});for(let re of x===C?[0,2]:[1])for(let X=0;X<W-1;X++){let Z=re*W+X,Re=Z+W;J.push(Z,Re,Z+1,Re,Re+1,Z+1)}x.setIndex(J)}i.renderOrder=3,i.visible=!!v.version,L.add(i),d.here(a),L.position.y=He.foot+V/2,L.renderOrder=-2,L.onBeforeRender=i.onBeforeRender=(x,oe,U)=>{let W=U.matrixWorld.elements;y.value=1-Ye.smoothstep(Math.hypot(W[12]-14,W[14]),45,100)},e.add(L);let p=c.geometry.parameters.widthSegments*6,g=13.5*p,A=co(c.geometry,g,p);c.material.onBeforeRender=(x,oe,U,W)=>{let J=U.matrixWorld.elements,re=0;if(v.version&&L.visible&&H.visible&&H.opacity===1&&L.layers.test(U.layers)&&U.isPerspectiveCamera&&U.near<5&&J[12]**2+J[14]**2<he.far**2&&J[13]>-100&&J[13]<he.high){let X=U.projectionMatrix.elements;re=J[13]<0||X[2]||X[6]?p+A:2*p+A}W.setDrawRange(0,W.index.count-re)};let T=0,D=Math.PI*2,w=Qt*xe.billowPeak/Math.sqrt(1.5);function O(x){T=x;let oe=pt[0]*Math.sin(D*T/lt[0])+pt[1]*Math.sin(D*T/lt[1]);b.value=Zt/360*oe,m.value=T/9e3,$.value.set(...eo.map(U=>w*Math.sin(D*T/U)))}let M=!1,B=0;function Y(x){if(!k.value){_.value.w=B=0;return}B+=x,_.value.set(...Jt.map(oe=>k.value*.095*(.5-.5*Math.cos(D*B/oe))),k.value)}function ae(x){l||(M||O(T+x),Y(x))}return{hold(x){M=x},airDrift:m,panoTex:v,billowTex:I,dome:c,band:L,mid:i,shift:b,near:y,grown:k,update:ae,setTime:O,get t(){return T},set still(x){l=x}}}var{sin:Ce,cos:Fe,PI:io,floor:Te}=Math,lo=[[-1.7015,-3.519],[5.169,-3.519]],ft=.212,qo={value:0},po=(e,t,n)=>{let o=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,1440662683);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},Ge=(e,t,n)=>{let o=Te(e),r=Te(t),u=Te(n),s=a=>a*a*(3-2*a),f=s(e-o),l=s(t-r),c=s(n-u),m=0;for(let a=0;a<8;a++)m+=po(o+(a&1),r+(a>>1&1),u+(a>>2))*(a&1?f:1-f)*(a&2?l:1-l)*(a&4?c:1-c);return m-.5},mt=[[7.72,.36,.026,.01],[7.98,.36,.03,.014],[8.16,.36,.026,.015],[8.34,.36,.034,.016],[8.52,.36,.028,.015],[8.7,.36,.036,.014],[8.86,.36,.03,.011],[8.975,.36,.03,.007],[9.012,.364,.03,.005],[9.04,.381,.03,.006],[9.062,.388,.03,.007],[9.105,.39,.032,.008],[9.143,.388,.032,.006],[9.158,.4,.034,.005],[9.17,.416,.036,.006],[9.205,.42,.04,.01],[9.234,.416,.044,.011],[9.249,.402,.05,.01],[9.258,.35,.06,.009],[9.266,.285,.05,.008],[9.266,.232,.024,.004],[9.256,ft,.012,0],[9.12,ft,.012,0]];function jo(e=!1){let t=e?2:5,n=e?2:3,o=e?mt.filter((m,a)=>![1,3,5,8,10,11,13,19].includes(a)):mt,r=4*(t+n),u=[],s=[],f=[];lo.forEach(([m,a],d)=>{let v=u.length/3,b=d?-.01:.012;o.forEach(([y,_,k,$],I)=>{for(let P=0;P<=r;P++){let V=Te(P%r/(t+n)),z=P%r%(t+n),H=_-k,N,L;if(z<t)N=_,L=-H+2*H*z/t;else{let O=(z-t)/n*io/2;N=H+k*Fe(O),L=H+k*Ce(O)}let[C,i]=[[N,L],[-L,N],[-N,-L],[L,-N]][V],p=y>9.15,g=z>=t||z===0?.55:1,A=1+$*(1.5*Ge(C*3.1+7*d,y*2.3,i*3.1+5)+1*Ge(C*9+3,y*7,i*9+11*d))/_*g,T=p?(.008*C/_*(d?1:-1)+.005*i/_)*(_>.3?1:Math.max(0,(_-.215)/.085))*(y>9.2?1:.55)+(_>.25?.01*Ge(C*6,3+d,i*6)-.004:0):0,D=b*(p?-1.3:1);if(C*=A,i*=A,u.push(m+C*Fe(D)-i*Ce(D),y+T,a+i*Fe(D)+C*Ce(D)),s.push(.13+.37*d+(V%2?.22:0)+.24*L,.1+.4*(y-7.7)),!I||P===r)continue;let w=v+I*(r+1)+P;f.push(w-r-1,w,w+1,w-r-1,w+1,w-r)}})});let l=new ye;l.setAttribute("position",new ee(new Float32Array(u),3)),l.setAttribute("uv",new ee(new Float32Array(s),2)),l.setIndex(f),l.computeVertexNormals();let c=l.attributes.normal;for(let m=0;m<c.count;m+=r+1){let a=m,d=m+r,v=[c.getX(a)+c.getX(d),c.getY(a)+c.getY(d),c.getZ(a)+c.getZ(d)],b=Math.hypot(...v)||1;for(let y of[a,d])c.setXYZ(y,v[0]/b,v[1]/b,v[2]/b)}return l.setAttribute("color",new ee(new Uint8Array(c.count*4).fill(255),4,!0)),l.computeBoundingBox(),l.computeBoundingSphere(),l}var Vo=`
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
`;var dt=[4.6655,-1.6345],uo=.857,le=.099,fo=1.277;var j=[.19,1.071],Me={back:-7.812,face:-7.838,ledge:-7.861,iron:-7.866},vt=2.5*le-.016,Zo=e=>2.815+.011*Math.sin(6*e),Qo=(e,t)=>[.0035*Math.sin((t*13+e)*4),.0045*Math.sin((t*13+e)*7)],E=e=>e.toFixed(4),Jo=`
vec3 shutterPaint(vec3 c, vec3 p, vec3 n){
  if(p.z<${E(Me.ledge-3e-4)}) return c;
  float cx=p.x>1.5?${E(dt[0])}:${E(dt[1])}, left=p.x>cx?1.:-1., centre=cx+left*${E(uo)}, v=p.y-2.815-.011*sin(6.*centre), s_=(p.x-centre)*left;
  if(abs(s_)>${E(2.5*le+8e-4)}||p.z<${E(Me.face-4e-4)}&&p.z>${E(Me.face-.0075)}&&v<.14) return c;
  bool batten=p.z<${E(Me.face-4e-4)}, ledge=batten&&min(abs(v-${E(j[0])}),abs(v-${E(j[1])}))<.0400;

  vec2 b0=vec2(-${E(2.5*le-.04)},${E(j[0]+.0395)}), bd=normalize(vec2(${E(vt-.04)},${E(j[1]-.0395)})-b0), bq=vec2(s_,v)-b0;
  float at=(p.x-centre)/${E(le)}+2.5, i=batten?9.+step(.6,v)+(ledge?0.:3.):floor(at), id=fract(sin(i*12.989+centre*7.31)*4375.85), id2=fract(id*37.7);
  vec2 g=ledge?vec2(p.x,p.y):batten?vec2(dot(bq,bd),dot(bq,vec2(-bd.y,bd.x))):vec2(p.y,p.x), s=vec2(.52,1.9), gx=dFdx(g), gy=dFdy(g); float px=max(length(dFdx(p)),length(dFdy(p)));
  vec4 t=textureGrad(uWoodTile,g*s+vec2(id*.71,id2),gx*s,gy*s); float hair=t.a-.5, fine=1.-smoothstep(.0012,.0050,px), k=px/.0195;

  c*=mix(vec3(.93,.98,1.04),vec3(1.07,1.03,.93),id);
  c*=mix(vec3(.86,.88,.92),vec3(1.06,1.05,1.02),woodCoat(t.r+.24*hair*fine,k,.52)); c*=mix(vec3(1.),vec3(.80,.85,.90),woodCoat(t.g+.24*hair*fine,k,.34)*.8); c*=mix(vec3(1.),vec3(1.20,1.19,1.12),woodCoat(t.b+.24*hair*fine,k,.22)*.75);
  c*=1.+.20*hair*fine;
  vec3 bare=mix(vec3(.335,.285,.215),vec3(.42,.345,.245),t.r)*(.92+.16*id2)*(1.+.55*hair*fine); bare=mix(bare,c,.36);
  float w=.0010+.8*px, nz=abs(.7654*n.x+.6436*n.z), arris=smoothstep(.10,.24,1.-nz)*(1.-smoothstep(.40,.62,1.-nz));
  c=mix(c,bare,arris*smoothstep(.30,.62,t.g)*(.45+.4*fine));
  if(batten){ float worn=ledge?.0015+.007*(t.g-.42)-min(${E(vt)}-abs(p.x-centre),.0395-abs(v-(v>.6?${E(j[1])}:${E(j[0])}))):.0010+.006*(t.g-.42)-(.036-abs(dot(bq,vec2(-bd.y,bd.x)))); return mix(c,bare,smoothstep(-w,w,worn)*.85); }
  float u=(fract(at)-.5)*${E(le)}, foot=v, head=${E(fo)}-v, end_=min(foot,head), low=step(foot,head), deep_=mix(id,id2,low);

  float tongue=(.0025+.015*deep_*deep_)*(.65+.7*t.r)+.006*(t.a-.5)*fine-end_, edge_=.0485-abs(u), nick=.024*(t.b-.56)+.005*(id2-.5)-edge_, gone=max(tongue,nick);

  float free_=${E(2.5*le)}-s_, grip=(.034+.026*(t.g-.5)+.012*(t.a-.5)*fine)-free_-.55*max(0.,abs(v-.70)-.11), turn=(.020+.014*(t.g-.5))-length(vec2(free_,max(0.,v-.06)))*.55;
  gone=max(gone,max(grip,turn)); c*=1.-.10*smoothstep(-.04,0.,max(grip,turn));
  c=mix(c,bare,smoothstep(-w,w,gone)); c*=1.-.30*fine*smoothstep(.0045,.0,abs(gone+.0030));

  c*=1.-.60*(1.-smoothstep(.0010,.0030+px,edge_))/(1.+px*180.); c*=1.+.20*smoothstep(.0012,.0,abs(edge_-.0065)-.0012)*step(px,.006)*step(u,0.);
  float under=min(v<${E(j[0])}?${E(j[0]-.0395)}-v:9.,v<${E(j[1])}?${E(j[1]-.0395)}-v:9.); c*=mix(vec3(1.),vec3(.55,.60,.72),step(0.,under)*smoothstep(w,-w,under-.016-.012*t.r));
  return abs(n.y)>.7?bare*.72:c; }
`;var mo={front:{a:.546,y:1.332,w:.104,tall:0},rear:{a:.55,y:1.332,w:.118,tall:.15}},t0=(e,t=mo[e.id])=>({at:[e.x[0]+t.a,e.y[0]+t.y+(t.tall?.04:0)],r:t.w,...t.tall?{foot:e.y[0]+t.y-t.tall}:{}});export{dt as a,uo as b,le as c,fo as d,j as e,Me as f,vt as g,Zo as h,Qo as i,Jo as j,wo as k,Ne as l,Gt as m,at as n,go as o,bo as p,Ut as q,ko as r,qt as s,Mo as t,Ro as u,Pe as v,$o as w,Io as x,it as y,oo as z,Ae as A,He as B,Wo as C,lo as D,qo as E,jo as F,Vo as G,mo as H,t0 as I};
