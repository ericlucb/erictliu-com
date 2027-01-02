import{b as ot,c as $e,k as ve,o as Ie}from"./chunk-WXHWHCYJ.js";import{a as rt}from"./chunk-MM4GZ3CX.js";import{i as de,j as Be}from"./chunk-KDEOCD3W.js";import{a as Y,b as tt,f as me}from"./chunk-3U6JVE7L.js";import{Ab as Je,Ba as w,C as Ke,Da as fe,Fa as we,Fb as et,Ha as Qe,Ia as Ze,Ja as ae,Ub as ue,ba as je,f as Le,ja as Ye,oa as qe,pa as Ve,ta as Xe,w as Oe,x as We}from"./chunk-VFDOUCKO.js";var ht="dde16cbb",yt="c1bb32b0",gt="afb5c3bd",wt="d3adeafc",{sin:xe,PI:ee,max:Se,min:te}=Math,bt=.875,H=(e,r)=>{let n=xe(e*127.1+r*311.7)*43758.5453;return n-Math.floor(n)},E=(e,r,n)=>{let t=te(1,Se(0,(n-e)/(r-e)));return t*t*(3-2*t)},St=new w(10246718),_t=new w(11233868),nt=new w(1511951),kt=new w(8275504),ze=new w(3812391),Et=new w(9077624),Mt=new w(7104095),At=new w(7027234),Tt=new w(3421745),R=new w,at=new w(3095094),st=new w(4870732),_e=new w(5910042),Rt=new w(9391912),Dt=new w(5326650),Lt=new w(9144188),Ot=new w(7105122),ct=new w(5200428),it=new w(3946544),lt=new w(6968896),Pe=new w(8748138),Ne=new w(2892827),Bt=new w(4602667),$t=new w(4608046),It=new w(10787462),zt=new w(9325621),Pt=new w(7026215),Nt=new w(10904901),Ct=new w(9071156),Ht=new w(5928033),Ce={x:7.5,z:-7.782-.045-.3,tap:-ee/2-.44};function Ft(e,r,n,t){let a=H(t[0]*31+t[2]*7,t[1]*13),f=.5+.5*xe(r*2*ee*3+t[0]);switch(Math.round(e)){case 1:{let i=Math.floor(r*9+.5*H(t[0],2)),l=.5+.5*Se(0,Math.cos((r-bt)*2*ee))**1.4,s=.78-(.2+.34*H(i,7))*l,g=E(.2,.8,.5+.5*xe(r*2*ee*9+2.3*H(i,3)))*E(s,.9,n)*l,k=E(.6,.9,n+.07*(H(i,11)-.5)+.04*(a-.5))*(.5+.42*l),p=E(.87,.9,n);return R.copy(t[0]<0?_t:St).lerp(kt,.35*a+.25*f*E(.1,.6,n)).lerp(ze,te(.92,.78*k+.75*g*(.75+.25*a))),R.lerp(nt,.94*p)}case 2:return R.copy(nt).multiplyScalar(.75+.25*a);case 3:return R.copy(Et).lerp(Mt,.45*a+.3*E(.6,1,n)).lerp(ze,.18*E(.75,1,n));case 4:{let i=te(1,n*(.7+.6*a));return R.copy(at).lerp(st,.25*a).lerp(_e,E(.15,.55,i)*.75).lerp(Rt,E(.55,.95,i)*.5)}case 5:return R.copy(Tt).lerp(Dt,te(1,n)*(.6+.4*a)).lerp(_e,.25*a);case 7:return R.copy(Lt).lerp(Ot,.45*a+.35*E(.3,0,Math.abs(r-.5))).lerp(ct,.55*E(.82,1,n)*(.5+.5*a)+.3*E(.6,1,Math.abs(r-.5)*2)*a);case 8:return R.copy(it).lerp(At,.5*a);case 9:return R.copy(Ct).lerp(it,.45+.3*a).lerp(Ht,.35*E(.4,1,a));case 21:{let i=Math.floor(r),l=r-i,s=Math.atan2(t[2]-Ce.z,t[0]-Ce.x),g=Math.abs((s-Ce.tap+3*ee)%(2*ee)-ee),k=n,p=E(.1,0,Math.min(l,1-l)),y=E(.18,.02,g)*E(.2,.02,k),v=E(.16,0,k)*(.6+.4*H(i,9)),_=E(-.2,.9,Math.sin(s)),o=[.07,.27,.76,.96].reduce((x,h)=>Se(x,k<h?E(.05,0,h-k):0),0);return R.copy(lt).lerp(Pe,Se(0,.22+.26*H(i,4)+.1*xe(l*9+i)-.25*_)).lerp(Bt,.45*o+.35*_*E(.5,0,k)).lerp($t,te(.85,.7*v+.75*y)).lerp(Ne,.72*p)}case 22:return R.copy(It).lerp(Pe,.4*H(Math.floor(r),5)).lerp(Ne,.25*a);case 23:{let i=Math.floor(n),l=.5+.5*xe(r*23+i*4.1+6*H(i,1));return R.copy(lt).lerp(Pe,.45+.25*l).lerp(Ne,.3*E(.82,1,Math.abs(r))+.1*a)}case 24:{let i=H(Math.floor(r),3),l=H(Math.floor(r),8);return R.copy(zt).lerp(i<.5?Pt:Nt,Math.abs(i-.5)*1.3).lerp(ct,.3*E(.07,0,t[1])*l).lerp(ze,.1*a)}default:return R.copy(at).lerp(st,.2*a).lerp(_e,te(1,n+.3*a)*.55)}}function Ut(e){let r=e.reduce((o,x)=>o+x.pos.length/3,0),n=new Float32Array(r*3),t=new Float32Array(r*3),a=new(r<65536?Uint16Array:Uint32Array)(e.reduce((o,x)=>o+x.index.length,0)),f=new Float32Array(r*3),i=0,l=0;for(let o of e){n.set(o.pos,i*3),t.set(o.made,i*3);for(let x=0;x<o.index.length;x++)a[l+x]=o.index[x]+i;i+=o.pos.length/3,l+=o.index.length}for(let o=0;o<r;o++){let x=Ft(t[o*3+2],t[o*3],t[o*3+1],[n[o*3],n[o*3+1],n[o*3+2]]);f.set([x.r,x.g,x.b],o*3)}let s=new Ze;s.setAttribute("position",new we(n,3)),s.setAttribute("color",new we(f,3)),s.setIndex(new we(a,1)),s.computeVertexNormals();let g=s.attributes.normal.array,k=new w(7305072);for(let o=0;o<r;o++)if(Math.round(t[o*3+2])===4&&n[o*3+1]>4.1){let x=te(1,.5*Math.max(0,-g[o*3+1])+.55*Math.abs(g[o*3]));x>0&&(R.setRGB(f[o*3],f[o*3+1],f[o*3+2]).lerp(k,.65*x),f.set([R.r,R.g,R.b],o*3))}let p=new Map;for(let o=0;o<r;o++)if(Math.round(t[o*3+2])===4&&n[o*3+1]>4.1&&Math.abs(g[o*3])>.9){let x=Math.round(n[o*3]*50),h=p.get(x);h||p.set(x,h={lo:1e9,hi:-1e9,back:-1e9,front:1e9,at:[]}),h.lo=Math.min(h.lo,n[o*3+1]),h.hi=Math.max(h.hi,n[o*3+1]),h.back=Math.max(h.back,n[o*3+2]),h.front=Math.min(h.front,n[o*3+2]),h.at.push(o)}let y=new w(6253926),v=new w(12104354),_=new w(3884609);for(let o of p.values())for(let x of o.at){let h=(n[x*3+1]-o.lo)/Math.max(1e-4,o.hi-o.lo),O=(o.back-n[x*3+2])/Math.max(1e-4,o.back-o.front);R.copy(_).lerp(y,E(0,.55,h)).lerp(v,.85*E(.78,1,h)*E(.3,.8,O)).lerp(_e,.45*E(.35,0,h)*E(.5,0,O)),f.set([R.r,R.g,R.b],x*3)}return s.computeBoundingBox(),s.computeBoundingSphere(),s}function go(e){let r=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);e.onBeforeCompile=(t,a)=>{r&&r.call(e,t,a),t.vertexShader=`varying vec3 vOldSoffit;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vOldSoffit = position;`),t.fragmentShader=`varying vec3 vOldSoffit;
`+t.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
  if ((vOldSoffit.x < -4.99 || vOldSoffit.x > 7.92) && vOldSoffit.y > 4.55 && fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))) > smoothstep(.012, .022, length(fwidth(vOldSoffit)))) discard;`)},e.customProgramCacheKey=()=>(n?n():"")+"|old-soffit-off",e.needsUpdate=!0}var be=.15,Gt=.25,Wt=e=>ot&&e.min.z<-7.3&&(e.min.x+e.max.x)/2>Ie[1]&&(e.min.x+e.max.x)/2<Ie[2];function wo(e){e.boundingBox||e.computeBoundingBox();let r=e.boundingBox,n=r.max.z-r.min.z<r.max.x-r.min.x,t=n?r.min.z:r.min.x,a=n?t>-3.52?ve.front+be:ve.back-(Wt(r)?Gt:be):t>1.47?ve.east+be:ve.west-be;return n?e.translate(0,0,a-t):e.translate(a-t,0,0),e.computeBoundingBox(),e.computeBoundingSphere(),a-t}var He={value:null},Kt=null;function jt(e="./interior/",r=ht,n=wt,t=yt,a=gt){return Kt??=(async()=>{let{MeshoptDecoder:f}=await Y(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the outside's reader"),i=typeof WebAssembly=="object"&&f.supported?f:(await Y(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the outside's reader")).MeshoptDecoder,l=(o,x)=>fetch(e+o+"?v="+x).then(h=>{if(!h.ok)throw new Error(o+" "+h.status);return h.arrayBuffer()}),s=Y(()=>l("outside-wood.bin",n),"the outside's joinery",3).catch(o=>(console.warn("the boxes and shutters are the code's own:",o),null)),g=Y(()=>l("outside-lamp.bin",t),"the doors' lanterns",3).catch(o=>(console.warn("the lanterns are the code's own:",o),null)),k=Y(()=>l("outside-gable.bin",a),"the butt",3).catch(o=>(console.warn("the butt is not laid:",o),null)),p=await Y(()=>l("outside.bin",r),"the outside's pieces"),y=await s,v=await g,_=await k;return await i.ready,He.value={...de(i,p),...y?de(i,y):{},...v?de(i,v):{},..._?de(i,_):{}}})().catch(f=>(console.warn("the outside's made pieces are not laid:",f),null))}var So=(e,r=$e)=>r&&e===2?"casing_dormer":`casing_${e}`;function _o(e,r,n,t=null){return jt().then(a=>{if(!a)return[];let f=new fe({vertexColors:!0,name:"the outside made"});r(f);let i=[t?null:"pots","gutter",$e?"gutter_stops":"gutter_span","brackets","hopper","pipe","butt","stand"].map(s=>s&&(a[n?s:s+"_far"]||a[s])).filter(Boolean).concat(t?[t]:[]),l=new ae(Ut(i),f);return l.name="IQ_made_outside",l.castShadow=l.receiveShadow=!0,l.matrixAutoUpdate=!1,l.userData.houseWarp=!0,e.add(l),[l]})}var se=[2.377,1.745,-8.098],ce=[1.119,1.435,.978],Yt={value:0},ke=e=>e.toFixed(3),Eo=`
uniform float uLanternOn;
vec3 porchLightAt(vec3 lamp,vec3 p,vec3 n,float away){
  vec3 to=lamp-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away))*uLanternOn;
}
vec3 porchLight(vec3 p,vec3 n,float away){ return porchLightAt(vec3(${se.map(ke).join(",")}),p,n,away); }
vec3 frontLight(vec3 p,vec3 n,float away){ return porchLightAt(vec3(${ce.map(ke).join(",")}),p,n,away); }
vec3 lampAt(float front){ return front>.5?vec3(${ce.map(ke).join(",")}):vec3(${se.map(ke).join(",")}); }
`;var{sin:F,cos:I,PI:X,min:qt}=Math,Vt=2*X,d=.235,Fe=.1,Xt={front:{x:ce[0],y:ce[1]-Fe,z:ce[2],wall:.76},rear:{x:se[0],y:se[1]-Fe,z:se[2],wall:-7.785}};function Qt(e,{x:r,y:n,z:t,wall:a},f,i,l){let s=He.value,g=i?"":"_far",k=s?.["lantern"+g],p=s?.[`lantern_arm_${l}${g}`];if(!k||!p)return!1;let y=e.index.length;if(e.id=80,Be(k,([v,_,o])=>[r+v,n+_,t+f*o],e.put,e.index),e.id=87,Be(p,([v,_,o])=>[r+v,n+_,a+f*o],e.put,e.index),f<0)for(let v=y;v<e.index.length;v+=3){let _=e.index[v+1];e.index[v+1]=e.index[v+2],e.index[v+2]=_}return!0}function Do(e,r,n,t){if(Qt(e,r,n,t,r===Xt.front?"front":"rear"))return;let{x:a,y:f,z:i}=r,l=Math.abs(r.z-r.wall),s={iron:3,dark:7,lamp:8,copper:9},g=(c,u,b)=>[a+c,f+u,r.wall+n*b],k=c=>c.map(u=>g(...u)),p=(c,u)=>{let b=e.index.length,A=[],D=e.put;e.put=(S,...$)=>{let T=D(S,...$);return A[T]=S,T},u(),e.put=D;let B=0;for(let S=b;S<e.index.length;S+=3){let[$,T,L]=[0,1,2].map(U=>A[e.index[S+U]].map((ne,Re)=>ne-c[Re]));B+=$[0]*(T[1]*L[2]-T[2]*L[1])+$[1]*(T[2]*L[0]-T[0]*L[2])+$[2]*(T[0]*L[1]-T[1]*L[0])}if(B<0)for(let S=b;S<e.index.length;S+=3){let $=e.index[S+1];e.index[S+1]=e.index[S+2],e.index[S+2]=$}},y=(c,u,b=!1)=>p([a,f+(c[0][0]+c.at(-1)[0])/2,i],()=>{for(let A=0;A<6;A++)e.net(c.length-1,1,(D,B,S,$)=>{let T=(A+S)*X/3,[L,U]=c[$];e.put([a+U*I(T),f+L,i+U*F(T)],b?D*2-1:U*D,b?L/d:L,u)})}),v=(c,u,b)=>p([a,f+c[0][0],i],()=>e.turned([a,f,i],[0,1,0],c,u,b)),_=c=>.074+.029*c/d;e.id=80,y([[0,_(0)-.004],[d,_(d)-.004]],s.lamp,!0),e.id=81,y(t?[[-.05,.01],[-.046,.03],[-.031,.05],[-.017,.08],[-.007,.087],[.003,.087],[.004,.066]]:[[-.05,.01],[-.017,.08],[.003,.087],[.004,.066]],s.iron),t&&v([[-.086,0],[-.083,.0065],[-.075,.0098],[-.067,.0065],[-.062,.005],[-.05,.014]],s.iron,9);for(let c=0;c<6;c++){let u=c*X/3,b=A=>[a+_(A)*I(u),f+A,i+_(A)*F(u)];p([a+.09*I(u),f+d/2,i+.09*F(u)],()=>e.cord([b(-.004),b(d+.002)],t?.0066:.006,s.iron,t?6:3,null,[I(u),0,F(u)]))}if(t){let c=d*.7,u=_(c);y([[c-.0042,u-.01],[c-.0042,u+.0022],[c+.0042,u+.0028],[c+.0042,u-.01]],s.iron)}if(y([[d-.005,.092],[d-.005,.112],[d+.01,.112]],s.iron),e.id=82,y(t?[[d+.012,.1],[d+.004,.134],[d+.01,.135],[d+.023,.113],[d+.041,.083],[d+.06,.057],[d+.08,.043],[d+.082,.02]]:[[d+.004,.134],[d+.041,.083],[d+.08,.043]],s.copper),e.id=83,v([[d+.076,.03],[d+.108,.03]],s.dark,t?10:6),t)for(let c=0;c<6;c++){let u=(c+.5)*X/3,b=.034;p([a+b*I(u),f+d+.09,i+b*F(u)],()=>e.cord([[a+b*I(u),f+d+.074,i+b*F(u)],[a+b*I(u),f+d+.108,i+b*F(u)]],.005,s.copper,4,null,[I(u),0,F(u)]))}e.id=84,y([[d+.104,.03],[d+.102,.053],[d+.107,.054],[d+.12,.035],[d+.133,.015],[d+.139,.008]],s.copper),t&&v([[d+.134,.008],[d+.141,.0125],[d+.149,.0125],[d+.156,.006],[d+.158,.004],[d+.16,0]],s.copper,10),e.id=85;let o=d+.222,x=(c,u,b)=>Array.from({length:t?15:7},(A,D,B=t?14:6)=>{let S=D/B*Vt;return[a+(b?c*I(S):0),u+c*F(S),i+(b?0:c*I(S))]});p([a,f+d+.172,i],()=>e.cord(x(.0165,f+d+.173,!0),.0032,s.iron,t?6:3,null,[0,.01,1])),t&&p([a,f+d+.2,i],()=>e.cord(x(.015,f+d+.2005,!1),.0032,s.iron,6,null,[1,.01,0]));let h=o-.07,O=[[-.15,8e-4],[-.141,.0085],[-.126,.0165],[-.11,.015],[-.098,.0085],[-.09,.01],[-.078,.0205],[.078,.0205],[.09,.01],[.098,.0085],[.11,.015],[.126,.0165],[.141,.0085],[.15,8e-4]],z=t?O:[O[0],O[2],O[4],O[6],O[7],O[9],O[11],O[13]];if(e.id=86,p(g(0,h,-.004),()=>{for(let c=0;c<(t?4:1);c++)e.net(z.length-1,1,(u,b,A,D)=>{let[B,S]=z[D],$=qt(.004,S*.45),T=.0085,L=t?[[-S,-.004],[-S+$,T],[0,T+(Math.abs(B)>.1?.0034:6e-4)],[S-$,T],[S,-.004]][c+A]:[A?S:-S,T];e.put(g(L[0],h+B,L[1]),L[0],B,s.iron)})}),t)for(let c of[-.05,.05]){let u=g(0,h+c,.008);p(u,()=>e.turned(u,[0,0,n],[[0,.0098],[.002,.0098],[.0025,.008],[.0062,.007],[.0085,.004],[.0092,0]],s.copper,9))}let oe=(c,u,b,A,D,B,S)=>Array.from({length:S+1},($,T)=>{let L=T/S,U=D+B*L,ne=b+(A-b)*L**.8;return[0,u+ne*F(U),c+ne*I(U)]}),re=(c,u)=>{let b=k(c),A=b[b.length>>1];p(A,()=>e.cord(b,u,s.iron,t?6:3,t?D=>1+.1*I(4*D):null,[1,0,0]))};e.id=87,re([[0,o,.004],[0,o,l*.5],[0,o,l-.004],...oe(l+.004,o+.031,.031,.007,-X/2,t?8.4:5,t?22:6)],c=>.0078-.0036*c);let W=.02,q=o-.15,Q=l*.66-W,P=.137,pe=Array.from({length:t?11:4},(c,u,b=t?10:3)=>{let A=u/b*X/2;return[0,q+P*F(A),W+Q*(1-I(A))]});if(re([...oe(W+.021,q,.021,.005,X,t?7.2:4,t?16:4).reverse(),...pe.slice(1),...oe(W+Q,q+P-.02,.02,.005,X/2,t?-7:-4,t?16:4).slice(1)],c=>.0068-.003*Math.abs(2*c-1)),t){let c=g(0,o-.006,W+Q*.93);p(c,()=>e.turned(g(0,o-.0185,W+Q*.93),[0,1,0],[[0,.0095],[.003,.0112],[.024,.0112],[.027,.0095]],s.copper,8))}}var he=e=>e.toFixed(4),Lo=`
vec3 lampGlass(vec3 p,vec4 m,vec3 n,vec3 e,float px){
  vec3 q=vec3(uDoorAt.xy+p.xy-uDoorLamp.xy,p.z-(uDoorLamp.z-uDoorAt.z)*uDoorAt.w); float u=m.x,v=m.y,sunny=step(0.,uDoorAt.w), facet=floor(atan(n.z,n.x)*.955+3.);

  vec2 lean=.0022*vec2(sin(v*6.+facet*2.1)+.4*sin(v*13.+u*2.),sin(u*3.+facet*1.7)*.8);
  vec3 s=q+vec3(lean.x*n.z,lean.y,-lean.x*n.x), eye=e;
  vec3 cup=s-eye*(dot(s.xz,eye.xz)/max(.03,dot(eye.xz,eye.xz))), back=2.*cup-s;
  float r=length(cup.xz), aa=px*.8;
  vec2 fl=vec2(r,cup.y-${he(Fe+.004)}); float tall=fl.y>0.?.36:.95; float flame=length(vec2(fl.x*(1.+13.*max(0.,fl.y)),fl.y*tall));
  float halo=exp(-15.*length(vec2(fl.x,fl.y*.66))), core=exp(-34.*length(vec2(fl.x,fl.y*.80))), on=uLanternOn;



  vec3 c=mix(mix(vec3(.105,.085,.070),vec3(.150,.120,.090),clamp(.6*halo,0.,1.)),mix(mix(vec3(.085,.026,.006),vec3(.30,.115,.024),clamp(1.5*halo*halo,0.,1.)),vec3(.98,.62,.24),clamp(1.3*core*core,0.,1.))*mix(.62,.86,smoothstep(.95,.35,v)),on);
  c*=.90+.20*drNoise(vec2(u*2.+facet*3.,v*5.));

  float g=mod(atan(back.z,back.x)+.5236,1.0472)-.5236, post=length(back.xz)*abs(sin(g)), rail=abs(back.y-${he(d*.7)});
  float inside=smoothstep(.0,.006,back.y)*smoothstep(${he(d)},${he(d-.006)},back.y);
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

  float edge=min((1.-abs(u))*.042,min(v,1.-v)*${he(d)});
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
`;var Zt=e=>fetch(e).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null),pt=(e,r)=>Y(async()=>{let n=await fetch(`./${e}?v=${r}`);if(!n.ok)throw new Error(`${e} ${n.status}`);return n.arrayBuffer()},e,tt).catch(()=>null),zo=e=>({crown:pt("crown.bin",e),foot:pt("tree-foot.bin",e)}),Po=()=>[fetch("./basis/basis_transcoder.js").then(e=>e.ok?e.text():null).catch(()=>null),Zt("./basis/basis_transcoder.wasm")];function ft(e,r,n=null){let t=!1,a=[],f=(e?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+r,i=()=>{t=!0;for(let s of a.splice(0))s(l)},l=n?new qe:me(new ue,f,"the sky",i);return n?.then(()=>me(new ue,f,"the sky",s=>{l.image=s.image,l.needsUpdate=!0,i()})),{map:l,phone:e,here(s){t?s(l):a.push(s)}}}var ye={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var eo=1.5,ut=[378,137],mt=[.85,.15],to=2.35,oo=[150,118,176],ro=[31,47,71],Ee=e=>e.toFixed(5),no="float skyRate(float v){ float r = "+Ee(ye.rateStops[0][1])+`;
`+ye.rateStops.slice(1).map(([e,r],n)=>{let[t]=ye.rateStops[n];return` r = mix(r, ${Ee(r)}, clamp((v - ${Ee(t)}) / ${Ee(e-t)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,ao=`uniform float uSkyShift, uSkyNear;
`+no+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,Me=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],dt=e=>`vec3(${[e>>16,e>>8&255,e&255].map(r=>r.toFixed(1)).join(",")})`,so=[[44,.84,.2,1.15,.52,.105,.62],[-70,.76,-.16,-1.25,.46,.095,.5],[168,.84,.18,1.2,.44,.09,.5]],ie=e=>e.toFixed(4),co=so.map(([e,r,n,t,a,f,i])=>{let l=e*Math.PI/180,s=[Math.cos(l),Math.sin(l)],g=Math.abs(t),k=Math.sign(t),p=[Math.cos(l+n),Math.sin(l+n)];return{at:[s[0]*r-k*p[0]*g,s[1]*r-k*p[1]*g],R:g,out:p.map(y=>y*k),half:a/g,wide:f,strong:i}}),io=`uniform sampler2D uAirTile; uniform float uAirDrift; varying vec3 vDomeDirection;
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
${co.map(e=>`    wisp(p, vec2(${e.at.map(ie)}), ${ie(e.R)}, vec2(${e.out.map(ie)}), ${ie(e.half)}, ${ie(e.wide)}, ${ie(e.strong)}, body, on);`).join(`
`)}
    tone = mix(tone, (textureLod(uAirTile, p * .19 + vec2(.13 + uAirDrift, .37), 4.).g - .5) * 1.1 * vec3(.30, .17, .10), over);
    ice = mix(ice, body * (.55 + .80 * smoothstep(.25, .80, textureLod(uAirTile, on + vec2(uAirDrift * 1.7, .44), 1.5).g)), over);
  }
  c *= 1. + tone;
  return c + ice * mix(vec3(62., 62., 46.), vec3(96., 76., 48.), sun);
}
`,lo=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${dt(Me[0][1])};
  ${Me.slice(1).map(([e,r],n)=>`c = mix(c, ${dt(r)}, clamp((t - ${Me[n][0].toFixed(2)}) / ${(e-Me[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,Ae=[.16,.72],Ge=(()=>{let r=1867.5*Math.tan(-12.196*Math.PI/180);return{r:2500,foot:r,high:2500*.747*Math.tan(28.74*Math.PI/180)-r,shore:.717,drawn:1.22}})(),ge={y:680,far:300,high:60};function po(e,r,n){let t=Array.from(e.index.array),a=e.attributes.position,f=[],i=[],l=Object.fromEntries(Object.entries(e.attributes).map(([p,y])=>[p,Array.from(y.array)])),s=new Map,g=(p,y)=>{p>y&&([p,y]=[y,p]);let v=p+"|"+y;if(!s.has(v)){let _=(ge.y-a.getY(p))/(a.getY(y)-a.getY(p));for(let[o,{itemSize:x}]of Object.entries(e.attributes))for(let h=0;h<x;h++)l[o].push(l[o][p*x+h]+(l[o][y*x+h]-l[o][p*x+h])*_);s.set(v,l.position.length/3-1)}return s.get(v)},k=(p,y)=>{for(let v=2;v<p.length;v++)y.push(p[0],p[v-1],p[v])};for(let p=r-n;p<r;p+=3){let y=[],v=[];for(let _=0;_<3;_++){let o=t[p+_],x=t[p+(_+1)%3],h=a.getY(o)>ge.y;if((h?y:v).push(o),h!==a.getY(x)>ge.y){let O=g(o,x);y.push(O),v.push(O)}}k(y,f),k(v,i)}for(let[p,y]of Object.entries(e.attributes))e.setAttribute(p,new Qe(l[p],y.itemSize));return e.setIndex([...t.slice(0,r-n),...f,...t.slice(r+2*n),...t.slice(r+n,r+2*n),...t.slice(r,r+n),...i]),i.length}function jo({scene:e,build:r,plate:n=null,phone:t=!1,halve:a,visibleSun:f,visibleSunOn:i,billow:l=!0,still:s=!1}){let g=new ae(new et(2900,48,32),new fe({side:Le,fog:!1,depthWrite:!1}));g.material.defines={USE_UV:""};let k={value:0};g.material.onBeforeCompile=m=>{m.uniforms.uAirTile=rt.air,m.uniforms.uAirDrift=k,m.uniforms.uVisibleSun=f,m.uniforms.uVisibleSunOn=i,m.vertexShader=`varying vec3 vDomeDirection;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),m.fragmentShader=Ue+io+lo+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = paintedSun(vDomeDirection, domeBlue(1.0 - vUv.y, gl_FragCoord.xy), 0.);`)},g.material.customProgramCacheKey=()=>"sky-dome",g.renderOrder=2,e.add(g);let p=m=>{a&&!t&&a(m),c.visible=!0},y=n?.phone===t?n:ft(t,r),v=y.map;t&&(v.userData.halved=!0),v.colorSpace=je,v.wrapS=Oe;let _={value:0},o={value:0},x={value:new Ve},h={value:0},O={value:new Xe},z=null;l&&(z=me(new ue,"./sky_billow.png?v="+r,"the clouds' slow life"),z.wrapS=Oe,z.wrapT=We,z.minFilter=Ke,z.generateMipmaps=!1);let oe=Ge.r,re=Ge.high,W=m=>new fe({map:v,side:Le,fog:!1,depthWrite:!1,transparent:m}),q=W(!0),Q=W(!1);q.onBeforeCompile=Q.onBeforeCompile=m=>{m.uniforms.uVisibleSun=f,m.uniforms.uVisibleSunOn=i,m.uniforms.uSkyShift=_,m.uniforms.uSkyNear=o,m.uniforms.uSkyHeads=x,z&&(m.uniforms.uSkyBillow=O,m.uniforms.uSkyBillowMap={value:z}),m.vertexShader=`varying vec3 vSkyDirection;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),m.fragmentShader=Ue+`varying vec3 vSkyDirection; uniform vec4 uSkyHeads;
`+ao+(z?`#define SKY_BILLOW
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
       diffuseColor.a *= 1.0 - smoothstep(${Ae[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${Ae[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let P=new ae(new Je(oe,oe,re,96,3,!0),q),pe=P.geometry,c=new ae(pe.clone(),Q);for(let m of[pe,c.geometry]){let{position:Z,uv:N}=m.attributes,C=97,V=[];[Ae[1],Ae[0]].forEach((J,K)=>{for(let j=(K+1)*C;j<(K+2)*C;j++)Z.setY(j,(J-.5)*re),N.setY(j,J)});for(let J of m===pe?[0,2]:[1])for(let K=0;K<C-1;K++){let j=J*C+K,De=j+C;V.push(j,De,j+1,De,De+1,j+1)}m.setIndex(V)}c.renderOrder=3,c.visible=!!v.version,P.add(c),y.here(p),P.position.y=Ge.foot+re/2,P.renderOrder=-2,P.onBeforeRender=c.onBeforeRender=(m,Z,N)=>{let C=N.matrixWorld.elements;o.value=1-Ye.smoothstep(Math.hypot(C[12]-14,C[14]),45,100)},e.add(P);let u=g.geometry.parameters.widthSegments*6,b=13.5*u,A=po(g.geometry,b,u);g.material.onBeforeRender=(m,Z,N,C)=>{let V=N.matrixWorld.elements,J=0;if(v.version&&P.visible&&q.visible&&q.opacity===1&&P.layers.test(N.layers)&&N.isPerspectiveCamera&&N.near<5&&V[12]**2+V[14]**2<ge.far**2&&V[13]>-100&&V[13]<ge.high){let K=N.projectionMatrix.elements;J=V[13]<0||K[2]||K[6]?u+A:2*u+A}C.setDrawRange(0,C.index.count-J)};let D=0,B=Math.PI*2,S=to*ye.billowPeak/Math.sqrt(1.5);function $(m){D=m;let Z=mt[0]*Math.sin(B*D/ut[0])+mt[1]*Math.sin(B*D/ut[1]);_.value=eo/360*Z,k.value=D/9e3,O.value.set(...ro.map(N=>S*Math.sin(B*D/N)))}let T=!1,L=0;function U(m){if(!h.value){x.value.w=L=0;return}L+=m,x.value.set(...oo.map(Z=>h.value*.095*(.5-.5*Math.cos(B*L/Z))),h.value)}function ne(m){s||(T||$(D+m),U(m))}let Re=new Promise(m=>y.here(()=>m()));return{hold(m){T=m},airDrift:k,panoTex:v,landed:Re,billowTex:z,dome:g,band:P,mid:c,shift:_,near:o,grown:h,update:ne,setTime:$,get t(){return D},set still(m){s=m}}}var vt=[4.6655,-1.6345],fo=.857,le=.099,uo=1.277;var G=[.19,1.071],Te={back:-7.812,face:-7.838,ledge:-7.861,iron:-7.866},xt=2.5*le-.016,qo=e=>2.815+.011*Math.sin(6*e),Vo=(e,r)=>[.0035*Math.sin((r*13+e)*4),.0045*Math.sin((r*13+e)*7)],M=e=>e.toFixed(4),Xo=`
vec3 shutterPaint(vec3 c, vec3 p, vec3 n){
  if(p.z<${M(Te.ledge-3e-4)}) return c;
  float cx=p.x>1.5?${M(vt[0])}:${M(vt[1])}, left=p.x>cx?1.:-1., centre=cx+left*${M(fo)}, v=p.y-2.815-.011*sin(6.*centre), s_=(p.x-centre)*left;
  if(abs(s_)>${M(2.5*le+8e-4)}||p.z<${M(Te.face-4e-4)}&&p.z>${M(Te.face-.0075)}&&v<.14) return c;
  bool batten=p.z<${M(Te.face-4e-4)}, ledge=batten&&min(abs(v-${M(G[0])}),abs(v-${M(G[1])}))<.0400;

  vec2 b0=vec2(-${M(2.5*le-.04)},${M(G[0]+.0395)}), bd=normalize(vec2(${M(xt-.04)},${M(G[1]-.0395)})-b0), bq=vec2(s_,v)-b0;
  float at=(p.x-centre)/${M(le)}+2.5, i=batten?9.+step(.6,v)+(ledge?0.:3.):floor(at), id=fract(sin(i*12.989+centre*7.31)*4375.85), id2=fract(id*37.7);
  vec2 g=ledge?vec2(p.x,p.y):batten?vec2(dot(bq,bd),dot(bq,vec2(-bd.y,bd.x))):vec2(p.y,p.x), s=vec2(.52,1.9), gx=dFdx(g), gy=dFdy(g); float px=max(length(dFdx(p)),length(dFdy(p)));
  vec4 t=textureGrad(uWoodTile,g*s+vec2(id*.71,id2),gx*s,gy*s); float hair=t.a-.5, fine=1.-smoothstep(.0012,.0050,px), k=px/.0195;

  c*=mix(vec3(.93,.98,1.04),vec3(1.07,1.03,.93),id);
  c*=mix(vec3(.86,.88,.92),vec3(1.06,1.05,1.02),woodCoat(t.r+.24*hair*fine,k,.52)); c*=mix(vec3(1.),vec3(.80,.85,.90),woodCoat(t.g+.24*hair*fine,k,.34)*.8); c*=mix(vec3(1.),vec3(1.20,1.19,1.12),woodCoat(t.b+.24*hair*fine,k,.22)*.75);
  c*=1.+.20*hair*fine;
  vec3 bare=mix(vec3(.335,.285,.215),vec3(.42,.345,.245),t.r)*(.92+.16*id2)*(1.+.55*hair*fine); bare=mix(bare,c,.36);
  float w=.0010+.8*px, nz=abs(.7654*n.x+.6436*n.z), arris=smoothstep(.10,.24,1.-nz)*(1.-smoothstep(.40,.62,1.-nz));
  c=mix(c,bare,arris*smoothstep(.30,.62,t.g)*(.45+.4*fine));
  if(batten){ float worn=ledge?.0015+.007*(t.g-.42)-min(${M(xt)}-abs(p.x-centre),.0395-abs(v-(v>.6?${M(G[1])}:${M(G[0])}))):.0010+.006*(t.g-.42)-(.036-abs(dot(bq,vec2(-bd.y,bd.x)))); return mix(c,bare,smoothstep(-w,w,worn)*.85); }
  float u=(fract(at)-.5)*${M(le)}, foot=v, head=${M(uo)}-v, end_=min(foot,head), low=step(foot,head), deep_=mix(id,id2,low);

  float tongue=(.0025+.015*deep_*deep_)*(.65+.7*t.r)+.006*(t.a-.5)*fine-end_, edge_=.0485-abs(u), nick=.024*(t.b-.56)+.005*(id2-.5)-edge_, gone=max(tongue,nick);

  float free_=${M(2.5*le)}-s_, grip=(.034+.026*(t.g-.5)+.012*(t.a-.5)*fine)-free_-.55*max(0.,abs(v-.70)-.11), turn=(.020+.014*(t.g-.5))-length(vec2(free_,max(0.,v-.06)))*.55;
  gone=max(gone,max(grip,turn)); c*=1.-.10*smoothstep(-.04,0.,max(grip,turn));
  c=mix(c,bare,smoothstep(-w,w,gone)); c*=1.-.30*fine*smoothstep(.0045,.0,abs(gone+.0030));

  c*=1.-.60*(1.-smoothstep(.0010,.0030+px,edge_))/(1.+px*180.); c*=1.+.20*smoothstep(.0012,.0,abs(edge_-.0065)-.0012)*step(px,.006)*step(u,0.);
  float under=min(v<${M(G[0])}?${M(G[0]-.0395)}-v:9.,v<${M(G[1])}?${M(G[1]-.0395)}-v:9.); c*=mix(vec3(1.),vec3(.55,.60,.72),step(0.,under)*smoothstep(w,-w,under-.016-.012*t.r));
  return abs(n.y)>.7?bare*.72:c; }
`;export{vt as a,fo as b,le as c,uo as d,G as e,Te as f,xt as g,qo as h,Vo as i,Xo as j,go as k,wo as l,He as m,jt as n,So as o,_o as p,Yt as q,Eo as r,Xt as s,Do as t,Lo as u,Ue as v,zo as w,Po as x,ft as y,ao as z,Me as A,Ge as B,jo as C};
