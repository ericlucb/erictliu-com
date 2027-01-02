import{b as ot,c as $e,k as ve,o as Ie}from"./chunk-WXHWHCYJ.js";import{a as rt}from"./chunk-MM4GZ3CX.js";import{i as de,j as Be}from"./chunk-C5JFKA5F.js";import{a as Y,b as tt,f as me}from"./chunk-3U6JVE7L.js";import{Ab as Je,Ba as w,C as Ke,Da as fe,Fa as we,Fb as et,Ha as Qe,Ia as Ze,Ja as ae,Ub as ue,ba as je,f as Le,ja as Ye,oa as qe,pa as Ve,ta as Xe,w as Oe,x as We}from"./chunk-VFDOUCKO.js";var ht="dde16cbb",yt="c1bb32b0",gt="afb5c3bd",wt="d3adeafc",{sin:xe,PI:ee,max:Se,min:te}=Math,bt=.875,H=(e,o)=>{let n=xe(e*127.1+o*311.7)*43758.5453;return n-Math.floor(n)},E=(e,o,n)=>{let t=te(1,Se(0,(n-e)/(o-e)));return t*t*(3-2*t)},St=new w(10246718),_t=new w(11233868),nt=new w(1511951),kt=new w(8275504),ze=new w(3812391),Et=new w(9077624),Mt=new w(7104095),At=new w(7027234),Tt=new w(3421745),A=new w,at=new w(3095094),st=new w(4870732),_e=new w(5910042),Rt=new w(9391912),Dt=new w(5326650),Lt=new w(9144188),Ot=new w(7105122),ct=new w(5200428),it=new w(3946544),lt=new w(6968896),Pe=new w(8748138),Ne=new w(2892827),Bt=new w(4602667),$t=new w(4608046),It=new w(10787462),zt=new w(9325621),Pt=new w(7026215),Nt=new w(10904901),Ct=new w(9071156),Ht=new w(5928033),Ce={x:7.5,z:-7.782-.045-.3,tap:-ee/2-.44};function Ft(e,o,n,t){let a=H(t[0]*31+t[2]*7,t[1]*13),p=.5+.5*xe(o*2*ee*3+t[0]);switch(Math.round(e)){case 1:{let i=Math.floor(o*9+.5*H(t[0],2)),l=.5+.5*Se(0,Math.cos((o-bt)*2*ee))**1.4,s=.78-(.2+.34*H(i,7))*l,y=E(.2,.8,.5+.5*xe(o*2*ee*9+2.3*H(i,3)))*E(s,.9,n)*l,M=E(.6,.9,n+.07*(H(i,11)-.5)+.04*(a-.5))*(.5+.42*l),f=E(.87,.9,n);return A.copy(t[0]<0?_t:St).lerp(kt,.35*a+.25*p*E(.1,.6,n)).lerp(ze,te(.92,.78*M+.75*y*(.75+.25*a))),A.lerp(nt,.94*f)}case 2:return A.copy(nt).multiplyScalar(.75+.25*a);case 3:return A.copy(Et).lerp(Mt,.45*a+.3*E(.6,1,n)).lerp(ze,.18*E(.75,1,n));case 4:{let i=te(1,n*(.7+.6*a));return A.copy(at).lerp(st,.25*a).lerp(_e,E(.15,.55,i)*.75).lerp(Rt,E(.55,.95,i)*.5)}case 5:return A.copy(Tt).lerp(Dt,te(1,n)*(.6+.4*a)).lerp(_e,.25*a);case 7:return A.copy(Lt).lerp(Ot,.45*a+.35*E(.3,0,Math.abs(o-.5))).lerp(ct,.55*E(.82,1,n)*(.5+.5*a)+.3*E(.6,1,Math.abs(o-.5)*2)*a);case 8:return A.copy(it).lerp(At,.5*a);case 9:return A.copy(Ct).lerp(it,.45+.3*a).lerp(Ht,.35*E(.4,1,a));case 21:{let i=Math.floor(o),l=o-i,s=Math.atan2(t[2]-Ce.z,t[0]-Ce.x),y=Math.abs((s-Ce.tap+3*ee)%(2*ee)-ee),M=n,f=E(.1,0,Math.min(l,1-l)),h=E(.18,.02,y)*E(.2,.02,M),x=E(.16,0,M)*(.6+.4*H(i,9)),k=E(-.2,.9,Math.sin(s)),g=[.07,.27,.76,.96].reduce((r,u)=>Se(r,M<u?E(.05,0,u-M):0),0);return A.copy(lt).lerp(Pe,Se(0,.22+.26*H(i,4)+.1*xe(l*9+i)-.25*k)).lerp(Bt,.45*g+.35*k*E(.5,0,M)).lerp($t,te(.85,.7*x+.75*h)).lerp(Ne,.72*f)}case 22:return A.copy(It).lerp(Pe,.4*H(Math.floor(o),5)).lerp(Ne,.25*a);case 23:{let i=Math.floor(n),l=.5+.5*xe(o*23+i*4.1+6*H(i,1));return A.copy(lt).lerp(Pe,.45+.25*l).lerp(Ne,.3*E(.82,1,Math.abs(o))+.1*a)}case 24:{let i=H(Math.floor(o),3),l=H(Math.floor(o),8);return A.copy(zt).lerp(i<.5?Pt:Nt,Math.abs(i-.5)*1.3).lerp(ct,.3*E(.07,0,t[1])*l).lerp(ze,.1*a)}default:return A.copy(at).lerp(st,.2*a).lerp(_e,te(1,n+.3*a)*.55)}}function Gt(e){let o=e.reduce((r,u)=>r+u.pos.length/3,0),n=new Float32Array(o*3),t=new Float32Array(o*3),a=new(o<65536?Uint16Array:Uint32Array)(e.reduce((r,u)=>r+u.index.length,0)),p=new Float32Array(o*3),i=0,l=0;for(let r of e){n.set(r.pos,i*3),t.set(r.made,i*3);for(let u=0;u<r.index.length;u++)a[l+u]=r.index[u]+i;i+=r.pos.length/3,l+=r.index.length}for(let r=0;r<o;r++){let u=Ft(t[r*3+2],t[r*3],t[r*3+1],[n[r*3],n[r*3+1],n[r*3+2]]);p.set([u.r,u.g,u.b],r*3)}let s=new Ze;s.setAttribute("position",new we(n,3)),s.setAttribute("color",new we(p,3)),s.setIndex(new we(a,1)),s.computeVertexNormals();let y=s.attributes.normal.array,M=new w(7305072);for(let r=0;r<o;r++)if(Math.round(t[r*3+2])===4&&n[r*3+1]>4.1){let u=te(1,.5*Math.max(0,-y[r*3+1])+.55*Math.abs(y[r*3]));u>0&&(A.setRGB(p[r*3],p[r*3+1],p[r*3+2]).lerp(M,.65*u),p.set([A.r,A.g,A.b],r*3))}let f=new w(9937309);for(let r=0;r<o;r++)if(Math.round(t[r*3+2])===4&&n[r*3+1]>4.1&&Math.abs(y[r*3])<.5){let u=.55*E(.55,.95,y[r*3+1])+.3*E(-.05,.55,y[r*3+1]);u>0&&(A.setRGB(p[r*3],p[r*3+1],p[r*3+2]).lerp(f,u),p.set([A.r,A.g,A.b],r*3))}let h=new Map;for(let r=0;r<o;r++)if(Math.round(t[r*3+2])===4&&n[r*3+1]>4.1&&Math.abs(y[r*3])>.9){let u=Math.round(n[r*3]*50),_=h.get(u);_||h.set(u,_={lo:1e9,hi:-1e9,back:-1e9,front:1e9,at:[]}),_.lo=Math.min(_.lo,n[r*3+1]),_.hi=Math.max(_.hi,n[r*3+1]),_.back=Math.max(_.back,n[r*3+2]),_.front=Math.min(_.front,n[r*3+2]),_.at.push(r)}let x=new w(6253926),k=new w(12104354),g=new w(3884609);for(let r of h.values())for(let u of r.at){let _=(n[u*3+1]-r.lo)/Math.max(1e-4,r.hi-r.lo),I=(r.back-n[u*3+2])/Math.max(1e-4,r.back-r.front);A.copy(g).lerp(x,E(0,.55,_)).lerp(k,.85*E(.78,1,_)*E(.3,.8,I)).lerp(_e,.45*E(.35,0,_)*E(.5,0,I)),p.set([A.r,A.g,A.b],u*3)}return s.computeBoundingBox(),s.computeBoundingSphere(),s}function go(e){let o=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);e.onBeforeCompile=(t,a)=>{o&&o.call(e,t,a),t.vertexShader=`varying vec3 vOldSoffit;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vOldSoffit = position;`),t.fragmentShader=`varying vec3 vOldSoffit;
`+t.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
  if ((vOldSoffit.x < -4.99 || vOldSoffit.x > 7.92) && vOldSoffit.y > 4.55 && fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))) > smoothstep(.012, .022, length(fwidth(vOldSoffit)))) discard;`)},e.customProgramCacheKey=()=>(n?n():"")+"|old-soffit-off",e.needsUpdate=!0}var be=.15,Ut=.25,Wt=e=>ot&&e.min.z<-7.3&&(e.min.x+e.max.x)/2>Ie[1]&&(e.min.x+e.max.x)/2<Ie[2];function wo(e){e.boundingBox||e.computeBoundingBox();let o=e.boundingBox,n=o.max.z-o.min.z<o.max.x-o.min.x,t=n?o.min.z:o.min.x,a=n?t>-3.52?ve.front+be:ve.back-(Wt(o)?Ut:be):t>1.47?ve.east+be:ve.west-be;return n?e.translate(0,0,a-t):e.translate(a-t,0,0),e.computeBoundingBox(),e.computeBoundingSphere(),a-t}var He={value:null},Kt=null;function jt(e="./interior/",o=ht,n=wt,t=yt,a=gt){return Kt??=(async()=>{let{MeshoptDecoder:p}=await Y(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the outside's reader"),i=typeof WebAssembly=="object"&&p.supported?p:(await Y(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the outside's reader")).MeshoptDecoder,l=(g,r)=>fetch(e+g+"?v="+r).then(u=>{if(!u.ok)throw new Error(g+" "+u.status);return u.arrayBuffer()}),s=Y(()=>l("outside-wood.bin",n),"the outside's joinery",3).catch(g=>(console.warn("the boxes and shutters are the code's own:",g),null)),y=Y(()=>l("outside-lamp.bin",t),"the doors' lanterns",3).catch(g=>(console.warn("the lanterns are the code's own:",g),null)),M=Y(()=>l("outside-gable.bin",a),"the butt",3).catch(g=>(console.warn("the butt is not laid:",g),null)),f=await Y(()=>l("outside.bin",o),"the outside's pieces"),h=await s,x=await y,k=await M;return await i.ready,He.value={...de(i,f),...h?de(i,h):{},...x?de(i,x):{},...k?de(i,k):{}}})().catch(p=>(console.warn("the outside's made pieces are not laid:",p),null))}var So=(e,o=$e)=>o&&e===2?"casing_dormer":`casing_${e}`;function _o(e,o,n,t=null){return jt().then(a=>{if(!a)return[];let p=new fe({vertexColors:!0,name:"the outside made"});o(p);let i=[t?null:"pots","gutter",$e?"gutter_stops":"gutter_span","brackets","hopper","pipe","butt","stand"].map(s=>s&&(a[n?s:s+"_far"]||a[s])).filter(Boolean).concat(t?[t]:[]),l=new ae(Gt(i),p);return l.name="IQ_made_outside",l.castShadow=l.receiveShadow=!0,l.matrixAutoUpdate=!1,l.userData.houseWarp=!0,e.add(l),[l]})}var se=[2.377,1.745,-8.098],ce=[1.119,1.435,.978],Yt={value:0},ke=e=>e.toFixed(3),Eo=`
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
`;var{sin:F,cos:z,PI:X,min:qt}=Math,Vt=2*X,v=.235,Fe=.1,Xt={front:{x:ce[0],y:ce[1]-Fe,z:ce[2],wall:.76},rear:{x:se[0],y:se[1]-Fe,z:se[2],wall:-7.785}};function Qt(e,{x:o,y:n,z:t,wall:a},p,i,l){let s=He.value,y=i?"":"_far",M=s?.["lantern"+y],f=s?.[`lantern_arm_${l}${y}`];if(!M||!f)return!1;let h=e.index.length;if(e.id=80,Be(M,([x,k,g])=>[o+x,n+k,t+p*g],e.put,e.index),e.id=87,Be(f,([x,k,g])=>[o+x,n+k,a+p*g],e.put,e.index),p<0)for(let x=h;x<e.index.length;x+=3){let k=e.index[x+1];e.index[x+1]=e.index[x+2],e.index[x+2]=k}return!0}function Do(e,o,n,t){if(Qt(e,o,n,t,o===Xt.front?"front":"rear"))return;let{x:a,y:p,z:i}=o,l=Math.abs(o.z-o.wall),s={iron:3,dark:7,lamp:8,copper:9},y=(c,m,b)=>[a+c,p+m,o.wall+n*b],M=c=>c.map(m=>y(...m)),f=(c,m)=>{let b=e.index.length,R=[],L=e.put;e.put=(S,...$)=>{let D=L(S,...$);return R[D]=S,D},m(),e.put=L;let B=0;for(let S=b;S<e.index.length;S+=3){let[$,D,O]=[0,1,2].map(G=>R[e.index[S+G]].map((ne,Re)=>ne-c[Re]));B+=$[0]*(D[1]*O[2]-D[2]*O[1])+$[1]*(D[2]*O[0]-D[0]*O[2])+$[2]*(D[0]*O[1]-D[1]*O[0])}if(B<0)for(let S=b;S<e.index.length;S+=3){let $=e.index[S+1];e.index[S+1]=e.index[S+2],e.index[S+2]=$}},h=(c,m,b=!1)=>f([a,p+(c[0][0]+c.at(-1)[0])/2,i],()=>{for(let R=0;R<6;R++)e.net(c.length-1,1,(L,B,S,$)=>{let D=(R+S)*X/3,[O,G]=c[$];e.put([a+G*z(D),p+O,i+G*F(D)],b?L*2-1:G*L,b?O/v:O,m)})}),x=(c,m,b)=>f([a,p+c[0][0],i],()=>e.turned([a,p,i],[0,1,0],c,m,b)),k=c=>.074+.029*c/v;e.id=80,h([[0,k(0)-.004],[v,k(v)-.004]],s.lamp,!0),e.id=81,h(t?[[-.05,.01],[-.046,.03],[-.031,.05],[-.017,.08],[-.007,.087],[.003,.087],[.004,.066]]:[[-.05,.01],[-.017,.08],[.003,.087],[.004,.066]],s.iron),t&&x([[-.086,0],[-.083,.0065],[-.075,.0098],[-.067,.0065],[-.062,.005],[-.05,.014]],s.iron,9);for(let c=0;c<6;c++){let m=c*X/3,b=R=>[a+k(R)*z(m),p+R,i+k(R)*F(m)];f([a+.09*z(m),p+v/2,i+.09*F(m)],()=>e.cord([b(-.004),b(v+.002)],t?.0066:.006,s.iron,t?6:3,null,[z(m),0,F(m)]))}if(t){let c=v*.7,m=k(c);h([[c-.0042,m-.01],[c-.0042,m+.0022],[c+.0042,m+.0028],[c+.0042,m-.01]],s.iron)}if(h([[v-.005,.092],[v-.005,.112],[v+.01,.112]],s.iron),e.id=82,h(t?[[v+.012,.1],[v+.004,.134],[v+.01,.135],[v+.023,.113],[v+.041,.083],[v+.06,.057],[v+.08,.043],[v+.082,.02]]:[[v+.004,.134],[v+.041,.083],[v+.08,.043]],s.copper),e.id=83,x([[v+.076,.03],[v+.108,.03]],s.dark,t?10:6),t)for(let c=0;c<6;c++){let m=(c+.5)*X/3,b=.034;f([a+b*z(m),p+v+.09,i+b*F(m)],()=>e.cord([[a+b*z(m),p+v+.074,i+b*F(m)],[a+b*z(m),p+v+.108,i+b*F(m)]],.005,s.copper,4,null,[z(m),0,F(m)]))}e.id=84,h([[v+.104,.03],[v+.102,.053],[v+.107,.054],[v+.12,.035],[v+.133,.015],[v+.139,.008]],s.copper),t&&x([[v+.134,.008],[v+.141,.0125],[v+.149,.0125],[v+.156,.006],[v+.158,.004],[v+.16,0]],s.copper,10),e.id=85;let g=v+.222,r=(c,m,b)=>Array.from({length:t?15:7},(R,L,B=t?14:6)=>{let S=L/B*Vt;return[a+(b?c*z(S):0),m+c*F(S),i+(b?0:c*z(S))]});f([a,p+v+.172,i],()=>e.cord(r(.0165,p+v+.173,!0),.0032,s.iron,t?6:3,null,[0,.01,1])),t&&f([a,p+v+.2,i],()=>e.cord(r(.015,p+v+.2005,!1),.0032,s.iron,6,null,[1,.01,0]));let u=g-.07,_=[[-.15,8e-4],[-.141,.0085],[-.126,.0165],[-.11,.015],[-.098,.0085],[-.09,.01],[-.078,.0205],[.078,.0205],[.09,.01],[.098,.0085],[.11,.015],[.126,.0165],[.141,.0085],[.15,8e-4]],I=t?_:[_[0],_[2],_[4],_[6],_[7],_[9],_[11],_[13]];if(e.id=86,f(y(0,u,-.004),()=>{for(let c=0;c<(t?4:1);c++)e.net(I.length-1,1,(m,b,R,L)=>{let[B,S]=I[L],$=qt(.004,S*.45),D=.0085,O=t?[[-S,-.004],[-S+$,D],[0,D+(Math.abs(B)>.1?.0034:6e-4)],[S-$,D],[S,-.004]][c+R]:[R?S:-S,D];e.put(y(O[0],u+B,O[1]),O[0],B,s.iron)})}),t)for(let c of[-.05,.05]){let m=y(0,u+c,.008);f(m,()=>e.turned(m,[0,0,n],[[0,.0098],[.002,.0098],[.0025,.008],[.0062,.007],[.0085,.004],[.0092,0]],s.copper,9))}let oe=(c,m,b,R,L,B,S)=>Array.from({length:S+1},($,D)=>{let O=D/S,G=L+B*O,ne=b+(R-b)*O**.8;return[0,m+ne*F(G),c+ne*z(G)]}),re=(c,m)=>{let b=M(c),R=b[b.length>>1];f(R,()=>e.cord(b,m,s.iron,t?6:3,t?L=>1+.1*z(4*L):null,[1,0,0]))};e.id=87,re([[0,g,.004],[0,g,l*.5],[0,g,l-.004],...oe(l+.004,g+.031,.031,.007,-X/2,t?8.4:5,t?22:6)],c=>.0078-.0036*c);let W=.02,q=g-.15,Q=l*.66-W,P=.137,pe=Array.from({length:t?11:4},(c,m,b=t?10:3)=>{let R=m/b*X/2;return[0,q+P*F(R),W+Q*(1-z(R))]});if(re([...oe(W+.021,q,.021,.005,X,t?7.2:4,t?16:4).reverse(),...pe.slice(1),...oe(W+Q,q+P-.02,.02,.005,X/2,t?-7:-4,t?16:4).slice(1)],c=>.0068-.003*Math.abs(2*c-1)),t){let c=y(0,g-.006,W+Q*.93);f(c,()=>e.turned(y(0,g-.0185,W+Q*.93),[0,1,0],[[0,.0095],[.003,.0112],[.024,.0112],[.027,.0095]],s.copper,8))}}var he=e=>e.toFixed(4),Lo=`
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

  float g=mod(atan(back.z,back.x)+.5236,1.0472)-.5236, post=length(back.xz)*abs(sin(g)), rail=abs(back.y-${he(v*.7)});
  float inside=smoothstep(.0,.006,back.y)*smoothstep(${he(v)},${he(v-.006)},back.y);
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

  float edge=min((1.-abs(u))*.042,min(v,1.-v)*${he(v)});
  return c*mix(.42,1.,smoothstep(.0045,.0150,edge));
}
`;var Ge=`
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
`;var Zt=e=>fetch(e).then(o=>o.ok?o.arrayBuffer():null).catch(()=>null),pt=(e,o)=>Y(async()=>{let n=await fetch(`./${e}?v=${o}`);if(!n.ok)throw new Error(`${e} ${n.status}`);return n.arrayBuffer()},e,tt).catch(()=>null),zo=e=>({crown:pt("crown.bin",e),foot:pt("tree-foot.bin",e)}),Po=()=>[fetch("./basis/basis_transcoder.js").then(e=>e.ok?e.text():null).catch(()=>null),Zt("./basis/basis_transcoder.wasm")];function ft(e,o,n=null){let t=!1,a=[],p=(e?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+o,i=()=>{t=!0;for(let s of a.splice(0))s(l)},l=n?new qe:me(new ue,p,"the sky",i);return n?.then(()=>me(new ue,p,"the sky",s=>{l.image=s.image,l.needsUpdate=!0,i()})),{map:l,phone:e,here(s){t?s(l):a.push(s)}}}var ye={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var eo=1.5,ut=[378,137],mt=[.85,.15],to=2.35,oo=[150,118,176],ro=[31,47,71],Ee=e=>e.toFixed(5),no="float skyRate(float v){ float r = "+Ee(ye.rateStops[0][1])+`;
`+ye.rateStops.slice(1).map(([e,o],n)=>{let[t]=ye.rateStops[n];return` r = mix(r, ${Ee(o)}, clamp((v - ${Ee(t)}) / ${Ee(e-t)}, 0.0, 1.0));`}).join(`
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
`,Me=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],dt=e=>`vec3(${[e>>16,e>>8&255,e&255].map(o=>o.toFixed(1)).join(",")})`,so=[[44,.84,.2,1.15,.52,.105,.62],[-70,.76,-.16,-1.25,.46,.095,.5],[168,.84,.18,1.2,.44,.09,.5]],ie=e=>e.toFixed(4),co=so.map(([e,o,n,t,a,p,i])=>{let l=e*Math.PI/180,s=[Math.cos(l),Math.sin(l)],y=Math.abs(t),M=Math.sign(t),f=[Math.cos(l+n),Math.sin(l+n)];return{at:[s[0]*o-M*f[0]*y,s[1]*o-M*f[1]*y],R:y,out:f.map(h=>h*M),half:a/y,wide:p,strong:i}}),io=`uniform sampler2D uAirTile; uniform float uAirDrift; varying vec3 vDomeDirection;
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
  ${Me.slice(1).map(([e,o],n)=>`c = mix(c, ${dt(o)}, clamp((t - ${Me[n][0].toFixed(2)}) / ${(e-Me[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,Ae=[.16,.72],Ue=(()=>{let o=1867.5*Math.tan(-12.196*Math.PI/180);return{r:2500,foot:o,high:2500*.747*Math.tan(28.74*Math.PI/180)-o,shore:.717,drawn:1.22}})(),ge={y:680,far:300,high:60};function po(e,o,n){let t=Array.from(e.index.array),a=e.attributes.position,p=[],i=[],l=Object.fromEntries(Object.entries(e.attributes).map(([f,h])=>[f,Array.from(h.array)])),s=new Map,y=(f,h)=>{f>h&&([f,h]=[h,f]);let x=f+"|"+h;if(!s.has(x)){let k=(ge.y-a.getY(f))/(a.getY(h)-a.getY(f));for(let[g,{itemSize:r}]of Object.entries(e.attributes))for(let u=0;u<r;u++)l[g].push(l[g][f*r+u]+(l[g][h*r+u]-l[g][f*r+u])*k);s.set(x,l.position.length/3-1)}return s.get(x)},M=(f,h)=>{for(let x=2;x<f.length;x++)h.push(f[0],f[x-1],f[x])};for(let f=o-n;f<o;f+=3){let h=[],x=[];for(let k=0;k<3;k++){let g=t[f+k],r=t[f+(k+1)%3],u=a.getY(g)>ge.y;if((u?h:x).push(g),u!==a.getY(r)>ge.y){let _=y(g,r);h.push(_),x.push(_)}}M(h,p),M(x,i)}for(let[f,h]of Object.entries(e.attributes))e.setAttribute(f,new Qe(l[f],h.itemSize));return e.setIndex([...t.slice(0,o-n),...p,...t.slice(o+2*n),...t.slice(o+n,o+2*n),...t.slice(o,o+n),...i]),i.length}function jo({scene:e,build:o,plate:n=null,phone:t=!1,halve:a,visibleSun:p,visibleSunOn:i,billow:l=!0,still:s=!1}){let y=new ae(new et(2900,48,32),new fe({side:Le,fog:!1,depthWrite:!1}));y.material.defines={USE_UV:""};let M={value:0};y.material.onBeforeCompile=d=>{d.uniforms.uAirTile=rt.air,d.uniforms.uAirDrift=M,d.uniforms.uVisibleSun=p,d.uniforms.uVisibleSunOn=i,d.vertexShader=`varying vec3 vDomeDirection;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),d.fragmentShader=Ge+io+lo+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = paintedSun(vDomeDirection, domeBlue(1.0 - vUv.y, gl_FragCoord.xy), 0.);`)},y.material.customProgramCacheKey=()=>"sky-dome",y.renderOrder=2,e.add(y);let f=d=>{a&&!t&&a(d),c.visible=!0},h=n?.phone===t?n:ft(t,o),x=h.map;t&&(x.userData.halved=!0),x.colorSpace=je,x.wrapS=Oe;let k={value:0},g={value:0},r={value:new Ve},u={value:0},_={value:new Xe},I=null;l&&(I=me(new ue,"./sky_billow.png?v="+o,"the clouds' slow life"),I.wrapS=Oe,I.wrapT=We,I.minFilter=Ke,I.generateMipmaps=!1);let oe=Ue.r,re=Ue.high,W=d=>new fe({map:x,side:Le,fog:!1,depthWrite:!1,transparent:d}),q=W(!0),Q=W(!1);q.onBeforeCompile=Q.onBeforeCompile=d=>{d.uniforms.uVisibleSun=p,d.uniforms.uVisibleSunOn=i,d.uniforms.uSkyShift=k,d.uniforms.uSkyNear=g,d.uniforms.uSkyHeads=r,I&&(d.uniforms.uSkyBillow=_,d.uniforms.uSkyBillowMap={value:I}),d.vertexShader=`varying vec3 vSkyDirection;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),d.fragmentShader=Ge+`varying vec3 vSkyDirection; uniform vec4 uSkyHeads;
`+ao+(I?`#define SKY_BILLOW
uniform vec3 uSkyBillow; uniform sampler2D uSkyBillowMap;
`:"")+d.fragmentShader,d.fragmentShader=d.fragmentShader.replace("#include <map_fragment>",`{ float hv = 0.717; float v = vMapUv.y;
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
         diffuseColor *= sampledDiffuseColor; }`),d.fragmentShader=d.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(${Ae[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${Ae[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let P=new ae(new Je(oe,oe,re,96,3,!0),q),pe=P.geometry,c=new ae(pe.clone(),Q);for(let d of[pe,c.geometry]){let{position:Z,uv:N}=d.attributes,C=97,V=[];[Ae[1],Ae[0]].forEach((J,K)=>{for(let j=(K+1)*C;j<(K+2)*C;j++)Z.setY(j,(J-.5)*re),N.setY(j,J)});for(let J of d===pe?[0,2]:[1])for(let K=0;K<C-1;K++){let j=J*C+K,De=j+C;V.push(j,De,j+1,De,De+1,j+1)}d.setIndex(V)}c.renderOrder=3,c.visible=!!x.version,P.add(c),h.here(f),P.position.y=Ue.foot+re/2,P.renderOrder=-2,P.onBeforeRender=c.onBeforeRender=(d,Z,N)=>{let C=N.matrixWorld.elements;g.value=1-Ye.smoothstep(Math.hypot(C[12]-14,C[14]),45,100)},e.add(P);let m=y.geometry.parameters.widthSegments*6,b=13.5*m,R=po(y.geometry,b,m);y.material.onBeforeRender=(d,Z,N,C)=>{let V=N.matrixWorld.elements,J=0;if(x.version&&P.visible&&q.visible&&q.opacity===1&&P.layers.test(N.layers)&&N.isPerspectiveCamera&&N.near<5&&V[12]**2+V[14]**2<ge.far**2&&V[13]>-100&&V[13]<ge.high){let K=N.projectionMatrix.elements;J=V[13]<0||K[2]||K[6]?m+R:2*m+R}C.setDrawRange(0,C.index.count-J)};let L=0,B=Math.PI*2,S=to*ye.billowPeak/Math.sqrt(1.5);function $(d){L=d;let Z=mt[0]*Math.sin(B*L/ut[0])+mt[1]*Math.sin(B*L/ut[1]);k.value=eo/360*Z,M.value=L/9e3,_.value.set(...ro.map(N=>S*Math.sin(B*L/N)))}let D=!1,O=0;function G(d){if(!u.value){r.value.w=O=0;return}O+=d,r.value.set(...oo.map(Z=>u.value*.095*(.5-.5*Math.cos(B*O/Z))),u.value)}function ne(d){s||(D||$(L+d),G(d))}let Re=new Promise(d=>h.here(()=>d()));return{hold(d){D=d},airDrift:M,panoTex:x,landed:Re,billowTex:I,dome:y,band:P,mid:c,shift:k,near:g,grown:u,update:ne,setTime:$,get t(){return L},set still(d){s=d}}}var vt=[4.6655,-1.6345],fo=.857,le=.099,uo=1.277;var U=[.19,1.071],Te={back:-7.812,face:-7.838,ledge:-7.861,iron:-7.866},xt=2.5*le-.016,qo=e=>2.815+.011*Math.sin(6*e),Vo=(e,o)=>[.0035*Math.sin((o*13+e)*4),.0045*Math.sin((o*13+e)*7)],T=e=>e.toFixed(4),Xo=`
vec3 shutterPaint(vec3 c, vec3 p, vec3 n){
  if(p.z<${T(Te.ledge-3e-4)}) return c;
  float cx=p.x>1.5?${T(vt[0])}:${T(vt[1])}, left=p.x>cx?1.:-1., centre=cx+left*${T(fo)}, v=p.y-2.815-.011*sin(6.*centre), s_=(p.x-centre)*left;
  if(abs(s_)>${T(2.5*le+8e-4)}||p.z<${T(Te.face-4e-4)}&&p.z>${T(Te.face-.0075)}&&v<.14) return c;
  bool batten=p.z<${T(Te.face-4e-4)}, ledge=batten&&min(abs(v-${T(U[0])}),abs(v-${T(U[1])}))<.0400;

  vec2 b0=vec2(-${T(2.5*le-.04)},${T(U[0]+.0395)}), bd=normalize(vec2(${T(xt-.04)},${T(U[1]-.0395)})-b0), bq=vec2(s_,v)-b0;
  float at=(p.x-centre)/${T(le)}+2.5, i=batten?9.+step(.6,v)+(ledge?0.:3.):floor(at), id=fract(sin(i*12.989+centre*7.31)*4375.85), id2=fract(id*37.7);
  vec2 g=ledge?vec2(p.x,p.y):batten?vec2(dot(bq,bd),dot(bq,vec2(-bd.y,bd.x))):vec2(p.y,p.x), s=vec2(.52,1.9), gx=dFdx(g), gy=dFdy(g); float px=max(length(dFdx(p)),length(dFdy(p)));
  vec4 t=textureGrad(uWoodTile,g*s+vec2(id*.71,id2),gx*s,gy*s); float hair=t.a-.5, fine=1.-smoothstep(.0012,.0050,px), k=px/.0195;

  c*=mix(vec3(.93,.98,1.04),vec3(1.07,1.03,.93),id);
  c*=mix(vec3(.86,.88,.92),vec3(1.06,1.05,1.02),woodCoat(t.r+.24*hair*fine,k,.52)); c*=mix(vec3(1.),vec3(.80,.85,.90),woodCoat(t.g+.24*hair*fine,k,.34)*.8); c*=mix(vec3(1.),vec3(1.20,1.19,1.12),woodCoat(t.b+.24*hair*fine,k,.22)*.75);
  c*=1.+.20*hair*fine;
  vec3 bare=mix(vec3(.335,.285,.215),vec3(.42,.345,.245),t.r)*(.92+.16*id2)*(1.+.55*hair*fine); bare=mix(bare,c,.36);
  float w=.0010+.8*px, nz=abs(.7654*n.x+.6436*n.z), arris=smoothstep(.10,.24,1.-nz)*(1.-smoothstep(.40,.62,1.-nz));
  c=mix(c,bare,arris*smoothstep(.30,.62,t.g)*(.45+.4*fine));
  if(batten){ float worn=ledge?.0015+.007*(t.g-.42)-min(${T(xt)}-abs(p.x-centre),.0395-abs(v-(v>.6?${T(U[1])}:${T(U[0])}))):.0010+.006*(t.g-.42)-(.036-abs(dot(bq,vec2(-bd.y,bd.x)))); return mix(c,bare,smoothstep(-w,w,worn)*.85); }
  float u=(fract(at)-.5)*${T(le)}, foot=v, head=${T(uo)}-v, end_=min(foot,head), low=step(foot,head), deep_=mix(id,id2,low);

  float tongue=(.0025+.015*deep_*deep_)*(.65+.7*t.r)+.006*(t.a-.5)*fine-end_, edge_=.0485-abs(u), nick=.024*(t.b-.56)+.005*(id2-.5)-edge_, gone=max(tongue,nick);

  float free_=${T(2.5*le)}-s_, grip=(.034+.026*(t.g-.5)+.012*(t.a-.5)*fine)-free_-.55*max(0.,abs(v-.70)-.11), turn=(.020+.014*(t.g-.5))-length(vec2(free_,max(0.,v-.06)))*.55;
  gone=max(gone,max(grip,turn)); c*=1.-.10*smoothstep(-.04,0.,max(grip,turn));
  c=mix(c,bare,smoothstep(-w,w,gone)); c*=1.-.30*fine*smoothstep(.0045,.0,abs(gone+.0030));

  c*=1.-.60*(1.-smoothstep(.0010,.0030+px,edge_))/(1.+px*180.); c*=1.+.20*smoothstep(.0012,.0,abs(edge_-.0065)-.0012)*step(px,.006)*step(u,0.);
  float under=min(v<${T(U[0])}?${T(U[0]-.0395)}-v:9.,v<${T(U[1])}?${T(U[1]-.0395)}-v:9.); c*=mix(vec3(1.),vec3(.55,.60,.72),step(0.,under)*smoothstep(w,-w,under-.016-.012*t.r));
  return abs(n.y)>.7?bare*.72:c; }
`;export{vt as a,fo as b,le as c,uo as d,U as e,Te as f,xt as g,qo as h,Vo as i,Xo as j,go as k,wo as l,He as m,jt as n,So as o,_o as p,Yt as q,Eo as r,Xt as s,Do as t,Lo as u,Ge as v,zo as w,Po as x,ft as y,ao as z,Me as A,Ue as B,jo as C};
