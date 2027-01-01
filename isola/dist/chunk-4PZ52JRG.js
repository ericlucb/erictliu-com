import{b as ve,i as de,m as ze}from"./chunk-Q3QU7X2A.js";import{a as at}from"./chunk-KM4HZ4M6.js";import{i as me,j as Ne}from"./chunk-KDEOCD3W.js";import{a as Q,b as rt,f as Se}from"./chunk-3U6JVE7L.js";import{Aa as S,B as Ve,Ca as fe,Cb as ot,Ea as ee,Ga as et,Ha as ge,Ia as se,Rb as be,aa as Xe,f as Oe,ia as Ze,oa as Qe,sa as Je,v as $e,w as qe,xb as tt}from"./chunk-JSTL4IB7.js";var wt="cebff489",gt="c1bb32b0",bt="afb5c3bd",St="d3adeafc",{sin:xe,PI:ae,max:Ae,min:ce}=Math,_t=.875,Y=(e,t)=>{let a=xe(e*127.1+t*311.7)*43758.5453;return a-Math.floor(a)},D=(e,t,a)=>{let o=ce(1,Ae(0,(a-e)/(t-e)));return o*o*(3-2*o)},kt=new S(10246718),At=new S(8275504),_e=new S(3812391),Et=new S(9077624),Tt=new S(7104095),Mt=new S(7027234),Dt=new S(1447958),F=new S,nt=new S(3095094),st=new S(4870732),Ie=new S(5910042),Rt=new S(9391912),Lt=new S(2761755),Bt=new S(9144188),Ot=new S(7105122),ct=new S(5200428),it=new S(3946544),lt=new S(6968896),Pe=new S(8748138),Ce=new S(2892827),$t=new S(4602667),Nt=new S(4608046),zt=new S(10787462),It=new S(9325621),Pt=new S(7026215),Ct=new S(10904901),Ht=new S(9071156),Ft=new S(5928033),He={x:7.5,z:-7.782-.045-.3,tap:-ae/2-.44};function Gt(e,t,a,o){let r=Y(o[0]*31+o[2]*7,o[1]*13),f=.5+.5*xe(t*2*ae*3+o[0]);switch(Math.round(e)){case 1:{let s=Math.floor(t*9+.5*Y(o[0],2)),p=.5+.5*Ae(0,Math.cos((t-_t)*2*ae))**1.4,l=.78-(.2+.34*Y(s,7))*p,c=D(.2,.8,.5+.5*xe(t*2*ae*9+2.3*Y(s,3)))*D(l,.9,a)*p;return F.copy(kt).lerp(At,.35*r+.25*f*D(.1,.6,a)).lerp(_e,ce(.94,.85*D(.88,.97,a)+.4*D(.58,.93,a)*(.5+.5*p)+.75*c*(.75+.25*r)))}case 2:return F.copy(_e).multiplyScalar(.55+.3*r);case 3:return F.copy(Et).lerp(Tt,.45*r+.3*D(.6,1,a)).lerp(_e,.18*D(.75,1,a));case 4:{let s=ce(1,a*(.7+.6*r));return F.copy(nt).lerp(st,.25*r).lerp(Ie,D(.15,.55,s)*.75).lerp(Rt,D(.55,.95,s)*.5)}case 5:return F.copy(Dt).lerp(Lt,ce(1,a)*(.6+.4*r)).lerp(Ie,.25*r);case 7:return F.copy(Bt).lerp(Ot,.45*r+.35*D(.3,0,Math.abs(t-.5))).lerp(ct,.55*D(.82,1,a)*(.5+.5*r)+.3*D(.6,1,Math.abs(t-.5)*2)*r);case 8:return F.copy(it).lerp(Mt,.5*r);case 9:return F.copy(Ht).lerp(it,.45+.3*r).lerp(Ft,.35*D(.4,1,r));case 21:{let s=Math.floor(t),p=t-s,l=Math.atan2(o[2]-He.z,o[0]-He.x),c=Math.abs((l-He.tap+3*ae)%(2*ae)-ae),m=a,n=D(.1,0,Math.min(p,1-p)),v=D(.18,.02,c)*D(.2,.02,m),d=D(.16,0,m)*(.6+.4*Y(s,9)),b=D(-.2,.9,Math.sin(l)),y=[.07,.27,.76,.96].reduce((k,_)=>Ae(k,m<_?D(.05,0,_-m):0),0);return F.copy(lt).lerp(Pe,Ae(0,.22+.26*Y(s,4)+.1*xe(p*9+s)-.25*b)).lerp($t,.45*y+.35*b*D(.5,0,m)).lerp(Nt,ce(.85,.7*d+.75*v)).lerp(Ce,.72*n)}case 22:return F.copy(zt).lerp(Pe,.4*Y(Math.floor(t),5)).lerp(Ce,.25*r);case 23:{let s=Math.floor(a),p=.5+.5*xe(t*23+s*4.1+6*Y(s,1));return F.copy(lt).lerp(Pe,.45+.25*p).lerp(Ce,.3*D(.82,1,Math.abs(t))+.1*r)}case 24:{let s=Y(Math.floor(t),3),p=Y(Math.floor(t),8);return F.copy(It).lerp(s<.5?Pt:Ct,Math.abs(s-.5)*1.3).lerp(ct,.3*D(.07,0,o[1])*p).lerp(_e,.1*r)}default:return F.copy(nt).lerp(st,.2*r).lerp(Ie,ce(1,a+.3*r)*.55)}}function Ut(e){let t=e.reduce((c,m)=>c+m.pos.length/3,0),a=new Float32Array(t*3),o=new Float32Array(t*3),r=new(t<65536?Uint16Array:Uint32Array)(e.reduce((c,m)=>c+m.index.length,0)),f=new Float32Array(t*3),s=0,p=0;for(let c of e){a.set(c.pos,s*3),o.set(c.made,s*3);for(let m=0;m<c.index.length;m++)r[p+m]=c.index[m]+s;s+=c.pos.length/3,p+=c.index.length}for(let c=0;c<t;c++){let m=Gt(o[c*3+2],o[c*3],o[c*3+1],[a[c*3],a[c*3+1],a[c*3+2]]);f.set([m.r,m.g,m.b],c*3)}let l=new ge;return l.setAttribute("position",new ee(a,3)),l.setAttribute("color",new ee(f,3)),l.setIndex(new ee(r,1)),l.computeVertexNormals(),l.computeBoundingBox(),l.computeBoundingSphere(),l}var ke=.15,Wt=.25,Kt=e=>ve&&e.min.z<-7.3&&(e.min.x+e.max.x)/2>ze[1]&&(e.min.x+e.max.x)/2<ze[2];function ko(e){e.boundingBox||e.computeBoundingBox();let t=e.boundingBox,a=t.max.z-t.min.z<t.max.x-t.min.x,o=a?t.min.z:t.min.x,r=a?o>-3.52?de.front+ke:de.back-(Kt(t)?Wt:ke):o>1.47?de.east+ke:de.west-ke;return a?e.translate(0,0,r-o):e.translate(r-o,0,0),e.computeBoundingBox(),e.computeBoundingSphere(),r-o}var Fe={value:null},jt=null;function Yt(e="./interior/",t=wt,a=St,o=gt,r=bt){return jt??=(async()=>{let{MeshoptDecoder:f}=await Q(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the outside's reader"),s=typeof WebAssembly=="object"&&f.supported?f:(await Q(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the outside's reader")).MeshoptDecoder,p=(y,k)=>fetch(e+y+"?v="+k).then(_=>{if(!_.ok)throw new Error(y+" "+_.status);return _.arrayBuffer()}),l=Q(()=>p("outside-wood.bin",a),"the outside's joinery",3).catch(y=>(console.warn("the boxes and shutters are the code's own:",y),null)),c=Q(()=>p("outside-lamp.bin",o),"the doors' lanterns",3).catch(y=>(console.warn("the lanterns are the code's own:",y),null)),m=Q(()=>p("outside-gable.bin",r),"the butt",3).catch(y=>(console.warn("the butt is not laid:",y),null)),n=await Q(()=>p("outside.bin",t),"the outside's pieces"),v=await l,d=await c,b=await m;return await s.ready,Fe.value={...me(s,n),...v?me(s,v):{},...d?me(s,d):{},...b?me(s,b):{}}})().catch(f=>(console.warn("the outside's made pieces are not laid:",f),null))}var Eo=(e,t=ve)=>t&&e===2?"casing_dormer":`casing_${e}`;function To(e,t,a){return Yt().then(o=>{if(!o)return[];let r=new fe({vertexColors:!0,name:"the outside made"});t(r);let f=["pots","gutter",ve?"gutter_stops":"gutter_span","brackets","hopper","pipe","butt","stand"].map(p=>o[a?p:p+"_far"]||o[p]).filter(Boolean),s=new se(Ut(f),r);return s.name="IQ_made_outside",s.castShadow=s.receiveShadow=!0,s.matrixAutoUpdate=!1,s.userData.houseWarp=!0,e.add(s),[s]})}var ie=[2.377,1.745,-8.098],le=[1.119,1.435,.978],qt={value:0},Ee=e=>e.toFixed(3),Do=`
uniform float uLanternOn;
vec3 porchLightAt(vec3 lamp,vec3 p,vec3 n,float away){
  vec3 to=lamp-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away))*uLanternOn;
}
vec3 porchLight(vec3 p,vec3 n,float away){ return porchLightAt(vec3(${ie.map(Ee).join(",")}),p,n,away); }
vec3 frontLight(vec3 p,vec3 n,float away){ return porchLightAt(vec3(${le.map(Ee).join(",")}),p,n,away); }
vec3 lampAt(float front){ return front>.5?vec3(${le.map(Ee).join(",")}):vec3(${ie.map(Ee).join(",")}); }
`;var{sin:K,cos:G,PI:te,min:Vt}=Math,Xt=2*te,h=.235,Ge=.1,Zt={front:{x:le[0],y:le[1]-Ge,z:le[2],wall:.76},rear:{x:ie[0],y:ie[1]-Ge,z:ie[2],wall:-7.785}};function Qt(e,{x:t,y:a,z:o,wall:r},f,s,p){let l=Fe.value,c=s?"":"_far",m=l?.["lantern"+c],n=l?.[`lantern_arm_${p}${c}`];if(!m||!n)return!1;let v=e.index.length;if(e.id=80,Ne(m,([d,b,y])=>[t+d,a+b,o+f*y],e.put,e.index),e.id=87,Ne(n,([d,b,y])=>[t+d,a+b,r+f*y],e.put,e.index),f<0)for(let d=v;d<e.index.length;d+=3){let b=e.index[d+1];e.index[d+1]=e.index[d+2],e.index[d+2]=b}return!0}function $o(e,t,a,o){if(Qt(e,t,a,o,t===Zt.front?"front":"rear"))return;let{x:r,y:f,z:s}=t,p=Math.abs(t.z-t.wall),l={iron:3,dark:7,lamp:8,copper:9},c=(i,u,g)=>[r+i,f+u,t.wall+a*g],m=i=>i.map(u=>c(...u)),n=(i,u)=>{let g=e.index.length,A=[],T=e.put;e.put=(w,...O)=>{let M=T(w,...O);return A[M]=w,M},u(),e.put=T;let R=0;for(let w=g;w<e.index.length;w+=3){let[O,M,L]=[0,1,2].map(j=>A[e.index[w+j]].map((ne,x)=>ne-i[x]));R+=O[0]*(M[1]*L[2]-M[2]*L[1])+O[1]*(M[2]*L[0]-M[0]*L[2])+O[2]*(M[0]*L[1]-M[1]*L[0])}if(R<0)for(let w=g;w<e.index.length;w+=3){let O=e.index[w+1];e.index[w+1]=e.index[w+2],e.index[w+2]=O}},v=(i,u,g=!1)=>n([r,f+(i[0][0]+i.at(-1)[0])/2,s],()=>{for(let A=0;A<6;A++)e.net(i.length-1,1,(T,R,w,O)=>{let M=(A+w)*te/3,[L,j]=i[O];e.put([r+j*G(M),f+L,s+j*K(M)],g?T*2-1:j*T,g?L/h:L,u)})}),d=(i,u,g)=>n([r,f+i[0][0],s],()=>e.turned([r,f,s],[0,1,0],i,u,g)),b=i=>.074+.029*i/h;e.id=80,v([[0,b(0)-.004],[h,b(h)-.004]],l.lamp,!0),e.id=81,v(o?[[-.05,.01],[-.046,.03],[-.031,.05],[-.017,.08],[-.007,.087],[.003,.087],[.004,.066]]:[[-.05,.01],[-.017,.08],[.003,.087],[.004,.066]],l.iron),o&&d([[-.086,0],[-.083,.0065],[-.075,.0098],[-.067,.0065],[-.062,.005],[-.05,.014]],l.iron,9);for(let i=0;i<6;i++){let u=i*te/3,g=A=>[r+b(A)*G(u),f+A,s+b(A)*K(u)];n([r+.09*G(u),f+h/2,s+.09*K(u)],()=>e.cord([g(-.004),g(h+.002)],o?.0066:.006,l.iron,o?6:3,null,[G(u),0,K(u)]))}if(o){let i=h*.7,u=b(i);v([[i-.0042,u-.01],[i-.0042,u+.0022],[i+.0042,u+.0028],[i+.0042,u-.01]],l.iron)}if(v([[h-.005,.092],[h-.005,.112],[h+.01,.112]],l.iron),e.id=82,v(o?[[h+.012,.1],[h+.004,.134],[h+.01,.135],[h+.023,.113],[h+.041,.083],[h+.06,.057],[h+.08,.043],[h+.082,.02]]:[[h+.004,.134],[h+.041,.083],[h+.08,.043]],l.copper),e.id=83,d([[h+.076,.03],[h+.108,.03]],l.dark,o?10:6),o)for(let i=0;i<6;i++){let u=(i+.5)*te/3,g=.034;n([r+g*G(u),f+h+.09,s+g*K(u)],()=>e.cord([[r+g*G(u),f+h+.074,s+g*K(u)],[r+g*G(u),f+h+.108,s+g*K(u)]],.005,l.copper,4,null,[G(u),0,K(u)]))}e.id=84,v([[h+.104,.03],[h+.102,.053],[h+.107,.054],[h+.12,.035],[h+.133,.015],[h+.139,.008]],l.copper),o&&d([[h+.134,.008],[h+.141,.0125],[h+.149,.0125],[h+.156,.006],[h+.158,.004],[h+.16,0]],l.copper,10),e.id=85;let y=h+.222,k=(i,u,g)=>Array.from({length:o?15:7},(A,T,R=o?14:6)=>{let w=T/R*Xt;return[r+(g?i*G(w):0),u+i*K(w),s+(g?0:i*G(w))]});n([r,f+h+.172,s],()=>e.cord(k(.0165,f+h+.173,!0),.0032,l.iron,o?6:3,null,[0,.01,1])),o&&n([r,f+h+.2,s],()=>e.cord(k(.015,f+h+.2005,!1),.0032,l.iron,6,null,[1,.01,0]));let _=y-.07,$=[[-.15,8e-4],[-.141,.0085],[-.126,.0165],[-.11,.015],[-.098,.0085],[-.09,.01],[-.078,.0205],[.078,.0205],[.09,.01],[.098,.0085],[.11,.015],[.126,.0165],[.141,.0085],[.15,8e-4]],N=o?$:[$[0],$[2],$[4],$[6],$[7],$[9],$[11],$[13]];if(e.id=86,n(c(0,_,-.004),()=>{for(let i=0;i<(o?4:1);i++)e.net(N.length-1,1,(u,g,A,T)=>{let[R,w]=N[T],O=Vt(.004,w*.45),M=.0085,L=o?[[-w,-.004],[-w+O,M],[0,M+(Math.abs(R)>.1?.0034:6e-4)],[w-O,M],[w,-.004]][i+A]:[A?w:-w,M];e.put(c(L[0],_+R,L[1]),L[0],R,l.iron)})}),o)for(let i of[-.05,.05]){let u=c(0,_+i,.008);n(u,()=>e.turned(u,[0,0,a],[[0,.0098],[.002,.0098],[.0025,.008],[.0062,.007],[.0085,.004],[.0092,0]],l.copper,9))}let P=(i,u,g,A,T,R,w)=>Array.from({length:w+1},(O,M)=>{let L=M/w,j=T+R*L,ne=g+(A-g)*L**.8;return[0,u+ne*K(j),i+ne*G(j)]}),V=(i,u)=>{let g=m(i),A=g[g.length>>1];n(A,()=>e.cord(g,u,l.iron,o?6:3,o?T=>1+.1*G(4*T):null,[1,0,0]))};e.id=87,V([[0,y,.004],[0,y,p*.5],[0,y,p-.004],...P(p+.004,y+.031,.031,.007,-te/2,o?8.4:5,o?22:6)],i=>.0078-.0036*i);let z=.02,C=y-.15,I=p*.66-z,B=.137,H=Array.from({length:o?11:4},(i,u,g=o?10:3)=>{let A=u/g*te/2;return[0,C+B*K(A),z+I*(1-G(A))]});if(V([...P(z+.021,C,.021,.005,te,o?7.2:4,o?16:4).reverse(),...H.slice(1),...P(z+I,C+B-.02,.02,.005,te/2,o?-7:-4,o?16:4).slice(1)],i=>.0068-.003*Math.abs(2*i-1)),o){let i=c(0,y-.006,z+I*.93);n(i,()=>e.turned(c(0,y-.0185,z+I*.93),[0,1,0],[[0,.0095],[.003,.0112],[.024,.0112],[.027,.0095]],l.copper,8))}}var he=e=>e.toFixed(4),No=`
vec3 lampGlass(vec3 p,vec4 m,vec3 n,vec3 e,float px){
  vec3 q=vec3(uDoorAt.xy+p.xy-uDoorLamp.xy,p.z-(uDoorLamp.z-uDoorAt.z)*uDoorAt.w); float u=m.x,v=m.y,sunny=step(0.,uDoorAt.w), facet=floor(atan(n.z,n.x)*.955+3.);

  vec2 lean=.0022*vec2(sin(v*6.+facet*2.1)+.4*sin(v*13.+u*2.),sin(u*3.+facet*1.7)*.8);
  vec3 s=q+vec3(lean.x*n.z,lean.y,-lean.x*n.x), eye=e;
  vec3 cup=s-eye*(dot(s.xz,eye.xz)/max(.03,dot(eye.xz,eye.xz))), back=2.*cup-s;
  float r=length(cup.xz), aa=px*.8;
  vec2 fl=vec2(r,cup.y-${he(Ge+.004)}); float tall=fl.y>0.?.36:.95; float flame=length(vec2(fl.x*(1.+13.*max(0.,fl.y)),fl.y*tall));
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

  float soot=smoothstep(.50,.97,v+.12*(drNoise(vec2(u*3.+facet*5.,v*4.))-.5))*(.45+.55*abs(u))+.25*smoothstep(.75,1.,abs(u))*smoothstep(.15,.6,v);
  c=mix(c,vec3(.075,.062,.052),clamp(soot,0.,1.)*mix(.62,.30,on));

  float face=1.-clamp(abs(dot(n,e)),0.,1.); vec3 ray=reflect(-e,n);
  float up=smoothstep(-.1,1.1,v+.30*ray.y+.18*u), k=(.16+.14*sunny)*up*up+.42*face*face;
  vec3 env=ray.y>0.?mix(vec3(.90,.88,.82),vec3(.38,.54,.72),smoothstep(.0,.65,ray.y+.10*(v-.5))):mix(vec3(.20,.27,.12),vec3(.62,.60,.52),smoothstep(-.40,.02,ray.y));
  c=mix(c,mix(env,vec3(.94,.86,.68),sunny*(1.-face)*.45),clamp(k,0.,.62));
  c=mix(c,vec3(.085,.066,.050),clamp(soot,0.,1.)*mix(.70,.22,on));
  float line=u*.55+.10*sin(v*4.+facet)+.34*(v-.5)+.30*ray.x;
  c+=vec3(.24,.23,.20)*((1.-smoothstep(.02,.10+aa*8.,abs(line-.26)))*.55+(1.-smoothstep(.005,.035+aa*8.,abs(line-.42)))*.5)*smoothstep(.04,.2,v)*smoothstep(1.,.8,v);

  float edge=min((1.-abs(u))*.042,min(v,1.-v)*${he(h)});
  return c*mix(.42,1.,smoothstep(.0045,.0150,edge));
}
`;var Ue=`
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
`;var Jt=e=>fetch(e).then(t=>t.ok?t.arrayBuffer():null).catch(()=>null),pt=(e,t)=>Q(async()=>{let a=await fetch(`./${e}?v=${t}`);if(!a.ok)throw new Error(`${e} ${a.status}`);return a.arrayBuffer()},e,rt).catch(()=>null),Ho=e=>({crown:pt("crown.bin",e),foot:pt("tree-foot.bin",e)}),Fo=()=>[fetch("./basis/basis_transcoder.js").then(e=>e.ok?e.text():null).catch(()=>null),Jt("./basis/basis_transcoder.wasm")];function ut(e,t){let a=!1,o=null,r=Se(new be,(e?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,"the sky",()=>{a=!0,o?.(r)});return{map:r,phone:e,here(f){a?f(r):o=f}}}var ye={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var to=1.5,ft=[378,137],mt=[.85,.15],oo=2.35,ro=[150,118,176],ao=[31,47,71],Te=e=>e.toFixed(5),no="float skyRate(float v){ float r = "+Te(ye.rateStops[0][1])+`;
`+ye.rateStops.slice(1).map(([e,t],a)=>{let[o]=ye.rateStops[a];return` r = mix(r, ${Te(t)}, clamp((v - ${Te(o)}) / ${Te(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,so=`uniform float uSkyShift, uSkyNear;
`+no+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,Me=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],vt=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,co=[[44,.84,.2,1.15,.52,.105,.62],[-70,.76,-.16,-1.25,.46,.095,.5],[168,.84,.18,1.2,.44,.09,.5]],pe=e=>e.toFixed(4),io=co.map(([e,t,a,o,r,f,s])=>{let p=e*Math.PI/180,l=[Math.cos(p),Math.sin(p)],c=Math.abs(o),m=Math.sign(o),n=[Math.cos(p+a),Math.sin(p+a)];return{at:[l[0]*t-m*n[0]*c,l[1]*t-m*n[1]*c],R:c,out:n.map(v=>v*m),half:r/c,wide:f,strong:s}}),lo=`uniform sampler2D uAirTile; uniform float uAirDrift; varying vec3 vDomeDirection;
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
${io.map(e=>`    wisp(p, vec2(${e.at.map(pe)}), ${pe(e.R)}, vec2(${e.out.map(pe)}), ${pe(e.half)}, ${pe(e.wide)}, ${pe(e.strong)}, body, on);`).join(`
`)}
    tone = mix(tone, (textureLod(uAirTile, p * .19 + vec2(.13 + uAirDrift, .37), 4.).g - .5) * 1.1 * vec3(.30, .17, .10), over);
    ice = mix(ice, body * (.55 + .80 * smoothstep(.25, .80, textureLod(uAirTile, on + vec2(uAirDrift * 1.7, .44), 1.5).g)), over);
  }
  c *= 1. + tone;
  return c + ice * mix(vec3(62., 62., 46.), vec3(96., 76., 48.), sun);
}
`,po=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${vt(Me[0][1])};
  ${Me.slice(1).map(([e,t],a)=>`c = mix(c, ${vt(t)}, clamp((t - ${Me[a][0].toFixed(2)}) / ${(e-Me[a][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,De=[.16,.72],We=(()=>{let t=1867.5*Math.tan(-12.196*Math.PI/180);return{r:2500,foot:t,high:2500*.747*Math.tan(28.74*Math.PI/180)-t,shore:.717,drawn:1.22}})(),we={y:680,far:300,high:60};function uo(e,t,a){let o=Array.from(e.index.array),r=e.attributes.position,f=[],s=[],p=Object.fromEntries(Object.entries(e.attributes).map(([n,v])=>[n,Array.from(v.array)])),l=new Map,c=(n,v)=>{n>v&&([n,v]=[v,n]);let d=n+"|"+v;if(!l.has(d)){let b=(we.y-r.getY(n))/(r.getY(v)-r.getY(n));for(let[y,{itemSize:k}]of Object.entries(e.attributes))for(let _=0;_<k;_++)p[y].push(p[y][n*k+_]+(p[y][v*k+_]-p[y][n*k+_])*b);l.set(d,p.position.length/3-1)}return l.get(d)},m=(n,v)=>{for(let d=2;d<n.length;d++)v.push(n[0],n[d-1],n[d])};for(let n=t-a;n<t;n+=3){let v=[],d=[];for(let b=0;b<3;b++){let y=o[n+b],k=o[n+(b+1)%3],_=r.getY(y)>we.y;if((_?v:d).push(y),_!==r.getY(k)>we.y){let $=c(y,k);v.push($),d.push($)}}m(v,f),m(d,s)}for(let[n,v]of Object.entries(e.attributes))e.setAttribute(n,new et(p[n],v.itemSize));return e.setIndex([...o.slice(0,t-a),...f,...o.slice(t+2*a),...o.slice(t+a,t+2*a),...o.slice(t,t+a),...s]),s.length}function Xo({scene:e,build:t,plate:a=null,phone:o=!1,halve:r,visibleSun:f,visibleSunOn:s,billow:p=!0,still:l=!1}){let c=new se(new ot(2900,48,32),new fe({side:Oe,fog:!1,depthWrite:!1}));c.material.defines={USE_UV:""};let m={value:0};c.material.onBeforeCompile=x=>{x.uniforms.uAirTile=at.air,x.uniforms.uAirDrift=m,x.uniforms.uVisibleSun=f,x.uniforms.uVisibleSunOn=s,x.vertexShader=`varying vec3 vDomeDirection;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),x.fragmentShader=Ue+lo+po+x.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = paintedSun(vDomeDirection, domeBlue(1.0 - vUv.y, gl_FragCoord.xy), 0.);`)},c.material.customProgramCacheKey=()=>"sky-dome",c.renderOrder=2,e.add(c);let n=x=>{r&&!o&&r(x),i.visible=!0},v=a?.phone===o?a:ut(o,t),d=v.map;o&&(d.userData.halved=!0),d.colorSpace=Xe,d.wrapS=$e;let b={value:0},y={value:0},k={value:new Qe},_={value:0},$={value:new Je},N=null;p&&(N=Se(new be,"./sky_billow.png?v="+t,"the clouds' slow life"),N.wrapS=$e,N.wrapT=qe,N.minFilter=Ve,N.generateMipmaps=!1);let P=We.r,V=We.high,z=x=>new fe({map:d,side:Oe,fog:!1,depthWrite:!1,transparent:x}),C=z(!0),I=z(!1);C.onBeforeCompile=I.onBeforeCompile=x=>{x.uniforms.uVisibleSun=f,x.uniforms.uVisibleSunOn=s,x.uniforms.uSkyShift=b,x.uniforms.uSkyNear=y,x.uniforms.uSkyHeads=k,N&&(x.uniforms.uSkyBillow=$,x.uniforms.uSkyBillowMap={value:N}),x.vertexShader=`varying vec3 vSkyDirection;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),x.fragmentShader=Ue+`varying vec3 vSkyDirection; uniform vec4 uSkyHeads;
`+so+(N?`#define SKY_BILLOW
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

         suv.y+=uSkyNear*bank*.0042*sin(31.4*suv.x+1.7*sin(12.6*suv.x)+uSkyShift*9.);


         if(uSkyHeads.w>0.){ float at_=fract(suv.x); vec3 far_=(vec3(.715,.630,.585)-at_), k_=1.-smoothstep(vec3(.55),vec3(1.),abs(far_)/vec3(.034,.022,.034)); float up_=max(suv.y-.352,0.), g=dot(k_,uSkyHeads.xyz)*(1.-smoothstep(.20,.36,up_));
           suv.y-=up_*g; suv.x+=dot(k_*far_,uSkyHeads.xyz)*.55*smoothstep(0.,.10,up_); }
         vec4 sampledDiffuseColor = texture2D(map,suv);


         vec3 c=sampledDiffuseColor.rgb;

         float bk_=smoothstep(.30,.37,vv)*(1.-smoothstep(.50,.65,vv));
         if(uSkyNear*bk_>.01){ float dy_=(2.2+1.6*sin(57.*suv.x+2.3*sin(21.*suv.x)))/1024.; vec3 a_=texture2D(map,suv+vec2(0.,dy_)).rgb, b_=texture2D(map,suv-vec2(0.,dy_)).rgb;
           float edge_=smoothstep(.025,.10,abs(dot(a_-b_,vec3(.30,.59,.11)))); c=mix(c,(a_+b_+2.*c)*.25,uSkyNear*bk_*edge_*(.55+.45*sin(83.*suv.x+1.1))); }
         vec3 soft=texture2D(map,suv,1.55).rgb;
         float clouds=smoothstep(-.25,.06,c.r-c.b)*smoothstep(.27,.37,vv);
         c+=clamp(c-soft,-.085,.085)*.62*clouds;
         sampledDiffuseColor.rgb=paintedSun(vSkyDirection,cloudWash(c,vv),uSkyShift);
         diffuseColor *= sampledDiffuseColor; }`),x.fragmentShader=x.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(${De[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${De[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let B=new se(new tt(P,P,V,96,3,!0),C),H=B.geometry,i=new se(H.clone(),I);for(let x of[H,i.geometry]){let{position:oe,uv:U}=x.attributes,W=97,J=[];[De[1],De[0]].forEach((re,X)=>{for(let Z=(X+1)*W;Z<(X+2)*W;Z++)oe.setY(Z,(re-.5)*V),U.setY(Z,re)});for(let re of x===H?[0,2]:[1])for(let X=0;X<W-1;X++){let Z=re*W+X,Be=Z+W;J.push(Z,Be,Z+1,Be,Be+1,Z+1)}x.setIndex(J)}i.renderOrder=3,i.visible=!!d.version,B.add(i),v.here(n),B.position.y=We.foot+V/2,B.renderOrder=-2,B.onBeforeRender=i.onBeforeRender=(x,oe,U)=>{let W=U.matrixWorld.elements;y.value=1-Ze.smoothstep(Math.hypot(W[12]-14,W[14]),45,100)},e.add(B);let u=c.geometry.parameters.widthSegments*6,g=13.5*u,A=uo(c.geometry,g,u);c.material.onBeforeRender=(x,oe,U,W)=>{let J=U.matrixWorld.elements,re=0;if(d.version&&B.visible&&C.visible&&C.opacity===1&&B.layers.test(U.layers)&&U.isPerspectiveCamera&&U.near<5&&J[12]**2+J[14]**2<we.far**2&&J[13]>-100&&J[13]<we.high){let X=U.projectionMatrix.elements;re=J[13]<0||X[2]||X[6]?u+A:2*u+A}W.setDrawRange(0,W.index.count-re)};let T=0,R=Math.PI*2,w=oo*ye.billowPeak/Math.sqrt(1.5);function O(x){T=x;let oe=mt[0]*Math.sin(R*T/ft[0])+mt[1]*Math.sin(R*T/ft[1]);b.value=to/360*oe,m.value=T/9e3,$.value.set(...ao.map(U=>w*Math.sin(R*T/U)))}let M=!1,L=0;function j(x){if(!_.value){k.value.w=L=0;return}L+=x,k.value.set(...ro.map(oe=>_.value*.095*(.5-.5*Math.cos(R*L/oe))),_.value)}function ne(x){l||(M||O(T+x),j(x))}return{hold(x){M=x},airDrift:m,panoTex:d,billowTex:N,dome:c,band:B,mid:i,shift:b,near:y,grown:_,update:ne,setTime:O,get t(){return T},set still(x){l=x}}}var{sin:Ke,cos:je,PI:fo,floor:Re}=Math,mo=[[-1.7015,-3.519],[5.169,-3.519]],dt=.212,Jo={value:0},vo=(e,t,a)=>{let o=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(a,1440662683);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},Ye=(e,t,a)=>{let o=Re(e),r=Re(t),f=Re(a),s=n=>n*n*(3-2*n),p=s(e-o),l=s(t-r),c=s(a-f),m=0;for(let n=0;n<8;n++)m+=vo(o+(n&1),r+(n>>1&1),f+(n>>2))*(n&1?p:1-p)*(n&2?l:1-l)*(n&4?c:1-c);return m-.5},xt=[[7.72,.36,.026,.01],[7.98,.36,.03,.014],[8.16,.36,.026,.015],[8.34,.36,.034,.016],[8.52,.36,.028,.015],[8.7,.36,.036,.014],[8.86,.36,.03,.011],[8.975,.36,.03,.007],[9.012,.364,.03,.005],[9.04,.381,.03,.006],[9.062,.388,.03,.007],[9.105,.39,.032,.008],[9.143,.388,.032,.006],[9.158,.4,.034,.005],[9.17,.416,.036,.006],[9.205,.42,.04,.01],[9.234,.416,.044,.011],[9.249,.402,.05,.01],[9.258,.35,.06,.009],[9.266,.285,.05,.008],[9.266,.232,.024,.004],[9.256,dt,.012,0],[9.12,dt,.012,0]];function e0(e=!1){let t=e?2:5,a=e?2:3,o=e?xt.filter((m,n)=>![1,3,5,8,10,11,13,19].includes(n)):xt,r=4*(t+a),f=[],s=[],p=[];mo.forEach(([m,n],v)=>{let d=f.length/3,b=v?-.01:.012;o.forEach(([y,k,_,$],N)=>{for(let P=0;P<=r;P++){let V=Re(P%r/(t+a)),z=P%r%(t+a),C=k-_,I,B;if(z<t)I=k,B=-C+2*C*z/t;else{let O=(z-t)/a*fo/2;I=C+_*je(O),B=C+_*Ke(O)}let[H,i]=[[I,B],[-B,I],[-I,-B],[B,-I]][V],u=y>9.15,g=z>=t||z===0?.55:1,A=1+$*(1.5*Ye(H*3.1+7*v,y*2.3,i*3.1+5)+1*Ye(H*9+3,y*7,i*9+11*v))/k*g,T=u?(.008*H/k*(v?1:-1)+.005*i/k)*(k>.3?1:Math.max(0,(k-.215)/.085))*(y>9.2?1:.55)+(k>.25?.01*Ye(H*6,3+v,i*6)-.004:0):0,R=b*(u?-1.3:1);if(H*=A,i*=A,f.push(m+H*je(R)-i*Ke(R),y+T,n+i*je(R)+H*Ke(R)),s.push(.13+.37*v+(V%2?.22:0)+.24*B,.1+.4*(y-7.7)),!N||P===r)continue;let w=d+N*(r+1)+P;p.push(w-r-1,w,w+1,w-r-1,w+1,w-r)}})});let l=new ge;l.setAttribute("position",new ee(new Float32Array(f),3)),l.setAttribute("uv",new ee(new Float32Array(s),2)),l.setIndex(p),l.computeVertexNormals();let c=l.attributes.normal;for(let m=0;m<c.count;m+=r+1){let n=m,v=m+r,d=[c.getX(n)+c.getX(v),c.getY(n)+c.getY(v),c.getZ(n)+c.getZ(v)],b=Math.hypot(...d)||1;for(let y of[n,v])c.setXYZ(y,d[0]/b,d[1]/b,d[2]/b)}return l.setAttribute("color",new ee(new Uint8Array(c.count*4).fill(255),4,!0)),l.computeBoundingBox(),l.computeBoundingSphere(),l}var t0=`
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
`;var ht=[4.6655,-1.6345],xo=.857,ue=.099,ho=1.277;var q=[.19,1.071],Le={back:-7.812,face:-7.838,ledge:-7.861,iron:-7.866},yt=2.5*ue-.016,r0=e=>2.815+.011*Math.sin(6*e),a0=(e,t)=>[.0035*Math.sin((t*13+e)*4),.0045*Math.sin((t*13+e)*7)],E=e=>e.toFixed(4),n0=`
vec3 shutterPaint(vec3 c, vec3 p, vec3 n){
  if(p.z<${E(Le.ledge-3e-4)}) return c;
  float cx=p.x>1.5?${E(ht[0])}:${E(ht[1])}, left=p.x>cx?1.:-1., centre=cx+left*${E(xo)}, v=p.y-2.815-.011*sin(6.*centre), s_=(p.x-centre)*left;
  if(abs(s_)>${E(2.5*ue+8e-4)}||p.z<${E(Le.face-4e-4)}&&p.z>${E(Le.face-.0075)}&&v<.14) return c;
  bool batten=p.z<${E(Le.face-4e-4)}, ledge=batten&&min(abs(v-${E(q[0])}),abs(v-${E(q[1])}))<.0400;

  vec2 b0=vec2(-${E(2.5*ue-.04)},${E(q[0]+.0395)}), bd=normalize(vec2(${E(yt-.04)},${E(q[1]-.0395)})-b0), bq=vec2(s_,v)-b0;
  float at=(p.x-centre)/${E(ue)}+2.5, i=batten?9.+step(.6,v)+(ledge?0.:3.):floor(at), id=fract(sin(i*12.989+centre*7.31)*4375.85), id2=fract(id*37.7);
  vec2 g=ledge?vec2(p.x,p.y):batten?vec2(dot(bq,bd),dot(bq,vec2(-bd.y,bd.x))):vec2(p.y,p.x), s=vec2(.52,1.9), gx=dFdx(g), gy=dFdy(g); float px=max(length(dFdx(p)),length(dFdy(p)));
  vec4 t=textureGrad(uWoodTile,g*s+vec2(id*.71,id2),gx*s,gy*s); float hair=t.a-.5, fine=1.-smoothstep(.0012,.0050,px), k=px/.0195;

  c*=mix(vec3(.93,.98,1.04),vec3(1.07,1.03,.93),id);
  c*=mix(vec3(.86,.88,.92),vec3(1.06,1.05,1.02),woodCoat(t.r+.24*hair*fine,k,.52)); c*=mix(vec3(1.),vec3(.80,.85,.90),woodCoat(t.g+.24*hair*fine,k,.34)*.8); c*=mix(vec3(1.),vec3(1.20,1.19,1.12),woodCoat(t.b+.24*hair*fine,k,.22)*.75);
  c*=1.+.20*hair*fine;
  vec3 bare=mix(vec3(.335,.285,.215),vec3(.42,.345,.245),t.r)*(.92+.16*id2)*(1.+.55*hair*fine); bare=mix(bare,c,.36);
  float w=.0010+.8*px, nz=abs(.7654*n.x+.6436*n.z), arris=smoothstep(.10,.24,1.-nz)*(1.-smoothstep(.40,.62,1.-nz));
  c=mix(c,bare,arris*smoothstep(.30,.62,t.g)*(.45+.4*fine));
  if(batten){ float worn=ledge?.0015+.007*(t.g-.42)-min(${E(yt)}-abs(p.x-centre),.0395-abs(v-(v>.6?${E(q[1])}:${E(q[0])}))):.0010+.006*(t.g-.42)-(.036-abs(dot(bq,vec2(-bd.y,bd.x)))); return mix(c,bare,smoothstep(-w,w,worn)*.85); }
  float u=(fract(at)-.5)*${E(ue)}, foot=v, head=${E(ho)}-v, end_=min(foot,head), low=step(foot,head), deep_=mix(id,id2,low);

  float tongue=(.0025+.015*deep_*deep_)*(.65+.7*t.r)+.006*(t.a-.5)*fine-end_, edge_=.0485-abs(u), nick=.024*(t.b-.56)+.005*(id2-.5)-edge_, gone=max(tongue,nick);

  float free_=${E(2.5*ue)}-s_, grip=(.034+.026*(t.g-.5)+.012*(t.a-.5)*fine)-free_-.55*max(0.,abs(v-.70)-.11), turn=(.020+.014*(t.g-.5))-length(vec2(free_,max(0.,v-.06)))*.55;
  gone=max(gone,max(grip,turn)); c*=1.-.10*smoothstep(-.04,0.,max(grip,turn));
  c=mix(c,bare,smoothstep(-w,w,gone)); c*=1.-.30*fine*smoothstep(.0045,.0,abs(gone+.0030));

  c*=1.-.60*(1.-smoothstep(.0010,.0030+px,edge_))/(1.+px*180.); c*=1.+.20*smoothstep(.0012,.0,abs(edge_-.0065)-.0012)*step(px,.006)*step(u,0.);
  float under=min(v<${E(q[0])}?${E(q[0]-.0395)}-v:9.,v<${E(q[1])}?${E(q[1]-.0395)}-v:9.); c*=mix(vec3(1.),vec3(.55,.60,.72),step(0.,under)*smoothstep(w,-w,under-.016-.012*t.r));
  return abs(n.y)>.7?bare*.72:c; }
`;var yo={front:{a:.546,y:1.332,w:.104,tall:0},rear:{a:.55,y:1.332,w:.118,tall:.15}},c0=(e,t=yo[e.id])=>({at:[e.x[0]+t.a,e.y[0]+t.y+(t.tall?.04:0)],r:t.w,...t.tall?{foot:e.y[0]+t.y-t.tall}:{}});export{ht as a,xo as b,ue as c,ho as d,q as e,Le as f,yt as g,r0 as h,a0 as i,n0 as j,ko as k,Fe as l,Yt as m,Eo as n,To as o,qt as p,Do as q,Zt as r,$o as s,No as t,Ue as u,Ho as v,Fo as w,ut as x,so as y,Me as z,We as A,Xo as B,mo as C,Jo as D,e0 as E,t0 as F,yo as G,c0 as H};
