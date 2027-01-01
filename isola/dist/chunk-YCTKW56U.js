import{a as et}from"./chunk-KM4HZ4M6.js";import{b as me,i as de,m as $e}from"./chunk-Q3QU7X2A.js";import{i as fe,j as Oe}from"./chunk-KDEOCD3W.js";import{a as q,b as Je,f as be}from"./chunk-3U6JVE7L.js";import{Aa as w,B as We,Ca as ue,Cb as Ze,Ea as ge,Ga as Ve,Ha as Xe,Ia as ne,Rb as we,aa as je,f as Le,ia as Ke,oa as qe,sa as Ye,v as Be,w as Ue,xb as Qe}from"./chunk-JSTL4IB7.js";var mt="cebff489",dt="c1bb32b0",vt="afb5c3bd",xt="d3adeafc",{sin:ve,PI:ee,max:ke,min:te}=Math,ht=.875,G=(e,o)=>{let a=ve(e*127.1+o*311.7)*43758.5453;return a-Math.floor(a)},M=(e,o,a)=>{let t=te(1,ke(0,(a-e)/(o-e)));return t*t*(3-2*t)},yt=new w(10246718),gt=new w(8275504),Se=new w(3812391),wt=new w(9077624),bt=new w(7104095),St=new w(7027234),_t=new w(3421745),L=new w,tt=new w(3095094),ot=new w(4870732),ze=new w(5910042),kt=new w(9391912),Et=new w(5326650),At=new w(9144188),Mt=new w(7105122),rt=new w(5200428),at=new w(3946544),nt=new w(6968896),Ie=new w(8748138),Ne=new w(2892827),Tt=new w(4602667),Rt=new w(4608046),Dt=new w(10787462),Lt=new w(9325621),Bt=new w(7026215),Ot=new w(10904901),$t=new w(9071156),zt=new w(5928033),Pe={x:7.5,z:-7.782-.045-.3,tap:-ee/2-.44};function It(e,o,a,t){let n=G(t[0]*31+t[2]*7,t[1]*13),m=.5+.5*ve(o*2*ee*3+t[0]);switch(Math.round(e)){case 1:{let s=Math.floor(o*9+.5*G(t[0],2)),d=.5+.5*ke(0,Math.cos((o-ht)*2*ee))**1.4,f=.78-(.2+.34*G(s,7))*d,h=M(.2,.8,.5+.5*ve(o*2*ee*9+2.3*G(s,3)))*M(f,.9,a)*d;return L.copy(yt).lerp(gt,.35*n+.25*m*M(.1,.6,a)).lerp(Se,te(.94,.85*M(.88,.97,a)+.4*M(.58,.93,a)*(.5+.5*d)+.75*h*(.75+.25*n)))}case 2:return L.copy(Se).multiplyScalar(.55+.3*n);case 3:return L.copy(wt).lerp(bt,.45*n+.3*M(.6,1,a)).lerp(Se,.18*M(.75,1,a));case 4:{let s=te(1,a*(.7+.6*n));return L.copy(tt).lerp(ot,.25*n).lerp(ze,M(.15,.55,s)*.75).lerp(kt,M(.55,.95,s)*.5)}case 5:return L.copy(_t).lerp(Et,te(1,a)*(.6+.4*n)).lerp(ze,.25*n);case 7:return L.copy(At).lerp(Mt,.45*n+.35*M(.3,0,Math.abs(o-.5))).lerp(rt,.55*M(.82,1,a)*(.5+.5*n)+.3*M(.6,1,Math.abs(o-.5)*2)*n);case 8:return L.copy(at).lerp(St,.5*n);case 9:return L.copy($t).lerp(at,.45+.3*n).lerp(zt,.35*M(.4,1,n));case 21:{let s=Math.floor(o),d=o-s,f=Math.atan2(t[2]-Pe.z,t[0]-Pe.x),h=Math.abs((f-Pe.tap+3*ee)%(2*ee)-ee),S=a,r=M(.1,0,Math.min(d,1-d)),i=M(.18,.02,h)*M(.2,.02,S),v=M(.16,0,S)*(.6+.4*G(s,9)),b=M(-.2,.9,Math.sin(f)),x=[.07,.27,.76,.96].reduce((D,k)=>ke(D,S<k?M(.05,0,k-S):0),0);return L.copy(nt).lerp(Ie,ke(0,.22+.26*G(s,4)+.1*ve(d*9+s)-.25*b)).lerp(Tt,.45*x+.35*b*M(.5,0,S)).lerp(Rt,te(.85,.7*v+.75*i)).lerp(Ne,.72*r)}case 22:return L.copy(Dt).lerp(Ie,.4*G(Math.floor(o),5)).lerp(Ne,.25*n);case 23:{let s=Math.floor(a),d=.5+.5*ve(o*23+s*4.1+6*G(s,1));return L.copy(nt).lerp(Ie,.45+.25*d).lerp(Ne,.3*M(.82,1,Math.abs(o))+.1*n)}case 24:{let s=G(Math.floor(o),3),d=G(Math.floor(o),8);return L.copy(Lt).lerp(s<.5?Bt:Ot,Math.abs(s-.5)*1.3).lerp(rt,.3*M(.07,0,t[1])*d).lerp(Se,.1*n)}default:return L.copy(tt).lerp(ot,.2*n).lerp(ze,te(1,a+.3*n)*.55)}}function Nt(e){let o=e.reduce((r,i)=>r+i.pos.length/3,0),a=new Float32Array(o*3),t=new Float32Array(o*3),n=new(o<65536?Uint16Array:Uint32Array)(e.reduce((r,i)=>r+i.index.length,0)),m=new Float32Array(o*3),s=0,d=0;for(let r of e){a.set(r.pos,s*3),t.set(r.made,s*3);for(let i=0;i<r.index.length;i++)n[d+i]=r.index[i]+s;s+=r.pos.length/3,d+=r.index.length}for(let r=0;r<o;r++){let i=It(t[r*3+2],t[r*3],t[r*3+1],[a[r*3],a[r*3+1],a[r*3+2]]);m.set([i.r,i.g,i.b],r*3)}let f=new Xe;f.setAttribute("position",new ge(a,3)),f.setAttribute("color",new ge(m,3)),f.setIndex(new ge(n,1)),f.computeVertexNormals();let h=f.attributes.normal.array,S=new w(7305072);for(let r=0;r<o;r++)if(Math.round(t[r*3+2])===4&&a[r*3+1]>4.1){let i=te(1,.5*Math.max(0,-h[r*3+1])+.55*Math.abs(h[r*3]));i>0&&(L.setRGB(m[r*3],m[r*3+1],m[r*3+2]).lerp(S,.65*i),m.set([L.r,L.g,L.b],r*3))}return f.computeBoundingBox(),f.computeBoundingSphere(),f}var _e=.15,Pt=.25,Ht=e=>me&&e.min.z<-7.3&&(e.min.x+e.max.x)/2>$e[1]&&(e.min.x+e.max.x)/2<$e[2];function mo(e){e.boundingBox||e.computeBoundingBox();let o=e.boundingBox,a=o.max.z-o.min.z<o.max.x-o.min.x,t=a?o.min.z:o.min.x,n=a?t>-3.52?de.front+_e:de.back-(Ht(o)?Pt:_e):t>1.47?de.east+_e:de.west-_e;return a?e.translate(0,0,n-t):e.translate(n-t,0,0),e.computeBoundingBox(),e.computeBoundingSphere(),n-t}var He={value:null},Ct=null;function Ft(e="./interior/",o=mt,a=xt,t=dt,n=vt){return Ct??=(async()=>{let{MeshoptDecoder:m}=await q(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the outside's reader"),s=typeof WebAssembly=="object"&&m.supported?m:(await q(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the outside's reader")).MeshoptDecoder,d=(x,D)=>fetch(e+x+"?v="+D).then(k=>{if(!k.ok)throw new Error(x+" "+k.status);return k.arrayBuffer()}),f=q(()=>d("outside-wood.bin",a),"the outside's joinery",3).catch(x=>(console.warn("the boxes and shutters are the code's own:",x),null)),h=q(()=>d("outside-lamp.bin",t),"the doors' lanterns",3).catch(x=>(console.warn("the lanterns are the code's own:",x),null)),S=q(()=>d("outside-gable.bin",n),"the butt",3).catch(x=>(console.warn("the butt is not laid:",x),null)),r=await q(()=>d("outside.bin",o),"the outside's pieces"),i=await f,v=await h,b=await S;return await s.ready,He.value={...fe(s,r),...i?fe(s,i):{},...v?fe(s,v):{},...b?fe(s,b):{}}})().catch(m=>(console.warn("the outside's made pieces are not laid:",m),null))}var xo=(e,o=me)=>o&&e===2?"casing_dormer":`casing_${e}`;function ho(e,o,a){return Ft().then(t=>{if(!t)return[];let n=new ue({vertexColors:!0,name:"the outside made"});o(n);let m=["pots","gutter",me?"gutter_stops":"gutter_span","brackets","hopper","pipe","butt","stand"].map(d=>t[a?d:d+"_far"]||t[d]).filter(Boolean),s=new ne(Nt(m),n);return s.name="IQ_made_outside",s.castShadow=s.receiveShadow=!0,s.matrixAutoUpdate=!1,s.userData.houseWarp=!0,e.add(s),[s]})}var se=[2.377,1.745,-8.098],ce=[1.119,1.435,.978],Gt={value:0},Ee=e=>e.toFixed(3),go=`
uniform float uLanternOn;
vec3 porchLightAt(vec3 lamp,vec3 p,vec3 n,float away){
  vec3 to=lamp-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away))*uLanternOn;
}
vec3 porchLight(vec3 p,vec3 n,float away){ return porchLightAt(vec3(${se.map(Ee).join(",")}),p,n,away); }
vec3 frontLight(vec3 p,vec3 n,float away){ return porchLightAt(vec3(${ce.map(Ee).join(",")}),p,n,away); }
vec3 lampAt(float front){ return front>.5?vec3(${ce.map(Ee).join(",")}):vec3(${se.map(Ee).join(",")}); }
`;var{sin:C,cos:z,PI:X,min:Ut}=Math,Wt=2*X,u=.235,Ce=.1,jt={front:{x:ce[0],y:ce[1]-Ce,z:ce[2],wall:.76},rear:{x:se[0],y:se[1]-Ce,z:se[2],wall:-7.785}};function Kt(e,{x:o,y:a,z:t,wall:n},m,s,d){let f=He.value,h=s?"":"_far",S=f?.["lantern"+h],r=f?.[`lantern_arm_${d}${h}`];if(!S||!r)return!1;let i=e.index.length;if(e.id=80,Oe(S,([v,b,x])=>[o+v,a+b,t+m*x],e.put,e.index),e.id=87,Oe(r,([v,b,x])=>[o+v,a+b,n+m*x],e.put,e.index),m<0)for(let v=i;v<e.index.length;v+=3){let b=e.index[v+1];e.index[v+1]=e.index[v+2],e.index[v+2]=b}return!0}function ko(e,o,a,t){if(Kt(e,o,a,t,o===jt.front?"front":"rear"))return;let{x:n,y:m,z:s}=o,d=Math.abs(o.z-o.wall),f={iron:3,dark:7,lamp:8,copper:9},h=(c,l,y)=>[n+c,m+l,o.wall+a*y],S=c=>c.map(l=>h(...l)),r=(c,l)=>{let y=e.index.length,E=[],T=e.put;e.put=(g,...O)=>{let A=T(g,...O);return E[A]=g,A},l(),e.put=T;let B=0;for(let g=y;g<e.index.length;g+=3){let[O,A,R]=[0,1,2].map(F=>E[e.index[g+F]].map((ae,p)=>ae-c[p]));B+=O[0]*(A[1]*R[2]-A[2]*R[1])+O[1]*(A[2]*R[0]-A[0]*R[2])+O[2]*(A[0]*R[1]-A[1]*R[0])}if(B<0)for(let g=y;g<e.index.length;g+=3){let O=e.index[g+1];e.index[g+1]=e.index[g+2],e.index[g+2]=O}},i=(c,l,y=!1)=>r([n,m+(c[0][0]+c.at(-1)[0])/2,s],()=>{for(let E=0;E<6;E++)e.net(c.length-1,1,(T,B,g,O)=>{let A=(E+g)*X/3,[R,F]=c[O];e.put([n+F*z(A),m+R,s+F*C(A)],y?T*2-1:F*T,y?R/u:R,l)})}),v=(c,l,y)=>r([n,m+c[0][0],s],()=>e.turned([n,m,s],[0,1,0],c,l,y)),b=c=>.074+.029*c/u;e.id=80,i([[0,b(0)-.004],[u,b(u)-.004]],f.lamp,!0),e.id=81,i(t?[[-.05,.01],[-.046,.03],[-.031,.05],[-.017,.08],[-.007,.087],[.003,.087],[.004,.066]]:[[-.05,.01],[-.017,.08],[.003,.087],[.004,.066]],f.iron),t&&v([[-.086,0],[-.083,.0065],[-.075,.0098],[-.067,.0065],[-.062,.005],[-.05,.014]],f.iron,9);for(let c=0;c<6;c++){let l=c*X/3,y=E=>[n+b(E)*z(l),m+E,s+b(E)*C(l)];r([n+.09*z(l),m+u/2,s+.09*C(l)],()=>e.cord([y(-.004),y(u+.002)],t?.0066:.006,f.iron,t?6:3,null,[z(l),0,C(l)]))}if(t){let c=u*.7,l=b(c);i([[c-.0042,l-.01],[c-.0042,l+.0022],[c+.0042,l+.0028],[c+.0042,l-.01]],f.iron)}if(i([[u-.005,.092],[u-.005,.112],[u+.01,.112]],f.iron),e.id=82,i(t?[[u+.012,.1],[u+.004,.134],[u+.01,.135],[u+.023,.113],[u+.041,.083],[u+.06,.057],[u+.08,.043],[u+.082,.02]]:[[u+.004,.134],[u+.041,.083],[u+.08,.043]],f.copper),e.id=83,v([[u+.076,.03],[u+.108,.03]],f.dark,t?10:6),t)for(let c=0;c<6;c++){let l=(c+.5)*X/3,y=.034;r([n+y*z(l),m+u+.09,s+y*C(l)],()=>e.cord([[n+y*z(l),m+u+.074,s+y*C(l)],[n+y*z(l),m+u+.108,s+y*C(l)]],.005,f.copper,4,null,[z(l),0,C(l)]))}e.id=84,i([[u+.104,.03],[u+.102,.053],[u+.107,.054],[u+.12,.035],[u+.133,.015],[u+.139,.008]],f.copper),t&&v([[u+.134,.008],[u+.141,.0125],[u+.149,.0125],[u+.156,.006],[u+.158,.004],[u+.16,0]],f.copper,10),e.id=85;let x=u+.222,D=(c,l,y)=>Array.from({length:t?15:7},(E,T,B=t?14:6)=>{let g=T/B*Wt;return[n+(y?c*z(g):0),l+c*C(g),s+(y?0:c*z(g))]});r([n,m+u+.172,s],()=>e.cord(D(.0165,m+u+.173,!0),.0032,f.iron,t?6:3,null,[0,.01,1])),t&&r([n,m+u+.2,s],()=>e.cord(D(.015,m+u+.2005,!1),.0032,f.iron,6,null,[1,.01,0]));let k=x-.07,$=[[-.15,8e-4],[-.141,.0085],[-.126,.0165],[-.11,.015],[-.098,.0085],[-.09,.01],[-.078,.0205],[.078,.0205],[.09,.01],[.098,.0085],[.11,.015],[.126,.0165],[.141,.0085],[.15,8e-4]],I=t?$:[$[0],$[2],$[4],$[6],$[7],$[9],$[11],$[13]];if(e.id=86,r(h(0,k,-.004),()=>{for(let c=0;c<(t?4:1);c++)e.net(I.length-1,1,(l,y,E,T)=>{let[B,g]=I[T],O=Ut(.004,g*.45),A=.0085,R=t?[[-g,-.004],[-g+O,A],[0,A+(Math.abs(B)>.1?.0034:6e-4)],[g-O,A],[g,-.004]][c+E]:[E?g:-g,A];e.put(h(R[0],k+B,R[1]),R[0],B,f.iron)})}),t)for(let c of[-.05,.05]){let l=h(0,k+c,.008);r(l,()=>e.turned(l,[0,0,a],[[0,.0098],[.002,.0098],[.0025,.008],[.0062,.007],[.0085,.004],[.0092,0]],f.copper,9))}let oe=(c,l,y,E,T,B,g)=>Array.from({length:g+1},(O,A)=>{let R=A/g,F=T+B*R,ae=y+(E-y)*R**.8;return[0,l+ae*C(F),c+ae*z(F)]}),re=(c,l)=>{let y=S(c),E=y[y.length>>1];r(E,()=>e.cord(y,l,f.iron,t?6:3,t?T=>1+.1*z(4*T):null,[1,0,0]))};e.id=87,re([[0,x,.004],[0,x,d*.5],[0,x,d-.004],...oe(d+.004,x+.031,.031,.007,-X/2,t?8.4:5,t?22:6)],c=>.0078-.0036*c);let W=.02,Y=x-.15,Q=d*.66-W,N=.137,pe=Array.from({length:t?11:4},(c,l,y=t?10:3)=>{let E=l/y*X/2;return[0,Y+N*C(E),W+Q*(1-z(E))]});if(re([...oe(W+.021,Y,.021,.005,X,t?7.2:4,t?16:4).reverse(),...pe.slice(1),...oe(W+Q,Y+N-.02,.02,.005,X/2,t?-7:-4,t?16:4).slice(1)],c=>.0068-.003*Math.abs(2*c-1)),t){let c=h(0,x-.006,W+Q*.93);r(c,()=>e.turned(h(0,x-.0185,W+Q*.93),[0,1,0],[[0,.0095],[.003,.0112],[.024,.0112],[.027,.0095]],f.copper,8))}}var xe=e=>e.toFixed(4),Eo=`
vec3 lampGlass(vec3 p,vec4 m,vec3 n,vec3 e,float px){
  vec3 q=vec3(uDoorAt.xy+p.xy-uDoorLamp.xy,p.z-(uDoorLamp.z-uDoorAt.z)*uDoorAt.w); float u=m.x,v=m.y,sunny=step(0.,uDoorAt.w), facet=floor(atan(n.z,n.x)*.955+3.);

  vec2 lean=.0022*vec2(sin(v*6.+facet*2.1)+.4*sin(v*13.+u*2.),sin(u*3.+facet*1.7)*.8);
  vec3 s=q+vec3(lean.x*n.z,lean.y,-lean.x*n.x), eye=e;
  vec3 cup=s-eye*(dot(s.xz,eye.xz)/max(.03,dot(eye.xz,eye.xz))), back=2.*cup-s;
  float r=length(cup.xz), aa=px*.8;
  vec2 fl=vec2(r,cup.y-${xe(Ce+.004)}); float tall=fl.y>0.?.36:.95; float flame=length(vec2(fl.x*(1.+13.*max(0.,fl.y)),fl.y*tall));
  float halo=exp(-15.*length(vec2(fl.x,fl.y*.66))), core=exp(-34.*length(vec2(fl.x,fl.y*.80))), on=uLanternOn;



  vec3 c=mix(mix(vec3(.105,.085,.070),vec3(.150,.120,.090),clamp(.6*halo,0.,1.)),mix(mix(vec3(.085,.026,.006),vec3(.30,.115,.024),clamp(1.5*halo*halo,0.,1.)),vec3(.98,.62,.24),clamp(1.3*core*core,0.,1.))*mix(.62,.86,smoothstep(.95,.35,v)),on);
  c*=.90+.20*drNoise(vec2(u*2.+facet*3.,v*5.));

  float g=mod(atan(back.z,back.x)+.5236,1.0472)-.5236, post=length(back.xz)*abs(sin(g)), rail=abs(back.y-${xe(u*.7)});
  float inside=smoothstep(.0,.006,back.y)*smoothstep(${xe(u)},${xe(u-.006)},back.y);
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

  float edge=min((1.-abs(u))*.042,min(v,1.-v)*${xe(u)});
  return c*mix(.42,1.,smoothstep(.0045,.0150,edge));
}
`;var Fe=`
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
`;var qt=e=>fetch(e).then(o=>o.ok?o.arrayBuffer():null).catch(()=>null),st=(e,o)=>q(async()=>{let a=await fetch(`./${e}?v=${o}`);if(!a.ok)throw new Error(`${e} ${a.status}`);return a.arrayBuffer()},e,Je).catch(()=>null),Do=e=>({crown:st("crown.bin",e),foot:st("tree-foot.bin",e)}),Lo=()=>[fetch("./basis/basis_transcoder.js").then(e=>e.ok?e.text():null).catch(()=>null),qt("./basis/basis_transcoder.wasm")];function ct(e,o){let a=!1,t=null,n=be(new we,(e?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+o,"the sky",()=>{a=!0,t?.(n)});return{map:n,phone:e,here(m){a?m(n):t=m}}}var he={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var Vt=1.5,it=[378,137],lt=[.85,.15],Xt=2.35,Qt=[150,118,176],Zt=[31,47,71],Ae=e=>e.toFixed(5),Jt="float skyRate(float v){ float r = "+Ae(he.rateStops[0][1])+`;
`+he.rateStops.slice(1).map(([e,o],a)=>{let[t]=he.rateStops[a];return` r = mix(r, ${Ae(o)}, clamp((v - ${Ae(t)}) / ${Ae(e-t)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,eo=`uniform float uSkyShift, uSkyNear;
`+Jt+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,Me=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],pt=e=>`vec3(${[e>>16,e>>8&255,e&255].map(o=>o.toFixed(1)).join(",")})`,to=[[44,.84,.2,1.15,.52,.105,.62],[-70,.76,-.16,-1.25,.46,.095,.5],[168,.84,.18,1.2,.44,.09,.5]],ie=e=>e.toFixed(4),oo=to.map(([e,o,a,t,n,m,s])=>{let d=e*Math.PI/180,f=[Math.cos(d),Math.sin(d)],h=Math.abs(t),S=Math.sign(t),r=[Math.cos(d+a),Math.sin(d+a)];return{at:[f[0]*o-S*r[0]*h,f[1]*o-S*r[1]*h],R:h,out:r.map(i=>i*S),half:n/h,wide:m,strong:s}}),ro=`uniform sampler2D uAirTile; uniform float uAirDrift; varying vec3 vDomeDirection;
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
${oo.map(e=>`    wisp(p, vec2(${e.at.map(ie)}), ${ie(e.R)}, vec2(${e.out.map(ie)}), ${ie(e.half)}, ${ie(e.wide)}, ${ie(e.strong)}, body, on);`).join(`
`)}
    tone = mix(tone, (textureLod(uAirTile, p * .19 + vec2(.13 + uAirDrift, .37), 4.).g - .5) * 1.1 * vec3(.30, .17, .10), over);
    ice = mix(ice, body * (.55 + .80 * smoothstep(.25, .80, textureLod(uAirTile, on + vec2(uAirDrift * 1.7, .44), 1.5).g)), over);
  }
  c *= 1. + tone;
  return c + ice * mix(vec3(62., 62., 46.), vec3(96., 76., 48.), sun);
}
`,ao=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${pt(Me[0][1])};
  ${Me.slice(1).map(([e,o],a)=>`c = mix(c, ${pt(o)}, clamp((t - ${Me[a][0].toFixed(2)}) / ${(e-Me[a][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,Te=[.16,.72],Ge=(()=>{let o=1867.5*Math.tan(-12.196*Math.PI/180);return{r:2500,foot:o,high:2500*.747*Math.tan(28.74*Math.PI/180)-o,shore:.717,drawn:1.22}})(),ye={y:680,far:300,high:60};function no(e,o,a){let t=Array.from(e.index.array),n=e.attributes.position,m=[],s=[],d=Object.fromEntries(Object.entries(e.attributes).map(([r,i])=>[r,Array.from(i.array)])),f=new Map,h=(r,i)=>{r>i&&([r,i]=[i,r]);let v=r+"|"+i;if(!f.has(v)){let b=(ye.y-n.getY(r))/(n.getY(i)-n.getY(r));for(let[x,{itemSize:D}]of Object.entries(e.attributes))for(let k=0;k<D;k++)d[x].push(d[x][r*D+k]+(d[x][i*D+k]-d[x][r*D+k])*b);f.set(v,d.position.length/3-1)}return f.get(v)},S=(r,i)=>{for(let v=2;v<r.length;v++)i.push(r[0],r[v-1],r[v])};for(let r=o-a;r<o;r+=3){let i=[],v=[];for(let b=0;b<3;b++){let x=t[r+b],D=t[r+(b+1)%3],k=n.getY(x)>ye.y;if((k?i:v).push(x),k!==n.getY(D)>ye.y){let $=h(x,D);i.push($),v.push($)}}S(i,m),S(v,s)}for(let[r,i]of Object.entries(e.attributes))e.setAttribute(r,new Ve(d[r],i.itemSize));return e.setIndex([...t.slice(0,o-a),...m,...t.slice(o+2*a),...t.slice(o+a,o+2*a),...t.slice(o,o+a),...s]),s.length}function Co({scene:e,build:o,plate:a=null,phone:t=!1,halve:n,visibleSun:m,visibleSunOn:s,billow:d=!0,still:f=!1}){let h=new ne(new Ze(2900,48,32),new ue({side:Le,fog:!1,depthWrite:!1}));h.material.defines={USE_UV:""};let S={value:0};h.material.onBeforeCompile=p=>{p.uniforms.uAirTile=et.air,p.uniforms.uAirDrift=S,p.uniforms.uVisibleSun=m,p.uniforms.uVisibleSunOn=s,p.vertexShader=`varying vec3 vDomeDirection;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),p.fragmentShader=Fe+ro+ao+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = paintedSun(vDomeDirection, domeBlue(1.0 - vUv.y, gl_FragCoord.xy), 0.);`)},h.material.customProgramCacheKey=()=>"sky-dome",h.renderOrder=2,e.add(h);let r=p=>{n&&!t&&n(p),c.visible=!0},i=a?.phone===t?a:ct(t,o),v=i.map;t&&(v.userData.halved=!0),v.colorSpace=je,v.wrapS=Be;let b={value:0},x={value:0},D={value:new qe},k={value:0},$={value:new Ye},I=null;d&&(I=be(new we,"./sky_billow.png?v="+o,"the clouds' slow life"),I.wrapS=Be,I.wrapT=Ue,I.minFilter=We,I.generateMipmaps=!1);let oe=Ge.r,re=Ge.high,W=p=>new ue({map:v,side:Le,fog:!1,depthWrite:!1,transparent:p}),Y=W(!0),Q=W(!1);Y.onBeforeCompile=Q.onBeforeCompile=p=>{p.uniforms.uVisibleSun=m,p.uniforms.uVisibleSunOn=s,p.uniforms.uSkyShift=b,p.uniforms.uSkyNear=x,p.uniforms.uSkyHeads=D,I&&(p.uniforms.uSkyBillow=$,p.uniforms.uSkyBillowMap={value:I}),p.vertexShader=`varying vec3 vSkyDirection;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),p.fragmentShader=Fe+`varying vec3 vSkyDirection; uniform vec4 uSkyHeads;
`+eo+(I?`#define SKY_BILLOW
uniform vec3 uSkyBillow; uniform sampler2D uSkyBillowMap;
`:"")+p.fragmentShader,p.fragmentShader=p.fragmentShader.replace("#include <map_fragment>",`{ float hv = 0.717; float v = vMapUv.y;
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
         diffuseColor *= sampledDiffuseColor; }`),p.fragmentShader=p.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(${Te[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${Te[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let N=new ne(new Qe(oe,oe,re,96,3,!0),Y),pe=N.geometry,c=new ne(pe.clone(),Q);for(let p of[pe,c.geometry]){let{position:Z,uv:P}=p.attributes,H=97,V=[];[Te[1],Te[0]].forEach((J,j)=>{for(let K=(j+1)*H;K<(j+2)*H;K++)Z.setY(K,(J-.5)*re),P.setY(K,J)});for(let J of p===pe?[0,2]:[1])for(let j=0;j<H-1;j++){let K=J*H+j,De=K+H;V.push(K,De,K+1,De,De+1,K+1)}p.setIndex(V)}c.renderOrder=3,c.visible=!!v.version,N.add(c),i.here(r),N.position.y=Ge.foot+re/2,N.renderOrder=-2,N.onBeforeRender=c.onBeforeRender=(p,Z,P)=>{let H=P.matrixWorld.elements;x.value=1-Ke.smoothstep(Math.hypot(H[12]-14,H[14]),45,100)},e.add(N);let l=h.geometry.parameters.widthSegments*6,y=13.5*l,E=no(h.geometry,y,l);h.material.onBeforeRender=(p,Z,P,H)=>{let V=P.matrixWorld.elements,J=0;if(v.version&&N.visible&&Y.visible&&Y.opacity===1&&N.layers.test(P.layers)&&P.isPerspectiveCamera&&P.near<5&&V[12]**2+V[14]**2<ye.far**2&&V[13]>-100&&V[13]<ye.high){let j=P.projectionMatrix.elements;J=V[13]<0||j[2]||j[6]?l+E:2*l+E}H.setDrawRange(0,H.index.count-J)};let T=0,B=Math.PI*2,g=Xt*he.billowPeak/Math.sqrt(1.5);function O(p){T=p;let Z=lt[0]*Math.sin(B*T/it[0])+lt[1]*Math.sin(B*T/it[1]);b.value=Vt/360*Z,S.value=T/9e3,$.value.set(...Zt.map(P=>g*Math.sin(B*T/P)))}let A=!1,R=0;function F(p){if(!k.value){D.value.w=R=0;return}R+=p,D.value.set(...Qt.map(Z=>k.value*.095*(.5-.5*Math.cos(B*R/Z))),k.value)}function ae(p){f||(A||O(T+p),F(p))}return{hold(p){A=p},airDrift:S,panoTex:v,billowTex:I,dome:h,band:N,mid:c,shift:b,near:x,grown:k,update:ae,setTime:O,get t(){return T},set still(p){f=p}}}var ut=[4.6655,-1.6345],so=.857,le=.099,co=1.277;var U=[.19,1.071],Re={back:-7.812,face:-7.838,ledge:-7.861,iron:-7.866},ft=2.5*le-.016,Go=e=>2.815+.011*Math.sin(6*e),Uo=(e,o)=>[.0035*Math.sin((o*13+e)*4),.0045*Math.sin((o*13+e)*7)],_=e=>e.toFixed(4),Wo=`
vec3 shutterPaint(vec3 c, vec3 p, vec3 n){
  if(p.z<${_(Re.ledge-3e-4)}) return c;
  float cx=p.x>1.5?${_(ut[0])}:${_(ut[1])}, left=p.x>cx?1.:-1., centre=cx+left*${_(so)}, v=p.y-2.815-.011*sin(6.*centre), s_=(p.x-centre)*left;
  if(abs(s_)>${_(2.5*le+8e-4)}||p.z<${_(Re.face-4e-4)}&&p.z>${_(Re.face-.0075)}&&v<.14) return c;
  bool batten=p.z<${_(Re.face-4e-4)}, ledge=batten&&min(abs(v-${_(U[0])}),abs(v-${_(U[1])}))<.0400;

  vec2 b0=vec2(-${_(2.5*le-.04)},${_(U[0]+.0395)}), bd=normalize(vec2(${_(ft-.04)},${_(U[1]-.0395)})-b0), bq=vec2(s_,v)-b0;
  float at=(p.x-centre)/${_(le)}+2.5, i=batten?9.+step(.6,v)+(ledge?0.:3.):floor(at), id=fract(sin(i*12.989+centre*7.31)*4375.85), id2=fract(id*37.7);
  vec2 g=ledge?vec2(p.x,p.y):batten?vec2(dot(bq,bd),dot(bq,vec2(-bd.y,bd.x))):vec2(p.y,p.x), s=vec2(.52,1.9), gx=dFdx(g), gy=dFdy(g); float px=max(length(dFdx(p)),length(dFdy(p)));
  vec4 t=textureGrad(uWoodTile,g*s+vec2(id*.71,id2),gx*s,gy*s); float hair=t.a-.5, fine=1.-smoothstep(.0012,.0050,px), k=px/.0195;

  c*=mix(vec3(.93,.98,1.04),vec3(1.07,1.03,.93),id);
  c*=mix(vec3(.86,.88,.92),vec3(1.06,1.05,1.02),woodCoat(t.r+.24*hair*fine,k,.52)); c*=mix(vec3(1.),vec3(.80,.85,.90),woodCoat(t.g+.24*hair*fine,k,.34)*.8); c*=mix(vec3(1.),vec3(1.20,1.19,1.12),woodCoat(t.b+.24*hair*fine,k,.22)*.75);
  c*=1.+.20*hair*fine;
  vec3 bare=mix(vec3(.335,.285,.215),vec3(.42,.345,.245),t.r)*(.92+.16*id2)*(1.+.55*hair*fine); bare=mix(bare,c,.36);
  float w=.0010+.8*px, nz=abs(.7654*n.x+.6436*n.z), arris=smoothstep(.10,.24,1.-nz)*(1.-smoothstep(.40,.62,1.-nz));
  c=mix(c,bare,arris*smoothstep(.30,.62,t.g)*(.45+.4*fine));
  if(batten){ float worn=ledge?.0015+.007*(t.g-.42)-min(${_(ft)}-abs(p.x-centre),.0395-abs(v-(v>.6?${_(U[1])}:${_(U[0])}))):.0010+.006*(t.g-.42)-(.036-abs(dot(bq,vec2(-bd.y,bd.x)))); return mix(c,bare,smoothstep(-w,w,worn)*.85); }
  float u=(fract(at)-.5)*${_(le)}, foot=v, head=${_(co)}-v, end_=min(foot,head), low=step(foot,head), deep_=mix(id,id2,low);

  float tongue=(.0025+.015*deep_*deep_)*(.65+.7*t.r)+.006*(t.a-.5)*fine-end_, edge_=.0485-abs(u), nick=.024*(t.b-.56)+.005*(id2-.5)-edge_, gone=max(tongue,nick);

  float free_=${_(2.5*le)}-s_, grip=(.034+.026*(t.g-.5)+.012*(t.a-.5)*fine)-free_-.55*max(0.,abs(v-.70)-.11), turn=(.020+.014*(t.g-.5))-length(vec2(free_,max(0.,v-.06)))*.55;
  gone=max(gone,max(grip,turn)); c*=1.-.10*smoothstep(-.04,0.,max(grip,turn));
  c=mix(c,bare,smoothstep(-w,w,gone)); c*=1.-.30*fine*smoothstep(.0045,.0,abs(gone+.0030));

  c*=1.-.60*(1.-smoothstep(.0010,.0030+px,edge_))/(1.+px*180.); c*=1.+.20*smoothstep(.0012,.0,abs(edge_-.0065)-.0012)*step(px,.006)*step(u,0.);
  float under=min(v<${_(U[0])}?${_(U[0]-.0395)}-v:9.,v<${_(U[1])}?${_(U[1]-.0395)}-v:9.); c*=mix(vec3(1.),vec3(.55,.60,.72),step(0.,under)*smoothstep(w,-w,under-.016-.012*t.r));
  return abs(n.y)>.7?bare*.72:c; }
`;export{ut as a,so as b,le as c,co as d,U as e,Re as f,ft as g,Go as h,Uo as i,Wo as j,mo as k,He as l,Ft as m,xo as n,ho as o,Gt as p,go as q,jt as r,ko as s,Eo as t,Fe as u,Do as v,Lo as w,ct as x,eo as y,Me as z,Ge as A,Co as B};
