import{b as de,i as xe,m as Pe}from"./chunk-Q3QU7X2A.js";import{a as nt}from"./chunk-KM4HZ4M6.js";import{i as me,j as Ie}from"./chunk-KDEOCD3W.js";import{a as Q,b as at,f as be}from"./chunk-3U6JVE7L.js";import{Aa as g,B as Xe,Ca as fe,Cb as rt,Ea as ee,Ga as tt,Ha as ge,Ia as se,Rb as Se,aa as Ze,f as $e,ia as Qe,oa as Je,sa as et,v as Ne,w as Ve,xb as ot}from"./chunk-JSTL4IB7.js";var _t="cebff489",kt="c1bb32b0",At="c95ff29e",Et="d3adeafc",{sin:ve,PI:ae,max:Ee,min:ce}=Math,Mt=.875,O=(e,t)=>{let n=ve(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},k=(e,t,n)=>{let o=ce(1,Ee(0,(n-e)/(t-e)));return o*o*(3-2*o)},Tt=new g(10246718),Rt=new g(8275504),_e=new g(3812391),Dt=new g(9077624),Lt=new g(7104095),Bt=new g(7027234),Ot=new g(1447958),N=new g,st=new g(3095094),ct=new g(4870732),ze=new g(5910042),$t=new g(9391912),Nt=new g(2761755),It=new g(9144188),Pt=new g(7105122),ke=new g(5200428),it=new g(3946544),lt=new g(6968896),He=new g(8748138),Ce=new g(2892827),zt=new g(4602667),Ht=new g(4608046),Ct=new g(10787462),Ft=new g(9325621),Gt=new g(7026215),Ut=new g(10904901),Wt=new g(9071156),Kt=new g(5928033),pt=new g(3155743),Yt=new g(5787720),jt=new g(8358498),ut=new g(11572586),ft=new g(10130310),qt=new g(10121288),Vt=new g(13809546),Xt=new g(10327947),mt=new g(7235677),Zt=new g(7300954),Fe={x:7.5,z:-7.782-.045-.3,tap:-ae/2-.44};function Qt(e,t,n,o){let a=O(o[0]*31+o[2]*7,o[1]*13),f=.5+.5*ve(t*2*ae*3+o[0]);switch(Math.round(e)){case 1:{let r=Math.floor(t*9+.5*O(o[0],2)),p=.5+.5*Ee(0,Math.cos((t-Mt)*2*ae))**1.4,l=.78-(.2+.34*O(r,7))*p,c=k(.2,.8,.5+.5*ve(t*2*ae*9+2.3*O(r,3)))*k(l,.9,n)*p;return N.copy(Tt).lerp(Rt,.35*a+.25*f*k(.1,.6,n)).lerp(_e,ce(.94,.85*k(.88,.97,n)+.4*k(.58,.93,n)*(.5+.5*p)+.75*c*(.75+.25*a)))}case 2:return N.copy(_e).multiplyScalar(.55+.3*a);case 3:return N.copy(Dt).lerp(Lt,.45*a+.3*k(.6,1,n)).lerp(_e,.18*k(.75,1,n));case 4:{let r=ce(1,n*(.7+.6*a));return N.copy(st).lerp(ct,.25*a).lerp(ze,k(.15,.55,r)*.75).lerp($t,k(.55,.95,r)*.5)}case 5:return N.copy(Ot).lerp(Nt,ce(1,n)*(.6+.4*a)).lerp(ze,.25*a);case 7:return N.copy(It).lerp(Pt,.45*a+.35*k(.3,0,Math.abs(t-.5))).lerp(ke,.55*k(.82,1,n)*(.5+.5*a)+.3*k(.6,1,Math.abs(t-.5)*2)*a);case 8:return N.copy(it).lerp(Bt,.5*a);case 9:return N.copy(Wt).lerp(it,.45+.3*a).lerp(Kt,.35*k(.4,1,a));case 21:{let r=Math.floor(t),p=t-r,l=Math.atan2(o[2]-Fe.z,o[0]-Fe.x),c=Math.abs((l-Fe.tap+3*ae)%(2*ae)-ae),m=n,s=k(.1,0,Math.min(p,1-p)),d=k(.18,.02,c)*k(.2,.02,m),x=k(.16,0,m)*(.6+.4*O(r,9)),b=k(-.2,.9,Math.sin(l)),y=[.07,.27,.76,.96].reduce((A,_)=>Ee(A,m<_?k(.05,0,_-m):0),0);return N.copy(lt).lerp(He,Ee(0,.22+.26*O(r,4)+.1*ve(p*9+r)-.25*b)).lerp(zt,.45*y+.35*b*k(.5,0,m)).lerp(Ht,ce(.85,.7*x+.75*d)).lerp(Ce,.72*s)}case 22:return N.copy(Ct).lerp(He,.4*O(Math.floor(t),5)).lerp(Ce,.25*a);case 23:{let r=Math.floor(n),p=.5+.5*ve(t*23+r*4.1+6*O(r,1));return N.copy(lt).lerp(He,.45+.25*p).lerp(Ce,.3*k(.82,1,Math.abs(t))+.1*a)}case 25:{let r=O(o[0]*41+o[2]*13,o[1]*37);return N.copy(pt).lerp(Yt,.18+.3*a*r).multiplyScalar(.78+.3*r).lerp(jt,.28*k(.92,1,O(Math.floor(n),Math.floor(t*5))))}case 26:{let r=Math.floor(n),p=O(Math.round(t*6),r*3+1),l=O(r,8);return N.copy(ut).lerp(ft,.35+.5*l).multiplyScalar(.76+.22*p)}case 27:{let r=Math.floor(n),p=O(r,2),l=N.copy(qt).lerp(ut,.25*O(r,4));return l.lerp(Vt,k(0,.8,t)).lerp(pt,k(.9,.99,t)),l.lerp(ft,(t<.95?1:0)*(p>.55?.55+.25*p:.08)).multiplyScalar(.92+.14*O(r,6))}case 28:{let r=Math.floor(n);return N.copy(Xt).lerp(mt,.18*O(r,3)+.35*k(.86,1,t)).lerp(ke,.16*k(.8,1,t)*O(r,5)).multiplyScalar(.95+.09*O(r,9))}case 29:return N.copy(Zt).lerp(mt,.3*a).lerp(ke,.4*k(.12,0,o[1]));case 24:{let r=O(Math.floor(t),3),p=O(Math.floor(t),8);return N.copy(Ft).lerp(r<.5?Gt:Ut,Math.abs(r-.5)*1.3).lerp(ke,.3*k(.07,0,o[1])*p).lerp(_e,.1*a)}default:return N.copy(st).lerp(ct,.2*a).lerp(ze,ce(1,n+.3*a)*.55)}}function Jt(e){let t=e.reduce((c,m)=>c+m.pos.length/3,0),n=new Float32Array(t*3),o=new Float32Array(t*3),a=new(t<65536?Uint16Array:Uint32Array)(e.reduce((c,m)=>c+m.index.length,0)),f=new Float32Array(t*3),r=0,p=0;for(let c of e){n.set(c.pos,r*3),o.set(c.made,r*3);for(let m=0;m<c.index.length;m++)a[p+m]=c.index[m]+r;r+=c.pos.length/3,p+=c.index.length}for(let c=0;c<t;c++){let m=Qt(o[c*3+2],o[c*3],o[c*3+1],[n[c*3],n[c*3+1],n[c*3+2]]);f.set([m.r,m.g,m.b],c*3)}let l=new ge;return l.setAttribute("position",new ee(n,3)),l.setAttribute("color",new ee(f,3)),l.setIndex(new ee(a,1)),l.computeVertexNormals(),l.computeBoundingBox(),l.computeBoundingSphere(),l}var Ae=.15,eo=.25,to=e=>de&&e.min.z<-7.3&&(e.min.x+e.max.x)/2>Pe[1]&&(e.min.x+e.max.x)/2<Pe[2];function $o(e){e.boundingBox||e.computeBoundingBox();let t=e.boundingBox,n=t.max.z-t.min.z<t.max.x-t.min.x,o=n?t.min.z:t.min.x,a=n?o>-3.52?xe.front+Ae:xe.back-(to(t)?eo:Ae):o>1.47?xe.east+Ae:xe.west-Ae;return n?e.translate(0,0,a-o):e.translate(a-o,0,0),e.computeBoundingBox(),e.computeBoundingSphere(),a-o}var Ge={value:null},oo=null;function ro(e="./interior/",t=_t,n=Et,o=kt,a=At){return oo??=(async()=>{let{MeshoptDecoder:f}=await Q(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the outside's reader"),r=typeof WebAssembly=="object"&&f.supported?f:(await Q(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the outside's reader")).MeshoptDecoder,p=(y,A)=>fetch(e+y+"?v="+A).then(_=>{if(!_.ok)throw new Error(y+" "+_.status);return _.arrayBuffer()}),l=Q(()=>p("outside-wood.bin",n),"the outside's joinery",3).catch(y=>(console.warn("the boxes and shutters are the code's own:",y),null)),c=Q(()=>p("outside-lamp.bin",o),"the doors' lanterns",3).catch(y=>(console.warn("the lanterns are the code's own:",y),null)),m=Q(()=>p("outside-gable.bin",a),"the butt",3).catch(y=>(console.warn("the butt is not laid:",y),null)),s=await Q(()=>p("outside.bin",t),"the outside's pieces"),d=await l,x=await c,b=await m;return await r.ready,Ge.value={...me(r,s),...d?me(r,d):{},...x?me(r,x):{},...b?me(r,b):{}}})().catch(f=>(console.warn("the outside's made pieces are not laid:",f),null))}var Io=(e,t=de)=>t&&e===2?"casing_dormer":`casing_${e}`;function Po(e,t,n){return ro().then(o=>{if(!o)return[];let a=new fe({vertexColors:!0,name:"the outside made"});t(a);let f=["pots","gutter",de?"gutter_stops":"gutter_span","brackets","hopper","pipe","butt","stand","woodpile","leanto"].map(p=>o[n?p:p+"_far"]||o[p]).filter(Boolean),r=new se(Jt(f),a);return r.name="IQ_made_outside",r.castShadow=r.receiveShadow=!0,r.matrixAutoUpdate=!1,r.userData.houseWarp=!0,e.add(r),[r]})}var ie=[2.377,1.745,-8.098],le=[1.119,1.435,.978],ao={value:0},Me=e=>e.toFixed(3),Ho=`
uniform float uLanternOn;
vec3 porchLightAt(vec3 lamp,vec3 p,vec3 n,float away){
  vec3 to=lamp-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away))*uLanternOn;
}
vec3 porchLight(vec3 p,vec3 n,float away){ return porchLightAt(vec3(${ie.map(Me).join(",")}),p,n,away); }
vec3 frontLight(vec3 p,vec3 n,float away){ return porchLightAt(vec3(${le.map(Me).join(",")}),p,n,away); }
vec3 lampAt(float front){ return front>.5?vec3(${le.map(Me).join(",")}):vec3(${ie.map(Me).join(",")}); }
`;var{sin:Y,cos:U,PI:te,min:no}=Math,so=2*te,h=.235,Ue=.1,co={front:{x:le[0],y:le[1]-Ue,z:le[2],wall:.76},rear:{x:ie[0],y:ie[1]-Ue,z:ie[2],wall:-7.785}};function io(e,{x:t,y:n,z:o,wall:a},f,r,p){let l=Ge.value,c=r?"":"_far",m=l?.["lantern"+c],s=l?.[`lantern_arm_${p}${c}`];if(!m||!s)return!1;let d=e.index.length;if(e.id=80,Ie(m,([x,b,y])=>[t+x,n+b,o+f*y],e.put,e.index),e.id=87,Ie(s,([x,b,y])=>[t+x,n+b,a+f*y],e.put,e.index),f<0)for(let x=d;x<e.index.length;x+=3){let b=e.index[x+1];e.index[x+1]=e.index[x+2],e.index[x+2]=b}return!0}function Wo(e,t,n,o){if(io(e,t,n,o,t===co.front?"front":"rear"))return;let{x:a,y:f,z:r}=t,p=Math.abs(t.z-t.wall),l={iron:3,dark:7,lamp:8,copper:9},c=(i,u,S)=>[a+i,f+u,t.wall+n*S],m=i=>i.map(u=>c(...u)),s=(i,u)=>{let S=e.index.length,E=[],T=e.put;e.put=(w,...$)=>{let R=T(w,...$);return E[R]=w,R},u(),e.put=T;let D=0;for(let w=S;w<e.index.length;w+=3){let[$,R,L]=[0,1,2].map(j=>E[e.index[w+j]].map((ne,v)=>ne-i[v]));D+=$[0]*(R[1]*L[2]-R[2]*L[1])+$[1]*(R[2]*L[0]-R[0]*L[2])+$[2]*(R[0]*L[1]-R[1]*L[0])}if(D<0)for(let w=S;w<e.index.length;w+=3){let $=e.index[w+1];e.index[w+1]=e.index[w+2],e.index[w+2]=$}},d=(i,u,S=!1)=>s([a,f+(i[0][0]+i.at(-1)[0])/2,r],()=>{for(let E=0;E<6;E++)e.net(i.length-1,1,(T,D,w,$)=>{let R=(E+w)*te/3,[L,j]=i[$];e.put([a+j*U(R),f+L,r+j*Y(R)],S?T*2-1:j*T,S?L/h:L,u)})}),x=(i,u,S)=>s([a,f+i[0][0],r],()=>e.turned([a,f,r],[0,1,0],i,u,S)),b=i=>.074+.029*i/h;e.id=80,d([[0,b(0)-.004],[h,b(h)-.004]],l.lamp,!0),e.id=81,d(o?[[-.05,.01],[-.046,.03],[-.031,.05],[-.017,.08],[-.007,.087],[.003,.087],[.004,.066]]:[[-.05,.01],[-.017,.08],[.003,.087],[.004,.066]],l.iron),o&&x([[-.086,0],[-.083,.0065],[-.075,.0098],[-.067,.0065],[-.062,.005],[-.05,.014]],l.iron,9);for(let i=0;i<6;i++){let u=i*te/3,S=E=>[a+b(E)*U(u),f+E,r+b(E)*Y(u)];s([a+.09*U(u),f+h/2,r+.09*Y(u)],()=>e.cord([S(-.004),S(h+.002)],o?.0066:.006,l.iron,o?6:3,null,[U(u),0,Y(u)]))}if(o){let i=h*.7,u=b(i);d([[i-.0042,u-.01],[i-.0042,u+.0022],[i+.0042,u+.0028],[i+.0042,u-.01]],l.iron)}if(d([[h-.005,.092],[h-.005,.112],[h+.01,.112]],l.iron),e.id=82,d(o?[[h+.012,.1],[h+.004,.134],[h+.01,.135],[h+.023,.113],[h+.041,.083],[h+.06,.057],[h+.08,.043],[h+.082,.02]]:[[h+.004,.134],[h+.041,.083],[h+.08,.043]],l.copper),e.id=83,x([[h+.076,.03],[h+.108,.03]],l.dark,o?10:6),o)for(let i=0;i<6;i++){let u=(i+.5)*te/3,S=.034;s([a+S*U(u),f+h+.09,r+S*Y(u)],()=>e.cord([[a+S*U(u),f+h+.074,r+S*Y(u)],[a+S*U(u),f+h+.108,r+S*Y(u)]],.005,l.copper,4,null,[U(u),0,Y(u)]))}e.id=84,d([[h+.104,.03],[h+.102,.053],[h+.107,.054],[h+.12,.035],[h+.133,.015],[h+.139,.008]],l.copper),o&&x([[h+.134,.008],[h+.141,.0125],[h+.149,.0125],[h+.156,.006],[h+.158,.004],[h+.16,0]],l.copper,10),e.id=85;let y=h+.222,A=(i,u,S)=>Array.from({length:o?15:7},(E,T,D=o?14:6)=>{let w=T/D*so;return[a+(S?i*U(w):0),u+i*Y(w),r+(S?0:i*U(w))]});s([a,f+h+.172,r],()=>e.cord(A(.0165,f+h+.173,!0),.0032,l.iron,o?6:3,null,[0,.01,1])),o&&s([a,f+h+.2,r],()=>e.cord(A(.015,f+h+.2005,!1),.0032,l.iron,6,null,[1,.01,0]));let _=y-.07,I=[[-.15,8e-4],[-.141,.0085],[-.126,.0165],[-.11,.015],[-.098,.0085],[-.09,.01],[-.078,.0205],[.078,.0205],[.09,.01],[.098,.0085],[.11,.015],[.126,.0165],[.141,.0085],[.15,8e-4]],P=o?I:[I[0],I[2],I[4],I[6],I[7],I[9],I[11],I[13]];if(e.id=86,s(c(0,_,-.004),()=>{for(let i=0;i<(o?4:1);i++)e.net(P.length-1,1,(u,S,E,T)=>{let[D,w]=P[T],$=no(.004,w*.45),R=.0085,L=o?[[-w,-.004],[-w+$,R],[0,R+(Math.abs(D)>.1?.0034:6e-4)],[w-$,R],[w,-.004]][i+E]:[E?w:-w,R];e.put(c(L[0],_+D,L[1]),L[0],D,l.iron)})}),o)for(let i of[-.05,.05]){let u=c(0,_+i,.008);s(u,()=>e.turned(u,[0,0,n],[[0,.0098],[.002,.0098],[.0025,.008],[.0062,.007],[.0085,.004],[.0092,0]],l.copper,9))}let C=(i,u,S,E,T,D,w)=>Array.from({length:w+1},($,R)=>{let L=R/w,j=T+D*L,ne=S+(E-S)*L**.8;return[0,u+ne*Y(j),i+ne*U(j)]}),V=(i,u)=>{let S=m(i),E=S[S.length>>1];s(E,()=>e.cord(S,u,l.iron,o?6:3,o?T=>1+.1*U(4*T):null,[1,0,0]))};e.id=87,V([[0,y,.004],[0,y,p*.5],[0,y,p-.004],...C(p+.004,y+.031,.031,.007,-te/2,o?8.4:5,o?22:6)],i=>.0078-.0036*i);let z=.02,F=y-.15,H=p*.66-z,B=.137,G=Array.from({length:o?11:4},(i,u,S=o?10:3)=>{let E=u/S*te/2;return[0,F+B*Y(E),z+H*(1-U(E))]});if(V([...C(z+.021,F,.021,.005,te,o?7.2:4,o?16:4).reverse(),...G.slice(1),...C(z+H,F+B-.02,.02,.005,te/2,o?-7:-4,o?16:4).slice(1)],i=>.0068-.003*Math.abs(2*i-1)),o){let i=c(0,y-.006,z+H*.93);s(i,()=>e.turned(c(0,y-.0185,z+H*.93),[0,1,0],[[0,.0095],[.003,.0112],[.024,.0112],[.027,.0095]],l.copper,8))}}var he=e=>e.toFixed(4),Ko=`
vec3 lampGlass(vec3 p,vec4 m,vec3 n,vec3 e,float px){
  vec3 q=vec3(uDoorAt.xy+p.xy-uDoorLamp.xy,p.z-(uDoorLamp.z-uDoorAt.z)*uDoorAt.w); float u=m.x,v=m.y,sunny=step(0.,uDoorAt.w), facet=floor(atan(n.z,n.x)*.955+3.);

  vec2 lean=.0022*vec2(sin(v*6.+facet*2.1)+.4*sin(v*13.+u*2.),sin(u*3.+facet*1.7)*.8);
  vec3 s=q+vec3(lean.x*n.z,lean.y,-lean.x*n.x), eye=e;
  vec3 cup=s-eye*(dot(s.xz,eye.xz)/max(.03,dot(eye.xz,eye.xz))), back=2.*cup-s;
  float r=length(cup.xz), aa=px*.8;
  vec2 fl=vec2(r,cup.y-${he(Ue+.004)}); float tall=fl.y>0.?.36:.95; float flame=length(vec2(fl.x*(1.+13.*max(0.,fl.y)),fl.y*tall));
  float halo=exp(-15.*length(vec2(fl.x,fl.y*.66))), core=exp(-34.*length(vec2(fl.x,fl.y*.80))), on=uLanternOn;



  vec3 c=mix(mix(vec3(.105,.085,.070),vec3(.150,.120,.090),clamp(.6*halo,0.,1.)),mix(mix(vec3(.085,.026,.006),vec3(.30,.115,.024),clamp(1.5*halo*halo,0.,1.)),vec3(.98,.62,.24),clamp(1.3*core*core,0.,1.))*mix(.62,.86,smoothstep(.95,.35,v)),on);
  c*=.90+.20*drNoise(vec2(u*2.+facet*3.,v*5.));

  float g=mod(atan(back.z,back.x)+.5236,1.0472)-.5236, post=length(back.xz)*abs(sin(g)), rail=abs(back.y-${he(h*.7)});
  float inside=smoothstep(.0,.006,back.y)*smoothstep(${he(h)},${he(h-.006)},back.y);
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

  float edge=min((1.-abs(u))*.042,min(v,1.-v)*${he(h)});
  return c*mix(.42,1.,smoothstep(.0045,.0150,edge));
}
`;var We=`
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
`;var lo=e=>fetch(e).then(t=>t.ok?t.arrayBuffer():null).catch(()=>null),dt=(e,t)=>Q(async()=>{let n=await fetch(`./${e}?v=${t}`);if(!n.ok)throw new Error(`${e} ${n.status}`);return n.arrayBuffer()},e,at).catch(()=>null),Xo=e=>({crown:dt("crown.bin",e),foot:dt("tree-foot.bin",e)}),Zo=()=>[fetch("./basis/basis_transcoder.js").then(e=>e.ok?e.text():null).catch(()=>null),lo("./basis/basis_transcoder.wasm")];function xt(e,t){let n=!1,o=null,a=be(new Se,(e?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,"the sky",()=>{n=!0,o?.(a)});return{map:a,phone:e,here(f){n?f(a):o=f}}}var ye={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var uo=1.5,vt=[378,137],ht=[.85,.15],fo=2.35,mo=[150,118,176],xo=[31,47,71],Te=e=>e.toFixed(5),vo="float skyRate(float v){ float r = "+Te(ye.rateStops[0][1])+`;
`+ye.rateStops.slice(1).map(([e,t],n)=>{let[o]=ye.rateStops[n];return` r = mix(r, ${Te(t)}, clamp((v - ${Te(o)}) / ${Te(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,ho=`uniform float uSkyShift, uSkyNear;
`+vo+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,Re=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],yt=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,yo=[[44,.84,.2,1.15,.52,.105,.62],[-70,.76,-.16,-1.25,.46,.095,.5],[168,.84,.18,1.2,.44,.09,.5]],pe=e=>e.toFixed(4),wo=yo.map(([e,t,n,o,a,f,r])=>{let p=e*Math.PI/180,l=[Math.cos(p),Math.sin(p)],c=Math.abs(o),m=Math.sign(o),s=[Math.cos(p+n),Math.sin(p+n)];return{at:[l[0]*t-m*s[0]*c,l[1]*t-m*s[1]*c],R:c,out:s.map(d=>d*m),half:a/c,wide:f,strong:r}}),go=`uniform sampler2D uAirTile; uniform float uAirDrift; varying vec3 vDomeDirection;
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
${wo.map(e=>`    wisp(p, vec2(${e.at.map(pe)}), ${pe(e.R)}, vec2(${e.out.map(pe)}), ${pe(e.half)}, ${pe(e.wide)}, ${pe(e.strong)}, body, on);`).join(`
`)}
    tone = mix(tone, (textureLod(uAirTile, p * .19 + vec2(.13 + uAirDrift, .37), 4.).g - .5) * 1.1 * vec3(.30, .17, .10), over);
    ice = mix(ice, body * (.55 + .80 * smoothstep(.25, .80, textureLod(uAirTile, on + vec2(uAirDrift * 1.7, .44), 1.5).g)), over);
  }
  c *= 1. + tone;
  return c + ice * mix(vec3(62., 62., 46.), vec3(96., 76., 48.), sun);
}
`,So=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${yt(Re[0][1])};
  ${Re.slice(1).map(([e,t],n)=>`c = mix(c, ${yt(t)}, clamp((t - ${Re[n][0].toFixed(2)}) / ${(e-Re[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,De=[.16,.72],Ke=(()=>{let t=1867.5*Math.tan(-12.196*Math.PI/180);return{r:2500,foot:t,high:2500*.747*Math.tan(28.74*Math.PI/180)-t,shore:.717,drawn:1.22}})(),we={y:680,far:300,high:60};function bo(e,t,n){let o=Array.from(e.index.array),a=e.attributes.position,f=[],r=[],p=Object.fromEntries(Object.entries(e.attributes).map(([s,d])=>[s,Array.from(d.array)])),l=new Map,c=(s,d)=>{s>d&&([s,d]=[d,s]);let x=s+"|"+d;if(!l.has(x)){let b=(we.y-a.getY(s))/(a.getY(d)-a.getY(s));for(let[y,{itemSize:A}]of Object.entries(e.attributes))for(let _=0;_<A;_++)p[y].push(p[y][s*A+_]+(p[y][d*A+_]-p[y][s*A+_])*b);l.set(x,p.position.length/3-1)}return l.get(x)},m=(s,d)=>{for(let x=2;x<s.length;x++)d.push(s[0],s[x-1],s[x])};for(let s=t-n;s<t;s+=3){let d=[],x=[];for(let b=0;b<3;b++){let y=o[s+b],A=o[s+(b+1)%3],_=a.getY(y)>we.y;if((_?d:x).push(y),_!==a.getY(A)>we.y){let I=c(y,A);d.push(I),x.push(I)}}m(d,f),m(x,r)}for(let[s,d]of Object.entries(e.attributes))e.setAttribute(s,new tt(p[s],d.itemSize));return e.setIndex([...o.slice(0,t-n),...f,...o.slice(t+2*n),...o.slice(t+n,t+2*n),...o.slice(t,t+n),...r]),r.length}function s0({scene:e,build:t,plate:n=null,phone:o=!1,halve:a,visibleSun:f,visibleSunOn:r,billow:p=!0,still:l=!1}){let c=new se(new rt(2900,48,32),new fe({side:$e,fog:!1,depthWrite:!1}));c.material.defines={USE_UV:""};let m={value:0};c.material.onBeforeCompile=v=>{v.uniforms.uAirTile=nt.air,v.uniforms.uAirDrift=m,v.uniforms.uVisibleSun=f,v.uniforms.uVisibleSunOn=r,v.vertexShader=`varying vec3 vDomeDirection;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),v.fragmentShader=We+go+So+v.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = paintedSun(vDomeDirection, domeBlue(1.0 - vUv.y, gl_FragCoord.xy), 0.);`)},c.material.customProgramCacheKey=()=>"sky-dome",c.renderOrder=2,e.add(c);let s=v=>{a&&!o&&a(v),i.visible=!0},d=n?.phone===o?n:xt(o,t),x=d.map;o&&(x.userData.halved=!0),x.colorSpace=Ze,x.wrapS=Ne;let b={value:0},y={value:0},A={value:new Je},_={value:0},I={value:new et},P=null;p&&(P=be(new Se,"./sky_billow.png?v="+t,"the clouds' slow life"),P.wrapS=Ne,P.wrapT=Ve,P.minFilter=Xe,P.generateMipmaps=!1);let C=Ke.r,V=Ke.high,z=v=>new fe({map:x,side:$e,fog:!1,depthWrite:!1,transparent:v}),F=z(!0),H=z(!1);F.onBeforeCompile=H.onBeforeCompile=v=>{v.uniforms.uVisibleSun=f,v.uniforms.uVisibleSunOn=r,v.uniforms.uSkyShift=b,v.uniforms.uSkyNear=y,v.uniforms.uSkyHeads=A,P&&(v.uniforms.uSkyBillow=I,v.uniforms.uSkyBillowMap={value:P}),v.vertexShader=`varying vec3 vSkyDirection;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),v.fragmentShader=We+`varying vec3 vSkyDirection; uniform vec4 uSkyHeads;
`+ho+(P?`#define SKY_BILLOW
uniform vec3 uSkyBillow; uniform sampler2D uSkyBillowMap;
`:"")+v.fragmentShader,v.fragmentShader=v.fragmentShader.replace("#include <map_fragment>",`{ float hv = 0.717; float v = vMapUv.y;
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
         diffuseColor *= sampledDiffuseColor; }`),v.fragmentShader=v.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(${De[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${De[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let B=new se(new ot(C,C,V,96,3,!0),F),G=B.geometry,i=new se(G.clone(),H);for(let v of[G,i.geometry]){let{position:oe,uv:W}=v.attributes,K=97,J=[];[De[1],De[0]].forEach((re,X)=>{for(let Z=(X+1)*K;Z<(X+2)*K;Z++)oe.setY(Z,(re-.5)*V),W.setY(Z,re)});for(let re of v===G?[0,2]:[1])for(let X=0;X<K-1;X++){let Z=re*K+X,Oe=Z+K;J.push(Z,Oe,Z+1,Oe,Oe+1,Z+1)}v.setIndex(J)}i.renderOrder=3,i.visible=!!x.version,B.add(i),d.here(s),B.position.y=Ke.foot+V/2,B.renderOrder=-2,B.onBeforeRender=i.onBeforeRender=(v,oe,W)=>{let K=W.matrixWorld.elements;y.value=1-Qe.smoothstep(Math.hypot(K[12]-14,K[14]),45,100)},e.add(B);let u=c.geometry.parameters.widthSegments*6,S=13.5*u,E=bo(c.geometry,S,u);c.material.onBeforeRender=(v,oe,W,K)=>{let J=W.matrixWorld.elements,re=0;if(x.version&&B.visible&&F.visible&&F.opacity===1&&B.layers.test(W.layers)&&W.isPerspectiveCamera&&W.near<5&&J[12]**2+J[14]**2<we.far**2&&J[13]>-100&&J[13]<we.high){let X=W.projectionMatrix.elements;re=J[13]<0||X[2]||X[6]?u+E:2*u+E}K.setDrawRange(0,K.index.count-re)};let T=0,D=Math.PI*2,w=fo*ye.billowPeak/Math.sqrt(1.5);function $(v){T=v;let oe=ht[0]*Math.sin(D*T/vt[0])+ht[1]*Math.sin(D*T/vt[1]);b.value=uo/360*oe,m.value=T/9e3,I.value.set(...xo.map(W=>w*Math.sin(D*T/W)))}let R=!1,L=0;function j(v){if(!_.value){A.value.w=L=0;return}L+=v,A.value.set(...mo.map(oe=>_.value*.095*(.5-.5*Math.cos(D*L/oe))),_.value)}function ne(v){l||(R||$(T+v),j(v))}return{hold(v){R=v},airDrift:m,panoTex:x,billowTex:P,dome:c,band:B,mid:i,shift:b,near:y,grown:_,update:ne,setTime:$,get t(){return T},set still(v){l=v}}}var{sin:Ye,cos:je,PI:_o,floor:Le}=Math,ko=[[-1.7015,-3.519],[5.169,-3.519]],wt=.212,l0={value:0},Ao=(e,t,n)=>{let o=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,1440662683);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},qe=(e,t,n)=>{let o=Le(e),a=Le(t),f=Le(n),r=s=>s*s*(3-2*s),p=r(e-o),l=r(t-a),c=r(n-f),m=0;for(let s=0;s<8;s++)m+=Ao(o+(s&1),a+(s>>1&1),f+(s>>2))*(s&1?p:1-p)*(s&2?l:1-l)*(s&4?c:1-c);return m-.5},gt=[[7.72,.36,.026,.01],[7.98,.36,.03,.014],[8.16,.36,.026,.015],[8.34,.36,.034,.016],[8.52,.36,.028,.015],[8.7,.36,.036,.014],[8.86,.36,.03,.011],[8.975,.36,.03,.007],[9.012,.364,.03,.005],[9.04,.381,.03,.006],[9.062,.388,.03,.007],[9.105,.39,.032,.008],[9.143,.388,.032,.006],[9.158,.4,.034,.005],[9.17,.416,.036,.006],[9.205,.42,.04,.01],[9.234,.416,.044,.011],[9.249,.402,.05,.01],[9.258,.35,.06,.009],[9.266,.285,.05,.008],[9.266,.232,.024,.004],[9.256,wt,.012,0],[9.12,wt,.012,0]];function p0(e=!1){let t=e?2:5,n=e?2:3,o=e?gt.filter((m,s)=>![1,3,5,8,10,11,13,19].includes(s)):gt,a=4*(t+n),f=[],r=[],p=[];ko.forEach(([m,s],d)=>{let x=f.length/3,b=d?-.01:.012;o.forEach(([y,A,_,I],P)=>{for(let C=0;C<=a;C++){let V=Le(C%a/(t+n)),z=C%a%(t+n),F=A-_,H,B;if(z<t)H=A,B=-F+2*F*z/t;else{let $=(z-t)/n*_o/2;H=F+_*je($),B=F+_*Ye($)}let[G,i]=[[H,B],[-B,H],[-H,-B],[B,-H]][V],u=y>9.15,S=z>=t||z===0?.55:1,E=1+I*(1.5*qe(G*3.1+7*d,y*2.3,i*3.1+5)+1*qe(G*9+3,y*7,i*9+11*d))/A*S,T=u?(.008*G/A*(d?1:-1)+.005*i/A)*(A>.3?1:Math.max(0,(A-.215)/.085))*(y>9.2?1:.55)+(A>.25?.01*qe(G*6,3+d,i*6)-.004:0):0,D=b*(u?-1.3:1);if(G*=E,i*=E,f.push(m+G*je(D)-i*Ye(D),y+T,s+i*je(D)+G*Ye(D)),r.push(.13+.37*d+(V%2?.22:0)+.24*B,.1+.4*(y-7.7)),!P||C===a)continue;let w=x+P*(a+1)+C;p.push(w-a-1,w,w+1,w-a-1,w+1,w-a)}})});let l=new ge;l.setAttribute("position",new ee(new Float32Array(f),3)),l.setAttribute("uv",new ee(new Float32Array(r),2)),l.setIndex(p),l.computeVertexNormals();let c=l.attributes.normal;for(let m=0;m<c.count;m+=a+1){let s=m,d=m+a,x=[c.getX(s)+c.getX(d),c.getY(s)+c.getY(d),c.getZ(s)+c.getZ(d)],b=Math.hypot(...x)||1;for(let y of[s,d])c.setXYZ(y,x[0]/b,x[1]/b,x[2]/b)}return l.setAttribute("color",new ee(new Uint8Array(c.count*4).fill(255),4,!0)),l.computeBoundingBox(),l.computeBoundingSphere(),l}var u0=`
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
`;var St=[4.6655,-1.6345],Eo=.857,ue=.099,Mo=1.277;var q=[.19,1.071],Be={back:-7.812,face:-7.838,ledge:-7.861,iron:-7.866},bt=2.5*ue-.016,m0=e=>2.815+.011*Math.sin(6*e),d0=(e,t)=>[.0035*Math.sin((t*13+e)*4),.0045*Math.sin((t*13+e)*7)],M=e=>e.toFixed(4),x0=`
vec3 shutterPaint(vec3 c, vec3 p, vec3 n){
  if(p.z<${M(Be.ledge-3e-4)}) return c;
  float cx=p.x>1.5?${M(St[0])}:${M(St[1])}, left=p.x>cx?1.:-1., centre=cx+left*${M(Eo)}, v=p.y-2.815-.011*sin(6.*centre), s_=(p.x-centre)*left;
  if(abs(s_)>${M(2.5*ue+8e-4)}||p.z<${M(Be.face-4e-4)}&&p.z>${M(Be.face-.0075)}&&v<.14) return c;
  bool batten=p.z<${M(Be.face-4e-4)}, ledge=batten&&min(abs(v-${M(q[0])}),abs(v-${M(q[1])}))<.0400;

  vec2 b0=vec2(-${M(2.5*ue-.04)},${M(q[0]+.0395)}), bd=normalize(vec2(${M(bt-.04)},${M(q[1]-.0395)})-b0), bq=vec2(s_,v)-b0;
  float at=(p.x-centre)/${M(ue)}+2.5, i=batten?9.+step(.6,v)+(ledge?0.:3.):floor(at), id=fract(sin(i*12.989+centre*7.31)*4375.85), id2=fract(id*37.7);
  vec2 g=ledge?vec2(p.x,p.y):batten?vec2(dot(bq,bd),dot(bq,vec2(-bd.y,bd.x))):vec2(p.y,p.x), s=vec2(.52,1.9), gx=dFdx(g), gy=dFdy(g); float px=max(length(dFdx(p)),length(dFdy(p)));
  vec4 t=textureGrad(uWoodTile,g*s+vec2(id*.71,id2),gx*s,gy*s); float hair=t.a-.5, fine=1.-smoothstep(.0012,.0050,px), k=px/.0195;

  c*=mix(vec3(.93,.98,1.04),vec3(1.07,1.03,.93),id);
  c*=mix(vec3(.86,.88,.92),vec3(1.06,1.05,1.02),woodCoat(t.r+.24*hair*fine,k,.52)); c*=mix(vec3(1.),vec3(.80,.85,.90),woodCoat(t.g+.24*hair*fine,k,.34)*.8); c*=mix(vec3(1.),vec3(1.20,1.19,1.12),woodCoat(t.b+.24*hair*fine,k,.22)*.75);
  c*=1.+.20*hair*fine;
  vec3 bare=mix(vec3(.335,.285,.215),vec3(.42,.345,.245),t.r)*(.92+.16*id2)*(1.+.55*hair*fine); bare=mix(bare,c,.36);
  float w=.0010+.8*px, nz=abs(.7654*n.x+.6436*n.z), arris=smoothstep(.10,.24,1.-nz)*(1.-smoothstep(.40,.62,1.-nz));
  c=mix(c,bare,arris*smoothstep(.30,.62,t.g)*(.45+.4*fine));
  if(batten){ float worn=ledge?.0015+.007*(t.g-.42)-min(${M(bt)}-abs(p.x-centre),.0395-abs(v-(v>.6?${M(q[1])}:${M(q[0])}))):.0010+.006*(t.g-.42)-(.036-abs(dot(bq,vec2(-bd.y,bd.x)))); return mix(c,bare,smoothstep(-w,w,worn)*.85); }
  float u=(fract(at)-.5)*${M(ue)}, foot=v, head=${M(Mo)}-v, end_=min(foot,head), low=step(foot,head), deep_=mix(id,id2,low);

  float tongue=(.0025+.015*deep_*deep_)*(.65+.7*t.r)+.006*(t.a-.5)*fine-end_, edge_=.0485-abs(u), nick=.024*(t.b-.56)+.005*(id2-.5)-edge_, gone=max(tongue,nick);

  float free_=${M(2.5*ue)}-s_, grip=(.034+.026*(t.g-.5)+.012*(t.a-.5)*fine)-free_-.55*max(0.,abs(v-.70)-.11), turn=(.020+.014*(t.g-.5))-length(vec2(free_,max(0.,v-.06)))*.55;
  gone=max(gone,max(grip,turn)); c*=1.-.10*smoothstep(-.04,0.,max(grip,turn));
  c=mix(c,bare,smoothstep(-w,w,gone)); c*=1.-.30*fine*smoothstep(.0045,.0,abs(gone+.0030));

  c*=1.-.60*(1.-smoothstep(.0010,.0030+px,edge_))/(1.+px*180.); c*=1.+.20*smoothstep(.0012,.0,abs(edge_-.0065)-.0012)*step(px,.006)*step(u,0.);
  float under=min(v<${M(q[0])}?${M(q[0]-.0395)}-v:9.,v<${M(q[1])}?${M(q[1]-.0395)}-v:9.); c*=mix(vec3(1.),vec3(.55,.60,.72),step(0.,under)*smoothstep(w,-w,under-.016-.012*t.r));
  return abs(n.y)>.7?bare*.72:c; }
`;var To={front:{a:.546,y:1.332,w:.104,tall:0},rear:{a:.55,y:1.332,w:.118,tall:.15}},h0=(e,t=To[e.id])=>({at:[e.x[0]+t.a,e.y[0]+t.y+(t.tall?.04:0)],r:t.w,...t.tall?{foot:e.y[0]+t.y-t.tall}:{}});export{St as a,Eo as b,ue as c,Mo as d,q as e,Be as f,bt as g,m0 as h,d0 as i,x0 as j,$o as k,Ge as l,ro as m,Io as n,Po as o,ao as p,Ho as q,co as r,Wo as s,Ko as t,We as u,Xo as v,Zo as w,xt as x,ho as y,Re as z,Ke as A,s0 as B,ko as C,l0 as D,p0 as E,u0 as F,To as G,h0 as H};
