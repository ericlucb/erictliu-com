import{a as et}from"./chunk-KM4HZ4M6.js";import{b as me,j as de,n as $e}from"./chunk-AB4444TX.js";import{i as fe,j as Oe}from"./chunk-KDEOCD3W.js";import{a as Y,b as Je,f as be}from"./chunk-3U6JVE7L.js";import{Aa as w,B as We,Ca as ue,Cb as Ze,Ea as ge,Ga as Ve,Ha as Xe,Ia as ne,Rb as we,aa as je,f as Le,ia as Ke,oa as Ye,sa as qe,v as Be,w as Ue,xb as Qe}from"./chunk-JSTL4IB7.js";var dt="bbe22685",vt="c1bb32b0",xt="afb5c3bd",ht="d3adeafc",{sin:ve,PI:ee,max:_e,min:te}=Math,yt=.875,C=(e,r)=>{let a=ve(e*127.1+r*311.7)*43758.5453;return a-Math.floor(a)},E=(e,r,a)=>{let o=te(1,_e(0,(a-e)/(r-e)));return o*o*(3-2*o)},gt=new w(10246718),wt=new w(11233868),tt=new w(1511951),bt=new w(8275504),Ie=new w(3812391),St=new w(9077624),_t=new w(7104095),kt=new w(7027234),Et=new w(3421745),R=new w,ot=new w(3095094),rt=new w(4870732),ke=new w(5910042),Mt=new w(9391912),At=new w(5326650),Tt=new w(9144188),Rt=new w(7105122),at=new w(5200428),nt=new w(3946544),st=new w(6968896),ze=new w(8748138),Ne=new w(2892827),Dt=new w(4602667),Lt=new w(4608046),Bt=new w(10787462),Ot=new w(9325621),$t=new w(7026215),It=new w(10904901),zt=new w(9071156),Nt=new w(5928033),Pe={x:7.5,z:-7.782-.045-.3,tap:-ee/2-.44};function Pt(e,r,a,o){let n=C(o[0]*31+o[2]*7,o[1]*13),u=.5+.5*ve(r*2*ee*3+o[0]);switch(Math.round(e)){case 1:{let c=Math.floor(r*9+.5*C(o[0],2)),p=.5+.5*_e(0,Math.cos((r-yt)*2*ee))**1.4,l=.78-(.2+.34*C(c,7))*p,g=E(.2,.8,.5+.5*ve(r*2*ee*9+2.3*C(c,3)))*E(l,.9,a)*p,k=E(.6,.9,a+.07*(C(c,11)-.5)+.04*(n-.5))*(.5+.42*p),i=E(.87,.9,a);return R.copy(o[0]<0?wt:gt).lerp(bt,.35*n+.25*u*E(.1,.6,a)).lerp(Ie,te(.92,.78*k+.75*g*(.75+.25*n))),R.lerp(tt,.94*i)}case 2:return R.copy(tt).multiplyScalar(.75+.25*n);case 3:return R.copy(St).lerp(_t,.45*n+.3*E(.6,1,a)).lerp(Ie,.18*E(.75,1,a));case 4:{let c=te(1,a*(.7+.6*n));return R.copy(ot).lerp(rt,.25*n).lerp(ke,E(.15,.55,c)*.75).lerp(Mt,E(.55,.95,c)*.5)}case 5:return R.copy(Et).lerp(At,te(1,a)*(.6+.4*n)).lerp(ke,.25*n);case 7:return R.copy(Tt).lerp(Rt,.45*n+.35*E(.3,0,Math.abs(r-.5))).lerp(at,.55*E(.82,1,a)*(.5+.5*n)+.3*E(.6,1,Math.abs(r-.5)*2)*n);case 8:return R.copy(nt).lerp(kt,.5*n);case 9:return R.copy(zt).lerp(nt,.45+.3*n).lerp(Nt,.35*E(.4,1,n));case 21:{let c=Math.floor(r),p=r-c,l=Math.atan2(o[2]-Pe.z,o[0]-Pe.x),g=Math.abs((l-Pe.tap+3*ee)%(2*ee)-ee),k=a,i=E(.1,0,Math.min(p,1-p)),y=E(.18,.02,g)*E(.2,.02,k),v=E(.16,0,k)*(.6+.4*C(c,9)),_=E(-.2,.9,Math.sin(l)),t=[.07,.27,.76,.96].reduce((x,h)=>_e(x,k<h?E(.05,0,h-k):0),0);return R.copy(st).lerp(ze,_e(0,.22+.26*C(c,4)+.1*ve(p*9+c)-.25*_)).lerp(Dt,.45*t+.35*_*E(.5,0,k)).lerp(Lt,te(.85,.7*v+.75*y)).lerp(Ne,.72*i)}case 22:return R.copy(Bt).lerp(ze,.4*C(Math.floor(r),5)).lerp(Ne,.25*n);case 23:{let c=Math.floor(a),p=.5+.5*ve(r*23+c*4.1+6*C(c,1));return R.copy(st).lerp(ze,.45+.25*p).lerp(Ne,.3*E(.82,1,Math.abs(r))+.1*n)}case 24:{let c=C(Math.floor(r),3),p=C(Math.floor(r),8);return R.copy(Ot).lerp(c<.5?$t:It,Math.abs(c-.5)*1.3).lerp(at,.3*E(.07,0,o[1])*p).lerp(Ie,.1*n)}default:return R.copy(ot).lerp(rt,.2*n).lerp(ke,te(1,a+.3*n)*.55)}}function Ht(e){let r=e.reduce((t,x)=>t+x.pos.length/3,0),a=new Float32Array(r*3),o=new Float32Array(r*3),n=new(r<65536?Uint16Array:Uint32Array)(e.reduce((t,x)=>t+x.index.length,0)),u=new Float32Array(r*3),c=0,p=0;for(let t of e){a.set(t.pos,c*3),o.set(t.made,c*3);for(let x=0;x<t.index.length;x++)n[p+x]=t.index[x]+c;c+=t.pos.length/3,p+=t.index.length}for(let t=0;t<r;t++){let x=Pt(o[t*3+2],o[t*3],o[t*3+1],[a[t*3],a[t*3+1],a[t*3+2]]);u.set([x.r,x.g,x.b],t*3)}let l=new Xe;l.setAttribute("position",new ge(a,3)),l.setAttribute("color",new ge(u,3)),l.setIndex(new ge(n,1)),l.computeVertexNormals();let g=l.attributes.normal.array,k=new w(7305072);for(let t=0;t<r;t++)if(Math.round(o[t*3+2])===4&&a[t*3+1]>4.1){let x=te(1,.5*Math.max(0,-g[t*3+1])+.55*Math.abs(g[t*3]));x>0&&(R.setRGB(u[t*3],u[t*3+1],u[t*3+2]).lerp(k,.65*x),u.set([R.r,R.g,R.b],t*3))}let i=new Map;for(let t=0;t<r;t++)if(Math.round(o[t*3+2])===4&&a[t*3+1]>4.1&&Math.abs(g[t*3])>.9){let x=Math.round(a[t*3]*50),h=i.get(x);h||i.set(x,h={lo:1e9,hi:-1e9,back:-1e9,front:1e9,at:[]}),h.lo=Math.min(h.lo,a[t*3+1]),h.hi=Math.max(h.hi,a[t*3+1]),h.back=Math.max(h.back,a[t*3+2]),h.front=Math.min(h.front,a[t*3+2]),h.at.push(t)}let y=new w(6253926),v=new w(12104354),_=new w(3884609);for(let t of i.values())for(let x of t.at){let h=(a[x*3+1]-t.lo)/Math.max(1e-4,t.hi-t.lo),B=(t.back-a[x*3+2])/Math.max(1e-4,t.back-t.front);R.copy(_).lerp(y,E(0,.55,h)).lerp(v,.85*E(.78,1,h)*E(.3,.8,B)).lerp(ke,.45*E(.35,0,h)*E(.5,0,B)),u.set([R.r,R.g,R.b],x*3)}return l.computeBoundingBox(),l.computeBoundingSphere(),l}var Se=.15,Ct=.25,Ft=e=>me&&e.min.z<-7.3&&(e.min.x+e.max.x)/2>$e[1]&&(e.min.x+e.max.x)/2<$e[2];function xo(e){e.boundingBox||e.computeBoundingBox();let r=e.boundingBox,a=r.max.z-r.min.z<r.max.x-r.min.x,o=a?r.min.z:r.min.x,n=a?o>-3.52?de.front+Se:de.back-(Ft(r)?Ct:Se):o>1.47?de.east+Se:de.west-Se;return a?e.translate(0,0,n-o):e.translate(n-o,0,0),e.computeBoundingBox(),e.computeBoundingSphere(),n-o}var He={value:null},Gt=null;function Ut(e="./interior/",r=dt,a=ht,o=vt,n=xt){return Gt??=(async()=>{let{MeshoptDecoder:u}=await Y(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the outside's reader"),c=typeof WebAssembly=="object"&&u.supported?u:(await Y(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the outside's reader")).MeshoptDecoder,p=(t,x)=>fetch(e+t+"?v="+x).then(h=>{if(!h.ok)throw new Error(t+" "+h.status);return h.arrayBuffer()}),l=Y(()=>p("outside-wood.bin",a),"the outside's joinery",3).catch(t=>(console.warn("the boxes and shutters are the code's own:",t),null)),g=Y(()=>p("outside-lamp.bin",o),"the doors' lanterns",3).catch(t=>(console.warn("the lanterns are the code's own:",t),null)),k=Y(()=>p("outside-gable.bin",n),"the butt",3).catch(t=>(console.warn("the butt is not laid:",t),null)),i=await Y(()=>p("outside.bin",r),"the outside's pieces"),y=await l,v=await g,_=await k;return await c.ready,He.value={...fe(c,i),...y?fe(c,y):{},...v?fe(c,v):{},..._?fe(c,_):{}}})().catch(u=>(console.warn("the outside's made pieces are not laid:",u),null))}var yo=(e,r=me)=>r&&e===2?"casing_dormer":`casing_${e}`;function go(e,r,a,o=null){return Ut().then(n=>{if(!n)return[];let u=new ue({vertexColors:!0,name:"the outside made"});r(u);let c=[o?null:"pots","gutter",me?"gutter_stops":"gutter_span","brackets","hopper","pipe","butt","stand"].map(l=>l&&(n[a?l:l+"_far"]||n[l])).filter(Boolean).concat(o?[o]:[]),p=new ne(Ht(c),u);return p.name="IQ_made_outside",p.castShadow=p.receiveShadow=!0,p.matrixAutoUpdate=!1,p.userData.houseWarp=!0,e.add(p),[p]})}var se=[2.377,1.745,-8.098],ce=[1.119,1.435,.978],Wt={value:0},Ee=e=>e.toFixed(3),bo=`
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
`;var{sin:F,cos:I,PI:X,min:jt}=Math,Kt=2*X,d=.235,Ce=.1,Yt={front:{x:ce[0],y:ce[1]-Ce,z:ce[2],wall:.76},rear:{x:se[0],y:se[1]-Ce,z:se[2],wall:-7.785}};function qt(e,{x:r,y:a,z:o,wall:n},u,c,p){let l=He.value,g=c?"":"_far",k=l?.["lantern"+g],i=l?.[`lantern_arm_${p}${g}`];if(!k||!i)return!1;let y=e.index.length;if(e.id=80,Oe(k,([v,_,t])=>[r+v,a+_,o+u*t],e.put,e.index),e.id=87,Oe(i,([v,_,t])=>[r+v,a+_,n+u*t],e.put,e.index),u<0)for(let v=y;v<e.index.length;v+=3){let _=e.index[v+1];e.index[v+1]=e.index[v+2],e.index[v+2]=_}return!0}function Mo(e,r,a,o){if(qt(e,r,a,o,r===Yt.front?"front":"rear"))return;let{x:n,y:u,z:c}=r,p=Math.abs(r.z-r.wall),l={iron:3,dark:7,lamp:8,copper:9},g=(s,f,b)=>[n+s,u+f,r.wall+a*b],k=s=>s.map(f=>g(...f)),i=(s,f)=>{let b=e.index.length,A=[],D=e.put;e.put=(S,...$)=>{let T=D(S,...$);return A[T]=S,T},f(),e.put=D;let O=0;for(let S=b;S<e.index.length;S+=3){let[$,T,L]=[0,1,2].map(G=>A[e.index[S+G]].map((ae,m)=>ae-s[m]));O+=$[0]*(T[1]*L[2]-T[2]*L[1])+$[1]*(T[2]*L[0]-T[0]*L[2])+$[2]*(T[0]*L[1]-T[1]*L[0])}if(O<0)for(let S=b;S<e.index.length;S+=3){let $=e.index[S+1];e.index[S+1]=e.index[S+2],e.index[S+2]=$}},y=(s,f,b=!1)=>i([n,u+(s[0][0]+s.at(-1)[0])/2,c],()=>{for(let A=0;A<6;A++)e.net(s.length-1,1,(D,O,S,$)=>{let T=(A+S)*X/3,[L,G]=s[$];e.put([n+G*I(T),u+L,c+G*F(T)],b?D*2-1:G*D,b?L/d:L,f)})}),v=(s,f,b)=>i([n,u+s[0][0],c],()=>e.turned([n,u,c],[0,1,0],s,f,b)),_=s=>.074+.029*s/d;e.id=80,y([[0,_(0)-.004],[d,_(d)-.004]],l.lamp,!0),e.id=81,y(o?[[-.05,.01],[-.046,.03],[-.031,.05],[-.017,.08],[-.007,.087],[.003,.087],[.004,.066]]:[[-.05,.01],[-.017,.08],[.003,.087],[.004,.066]],l.iron),o&&v([[-.086,0],[-.083,.0065],[-.075,.0098],[-.067,.0065],[-.062,.005],[-.05,.014]],l.iron,9);for(let s=0;s<6;s++){let f=s*X/3,b=A=>[n+_(A)*I(f),u+A,c+_(A)*F(f)];i([n+.09*I(f),u+d/2,c+.09*F(f)],()=>e.cord([b(-.004),b(d+.002)],o?.0066:.006,l.iron,o?6:3,null,[I(f),0,F(f)]))}if(o){let s=d*.7,f=_(s);y([[s-.0042,f-.01],[s-.0042,f+.0022],[s+.0042,f+.0028],[s+.0042,f-.01]],l.iron)}if(y([[d-.005,.092],[d-.005,.112],[d+.01,.112]],l.iron),e.id=82,y(o?[[d+.012,.1],[d+.004,.134],[d+.01,.135],[d+.023,.113],[d+.041,.083],[d+.06,.057],[d+.08,.043],[d+.082,.02]]:[[d+.004,.134],[d+.041,.083],[d+.08,.043]],l.copper),e.id=83,v([[d+.076,.03],[d+.108,.03]],l.dark,o?10:6),o)for(let s=0;s<6;s++){let f=(s+.5)*X/3,b=.034;i([n+b*I(f),u+d+.09,c+b*F(f)],()=>e.cord([[n+b*I(f),u+d+.074,c+b*F(f)],[n+b*I(f),u+d+.108,c+b*F(f)]],.005,l.copper,4,null,[I(f),0,F(f)]))}e.id=84,y([[d+.104,.03],[d+.102,.053],[d+.107,.054],[d+.12,.035],[d+.133,.015],[d+.139,.008]],l.copper),o&&v([[d+.134,.008],[d+.141,.0125],[d+.149,.0125],[d+.156,.006],[d+.158,.004],[d+.16,0]],l.copper,10),e.id=85;let t=d+.222,x=(s,f,b)=>Array.from({length:o?15:7},(A,D,O=o?14:6)=>{let S=D/O*Kt;return[n+(b?s*I(S):0),f+s*F(S),c+(b?0:s*I(S))]});i([n,u+d+.172,c],()=>e.cord(x(.0165,u+d+.173,!0),.0032,l.iron,o?6:3,null,[0,.01,1])),o&&i([n,u+d+.2,c],()=>e.cord(x(.015,u+d+.2005,!1),.0032,l.iron,6,null,[1,.01,0]));let h=t-.07,B=[[-.15,8e-4],[-.141,.0085],[-.126,.0165],[-.11,.015],[-.098,.0085],[-.09,.01],[-.078,.0205],[.078,.0205],[.09,.01],[.098,.0085],[.11,.015],[.126,.0165],[.141,.0085],[.15,8e-4]],z=o?B:[B[0],B[2],B[4],B[6],B[7],B[9],B[11],B[13]];if(e.id=86,i(g(0,h,-.004),()=>{for(let s=0;s<(o?4:1);s++)e.net(z.length-1,1,(f,b,A,D)=>{let[O,S]=z[D],$=jt(.004,S*.45),T=.0085,L=o?[[-S,-.004],[-S+$,T],[0,T+(Math.abs(O)>.1?.0034:6e-4)],[S-$,T],[S,-.004]][s+A]:[A?S:-S,T];e.put(g(L[0],h+O,L[1]),L[0],O,l.iron)})}),o)for(let s of[-.05,.05]){let f=g(0,h+s,.008);i(f,()=>e.turned(f,[0,0,a],[[0,.0098],[.002,.0098],[.0025,.008],[.0062,.007],[.0085,.004],[.0092,0]],l.copper,9))}let oe=(s,f,b,A,D,O,S)=>Array.from({length:S+1},($,T)=>{let L=T/S,G=D+O*L,ae=b+(A-b)*L**.8;return[0,f+ae*F(G),s+ae*I(G)]}),re=(s,f)=>{let b=k(s),A=b[b.length>>1];i(A,()=>e.cord(b,f,l.iron,o?6:3,o?D=>1+.1*I(4*D):null,[1,0,0]))};e.id=87,re([[0,t,.004],[0,t,p*.5],[0,t,p-.004],...oe(p+.004,t+.031,.031,.007,-X/2,o?8.4:5,o?22:6)],s=>.0078-.0036*s);let W=.02,q=t-.15,Q=p*.66-W,N=.137,pe=Array.from({length:o?11:4},(s,f,b=o?10:3)=>{let A=f/b*X/2;return[0,q+N*F(A),W+Q*(1-I(A))]});if(re([...oe(W+.021,q,.021,.005,X,o?7.2:4,o?16:4).reverse(),...pe.slice(1),...oe(W+Q,q+N-.02,.02,.005,X/2,o?-7:-4,o?16:4).slice(1)],s=>.0068-.003*Math.abs(2*s-1)),o){let s=g(0,t-.006,W+Q*.93);i(s,()=>e.turned(g(0,t-.0185,W+Q*.93),[0,1,0],[[0,.0095],[.003,.0112],[.024,.0112],[.027,.0095]],l.copper,8))}}var xe=e=>e.toFixed(4),Ao=`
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

  float g=mod(atan(back.z,back.x)+.5236,1.0472)-.5236, post=length(back.xz)*abs(sin(g)), rail=abs(back.y-${xe(d*.7)});
  float inside=smoothstep(.0,.006,back.y)*smoothstep(${xe(d)},${xe(d-.006)},back.y);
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

  float edge=min((1.-abs(u))*.042,min(v,1.-v)*${xe(d)});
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
`;var Vt=e=>fetch(e).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null),ct=(e,r)=>Y(async()=>{let a=await fetch(`./${e}?v=${r}`);if(!a.ok)throw new Error(`${e} ${a.status}`);return a.arrayBuffer()},e,Je).catch(()=>null),Bo=e=>({crown:ct("crown.bin",e),foot:ct("tree-foot.bin",e)}),Oo=()=>[fetch("./basis/basis_transcoder.js").then(e=>e.ok?e.text():null).catch(()=>null),Vt("./basis/basis_transcoder.wasm")];function it(e,r){let a=!1,o=null,n=be(new we,(e?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+r,"the sky",()=>{a=!0,o?.(n)});return{map:n,phone:e,here(u){a?u(n):o=u}}}var he={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var Qt=1.5,lt=[378,137],pt=[.85,.15],Zt=2.35,Jt=[150,118,176],eo=[31,47,71],Me=e=>e.toFixed(5),to="float skyRate(float v){ float r = "+Me(he.rateStops[0][1])+`;
`+he.rateStops.slice(1).map(([e,r],a)=>{let[o]=he.rateStops[a];return` r = mix(r, ${Me(r)}, clamp((v - ${Me(o)}) / ${Me(e-o)}, 0.0, 1.0));`}).join(`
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
`,Ae=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],ut=e=>`vec3(${[e>>16,e>>8&255,e&255].map(r=>r.toFixed(1)).join(",")})`,ro=[[44,.84,.2,1.15,.52,.105,.62],[-70,.76,-.16,-1.25,.46,.095,.5],[168,.84,.18,1.2,.44,.09,.5]],ie=e=>e.toFixed(4),ao=ro.map(([e,r,a,o,n,u,c])=>{let p=e*Math.PI/180,l=[Math.cos(p),Math.sin(p)],g=Math.abs(o),k=Math.sign(o),i=[Math.cos(p+a),Math.sin(p+a)];return{at:[l[0]*r-k*i[0]*g,l[1]*r-k*i[1]*g],R:g,out:i.map(y=>y*k),half:n/g,wide:u,strong:c}}),no=`uniform sampler2D uAirTile; uniform float uAirDrift; varying vec3 vDomeDirection;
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
${ao.map(e=>`    wisp(p, vec2(${e.at.map(ie)}), ${ie(e.R)}, vec2(${e.out.map(ie)}), ${ie(e.half)}, ${ie(e.wide)}, ${ie(e.strong)}, body, on);`).join(`
`)}
    tone = mix(tone, (textureLod(uAirTile, p * .19 + vec2(.13 + uAirDrift, .37), 4.).g - .5) * 1.1 * vec3(.30, .17, .10), over);
    ice = mix(ice, body * (.55 + .80 * smoothstep(.25, .80, textureLod(uAirTile, on + vec2(uAirDrift * 1.7, .44), 1.5).g)), over);
  }
  c *= 1. + tone;
  return c + ice * mix(vec3(62., 62., 46.), vec3(96., 76., 48.), sun);
}
`,so=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${ut(Ae[0][1])};
  ${Ae.slice(1).map(([e,r],a)=>`c = mix(c, ${ut(r)}, clamp((t - ${Ae[a][0].toFixed(2)}) / ${(e-Ae[a][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,Te=[.16,.72],Ge=(()=>{let r=1867.5*Math.tan(-12.196*Math.PI/180);return{r:2500,foot:r,high:2500*.747*Math.tan(28.74*Math.PI/180)-r,shore:.717,drawn:1.22}})(),ye={y:680,far:300,high:60};function co(e,r,a){let o=Array.from(e.index.array),n=e.attributes.position,u=[],c=[],p=Object.fromEntries(Object.entries(e.attributes).map(([i,y])=>[i,Array.from(y.array)])),l=new Map,g=(i,y)=>{i>y&&([i,y]=[y,i]);let v=i+"|"+y;if(!l.has(v)){let _=(ye.y-n.getY(i))/(n.getY(y)-n.getY(i));for(let[t,{itemSize:x}]of Object.entries(e.attributes))for(let h=0;h<x;h++)p[t].push(p[t][i*x+h]+(p[t][y*x+h]-p[t][i*x+h])*_);l.set(v,p.position.length/3-1)}return l.get(v)},k=(i,y)=>{for(let v=2;v<i.length;v++)y.push(i[0],i[v-1],i[v])};for(let i=r-a;i<r;i+=3){let y=[],v=[];for(let _=0;_<3;_++){let t=o[i+_],x=o[i+(_+1)%3],h=n.getY(t)>ye.y;if((h?y:v).push(t),h!==n.getY(x)>ye.y){let B=g(t,x);y.push(B),v.push(B)}}k(y,u),k(v,c)}for(let[i,y]of Object.entries(e.attributes))e.setAttribute(i,new Ve(p[i],y.itemSize));return e.setIndex([...o.slice(0,r-a),...u,...o.slice(r+2*a),...o.slice(r+a,r+2*a),...o.slice(r,r+a),...c]),c.length}function Go({scene:e,build:r,plate:a=null,phone:o=!1,halve:n,visibleSun:u,visibleSunOn:c,billow:p=!0,still:l=!1}){let g=new ne(new Ze(2900,48,32),new ue({side:Le,fog:!1,depthWrite:!1}));g.material.defines={USE_UV:""};let k={value:0};g.material.onBeforeCompile=m=>{m.uniforms.uAirTile=et.air,m.uniforms.uAirDrift=k,m.uniforms.uVisibleSun=u,m.uniforms.uVisibleSunOn=c,m.vertexShader=`varying vec3 vDomeDirection;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),m.fragmentShader=Fe+no+so+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = paintedSun(vDomeDirection, domeBlue(1.0 - vUv.y, gl_FragCoord.xy), 0.);`)},g.material.customProgramCacheKey=()=>"sky-dome",g.renderOrder=2,e.add(g);let i=m=>{n&&!o&&n(m),s.visible=!0},y=a?.phone===o?a:it(o,r),v=y.map;o&&(v.userData.halved=!0),v.colorSpace=je,v.wrapS=Be;let _={value:0},t={value:0},x={value:new Ye},h={value:0},B={value:new qe},z=null;p&&(z=be(new we,"./sky_billow.png?v="+r,"the clouds' slow life"),z.wrapS=Be,z.wrapT=Ue,z.minFilter=We,z.generateMipmaps=!1);let oe=Ge.r,re=Ge.high,W=m=>new ue({map:v,side:Le,fog:!1,depthWrite:!1,transparent:m}),q=W(!0),Q=W(!1);q.onBeforeCompile=Q.onBeforeCompile=m=>{m.uniforms.uVisibleSun=u,m.uniforms.uVisibleSunOn=c,m.uniforms.uSkyShift=_,m.uniforms.uSkyNear=t,m.uniforms.uSkyHeads=x,z&&(m.uniforms.uSkyBillow=B,m.uniforms.uSkyBillowMap={value:z}),m.vertexShader=`varying vec3 vSkyDirection;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),m.fragmentShader=Fe+`varying vec3 vSkyDirection; uniform vec4 uSkyHeads;
`+oo+(z?`#define SKY_BILLOW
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
         diffuseColor *= sampledDiffuseColor; }`),m.fragmentShader=m.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(${Te[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${Te[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let N=new ne(new Qe(oe,oe,re,96,3,!0),q),pe=N.geometry,s=new ne(pe.clone(),Q);for(let m of[pe,s.geometry]){let{position:Z,uv:P}=m.attributes,H=97,V=[];[Te[1],Te[0]].forEach((J,j)=>{for(let K=(j+1)*H;K<(j+2)*H;K++)Z.setY(K,(J-.5)*re),P.setY(K,J)});for(let J of m===pe?[0,2]:[1])for(let j=0;j<H-1;j++){let K=J*H+j,De=K+H;V.push(K,De,K+1,De,De+1,K+1)}m.setIndex(V)}s.renderOrder=3,s.visible=!!v.version,N.add(s),y.here(i),N.position.y=Ge.foot+re/2,N.renderOrder=-2,N.onBeforeRender=s.onBeforeRender=(m,Z,P)=>{let H=P.matrixWorld.elements;t.value=1-Ke.smoothstep(Math.hypot(H[12]-14,H[14]),45,100)},e.add(N);let f=g.geometry.parameters.widthSegments*6,b=13.5*f,A=co(g.geometry,b,f);g.material.onBeforeRender=(m,Z,P,H)=>{let V=P.matrixWorld.elements,J=0;if(v.version&&N.visible&&q.visible&&q.opacity===1&&N.layers.test(P.layers)&&P.isPerspectiveCamera&&P.near<5&&V[12]**2+V[14]**2<ye.far**2&&V[13]>-100&&V[13]<ye.high){let j=P.projectionMatrix.elements;J=V[13]<0||j[2]||j[6]?f+A:2*f+A}H.setDrawRange(0,H.index.count-J)};let D=0,O=Math.PI*2,S=Zt*he.billowPeak/Math.sqrt(1.5);function $(m){D=m;let Z=pt[0]*Math.sin(O*D/lt[0])+pt[1]*Math.sin(O*D/lt[1]);_.value=Qt/360*Z,k.value=D/9e3,B.value.set(...eo.map(P=>S*Math.sin(O*D/P)))}let T=!1,L=0;function G(m){if(!h.value){x.value.w=L=0;return}L+=m,x.value.set(...Jt.map(Z=>h.value*.095*(.5-.5*Math.cos(O*L/Z))),h.value)}function ae(m){l||(T||$(D+m),G(m))}return{hold(m){T=m},airDrift:k,panoTex:v,billowTex:z,dome:g,band:N,mid:s,shift:_,near:t,grown:h,update:ae,setTime:$,get t(){return D},set still(m){l=m}}}var ft=[4.6655,-1.6345],io=.857,le=.099,lo=1.277;var U=[.19,1.071],Re={back:-7.812,face:-7.838,ledge:-7.861,iron:-7.866},mt=2.5*le-.016,Wo=e=>2.815+.011*Math.sin(6*e),jo=(e,r)=>[.0035*Math.sin((r*13+e)*4),.0045*Math.sin((r*13+e)*7)],M=e=>e.toFixed(4),Ko=`
vec3 shutterPaint(vec3 c, vec3 p, vec3 n){
  if(p.z<${M(Re.ledge-3e-4)}) return c;
  float cx=p.x>1.5?${M(ft[0])}:${M(ft[1])}, left=p.x>cx?1.:-1., centre=cx+left*${M(io)}, v=p.y-2.815-.011*sin(6.*centre), s_=(p.x-centre)*left;
  if(abs(s_)>${M(2.5*le+8e-4)}||p.z<${M(Re.face-4e-4)}&&p.z>${M(Re.face-.0075)}&&v<.14) return c;
  bool batten=p.z<${M(Re.face-4e-4)}, ledge=batten&&min(abs(v-${M(U[0])}),abs(v-${M(U[1])}))<.0400;

  vec2 b0=vec2(-${M(2.5*le-.04)},${M(U[0]+.0395)}), bd=normalize(vec2(${M(mt-.04)},${M(U[1]-.0395)})-b0), bq=vec2(s_,v)-b0;
  float at=(p.x-centre)/${M(le)}+2.5, i=batten?9.+step(.6,v)+(ledge?0.:3.):floor(at), id=fract(sin(i*12.989+centre*7.31)*4375.85), id2=fract(id*37.7);
  vec2 g=ledge?vec2(p.x,p.y):batten?vec2(dot(bq,bd),dot(bq,vec2(-bd.y,bd.x))):vec2(p.y,p.x), s=vec2(.52,1.9), gx=dFdx(g), gy=dFdy(g); float px=max(length(dFdx(p)),length(dFdy(p)));
  vec4 t=textureGrad(uWoodTile,g*s+vec2(id*.71,id2),gx*s,gy*s); float hair=t.a-.5, fine=1.-smoothstep(.0012,.0050,px), k=px/.0195;

  c*=mix(vec3(.93,.98,1.04),vec3(1.07,1.03,.93),id);
  c*=mix(vec3(.86,.88,.92),vec3(1.06,1.05,1.02),woodCoat(t.r+.24*hair*fine,k,.52)); c*=mix(vec3(1.),vec3(.80,.85,.90),woodCoat(t.g+.24*hair*fine,k,.34)*.8); c*=mix(vec3(1.),vec3(1.20,1.19,1.12),woodCoat(t.b+.24*hair*fine,k,.22)*.75);
  c*=1.+.20*hair*fine;
  vec3 bare=mix(vec3(.335,.285,.215),vec3(.42,.345,.245),t.r)*(.92+.16*id2)*(1.+.55*hair*fine); bare=mix(bare,c,.36);
  float w=.0010+.8*px, nz=abs(.7654*n.x+.6436*n.z), arris=smoothstep(.10,.24,1.-nz)*(1.-smoothstep(.40,.62,1.-nz));
  c=mix(c,bare,arris*smoothstep(.30,.62,t.g)*(.45+.4*fine));
  if(batten){ float worn=ledge?.0015+.007*(t.g-.42)-min(${M(mt)}-abs(p.x-centre),.0395-abs(v-(v>.6?${M(U[1])}:${M(U[0])}))):.0010+.006*(t.g-.42)-(.036-abs(dot(bq,vec2(-bd.y,bd.x)))); return mix(c,bare,smoothstep(-w,w,worn)*.85); }
  float u=(fract(at)-.5)*${M(le)}, foot=v, head=${M(lo)}-v, end_=min(foot,head), low=step(foot,head), deep_=mix(id,id2,low);

  float tongue=(.0025+.015*deep_*deep_)*(.65+.7*t.r)+.006*(t.a-.5)*fine-end_, edge_=.0485-abs(u), nick=.024*(t.b-.56)+.005*(id2-.5)-edge_, gone=max(tongue,nick);

  float free_=${M(2.5*le)}-s_, grip=(.034+.026*(t.g-.5)+.012*(t.a-.5)*fine)-free_-.55*max(0.,abs(v-.70)-.11), turn=(.020+.014*(t.g-.5))-length(vec2(free_,max(0.,v-.06)))*.55;
  gone=max(gone,max(grip,turn)); c*=1.-.10*smoothstep(-.04,0.,max(grip,turn));
  c=mix(c,bare,smoothstep(-w,w,gone)); c*=1.-.30*fine*smoothstep(.0045,.0,abs(gone+.0030));

  c*=1.-.60*(1.-smoothstep(.0010,.0030+px,edge_))/(1.+px*180.); c*=1.+.20*smoothstep(.0012,.0,abs(edge_-.0065)-.0012)*step(px,.006)*step(u,0.);
  float under=min(v<${M(U[0])}?${M(U[0]-.0395)}-v:9.,v<${M(U[1])}?${M(U[1]-.0395)}-v:9.); c*=mix(vec3(1.),vec3(.55,.60,.72),step(0.,under)*smoothstep(w,-w,under-.016-.012*t.r));
  return abs(n.y)>.7?bare*.72:c; }
`;export{ft as a,io as b,le as c,lo as d,U as e,Re as f,mt as g,Wo as h,jo as i,Ko as j,xo as k,He as l,Ut as m,yo as n,go as o,Wt as p,bo as q,Yt as r,Mo as s,Ao as t,Fe as u,Bo as v,Oo as w,it as x,oo as y,Ae as z,Ge as A,Go as B};
