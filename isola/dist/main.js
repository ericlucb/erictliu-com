import{a as bA,b as BA,c as IA,e as CA}from"./chunk-QPTNKHJF.js";import{$ as VA,A as Zc,B as a0,C as TA,D as DA,E as r0,F as zA,G as _A,H as LA,I as el,J as FA,K as HA,L as NA,M as s0,P as PA,T as GA,U as OA,V as WA,X as UA,Z as qA,a as Kn,b as vt,ba as tl,c as vA,ca as KA,d as Ka,da as YA,ea as jA,fa as JA,g as pe,ga as XA,h as At,ha as $A,i as Ls,ia as ZA,j as xA,ka as zr,l as Qn,la as ol,ma as i0,n as Rn,na as nl,o as wo,oa as eu,p as Ba,pa as tu,q as ho,qa as c0,ra as ou,sa as l0,t as e0,u as Ca,v as Tr,w as Dr,x as n0,y as fn,z as $c}from"./chunk-F44H7OUI.js";import{a as Ia,b as yA,c as t0,d as wA,e as EA}from"./chunk-2Q4SOL5D.js";import{a as o0,b as Jc,c as SA,d as Xc,e as MA,f as QA,g as RA,h as kA}from"./chunk-4DLCSN63.js";import{$a as iA,A as H1,Aa as Ye,B as Va,Ba as et,C as Ho,Ca as ke,D as No,Db as dA,E as Sr,Ea as tA,Eb as $i,F as Sn,Fa as Tt,Fb as hA,G as N1,Ga as Vi,Gb as mA,H as P1,Ha as Ki,I as G1,Ia as co,J as O1,Ja as Mn,Jb as pA,K as W1,L as U1,La as oA,Lb as Zi,M as q1,Ma as Yi,N as V1,Na as zs,O as Wc,Oa as Vt,Ob as Yc,P as K1,Pa as nA,Pb as gA,Qa as aA,Qb as jc,Ra as kr,Rb as Ve,Sa as rA,Ta as Vn,V as Ts,W as Uc,X as ko,Xa as Jo,Y as Y1,Z as j1,Za as sA,_ as J1,a as Ua,aa as Mr,ab as cA,b as qa,ba as qc,c as Q1,ca as X1,d as R1,da as kt,e as k1,ea as De,eb as lA,fa as Qr,g as nt,gb as Vc,hb as fA,i as T1,ia as Bt,ib as AA,ja as ba,jb as ji,k as D1,ka as $1,kb as uA,la as Xt,m as z1,ma as oe,mb as Ji,na as lt,nb as _s,o as _1,oa as $t,ob as Kc,p as L1,pa as qi,q as F1,qa as je,r as Wi,sa as Rr,sb as Xi,t as qn,ta as tt,va as Ft,w as Ao,wa as Ds,xa as Ie,y as Ui,ya as Z1,z as uo,za as eA}from"./chunk-3QNOF7OI.js";import"./chunk-WOT6VMZA.js";function nu(e,o,n=!0){let t=e.geometry,r=t.attributes._flower_root,a=t.index;if(!r||!a)return null;let s=[],A=[],h=new Map,d=t.attributes.position,p=new oe;for(let B=0;B<a.count;B+=3){let y=a.getX(B),x=Math.floor(r.getX(y)/12)*128+Math.floor(r.getZ(y)/12),b=h.get(x);b||(b={box:new lt,indices:[],ordinal:[],far:[],starts:[]},h.set(x,b));let w=o?.get(y);if(w){for(let v=0;v<w.length;v+=3)A.push(B),b.starts.push(B);b.far.push(...w),s.push(...w)}b.ordinal.push(B);for(let v=B;v<B+3;v++){let l=a.getX(v);b.box.expandByPoint(p.fromBufferAttribute(d,l)),b.indices.push(l)}}if(h.size<2)return null;let f=s.length?Uint32Array.from(A):null;f&&t.setIndex(new Ie(new a.array.constructor(s),1));let i=e.matrixWorld.getMaxScaleOnAxis(),u=[];for(let[B,y]of h){let x=new et;for(let[I,C]of Object.entries(t.attributes))x.setAttribute(I,C);let b=y.indices.length,w=new a.array.constructor(b+y.far.length);w.set(y.indices),w.set(y.far,b),x.setIndex(new Ie(w,1)),x.setDrawRange(0,b),x.boundingBox=y.box,x.boundingSphere=y.box.getBoundingSphere(new $t);let v=y.box.clone().applyMatrix4(e.matrixWorld).getSize(p);x.boundingSphere.radius=(v.length()*.5+.52)/i;let l=new ke(x,e.material);l.name=e.name+"_field_"+B,l.position.copy(e.position),l.quaternion.copy(e.quaternion),l.scale.copy(e.scale),l.updateMatrix(),l.matrixAutoUpdate=!1,l.customDepthMaterial=e.customDepthMaterial,l.castShadow=e.castShadow,l.receiveShadow=e.receiveShadow,l.renderOrder=e.renderOrder,l.userData=e.userData,e.parent.add(l);let E=y.box.clone().applyMatrix4(e.matrixWorld);u.push({mesh:l,ordinal:Uint32Array.from(y.ordinal),offset:b,region:E,far:y.starts.length?Uint32Array.from(y.starts):null,small:!1})}t.boundingSphere||t.computeBoundingSphere();let c=t.boundingSphere.clone().applyMatrix4(e.matrixWorld);function m(B,y){let x=0,b=B.length;for(;x<b;){let w=x+b>>>1;B[w]<y?x=w+1:b=w}return x*3}function g(B){let y=n?t.drawRange.count:1/0,x=B.position.distanceTo(c.center)>c.radius+21;e.visible=x,x&&f&&t.setDrawRange(0,m(f,y));for(let b of u){let{mesh:w,ordinal:v,offset:l,region:E,far:I}=b;if(x){b.small=!!I,w.visible=!1;continue}b.small=I&&E.distanceToPoint(B.position)>(n?b.small?10:13:b.small?15:19);let C=m(b.small?I:v,y);w.geometry.setDrawRange(b.small?l:0,C),w.visible=C!==0}}return{meshes:u.map(B=>B.mesh),update:g}}var Fs=2*Math.PI,{sin:An,cos:_r}=Math,Ya=e=>e-Math.floor(e),Lr=e=>Math.min(1,Math.max(0,e));function Yg(e){let o=atob(e),n=new Uint8Array(o.length);for(let a=0;a<o.length;a++)n[a]=o.charCodeAt(a);let t=new Float32Array(n.buffer),r=[];for(let a=0;a<t.length;a+=8)r.push({x:t[a],y:t[a+1],z:t[a+2],n:t[a+3],dx:t[a+4],h:t[a+5],dz:t[a+6],yellow:t[a+7]<0?void 0:t[a+7]>0});return r}async function au(e,o){let n=e.geometry;if(!n.userData.plants)return!1;let t=new Map,r=Yg(n.userData.plants),a=new oe,s=e.matrixWorld.clone().invert(),A=r.length*86,h=new Float32Array(A*3),d=new Float32Array(A*3),p=new Uint16Array(A*2),f=new Uint16Array(A),i=new Uint8Array(A),u=new Uint8Array(A),c=new Uint8Array(A),m=new Uint32Array(r.length*3*80),g=0,B=0,y=0;function x(w,v,l){m[B++]=w,m[B++]=v,m[B++]=l}for(let w of r){let $=function(be,qe,Se,Fe,Z,ge,Be,Oe){let Te=g++;return a.set(be,qe,Se).applyMatrix4(s),h[Te*3]=a.x,h[Te*3+1]=a.y,h[Te*3+2]=a.z,d[Te*3]=v,d[Te*3+1]=l,d[Te*3+2]=E,p[2*Te]=Math.round(65535*Lr(ge)),p[2*Te+1]=Math.round(65535*Lr(Be)),f[Te]=Math.round(65535*Lr(Fe)),i[Te]=Z,c[Te]=H,u[Te]=Math.round(255*Lr(Oe/1.5)),Te},G=function(be,qe,Se,Fe,Z){let ge=$(be,qe,Se,Fe,0,0,Z,.74);$(be,qe,Se,Fe,0,1,Z,1.08),U>=0&&(x(U,U+1,ge),x(ge,U+1,ge+1)),(Z===0||Z===.61||Z===.95||Z===1)&&O.push(ge),U=ge},fe=function(be,qe,Se,Fe,Z,ge,Be,Oe){let Te=_r(be),dt=An(be),at=qe*Te-Se*dt,Ct=qe*dt+Se*Te,ht=at*ie+Fe*ae;return $(K+V*(Q*ht-z*Ct),_+V*(Fe*ie-at*ae),F+V*(z*ht+Q*Ct),1,Z,ge,Be,Oe)};y&&!(y%32)&&await o(),y++;let{x:v,y:l,z:E}=w,I=Ya(An(21.92*v+43.17*E)*31415.926),C=Ya(I*23.47),S=Ya(I*137.16),M=Ya(I*317.13)*Fs,Q=_r(M),z=An(M),T=An(1.13*v+.62*E)*An(.84*E-.45*v),k=I<.1+.15*Math.max(0,T)?3:I>.96+.1*Math.min(0,T)?4:w.yellow??C>.5?2:1,D=k===4,R=k===2,L=k===3,P=w.n&&w.h/w.n>.13&&w.h/w.n<.65,N=(P?w.h/w.n:.32+.1*C)*(.96+.28*(S-.42)+.068*T+(D?.19:R?-.04:L?-.08:0)),V=(.046+.018*C)*Lr(N*3.8+.14)*(D?.66:L?.77:R?.87:1),H=Math.round(255*Lr(N*2.45)),q=P?Math.min(.76,.57*N/Math.max(.001,Math.hypot(w.dx,w.dz)/w.n)):0,J=P?w.dx*q/w.n:.07*Q,X=P?w.dz*q/w.n:.07*z,ne=(D?.07:.022)+.012*C,K=v+J+Q*ne,_=l+N,F=E+X+z*ne,te=g,j=[],O=[];t.set(te,j);let U=-1;for(let be of[0,.32,.61,.82]){let qe=be*be,Se=be*(1.16-.16*be),Fe=D?.028*qe:ne*qe,Z=v+J*Se+Q*Fe,ge=l+be*N,Be=E+X*Se+z*Fe;if(G(Z,ge,Be,qe,be),be===0||be>.7)continue;let Oe=M+(be<.5?2.56:-.42)+S*.8,Te=_r(Oe),dt=An(Oe),at=(be<.5?.096:.072)*(.71+.49*C),Ct=(de,Ze,Y,ee)=>$(Z+(Te*de-dt*Ze)*at,ge+Y*at,Be+(dt*de+Te*Ze)*at,qe,6,.5+Ze*1.98,de,ee),ht=Ct(0,0,0,.67),it=Ct(.51,-.24,.37,.87),St=Ct(.52,0,.31,1.18),Pt=Ct(.55,.22,.4,.74),so=Ct(1,0,.73+S*.19,1.21);j.push(ht,it,so,ht,so,Pt),x(ht,it,St),x(ht,St,Pt),x(it,so,St),x(St,so,Pt)}D&&(G(K-.073*Q,_+.002,F-.073*z,.86,.91),G(K-.046*Q,_+.026,F-.046*z,.96,.95),G(K-.022*Q,_+.014,F-.022*z,.995,.98)),G(K,_,F,1,1);for(let be=1;be<O.length;be++){let qe=O[be-1],Se=O[be];j.push(qe,qe+1,Se,Se,qe+1,Se+1)}let re=D?1.85+.28*C:.108+.5*Ya(I*52.1),ie=_r(re),ae=An(re),Ae=fe(0,0,0,-.145,7,.5,0,.68),ye=g;for(let be=0;be<5;be++)fe(be*Fs/5,.306,0,.066,7,be/4,1,.89+.19*An(be*3+M));for(let be=0;be<5;be++)x(Ae,ye+be,ye+(be+1)%5);let we=D||R||L?5:8,ve=D?1.25:R?.71:L?.28:.31+.12*S,Ce=fe(0,0,0,0,k,.5,0,.73),Ee=[];for(let be=0;be<we;be++){let qe=I*Fs+Fs*be/we,Se=.91+.167*Ya(I*27+9.13*be),Fe=(L?.335:D?.548:R?.5:.271)*Se,Z=ve*(.77+.47*Ya(be*4.31+17*I)),ge=.99+.161*_r(qe+M-.45)+.103*An(be*71.3+I),Be=(it,St,Pt,so)=>fe(qe,it*Se,St*Fe,Pt,k,.5+.5*St,it,so*ge),Oe=Be(.43,-.89,.39*Z,.85),Te=Be(.45,.91,.42*Z,.98),dt=Be(.748,-1,.8*Z+.09,1.12),at=Be(.787,.98,.82*Z+.073,.96),Ct=Be(.96,-.491,Z+.032,1.18),ht=Be(1,.4,.906*Z,1.02);if(Ee.push(dt,ht),R||D){let it=Be(.591,0,.34*Z,.81);x(Ce,Oe,it),x(Ce,it,Te),x(Oe,dt,it),x(dt,Ct,it),x(it,Ct,ht),x(it,ht,at),x(it,at,Te)}else x(Ce,Oe,Te),x(Oe,dt,Ct),x(Oe,Ct,Te),x(Te,Ct,ht),x(Te,ht,at)}for(let be=0;be<Ee.length;be++)j.push(Ce,Ee[be],Ee[(be+1)%Ee.length]);let ce=fe(0,0,0,0,5,.5,.5,.48),le=fe(0,0,0,D?.53:R?.302:.244,5,.5,.5,1.19),xe=g,Qe=D?5:R?6:8,Le=D?.107:R?.163:.193+.022*C,Ge=D?.344:R?.192:.122;for(let be=0;be<Qe;be++){let qe=Fs*be/Qe;fe(qe,Le,0,Ge+.025*(be%2),5,.5+.5*_r(qe),.5+.5*An(qe),.89+.137*An(qe))}for(let be=0;be<Qe;be++){let qe=xe+be,Se=xe+(be+1)%Qe;x(le,qe,Se),x(ce,Se,qe)}}if(g>A||B>m.length)throw Error("Flower field exceeded its bounds");let b=(w,v,l,E=!1)=>n.setAttribute(w,new Ie(v.subarray(0,g*l),l,E));return b("position",h,3),b("_flower_root",d,3),b("uv",p,2,!0),b("_flower_flex",f,1,!0),b("flowerForm",i,1),b("flowerWind",c,1,!0),b("flowerTone",u,1,!0),n.deleteAttribute("normal"),n.setIndex(new Ie(g<=65535?Uint16Array.from(m.subarray(0,B)):m.subarray(0,B),1)),n.computeBoundingBox(),n.computeBoundingSphere(),t}var ru=`



  vec2 ft=clamp(vFlowerUV,0.,1.);
  float tone=clamp(vFlowerTone,0.,1.5);
  float type=vFlowerForm;
  float vein=abs(ft.x-.5)*2.;
  float fade=1.-smoothstep(2.,8.,length(cameraPosition.xz-vEntryRest));
  vec3 body;
  float within=1.;
  if(type<.5){
    body=mix(vec3(.058,.132,.032),vec3(.188,.299,.064),ft.y);
    body=mix(body,mix(vec3(.070,.165,.040),vec3(.275,.425,.078),ft.y),1.-smoothstep(9.,20.,length(cameraPosition.xz-vEntryRest)));
    body*=1.+.23*(1.-vein*vein);
  }else if(type>5.5){
    float blade=1.-smoothstep(.015,.123,vein);
    body=mix(vec3(.04,.102,.04),vec3(.25,.391,.068),ft.y);
    float rib=1.-smoothstep(.01,.22,abs(fract(4.*ft.y-.49*vein)-.5));
    body+=vec3(.074,.082,.021)*(blade+.32*rib)*fade;
  }else if(type>4.5){
    vec2 o=ft*2.-1.;
    float rad=dot(o,o);
    body=mix(vec3(1.04,.632,.055),vec3(.58,.15,.022),smoothstep(.018,1.,rad));
    within=mix(1.5,.72,fade)-rad;
    if(fade>.01){
      vec2 grid=ft*vec2(8.,9.2);
      grid.x+=.5*mod(floor(grid.y),2.);
      vec2 grain=floor(grid);
      vec2 stray=fract(sin(vec2(dot(grain,vec2(12.99,78.23)),dot(grain,vec2(39.35,11.14))))*4375.85)-.5;
      float d=length(fract(grid)-.5-.42*stray);
      float dust=1.-smoothstep(.05,.335,d);
      body+=vec3(.4,.344,.092)*dust*fade;
    }
  }else{
    float t=ft.y;
    vec3 heart=vec3(.542,.055,.077),tip=vec3(1.14,.675,.634);
    if(type>3.5){heart=vec3(.096,.058,.245);tip=vec3(.577,.484,1.096);}
    else if(type>2.5){heart=vec3(.915,.47,.146);tip=vec3(1.055,1.003,.846);}
    else if(type>1.5){heart=vec3(.775,.164,.006);tip=vec3(1.17,.798,.126);}
    body=mix(heart,tip,smoothstep(.08,1.06,t+.068*vein));


    float side=ft.x*2.-1.,open=type<1.5 || (type>2.5 && type<3.5) ? 1. : 0.;
    float rise=max(0.,t-.6)/(.377-.036*open*(1.-abs(cos(4.712*side))));
    within=mix(1.75,1.,fade)-side*side/.970-rise*rise;
    if(fade>.01){
      float silk=.5+.5*cos(12.*vein+2.8*t);
      float fan=(1.-smoothstep(.035,.32,vein))+.38*silk;
      float branch=1.-smoothstep(.012,.082,abs(vein-.43*t-.079*silk));
      body*=1.+fade*(.22*vein-(.18*fan+.093*branch)*(1.-smoothstep(.45,.987,t)));
      body+=vec3(.058,.034,.019)*fade*smoothstep(.59,.85,t)*silk;
      body+=vec3(.105,.064,.025)*fade*smoothstep(.83,.975,t);
    }
  }



  within+=3.*(1.-smoothstep(0.,.06,fade));
  float lip=clamp(within/clamp(fwidth(within),.0001,.4)+.5,0.,1.);
  if(lip<.02) discard;
  diffuseColor.a=lip;
  float shade=meadowShadow();
  diffuseColor.rgb=body*tone*sceneTurfLight(shade)*sceneTurfTint(shade);
`;var jg=.35,Jg=.7,Hs={top:7.75,fall:.812,ridge:-3.52};function Xg(e=0){let o=jg+e,[n,t]=vt.x,[r,a]=vt.z,s=Math.SQRT1_2,A=Math.hypot(1,Hs.fall),h=[[1,0,0,t-o],[-1,0,0,-n-o],[0,0,1,a-o],[0,0,-1,-r-o],[0,-1,0,-.05]];for(let d of[1,-1])for(let p of[1,-1]){let f=d>0?t-o:n+o,i=p>0?a-o:r+o;h.push([d*s,0,p*s,s*(d*f+p*i-Jg)])}for(let d of[1,-1])h.push([0,1/A,d*Hs.fall/A,(Hs.top-1.3*e+d*Hs.fall*Hs.ridge)/A]);return h}var $g=.55;function Ns(e,o=0){let n=o?null:Ns(e,$g),t=new Qr().setFromMatrix4(e),r=new oe().setFromMatrixPosition(e),a=new oe,s=Xg(o).map(([y,x,b,w])=>(a.set(y,x,b).applyMatrix3(t),[a.x,a.y,a.z,w+a.dot(r)])),A=s.length,h=new Float64Array(A),d=Float64Array.from(s.flat()),p=e.clone().invert(),f=0,i=0,u=0;function c(y){if(a.copy(y).applyMatrix4(p),a.x>vt.x[0]-.1&&a.x<vt.x[1]+.1&&a.z>vt.z[0]-.1&&a.z<vt.z[1]+.1)return!1;n?.from(y),f=y.x,i=y.y,u=y.z;for(let x=0;x<A;x++)h[x]=s[x][0]*f+s[x][1]*i+s[x][2]*u-s[x][3];return!0}function m(y,x,b){let w=0,v=1;for(let l=0,E=0;l<A;l++,E+=4){let I=h[l],C=d[E]*y+d[E+1]*x+d[E+2]*b-d[E+3];if(I>0){if(C>=0)return!1;let S=I/(I-C);S>w&&(w=S)}else if(C>0){let S=I/(I-C);S<v&&(v=S)}if(w>=v)return!1}return!0}function g({min:y,max:x}){if(!m((y.x+x.x)/2,(y.y+x.y)/2,(y.z+x.z)/2))return!1;for(let b=0;b<8;b++)if(!m(b&1?x.x:y.x,b&2?x.y:y.y,b&4?x.z:y.z))return!1;return!0}function B({min:y,max:x}){for(let b=0,w=0;b<A;b++,w+=4)if(h[b]>0&&d[w]*(d[w]>0?y.x:x.x)+d[w+1]*(d[w+1]>0?y.y:x.y)+d[w+2]*(d[w+2]>0?y.z:x.z)-d[w+3]>=0)return!0;return!1}return{from:c,hides:g,apart:B,through:m,solid:!0,self:n}}var{cos:f0,sin:Fr,abs:su,PI:Zg}=Math,Yn=-1.921;function iu(e,o,n){function A(p,f,i,u,c,m,g=.004){let B=pe(...p),y=pe(...f).sub(B),x=y.length();y.normalize();let b=(su(y.y)>.92?pe(0,0,1):pe(0,1,0)).cross(y).normalize(),w=y.clone().cross(b),v=i/2,l=u/2,E=g,I=[[-v,-l+E],[-v+E,-l],[v-E,-l],[v,-l+E],[v,l-E],[v-E,l],[-v+E,l],[-v,l-E]],C=Fr(8*m)*.246,S=f0(7*m)*.726,M=(z,T)=>{let[k,D]=I[T%8],R=B.clone().addScaledVector(y,x*z).addScaledVector(b,k).addScaledVector(w,D),L=R.z<.798?.63:1,P=.53+.29*(1+D/l)+.18*su(k)/v+.06*f0(m);return o(R,c,L*P,x*(z-.5)+C,S+.73*D+.64*k,-42,m)},Q=e.mark().vertex;for(let z=0;z<8;z++)M(0,z),M(1,z);for(let z=0;z<8;z++){let T=Q+z*2,k=Q+(z+1)%8*2;e.face(T,k,T+1,k+1,!1),z>0&&z<7&&(e.face(Q,k,T,void 0,!1),e.face(Q+1,T+1,k+1,void 0,!1))}for(let z=0;z<16;z+=4){let T=Q+z,k=Q+(z+4)%16;e.farFace(T,k,T+1,k+1)}e.farFace(Q,Q+12,Q+4,Q+8),e.farFace(Q+1,Q+5,Q+13,Q+9)}function h(p,f,i,u){e.grid(3,8,(c,m)=>{let g=At*c,B=u*(1-.93*m*m*m),y=pe(p+B*f0(g),f+B*Fr(g),i+u*(1.71*m-1.56*m*m)-.001);o(y,m===1?5650464:m>0?13215074:5390387,.95+.31*Fr(g))},!1)}let d=Yn;for(let p of[-1,1]){let f=d+p*.322;A([f,.239,.746],[f,.436,.746],.049,.093,6571570,2),A([f,.386,.738],[f,.386,1.062],.062,.034,7557691,5),A([f,.267,.77],[f,.379,.997],.041,.036,7557691,6),h(f,.252,.793,.007)}A([d-.482,.413,.888],[d+.482,.413,.888],.328,.028,7557691,4),A([d-.478,.504,.769],[d+.478,.504,.769],.031,.153,6571570,1);for(let p of[-1,1]){let f=d+p*.474;A([f,.497,.747],[f,.497,1.023],.036,.177,8476727,p+4),A([f,.59,.74],[f,.59,1.028],.058,.03,9727815,p+7)}A([d-.492,.459,1.038],[d+.492,.459,1.038],.038,.084,8476727,3),A([d-.492,.544,1.038],[d+.492,.544,1.038],.038,.084,8476727,6),A([d-.5,.421,1.042],[d+.5,.421,1.042],.049,.021,6767919,8),A([d-.512,.59,1.043],[d+.512,.59,1.043],.058,.03,9727815,7);for(let p of[-1,1])for(let f of[.461,.536])h(d+p*.466,f,1.057,.006);e.grid(5,21,(p,f)=>{let i=.562+.008*Fr(Zg*f)+.004*Fr(27*p+4*f)+.003*f0(28*f+p),u=pe(d+(p-.5)*.932,i,1.026-.247*f);o(u,n(4732704,6309936,f),.64+.18*Fr(13*p+6*f),2*p-1,f,-85,0)},[3,2])}var{cos:ot,sin:Ne,abs:A0,PI:Eo}=Math,e3=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],al=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],t3=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function Hr(e,o,n,t){return r=>{let a=1-r;return e.clone().multiplyScalar(a*a*a).addScaledVector(o,3*a*a*r).addScaledVector(n,3*a*r*r).addScaledVector(t,r*r*r)}}function cu(e,o=[]){let n=[],t=new tt,r=new tt,a=[{vertex:0,near:0,far:0}],s=(x,b,w)=>t.set(x).lerp(r.set(b),w),A=pe(0,0,0),h=0,d=0;function p(x,b,w=1,v=0,l=0,E=0,I=0){let C=e.point(A.set(x.x+h,x.y-d,x.z),b,w);return n.push(Math.round(127*v),Math.round(127*l),E,Math.round(125*Ne(I*19.3))),C}function f(x,b,w,v,l){let E,I,C;e.grid(v,4,(S,M,Q)=>{if(!Q){E=x(M);let D=x(M+.001).sub(x(M-.001)).normalize();I=D.clone().cross(pe(1,0,.47)).normalize(),C=D.cross(I)}let z=At*S,T=b+(w-b)*M,k=E.clone().addScaledVector(I,T*ot(z)).addScaledVector(C,T*Ne(z));p(k,s(4608817,9349972,M),.86+.26*ot(z+.5),2*S-1,M,0,l)},[1,v>7?4:3])}function i(x,b,w,v,l,E,I=!1){let C=ot(b),S=Ne(b),M=.59*Ne(E*7),Q=Ne(E*3.4)>.26,z=I?Q?5276754:9675598:Q?7379288:10990417,T=I?4:w>.105?7:5,k=I?2:4;e.grid(T,k,(D,R)=>{let L=2*D-1,P=A0(L),W=Ne(Eo*(.005+.99*R)),N=.96+.046*Ne(R*27+E)+.043*Ne(R*35+L),V=I?1+.13*Ne(11*R+E)+.086*ot(7*R):1,H=v*V*W**(I?.62:.86)*(.54+.97*R)*L*N,q=R*w,J=.218*w*Ne(E*4)*R*R,X=M+.53*Ne(E*6+.7)*R+.128*Ne(7*R+E),ne=H*ot(X)+J,K=l*R+w*(.26*Ne(R*Eo*.97)-.095*R*R)+H*Ne(X)+v*W*(.163*P+.132*Ne(R*8+E)*L),_=x.clone().add(pe(C*q-S*ne,K,S*q+C*ne));_.z=Math.max(.818,_.z);let F=Q?1129520:1327920,$=(.192+.73*R)*(.93+.15*Ne(E)),te=.61+.28*R+.23*ot(b),j=(I?.98:1.06)*te*(1-.22*L+.14*P+.09*Ne(R*7+E))*(.58+.51*Math.min(1,Math.max(0,(_.y-.54)*6.9)));p(_,s(F,z,$),j,L,R,42,E)},[k,Math.ceil(T/2)])}function u(x,b,w){let[v,l,E,I,C,S,M,Q,z,T]=x,k=T>1,D=pe(Yn+v,l,E),R=pe(I,C,S).normalize(),L=pe(0,1,0).cross(R).normalize(),P=R.clone().cross(L),W=_=>L.clone().multiplyScalar(ot(_)).addScaledVector(P,Ne(_)),N=(_,F,$)=>D.clone().addScaledVector(R,M*F).addScaledVector(W(_),M*$),V=w*3.81,H=b.clone().lerp(D,.43).add(pe(.03*Ne(w),.024,-.019*ot(w*4))),q=Hr(b,H,N(0,-1.06,0),D);f(q,.0039,.0027,8,w);let J=Math.atan2(E-b.z,Yn+v-b.x);for(let _=0;_<(k?1:3);_++){let F=.229+_*.176+.026*Ne(w),$=.096+.021*ot(w*7+_)-.017*_,te=J+(_%2?1:-1)*(1.14+.45*ot(w+_));i(q(F),te,$,$*(.298-.022*_),.034-.005*_+.022*ot(w*6+_),w+2.16*_)}for(let _=0;_<5;_++){let F=V+_*At/5,$=W(F-Eo/2);e.grid(4,2,(te,j)=>{let O=2*te-1,U=-.195+.255*j+(k?.56*j*j:-.082*j*j),G=.036+(k?.388:.516)*Ne(j*1.78),re=N(F,U,G).addScaledVector($,M*.15*O*(.04+Ne(j*Eo)));p(re,s(3167288,9083457,j),te===.5?1.14:.81,O,j,0,F)},!1)}let[X,ne,K]=e3[Q];for(let _=0;_<z;_++){let F=V+2.49*_,$=V+_*At/z+.078*ot(F*6),te=W($-Eo/2),j=W($),O=.973+.064*ot(F*3),U=(k?.317:Ne(Eo/z)*.99)*(.94+.14*Ne(F*7)),G=T+.11*Ne(F*4)+.103*(_%2),re=.129*ot(F*5);e.grid(k?4:8,k?4:8,(ie,ae)=>{let fe=2*ie-1,Ae=A0(fe),ye=fe*fe,we=U*(.049+Ne(Eo*(.009+.958*ae))**.59)*(.61+.798*ae),ve=ae*ae*ae,Ce=.045*(1-Ae)**3,Ee=.021*ot(fe*6+F)+.011*Ne(fe*14+F*4)-Ce,ce=.038+O*ae+ve*(Ee-.044*ye),le=.012+ae*(.14+G*ae)+ve*(re+.063*Ne(fe*6+F)-.19)+ye*we*(.33+.14*ot(F))+.119*we*fe*(Ne(F*8)+.61)+.011*ae*Ne(9*fe+F*3);k&&(ce=.032+.38*Ne(2.55*ae),le=.012+ae*1.04-.079*ve*ye);let xe=D.clone().addScaledVector(j,M*ce).addScaledVector(te,M*we*fe).addScaledVector(R,M*le),Qe=ae<.5?s(X,ne,Math.min(1,2.3*ae)):s(ne,K,2*ae-1),Le=(.86+.052*ae+.081*ot($))*(.96+.129*fe+.087*ot(2*Eo*fe+F)*ae-.172*Ae**4);p(xe,Qe,Le,fe,ae,85,F)},k?[2,2]:[4,3])}if(k){e.grid(3,8,(_,F)=>{let $=N(_*At,.788+.279*F,.245*ot(Eo*.5*F));p($,s(X,ne,F),.69+.26*F)},[2,3]);return}e.grid(4,12,(_,F)=>{let $=_*At,te=N($,.026+.172*Ne(Eo*.5*F),.186*ot(Eo*.5*F));p(te,s(9782044,Q===0?16761134:16230950,F),.76+.42*F+.12*Ne($),2*_-1,F,127,V)},[3,2]);for(let _=0;_<15;_++){let F=V+_*At/15+.066*Ne(_*7),$=.029+.008*ot(F*8),te=N(F,.145+.044*Ne(F*7),.234+.035*ot(F*7+V)),j=N(F,.032,.14),O=W(F-Eo/2),U=te.clone().addScaledVector(R,M*.034),G=te.clone().addScaledVector(R,-M*.034),re=p(j.clone().addScaledVector(O,-M*.013),11883814),ie=p(j.clone().addScaledVector(O,M*.013),11883814),ae=p(te.clone().addScaledVector(O,-M*.013),16766055),fe=p(te.clone().addScaledVector(O,M*.013),16766055);e.face(re,ie,ae,fe,!1);let Ae=p(U,16772225,1.34),ye=p(G,12938258),we=_%3===1?16759848:16765510;for(let ve=0;ve<4;ve++)p(te.clone().addScaledVector(W(F+ve*Eo/2),$*M),we,.98+.14*Ne(F+ve));for(let ve=0;ve<4;ve++){let Ce=ye+1+ve,Ee=ye+1+(ve+1)%4;e.face(Ce,Ee,Ae,void 0,!1),e.face(Ee,Ce,ye,void 0,!1)}}}function c(x,b,w){let[v,l,E]=b,I=Math.atan2(E,v),C=pe(x.x+v,l,x.z+E),S=Hr(x,x.clone().add(pe(.065*v,.104,.017)),C.clone().add(pe(-.36*v,.027,-.26*E)),C);f(S,.004,.0021,5,w);for(let M=0;M<6;M++){let Q=M*2.4+w,z=M>>1,T=.387+.227*z+.037*(M%2),k=.113+.023*ot(Q)-.009*z,D=.052-.011*z+.038*Ne(4*Q),R=I+(M%2?1:-1)*(.765+.481*ot(Q)+.26*z)+.298*Ne(w);i(S(T),R,k,k*(.287+.059*ot(3*Q)),D,Q)}i(C,I+.132*Ne(w),.097+.028*Ne(w*8),.03,.016+.027*ot(w),w)}function m(x){for(let{x:w,z:v,seed:l,shoots:E,heads:I,buds:C}of x){a.push(e.mark());let S=pe(Yn+w,.541,v),M=Hr(S,pe(S.x,.584,v+.011),pe(S.x-.025*Ne(l),.617,v),pe(S.x+.025*ot(l),.655,v+.026));f(M,.0061,.0042,5,l);for(let Q=0;Q<E.length;Q++){let z=l+Q*.896,T=S.clone().add(pe(.043*ot(z*3),0,.048*Ne(z)));c(T,E[Q],z)}for(let Q=0;Q<C.length;Q++)u([...C[Q],5,1.18],M(.46+Q*.16),l+2.35+Q);for(let Q=0;Q<I.length;Q++)u(I[Q],M(.52+.148*Q),l+.91*Q)}for(let w=0;w<8;w++){let v=w*2.48+(x===al?.9:1.8),l=pe(Yn-.397+.112*w,.548,.969+.019*Ne(v)),E=l.clone().add(pe(.026*ot(v),.097+.025*Ne(v*23),.051)),I=Hr(l,l.clone().add(pe(0,.059,.01)),E.clone().add(pe(.021,0,-.03)),E);f(I,.0029,.0023,4,v);for(let C=0;C<5;C++){let S=v+C*2.379;i(I(.641+.089*C),1.57+2.49*ot(S),.096+.022*Ne(S),.032,.017+.013*ot(S*3),S,!0)}}a.push(e.mark());let b=x===al?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[w,v,l,E]of b){let I=pe(Yn+w,.548,.951),C=pe(I.x+.332*l,.623,1.094),S=Hr(I,I.clone().add(pe(.014,.151,.061)),C.clone().add(pe(-.005,.046,0)),C),M=pe(I.x+l,v,1.104+.021*ot(E)),Q=Hr(C,C.clone().add(pe(.017,.48*(v-.623),.021)),M.clone().add(pe(.035*Ne(E),.031,.013)),M);f(S,.003,.0026,6,E),f(Q,.0026,.0013,6,E);for(let T=0;T<3;T++){let k=E+2.4*T;i(S(.31+.189*T),1.57+Ne(k),.094+.019*Ne(k),.033,.006+.026*ot(k),k)}let z=Math.ceil((.66-v)*29);for(let T=0;T<=z;T++){let k=T/z,D=Q(k),R=E+3.71*T,L=(.054+.014*ot(R))*(1-.32*k),P=T===z?.21*Ne(R):(T%2?1:-1)*(.794+.35*Ne(R)),W=-.143+.63*ot(R*3);e.grid(5,4,(N,V)=>{let H=2*N-1,q=H*.413*L*Ne(Eo*(.005+.99*V))**.66*(1.36-.767*V),J=L*V-.29*A0(q),X=pe(D.x+Ne(P)*J+ot(P)*q,D.y-ot(P)*J+Ne(P)*q,D.z+.28*L*Ne(Eo*V)+.24*A0(q)+W*q+.25*J),K=T>=z-2?10795347:ot(R)>.49?7442767:6133577;p(X,s(1654311,K,.36+.63*V),.834-.197*H+.127*Ne(R*7),H,V,42,R)},[4,3])}}iu(e,p,s)}m(al),h=5.838-Yn,d=.043,m(t3);let g=e.finish("Kitchen wildflowers"),B=g.geometry,y=new Int8Array(4*B.attributes.position.count);y.set(n,a[1].vertex*4);for(let x=0;x<o.length;x+=5)y.set([Math.round(127*o[x+1]),Math.round(127*Math.min(1,o[x+2])),o[x+3],Math.round(125*Ne(o[x+4]*19.3))],o[x]*4);return B.setAttribute("floret",new Z1(y,4,!0)),o3(g,a,e.mark()),g}function o3(e,o,n){let t=e.geometry,r=t.attributes.position,a=pe(0,0,0),s=new je,A=new co;for(let w=0;w<o.length;w++){let v=o[w],l=(o[w+1]??n).vertex;v.box=new lt;for(let E=v.vertex;E<l;E++)v.box.expandByPoint(a.fromBufferAttribute(r,E));v.box.expandByScalar(.195),v.wide=v.box.clone().expandByScalar(.15)}let h=null;e.onBeforeShadow=()=>{let w=e.userData.lod;w.near===t.index&&!t.drawRange.start&&t.drawRange.count===1/0&&(h=t.index,t.setIndex(w.far))},e.onAfterShadow=()=>{h&&t.setIndex(h),h=null};let{near:d,far:p}=e.userData.lod,f=o[1].near-o[1].far,i=new Ie(new d.array.constructor(p.count+f),1);i.array.set(d.array.subarray(0,o[1].near)),i.array.set(p.array.subarray(o[1].far),o[1].near);for(let w of[...o,n])w.mixed=w.far?w.far+f:0;let u=pe(Yn,.705,.924),c=pe(5.838,.662,.924),m=pe(0,0,0),g=!1,B=!1,y=null,x=pe(4.666,1.216,-8.097),b=(w,v)=>a.copy(w).applyMatrix4(e.matrixWorld).distanceToSquared(m)>v*v;e.onBeforeRender=(w,v,l)=>{if(t.drawRange.start||t.drawRange.count!==1/0||l.isArrayCamera||t.index!==d&&t.index!==p)return;let E=t.index===d?"near":"far";m.setFromMatrixPosition(l.matrixWorld),E==="near"&&b(u,6)&&b(c,6)&&(E=b(x,6)?"far":"mixed",t.setIndex(E==="far"?p:i),B=!0),s.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse).multiply(e.matrixWorld),A.setFromProjectionMatrix(s);let I=0,C=o.length;y||=Ns(new je);let S=y.from(a.copy(m).applyMatrix4(s.copy(e.matrixWorld).invert())),M=z=>!A.intersectsBox(z.box)||S&&y.self.hides(z.wide);for(;I<C&&M(o[I]);)I++;for(;C>I+1&&M(o[C-1]);)C--;if(!I&&C===o.length)return;let Q=(o[I]??n)[E];t.setDrawRange(Q,(o[C]??n)[E]-Q),g=!0},e.onAfterRender=()=>{B&&t.setIndex(d),B=!1,g&&t.setDrawRange(0,1/0),g=!1}}function lu(e){e.uniforms.uGardenBrush=wo(),e.uniforms.uTimber=Qn(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=Ba+Rn+`varying vec4 vFloret;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>


    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=timberFinish(diffuseColor.rgb,vFloret.xy,.074);
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }
    if(vFloret.z>.1){
      float f=vFloret.x,t=vFloret.y,phase=vFloret.w;
      float w=abs(f);
      vec4 wash=texture2D(uGardenBrush,vec2(.30*f+.13*t+.5*phase,.4*t-.21*phase));
      float footprint=length(fwidth(vFloret.xy));
      float close=1.-smoothstep(.054,.32,footprint);
      float edge=smoothstep(.78,.98,w);
      if(vFloret.z<.5){
        float rib=1.-smoothstep(.01,.066+footprint,w);
        float joint=t-.129*w-.074*w*w+.011*phase*f;
        float twig=1.-smoothstep(.0,.098+footprint*3.9,abs(fract(joint*5.5)-.5));
        float side=twig*(1.-smoothstep(.53,.93,w))*smoothstep(.08,.26,t);
        float light=.39*rib+.23*side+.13*edge;
        diffuseColor.rgb*=.91+.27*wash.g+.12*clamp(f,-1.,1.)+.19*(wash.r-.47);
        diffuseColor.rgb+=close*(light+.33*wash.b)*vec3(.215,.259,.072);
        diffuseColor.rgb+=.22*wash.a*vec3(.51,.47,.19);
      }else if(vFloret.z<.87){
        float strand=sin(21.*f+.63*sin(6.*t+phase)-2.*t*f+phase);
        float ridge=sin(39.*f+1.41*t*phase+.15*strand);
        float rim=smoothstep(.87,1.,t);
        float flute=smoothstep(.15,.44,t)*(1.-smoothstep(.73,1.,t));
        float vein=smoothstep(.46,.93,strand)*flute;
        diffuseColor.rgb*=.955+.16*wash.g+.07*edge+close*(.074*strand+.049*ridge)*flute;
        diffuseColor.rgb*=1.-vec3(.087,.194,.227)*close*vein;
        diffuseColor.rgb+=vec3(.111,.098,.061)*(rim+.4*wash.b+.28*edge);
      }else{
        float seeds=sin(43.98*f+phase)*sin(18.*t);
        diffuseColor.rgb*=1.03+close*(.25*seeds+.38*wash.b);
      }
    }`)}var{sin:Ke,cos:Qt,abs:n3,PI:Sa}=Math,Ps={x:1.466,y:2.511,z:-8.026,pitch:.36},a3=[.12,.42,.68,.88,.99,1,.86,.4],r3=[.1,.42,.74,.93,.97,.78,.46,.02];function Au(e,o,n,t,r,a,s,A,h,d=!1){let p=d?a3:r3,f=p.length-1;e.grid(f,4,(i,u,c,m)=>{let g=2*i-1,B=Math.abs(g),y=d?0:.05*Ke(u*23+h)+.04*Ke(u*37+g*2),x=p[m]*(1+y*B),b=u*u*u,w=d?u+b*(.05*B-.075*(1-B)**2+.02*Ke(g*7+h)):u-.03*B*u,v=d?(.52*g*g*x+u*u)*.64+b*(.1*Ke(g*4+h)-.16*B*B)+.06*Ke(h*3)*g:(.3*B*x+u*u)*.64+.1*B*Ke(u*15+h+g*2)*x,l=n.clone().addScaledVector(t,w).addScaledVector(r,g*x).addScaledVector(a,v);o(e.point(l,u0(s,A,u),(d?.98+.05*g:1.04-.09*g-.05*B)*(.78+.3*u)),g,u,d?85:42,h)},[4,d?5:4])}var s3=new tt,i3=new tt,u0=(e,o,n)=>s3.set(e).lerp(i3.set(o),Math.min(1,n*1.55)),fu=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function c3(e,o,n,t,r,a,s,A,h,d){e.grid(fu.length-1,2,(p,f,i,u)=>{let[c,m]=fu[u],g=2*p-1,B=i===1?Math.max(0,c):c,y=.2*Ke(Sa*Math.max(0,c))-.17*c*c,x=n.clone().addScaledVector(r,s*B).addScaledVector(t,s*m*g).addScaledVector(a,s*(y-.24*m*Math.abs(g)));o(e.point(x,u0(A,h,.18+.62*m*Math.abs(g)+.3*Math.max(0,c)),(i===1?1.26:.88+.14*g)*(.86+.12*Qt(d*5))),g,Math.max(0,c),42,d)},[2,3])}function l3(e,o,n,t,r,a,s,A=5){let h=t.clone().normalize(),d=pe(0,1,0).cross(h).normalize(),p=h.clone().cross(d);for(let i=0;i<A;i++){let u=At*i/A+s,c=r*(A===5?.54:.31),m=d.clone().multiplyScalar(Qt(u)).addScaledVector(p,Ke(u)).multiplyScalar(r*(1+.13*Ke(i*13+s))),g=p.clone().multiplyScalar(Qt(u)*c).addScaledVector(d,-Ke(u)*c);Au(e,o,n,m,g,h.clone().multiplyScalar(r*(.39+.26*Qt(5*i+s))),...a,s+i*2.4,!0)}let f=(i,u,c)=>n.clone().addScaledVector(h,r*u).addScaledVector(d,r*c*Qt(i)).addScaledVector(p,r*c*Ke(i));e.grid(3,8,(i,u)=>{let c=i*At;o(e.point(f(c,.02+.17*Ke(Sa*.5*u),.19*Qt(Sa*.5*u)),u0(10115614,15905340,u),.78+.36*u+.1*Ke(c)),2*i-1,u,127,s)},[2,3]);for(let i=0;i<11;i++){let u=i*At/11+s,c=.17+.05*Ke(i*7),m=.27+.04*Qt(i*5+s),g=e.point(f(u,c-.03,m-.045),14257954,.9),B=e.point(f(u-.13,c+.02,m),16764764,1),y=e.point(f(u+.13,c+.02,m),15773754,1),x=e.point(f(u,c+.05,m+.045),16770442,1.1);e.face(g,B,y,x,!1)}}function uu(){let e=Ls({lod:!0}),o=[],n=(s,A,h,d,p)=>o.push(s,A,h,d,p),t=[14268539,16773589],r=[12546915,15314325],a=1.09;e.grid(3,24,(s,A)=>{n(e.point(pe(3.71+1.91*s,a+.007*Ke(Sa*A)+.0035*Ke(41*s+4*A)+.003*Qt(29*A+23*s),-8.178+.332*A),u0(4140828,5915949,A),.62+.17*Ke(31*s+6*A)),2*s-1,A,-85,0)},[3,3]);for(let[s,A,h,d,p]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let f=pe(s,1.137,-8.051+.034*Ke(d)),i=pe(s,a-.004,f.z);for(let u=0;u<18;u++){let c=d+u*2.4,m=.095+.07*(.5+.5*Ke(u*4+d)),g=pe(m*Ke(c)+h*.5,A*(.48+.48*Qt(u*3.7))+.055,m*Qt(c)-.042),B=f.clone().addScaledVector(g,.31);e.tube(i,B,.0038,.0024,6844732,4,!1);let y=.029+.012*(.5+.5*Ke(u*2.3+d));Au(e,n,B,g,pe(y*Qt(c),.012*Ke(u),-y*Ke(c)),pe(.002,-.105,-.029),u%3?4807993:4875079,u%3?9281112:9218677,c)}for(let u of p){let c=f.clone().add(pe(h*.36+.055*Qt(u),.141,-.06+.033*Ke(u))),m=c.clone().add(pe(.073*Ke(u)+h,A+.053*Qt(4*u),-.084+.063*Qt(u)));e.tube(i,c,.004,.003,7963731,5,!1),e.tube(c,m,.003,.002,9543773,5,!1),xA(e,c,u,.017,.054,.083,5598023,10200425,.019);let g=d===3||d===5||d===7||d===15;l3(e,n,m,pe(.72*Ke(u),.61+.44*Ke(3*u),-.87),.037+.011*Qt(7*u),g?r:t,u,g?5:8)}}for(let[s,A,h,d]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let p=i=>pe(s+h*i+.024*Ke(i*6+s*4),1.205+.035*Ke(Sa*Math.min(1,i*5))-A*i,-8.185-.095*Math.min(1,i*5)-.012*Ke(i*7+s*9)),f=p(0);e.tube(pe(s-.01,a-.004,-8.115),f,.0036,.0034,7039551,4,!1);for(let i=1;i<=d;i++){let u=i/d,c=p(u),m=i*2.4+s*31,g=i%2?1:-1;e.tube(f,c,.0034-.0016*u,.0032-.0018*u,7039551,4,!1);let B=(.066-.026*u)*(1+.16*Ke(m)),y=g*(.62+.34*Ke(m*1.7))*(1-.45*(i===d)),x=pe(Qt(y),-Ke(y),.16*Ke(m*2.3)).normalize(),b=pe(.25*g*Qt(m),.34+.16*Ke(m*3),-1).normalize(),w=b.clone().cross(x).normalize();w.y>0&&w.negate();let v=c.clone().addScaledVector(x,g*(.026-.012*u)).add(pe(0,.006,-.012-.006*Ke(m)));c3(e,n,v,x,w,b,B,u>.8?6586943:i%2?2902581:4088640,u>.8?11846760:i%2?6061385:9415004,m),f=c}}return cu(e,o)}var rl={x:[3.966,5.366],old:(e,o,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&o>.64&&o<.87&&n>-8.09&&n<-7.8};function du(){let e=Ls({lod:!0}),o=5260085,n=8743241;function t(p,f,i,u,c,m,g,B=0){let y=[];for(let b of[-1,1])for(let w of[-1,1])for(let v of[-1,1]){let l=w*c*.5,E=v*m*.5;y.push(pe(p+b*u*.5,f+l*Qt(B)-E*Ke(B),i+E*Qt(B)+l*Ke(B)))}function x(b,w,v,l,E){let I=e.point(y[b],g,E),C=e.point(y[w],g,E);e.face(I,C,e.point(y[v],g,E),e.point(y[l],g,E))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let p of[4.6655,-1.6345])for(let f of[-1,1]){let i=p+f*.857,u=2.815+.011*Ke(6*i);for(let c=0;c<5;c++){let m=c*13+i,g=i+(c-2)*.099,B=u+.009*Qt(m*4),y=1.277+.012*Ke(m*7);t(g,B+y*.5,-7.854,.097,y,.061,r[(c+(f===1?2:0))%5]);for(let x=0;x<7;x++){let b=g+.043*Ke(7*x+m),w=B+(x%2?1.276:0),v=(x%2?-1:1)*(.062+.057*Ke(3*x+m)),l=-7.8856,E=e.point(pe(b-.008,w,l),11442037),I=e.point(pe(b+.006,w,l),11836280);e.face(E,I,e.point(pe(b+.003,w+v,l),9011560))}}for(let c of[.19,1.071]){let m=u+c;t(i,m,-7.901,.5,.079,.039,7633766),t(i,m+.038,-7.926,.5,.009,.009,10921346),t(i-f*.117,m,-7.926,.31,.028,.011,o),e.tube(pe(i-f*.267,m-.038,-7.92),pe(i-f*.267,m+.038,-7.92),.014,.014,o,7);for(let g of[0,.19])e.blob(i-f*g,m,-7.935,.01,.01,.005,10059869,0,4)}}let a=Ps.x;for(let p of[-1,1]){let f=a+.643*p;t(f,2.33,-7.837,.063,.394,.081,6902584),t(f,2.449,-8.046,.058,.062,.47,8020550,-Ps.pitch),t(f,2.321,-8.036,.064,.063,.428,n,.56)}for(let p=0;p<10;p++){let f=a+(p-4.5)*.165,i=.011*Qt(p*1.35)-.016*Ke(p*Sa/9);t(f,Ps.y+i*.4,Ps.z,.163,.044,.598+.016*Ke(p*3),[8744275,9599835,9008734][p%3],-Ps.pitch)}t(a,2.373,-8.289,1.683,.079,.054,7757896),t(a,2.417,-8.302,1.695,.019,.058,10127725);for(let p of rl.x){t(p,.706,-7.806,.062,.3,.052,6046258),t(p,.836,-7.964,.056,.04,.3,6703670);let f=7,i=.021,u=[];for(let c=0;c<=f;c++){let m=c/f*Sa/2,g=.232,B=.594+g*Ke(m),y=-7.826-.25*(1-Qt(m)),x=pe(0,.25*Ke(m),g*Qt(m)).normalize(),b=.019+.007*n3(2*c/f-1);u.push([-1,1].map(w=>[-1,1].map(v=>pe(p+v*i,B+w*b*x.y,y+w*b*x.z))))}for(let c=0;c<f;c++){let[m,g]=[u[c],u[c+1]],B=6440757,y=.62+.4*c/f,x=(b,w,v,l,E)=>e.face(e.point(b,B,E),e.point(w,B,E),e.point(v,B,E),e.point(l,B,E));x(m[0][0],m[0][1],g[0][0],g[0][1],1.25-y*.5),x(m[1][1],m[1][0],g[1][1],g[1][0],y),x(m[0][1],m[1][1],g[0][1],g[1][1],.88),x(m[1][0],m[0][0],g[1][0],g[0][0],.88)}}let s=2.377,A=-8.098,h={x:s,z:A,plate:e.mark().vertex};t(s,2.027,-7.824,.105,.239,.064,o),h.arm=e.mark().vertex,t(s,2.082,-7.962,.032,.034,.341,o),e.tube(pe(s,2.08,A),pe(s,1.961,A),.012,.012,o),h.hood=e.mark().vertex,e.tube(pe(s,1.89,A),pe(s,1.993,A),.167,.029,6969410,8),h.glass=e.mark().vertex,e.tube(pe(s,1.626,A),pe(s,1.895,A),.096,.126,14797206,8),h.cage=e.mark().vertex;for(let p=0;p<8;p++){let f=p*Sa/4;e.tube(pe(s+.096*Qt(f),1.627,A+.096*Ke(f)),pe(s+.126*Qt(f),1.89,A+.126*Ke(f)),.009,.009,o,5)}h.foot=e.mark().vertex,e.tube(pe(s,1.581,A),pe(s,1.645,A),.048,.119,o,8),h.end=e.mark().vertex;let d=e.finish("Weathered shutters, rain board and lantern");return d.material.userData.lantern=h,d}var d0=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],hu=[3.215,3.375],f3=.112;var kn=e=>e.toFixed(4),mu=({foot:e,lean:o})=>`vec2(${kn(e[0])}, ${kn(e[2])}) + vec2(${kn(o[0])}, ${kn(o[1])}) * (p.y - ${kn(e[1])})`,pu=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${mu(d0[1])} : ${mu(d0[0])}); float r = length(d), up = p.y - (second > .5 ? ${kn(d0[1].ground)} : ${kn(d0[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${kn(f3)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${kn(hu[0])}, p.y) * step(p.y, ${kn(hu[1])}) * smoothstep(.081, .085, r);
  if (inLash > .5) {
    float lay = sin((turn * 44. + p.y * 58.) * 6.2831853), seen = 1. - smoothstep(.0022, .0060, px);
    vec3 rope = mix(c, calm * vec3(.93, .84, .68), .5); rope *= 1. + seen * (.20 * lay - .10); return mix(c, rope, near);
  }

  float h = p.y + second * 3.7, sway = wRound(vec2(turn * 4., h * 1.3), 4.), t = turn + .012 * (sway - .5), dab = .66 * wRound(vec2(t * 15., h * 2.1), 15.) + .34 * wRound(vec2(t * 34., h * 4.6 + 9.), 34.), hair = mix(.5, wRound(vec2(t * 96., h * 9.), 96.), 1. - smoothstep(.0012, .0045, px));
  float soft = .03 + 14. * px, cleft = 1. - smoothstep(.375 - soft, .375 + soft, dab), pale = smoothstep(.54 - 2. * soft, .54 + 2. * soft, dab);
  vec3 k = mix(c, calm, .85); float lum = dot(k, vec3(.3, .55, .15));
  k = mix(k * vec3(.84, .74, .62), vec3(lum) * vec3(.95, .91, .84), .34 + .30 * pale + .30 * (sway - .3)); k *= mix(.90, 1.13, pale) * (1. - .34 * cleft) * (1. + .14 * (hair - .5));

  float col = floor(round_ * 9.), row = floor(p.y / .83 + .5 * mod(col, 2.)); vec2 id = vec2(col + 11. * second, row);
  float some = wHash(id + 3.1), where = wHash(id + 7.7), len = .13 + .24 * wHash(id + 1.3), along = fract(p.y / .83 + .5 * mod(col, 2.)), taper = clamp(1. - abs(along - .5) / len, 0., 1.);
  float off = ((fract(round_ * 9.) - .28 - .44 * where) / 9. + .0040 * sin(p.y * 19. + 40. * some)) * 6.2831853 * .078, half_ = .0034 * sqrt(taper) * step(.42, some);
  float w = max(px * .7, .0004), split = (1. - smoothstep(half_ - w, half_ + w, abs(off))) * step(.0003, half_) * min(1., half_ / w), lip = (1. - smoothstep(0., .003 + w, abs(off - half_ - .002))) * step(.0003, half_);
  k *= 1. + .16 * lip; k *= 1. - .74 * split;

  float lee = smoothstep(-.1, .9, dot(d / max(r, .001), normalize(vec2(-.55, -.83)))), patch_ = .62 * wRound(vec2(turn * 7., h * 9.), 7.) + .22 * wRound(vec2(turn * 21., h * 26.), 21.);
  float damp = 1. - smoothstep(.10, .62, up + .20 * (sway - .5) + .10 * (patch_ - .4)); k *= mix(vec3(1.), vec3(.36, .36, .28), damp);
  k = mix(k, vec3(.060, .078, .018) * (.6 + 1.1 * patch_), .75 * damp * smoothstep(.34, .60, patch_ + .18 * lee));

  float top_ = smoothstep(.70, .90, abs(normalize(cross(dx, dy)).y)) * step(3.3, p.y);
  float ring = .5 + .5 * sin(r * 460. + 2. * sin(turn * 6.2831853 * 3.)), ray = smoothstep(.93, .99, cos(turn * 6.2831853 * 5. + 9. * r)) * smoothstep(.006, .03, r);
  k = mix(k, vec3(lum) * vec3(.74, .69, .60) * (1. + (.26 * ring - .13) * (1. - smoothstep(.0012, .003, px))) * (1. - .6 * ray), top_);
  return mix(c, clamp(k, 0., 1.), near);
}
`;var h0=1e-4,jn=48;function gu(e,o,n=[]){let t=new Int16Array(e*4);for(let s=0;s<e;s++)t[s*4+3]=1;let r=new Int8Array(e).fill(-1),a=new Uint32Array(e);return o.forEach(({ids:s},A)=>s.forEach((h,d)=>{r[h]=A,a[h]=d})),o.forEach(({ids:s,at:A},h)=>{let d=s.map(A),p=0,f=0;for(let[v,l]of d)p=Math.max(p,v),f=Math.max(f,l);let i=new Float32Array(jn).fill(-1),u=new Float32Array(jn).fill(9),c=new Float32Array(jn).fill(-9),m=(v,l)=>Math.min(jn-1,Math.max(0,Math.floor(v/l*jn))),g=(v,l)=>{let E=m(v,p),I=m(l,f);i[E]=Math.max(i[E],l),u[I]=Math.min(u[I],v),c[I]=Math.max(c[I],v)};for(let[v,l]of d)g(v,l);for(let v=0;v<n.length;v++){let l=n[v],E=n[v%3===2?v-2:v+1];if(l>E||r[l]!==h||r[E]!==h)continue;let[I,C]=d[a[l]],[S,M]=d[a[E]],Q=Math.ceil(2*jn*Math.max(Math.abs(S-I)/p,Math.abs(M-C)/f));for(let z=1;z<Q;z++)g(I+(S-I)*z/Q,C+(M-C)*z/Q)}let B=v=>v.map((l,E)=>{let I=[v[E-1],l,v[E+1]].filter(C=>C!==void 0&&Math.abs(C-l)<.03);return I.reduce((C,S)=>C+S,0)/I.length}),y=B(i),x=B(u),b=B(c),w=(v,l,E)=>{let I=Math.min(jn-1,Math.max(0,l/E*jn-.5)),C=Math.floor(I),S=Math.min(jn-1,C+1);return Math.abs(v[C]-v[S])>.05?v[m(l,E)]:v[C]+(v[S]-v[C])*(I-C)};d.forEach(([v,l],E)=>{let I=Math.max(0,Math.min(w(y,v,p)-l,v-w(x,l,f),w(b,l,f)-v)),C=s[E]*4;t[C]=v/h0,t[C+1]=l/h0,t[C+2]=I/h0,t[C+3]=h+2})}),t}var A3=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${pu}
vec3 washed(vec4 q) {
  float near = 1. - smoothstep(9., 18., 1. / gl_FragCoord.w); if (q.w < 1.5) return linePosts(vec3(.325, .250, .130) * mix(1.25, 1., near), vec3(.325, .250, .130), q.xyz, near);

  float own = floor(q.w + .5); vec3 c = own < 2.5 ? vec3(.758, .515, .112) : own > 5.5 && own < 6.5 ? vec3(.655, .260, .222) : own > 7.5 ? vec3(.765, .667, .497) : vec3(.768, .720, .624); if (near <= 0.) return c;
  vec2 p = q.xy; float hem = q.z, px = max(length(fwidth(p)), .00005), shirt = own < 3.5 || own > 5.5 && own < 6.5 ? 1. : 0.;


  float wash = wNoise(p * 5.5 + own * 7.) * .65 + wNoise(p * 13. + own) * .35 - .5;
  vec3 k = own < 2.5 ? vec3(.800, .545, .095) : own > 5.5 && own < 6.5 ? vec3(.630, .212, .176) : .74 * mix(vec3(.965, .995, 1.045), vec3(1.030, 1.000, .925), smoothstep(.42, .86, .74 + .22 * wash));
  k *= 1. + (own < 2.5 || own > 5.5 && own < 6.5 ? .10 : .035) * wash;

  float some = 1. - smoothstep(.0009, .0034, px), all_ = 1. - smoothstep(.00022, .00050, px);
  float warp_ = wNoise(vec2(p.x * 860., p.y * 7. + own)), weft = wNoise(vec2(p.x * 7. + own, p.y * 860.));
  k *= 1. + some * (.13 * (warp_ - .5) + .13 * (weft - .5)) + all_ * .10 * sin(p.x * 5400.) * sin(p.y * 5400.);

  vec3 blue = vec3(.36, .50, .66);
  if (own > 4.5 && own < 5.5) { float b = max(wBand(hem, .078, .0065, px), .8 * wBand(hem, .098, .0018, px)); k = mix(k, k * blue, b * .75); }
  if (own > 6.5 && own < 7.5) { float b = max(max(wBand(p.y, .850, .0035, px), wBand(p.y, .864, .0035, px)), wBand(p.y, .878, .0035, px)); k = mix(k, k * vec3(.80, .43, .36), b * .70); }

  float wide = shirt > .5 ? .015 : .025, run = p.x + p.y, sewn = wide - .0035;
  float in_ = 1. - smoothstep(wide - .5 * px - .0004, wide + .5 * px + .0004, hem), valley = exp(-pow((hem - wide - .0012) / max(.0016, px * .7), 2.));
  k *= 1. - .045 * in_ - .20 * valley * min(1., .0022 / px + .25);
  float dash = smoothstep(.10, .22, abs(fract(run / .0062) - .5)), thread = wBand(hem, sewn, .00065, px) * (1. - smoothstep(.0008, .0022, px));
  k *= 1. - thread * mix(.34, -.06, dash);
  k *= 1. + .06 * (1. - smoothstep(.0008, .0024, hem)) - .05 * in_ * (wNoise(vec2(run * 85., own)) - .35);
  return mix(c, clamp(k, 0., 1.), near);
}
`;function vu(e){let o=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(t,r)=>{o?.call(e,t,r),t.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${h0}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);`),t.fragmentShader=`varying highp vec4 vCloth;
`+A3+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-bare",e}var{sin:ja,cos:Nr,PI:Eu,min:Ja,max:Gr,abs:Pr,hypot:xu,asin:u3,floor:d3}=Math,sl=Eu*2,il=(e,o,n)=>{let t=Ja(1,Gr(0,(n-e)/(o-e)));return t*t*(3-2*t)},Zt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},h3=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],m0=e=>{let o=Ja(21.9999,Gr(0,(e+2.75)/.25)),n=d3(o),t=o-n,r=d=>h3[Ja(22,Gr(0,d))],[a,s,A,h]=[r(n-1),r(n),r(n+1),r(n+2)];return s+.5*t*(A-a+t*(2*a-5*s+4*A-h+t*(3*(s-A)+h-a)))},cl=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],Jn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},m3=(e,o,n)=>{let t=e-Zt.mid[0],r=n-Zt.mid[1],a=t*Zt.along[0]+r*Zt.along[1];return[a,t*Zt.across[0]+r*Zt.across[1]-Zt.off,o-m0(a)]},p0=(e,o,n)=>[Zt.mid[0]+e*Zt.along[0]+(o+Zt.off)*Zt.across[0],n+m0(e),Zt.mid[1]+e*Zt.along[1]+(o+Zt.off)*Zt.across[1]];function bu(e,o){let n=e.attributes.position,t=n.count,r=new Uint8Array(t),a=[];for(let s=0;s<t;s++){let[A,h,d]=m3(n.getX(s),n.getY(s),n.getZ(s));if(Pr(A)>2.6||d<-.2||d>.075||Pr(h)>.11)continue;let p=cl[0];for(let g of cl)Pr(g[0]-A)<Pr(p[0]-A)&&(p=g);let f=Pr(A-p[0]),i=o(s),u=A>2.262||A<-2.475,c=(!i||u)&&xu(h,d)<(u?.024:.0175),m=!i&&f<.034&&d>.004;if(c||m){r[s]=1;let g=Ja(1,.0028/Gr(1e-4,xu(h,d))),B=f<(u?.3:.17)?p[0]+Math.sign(A-p[0])*Ja(f,.016):A;n.setXYZ(s,...p0(B,h*g,d*g))}else{let g=(1-il(.013,.062,f))*(1-il(-.08,-.165,d));if(g>0){let B=Gr(-Jn.nip,Ja(Jn.nip,h*.16));n.setXYZ(s,...p0(A,h+(B-h)*g,d))}}!i&&f<(Pr(A)>2.45?.07:.3)&&a.push(s)}return n.needsUpdate=!0,{strays:a,gone:r,thin:s=>{let A=s.array,h=[];for(let d=0;d<A.length;d+=3)r[A[d]]&&r[A[d+1]]&&r[A[d+2]]||h.push(A[d],A[d+1],A[d+2]);return new Ie(new A.constructor(h),1)}}}var yu=0,wu=1,p3=2,g3=3;function v3(){let e=e0(),o=Jn.r,n=s=>{let A=s?14:6;cl.forEach(([p,f,i],u)=>{e.id=u;let c=1+.05*ja(u*5.1),m=Nr(f),g=ja(f),B=Nr(i),y=ja(i);e.shift=([w,v,l])=>{let E=w*m-l*g,I=w*g+l*m;return p0(p+E,v*B-I*y,v*y+I*B+m0(p)-m0(p+E))};let x=Jn.head*c,b=s?[[x,1e-4],[x-6e-4,.004],[x-.0024,.0073],[x-.0054,.0094],[x-.0086,.0098],[x-.0118,.0088],[x-.0142,.007],[x-.0162,.0064],[x-.0184,.0067],[x-.022,.008],[.019,o],[.015,o],[Jn.crotch,o]]:[[x,1e-4],[x-.004,.0088],[x-.01,.0096],[x-.016,.0064],[Jn.crotch,o]];e.net(b.length-1,A,(w,v,l,E)=>{let[I,C]=b[E],S=w*sl;e.put([C*Nr(S),C*ja(S),I],w,I,yu)}),s&&e.net(3,A,(w,v,l,E)=>{let I=w*sl,C=o+[2e-4,.001,.001,2e-4][E];e.put([C*Nr(I),C*ja(I),[.0108,.011,.0182,.0184][E]],w,E/3,p3)});for(let w of[-1,1]){let v=s?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],l=(E,I)=>{let C=Jn.crotch+(Jn.foot*c-Jn.crotch)*E,S=o*(1-.1*E)*(E>.9?Math.sqrt(Gr(.1,1-((E-.9)/.108)**2)):1),M=.004+.003*il(.55,1,E),Q=u3(Ja(.94,.003/S)),z=Q+(Eu-2*Q)*I;return[S*Nr(z),w*(M+S*ja(z)-.003),C]};e.net(v.length-1,s?10:4,(E,I,C,S)=>e.put(l(v[S],E),.5+w*(.05+.4*E),l(v[S],E)[2],yu)),e.net(v.length-1,1,(E,I,C,S)=>e.put(l(v[S],E),E,l(v[S],E)[2],wu)),s&&e.net(1,10,(E,I)=>{let C=l(1,E),S=l(1,.5);e.put(I?[0,(C[1]+S[1])/2,C[2]-8e-4]:C,E,I,wu)})}}),e.shift=p=>p,e.id=20;let h=s?150:40,d=s?9:4;e.net(h,d,(p,f)=>{let i=Zt.end*(2*f-1),u=p*sl;e.put(p0(i,Zt.r*Nr(u),Zt.r*ja(u)),p,i,g3)})};n(!0);let t=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,a=r.index.array;return{geometry:r,near:new Ie(a.slice(0,t),1),far:new Ie(a.slice(t),1)}}var x3=`
float pgHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float pgNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(pgHash(i), pgHash(i + vec2(1., 0.)), u.x), mix(pgHash(i + vec2(0., 1.)), pgHash(i + 1.), u.x), u.y); }
vec3 linePegs(vec3 p, vec4 m) {
  float id = floor(m.w + .5), kind = m.z, px = max(length(fwidth(p)), .00004);
  if (kind > 2.5) {
    float lay = fract(m.y * 75. + m.x * 3.), seen = 1. - smoothstep(.0016, .0052, px), strand = 4. * lay * (1. - lay), hair = pgNoise(vec2((m.y * 75. + m.x * 3.) * 6., m.y * 900. - m.x * 40.));
    vec3 c = mix(vec3(.300, .195, .098), vec3(.430, .320, .190), pgNoise(vec2(m.y * 9., 2.)) * .6 + .4 * smoothstep(.2, .8, sin(m.x * 6.2831853) * .5 + .5));
    return c * mix(.86, .34 + .76 * sqrt(max(strand, 0.)), seen) * mix(1., .84 + .32 * hair, seen);
  }
  if (kind > 1.5) { float e = abs(m.y * 2. - 1.); vec3 c = mix(vec3(.235, .230, .215), vec3(.200, .095, .040), .75 * smoothstep(.50, .78, pgNoise(p.xz * 520. + p.y * 700. + id * 9.))); return c * (.78 + .5 * smoothstep(.75, .95, e)); }

  float tone = pgHash(vec2(id, 4.)), turn = kind > .5 ? m.x * .3 : m.x, fine = 1. - smoothstep(.0006, .0020, px);
  float line = pgNoise(vec2(turn * 46. + id * 13., m.y * 38.)), hairs = pgNoise(vec2(turn * 150. + id * 5., m.y * 110.)), fleck = smoothstep(.80, .93, pgNoise(vec2(turn * 80. + id * 3., m.y * 420.)));
  vec3 c = mix(vec3(.330, .185, .080), vec3(.520, .350, .185), .30 + .45 * tone + .35 * (line - .5)); c = mix(c, vec3(dot(c, vec3(.3, .55, .15))) * vec3(1.10, 1.02, .90), .18 + .42 * pgHash(vec2(id, 9.)) * smoothstep(.0, .045, m.y));
  c *= 1. + fine * (.22 * (hairs - .5) - .24 * fleck); c *= mix(1., .80, smoothstep(-.050, -.072, m.y)); c *= .72 + .28 * smoothstep(.0066, .0100, abs(m.y - .0066) + (kind > .5 ? .004 : .0085));
  return kind > .5 ? c * .52 : c;
}
`;function Bu(e){let{geometry:o,near:n,far:t}=v3(),r=new Ft({side:nt,fog:!0});o.setIndex(n),o.computeBoundingSphere(),r.name="line-pegs",e(r);let a=r.onBeforeCompile,s=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(h,d)=>{a.call(r,h,d),h.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),h.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+x3+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>s()+"|line-pegs";let A=new ke(o,r);return A.name="The line and its pegs",A.castShadow=!0,A.receiveShadow=!1,A.userData.keepPainted=!0,A.userData.lod={near:n,far:t,on:"near"},A}var g0=.5,Ma=8;function y3(e,o,n){let[t,r,a]=o,s=Array.from({length:Math.ceil((n-r)/g0)},()=>[]);for(let f=0;f<e.count;f++){let i=e.getY(f);if(i<=r||i>=n)continue;let u=e.getX(f),c=e.getZ(f);Math.hypot(u-t,c-a)<4&&s[Math.floor((i-r)/g0)]?.push(u,c)}let A=[],h=t,d=a,p=1;return s.forEach((f,i)=>{for(let u=0;u<4;u++){let c=[];for(let B=0;B<f.length;B+=2)Math.hypot(f[B]-h,f[B+1]-d)<p*1.45+.08&&c.push(f[B],f[B+1]);if(c.length<16)return;let m=B=>{let y=c.filter((x,b)=>b%2===B).sort((x,b)=>x-b);return(y[Math.floor(y.length*.03)]+y[Math.floor(y.length*.97)])/2};h=m(0),d=m(1);let g=[];for(let B=0;B<c.length;B+=2)g.push(Math.hypot(c[B]-h,c[B+1]-d));p=g.sort((B,y)=>B-y)[g.length>>1]}A.push([h,r+(i+.5)*g0,d,p])}),A}function Iu(e,o,n){let t=y3(e,o,n);if(t.length<4)return null;let[r,a]=[t[0],t[t.length-1]];t.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),t.push([a[0],a[1]+g0,a[2],a[3]*.8]);let s=[],A=[];return t.forEach(([h,d,p,f],i)=>{for(let u=0;u<Ma;u++){let c=u/Ma*Math.PI*2;if(s.push(h+f*Math.cos(c),d,p+f*Math.sin(c)),!i)continue;let m=(i-1)*Ma+u,g=(i-1)*Ma+(u+1)%Ma;A.push(m,m+Ma,g,g,m+Ma,g+Ma)}}),Su("Trunk shade",s,A)}function Cu({garments:e,rest:o}){if(!e.length)return null;let n=[],t=[],r=new Set;for(let{patch:d,binding:p}of e){let{nx:f,ny:i}=d,u=n.length/3,c=new Set;for(let{id:m,keys:g,blend:B}of p)r.add(m),B>.3&&c.add(g[0]);n.push(...d.rest);for(let m=0;m<i-1;m++)for(let g=0;g<f-1;g++){let B=m*f+g;c.has(B)&&t.push(u+B,u+B+f,u+B+1,u+B+1,u+B+f,u+B+f+1)}}let a=o.length/3,s=[[],[]],A=1/0,h=-1/0;for(let d=0;d<a;d++)A=Math.min(A,o[d*3]),h=Math.max(h,o[d*3]);for(let d=0;d<a;d++){let p=o[d*3];!r.has(d)&&(p-A<.16||h-p<.16)&&s[p-A<.16?0:1].push(d)}for(let d of s){if(d.length<8)continue;let p=y=>{let x=d.map(b=>o[b*3+y]).sort((b,w)=>b-w);return[x[Math.floor(x.length*.05)],x[Math.floor(x.length*.95)],x[0],x[x.length-1]]},[f,i]=p(0),[,,u,c]=p(1),[m,g]=p(2),B=n.length/3;for(let y of[u,c])n.push(f,y,m,i,y,m,i,y,g,f,y,g);for(let y=0;y<4;y++){let x=(y+1)%4;t.push(B+y,B+y+4,B+x,B+x,B+y+4,B+x+4)}t.push(B+4,B+7,B+5,B+5,B+7,B+6)}return Su("Laundry shade",n,t)}function Su(e,o,n){let t=new et;t.setAttribute("position",new Ye(o,3)),t.setIndex(n);let r=new ke(t,new Ft({colorWrite:!1,depthWrite:!1,side:nt}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function Mu(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var Qu=`
  vec2 ray=dIn.xy*(.8/2.6)/dIn.z;
  ray/=max(1.,length(ray)*.29);
  vec2 cq=vec2(xr,yUp)+ray*.097;


  float cut=uDrape;
  if(cut<0.){
    vec2 outFront=vec2(.766,.643);
    float rear=dot(wc.xz-vec2(0.,-1.),outFront);
    cut=abs(dot(n.xz,outFront))<.5?3.:wc.y>3.68?1.:rear<-3.52?2.:0.;
  }
  bool pair=cut==0.;
  float cafe=float(cut==2.), upstairs=float(cut==1.), sidePanel=float(cut==3.);
  float rodY=pair?.974:mix(.953,.708,cafe);
  float tie=.37+.08*wid;
  float pleat,phase,clothEdge,ridge;
  if(pair){


    float axis=.5+.019*(wid-.5);
    float hand=cq.x<axis?-1.:1.;
    float panel=fract(wid+.19*hand);
    tie+=.012*(panel-.5);
    float rise=cq.y-tie;
    float pinch=1.-smoothstep(.006,.145,abs(rise));
    float slack=(.070+.016*panel)*max(rise,0.)-(.084+.018*panel)*min(rise,0.)-.015*pinch;
    clothEdge=abs(cq.x-axis)-.226-.016*(panel-.5)+slack;


    pleat=clothEdge*(1.-3.*slack);
    phase=pleat*(62.+7.*panel)+.79*sin(pleat*20.+panel*5.+.29*rise)+.09+.9*panel;
    ridge=sin(phase);
  } else {
    float tuck=1.-smoothstep(.0,.57,abs(cq.y-tie));
    float part=mix(.012+.027*wid+.017*(1.-cq.y),.018+.018*wid,cafe);
    float axis=.5+.013*sin(4.7*cq.y+wid*4.)+.038*upstairs*(wid-.5);
    float span=mix(abs(cq.x-axis)-part,.56-.19*tuck-cq.x,sidePanel);
    pleat=span*(1.+sidePanel*tuck*.58);
    phase=pleat*63.+.42*sin(pleat*23.+wid*5.)+wid*3.;
    ridge=sin(phase);
    cq+=ray*ridge*.013;
    clothEdge=mix(abs(cq.x-axis)-part,.56-.19*tuck-cq.x,sidePanel);
  }
  float pixel=clamp(max(fwidth(cq.x),fwidth(cq.y)),pair?.0018:.004,.08);
  float fine=1.-smoothstep(.007,.034,pixel);
  float hem=cq.y-.061-(pair?.004:.007)*ridge-.006*cos(cq.x*16.+wid*5.);
  float cov=smoothstep(-pixel,pixel,min(min(clothEdge,hem),rodY+.011*ridge-cq.y));

  float hollow=.5-.5*ridge;
  float form=pair?.152-.40*hollow*hollow:.21*ridge;
  form+=(pair?.050:.078)*sin(phase*2.+(pair?.34:-1.));
  float fold=.83+form*(1.-smoothstep(.019,.065,pixel));
  float weave=wcNoise(vec2(pleat*65.,cq.y*18.));
  float thread=cos(pleat*(pair?613.:447.)+.7*ridge)*cos(cq.y*(pair?594.:329.));
  float threadFade=1.-smoothstep(pair?.0017:.003,pair?.0049:.008,pixel);
  vec3 cloth=vec3(.946,.842,.686)*fold;
  cloth*=.919+.162*weave+.066*thread*threadFade;
  cloth*=mix(vec3(.65,.69,.77),vec3(1.),smoothstep(-.10,.45,facing));
  cloth*=.63+.37*smoothstep(.0,.048,clothEdge);
  vec3 dye=vec3(.365,.523,.471);
  float seam=min(abs(clothEdge-.027),min(abs(hem-.047),abs(hem-.064)));
  if(pair){
    cloth+=vec3(-.018,.004,.039)*hollow*hollow*fine;
    float lipLight=1.-smoothstep(.001,.006,abs(clothEdge-.009));
    cloth*=1.+.28*fine*lipLight;
    cloth*=mix(vec3(1.),dye,.58*fine*(1.-smoothstep(.001,.006,seam)));
    if(abs(cq.y-tie)<.095 && fine>0.){

      float dx=clothEdge-.053-.005*sign(cq.x-.5);
      float tape=cq.y-tie-.002*ridge-.05*clothEdge+.005*(1.-smoothstep(.0,.056,abs(dx)));
      float wrap=abs(dx-.29*tape);
      float turn=max(wrap-.009,abs(tape+.16*dx)-.012);
      float band=1.-smoothstep(.0075-.6*pixel,.0075+.6*pixel,abs(tape));
      float drop=max(.0,-tape);
      vec2 ends=abs(vec2(dx-.30*drop,dx+.27*drop))-.006;
      ends=max(ends,vec2(drop-.054+.34*dx,drop-.035-.42*dx));
      float tail=1.-smoothstep(.0,.005,max(tape,min(ends.x,ends.y)));
      float shadeTie=min(abs(tape+.011),turn);
      cloth*=1.-.34*fine*(1.-smoothstep(.003,.022,shadeTie));
      cloth*=mix(vec3(1.),dye*vec3(1.08,1.04,.95),max(tail,band)*fine);
      cloth=mix(cloth,dye*vec3(1.16,1.,.87)*(.96-22.*wrap+10.*tape),fine*(1.-smoothstep(.0,.005,turn)));
    }
  } else {
    vec2 check=smoothstep(vec2(.0),vec2(.35),cos(vec2(pleat,cq.y)*80.));
    cloth*=mix(vec3(1.),dye,cafe*.43*(check.x+check.y)*fine);
    cloth*=mix(vec3(1.),dye,.78*fine*(1.-smoothstep(.003,.010,seam)));
    float sash=abs(cq.y-tie-.002*ridge-.064*clothEdge);
    float band=sidePanel*(1.-smoothstep(.013,.020,sash));
    cloth*=mix(vec3(1.),dye,band);
  }
  cloth*=.82+.18*smoothstep(.035,.055,hem);
  roomC=roomC*1.9+vec3(.05,.035,.015);
  vec3 glassC=mix(roomC,cloth,cov*.96);
  float railY=abs(cq.y-rodY-.012);
  glassC=mix(glassC,vec3(.115,.069,.032),1.-smoothstep(.004,.009+pixel,railY));
`;var Ru=`
const float SHELF = .415;
float ksHash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
vec3 kitchenShelf(vec3 c, vec2 m, float own, float soft) {
  soft = max(soft, .008); float e = soft * .5, at = m.x + own * 3.7, n = floor(at / .185), pick = ksHash(n + floor(own * 97.)), more = ksHash(n * 1.7 + 4.); vec2 p = vec2((fract(at / .185) - .5) * .185 + .02 * (more - .5), m.y - SHELF);
  vec3 lit = vec3(1.16, 1.04, .86), a = vec3(0.); float in_ = 0.;
  if (pick < .42) {
    float r = .078 + .012 * more, d = length(p - vec2(0., r)); in_ = 1. - smoothstep(r - e, r + e, d);
    a = mix(vec3(.50, .45, .36), vec3(.13, .20, .27), (1. - smoothstep(.004, .010 + e, abs(d - r * .74))) * .75); a *= .86 + 1.8 * (p.y - r);
  } else if (pick < .86) {
    float h = .098 + .050 * more, w = .040 + .016 * ksHash(n + 9.), x = abs(p.x) - w * (1. - .45 * smoothstep(h * .62, h, p.y)); in_ = (1. - smoothstep(-e, e, x)) * smoothstep(-e, e, p.y) * (1. - smoothstep(h - e, h + e, p.y));
    a = more < .34 ? vec3(.34, .125, .050) : more < .67 ? vec3(.15, .20, .125) : vec3(.42, .35, .24); a *= 1.12 - 6. * abs(p.x + .012); a += vec3(.10, .085, .06) * (1. - smoothstep(.0, .012 + e, abs(p.x + w * .45)));
  }
  float under = 1. - smoothstep(.0, .085, SHELF - .030 - m.y), board = smoothstep(SHELF - .030 - e, SHELF - .030 + e, m.y) * (1. - smoothstep(SHELF - e, SHELF + e, m.y));
  c *= 1. - .34 * under * step(m.y, SHELF - .015); c *= 1. - .30 * (1. - smoothstep(.0, .055, length(max(abs(p - vec2(.012, .06)) - vec2(.045, .055), 0.)))) * step(.0, p.y) * step(pick, .86);
  c = mix(c, a * lit, in_); return mix(c, vec3(.135, .078, .040) * (1. + 3. * smoothstep(SHELF - .013, SHELF, m.y)), board);
}
`;function ku(e,o,n=0){let t=new Int32Array(o*o),r=t.length,a=0,s=0,A=0;for(;A<r;){for(;s<24;)a|=(e[n++]|0)<<24-s,s+=8;let h=a>>>28,d=A+16<r?A+16:r;for(a<<=4,s-=4;A<d;A++){let p=0,f;for(;s<24;)a|=(e[n++]|0)<<24-s,s+=8;for(;(f=Math.clz32(~a))>=s;)for(p+=s,a=s=0;s<24;)a|=(e[n++]|0)<<24-s,s+=8;for(p+=f,a=a<<f<<1,s-=f+1;s<24;)a|=(e[n++]|0)<<24-s,s+=8;let i=h?p<<h|a>>>32-h:p;a<<=h,s-=h;let u=A%o;t[A]=(i&1?-(i+1>>1):i>>1)+(A<o?u?t[A-1]:0:u?t[A-1]+t[A-o]-t[A-o-1]:t[A-o])}}return t}function Tu(e){let o=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,o)).trimEnd()),t=new Uint8Array(e,4+o),r=ku(t,n.island.N),a=ku(t,n.ground.N,n.island.bytes),s=({N:A,x0:h,z0:d,cw:p,ch:f},i)=>{let u=new Float32Array(r.length);for(let c=0;c<u.length;c++)u[c]=(r[c]+(i?i[c]:0))/n.scale;return{N:A,x0:h,z0:d,cw:p,ch:f,h:u}};return{island:s(n.island),ground:s(n.ground,a),profile:n.profile}}var Go={};Go.supported=!0;Go.ready=Promise.resolve();function Po(e){if(!e)throw new Error("Assertion failed")}function v0(e){return(e&1)!==0?~(e>>>1):e>>>1}Go.decodeVertexBuffer=(e,o,n,t,r)=>{Po(t[0]===160||t[0]===161);let a=t[0]&15,s=Math.min(8192/n&-16,256),A=new Uint8Array(s*n),h=a===0?n:n+n/4,d=t.length-h,p=t.slice(d,d+n),f=a===0?null:t.slice(d+n,d+h),i=1,u=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let m=0;m<o;m+=s){let g=Math.min(o-m,s),B=(g+15&-16)>>>4,y=(B+3&-4)>>>2,x=i;i+=a===0?0:n/4,A.fill(0);for(let b=0;b<n;b++){let w=b*g,v=a===0?0:t[x+(b>>>2)]>>>((b&3)<<1)&3;if(v===2)continue;if(v===3){A.set(t.subarray(i,i+g),w),i+=g;continue}let l=i;i+=y;for(let E=0;E<B;E++){let I=t[l+(E>>>2)]>>>((E&3)<<1)&3,C=u[a===0?0:v+1][I],S=w+(E<<4);if(C!==0)if(C===1){let M=i;i+=2;for(let Q=0;Q<16;Q++){let z=Q&7,T=t[M+(Q>>>3)]>>>z&1;T===1&&(T=t[i++]),A[S+Q]=T}}else if(C===2){let M=i;i+=4;for(let Q=0;Q<16;Q++){let z=6-((Q&3)<<1),T=t[M+(Q>>>2)]>>>z&3;T===3&&(T=t[i++]),A[S+Q]=T}}else if(C===4){let M=i;i+=8;for(let Q=0;Q<16;Q++){let z=4-((Q&1)<<2),T=t[M+(Q>>>1)]>>>z&15;T===15&&(T=t[i++]),A[S+Q]=T}}else A.set(t.subarray(i,i+16),S),i+=16}}for(let b=0;b<g;b++){let w=m+b;for(let v=0;v<n;v+=4){let l=a===0?0:f[v>>>2]&3;if(Po(l!==3),l===0)for(let E=v;E<v+4;E++){let I=v0(A[E*g+b]),C=p[E]+I&255,S=w*n+E;e[S]=p[E]=C}else if(l===1)for(let E=v;E<v+4;E+=2){let I=v0(A[E*g+b]+(A[(E+1)*g+b]<<8)),C=p[E]+(p[E+1]<<8);C=C+I&65535;let S=w*n+E;e[S]=p[E]=C&255,e[S+1]=p[E+1]=C>>>8}else if(l===2){let E=v,I=A[E*g+b]+(A[(E+1)*g+b]<<8)+(A[(E+2)*g+b]<<16)+(A[(E+3)*g+b]<<24),C=p[E]+(p[E+1]<<8)+(p[E+2]<<16)+(p[E+3]<<24),S=f[v>>>2]>>>4;C=C^(I>>>S|I<<32-S);let M=w*n+E;e[M]=p[E]=C&255,e[M+1]=p[E+1]=C>>>8&255,e[M+2]=p[E+2]=C>>>16&255,e[M+3]=p[E+3]=C>>>24}}}}let c=Math.max(h,a===0?32:24);if(Po(i==t.length-c),r==="OCTAHEDRAL"){Po(n===4||n===8);let m=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),g=n===4?127:32767;for(let B=0;B<4*o;B+=4){let y=m[B+0],x=m[B+1],b=m[B+2];y/=b,x/=b;let w=1-Math.abs(y)-Math.abs(x),v=Math.max(-w,0);y-=y>=0?v:-v,x-=x>=0?v:-v;let l=g/Math.hypot(y,x,w);m[B+0]=Math.round(y*l),m[B+1]=Math.round(x*l),m[B+2]=Math.round(w*l)}}else if(r==="QUATERNION"){Po(n===8);let m=new Int16Array(e.buffer);for(let g=0;g<4*o;g+=4){let B=m[g+3],y=B&3,x=Math.SQRT1_2/(B|3),b=m[g+0]*x,w=m[g+1]*x,v=m[g+2]*x,l=Math.sqrt(Math.max(0,1-b**2-w**2-v**2));m[g+(y+1)%4]=Math.round(b*32767),m[g+(y+2)%4]=Math.round(w*32767),m[g+(y+3)%4]=Math.round(v*32767),m[g+(y+0)%4]=Math.round(l*32767)}}else if(r==="EXPONENTIAL"){Po((n&3)===0);let m=new Int32Array(e.buffer),g=new Float32Array(e.buffer);for(let B=0;B<n*o/4;B++){let y=m[B],x=y>>24,b=y<<8>>8;g[B]=2**x*b}}else if(r==="COLOR"){Po(n===4||n===8);let m=(1<<n*2)-1,g=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,o*4),B=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,o*4);for(let y=0;y<o*4;y+=4){let x=g[y+0],b=B[y+1],w=B[y+2],v=g[y+3],E=(1<<31-Math.clz32(v)+1)-1,I=x+b-w,C=x+w,S=x-b-w,M=v&E>>1;M=M<<1|M&1;let Q=m/E;g[y+0]=Math.round(I*Q),g[y+1]=Math.round(C*Q),g[y+2]=Math.round(S*Q),g[y+3]=Math.round(M*Q)}}};function Ut(e,o){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=o}Go.decodeIndexBuffer=(e,o,n,t)=>{Po(t[0]===225),Po(o%3===0),Po(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let a=o/3,s=1,A=s+a,h=t.length-16;function d(){let g=0;for(let B=0;;B+=7){let y=t[A++];if(g|=(y&127)<<B,y<128)return g}}let p=0,f=0,i=new Uint32Array(32),u=new Uint32Array(16);function c(g){return f+=v0(g)}let m=0;for(let g=0;g<a;g++){let B=t[s++],y=B>>>4,x=B&15;if(y<15){let b=i[(y<<1)+0],w=i[(y<<1)+1],v=-1;if(x===0)v=p++,Ut(u,v);else if(x<13)v=u[x];else if(x===13)v=--f,Ut(u,v);else if(x===14)v=++f,Ut(u,v);else if(x===15){let l=d();v=c(l),Ut(u,v)}Ut(i,w),Ut(i,v),Ut(i,v),Ut(i,b),r[m++]=b,r[m++]=w,r[m++]=v}else{let b=-1,w=-1,v=-1;if(x<14){let l=t[h+x],E=l>>>4,I=l&15;b=p++,E===0?w=p++:w=u[E-1],I===0?v=p++:v=u[I-1],Ut(u,b),E===0&&Ut(u,w),I===0&&Ut(u,v)}else{let l=t[A++];l===0&&(p=0);let E=l>>>4,I=l&15;x===14?b=p++:b=c(d()),E===0?w=p++:E===15?w=c(d()):w=u[E-1],I===0?v=p++:I===15?v=c(d()):v=u[I-1],Ut(u,b),(E===0||E===15)&&Ut(u,w),(I===0||I===15)&&Ut(u,v)}Ut(i,b),Ut(i,w),Ut(i,w),Ut(i,v),Ut(i,v),Ut(i,b),r[m++]=b,r[m++]=w,r[m++]=v}}};Go.decodeIndexSequence=(e,o,n,t)=>{Po(t[0]===209),Po(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let a=1;function s(){let h=0;for(let d=0;;d+=7){let p=t[a++];if(h|=(p&127)<<d,p<128)return h}}let A=new Uint32Array(2);for(let h=0;h<o;h++){let d=s(),p=d&1,f=v0(d>>>1);r[h]=A[p]+=f}};Go.decodeGltfBuffer=(e,o,n,t,r,a)=>{let s={ATTRIBUTES:Go.decodeVertexBuffer,TRIANGLES:Go.decodeIndexBuffer,INDICES:Go.decodeIndexSequence};Po(s[r]!==void 0),s[r](e,o,n,t,a)};Go.decodeGltfBufferAsync=(e,o,n,t,r)=>{let a=new Uint8Array(e*o);return Go.decodeGltfBuffer(a,e,o,n,t,r),Promise.resolve(a)};function Du(e){let o=e?.polygon;if(!Array.isArray(o)||o.length<3||o.length>32||!o.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!w3(e.center,o)||o.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function w3(e,o){return o.every((n,t)=>{let r=o[(t+1)%o.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var zu=`
  uniform int uBoatPointCount;
  uniform vec3 uBoatPlanes[32];
  uniform vec2 uBoatCenter, uBoatAxis;
  uniform float uBoatHeave, uBoatRoll, uBoatPitch;
  bool insideBoat(vec3 p, out float contact) {
    contact=0.;
    vec2 r=p.xz-uBoatCenter;
    if (uBoatPointCount < 3 || dot(r,r)>4.) return false;

    vec2 across=vec2(uBoatAxis.y,-uBoatAxis.x);
    vec2 slope=across*uBoatRoll + uBoatAxis*uBoatPitch;
    float lift=(uBoatHeave-(p.y-.02)+dot(slope,r))/(1.+dot(slope,slope));
    r-=slope*lift;
    vec2 dir=r/max(.0001,length(r));
    float side=abs(dot(dir,across)), end=1.-smoothstep(0.,.275,side);



    float along2=1.-side*side, up=max(lift,0.);
    float flare=lift>0. ? .50+.70*along2+6.5*up : .34+.46*along2;
    vec2 q=r+dir*(.013+lift*flare+end*(.040+.66*up));
    float gap=-2.;
    for (int i=0; i<32; i++) {
      if (i >= uBoatPointCount) break;
      vec3 plane=uBoatPlanes[i];
      gap=max(gap,dot(q,plane.xy)-plane.z);
    }
    contact=(1.-smoothstep(.022,.124,gap))*(1.-smoothstep(9.,26.,distance(p,cameraPosition)));
    return gap<0.;
  }
`;var Xn=.02,Or=9.8,_u=new oe(.84,.24,.485).normalize(),E3=`
  uniform float uPhase, uAmp, uFlex;
  varying vec3 vW, vN; varying vec2 vUv, vFlank;
  void main() {
    vUv = uv; vFlank = position.zy;
    vec3 p = position, n = normal;
    float u = clamp(.5 - p.z, 0., 1.);

    float env = .03 + .97 * u * u, ph = uPhase - u * 6.2832;
    float wave = uAmp * env * sin(ph), dWave = uAmp * (1.94 * u * sin(ph) - env * 6.2832 * cos(ph));

    float bend = uFlex * ((u - .45) * (u - .45) - .2), dBend = uFlex * 2. * (u - .45);
    float g = wave + bend, dg = -(dWave + dBend);
    p.x += g;
    n = normalize(vec3(n.x, n.y, n.z - dg * n.x));
    vec4 w = modelMatrix * vec4(p, 1.);
    vW = w.xyz; vN = normalize(mat3(modelMatrix) * n);
    gl_Position = projectionMatrix * viewMatrix * w;
  }`,b3=`
  uniform sampler2D uMap; uniform vec3 uSun; uniform float uSea, uWet;
  varying vec3 vW, vN; varying vec2 vUv, vFlank;
  void main() {
    if (vW.y < uSea - .004) discard;
    vec3 N = normalize(vN) * (gl_FrontFacing ? 1. : -1.), V = normalize(cameraPosition - vW);


    float head = smoothstep(.24, .34, vFlank.x) * (1. - smoothstep(.055, .095, abs(vFlank.y)));
    vec3 fine = texture2D(uMap, vUv).rgb;
    float lay = .0042 * sin(vFlank.x * 31. + 2. * sin(vFlank.x * 13.)) + .0022 * sin(vFlank.x * 83. + vFlank.y * 160.), y = vFlank.y + lay;
    vec3 wash = mix(vec3(.66, .61, .50), vec3(.330, .430, .460), smoothstep(-.044, -.022, y)); wash = mix(wash, vec3(.030, .072, .098), smoothstep(.010, .024, y));
    float fin = smoothstep(.30, .40, -vFlank.x) + smoothstep(.100, .112, abs(vFlank.y)); wash = mix(wash, vec3(.060, .098, .112), min(fin, 1.) * .8);
    vec3 albedo = mix(wash, wash * (.55 + 1.3 * dot(fine, vec3(.33))), .35); albedo = mix(albedo, fine * vec3(1.06, 1.03, .97), .85 * head);

    float flank=(1.-smoothstep(.31,.45,abs(vFlank.x)))*(1.-smoothstep(.002,.022,abs(y+.012)));
    vec2 scales=vFlank*vec2(42.,64.); float visibleScale=1.-smoothstep(.19,.48,max(fwidth(scales.x),fwidth(scales.y))), arc=cos(6.28318*scales.x+1.4*sin(scales.y*6.28318));
    albedo+=vec3(.060,.082,.088)*flank*(1.+.36*visibleScale*arc);
    vec3 sky = vec3(.55, .66, .82), sea = vec3(.34, .42, .46), sun = vec3(1., .91, .76) * 1.3;
    float d = max(dot(N, uSun), 0.); d = mix(d, .16 + .62 * smoothstep(.20, .30, d + lay * 3.) + .22 * smoothstep(.62, .72, d), .7 * (1. - head));
    vec3 c = albedo * (mix(sea, sky, N.y * .5 + .5) * 1.05 + sun * d);
    float lum = dot(albedo, vec3(.3, .55, .15));
    float spec = pow(max(dot(N, normalize(uSun + V)), 0.), 60.) * (.5 + 1.5 * lum) * uWet;
    float fres = pow(1. - max(dot(N, V), 0.), 4.);
    c += sun * spec + sky * fres * .36 * uWet;
    c += flank * uWet * vec3(.28,.235,.15) * smoothstep(.54,.94,dot(reflect(-V,N),uSun));
    gl_FragColor = vec4(c, 1.);
    #include <colorspace_fragment>
  }`,Lu=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,B3=`
  uniform float uAge, uR0, uR1, uH, uSeed;
  varying vec3 vW, vN; varying float vV;
  void main() {
    float a = atan(position.z, position.x), v = position.y + .5;
    float rise = 1. - pow(1. - min(uAge / .22, 1.), 3.), fall = smoothstep(.30, 1., uAge);
    float rim = .80 + .16 * sin(a * 3. + uSeed * 6.) + .10 * sin(a * 7. - uSeed * 11.);
    float hgt = uH * rise * (1. - .6 * fall) * rim;
    float r = mix(uR0, uR1, .75 * rise + .25 * uAge) + v * v * uR1 * (.35 + .2 * sin(a * 4. + uSeed * 3.)) * (.6 + .4 * rise);
    vec3 p = vec3(cos(a) * r, v * hgt, sin(a) * r);
    vV = v; vN = normalize(vec3(cos(a), .35 + .5 * v, sin(a)));
    vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`,I3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${Lu}
  void main() {
    vec3 q = vW - uC;
    float n = fbm3(vec3(q.x * 16., q.y * 2.6 - uAge * 2.4, q.z * 16.) + uSeed * 17.);
    float thr = mix(.12, 1.12, pow(uAge, 1.2)) + (1. - vV) * .30 * smoothstep(.0, .35, uAge)
              + .38 * smoothstep(.40, 1., vV);
    float a = smoothstep(thr, thr + .06, n);
    a *= mix(.18, .80, smoothstep(.35, 1., vV)) * uOpacity;
    if (a < .02) discard;
    vec3 N = normalize(vN) * (gl_FrontFacing ? 1. : -1.);
    float lit = max(dot(N, uSun), 0.);
    vec3 c = mix(vec3(.58, .68, .75), vec3(.95, .97, .98), .35 + .45 * lit + .2 * vV);
    gl_FragColor = vec4(c, a);
    #include <colorspace_fragment>
  }`,C3=`
  attribute vec3 aP0, aV0; attribute float aT0, aSize;
  uniform float uT, uPx, uSea;
  varying vec2 vQ; varying float vA;
  void main() {
    float s = uT - aT0;
    vec3 v = aV0 + vec3(0., -9.8, 0.) * s, p = aP0 + aV0 * s + vec3(0., -4.9, 0.) * s * s;
    float alive = step(0., s) * step(s, 1.6) * step(uSea - .01, p.y);
    vec4 pv = viewMatrix * vec4(p, 1.);
    vec3 vv = mat3(viewMatrix) * v;
    vec2 dir = vv.xy / max(length(vv.xy), 1e-4);
    vec2 perp = vec2(dir.y, -dir.x);
    float size = aSize * (1. - .45 * clamp(s / 1.2, 0., 1.));
    float minW = 1.6 * uPx * -pv.z;
    float w = max(size * .7, minW), len = max(size + length(v) * .03, minW);
    pv.xy += dir * position.y * len * .5 + perp * position.x * w * .5;
    vQ = position.xy; vA = alive * min(1., size / max(minW, 1e-4) + .35);
    gl_Position = projectionMatrix * pv;
    if (alive < .5) gl_Position = vec4(2., 2., 2., 1.);
  }`,S3=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,M3=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,Q3=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,R3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${Lu}
  void main() {
    float r = length(vQ);
    vec2 q = (vW.xz - uC.xz);
    float n = fbm3(vec3(q * 7., uSeed * 9. + uAge * .6));
    float lace = vn3(vec3(q * 26., uSeed * 5.));
    float thr = mix(.30, 1.05, uAge) + .50 * smoothstep(.30, 1., r);
    float a = smoothstep(thr, thr + .10, n) * smoothstep(.30, .55, lace + .25 * (1. - uAge)) * (1. - smoothstep(.80, 1., r)) * uOpacity;
    if (a < .02) discard;
    gl_FragColor = vec4(mix(vec3(.56,.74,.81),vec3(1.,.94,.83),lace), a * .59);
    #include <colorspace_fragment>
  }`;function Fu({scene:e,camera:o,rand:n=Math.random}){let t=(O,U)=>O+(U-O)*n(),r=0,a=[0,1,2].map(()=>{let O={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:_u},uSea:{value:Xn},uWet:{value:1}},U=new ke(new et,new Tt({uniforms:O,vertexShader:E3,fragmentShader:b3,side:nt,fog:!1}));return U.visible=!1,U.frustumCulled=!1,e.add(U),{mesh:U,u:O,leap:null}}),s=a[0].mesh,A=!1;function h(O){O.material.map&&(O.material.map.colorSpace=ko);for(let U of a)U.mesh.geometry=O.geometry,U.u.uMap.value=O.material.map;A=!0}let d=new _s(1,1,1,48,8,!0),p=Array.from({length:6},()=>{let O={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:_u},uC:{value:new oe}},U=new ke(d,new Tt({uniforms:O,vertexShader:B3,fragmentShader:I3,transparent:!0,depthWrite:!1,side:nt,fog:!1}));return U.visible=!1,U.frustumCulled=!1,e.add(U),{mesh:U,u:O,t0:-1e9,life:1}}),f=new Ji(.5,40).rotateX(-Math.PI/2),i=Array.from({length:6},()=>{let O={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new oe}},U=new ke(f,new Tt({uniforms:O,vertexShader:Q3,fragmentShader:R3,transparent:!0,depthWrite:!1,fog:!1}));return U.visible=!1,U.frustumCulled=!1,U.renderOrder=-1,e.add(U),{mesh:U,u:O,t0:-1e9,life:1,r:.5}}),u=new Mn(1,1),c=Array.from({length:8},()=>{let O={uAge:{value:0},uOpacity:{value:.2}},U=new ke(u,new Tt({uniforms:O,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:M3,transparent:!0,depthWrite:!1,fog:!1}));return U.visible=!1,U.frustumCulled=!1,e.add(U),{mesh:U,u:O,t0:-1e9,life:1.3,p:new oe,size:.4}}),m=160,g=new et,B=new Float32Array(m*12),y=[];for(let O=0;O<m;O++){B.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],O*12);let U=O*4;y.push(U,U+1,U+2,U,U+2,U+3)}g.setAttribute("position",new Ie(B,3)),g.setIndex(y),g.userData.dynamic=!0;let x=new Ie(new Float32Array(m*12),3),b=new Ie(new Float32Array(m*12),3),w=new Ie(new Float32Array(m*4).fill(-1e9),1),v=new Ie(new Float32Array(m*4),1);g.setAttribute("aP0",x),g.setAttribute("aV0",b),g.setAttribute("aT0",w),g.setAttribute("aSize",v);let l={uT:{value:0},uPx:{value:.001},uSea:{value:Xn}},E=new ke(g,new Tt({uniforms:l,vertexShader:C3,fragmentShader:S3,transparent:!0,depthWrite:!1,side:nt,fog:!1}));E.frustumCulled=!1,E.visible=!1,e.add(E);let I=0,C=-1;function S(O,U,G,re=r){let ie=I;I=(I+1)%m;for(let ae=ie*4;ae<ie*4+4;ae++)x.setXYZ(ae,O.x,O.y,O.z),b.setXYZ(ae,U.x,U.y,U.z),w.setX(ae,re),v.setX(ae,G);x.needsUpdate=b.needsUpdate=w.needsUpdate=v.needsUpdate=!0,C=Math.max(C,re+1.7)}let M=null,Q=0,z=[-1e9,-1e9,-1e9,-1e9];function T(O){M=O}let k=O=>O.reduce((U,G)=>r-G.t0>G.life?G:r-U.t0>r-G.t0?U:G,O[0]),D=new oe,R=new oe;function L(O,U,G,re,ie=0){let ae=G?1+.6*ie:.45,fe=G?.8:.4,Ae=k(p);Ae.t0=r,Ae.life=fe,Ae.mesh.position.set(O,Xn-.01,U),Ae.mesh.visible=!0,Ae.u.uR0.value=G?.08:.04,Ae.u.uR1.value=G?.15*ae:.08,Ae.u.uH.value=G?t(.4,.52)*ae:t(.22,.3),Ae.u.uSeed.value=n(),Ae.u.uC.value.set(O,Xn,U);let ye=k(i);ye.t0=r,ye.life=G?3.2:2,ye.r=G?.55*ae:.3,ye.mesh.position.set(O,Xn+.004,U),ye.mesh.visible=!0,ye.u.uSeed.value=n(),ye.u.uC.value.set(O,Xn,U);let we=Math.round(G?t(22,34)*Math.min(ae,1.4):t(8,12)),ve=Ae.u.uR1.value;for(let Ce=0;Ce<we;Ce++){let Ee=t(0,Math.PI*2),ce=t(55,80)*Math.PI/180,le=G?t(1.5,3):t(1.1,2.2);D.set(O+Math.cos(Ee)*ve*.8,Xn+t(.02,.12),U+Math.sin(Ee)*ve*.8),R.set(Math.cos(Ee)*Math.cos(ce)*le+re.x*.15,Math.sin(ce)*le,Math.sin(Ee)*Math.cos(ce)*le+re.z*.15),S(D,R,t(.015,.03),r+(G?.06:0)+t(0,.05))}if(G)for(let Ce=0;Ce<3;Ce++){let Ee=k(c);Ee.t0=r+.05*Ce,Ee.life=t(1,1.5),Ee.size=t(.35,.6)*ae,Ee.p.set(O+t(-.15,.15),Xn+t(.1,.25),U+t(-.15,.15)),Ee.u.uOpacity.value=t(.05,.1)}if(M){let Ce=Q;Q=(Q+1)%4,M[Ce].set(O,U,0,G?1:.6),z[Ce]=r}}let P=new Xt,W=new Xt,N=new je,V=new oe(0,1,0),H=new oe(0,0,1),q=new oe,J=new oe,X=new oe;function ne(O,U,G=t(0,Math.PI*2)){let re=A&&a.find(xe=>!xe.leap);if(!re)return!1;let ie=t(.5,.66),ae=t(.4,.75),fe=.55*ie,Ae=ae+fe,ye=Math.sqrt(2*Ae/Or),we=2*ye,ve=Or*ye,Ce=t(1.7,2.6),Ee=Ce/we,ce=(ve-Math.sqrt(ve*ve-2*Or*fe))/Or,le=n()<.55?t(.6,1):t(0,.3);return re.leap={t0:r,L:ie,dur:we,vy:ve,vh:Ee,dir:new oe(Math.cos(G),0,Math.sin(G)),x0:O,z0:U,depth:fe,tOut:ce,tIn:we-ce,roll:(n()<.5?-1:1)*(.15+.75*le),slap:le,kick:n()<.5?-1:1,phase:t(0,6.28),crossed:0},re.mesh.scale.setScalar(ie),re.mesh.visible=!0,!0}let K=[];function _(O){if(!A)return!1;let U=r,G=t(0,Math.PI*2),re=null;for(let ie of O){let ae=ie===re;re=ie,ae||(G=t(0,Math.PI*2)),K.push({at:U,x:ie.x+(ae?t(-1.6,1.6):0),z:ie.z+(ae?t(-1.6,1.6):0),a:G+t(-.5,.5)}),U+=ae?t(.25,1.1):t(.4,2.2)}return!0}function F(O,U,G){return G.set(O.x0+O.dir.x*O.vh*U,Xn-O.depth+O.vy*U-.5*Or*U*U,O.z0+O.dir.z*O.vh*U)}function $(O,U){let G=O.leap,re=r-G.t0,ie=O.u;if(re>G.dur+.25){O.leap=null,O.mesh.visible=!1;return}F(G,re,O.mesh.position);let ae=Math.max(0,re-.05);J.set(G.dir.x*G.vh,G.vy-Or*ae,G.dir.z*G.vh),N.lookAt(J,q,V),P.setFromRotationMatrix(N);let fe=Math.min(1,Math.max(0,(re-G.tOut)/Math.max(G.tIn-G.tOut,.01)));P.multiply(W.setFromAxisAngle(H,G.roll*(fe*fe*(3-2*fe)))),O.mesh.quaternion.copy(P);let Ae=re-G.tOut,ye=re<G.tOut?1:Math.exp(-Math.max(0,Ae)/.12);G.phase+=U*(re<G.tOut?8:5)*6.2832,ie.uPhase.value=G.phase,ie.uAmp.value=.1*ye+.012,ie.uFlex.value=G.kick*.5*(.15*te(.55,.95,fe)-.1*Math.exp(-Math.max(0,Ae)/.1)*(re>G.tOut?1:0)),Ae>0&&Ae<.22&&n()<Math.min(1,U*50)&&(O.mesh.localToWorld(X.set(0,0,-.42)),S(X,J.clone().multiplyScalar(.5).add(R.set(t(-.4,.4),t(-.2,.5),t(-.4,.4))),t(.025,.045))),G.crossed===0&&re>=G.tOut&&(G.crossed=1,F(G,G.tOut,D),L(D.x,D.z,!1,J)),G.crossed===1&&re>=G.tIn&&(G.crossed=2,F(G,G.tIn,D),L(D.x,D.z,!0,J,G.slap))}function te(O,U,G){let re=Math.min(1,Math.max(0,(G-O)/(U-O)));return re*re*(3-2*re)}function j(O){r+=O;for(let U=K.length-1;U>=0;U--)if(r>=K[U].at){let G=K.splice(U,1)[0];ne(G.x,G.z,G.a)}for(let U of a)U.leap&&$(U,O);for(let U of p){let G=(r-U.t0)/U.life;U.mesh.visible=G>=0&&G<=1,U.mesh.visible&&(U.u.uAge.value=G)}for(let U of i){let G=(r-U.t0)/U.life;U.mesh.visible=G>=0&&G<=1,U.mesh.visible&&(U.u.uAge.value=G,U.mesh.scale.setScalar(2*U.r*(.45+.55*(1-Math.pow(1-Math.min(1,G*3),2)))))}for(let U of c){let G=(r-U.t0)/U.life;U.mesh.visible=G>=0&&G<=1,U.mesh.visible&&(U.u.uAge.value=G,U.mesh.position.copy(U.p).y+=.12*G*U.life,U.mesh.quaternion.copy(o.quaternion),U.mesh.scale.setScalar(U.size*(.7+.6*G)))}if(E.visible=r<C,l.uT.value=r,E.visible&&(l.uPx.value=2*Math.tan(o.fov*Math.PI/360)/(globalThis.innerHeight||720)),M)for(let U=0;U<4;U++){let G=r-z[U];G>4.5?M[U].w=0:M[U].z=G}}return{fish:s,fishes:a.map(O=>O.mesh),setModel:h,setRipples:T,start:ne,school:_,update:j,splash:L,parts:{crowns:p,foams:i,mists:c,drops:E},get active(){return K.length>0||a.some(O=>O.leap)},get ready(){return A}}}var{sin:Wr,cos:Gs,PI:Ur,min:Xa,max:$a,hypot:k3,abs:Pu}=Math,ll=2*Ur,T3=(e,o,n)=>e+(o-e)*n;var To=6,qr=7,Hu=[.9,1.02,1.08,1.04,.92,.66],D3=.088,Nu={full:[0,3,1,4,0,2,5,To,To,To,To,To,qr,qr],light:[0,3,1,4,2,To,To,To,qr,qr]},z3=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],_3=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],L3=(e,o)=>{let n=e.length-1,t=Xa(n-1e-6,$a(0,o*n)),r=Math.floor(t),a=t-r,s=A=>e[$a(0,Xa(n,A))];return[0,1].map(A=>{let h=s(r-1)[A],d=s(r)[A],p=s(r+1)[A],f=s(r+2)[A];return .5*(2*d+(p-h)*a+(2*h-5*d+4*p-f)*a*a+(3*d-h-3*p+f)*a*a*a)})};function F3(e,o,n){let t=L3(o?_3:z3,n),r=(A,h)=>$a(0,1-Pu(n-A)/h),a=$a(0,Xa(1,(t[0]-.35)/.3)),s=1;return e===1&&(s+=o?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(s+=a*(o?.022*Gs(n*ll*11)+(e===2?0:.1*r(.5,.06)):.016*Gs(n*ll*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(s-=o?.05:.03*r(.4,.2)),[t[0]*s,t[1]*s]}function H3(e){let o={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},t=(s,A,h,d,p)=>(s.pos.push(...A),s.nor.push(...h),s.part.push(...d),s.ink.push(...p),s.pos.length/3-1);e.forEach((s,A)=>{let h=A*7%10/10,d=(f,i)=>f.forEach(([u,c,m,g,B],y)=>{let x=f[$a(0,y-1)],b=f[Xa(f.length-1,y+1)],w=-(b[1]-x[1])/(Pu(b[0]-x[0])+1e-6);for(let v=0;v<i;v++){let l=v/i*ll,E=k3(1,w),I=t(o,[c*Gs(l),g+m*Wr(l),u],[Gs(l)/E,Wr(l)/E,w/E],[A,0,h,s],B);if(y){let C=I-i,S=I-v+(v+1)%i;o.index.push(C,S-i,I,S-i,S,I)}}}),p=(f,i,u)=>f.forEach((c,m)=>{let g=t(o,[c[0]-i,c[1],c[2]],[0,1,0],[A,0,h,s],u);t(o,[c[0]+i,c[1]+i,c[2]],[0,1,0],[A,0,h,s],u),m&&o.index.push(g-2,g-1,g,g-1,g+1,g)});if(s<6){let f=D3*Hu[s],i=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][s],u=i.map(m=>m*.42),c=Hu[s];d([[-.03,3e-4,3e-4,0,u],[-.0285,.0026,.0024,0,u],[-.024,.0033,.003,0,u],[-.0205,.0024,.0024,0,u],[-.016,.0044,.0044,4e-4,i],[-.008,.0054,.0052,6e-4,i],[-.001,.004,.004,0,i],[.004,.0032,.0031,0,u],[.014,.0036,.0034,-4e-4,u],[.026,.0026,.0025,-.0012,u],[.035,4e-4,4e-4,-.002,u]].map(([m,g,B,y,x])=>[m*c,g*c,B*c,y*c,x]),8);for(let m of[-1,1]){p([[m*.0014,.002,-.0275],[m*.007,.006,-.0385],[m*.012,.0085,-.048]].map(g=>g.map(B=>B*c)),42e-5*c,[.1,.075,.055]),p([[m*.0118,.0084,-.0476],[m*.013,.009,-.05]].map(g=>g.map(B=>B*c)),.0011*c,[.16,.1,.05]);for(let g of[-.016,-.009,-.003])p([[m*.003,-.003,g],[m*.009,-.004,g-.003],[m*.012,-.013,g-.001]].map(B=>B.map(y=>y*c)),4e-4*c,[.08,.06,.045])}for(let m of[-1,1])for(let g of[1,0]){let y=[.34,.72,1],x=g?5e-4:-.0085,b=t(o,[m*.0028*c,.0016,x*c],[0,1,0],[A,m*(1+g),0,s],[0,0,0]),w=y.map(v=>Array.from({length:27},(l,E)=>{let[I,C]=F3(s,g,E/26).map(M=>M*v),S=.055*Wr(Xa(1,I)*Ur)+(g?0:.01);return t(o,[m*(.0028*c+I*f),.0016+S*f,x*c-C*f],[-m*.16*Gs(Xa(1,I)*Ur),1,0],[A,m*(1+g),v,s],[I,C,E/26])}));for(let v=0;v<26;v++){o.index.push(b,w[0][v],w[0][v+1]);for(let l of[0,1])o.index.push(w[l][v],w[l+1][v],w[l][v+1],w[l][v+1],w[l+1][v],w[l+1][v+1])}}}else if(s===To){let f=[.016,.014,.013],i=[.62,.37,.03],u=[.72,.68,.58];d([[-.018,3e-4,3e-4,-.001,f],[-.0172,.0034,.0032,-.001,f],[-.0135,.0043,.0042,-6e-4,f],[-.0112,.004,.004,0,i],[-.0085,.0068,.0066,8e-4,i],[-.0062,.0077,.0075,.001,f],[-.001,.0076,.0074,8e-4,f],[.0015,.0066,.0064,4e-4,i],[.004,.008,.0076,2e-4,i],[.0058,.0085,.0081,0,f],[.011,.0084,.0079,-8e-4,f],[.0128,.0078,.0074,-.0012,u],[.0168,.0052,.005,-.0024,u],[.019,4e-4,4e-4,-.0032,u]],10);for(let c of[-1,1]){p([[c*.0012,.0016,-.0168],[c*.0036,.0052,-.0205],[c*.0052,.0034,-.0238]],45e-5,f),[-.008,-.004,.001].forEach((m,g)=>p([[c*.0045,-.004,m],[c*.0085,-.0075,m+.001+.002*g],[c*.0075,-.0125,m+.003+.003*g]],g===2?.0013:7e-4,g===2?[.42,.22,.02]:f));for(let m of[0,1])r(A,c,m,m?.0125:.0185,m?.0052:.0068,[c*.0052,.0062,m?-.001:-.004],s,.28)}}else{let f=[.1,.3,.06],i=[.02,.2,.52],u=[.012,.022,.03],c=[.03,.16,.12],m=[[-.033,4e-4,4e-4,0,c],[-.032,.0048,.0036,0,c],[-.0285,.0062,.0046,0,c],[-.025,.005,.004,0,c],[-.0238,.0022,.0022,0,u],[-.0215,.0046,.0048,2e-4,f],[-.014,.0062,.0068,8e-4,f],[-.007,.0052,.0056,4e-4,f],[-.003,.0034,.0034,0,u]];for(let g=0;g<=18;g++){let B=g/18;m.push([B*.078,T3(.0032,.0021,B**.6)*(1+.22*$a(0,B-.8)*5),.0024,-.0016*Wr(B*Ur*.9)-.004*B*B,g%2?i:g%4?[.016,.11,.3]:u])}m.push([.08,3e-4,3e-4,-.004,u]),d(m,8);for(let g of[-1,1]){p([[g*.001,-.004,.078],[g*.0026,-.0042,.0865]],9e-4,u);for(let B of[0,1])r(A,g,B,.064,B?.0185:.015,[g*.003,.0062,B?-.005:-.015],s,B?-.1:.1)}}});function r(s,A,h,d,p,f,i,u){let c=i===To?7:12,m=-1;for(let g=0;g<=c;g++){let B=g/c,y=p*(i===To?Wr(Ur*(.08+.88*B))**.7:Xa(1,.22+3.2*B)**.7*(1-$a(0,(B-.72)/.28)**2.2)**.5*(h?1-.25*B:.78+.22*B)),x=-u*d*B,b=[.38,-.62].map(w=>t(n,[f[0]+A*B*d,f[1]+.04*d*Wr(B*Ur),f[2]+x-w*y],[0,1,0],[s,A*(1+h),B,i],[B*d,w*y,w>0?0:1]));m>=0&&n.index.push(m,m+1,b[0],m+1,b[1],b[0]),m=b[0]}}let a=s=>{let A=new et;for(let[h,d,p]of[["position",3,s.pos],["normal",3,s.nor],["part",4,s.part],["ink",3,s.ink]])A.setAttribute(h,new Ye(p,d));return A.setIndex(s.index),A.boundingSphere=new $t(new oe,1e4),A};return{solid:a(o),clear:a(n)}}var N3=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Gu=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,P3=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
float wpHash(vec2 p) { return fract(sin(dot(p, vec2(27.1, 91.7))) * 43758.5); }
vec3 wingPaint(float kind, vec2 q, float r, float u, float hind, float under, float px) {
  float ang = atan(q.y + .10, q.x + .02), line = abs(fract(ang * 5.6 + .20 * q.x) - .5) * length(q + vec2(.02, .10)) / 5.6, vein = (1. - smoothstep(.0035, .0055 + px, line)) * smoothstep(.20, .42, length(q)) * (1. - smoothstep(.010, .035, px));
  float dust = 1. - smoothstep(.0, .30, length(q)), rim = smoothstep(.17, .24, u) * (1. - smoothstep(.76, .82, u)), edge = r * rim, scale = .93 + .14 * wpHash(floor(q * 95.)) * (1. - smoothstep(.004, .012, px)); vec3 c;
  if (kind < .5) { c = vec3(.80, .78, .69); if (hind < .5) { c = mix(c, vec3(.075, .070, .066), smoothstep(.34, .20, length(q - vec2(1.00, .66))) * .92); c = mix(c, vec3(.060, .056, .052), max(wpSpot(q, vec2(.60, .265), vec2(.062, .056), px), .85 * wpSpot(q, vec2(.60, .065), vec2(.054, .046), px))); } else c = mix(c, vec3(.075, .070, .066), .85 * wpSpot(q, vec2(.50, .015), vec2(.060, .040), px)); c = mix(c, vec3(.36, .35, .33), dust * .7); c = mix(c, vec3(.76, .72, .38), under * (.35 + .45 * hind)); c *= 1. - .16 * vein; }
  else if (kind < 1.5) { c = mix(vec3(.80, .74, .085), vec3(.66, .70, .22), under * .8); c = mix(c, vec3(.62, .17, .015), hind < .5 ? wpSpot(q, vec2(.50, .25), vec2(.030), px) : wpSpot(q, vec2(.42, -.20), vec2(.036), px)); c *= 1. - .22 * vein; c = mix(c, vec3(.42, .22, .05), smoothstep(.955, .99, edge) * .6); c *= 1. - .25 * dust; }
  else if (kind < 2.5) { vec3 night = vec3(.022, .016, .014); c = mix(night, vec3(.075, .045, .026), dust); vec3 red = vec3(.74, .105, .018);
    if (hind < .5) { vec2 d = q - vec2(.36, .335); float along = dot(d, normalize(vec2(.46, -.36))), off = dot(d, normalize(vec2(.36, .46))) + .05 * sin(along * 5.2); c = mix(c, red, smoothstep(.056 + px, .050, abs(off)) * smoothstep(-.02, .02, along) * smoothstep(.60, .57, along)); float w = max(wpSpot(q, vec2(.655, .455), vec2(.036, .066), px), max(wpSpot(q, vec2(.800, .505), vec2(.030, .026), px), max(wpSpot(q, vec2(.855, .440), vec2(.022), px), wpSpot(q, vec2(.850, .355), vec2(.024), px)))); c = mix(c, vec3(.82, .80, .76), w); }
    else { float band = smoothstep(.815, .845, edge) * smoothstep(.36, .42, u) * (1. - smoothstep(.70, .76, u)); c = mix(c, red, band); c = mix(c, night, band * wpSpot(vec2(fract(u * 14.) - .5, (r - .915) * 5.), vec2(0.), vec2(.24), .06)); }
    c = mix(c, mix(vec3(.060, .046, .036), vec3(.17, .13, .10), wpHash(floor(q * 26.))), under * (hind < .5 ? .35 : .92)); }
  else if (kind < 3.5) { c = vec3(.36, .050, .016); c = mix(c, vec3(.11, .040, .022), dust * .8); c = mix(c, vec3(.060, .044, .036), smoothstep(.86, .93, edge)); vec2 e = hind < .5 ? vec2(.800, .455) : vec2(.565, -.125), d = (q - e) / (hind < .5 ? vec2(.150, .155) : vec2(.150, .150)); float l = length(d), a = px / .15;
    if (hind < .5) { float bars = max(wpSpot(q, vec2(.32, .255), vec2(.060, .075), px), wpSpot(q, vec2(.56, .425), vec2(.075, .070), px)); c = mix(c, vec3(.020, .015, .014), bars); c = mix(c, vec3(.74, .52, .15), max(wpSpot(q, vec2(.445, .355), vec2(.045, .060), px), wpSpot(q, vec2(.680, .500), vec2(.045, .055), px)));
      c = mix(c, vec3(.76, .54, .16), smoothstep(1.02 + a, 1.02 - a, l)); c = mix(c, mix(vec3(.30, .045, .030), vec3(.14, .13, .42), smoothstep(-.2, .7, d.x + .3 * d.y)), smoothstep(.80 + a, .80 - a, l)); c = mix(c, vec3(.035, .018, .020), smoothstep(.40 + a, .40 - a, length(d - vec2(-.12, .02)))); float dots = wpSpot(vec2(fract((u - .36) * 26.) - .5, (r - .80) * 9.), vec2(0.), vec2(.17), .08) * smoothstep(.44, .46, u) * smoothstep(.62, .60, u); c = mix(c, vec3(.66, .68, .80), dots * .85); }
    else { c = mix(c, vec3(.60, .50, .36), smoothstep(1.06 + a, 1.06 - a, l) * .9); c = mix(c, vec3(.016, .014, .020), smoothstep(.90 + a, .90 - a, l)); c = mix(c, vec3(.115, .175, .62), smoothstep(.60 + a, .56 - a, length(d - vec2(.02, .03)))); c = mix(c, vec3(.03, .03, .07), smoothstep(.24 + a, .20, length((d - vec2(.0, .02)) * vec2(.7, 1.6)))); }
    c = mix(c, mix(vec3(.020, .016, .015), vec3(.055, .042, .034), wpHash(floor(vec2(q.x * 8., q.y * 60.)))), under * .95); }
  else if (kind < 4.5) { c = mix(vec3(.72, .155, .018), vec3(.80, .33, .045), smoothstep(.62, .85, r) * .6); vec3 ink = vec3(.022, .017, .016), gold = vec3(.80, .56, .15);
    if (hind < .5) { float k = max(wpSpot(q, vec2(.270, .225), vec2(.060, .075), px), max(wpSpot(q, vec2(.500, .390), vec2(.056, .085), px), wpSpot(q, vec2(.735, .505), vec2(.050, .080), px))), g = max(wpSpot(q, vec2(.385, .315), vec2(.052, .060), px), wpSpot(q, vec2(.620, .455), vec2(.052, .060), px)); c = mix(mix(c, gold, g), ink, k); c = mix(c, vec3(.82, .80, .74), wpSpot(q, vec2(.815, .545), vec2(.030, .036), px)); c = mix(c, ink, max(wpSpot(q, vec2(.655, .235), vec2(.036), px), max(wpSpot(q, vec2(.640, .110), vec2(.036), px), wpSpot(q, vec2(.425, .055), vec2(.075, .050), px)))); }
    else c = mix(ink * 1.6, c, smoothstep(.44, .50, r + .05 * sin(u * 30.)));
    float hem = smoothstep(.845, .870, edge); c = mix(c, ink, hem); c = mix(c, vec3(.16, .30, .74), hem * wpSpot(vec2(fract(u * 17.) - .5, (r - .915) * 7.), vec2(0.), vec2(.30, .26), .06) * smoothstep(.30, .36, u)); c = mix(c, vec3(.20, .13, .08), smoothstep(.965, .975, edge)); c *= 1. - .30 * dust; c = mix(c, mix(vec3(.045, .036, .030), vec3(.24, .18, .11), smoothstep(.45, .55, r) * (.5 + .5 * wpHash(floor(q * 30.)))), under * .92); }
  else { c = mix(vec3(.130, .200, .660), vec3(.215, .330, .820), smoothstep(.1, .8, r)); c = mix(c, vec3(.34, .46, .84), dust * .4); c *= 1. - .30 * vein; c = mix(c, vec3(.030, .032, .060), smoothstep(.915, .930, edge)); c = mix(c, vec3(.82, .82, .80), smoothstep(.945, .957, edge)); vec3 low = mix(vec3(.36, .30, .235), vec3(.20, .27, .36), dust); vec2 g = vec2(u * 19., r * 4.6), i = floor(g), f = fract(g) - .5; float dot_ = step(1., i.y) * step(.18, u) * step(u, .82); low = mix(low, vec3(.80, .78, .72), dot_ * smoothstep(.40, .33, length(f))); low = mix(low, i.y > 3. - hind * .1 ? vec3(.62, .20, .03) : vec3(.02), dot_ * smoothstep(.24, .18, length(f))); c = mix(c, low, under); }
  c *= 1. - .10 * vein * step(1.5, kind); return c * scale;
}`,G3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Gu}
${P3}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),O3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Gu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Ou({scene:e,phone:o=!1}){let n=o?Nu.light:Nu.full,t=n.length,r=Array.from({length:t},()=>new Bt),a=Array.from({length:t},()=>new Bt),s={value:0},{solid:A,clear:h}=H3(n),d={flyAt:{value:r},flyHow:{value:a},flyClock:s},p=(m,g,B)=>{let y=new ke(m,new Tt({uniforms:d,vertexShader:N3(t),fragmentShader:g,side:nt,fog:!1,...B}));return y.frustumCulled=!1,y.visible=!1,y.matrixAutoUpdate=!1,e.add(y),y},f=p(A,G3,{}),i=p(h,O3,{transparent:!0,depthWrite:!1});f.name="insects",i.name="insect_wings",i.renderOrder=3;let u=m=>n.flatMap((g,B)=>(m==="butterfly"?g<6:g===m)?[B]:[]);function c(m,g,B,y,x,b,w,v,l=1){r[m].set(g,B,y,x),a[m].set(b,w,v,l)}return{mesh:f,wings:i,roll:n,of:u,pose:c,at:r,how:a,clock:s,held:!1,away:m=>{a[m].w=0},show(){f.visible=a.some(m=>m.w>0),i.visible=n.some((m,g)=>m>=To&&a[g].w>0)}}}var W3=e=>Math.min(1,Math.max(0,e));function Xo(e){let o=W3(e);return o*o*(3-2*o)}function Wu(e,o,n,t,r=.02){let a=n-r;if(!e||a<-.05||a>.055)return n;let s=(o-e.x0)/e.cw-.5,A=(t-e.z0)/e.ch-.5,h=Math.floor(s),d=Math.floor(A),p=e.N;if(h<2||h>=p-3||d<2||d>=p-3)return n;let f=s-h,i=A-d,u=0;for(let m=0,g=h-2+p*(d-2);m<6;m++,g+=p){let B=m===0?1-i:m===1?4-3*i:m===2?6-2*i:m===3?4+2*i:m===4?1+3*i:i,y=e.h;u+=B*((1-f)*y[g]+(4-3*f)*y[g+1]+(6-2*f)*y[g+2]+(4+2*f)*y[g+3]+(1+3*f)*y[g+4]+f*y[g+5])}let c=u/256-n;return n+Math.max(-.011,Math.min(.011,c))*Xo((.054-a)/.035)*Xo((a+.05)/.031)*Xo((.036-Math.abs(c))/.02)}function x0(e,o){let n=Math.sqrt(Math.min((e-10.75)**2+(o-15.08)**2,(e+8.9)**2+(o+18.1)**2)),t=.57*Math.sin(.63*e+.42*o)+.43*Math.sin(1.37*o-.89*e+1.6);return 1-Xo((n-1.16)/1.81)*(1-.68*Xo((t-.22)/.69))}function Uu(e,o){let n=Xo((o-13.55)/1.67),t=10.6-.29*Xo((o-11.45)/2.75)+.06*n;return Math.abs(e-t)-(.27+.13*n)}function qu(e,o){return Math.max(11.85-o,o-15.66,Uu(e,o))}function U3(e,o){let n=e<10.45?1.7:4.4,t=Xo((o-12.2)/.9);return Uu(e,o)+t*(.085*Math.sin(2.7*o+n)+.045*Math.sin(6.1*o+2.3*n))-.4*Xo((o-14.05)/1.05)}function Vu(e,o){return Xo((o-11.65)/1.3)*Xo((15.7-o)/.45)*(1-Xo(U3(e,o)/.31))}function Ku(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var mt={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},fl=`
const vec2 pierCentre=vec2(${mt.centre}), pierAxis=vec2(${mt.axis});
vec2 pierFrame(vec2 p){
  return vec2(dot(pierAxis,p),dot(vec2(-pierAxis.y,pierAxis.x),p));
}
vec2 pierFoot(vec2 q){
  float pair=step(1.26,abs(q.x));
  return vec2(abs(q.x)-${mt.end[0]}*pair,abs(q.y)-mix(${mt.middle},${mt.end[1]},pair));
}
float mooringFoot(vec2 q){
  return length((q-vec2(${mt.mooring}))*.76);
}
`,Al=fl+`
float pierContact(vec2 p){
  vec2 d=p-pierCentre;
  if(dot(d,d)>10.24)return 0.;
  vec2 q=pierFrame(d),foot=pierFoot(q);
  foot.x*=mix(1.,.64,step(1.26,abs(q.x)));
  float nearPost=1.-smoothstep(.087,.239,min(length(foot),mooringFoot(q)));
  float covered=1.-smoothstep(.024,.46,length(max(abs(q)-vec2(2.42,.31),0.)));
  vec2 eye=cameraPosition.xz-pierCentre;
  return min(1.,.39*covered+.76*nearPost)*(1.-smoothstep(64.,676.,dot(eye,eye)));
}
`,Yu=`float sandCove(vec2 q){
  float radius=min(length(q-vec2(10.75,15.08)),length(q+vec2(8.9,18.1)));
  float bare=.57*sin(.63*q.x+.42*q.y)+.43*sin(1.37*q.y-.89*q.x+1.6);
  return 1.-smoothstep(1.16,2.97,radius)*(1.-.68*smoothstep(.22,.91,bare));
}
`,y0=`${Yu}float turfRim(vec2 q,float y,float some){
  float h=y-.02; if(h>.115)return 1.;
  float d=max(0.,(.5-groundMask(coastPoint(q)).a)*16.); if(d>1.64&&h>.025)return 1.;
  float inset=mix(d,max(h*24.,0.),.36), lip=smoothstep(-.27,.27,inset-.10-.43*sandCove(q))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5);
  return smoothstep(.46,.60,lip+.10*(some-.5));
}
`,ju=`
${Al}
uniform float uSea, uBankTime;
${Yu}vec3 paintBank(vec3 c,vec3 p,float px){
  float h=p.y-.02;
  if(h>.115||h<-.10)return c;
  vec2 q=p.xz;
  float d=max(0.,(.5-groundMask(coastPoint(q)).a)*16.);
  if(d>1.64 && h>.025)return c;
  vec2 warp=vec2(q.x+.37*q.y,q.y-.26*q.x);
  vec4 pool=texture2D(uGardenBrush,warp*vec2(.28,.4));
  vec4 pebble=texture2D(uGardenBrush,warp.yx*vec2(.69,.94)+pool.g*.13);
  float grit=.388+.45*(pebble.r-.5);
  float silt=smoothstep(.23,.76,.55*pool.r+.25*grit+.2*pebble.g);
  float erosion=.58*(pool.g-.5)+.266*(pebble.r-.5)+.24*(grit-.5);
  float inset=mix(d,max(h*24.,0.),.36);
  float cove=sandCove(q);
  float dry=smoothstep(.04,.51,inset+erosion);
  float reach=.10+.43*cove;
  float grass=smoothstep(-.27,.27,inset-reach+.69*erosion+.26*(pool.r-.5));
  float light=1.+.25*(pool.g-.5)+.18*(grit-.5)+.21*(pebble.g-.5);
  vec3 wet=mix(vec3(.102,.099,.062),vec3(.28,.248,.115),silt);
  vec3 sand=mix(vec3(.41,.299,.147),vec3(.626,.485,.243),silt);
  vec3 moss=mix(vec3(.067,.129,.058),vec3(.275,.319,.085),silt);
  vec3 clay=mix(wet,sand,dry*(.30+.70*cove));
  vec3 bank=mix(clay,moss,grass)*light+vec3(.155,.139,.062)*(pebble.b+.34*pebble.a);
  vec3 turf=mix(c*vec3(.68,.81,.76),c,smoothstep(.03,.085,h));
  vec3 shore=mix(bank,turf,grass*smoothstep(.14,.70,inset));


  vec3 beach=c; float calm=(1.-smoothstep(.022,.075,px))*mix(.62,.94,cove);
  if(calm>.01){
    float line=max(.022,px*2.2), skin=dirtSkin(q+.10*vec2(gpNoise(q*4.3),gpNoise(q*4.3+17.)))+.09*(pebble.r-.5);
    beach=mix(vec3(.590,.390,.196),vec3(.770,.540,.276),smoothstep(.50-line,.50+line,skin))*(.93+.14*pool.r);
    beach=mix(mix(vec3(.262,.214,.106),vec3(.352,.284,.140),smoothstep(.46-line,.46+line,skin)),beach,smoothstep(.10,.62,cove));
    float tide=.21+.10*(gpNoise(q*1.9)-.5)+.05*(pool.g-.5), damp_=1.-smoothstep(tide-.05-px,tide+.05+px,inset);
    beach*=mix(vec3(1.),vec3(.64,.65,.66),damp_);

    float lip=smoothstep(-.27,.27,inset-reach+.16*(pool.r-.5))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5)+.045*(pebble.g-.5);
    float sward=smoothstep(.50-2.*line,.50+2.*line,lip), under=smoothstep(.22,.50,lip)*(1.-sward);
    beach*=1.-vec3(.30,.27,.30)*under*(1.-.6*damp_);
    vec3 young=mix(c*vec3(1.02,1.0,.84),c,smoothstep(.50,.86,lip));
    shore=mix(shore,mix(beach,young,sward),calm);
  }
  if(q.y>11.65 && q.y<15.7 && q.x>9. && q.x<12.){


    vec2 tr=footTraffic(q);
    float worn=smoothstep(.075,.57,dot(tr,vec2(.84,.16))+.36*tr.x*erosion);
    vec3 damp=mix(wet,sand,.24)*light+vec3(.148,.122,.077)*pebble.b;
    damp=mix(damp,beach,calm);
    vec3 trail=mix(damp,c,smoothstep(-.03,.65,inset+.31*erosion*(1.-.75*calm)-.10*calm));
    shore=mix(shore,trail,worn);
  }
  c=shore*(1.-vec3(.48,.42,.34)*pierContact(q));
  float above=(p.y-uSea)*25.;
  float crest=sin(1.53*uBankTime+.52+.82*sin(.74*q.x-.57*q.y)+1.08*(pool.g-.5));
  float line=.021+.034*crest+.043*(pebble.r-.5);
  float film=1.-smoothstep(.0,.053+.50*px,abs(above-line));
  float flakes=smoothstep(.48,.84,pool.r+.34*crest+.47*(pebble.r-.5));
  float lap=1.-smoothstep(.0,.19,above);
  c=mix(c,vec3(.195,.241,.197),lap*.37);
  return mix(c,vec3(.81,.802,.697),film*(.012+.28*flakes)/(1.+px*5.));
}
`;var{sin:Oo,cos:Qa,PI:dl,min:q3,max:V3,abs:hl,hypot:Ju,sqrt:$u}=Math,Vr=2*dl,K3=(e,o,n)=>e+(o-e)*n,w0=[36,52],Tn=.02,ml=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],Y3=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],j3=(e,o)=>{let n=e-mt.centre[0],t=o-mt.centre[1];return hl(n*mt.axis[0]+t*mt.axis[1])<5.5&&hl(t*mt.axis[0]-n*mt.axis[1])<2.4},Xu=[-.72,-.17];function Zu(e){let o=5190,n=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,t=[];for(let r of ml){let a=[];for(let s=0;s<9e3&&a.length<r.pads;s++){let A=n()*Vr,h=r.r*$u(n()),d=r.at[0]+Qa(A)*h*1.25,p=r.at[1]+Oo(A)*h,f=n()*Vr,i=n(),u=e(d,p);if(u==null||u<Xu[0]||u>Xu[1]||Y3.some(([m,g,B])=>Ju(d-m,p-g)<B)||j3(d,p))continue;let c=.085+.085*i**1.3;a.some(m=>Ju(m[0]-d,m[2]-p)<.98*(m[3]+c))||a.push([d,u,p,c,f,i])}t.push(...a)}return{pads:t}}function ed(e,{level:o,time:n},t=!1){let r=Zu(e).pads,a=[],s=[],A=[],h=[],d=t?16:22,p=(m,g,B)=>(a.push(...m),s.push(g[0],g[1]),A.push(...B),a.length/3-1);for(let[m,,g,B,y,x]of r){let b=x>.82?.02:.004,w=[0,.5,.86,1],v=a.length/3;w.forEach((l,E)=>{for(let I=0;I<=d;I++){let C=y+.2+(Vr-.4)*I/d,S=1+.03*Oo(C*5+x*30)+.02*Oo(C*9),M=B*l*(E?S:0),Q=E?1:0;p([m+Qa(C)*M*Q,Tn+.007+b*l**4*(1+.5*Oo(C*3+x*9))+.0025*l*l*Oo(C*4+x*20),g+Oo(C)*M*Q],[m,g],[x*.9,(C-y)/Vr,l])}});for(let l=0;l<w.length-1;l++)for(let E=0;E<d;E++){let I=v+l*(d+1)+E;l&&h.push(I,I+1,I+d+1),h.push(I+1,I+d+2,I+d+1)}}let f=r.filter((m,g)=>g%4===1&&m[5]<.8);f.forEach(([m,,g,B,y,x],b)=>{let w=y+3,v=m+Qa(w)*B*1.05,l=g+Oo(w)*B*1.05,E=.07+.02*(x*7.3%1),I=b%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([S,M,Q,z,T],k)=>{for(let D=0;D<S;D++){let R=y+(D+k*.37)/S*Vr,L=E*M,P=K3(1.35,Q,I),W=Qa(R),N=Oo(R),V=a.length/3;for(let H=0;H<=3;H++)for(let q=-1;q<=1;q++){let J=H/3,X=z/.024*.3*E*Oo(dl*q3(1,.12+J*.8))**.8*(H===3?.1:1)*q,ne=L*Oo(P)*J+L*.22*J*J-L*.16*(1-hl(q))*Oo(dl*J);p([v+W*(L*Qa(P)*J+.006)-N*X,Tn+.012+.004*k+ne,l+N*(L*Qa(P)*J+.006)+W*X],[m,g],[T+x*.9,q,J])}for(let H=0;H<3;H++)for(let q=0;q<2;q++){let J=V+H*3+q;h.push(J,J+1,J+3,J+1,J+4,J+3)}}}),I===1)for(let S=0;S<14;S++){let M=S*2.4,Q=.004+.016*$u(S/14),z=Qa(M),T=Oo(M),k=Tn+.03+.014*(1-S/20),D=a.length/3;p([v+z*Q*.5-T*.002,Tn+.018,l+T*Q*.5+z*.002],[m,g],[3,0,0]),p([v+z*Q*.5+T*.002,Tn+.018,l+T*Q*.5-z*.002],[m,g],[3,0,0]),p([v+z*Q*1.3,k,l+T*Q*1.3],[m,g],[3,0,1]),h.push(D,D+1,D+2)}});let i=new et;i.setAttribute("position",new Ye(a,3)),i.setAttribute("floats",new Ye(s,2)),i.setAttribute("made",new Ye(A,3)),i.setIndex(h),i.computeVertexNormals();{let m=i.attributes.normal;for(let g=0;g<m.count;g++)m.getY(g)<0&&m.setXYZ(g,-m.getX(g),-m.getY(g),-m.getZ(g))}let u=new Ft({side:nt});u.name="water_lilies",u.customProgramCacheKey=()=>"water-lilies",u.onBeforeCompile=m=>{Object.assign(m.uniforms,{lilyLevel:o,lilyTime:n}),m.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+m.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Tn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Tn-.05).toFixed(3)}, floats.y), smoothstep(${w0[0].toFixed(1)}, ${w0[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),m.fragmentShader=`varying vec3 vLily;
`+m.fragmentShader.replace("#include <color_fragment>",J3)};let c=new ke(i,u);return c.name="water_lilies",c.userData.pads=r.length,c.userData.flowers=f.length,i.computeBoundingSphere(),c}var ul={toward:[-.866,-.5],run:1.02};function td(e,{level:o},n=!1){let t=n?9:14,r=[],a=[],s=[];for(let[p,,f,i,u]of Zu(e).pads){let c=V3(.03,Tn-e(p,f)),m=c*ul.run;for(let[g,B,y,x,b,w]of[[-.012,-.008,1.02,1.2,0,.34],[ul.toward[0]*m,ul.toward[1]*m,.84,1.1+.35*c,c/1.33,.52*Math.exp(-c*.9)]]){let v=r.length/3,l=p+g,E=f+B,I=(C,S,M)=>{r.push(l+Qa(S)*i*C,Tn+.0035,E+Oo(S)*i*C),a.push(b,M)};I(0,0,w);for(let[C,S]of[[y*.82,w],[y*x,0]])for(let M=0;M<t;M++)I(C,u+M/t*Vr,S);for(let C=0;C<t;C++){let S=v+1+C,M=v+1+(C+1)%t;s.push(v,M,S,S,M,S+t,M,M+t,S+t)}}}let A=new et;A.setAttribute("position",new Ye(r,3)),A.setAttribute("shade",new Ye(a,2)),A.setIndex(s),A.computeBoundingSphere();let h=new Tt({uniforms:{lilyLevel:o},transparent:!0,depthWrite:!1,fog:!1,side:nt,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Tn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(w0[0]*.7).toFixed(1)}, ${w0[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),d=new ke(A,h);return d.name="lily_shade",d.renderOrder=2,d}var J3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Os=.02,pl=new oe(14,0,0),Kr={c:new oe(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function od(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let n=o;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Yr=(e,o,n)=>{let t=Math.min(1,Math.max(0,(n-e)/(o-e)));return t*t*(3-2*t)};function X3(e,o={},{side:n=nt,blending:t=T1}={}){return new Tt({uniforms:{uColor:{value:new tt},uColor2:{value:new tt},uAlpha:{value:1},uT:{value:0},...o},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:t,fog:!1})}function nd({scene:e,camera:o,groundY:n,still:t=!1,lightTier:r=!1,wind:a=null,seed:s=Math.random()*1e9|0}){let A=od(s),h=(Y,ee)=>Y+(ee-Y)*A(),d=0,p=new oe,f=new oe;function i(Y,ee,se=.7){o.getWorldDirection(p),p.y=0,p.lengthSq()<1e-6&&p.set(0,0,-1),p.normalize();let he=Math.atan2(p.x,p.z)+(A()-.5)*se,ue=h(Y,ee);return new oe(o.position.x+Math.sin(he)*ue,0,o.position.z+Math.cos(he)*ue)}let u=Ou({scene:e,phone:r}),c=u.of("butterfly").map(Y=>({id:Y,ph:A()*10,pos:new oe,vel:new oe,goal:null,rest:0,h:.85,yaw:A()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),m=[],g={x0:-14,x1:38,z0:-20,z1:18},B=()=>!1;function y(Y,ee,se){for(let he=0;he<30;he++){let ue=Y?new oe(Y.x+h(-se,se),0,Y.z+h(-se,se)):new oe(h(g.x0,g.x1),0,h(g.z0,g.z1));if(!(Y&&Math.hypot(ue.x-Y.x,ue.z-Y.z)<ee)&&n(ue.x,ue.z)>.25&&!B(ue.x,ue.z))return ue}return null}let x=!1,b=!1,w=h(15,35);function v(Y){let ee=c[0],se=Y?new oe(Y.x,0,Y.z):y(i(5,8,.3),0,1.5);return se?(ee.pos.set(se.x,n(se.x,se.z)+ee.h,se.z),ee.goal=y(se,1,3),b=!0,!0):!1}let l=(Y,ee)=>(Y[0]-ee[0])**2+(Y[1]-ee[1])**2+(Y[2]-ee[2])**2;function E(Y,ee){let se=m.filter(he=>he[3]>1&&!c.some(ue=>ue!==Y&&ue.perch&&l(ue.perch,he)<.06));return se.length?(Y.perch=ee||se[Math.floor(A()*se.length)],Y.sat=0,Y.stay=h(9,26),!0):!1}function I(Y,ee,se,he){let ue=Y.perch,Re=f.set(ue[0]-Y.pos.x,0,ue[2]-Y.pos.z),Me=Re.length(),We=ue[1]+.012;if(Y.sat){Y.sat+=ee,Y.pos.lerp(f.set(ue[0],We,ue[2]),Math.min(1,ee*5));let st=.16+1.3*Yr(-.1,.75,Math.sin(se*.55)+.35*Math.sin(se*1.9));Y.open+=(st-Y.open)*Math.min(1,ee*3.2),(Y.sat>Y.stay||o.position.distanceToSquared(Y.pos)<.12)&&(Y.perch=null,Y.rest=0,Y.goal=y(Y.pos,2,6)||y()||Y.goal,Y.vel.set(0,0,.6))}else{let st=Math.min(1.1,.25+Me*.9),Et=Math.atan2(Re.z,Re.x)+Math.min(1,Me)*(.8*Math.sin(se*.9)+.5*Math.sin(se*2.3));Y.vel.lerp(f.set(Math.cos(Et)*st,0,Math.sin(Et)*st),Math.min(1,ee*4)),Me<.25?(Y.pos.x+=(ue[0]-Y.pos.x)*Math.min(1,ee*3.5),Y.pos.z+=(ue[2]-Y.pos.z)*Math.min(1,ee*3.5)):Y.pos.addScaledVector(Y.vel,ee);let rt=We+Math.min(.7,Me*.6)+.06*Math.sin(se*3.1)*Math.min(1,Me);Y.pos.y+=(rt-Y.pos.y)*Math.min(1,ee*3),Y.vel.lengthSq()>1e-4&&Me>.12&&(Y.yaw=Math.atan2(-Y.vel.x,-Y.vel.z)),Y.open=.22+1.02*(.5+.5*Math.sin(se*24)),Me<.02&&Math.abs(We-Y.pos.y)<.02&&(Y.sat=.001)}u.pose(Y.id,Y.pos.x,Y.pos.y,Y.pos.z,Y.yaw,.03*Math.sin(se*1.3),Y.sat?.22:.1,Y.open,he)}let C=u.of(To).map(Y=>({id:Y,from:null,to:null,t0:0,fly:1,hold:1,ph:A()*9,yaw:0}));function S(Y){let ee=Y.to||m[Math.floor(A()*m.length)],se=null;for(let he=0;he<14;he++){let ue=m[Math.floor(A()*m.length)],Re=l(ue,ee);Re>.004&&!C.some(Me=>Me.to===ue)&&(!se||Re<l(se,ee)&&A()<.85)&&(se=ue)}Y.from=ee,Y.to=se||ee,Y.t0=d,Y.fly=.7+Math.sqrt(l(Y.from,Y.to))/.85,Y.hold=h(1.2,5)}function M(){if(!m.length||t&&!Q){C.forEach(Y=>u.away(Y.id));return}for(let Y of C){(!Y.to||d-Y.t0>Y.fly+Y.hold)&&S(Y);let ee=Math.min(1,(d-Y.t0)/Y.fly),se=Yr(0,1,ee),he=Math.sin(ee*Math.PI),ue=d*1.7+Y.ph,Re=[0,1,2].map(st=>Y.to[st]-Y.from[st]),Me=ee>=1,We=Me?.9*Math.sin(ue*.8):0;if(ee<.85&&Re[0]*Re[0]+Re[2]*Re[2]>1e-4){let st=Math.atan2(-Re[0],-Re[2]);Y.yaw+=Math.atan2(Math.sin(st-Y.yaw),Math.cos(st-Y.yaw))*.12}u.pose(Y.id,Y.from[0]+Re[0]*se+.05*he*Math.sin(ue*3.1),Y.from[1]+Re[1]*se+.012+he*(.07+.05*Math.sin(ue*2.3)),Y.from[2]+Re[2]*se+.05*he*Math.cos(ue*2.7),Y.yaw+We,.1*he*Math.sin(ue*3.1),Me?.35+.08*Math.sin(ue*4):-.12,Me?0:1)}}let Q=!1;function z(Y){if(x||(x=!0,c.forEach(ee=>{let se=y();se&&(ee.pos.set(se.x,n(se.x,se.z)+.85,se.z),ee.goal=y(se,2,8))})),t&&!b){c.forEach(ee=>u.away(ee.id));return}if(!t&&d>=w){let ee=c[Math.floor(A()*c.length)],se=y(i(4,9,.5),0,1.5);se&&(ee.goal=se),w=d+h(30,70)}c.forEach((ee,se)=>{if(!ee.goal)return;let he=d+ee.ph,ue=!t||ee===c[0]||ee.stay>1e5?1:0;if(ee.perch){I(ee,Y,he,ue);return}let Re=f.set(ee.goal.x-ee.pos.x,0,ee.goal.z-ee.pos.z),Me=Re.length();if(Me<.6&&(ee.rest+=Y,ee.rest>h(.5,3))){if(m.length&&A()<.3&&E(ee))return;ee.goal=A()<.75?y(ee.pos,2,7)||ee.goal:y()||ee.goal,ee.rest=0}let We=Math.atan2(Re.z,Re.x)+1.1*Math.sin(he*.9)+.6*Math.sin(he*2.3+se),st=(Me<.6?.35:1.1)*(.75+.35*Math.sin(he*3.1));if(ee.vel.lerp(new oe(Math.cos(We)*st,0,Math.sin(We)*st),Math.min(1,Y*3)),B(ee.pos.x,ee.pos.z)){let Wt=y();Wt&&(ee.pos.set(Wt.x,n(Wt.x,Wt.z)+ee.h,Wt.z),ee.goal=y(Wt,2,8)||Wt)}else B(ee.pos.x+ee.vel.x*Y,ee.pos.z+ee.vel.z*Y)?(ee.vel.multiplyScalar(-.6),ee.goal=y(ee.pos,2,7)||y()||ee.goal):ee.pos.addScaledVector(ee.vel,Y);B(ee.goal.x,ee.goal.z)&&(ee.goal=y(ee.pos,2,7)||y()||ee.goal);let Et=Math.sin(he*24)*(Math.sin(he*.7+se)>-.55?1:.12),rt=n(ee.pos.x,ee.pos.z);!(rt>.1)&&ee.goal&&(ee.goal=y(ee.pos,0,4)||y()),ee.pos.y+=(Math.max(rt,.02)+ee.h+.3*Math.sin(he*.8+se)+.08*Et-ee.pos.y)*Math.min(1,Y*4),ee.vel.lengthSq()>1e-6&&(ee.yaw=Math.atan2(-ee.vel.x,-ee.vel.z)),ee.open=.22+1.02*(.5+.5*Et),u.pose(ee.id,ee.pos.x,ee.pos.y,ee.pos.z,ee.yaw,.15*Math.sin(he*1.7),.12,ee.open,ue)})}let T=u.of(qr).map(Y=>({id:Y,pos:new oe,yaw:0,from:new oe,to:new oe,t0:0,hold:0})),k=null,D=h(8,18);function R(){o.getWorldDirection(p);let Y=ml.filter(({at:[ee,se]})=>{let he=ee-o.position.x,ue=se-o.position.z,Re=Math.hypot(he,ue);return Re>2&&Re<24&&(he*p.x+ue*p.z)/Re>.3});if(Y.length){let{at:[ee,se]}=Y[Math.floor(A()*Y.length)];return new oe(ee,Os,se)}for(let ee=0;ee<24;ee++){let se=i(3,16,1.1),he=n(se.x,se.z);if(he>-.25&&he<.18)return se.y=Math.max(he,Os),se}return null}function L(Y){let ee=Y||R();if(!ee)return!1;let se=A()<.6?1:2;return k={t0:d,dur:h(26,48),c:ee,n:se},T.forEach((he,ue)=>{he.from.set(ee.x+h(-1,1),ee.y+h(.9,1.4),ee.z+h(-1,1)),he.to.copy(he.from),he.t0=d,he.hold=h(.6,2),he.pos.copy(he.from),ue>=se&&u.away(he.id)}),!0}function P(){if(!k){!t&&d>=D&&!L()&&(D=d+10);return}let Y=d-k.t0;if(Y>k.dur){k=null,T.forEach(ee=>u.away(ee.id)),D=d+h(14,40);return}T.forEach((ee,se)=>{if(se>=k.n)return;let he=(d-ee.t0)/.45;if(he>=1&&d-ee.t0>.45+ee.hold){ee.from.copy(ee.pos);let We=k.c;ee.to.set(We.x+h(-2.2,2.2),0,We.z+h(-2.2,2.2)),ee.to.y=Math.max(n(ee.to.x,ee.to.z),Os)+h(.85,1.5),Y>k.dur-2&&(ee.to.y+=6),ee.t0=d,ee.hold=h(.5,2.2)}let ue=Yr(0,1,Math.min(1,he));ee.pos.lerpVectors(ee.from,ee.to,ue),ee.pos.y+=.02*Math.sin(d*7+se);let Re=ee.to.clone().sub(ee.from);if(Re.lengthSq()>1e-6){let We=Math.atan2(-Re.x,-Re.z);ee.yaw+=Math.atan2(Math.sin(We-ee.yaw),Math.cos(We-ee.yaw))*.2}let Me=he>0&&he<1?Math.sin(he*Math.PI):0;u.pose(ee.id,ee.pos.x,ee.pos.y,ee.pos.z,ee.yaw,.12*Math.sin(d*2.1+se)*(1-Me),-.3*Me,1,Math.max(0,Math.min(1,Y/.8,(k.dur-Y)/.8)))})}let W=Fu({scene:e,camera:o,rand:A}),N=h(4,7),V=new co,H=new je,q=new oe(10,Os+.4,0),J=(Y,ee)=>{let se=n(Y,ee);return se===0||se<-.2},X=[0,1,2,3,4,5,6,7].map(Y=>[7*Math.cos(Y*Math.PI/4),7*Math.sin(Y*Math.PI/4)]),ne=[10.75,15.08],K=Y=>J(Y.x,Y.z)&&Math.hypot(Y.x-ne[0],Y.z-ne[1])>20&&X.every(([ee,se])=>n(Y.x+ee,Y.z+se)<.05),_=Y=>[0,1,2,3,4,5,6,7].some(ee=>{let se=ee*Math.PI/4;return[11,16,21].some(he=>n(Y.x+Math.cos(se)*he,Y.z+Math.sin(se)*he)>.05)});function F(){for(let Y=0;Y<80;Y++){let ee=new oe(h(-40,62),Os+.4,h(-38,48)),se=ee.distanceTo(o.position);if(V.containsPoint(ee)&&se>8&&se<q.distanceTo(o.position)+4&&K(ee)&&_(ee))return ee}for(let Y=0;Y<24;Y++){let ee=i(12,40,.8);if(K(ee))return ee}return null}function $(Y){o.updateMatrixWorld(),H.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),V.setFromProjectionMatrix(H);let ee=Y||F();if(!ee)return!1;let se=A()<.35?1:A()<.55?2:3,he=[ee];for(let ue=1;ue<se;ue++)he.push(A()<.45?he[ue-1]:F()||he[ue-1]);return W.school(he)}let te=!1;function j(Y){if(te=Y,Y)for(let ee of[...W.fishes,...Object.values(W.parts).flat().map(se=>se.mesh)])ee&&(ee.visible=!1)}function O(Y){te||(W.update(Y),!W.active&&!t&&d>=N&&(N=d+($()?h(12,22):2)))}let U=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,G=Array.from({length:5},()=>{let Y=X3(U),ee=new ke(new Mn(.13,.21),Y);return ee.visible=!1,e.add(ee),{l:ee,m:Y,st:null}}),re=h(4,10);function ie(Y){let ee=G.find(Re=>!Re.st);if(!ee)return;let se=h(0,Math.PI*2),he=Kr.r*Math.sqrt(A()),ue=Y||new oe(Kr.c.x+Math.cos(se)*he,h(Kr.y0,Kr.y1),Kr.c.z+Math.sin(se)*he);ee.st={t0:d,p0:ue.clone(),fall:h(.55,.85),sway:h(.25,.5),per:h(1.3,2.2),ph:h(0,6),spin:h(2,5),drift:new De(h(.15,.45),h(-.15,.15)),landed:-1},ee.m.uniforms.uColor.value.set(A()<.6?"#7d9a3c":A()<.5?"#b7a640":"#a7863a"),ee.l.visible=!0,ee.l.position.copy(ue)}function ae(){!t&&d>=re&&(o.position.distanceTo(Kr.c)<70&&ie(),re=d+h(6,16)),G.forEach(Y=>{let ee=Y.st;if(!ee)return;let se=d-ee.t0;if(ee.landed<0){let he=ee.p0.y-ee.fall*se,ue=ee.p0.x+ee.drift.x*se+ee.sway*Math.sin(se*6.283/ee.per+ee.ph),Re=ee.p0.z+ee.drift.y*se+ee.sway*.6*Math.cos(se*6.283/ee.per+ee.ph),Me=n(ue,Re)+.03;Y.l.position.set(ue,Math.max(he,Me),Re),Y.l.rotation.set(se*ee.spin,se*ee.spin*.7+ee.ph,.9*Math.sin(se*6.283/ee.per+ee.ph)),he<=Me&&(ee.landed=d,Y.l.rotation.set(-Math.PI/2+h(-.3,.3),0,h(0,6)))}else{let he=(d-ee.landed)/6;Y.m.uniforms.uAlpha.value=1-Yr(.5,1,he),he>1&&(Y.st=null,Y.l.visible=!1,Y.m.uniforms.uAlpha.value=1)}})}let fe=1.45;function Ae(){let Y=[],ee=[],se=[],he=[],ue=[],Re=$e=>new tt($e),Me=Re("#f3f4f2"),We=Re("#a4adb5"),st=Re("#e9bd3c"),Et=Re("#1c1c1c");function rt($e,Mt,io,Gt){return Y.push($e[0],$e[1],$e[2]),ee.push(Mt.r,Mt.g,Mt.b),se.push(io),he.push(Gt[0],Gt[1],Gt[2]),Y.length/3-1}function sn($e,Mt,io,Gt,Nt,Bn,Fo=12,In=10,Br=0){let Oi=Y.length/3;for(let Cn=0;Cn<=In;Cn++){let ct=Cn/In*Math.PI,yo=Math.cos(ct),Ea=Math.sin(ct);for(let Ir=0;Ir<=Fo;Ir++){let ks=Ir/Fo*Math.PI*2,Cr=Ea*Math.cos(ks),ln=Ea*Math.sin(ks),qg=typeof Bn=="function"?Bn(Cr,ln,yo):Bn,M1=1-Br*Math.max(0,-yo);rt([Cr*Gt*M1,Mt+ln*Nt*M1,$e+yo*io],qg,-9,[Cr/Gt,ln/Nt,yo/io].map((Vg,Gy,Kg)=>Vg/Math.hypot(...Kg)))}}for(let Cn=0;Cn<In;Cn++)for(let ct=0;ct<Fo;ct++){let yo=Oi+Cn*(Fo+1)+ct,Ea=yo+Fo+1;ue.push(yo,Ea,yo+1,yo+1,Ea,Ea+1)}}sn(0,0,.26,.062,.06,($e,Mt)=>Mt>.35&&Math.abs($e)<.85?We:Me,12,10,.45),sn(.265,.04,.06,.042,.045,($e,Mt,io)=>io>.2&&Mt>.25&&Math.abs($e)>.55&&Math.abs($e)<.85?Et:Me,8,6),sn(.345,.03,.05,.012,.016,st,6,5);{let $e=Y.length/3,Mt=[0,1,0];rt([0,.012,-.18],Me,-9,Mt),rt([-.065,.006,-.33],Me,-9,Mt),rt([.065,.006,-.33],Me,-9,Mt),rt([0,.006,-.315],Me,-9,Mt),ue.push($e,$e+1,$e+3,$e,$e+3,$e+2)}let Wt=fe/2,Ro=.36,Rs=$e=>$e<Ro?.06+.04*$e/Ro:.1-.62*($e-Ro),Gi=$e=>$e<Ro?-.12+.005*$e/Ro:-.115-.3*($e-Ro);for(let $e of[1,-1]){let Mt=Y.length/3,io=14;for(let Gt=0;Gt<=io;Gt++){let Nt=.05+(Wt-.05)*Gt/io,Bn=Rs(Nt),Fo=Gi(Nt),In=Math.max(0,(Nt-(Wt-.16))/.16),Br=Fo+(Bn-Fo)*Math.pow(In,1.5)*.92;rt([$e*Nt,.03,Bn],Me,$e*Nt,[0,1,0]),rt([$e*Nt,.03,Br],Me,$e*Nt,[0,1,0])}for(let Gt=0;Gt<io;Gt++){let Nt=Mt+2*Gt;ue.push(Nt,Nt+1,Nt+2,Nt+1,Nt+3,Nt+2)}}for(let $e=0;$e<ue.length;$e+=3){let[Mt,io,Gt]=[ue[$e],ue[$e+1],ue[$e+2]];if(se[Mt]===-9)continue;let Nt=Y[io*3]-Y[Mt*3],Bn=Y[io*3+2]-Y[Mt*3+2],Fo=Y[Gt*3]-Y[Mt*3],In=Y[Gt*3+2]-Y[Mt*3+2];Bn*Fo-Nt*In<0&&(ue[$e+1]=Gt,ue[$e+2]=io)}let cn=new et;return cn.setAttribute("position",new Ye(Y,3)),cn.setAttribute("color",new Ye(ee,3)),cn.setAttribute("span",new Ye(se,1)),cn.setAttribute("normal",new Ye(he,3)),cn.setIndex(ue),cn.boundingSphere=new $t(new oe,1),cn}let ye=`
    attribute float span; attribute vec3 color; uniform float uArm, uHand;
    varying vec3 vN, vC; varying float vSpan, vChord, vWing;
    const float WRIST = 0.36;
    void main() {
      vec3 p = position, n = normal; vC = color; vSpan = span; vWing = 0.; vChord = 0.;
      if (span > -5.) {
        float sd = sign(span), s = abs(span);
        float a1 = uArm, a2 = uArm + uHand;
        vec2 q = s < WRIST ? s * vec2(cos(a1), sin(a1)) : WRIST * vec2(cos(a1), sin(a1)) + (s - WRIST) * vec2(cos(a2), sin(a2));
        float a = s < WRIST ? a1 : a2;
        p.x = sd * q.x; p.y = 0.03 + q.y;
        n = vec3(-sd * sin(a), cos(a), 0.);
        vWing = 1.; vSpan = s / ${(fe/2).toFixed(3)};
        float zl = s < WRIST ? 0.06 + 0.04 * s / WRIST : 0.10 - 0.62 * (s - WRIST);
        float zt = s < WRIST ? -0.12 + 0.005 * s / WRIST : -0.115 - 0.30 * (s - WRIST);
        vChord = clamp((zl - p.z) / max(zl - zt, 0.01), 0., 1.);
      }
      vN = normalize(mat3(modelMatrix) * n);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`,we=`
    uniform vec3 uSun; varying vec3 vN, vC; varying float vSpan, vChord, vWing;
    void main() {
      vec3 n = normalize(vN) * (gl_FrontFacing ? 1. : -1.);
      vec3 albedo = vC;
      if (vWing > .5) {
        bool top = gl_FrontFacing;
        vec3 grey = vec3(.38, .42, .46), under = vec3(.80, .82, .84), black = vec3(.025);
        albedo = top ? grey : under;
        float tip = smoothstep(.73, .82, vSpan);
        albedo = mix(albedo, top ? black : vec3(.10), tip);
        float mirror = (1. - smoothstep(.035, .05, length(vec2((vSpan - .93) * 1.6, vChord - .45)))) * step(.5, float(top));
        albedo = mix(albedo, vec3(.9), mirror);
        albedo = mix(albedo, vec3(.9), smoothstep(.80, .92, vChord) * (1. - smoothstep(.62, .74, vSpan)) * (top ? 1. : .4));
      }
      vec3 sky = vec3(.52, .62, .78), sea = vec3(.46, .53, .58), sun = vec3(1.0, .90, .74) * 1.25;
      vec3 amb = mix(sea, sky, n.y * .5 + .5) * .75;
      float d = max(dot(n, uSun), 0.), back = max(dot(-n, uSun), 0.) * vWing * .35;

      float clear = 1.-smoothstep(.012,.05,fwidth(vSpan));
      float vane = abs(fract(vSpan*17.-vChord*.52)-.5);
      albedo *= 1.-.24*smoothstep(.36,.92,vChord)*smoothstep(.38,.5,vane)*clear*vWing;
      vec3 c = albedo * (amb + sun * d) + albedo * sun * back * .72;
      gl_FragColor = vec4(c, 1.);
      #include <colorspace_fragment>
    }`,ve=Ae(),Ce=5,Ee=new Tt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new oe(.84,.24,.485).normalize()}},vertexShader:ye,fragmentShader:we,side:nt,fog:!1}),ce=new Vt;ce.visible=!1,e.add(ce);let le=Array.from({length:Ce},()=>{let Y=Ee.clone(),ee=new ke(ve,Y);return ee.frustumCulled=!1,ce.add(ee),{g:ee,m:Y,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:A()*6.28}}),xe=null,Qe=h(6,12),Le=new oe,Ge=new oe,be=new oe,qe=new oe,Se=new oe,Fe=new oe,Z=new je,ge=new oe(0,1,0),Be=new Xt,Oe=new oe(0,0,1);function Te(){o.getWorldDirection(p),p.y=0,p.lengthSq()<1e-6&&p.set(0,0,-1),p.normalize();let Y=pl.clone().sub(o.position).setY(0);Y.lengthSq()<1&&Y.copy(p),Y.normalize();let ee=new oe(-Y.z,0,Y.x),se=pl.clone().addScaledVector(Y,h(80,110)).addScaledVector(ee,h(-5,15)).setY(0),he=A()<.35,ue=pl.clone().addScaledVector(ee,he?h(2,16):h(24,34)).addScaledVector(Y,h(-8,8)).setY(0),Re=2+Math.floor(A()*(Ce-2)),Me=se.distanceTo(ue),We=ee.clone().multiplyScalar(.12).addScaledVector(Y,-1).normalize(),st=h(3.4,4.4),Et=h(5,9);xe={t0:d,n:Re,from:se,mid:ue,L1:Me,on:We,speed:st,hold:Et,h0:h(12,16),h1:h(9,13),dur:Et+3+(Me+60)/st},le.forEach((rt,sn)=>{rt.g.visible=sn<Re,rt.r=h(5,10),rt.w=(A()<.75?1:-1)*h(6.5,8.5)/rt.r,rt.ph=h(0,6.28),rt.y=h(-2,2),rt.bout=d+h(0,6),rt.boutLen=h(1.6,3.2),rt.off=[h(-6,6),h(-6,6)]}),ce.visible=!0}function dt(Y,ee,se){let he=ee-xe.hold,ue=.3*ee+(he<=0?0:he<6?xe.speed*he*he/12:xe.speed*(he-3)),Re=ue<xe.L1?xe.from.clone().lerp(xe.mid,ue/xe.L1):xe.mid.clone().addScaledVector(xe.on,ue-xe.L1),Me=Math.min(1,ue/xe.L1),We=xe.h0+(xe.h1-xe.h0)*Me*Me*(3-2*Me),st=Y.ph+Y.w*ee;return se.set(Re.x+Y.off[0]+Y.r*Math.cos(st),We+Y.y+.8*Math.sin(ee*.4+Y.ph),Re.z+Y.off[1]+Y.r*Math.sin(st))}function at(){if(!xe)if(!t&&d>=Qe)Te();else return;let Y=d-xe.t0;if(Y>xe.dur){xe=null,ce.visible=!1,Qe=d+h(25,50);return}for(let ee=0;ee<xe.n;ee++){let se=le[ee];dt(se,Y,se.g.position),dt(se,Y-.1,Le),dt(se,Y+.1,Ge),Fe.subVectors(Ge,Le).multiplyScalar(5),be.copy(Ge).add(Le).addScaledVector(se.g.position,-2).multiplyScalar(100),Z.lookAt(Fe,Se,ge),se.g.quaternion.setFromRotationMatrix(Z),qe.setFromMatrixColumn(Z,0),se.g.quaternion.multiply(Be.setFromAxisAngle(Oe,-Math.atan2(be.dot(qe),9.8))),se.g.scale.setScalar(Math.min(1.5,Math.max(1,se.g.position.distanceTo(o.position)/90))),d>se.bout+se.boutLen&&(se.bout=d+h(3,9),se.boutLen=h(1.4,3));let he=Yr(se.bout,se.bout+.3,d)*(1-Yr(se.bout+se.boutLen-.3,se.bout+se.boutLen,d)),ue=(d-se.bout)*2.6*6.283+se.flapPh,Re=Math.sin(ue);se.m.uniforms.uArm.value=.13+.03*Math.sin(d*.7+ee)+he*.48*Re,se.m.uniforms.uHand.value=-.22+he*(.3*Math.sin(ue-.7)-.05)}}for(let Y of[u.mesh,u.wings])Y.userData.soon=!0;function Ct(Y){W.setRipples(Y)}let ht=null,it=!1;function St(){let Y=o.position,ee=(!t||it)&&!te&&Y.x>6&&Y.x<39&&Y.y<9&&Math.abs(Y.z)<18;if(!ht&&ee){let se=od(361),he=[];for(let Re=0;Re<(r?44:92);Re++){let Me=12+17*se(),We=15*se()-8,st=n(Me,We);st>.2&&he.push(Me,st+.33,We)}if(!he.length)return;let ue=new et;ue.setAttribute("position",new Ye(he,3)),ue.computeBoundingSphere(),ue.boundingSphere.radius+=2.5,ht=new lA(ue,new Tt({uniforms:{seconds:{value:d}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
          void main(){
            float k=position.x*23.+position.z*12.;
            float age=fract(k+seconds*(.065+.014*sin(k)));
            vec3 pos=position+vec3(age*1.6+.19*sin(seconds+k), age*1.12+.11*sin(seconds*1.6+k),age*.73);
            vec4 eye=modelViewMatrix*vec4(pos,1.);
            float d=length(eye.xyz);
            light=smoothstep(0.,.22,age)*(1.-smoothstep(.62,1.,age))*(1.-smoothstep(4.,9.,d))
                  *(.34+.53*pow(max(0.,cos(k+seconds*1.8)),4.));
            gl_PointSize=clamp(8./max(d,1.),1.5,3.8);
            gl_Position=projectionMatrix*eye;
          }`,fragmentShader:`varying float light;
          void main(){
            float r=distance(gl_PointCoord,vec2(.5));
            gl_FragColor=vec4(1.,.83,.53,light*(1.-smoothstep(.08,.49,r)));
            #include <colorspace_fragment>
          }`})),ht.name="meadow_seeds",e.add(ht)}ht&&(ht.visible=ee,ht.material.uniforms.seconds.value=d)}function Pt(Y){u.held||(u.clock.value=d%512,z(Y),M(),P(),u.show())}function so(Y){t||(d+=Y),St(),Pt(Y),O(t?0:Y),ae(),at()}function de(Y,ee){Y==="seeds"?(it=!0,St()):Y==="butterflies"?v(ee&&new oe(...ee)):Y==="bees"?Q=!0:Y==="settle"?c.forEach((se,he)=>{let ue=m.filter(Re=>Re[3]>1)[he*9+3];ue&&(b=!0,se.goal=new oe(...ue),se.pos.set(ue[0],ue[1]+.012,ue[2]),se.yaw=he*2.1,E(se,ue),se.sat=.001,se.stay=1e6,se.pos.y=ue[1])}):Y==="dragonflies"?L(ee&&new oe(...ee)):Y==="fish"?$(ee&&new oe(...ee)):Y==="leaf"?ie(ee&&new oe(...ee)):Y==="flock"&&Te()}function Ze(Y){d+=Y,St(),Pt(Y),O(Y),ae(),at()}return{update:so,show:de,step:Ze,setRipples:Ct,setQuiet:j,setKeepOut(Y){B=Y},setPerches(Y){m=Y},insects:u,get t(){return d},leap:W,parts:{flies:c,darters:T,bees:C,fish:W.fish,leaves:G,flock:ce}}}function gl(e,o){if(!o)return!1;let{x:n,y:t,z:r}=e.position,a=o(n,r);return a>.04&&t-a>.8&&t-a<4.4}var Ws=new oe;function $3(e,o,n){let{x:t,y:r,z:a}=e;if(r<Math.max(.04,n(t,a))+.68)return!1;if(!o)return!0;let s=o.trunk;if(s&&Math.hypot(t-s.x,a-s.z)<(r>s.top-3?6.8:s.r+.35))return!1;for(let A of o.lines){let h=A.bx-A.ax,d=A.bz-A.az,p=kt.clamp(((t-A.ax)*h+(a-A.az)*d)/(h*h+d*d||1),0,1);if(Math.hypot(t-A.ax-h*p,a-A.az-d*p)<A.r+.35)return!1}for(let{inv:A,bb:h}of o.boxes)if(Ws.copy(e).applyMatrix4(A),Ws.x>h.min.x&&Ws.x<h.max.x&&Ws.z>h.min.z&&Ws.z<h.max.z)return!1;return!0}function ad(e,o,n,t,r){if(!gl(e,o))return null;let a=e.position,s=e.getWorldDirection(new oe);if(Math.abs(s.y)>.78)return null;let A=kt.clamp(s.y*2.6,-.66,.52);s.setY(0).normalize();let h=new oe(-s.z,0,s.x),d=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],p=[[-8,.5,2.1],[-5,3.4,.85],...d.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],f=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let i of[d,p,f])for(let u of[t,-t]){let c=i.map(([b,w,v])=>a.clone().addScaledVector(s,w*r).addScaledVector(h,b*u*r).setY(a.y+A+v)),m=new uA(c),g=m.getLength(),B=Math.ceil(g/.22),y=!0,x=new oe;for(let b=0;b<=B;b++)if(m.getPointAt(b/B,x),x.distanceTo(a)<2.25||!$3(x,n,o)){y=!1;break}if(y)return{curve:m,length:g,kind:i===f?"skim":"orbit"}}return null}function rd(e,o){let n=[],t=[],r=new oe,a=i=>.6436*(i.x+1.75)-.7654*(i.z+4.387),s=-1/0;if(e.traverse(i=>{if(!i.isMesh||!i.geometry.attributes.position?.array)return;let u=i.material?.name||"";if(u===o.materials.roofPaint1||u===o.materials.roofPaint2){i.updateWorldMatrix(!0,!1);let c=i.geometry.attributes.position,m=i.matrixWorld,g=m.elements,B=g[1]===0&&g[9]===0;if(n.push({p:c,world:m,upright:B}),B)for(let y=0;y<c.count;y++)s=Math.max(s,c.getY(y)*g[5]+g[13]);else for(let y=0;y<c.count;y++)s=Math.max(s,r.fromBufferAttribute(c,y).applyMatrix4(m).y)}else u.startsWith(o.prefixes.houseChimney)&&(i.updateWorldMatrix(!0,!1),t.push(a(new lt().setFromObject(i).getCenter(r))))}),!Number.isFinite(s))return null;let A=[],h=[],d=s-.08,p=1/0,f=-1/0;for(let{p:i,world:u,upright:c}of n){let m=u.elements;for(let g=0;g<i.count;g++){if(c&&i.getY(g)*m[5]+m[13]<=d||(r.fromBufferAttribute(i,g).applyMatrix4(u),r.y<=d))continue;let B=a(r);A.push({x:r.x,y:r.y,z:r.z,a:B}),p=Math.min(p,B),f=Math.max(f,B)}}for(let i=p+.8;i<=f-.8;i+=.3){if(t.some(g=>Math.abs(g-i)<1))continue;let u=new oe,c=0,m=-1/0;for(let g of A)Math.abs(g.a-i)>=.06||(u.add(g),m=Math.max(m,g.y),c++);c&&h.push(u.divideScalar(c).setY(m))}return{spots:h,yaw:Math.atan2(.7654,.6436)}}var Z3=new oe(.84,.24,.485).normalize(),Za=1.9,Dn=(e,o,n)=>e+(o-e)*n,It=(e,o,n)=>{let t=Math.min(1,Math.max(0,(n-e)/(o-e)));return t*t*(3-2*t)},ev=`varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){ vL = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,tv=`uniform vec3 uKey, uCol, uCol2; uniform int uMode; uniform float uBlink; varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){
    vec3 n = normalize(gl_FrontFacing ? vN : -vN), v = normalize(cameraPosition - vW);
    vec3 c = uCol;
    vec3 u = normalize(vL);
    if (uMode == 1) { c = mix(uCol2, uCol, smoothstep(-.6, .2, u.y));
      c = mix(c, c * vec3(.80, .78, .55), smoothstep(.3, .9, u.y) * smoothstep(-.2, .6, u.z));
      c = mix(c, vec3(.93, .92, .86), smoothstep(.55, .95, u.z) * (1.-smoothstep(-.5,.1,u.y))); }


    float closeUp = 1.-smoothstep(.03,.11,length(fwidth(vL)));
    if (uMode == 1 || uMode == 2) {
      vec2 p = vec2(u.z+.21*u.y,u.y-.15*u.z);
      float row=floor(p.y*9.);
      float fan=fract(11.*p.x+.5*row)-.5;
      float scallop=fract(p.y*9.)-.98*fan*fan;
      float dab=smoothstep(.52,.81,scallop)*(1.-smoothstep(.2,.5,abs(fan)));
      float down=sin(106.*p.y+5.*sin(12.*p.x))*sin(48.*p.x+5.*p.y);
      c*=1.+closeUp*(.027*down+.077*dab);
      if(uMode==1){
        float bib=smoothstep(-.74,-.38,u.z)*smoothstep(.03,.6,-u.y+.06*dab);
        c=mix(c,vec3(1.,.879,.588),bib*.84);
        c*=mix(vec3(1.),vec3(.84,.63,.47),smoothstep(.58,.86,u.y-u.z*.43)*.62);
      }else{
        float cheek=length((u.zy+vec2(.26,.22))*vec2(.86,1.23))+.016*down*closeUp;
        c=mix(c,vec3(1.,.86,.43),1.-smoothstep(.34,.57,cheek));
        c=mix(c,vec3(.96,.39,.12),.49*(1.-smoothstep(.09,.34,cheek)));
        c*=mix(vec3(1.),vec3(.88,.62,.51),smoothstep(.32,.97,u.y)*.71);
        float ring=length(u.zy-vec2(-.545,.15));
        c=mix(c,vec3(1.,.87,.48),1.-smoothstep(.22,.26,ring));
        c=mix(c,vec3(.22,.09,.03),(1.-uBlink)*(1.-smoothstep(.175,.211,ring)));
      }
    }
    if (uMode == 6) {

      float a=vL.z+.0008;
      c=mix(vec3(.7,.245,.10),vec3(1.,.59,.26),smoothstep(-.002,.004,a));
      c*=1.-.68*(1.-smoothstep(.0001,.00098,abs(a)));
      c*=1.-.38*smoothstep(.003,.011,vL.y);
    }
    if (uMode == 7) {

      float x=vUv.x, y=vUv.y;
      float f=fract(6.*y+.44*x)-.5;
      float a=x+.065*(y-.5)+.09*f*f+.047*y*y;
      float ink=1.-smoothstep(.18,.62,fwidth(y)*6.);
      c=mix(vec3(.017,.013,.032),vec3(.126,.145,.189),y);
      c*=1.+ink*(.55*f-.6*smoothstep(.32,.5,abs(f)));
      float band=min(abs(a-.345),abs(a-.505)*1.44);
      float chalk=max(1.-smoothstep(.022,.042,band),smoothstep(.894,.962,a));
      c=mix(c,vec3(.94,.84,.61),chalk*(1.-.73*smoothstep(.33,.49,abs(f)))*ink);
      c=mix(c,vec3(.89,.414,.043),1.-smoothstep(.155,.278,a+.045*abs(f)));
      c=mix(c,uCol,1.-smoothstep(.075,.19,x));
    }
    if (uMode == 3) {
      float s=vUv.x, t=vUv.y;
      float f=fract(s)-.5;
      float fine=1.-smoothstep(.23,.85,fwidth(s));
      float outer=smoothstep(7.,15.,s);
      float scallop=f*f*.30*fine;
      float q=t+scallop+.024*sin(.89*s)+.018*sin(s*2.1)*fine;
      float fade=max(.012,.55*fwidth(t));

      float shaft=1.-smoothstep(.02,.09,abs(f+.095*sin(t*3.)));
      float lip=smoothstep(.29,.5,abs(f));
      float barb=sin(73.*t-7.*abs(f))*(1.-smoothstep(.014,.036,fwidth(t)));
      c=mix(vec3(.032,.025,.051),vec3(.079,.098,.154),t);
      c*=1.+fine*(.48*f+.33*shaft-.57*lip+.049*barb+.078*cos(floor(s)*9.));


      float cover=1.-smoothstep(8.,13.,s);
      float band=min(abs(q-.285-.056*outer),abs(q-.49-.042*outer)*1.45);
      float chalk=(1.-smoothstep(.027,.054+fade,band))*cover;
      float spot=smoothstep(.79-fade,.94+fade,t-.22*f*f+.042*sin(3.4*s))*smoothstep(5.,12.,s);
      c=mix(c,vec3(.97,.875,.68),max(chalk,.77*spot)*(1.-.68*lip*fine));
      float gold=(1.-smoothstep(.07,.195+fade,q))*(1.-smoothstep(6.,10.,s));
      c=mix(c,mix(uCol,vec3(.93,.42,.037),.62),gold);
      c=mix(c,uCol,1.-smoothstep(1.5,4.35,s+.49*t+.42*lip*fine));
      c=mix(c,vec3(.72,.57,.35),.17*smoothstep(.04,.72,-n.y));
    }
    if (uMode == 4) {
      float edge=abs(vUv.x-.5), quill=fract(edge*8.);
      c=mix(vec3(.028,.021,.043),vec3(.106,.115,.156),quill);
      c=mix(c,vec3(.96,.87,.7),smoothstep(.58,.81,vUv.y)*smoothstep(.23,.41,edge));
    }
    float l = dot(n, uKey);
    float lit = .55 + .55 * max(l, 0.) + .18 * max(-l, 0.) * .3;
    vec3 sky = vec3(.62, .72, .86) * .18 * (.5 + .5 * n.y);
    float rim = pow(1. - max(dot(n, v), 0.), 3.) * .25;
    vec3 col = c * lit + c * sky + vec3(1., .96, .86) * rim * (.4 + .6 * max(l, 0.));
    if (uMode == 5) {
      float glint=dot(n,normalize(v+vec3(.21,.47,.12)));
      col=mix(c,vec3(.094,.042,.018),smoothstep(.28,.84,-n.y));
      col+=vec3(.036,.052,.079)*smoothstep(.21,.78,n.y);
      col+=vec3(1.,.98,.89)*smoothstep(.976,.992,glint);
    }
    gl_FragColor = vec4(col, 1.);
    #include <colorspace_fragment>
  }`;function $n(e,o=0,n=e){return new Tt({uniforms:{uKey:{value:Z3},uCol:{value:new tt(e)},uCol2:{value:new tt(n)},uMode:{value:o},uBlink:{value:0}},vertexShader:ev,fragmentShader:tv,side:nt})}function ov(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],o=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],t=[],r=[],a=o.length;for(let A=0;A<e.length-1;A++){let h=e[A],d=e[A+1],p=d[2]-h[2],f=d[3]-h[3],i=Math.hypot(p,f);for(let u of[0,.21,.54,.82,1]){let c=h[0]+u*(d[0]-h[0]),m=h[1]+u*(d[1]-h[1]),g=Math.sin(u*Math.PI),B=It(6,14,A),y=(1-g)*(.75+3.5*B),x=h[2]+u*p+y*f/i,b=h[3]+u*f-y*p/i,w=Math.min(1,(A+u)/2,(16-A-u)/1.5);for(let v=0;v<a;v++){let l=o[v],E=v<=a/2,I=Math.sin(Math.PI*l),C=(E?1:-1)*5.2*Math.sqrt(I)*(1-l)**2,S=4.4*I+C+g*(.58+B*.41)*l,M=3.2*Math.sin(c*.042)-.034*c,Q=It(.82,1,l)*(.5-u)*(.04+.21*B),z=n.length/3;if(n.push((c+(x-c)*l+p*Q)*.001,(M+w*S)*.001,(m+(b-m)*l+f*Q)*.001),t.push(A+u,l),u>0){let T=v===a-1?z-v:z+1;r.push(z-a,T-a,z,z,T-a,T)}}}}let s=new et;return s.setAttribute("position",new Ye(n,3)),s.setAttribute("uv",new Ye(t,2)),s.setIndex(r),s.computeVertexNormals(),s.boundingSphere=new $t(new oe,.16),s}var nv=`
  varying vec3 vN, vL, vW; varying vec2 vUv;
  uniform vec4 uPose;
  mat2 turn(float a){ float c=cos(a),s=sin(a); return mat2(c,s,-s,c); }
  void main(){
    float spread=uPose.x, lift=uPose.y, bend=uPose.z, recovery=uPose.w;
    vec3 p=position, n=normal;
    vL=p; vUv=uv;
    float hand=smoothstep(.037,.084,p.x);
    mat2 pitch=turn(.09+.30*recovery*hand-.14*lift+.94*(1.-spread));
    p.yz=pitch*p.yz; n.yz=pitch*n.yz;
    vec2 wrist=vec2(.052,-.008);
    mat2 sweep=turn(hand*(.28*recovery+.44*(1.-spread)));
    p.xz=wrist+sweep*(p.xz-wrist); n.xz=sweep*n.xz;
    mat2 flex=turn(hand*bend);
    p.xy=vec2(wrist.x,0.)+flex*(p.xy-vec2(wrist.x,0.)); n.xy=flex*n.xy;
    mat2 stroke=turn(.09+lift*.88);
    p.xy=stroke*p.xy; n.xy=stroke*n.xy;
    mat2 fold=turn(1.57*(1.-spread)-.04*spread);
    p.xz=fold*p.xz; n.xz=fold*n.xz;
    p*=mix(.57,1.,spread*(2.-spread));
    p.yz*=mix(vec2(.31,.75),vec2(1.),smoothstep(.02,.76,spread));
    vN=normalize(mat3(modelMatrix)*n);
    vec4 w=modelMatrix*vec4(p,1.);
    vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;
  }`;function av(){let e=new Mn(1,1,16,5),o=e.attributes.position,n=e.attributes.uv;for(let t=0;t<o.count;t++){let r=2*n.getX(t)-1,a=n.getY(t),s=.051+.009*Math.abs(r)-.002*Math.cos(8*Math.PI*r);o.setXYZ(t,r*(.011+.011*a),.004*r*r-.003*a*(1-a),a*s)}return e.computeVertexNormals(),e}function rv(){let e=[],o=[],n=[];for(let r of[-1,1])for(let a=0;a<=20;a++){let s=a/20,A=Math.sqrt(1-(2*s-1)**2)*(1.22-.71*s);for(let h=0;h<=10;h++){let d=h/5-1,p=-.032+.105*s,f=d*A*.68+.21-.24*s,i=Math.max(.035*Math.sqrt(Math.max(0,1-(p/.062)**2)),.028-.021*s*s)+.0048*A*(1-d*d);e.push(r*i*Math.cos(f),i*Math.sin(f),p),o.push(s,h/10);let u=o.length/2-1;a&&h&&n.push(u-12,u-1,u,u-12,u,u-11)}}let t=new et;return t.setAttribute("position",new Ye(e,3)),t.setAttribute("uv",new Ye(o,2)),t.setIndex(n),t.computeVertexNormals(),t}function sd({scene:e,camera:o,groundY:n,obstacles:t,visitsAllowed:r=()=>!0,still:a=!1,seed:s=Math.random()*1e9|0}){let A=s>>>0,h=()=>{A=A+1831565813>>>0;let ce=A;return ce=Math.imul(ce^ce>>>15,ce|1),ce^=ce+Math.imul(ce^ce>>>7,ce|61),((ce^ce>>>14)>>>0)/4294967296},d=(ce,le)=>ce+(le-ce)*h(),p="#f4b410",f="#ffe39b",i=new Vt,u=new Vt,c=new Vt,m=new Vt;i.add(u);let g=new ke(new Xi(1,28,20),$n(p,1,f));g.scale.set(.034,.034,.062),u.add(g),u.position.set(0,.05,0),c.position.set(0,.028,-.048),u.add(c);let B=new ke(new Xi(1,24,18),$n(p,2));B.scale.set(.028,.027,.03),c.add(B);let y=new ke(new Kc(.0095,.02,16),$n("#e9ab88",6));y.rotation.x=-Math.PI/2,y.position.set(0,-.003,-.036),c.add(y);let x=[];for(let ce of[-1,1]){let le=new ke(new Xi(.0063,18,14),$n("#0b0908",5));le.position.set(ce*.0205,.004,-.0148),c.add(le),x.push(le)}let b=new ke(rv(),$n(p,7));u.add(b);let w=ov(),v=$n(p,3),l=new Bt;v.uniforms.uPose={value:l},v.vertexShader=nv;let E=[-1,1].map(ce=>{let le=new ke(w,v);return le.position.set(ce*.016,.011,-.015),le.scale.x=ce,u.add(le),le});m.position.set(0,.008,.05),u.add(m),m.add(new ke(av(),$n("#111",4)));let I=$n("#a98478"),C=new _s(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),S=$n("#2a2220"),M=[-1,1].map(ce=>{let le=new ke(new _s(.0024,.0028,.032,6),I);le.position.set(ce*.012,.016,.002),i.add(le);for(let[xe,Qe]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let Le=new ke(C,I);Le.scale.set(1,1,Qe),Le.position.set(0,-.0145,0),Le.rotation.set(0,xe+ce*.08,0,"YXZ");let Ge=new ke(new Kc(.0011,.004,5).rotateX(-Math.PI/2-.35),S);Ge.position.set(0,-2e-4,-1),Ge.scale.set(1,1,1/Qe),Le.add(Ge),le.add(Le)}return le});i.scale.setScalar(Za),i.visible=!1,e.add(i);function Q(ce,le,xe=0){let Qe=le*ce,Le=It(-.28,.92,xe)*ce;l.set(ce,Qe,(-.13-.46*xe-.17*le)*ce,Le);for(let Ge of E)Ge.visible=ce>.002;b.scale.x=1-.32*It(.04,.61,ce),b.visible=ce<.65}let z=null,T=[],k=0;function D(ce){z={...ce,p:ce.c.clone()}}function R(ce,le){T=ce.map(xe=>xe.clone().setY(xe.y+L)),k=le}let L=(.0022-.0015)*Za+3e-4;function P(ce){let le=z.bins.reduce((Qe,Le)=>Math.abs(Le.a-ce)<Math.abs(Qe.a-ce)?Le:Qe,z.bins[0]),xe=Math.max(...z.bins.filter(Qe=>Math.abs(Qe.a-le.a)<=.07).map(Qe=>Qe.y));return z.c.clone().addScaledVector(z.along,le.a).addScaledVector(z.front,le.f).setY(xe+L)}let W=()=>{let ce=z.bins.map(le=>le.a);return[Math.min(...ce)+.15,Math.max(...ce)-.15]},N=0,V="away",H={},q=d(18,35),J=!1,X=new oe,ne=new oe,K=(ce,le,xe,Qe,Le)=>Le.set(0,0,0).addScaledVector(ce,(1-Qe)*(1-Qe)).addScaledVector(le,2*Qe*(1-Qe)).addScaledVector(xe,Qe*Qe),_=()=>Math.atan2(-z.front.x,-z.front.z);function F(ce,le,xe,Qe,Le){let Ge=le.clone().lerp(ce,.45);Ge.y=Math.max(le.y,ce.y)+1,V="in",H={t0:N,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:Le,from:ce.clone(),ctrl:Ge,spot:le,yaw:xe,where:Qe,crouch:Qe==="roof"?.22:0},i.visible=!0}function $(){if(!z)return!1;let[ce,le]=W(),xe=P(d(ce,le)),Qe=z.front.clone().applyAxisAngle(new oe(0,1,0),d(-1.2,1.2)),Le=xe.clone().addScaledVector(Qe,d(14,20));return Le.y+=d(3,6),F(Le,xe,_()+d(-.6,.6),"bench",d(2.6,3.4)),!0}function te(ce,le,xe){V="perch",H={t0:N,dur:xe==="roof"?d(120,240):d(9,16),spot:ce.clone(),yaw:le,where:xe,hop:null,nextAct:N+d(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function j(){let ce=T[Math.floor(h()*T.length)].clone();F(H.spot,ce,k+(h()<.5?0:Math.PI)+d(-.4,.4),"roof",d(2.4,3))}function O(){let ce=H.spot.clone().sub(o.position).setY(0).normalize().applyAxisAngle(new oe(0,1,0),d(-.8,.8)),le=H.spot.clone().addScaledVector(ce,d(24,32));le.y+=d(5,9);let xe=H.spot.clone().lerp(le,.35);xe.y=H.spot.y+.6,V="out",H={t0:N,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:d(2.8,3.6),from:H.spot.clone(),ctrl:xe,to:le,crouch:.22}}function U(ce){let le=ce/H.crouch;u.rotation.z=0;let Qe=Math.atan2(H.from.x-H.ctrl.x,H.from.z-H.ctrl.z)-H.fromYaw;i.rotation.y=H.fromYaw+Math.atan2(Math.sin(Qe),Math.cos(Qe))*It(0,1,le),i.position.copy(H.from);for(let Le of M)Le.visible=!0;i.position.y-=.02*Math.sin(le*Math.PI),u.rotation.set(.42-.35*le,0,0),c.rotation.set(-.38*(1-le),H.look*(1-le),H.tilt*(1-le)),m.rotation.set(-.05+.1*le,0,0),Q(.55*le,.65*le)}function G(ce,le,xe,Qe){let Le=(ce+.12)%.62,Ge=ce*Math.PI*2*5/.62+.82,be=It(0,.12,Le)*(1-It(.414,.55,Le)),qe=H.crouch?1-It(0,.065,ce):0,Se=Qe?It(.825,.91,le):0,Fe=Qe?It(.94,1,le):0,Z=(ce-.825*H.dur)*30,ge=Dn(Dn(Math.sin(Ge),.65,qe),.56+.43*Math.sin(Z),Se),Be=Dn(Math.cos(Ge),.43*Math.cos(Z),Se)*(1-qe),Oe=Dn(Dn(be,.55,qe),1,Se)*(1-Fe),Te=V==="visit"?It(.18,.235,le)*(1-It(.28,.335,le)):0;Q(Dn(Oe,.94,Te),Dn(ge,.21,Te),Be*(1-Te));let dt=.05*Math.sin(2*Math.PI*Le/.62-.78);if(i.position.y+=dt*(1-Se)*It(0,.1,ce),xe.lengthSq()>1e-10&&(i.rotation.y=Math.atan2(-xe.x,-xe.z)),Se){let Ct=H.yaw-i.rotation.y;i.rotation.y+=Math.atan2(Math.sin(Ct),Math.cos(Ct))*It(.845,.984,le)}let at=Dn(.05-.13*(1-be),.86-.44*Fe,Se);u.rotation.set(at,0,0),m.rotation.set(Dn(.05,.33-.38*Fe,Se),0,0),m.scale.x=1+.43*Se*(1-Fe);for(let Ct of M)Ct.visible=Qe&&le>.902;c.rotation.set((-.65+.27*Fe)*Se,0,0)}let re=7,ie=0,ae=new oe,fe=new oe,Ae=new oe;function ye(){let ce=ad(o,n,t,h()<.5?1:-1,d(.93,1.13));return ce?(V="visit",H={...ce,t0:N,dur:ce.length/d(4.7,5.7),dodge:0},i.visible=!0,!0):!1}function we(ce,le){let xe=Math.min(1,ce/H.dur),Qe=H.curve,Le=xe+.034*Math.sin(4*Math.PI*xe);Qe.getPointAt(Le,i.position),Qe.getPointAt(Math.max(0,Le-.018),ae),Qe.getPointAt(Math.min(1,Le+.018),fe),ne.subVectors(fe,ae).normalize(),ae.subVectors(i.position,ae).normalize(),fe.sub(i.position).normalize();let Ge=kt.clamp(2.3*(ae.z*fe.x-ae.x*fe.z),-.8,.8),be=Math.hypot(o.position.x-i.position.x,o.position.z-i.position.z),qe=(1-It(.9,2.3,be))*Math.max(0,o.position.y+1.7-i.position.y);H.dodge+=(Math.min(2.6,qe)-H.dodge)*(1-Math.exp(-le*9)),i.position.y+=H.dodge,G(ce,xe,ne,!1);let Se=Ge*It(0,.08,xe)*(1-It(.88,1,xe));u.rotation.z=Se,u.rotation.x+=Math.asin(kt.clamp(ne.y,-.65,.65))*.81,m.rotation.y=.27*Se,m.scale.x=1+.42*Math.abs(Se);let Fe=(1-It(3,6,be))*It(0,.7,ce);Ae.subVectors(o.position,i.position).normalize(),c.rotation.y=.76*Fe*(ne.z*Ae.x-ne.x*Ae.z),c.rotation.z=-Se*.71,c.rotation.x=-.22*ne.y+Fe*.33*Ae.y,i.scale.setScalar(Za*It(0,.075,xe)*(1-It(.9,1,xe))),xe>=1&&(i.visible=!1,i.scale.setScalar(Za),V="away",q=N+d(8,17),re=N+d(50,90))}function ve(ce){if(a||(N+=ce),a&&!J){i.visible=!1;return}if(V==="away"){if(!a&&z&&N>=re&&N>=ie&&r()&&(ie=N+3,ye())){we(0,0);return}!a&&N>=q&&!$()&&(q=N+10);return}let le=N-H.t0,xe=(le+.13*Math.sin(.83*le))%4.7,Qe=V==="perch"?It(2.33,2.4,xe)*(1-It(2.4,2.51,xe)):0;B.material.uniforms.uBlink.value=Qe;for(let Le of x)Le.scale.y=1-.85*Qe;if(V==="visit"){we(le,ce);return}if(V==="in"){if(le<H.crouch){U(le);return}let Le=Math.min(1,(le-H.crouch)/H.dur),Ge=1-Math.pow(1-Le,1.6);K(H.from,H.ctrl,H.spot,Ge,X),K(H.from,H.ctrl,H.spot,Math.min(1,Ge+.02),ne),ne.sub(X),i.position.copy(X),G(le-H.crouch,Le,ne,!0),Le>=1&&te(H.spot,H.yaw,H.where);return}if(V==="perch"){if(m.scale.x=1,M.forEach(Se=>{Se.visible=!0}),N>=H.nextAct){let Se=h();if(Se<.45)H.lookTo=d(-1,1);else if(Se<.62)H.tiltTo=d(-.45,.45);else if(Se<.85&&!H.hop)if(H.where==="bench"){let Fe=H.spot.clone().sub(z.c).dot(z.along)+d(.1,.22)*(h()<.5?-1:1),[Z,ge]=W();Fe>Z&&Fe<ge&&(H.hop={t0:N,from:H.spot.clone(),to:P(Fe),turn:h()<.3?Math.PI*(h()<.5?1:-1)*.5:0})}else H.hop={t0:N,from:H.spot.clone(),to:H.spot.clone(),turn:Math.PI*(h()<.5?1:-1)*d(.3,1)};else H.tailK=1;H.nextAct=N+d(.35,1.4)}H.look+=(H.lookTo-H.look)*Math.min(1,ce*14),H.tilt+=(H.tiltTo-H.tilt)*Math.min(1,ce*10),H.tailK=Math.max(0,H.tailK-ce*5);let Le=0,Ge=0;if(H.hop){let Se=(N-H.hop.t0)/.24;Se>=1?(H.spot.copy(H.hop.to),H.yaw+=H.hop.turn,H.hop=null):(i.position.lerpVectors(H.hop.from,H.hop.to,Se),Le=.05*Math.sin(Se*Math.PI),Ge=.35*Math.sin(Se*Math.PI),i.rotation.y=H.yaw+H.hop.turn*Se)}if(H.hop||(i.position.copy(H.spot),i.rotation.y=H.yaw),i.position.y+=Le,u.position.y=.05+.003*Math.sin(N*2.2),Q(Ge,.3*Ge),u.rotation.set(.42+.03*Math.sin(N*2.2),0,0),c.rotation.set(-.38+.05*Math.sin(N*1.3),H.look,H.tilt),m.rotation.set(-.05-.45*Math.sin(H.tailK*Math.PI),0,0),!H.hop){let Se=le%8.4,Fe=(dt,at)=>1-It(0,at,Math.abs(Se-dt)),Z=Fe(1.28,.19)+.81*Fe(1.69,.16),ge=It(1.9,2.24,Se)*(1-It(3.23,3.61,Se)),Be=Fe(5.28,.45),Oe=ge*(1-It(3,14,o.position.distanceTo(H.spot)));Ae.subVectors(o.position,i.position).normalize();let Te=Math.atan2(-Ae.x,-Ae.z)-H.yaw;u.rotation.x-=.91*Z,u.position.y-=.01*Z,c.rotation.x-=.36*Z,c.rotation.y=Dn(c.rotation.y,kt.clamp(Math.atan2(Math.sin(Te),Math.cos(Te)),-1,1),Oe),c.rotation.z+=.32*ge,m.rotation.x-=.31*Z,u.rotation.z=.095*Be*Math.sin(Se*41),Be&&Q(Be*(.27+.095*Math.sin(Se*38)),.44)}let be=o.position.distanceTo(H.spot)<(H.where==="roof"?9:3.2),qe=H.where==="roof"&&le>14&&N>re&&r()&&gl(o,n);!a&&!H.hop&&(le>H.dur||be||qe)&&(H.where==="bench"&&T.length?j():O());return}if(V==="out"){if(le<H.crouch){U(le);return}let Le=Math.min(1,(le-H.crouch)/H.dur),Ge=Math.pow(Le,1.3);K(H.from,H.ctrl,H.to,Ge,X),K(H.from,H.ctrl,H.to,Math.min(1,Ge+.02),ne),ne.sub(X),i.position.copy(X),G(le-H.crouch,Le,ne,!1),i.scale.setScalar(Za*Math.min(1,(1-Le)*6)),Le>=1&&(V="away",i.visible=!1,i.scale.setScalar(Za),q=N+d(45,110),ie=N+5)}}function Ce(ce="perch",le=0){if(J=!0,i.visible=!0,i.scale.setScalar(Za),ce==="visit")return ye()?(H.t0=N-le*H.dur,ve(0),!0):(i.visible=!1,V="away",!1);z&&(ce==="in"?($(),H.t0=N-le*H.dur):ce==="roof"&&T.length?(te(T[Math.floor(T.length/2)],k,"roof"),H.dur=1e9):ce==="toroof"?(te(P(0),_()-.5,"bench"),j(),H.t0=N-le*(H.dur+H.crouch)):(te(P(0),_()-.5,"bench"),H.dur=1e9),ve(0))}function Ee(ce){N+=ce,ve(0)}return{update:ve,show:Ce,step:Ee,setPerch:D,setRoof:R,root:i,get state(){return V},get where(){return V==="away"?void 0:H.where||H.kind},get roofSpots(){return T}}}var id=`



attribute float _tree_id;
uniform highp sampler2D uTreeTab; uniform float uTreeTabW;
vec4 treeRow(int k) { int i = int(_tree_id + 0.5) * 5 + k; int w = int(uTreeTabW); return texelFetch(uTreeTab, ivec2(i - (i / w) * w, i / w), 0); }
#define _broot (treeRow(0).xyz)
#define _bmeta (vec3(treeRow(0).w, treeRow(1).xy))
#define _sroot (vec3(treeRow(1).zw, treeRow(2).x))
#define _smeta (treeRow(2).yzw)
mat3 windRotation(vec2 bend,float angle) {
 float magnitude=length(bend);
 if(magnitude<1e-7)return mat3(1.0);
 vec3 axis=vec3(bend.y,0.0,-bend.x)/magnitude;
 float c=cos(angle),s=sin(angle),t=1.0-c;
 float x=axis.x,z=axis.z;
 return mat3(t*x*x+c,s*z,t*x*z,-s*z,c,s*x,t*x*z,-s*x,t*z*z+c);
}
mat3 branchRotation(vec3 meta,float gain) {
 float mode=meta.x*4.999;
 int i=int(floor(mode));
 vec2 bend=mix(uBranch[i],uBranch[i+1],fract(mode));
 float magnitude=length(bend)*gain;

 float angle=magnitude/sqrt(1.0+magnitude*magnitude/(.30*.30));
 return windRotation(bend,angle*meta.y*meta.z);
}
vec3 moveBranch(vec3 point) {
 point=_sroot+branchRotation(_smeta,.85)*(point-_sroot);
 return _broot+branchRotation(_bmeta,.55)*(point-_broot);
}
vec3 treeAnchor(vec3 point) {


 return _bmeta.z>.5?_broot:point;
}
mat3 trunkRotation(float y) {
 float height=max(uTreeH-.35,.5);
 float h=clamp((y-uTreeBase-.35)/height,0.0,1.0);
 return windRotation(uTrunk,2.0*length(uTrunk)/height*h);
}
vec3 moveTrunk(vec3 point,vec3 anchor) {
 float height=max(uTreeH-.35,.5);
 float h=clamp((anchor.y-uTreeBase-.35)/height,0.0,1.0);
 float angle=2.0*length(uTrunk)/height;
 vec3 shift=vec3(0.0);
 if(angle>.0001) {

   float arc=angle*h;
   float sideways=height*(2.0*sin(arc*.5)*sin(arc*.5))/angle;
   vec2 direction=normalize(uTrunk);
   shift=vec3(direction.x*sideways,height*(sin(arc)/angle-h),direction.y*sideways);
 }
 return anchor+shift+trunkRotation(anchor.y)*(point-anchor);
}
`;function E0(e,o){let[n,t]=o.transition,r=Math.max(0,Math.min(1,(e-n)/(t-n)));return e*(1-o.reduction*r*r*(3-2*r))}function sv(e,o,n){let t=n.originalGround,r=Math.max(0,Math.min(t.N-1,(e-t.x0)/t.cw-.5)),a=Math.max(0,Math.min(t.N-1,(o-t.z0)/t.ch-.5)),s=Math.min(t.N-2,Math.floor(r)),A=Math.min(t.N-2,Math.floor(a)),h=r-s,d=a-A,p=t.h[A*t.N+s],f=t.h[A*t.N+s+1],i=t.h[(A+1)*t.N+s],u=t.h[(A+1)*t.N+s+1];return(p+(f-p)*h)*(1-d)+(i+(u-i)*h)*d}function cd(e,o,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[a,s]of Object.entries(n.offsets)){let A=e.getObjectByName(a);if(!A)throw Error("Missing grounded landmark: "+a);let h=new o.Vector3(0,s,0);if(A.parent){let d=A.parent.matrixWorld.clone().invert();h.applyMatrix3(new o.Matrix3().setFromMatrix4(d))}A.position.add(h)}e.updateMatrixWorld(!0);let t=e.getObjectByName("WEB_island");if(!t)throw Error("Missing island");let r=new o.Vector3;t.traverse(a=>{if(!a.isMesh)return;let s=a.material.name==="WEB_island_mat",A=a.matrixWorld.clone().invert(),h=a.geometry.attributes.position;for(let d=0;d<h.count;d++){if(r.fromBufferAttribute(h,d).applyMatrix4(a.matrixWorld),s)r.y=E0(r.y,n);else{let p=sv(r.x,r.z,n);r.y+=E0(p,n)-p}r.applyMatrix4(A),h.setXYZ(d,r.x,r.y,r.z)}h.needsUpdate=!0,s&&a.geometry.computeVertexNormals(),a.geometry.computeBoundingBox(),a.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function ld(){let e=document.createElement("canvas");e.width=e.height=1152;let o=e.getContext("2d");o.scale(1.5,1.5);let n=366,t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(A,h,d,p,f,i){o.beginPath(),o.moveTo(A,h),o.lineTo(d,p),o.lineWidth=f,o.strokeStyle=i,o.stroke()}function a(A,h,d,p,f){let i=Math.hypot(d-A,p-h),u=(t()-.5)*f*.79;o.save(),o.translate(A,h),o.rotate(Math.atan2(p-h,d-A));let c=g=>u*4*g*(1-g),m=47+t()*24;for(let g of[-1,1]){let B=g<0?1.21:.85,y=f*(.84+.26*t()),x=v=>y*Math.pow(Math.sin(Math.PI*v),.69)*(1.19-.46*v);o.beginPath(),o.moveTo(0,0);for(let v=1;v<=20;v++){let l=v/20;o.lineTo(l*i,c(l)+g*x(l)*(v%2?.91+t()*.075:1))}o.quadraticCurveTo(i*.5,u*2,-1,0);let b=o.createLinearGradient(0,0,i,0),w=(v,l,E)=>"rgb("+m*B*v+","+m*B*l+","+m*B*E+")";b.addColorStop(0,w(1.34,1.96,1.05)),b.addColorStop(.56,w(1.9,2.36,1.09)),b.addColorStop(1,w(2.55,2.78,1.23)),o.fillStyle=b,o.fill(),o.save(),o.clip();for(let v=0;v<17;v++){let l=t()*.8,E=g*f*t()*.8;r(l*i,c(l)+E,(l+.25)*i,c(l+.25)+E+g*f*.4,.8+t()*5,v%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let v=1;v<5;v++){let l=v*.15;o.beginPath(),o.moveTo(l*i,c(l)),o.quadraticCurveTo((l+.073)*i,c(l)+g*x(l)*.65,(l+.26)*i,c(l+.26)+g*x(l+.26)),o.lineWidth=.93,o.strokeStyle=g>0?"#9cb85699":"#e1df8899",o.stroke()}o.restore()}o.beginPath(),o.moveTo(-1,0),o.quadraticCurveTo(i*.5,u*2,i*.88,c(.88)),o.strokeStyle="#c6ca6b",o.lineWidth=1.65,o.stroke(),o.restore()}for(let A=0;A<16;A++){o.save(),o.translate(A%4*192,Math.floor(A/4)*192);let h=(t()-.5)*29,d=A%3===0?2:3,p=f=>96+h*Math.sin((186-f)*.018);for(let f=186;f>83;f-=4)r(p(f),f,p(f-4),f-4,2.9,"#826533");for(let f=0;f<d;f++)for(let i of[-1,1]){let u=163-65*f/(d-1)-t()*16;a(p(u),u,96+i*(70+t()*14-10*f),u-18-t()*30-10*f,15+t()*8)}a(p(87),87,67+t()*58,7+t()*9,18+t()*8),o.restore()}let s=new ji(e);return s.anisotropy=2,s.flipY=!1,s.colorSpace=ko,s.userData.bled=!0,s}var bo=512,iv={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},cv=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],fd=e=>e-bo*Math.round(e/bo);function lv(e,o){let{ground:n,tones:t,knots:r,cracks:a,worn:s=0,bare:A}=iv[o],h=756,d=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,p=(u,c)=>u+(c-u)*d(),f=(u,c)=>{let m=c;for(let[g,B,y]of r){let x=fd(u-g)/(y*3.4),b=fd(c-B);m+=Math.sign(b||1)*y*1.05*Math.exp(-x*x)*Math.exp(-Math.abs(b)/(y*1.7))}return m},i=(u,c,m)=>{for(let g of[-bo,0,bo])for(let B of[-bo,0,bo])if(!(u.every(([y,x])=>y+g<-20||x+B<-20)||u.every(([y])=>y+g>bo+20)||u.every(([,y])=>y+B>bo+20))){e.beginPath(),u.forEach(([y,x],b)=>e.lineTo(y+g,x+B-c(b)/2));for(let y=u.length-1;y>=0;y--)e.lineTo(u[y][0]+g,u[y][1]+B+c(y)/2*m);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,bo,bo);for(let[u,c,m,g,B,y]of cv)for(let x=0;x<u;x++){let b=d()*bo,w=d()*bo,v=p(c,m),l=p(g,B),E=(d()-.5)*5,I=9;e.fillStyle=`rgba(${t[Math.floor(d()*t.length)]},${(y*p(.55,1)).toFixed(2)})`,i(Array.from({length:I+1},(C,S)=>{let M=b+(S/I-.5)*v;return[M,f(M,w+E*(S/I-.5))]}),C=>l*Math.sin(Math.PI*(.06+.88*C/I))**.6,1)}for(let u=0;u<s;u++){let c=d()*bo,m=d()*bo,g=p(40,120),B=p(3,14);for(let y=0;y<26;y++){let x=d()+d()-1,b=d()+d()-1,w=p(10,62)*(1-.5*Math.abs(b)),v=p(.5,1.7),l=c+x*g,E=m+b*B;e.fillStyle=`rgba(${A[Math.floor(d()*A.length)]},${p(.35,.8).toFixed(2)})`,i(Array.from({length:6},(I,C)=>[l+(C/5-.5)*w,E+(d()-.5)*.7]),I=>v*Math.sin(Math.PI*(.08+.84*I/5)),1)}}for(let[u,c,m]of r)for(let g=5;g>0;g--)e.fillStyle=g>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(u+g*.4,c,m*g*.22,m*g*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[u,c,m]of a){let g=0,B=26,y=Array.from({length:B+1},(b,w)=>{let v=u+(w/B-.5)*m;return d()<.34&&(g+=(d()-.5)*3.4),[v,f(v,c+g+(w/B-.5)*9)]}),x=y.map((b,w)=>Math.max(.35,Math.sin(Math.PI*w/B)*p(.8,2.5)));i(y,b=>x[b],1)}}var vl={};function Ad(e){if(vl[e])return vl[e];let o=document.createElement("canvas");o.width=o.height=bo,lv(o.getContext("2d"),e);let n=vl[e]=new ji(o);return n.name="painted "+e,n.wrapS=n.wrapT=F1,n.colorSpace=ko,n}var ud=`

float crownWhole(vec3 p){
  float tower=smoothstep(11.7,12.9,p.y);
  return clamp(mix(.17*(p.x-30.7)+.06*(p.y-10.4),.24*(p.x-32.7)+.15*(p.y-13.7),tower)-.34*(1.-smoothstep(6.8,8.2,p.y)),-.70,.50);
}
vec3 paintedCrown(vec3 p,float side,float clump,float r){
  vec2 xy=vec2(p.x+.4*p.z,p.y);
  vec4 stroke=texture2D(uGardenBrush,vec2(dot(xy,vec2(.83,-.55))*.085,dot(xy,vec2(.55,.83))*.36));
  float lit=.66*clump+.18*side+crownWhole(p)-.01+.66*(stroke.r-.5)+.16*(r-.5);

  vec4 dab=texture2D(uGardenBrush,vec2(dot(xy,vec2(.94,.34))*.21+.37*clump,dot(xy,vec2(-.34,.94))*.33));
  float turned=smoothstep(.42,.72,dab.g+.14*(r-.5)+.10*clump),cool=(1.-smoothstep(27.2,30.4,p.x+.35*max(p.y-11.,0.)))*(1.-smoothstep(-.2,.6,side));
  vec3 belly=mix(vec3(.0125,.0165,.0065),mix(vec3(.046,.058,.022),vec3(.040,.076,.062),cool),turned);
  vec3 c=mix(belly,vec3(.092,.107,.028),smoothstep(-.52,-.08,lit));
  c=mix(c,vec3(.285,.295,.052),smoothstep(-.06,.26,lit));
  return mix(c,vec3(.505,.462,.068),smoothstep(.28,.78,lit));
}
`;var xl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},yl=new Map,Us=(e,o)=>!!(e.attributes[o]||e.userData.treeRows&&o in xl);function dd(e,o){let n=e.attributes[o],t=e.userData.treeRows;if(n)return n;if(!t||!(o in xl))return null;let r=xl[o],{rows:a,ids:s}=t,A=(h,d)=>a[s.getX(h)*20+r+d];return{count:s.count,getX:h=>A(h,0),getY:h=>A(h,1),getZ:h=>A(h,2)}}function hd(e,o,n){if(yl.get(o)?.rows!==n){let r=Math.ceil(n.length/4/1024),a=new Float32Array(1024*r*4);a.set(n);let s=new Jo(a,1024,r,No,Va);s.magFilter=s.minFilter=qn,s.needsUpdate=!0,yl.set(o,{rows:n,uniforms:{uTreeTab:{value:s},uTreeTabW:{value:1024}}})}e.userData.treeTable=o,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var wl=e=>e.userData.treeRows?yl.get(e.userData.treeTable).uniforms:null;var Zn=[29.507,1.114,-3.097],md=6.75,El=[.96,.94,.87],bl=e=>{let o=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*o*o*(3-2*o)},fv=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function pd(e,o){let n=new DataView(o).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(o,4,n))),r=([f,i])=>new Uint8Array(o,4+n+f,i),a={count:t.count,levels:[]};fv.forEach(([f,i,,u],c)=>{let m=new Uint8Array(t.count*u);e.decodeVertexBuffer(m,t.count,u,r(t.streams[c])),a[f]=new i(m.buffer)});for(let f of t.levels){let i=new Uint8Array(f[2]*2);e.decodeIndexBuffer(i,f[2],2,r(f)),a.levels.push({index:new Uint16Array(i.buffer),error:f[3]})}let[s,A]=t.box,h=a.position,d=new Float32Array(t.count*3),p=new Float32Array(t.count);for(let f=0;f<t.count;f++){for(let i=0;i<3;i++)d[f*3+i]=s[i]+h[f*4+i]/65535*A[i];p[f]=h[f*4+3]/65535}return{...a,position:d,sky:p}}function gd(e,o,n){let t=new et,r=new Float32Array(o.count*2),a=new Uint8Array(o.count*4);for(let p=0;p<o.count;p++){let[f,i,u]=[o.position[p*3],o.position[p*3+1],o.position[p*3+2]],c=.095*(i-1.1)+.85*Math.max(0,i-5);r[p*2]=.62*(f-c)-.74*(u-.12*Math.max(0,i-5)),r[p*2+1]=.16*i;for(let m=0;m<3;m++)a[p*4+m]=Math.min(255,Math.round(El[m]*bl(i)*(.42+.62*o.sky[p])*255));a[p*4+3]=255}t.setAttribute("position",new Ie(o.position,3)),t.setAttribute("normal",new Ie(o.normal,4,!0)),t.setAttribute("uv",new Ie(r,2)),t.setAttribute("color",new Ie(a,4,!0)),t.setAttribute("_tree_id",new Ie(new Float32Array(o.count),1));let[s,A,h]=o.levels.map(p=>new Ie(p.index,1));t.setIndex(n?A:s),t.computeBoundingSphere(),t.boundingSphere.radius+=1;let d=new ke(t,e.material);return d.name="The foot of the tree",d.customDepthMaterial=e.customDepthMaterial,d.castShadow=d.receiveShadow=!0,Object.assign(d.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?A:s,far:h,on:"near"},castIndex:n?h:A}),d}var{sin:qs,cos:I0,min:S0,max:C0,abs:Sl,hypot:Ml,PI:vd,exp:Av,log:Uw,floor:b0,round:wd}=Math,Ql=(e,o=0,n=1)=>S0(n,C0(o,e)),jr=(e,o,n)=>e+(o-e)*n,Bl=1/2048,Il=[8,12],xd=[.4,.6],uv=e=>()=>{e=e+1831565813|0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296},Vs=(e,o)=>[e[1]*o[2]-e[2]*o[1],e[2]*o[0]-e[0]*o[2],e[0]*o[1]-e[1]*o[0]],Cl=(e,o)=>e[0]*o[0]+e[1]*o[1]+e[2]*o[2],ea=e=>{let o=Ml(e[0],e[1],e[2])||1;return[e[0]/o,e[1]/o,e[2]/o]};function Ed(e,o){let n=new DataView(o).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(o,4,n))),r=new Uint8Array(t.points*8),a=new Uint8Array(t.chains*8);e.decodeVertexBuffer(r,t.points,8,new Uint8Array(o,4+n,t.a)),e.decodeVertexBuffer(a,t.chains,8,new Uint8Array(o,4+n+t.a,t.b));let s=new Int16Array(r.buffer),A=new Uint16Array(a.buffer),h=[],d=0;for(let p=0;p<t.chains;p++){let f=[];for(let i=0;i<A[p*4];i++,d++)f.push([s[d*4]*Bl+Zn[0]+1.5,s[d*4+1]*Bl+Zn[1]+9,s[d*4+2]*Bl+Zn[2],.001*Av(s[d*4+3]/4096)]);h.push({P:f,row:A[p*4+1],leafy:A[p*4+2]===1,lobe:A[p*4+3]})}return{lobes:t.lobes,rows:t.rows,chains:h}}var B0=ea([.84,.242,.485]);function dv(e,o,n,t){let r=uv(n*7919+17),a=e.P,s=a.length,A=a[s-1],h=Il[0]+b0(r()*(Il[1]-Il[0]+1)),d=ea([(A[0]-o[0])/o[3]**2,(A[1]-o[1])/o[4]**2,(A[2]-o[2])/o[5]**2]),p=r()*6.28;for(let f=0;f<h;f++){let i=f===h-1,u=i?1:jr(.3,1,(f+.3+.5*r())/h),c=S0(u*(s-1),s-1.001),m=b0(c),g=a[m],B=a[m+1],y=[0,1,2].map(M=>jr(g[M],B[M],c-m)),x=ea([B[0]-g[0],B[1]-g[1],B[2]-g[2]]),b=ea(Vs(x,Sl(x[1])<.9?[0,1,0]:[1,0,0])),w=Vs(b,x),v=p+f*2.39996,l=i?.15:jr(1.15,.7,u),E=ea([0,1,2].map(M=>x[M]*.9+(b[M]*I0(v)+w[M]*qs(v))*l+d[M]*.55+(M===1?-.22:0)+(r()-.5)*.25)),I=[0,1,2].map(M=>d[M]*.62+B0[M]*.3+(M===1?.62:0)+(r()-.5)*.85),C=Cl(I,E),S=ea(I.map((M,Q)=>M-E[Q]*C));t({at:y,axis:E,normal:S,long:jr(xd[0],xd[1],r())*(i?1.08:1),cell:b0(r()*16),seed:r(),bend:jr(.1,.42,r()),fold:jr(.1,.34,r()),out:d})}}var hv=.58,yd=ea([B0[0],B0[1]+.75,B0[2]]),mv=(e,o)=>{let n=9;for(let t of o)n=S0(n,Ml((e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]));return Ql((.9-n)/.34)},pv=(e,o,n)=>{let t=[(e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]],r=n?[0,1,2].map(a=>(e[a]-n[a])/hv):[0,0,0];return Ql(Cl(t,yd)*.52+Cl(r,yd)*.86,-1,1)},gv=[[0,14,13],[2,1,12],[4,3,11],[6,5,10],[7,8,9]],vv=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0];function xv({chains:e,lobes:o,rows:n},t=1){let r=[];e.forEach((u,c)=>{u.leafy&&dv(u,o[u.lobe],c,m=>{m.seed<=t&&r.push({...m,row:u.row,lobe:o[u.lobe]})})});let a=new Map;for(let u of r){let c=a.get(u.row)||[0,0,0,0];for(let m=0;m<3;m++)c[m]+=u.at[m];c[3]++,a.set(u.row,c)}for(let u of a.values())for(let c=0;c<3;c++)u[c]/=u[3];let s=r.length,A=new Float32Array(s*45),h=new Int8Array(s*60),d=new Uint16Array(s*30),p=new Uint16Array(s*15),f=new Uint32Array(s*48),i=new Float32Array((n.length+s)*20);return n.forEach((u,c)=>i.set(u,c*20)),r.forEach((u,c)=>{let{at:m,axis:g,normal:B,long:y,cell:x,bend:b,fold:w}=u,v=Vs(g,B),l=n.length+c,E=l*20;i.set(n[u.row],E),i.set(m,E+12),i.set(g,E+15),i[E+18]=u.seed,i[E+19]=C0(-1,pv(m,u.lobe,a.get(u.row))-.95*mv(m,o));let I=y*.46,C=x%4/4,S=b0(x/4)/4;for(let M=0;M<5;M++){let Q=M/4,z=b*Q,T=I0(z),k=qs(z),D=I*(1-.12*Q);for(let R=0;R<3;R++){let L=c*15+gv[M][R],P=R-1,W=Sl(P)*w;for(let N=0;N<3;N++)A[L*3+N]=m[N]+y*Q*(g[N]*T-B[N]*k*.55)+v[N]*P*D*I0(w)+B[N]*W*D*.8,h[L*4+N]=wd(Ql((B[N]*T+g[N]*k)*.92-v[N]*P*w,-1,1)*127);d[L*2]=(C+.004+.121*R)*65535,d[L*2+1]=(S+.246-.242*Q)*65535,p[L]=l}}for(let M=0;M<48;M++)f[c*48+M]=c*15+vv[M]}),{n:s,position:A,normal:h,uv:d,id:p,index:f,table:i}}function yv({chains:e},o=!1){let n=[],t=[],r=[],a=[],s=[],A=[],h=[],d=[],p=0;for(let f of e){let i=f.P[0][3],u=o?i>.1?9:i>.045?6:i>.016?4:3:i>.1?14:i>.045?9:i>.016?6:3,c=o&&f.leafy?[f.P[0],f.P.at(-1)]:f.P,m=c.length,g=null,B=0;for(let y=0;y<m;y++){let x=c[C0(0,y-1)],b=c[S0(m-1,y+1)],w=ea([b[0]-x[0],b[1]-x[1],b[2]-x[2]]);g||(g=Sl(w[1])<.9?[0,1,0]:[1,0,0]);let v=ea(Vs(w,g)),l=Vs(v,w);g=l,y&&(B+=Ml(c[y][0]-c[y-1][0],c[y][1]-c[y-1][1],c[y][2]-c[y-1][2]));for(let E=0;E<=u;E++){let I=E/u*2*vd,C=I0(I),S=qs(I),M=c[y][3]*(i>.045?1+.07*qs(3*I+B*1.7)+.05*qs(5*I-B*2.3):1);for(let Q=0;Q<3;Q++){let z=v[Q]*C+l[Q]*S;n.push(c[y][Q]+z*M),t.push(wd(z*127))}t.push(0),r.push(E/u*2*vd*C0(.05,i)*.97,B*.16),a.push(f.row),s.push(c[y][3]),A.push(36+C*i,9.6+B*1.05+f.row*1.3,S*i)}if(y)for(let E=0;E<u;E++){let I=p+(y-1)*(u+1)+E,C=I+u+1,S=[I,I+1,C,C,I+1,C+1];h.push(...S),i>.02&&d.push(...S)}}p+=m*(u+1)}return{position:Float32Array.from(n),normal:Int8Array.from(t),uv:Float32Array.from(r),id:Uint16Array.from(a),girth:Float32Array.from(s),grain:Float32Array.from(A),near:Uint32Array.from(h),far:Uint32Array.from(d)}}function bd(e,{keep:o,phone:n}){let t=xv(e,o),r=yv(e,n),a=new et,s=new et,A=(h,d,p,f,i=!1)=>h.setAttribute(d,new Ie(p,f,i));A(a,"position",r.position,3),A(a,"normal",r.normal,4,!0),A(a,"uv",r.uv,2),A(a,"_tree_id",r.id,1),A(a,"_girth",r.girth,1),A(a,"color",Uint8Array.from({length:r.girth.length*4},(h,d)=>d%4===3?255:El[d%4]*255*bl(r.position[(d>>2)*3+1])),4,!0),A(a,"_grain",r.grain,3),a.setIndex(new Ie(r.near,1)),A(s,"position",t.position,3),A(s,"normal",t.normal,4,!0),A(s,"uv",t.uv,2,!0),A(s,"_tree_id",t.id,1),s.setIndex(new Ie(t.index,1));for(let h of[a,s])hd(h,"crown",t.table),h.computeBoundingBox(),h.computeBoundingSphere();return{wood:a,leaf:s,far:new Ie(r.far,1),box:new lt(new oe(...Zn)).union(a.boundingBox).union(s.boundingBox),sprays:t.n}}var Kt={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},Bo={creel:{f:-.05,r:-(Kt.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},Rl=(e,o,n)=>Math.max(o,Math.min(n,e));function Bd(e,o,n,t,r,a,s=.09){let A=Math.cos(t),h=Math.sin(t),d=[];for(let[m,g]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let B=m*a/2,y=g*r/2;d.push({lf:B,lr:y,g:e(o+B*A-y*h,n+B*h+y*A)})}let p=(d[1].g+d[2].g-(d[0].g+d[3].g))/(2*a),f=(d[2].g+d[3].g-(d[0].g+d[1].g))/(2*r),i=Rl(Math.atan(p),-s,s),u=Rl(Math.atan(f),-s,s),c=-1/0;for(let m of d)c=Math.max(c,m.g-(m.lf*Math.tan(i)+m.lr*Math.tan(u)));return{f:o,r:n,y:c,yaw:t,tiltF:i,tiltR:u}}function Id(e,o=.02){let n=Kt.log,t={},r=(f,i)=>{let u=-1/0;for(let c=0;c<=8;c++){let m=f+(i-f)*c/8;u=Math.max(u,e(0,m))}return u},a=r(-n.len/2,0),s=r(0,n.len/2),A=a+n.axisUp-n.sink,h=s+n.axisUp-n.sink,d=Math.atan2(h-A,n.len/2),p=(A+h)/2;t.log={f:0,r:0,y:p-n.axisUp,pitch:d,axisY:p},t.seat={f:0,r:0,y:p+n.r},t.creel=Bd(e,Bo.creel.f,Bo.creel.r,Bo.creel.yaw,Kt.creel.w,Kt.creel.d),t.kit=Bd(e,Bo.kit.f,Bo.kit.r,Bo.kit.yaw,Kt.kit.w,Kt.kit.d);{let f=Kt.net,i=-(n.len/2-f.hoop/2+.13),u=n.r+f.handleR,c=f.rests,m=Math.hypot(c,u),g=c,B=e(-g,i),y=p-B;for(let v=0;v<6;v++)g=Math.sqrt(Math.max(.01,m*m-y*y)),B=e(-g,i),y=p-B;let x=Math.atan2(y,g),b=Math.asin(Rl(u/m,-1,1)),w=x+b;t.net={butt:{f:-g,r:i,y:B},up:w,toward:1,hoop:f.hoop,handle:f.handle,reach:c,contact:{f:-g+c*Math.cos(w),y:B+c*Math.sin(w)}}}{let f=Kt.rod,i=.62,u={f:.35,r:i},c={f:1.4,r:i+.28},m=e(u.f,u.r),g=e(c.f,c.r),B={f:u.f-.05,r:u.r-.01,y:m+f.butt},y={f:c.f,r:c.r,y:g+f.rest},x=Math.hypot(y.f-B.f,y.r-B.r),b=y.y-B.y,w=Math.atan2(b,x),v=Math.atan2(y.r-B.r,y.f-B.f),l=Math.hypot(x,b)/f.len,E=C=>{let S=C*f.len,M=Math.max(0,C-l),Q=.06*M*M/(1-l)**2;return{f:B.f+Math.cos(w)*Math.cos(v)*S,r:B.r+Math.cos(w)*Math.sin(v)*S,y:B.y+Math.sin(w)*S-Q}};t.rod={butt:B,pitch:w,az:v,atRest:l,len:f.len,at:E,tip:E(1)},t.rests=[u,c].map((C,S)=>{let M=Math.hypot(C.f-B.f,C.r-B.r)/Math.cos(w)/f.len,Q=E(M),z=S?g:m;return{f:Q.f,r:Q.r,g:z,u:M,h:Q.y-z-(S?.0105:.0155)}});let I=t.rod.tip;t.float={f:I.f,r:I.r,y:I.y-f.hang},t.line={pts:[I,{f:I.f,r:I.r,y:t.float.y+.14}]}}return t}var{sin:Dt,cos:_n,PI:js,min:Js,max:R0,abs:wv,exp:k0,hypot:Ev}=Math,er=js*2,kl=(e,o,n)=>e+(o-e)*n,Q0=(e,o,n)=>{let t=Js(1,R0(0,(n-e)/(o-e)));return t*t*(3-2*t)},Tl=e=>e-er*Math.round(e/er),Cd=0,Sd=1,M0=2,Ks=8,Ys=9,Dl=10,Zo=Kt.log.len/2,bv=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],Jr={x:-.21,long:.22,wide:.56},$o={x:-.43,a:.98,r:.044,out:.036},Bv=(e,o)=>k0(-(((e-Jr.x)/Jr.long)**4)-(o/Jr.wide)**4);function zn(e,o){o=Tl(o);let n=R0(0,e),t=Js(Zo-e,Zo+e),r=R0(0,-_n(o)),a=Bv(e,o),s=Kt.log.r+.01*n+.055*n*n+.026*r*r-.01*Q0(-.35,-.72,e);for(let[h,d,p]of bv)s+=d*Q0(.2,.76,e)**1.35*k0(-((Tl(o-h)/p)**2));s+=.011*_n(o-.8)*(1-2.1*(e/Zo)**2),s+=(1-a)*(.0048*Dt(3*o+1.3+e*2.1)+.0036*Dt(5*o-e*3.4)+.0042*Dt(11*o+1.8*Dt(e*5.1+o)+e*2.3)*(.55+.45*Dt(e*6.3+o*3)))-.0065*a;let A=Ev((e-$o.x)*.9,Tl(o-$o.a)*Kt.log.r)/.1;return s+=.03*k0(-A*A),s-.009*Q0(.022,0,t)}var Iv=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function Md(e,o,n){let t=n?38:8,r=n?64:16;e.id=0,e.net(t,r,(a,s)=>{let A=2*s-1,h=Zo*(n?Math.sign(A)*(1-(1-wv(A))**1.25):A),d=js-a*er;e.put(o(h,d,zn(h,d)),h,d,Cd)});for(let a of[-1,1])e.id=a<0?0:1,e.net(n?3:1,n?64:16,(s,A)=>{let h=s*er*a-js,d=zn(a*Zo,h)*A;e.put(o(a*(Zo+.003*(1-A*A)),h,d),A,h,Sd)});{let a=n?16:6,s=zn($o.x,$o.a)-.04,A=new oe(...o($o.x,$o.a,s)),h=new oe(...o($o.x-.03,$o.a-.1,s+.1)).sub(A).normalize(),d=.04+$o.out;e.id=2,e.turned(A.toArray(),h.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[d-.005,$o.r],[d,$o.r-.004]],Cd,a,i=>1+.05*Dt(3*i+1)+.03*Dt(5*i)),e.id=3;let[p,f]=Cv(h);e.net(n?2:1,a,(i,u)=>{let c=i*er,m=($o.r-.004)*u*(1+.05*Dt(3*c+1)+.03*Dt(5*c)),g=A.clone().addScaledVector(h,d+.002*(1-u)).addScaledVector(p,_n(c)*m).addScaledVector(f,Dt(c)*m);e.put(g.toArray(),u,c,Sd+.5)})}n&&Iv.forEach(([a,s,A,h,d],p)=>{e.id=p;let f=5,i=20,u=g=>1+.13*Dt(3*g+p*2.1)+.09*Dt(5*g+p)+.05*Dt(8*g+p*1.7),c=(g,B)=>{let y=B*u(g),x=R0(-Zo+.004,Js(Zo-.004,a+A*y*_n(g))),b=s+h*y*Dt(g),w=d*(1-B**2.4)*(.8+.12*Dt(x*61+p)+.12*Dt(b*15+x*23))-.004*B**4;return[x,b,w]};e.net(f,i,(g,B)=>{let[y,x,b]=c(-g*er,B);e.put(o(y,x,zn(y,x)+b),1-B,ho(p*7.7+g*i),M0)});let m=Math.round(20+200*A);for(let g=0;g<m;g++){let B=(g+.6*ho(g+p*31))/m*er,y=.72+.26*ho(g*3.1+p),[x,b,w]=c(B,y),v=zn(x,b)+w,l=.013+.014*ho(g*5.3+p*3),E=.0034+.0022*ho(g*9.1),I=new oe(...o(x,b,v-.002)),C=new oe(...o(x,b,v+.01)).sub(I).normalize(),S=new oe(...o(x+.012*_n(B),b+.05*Dt(B),v)).sub(I).normalize(),M=C.clone().cross(S).normalize(),Q=I.clone().addScaledVector(S,l*.78).addScaledVector(C,l*.55);Q.y-=l*.3;let z=e.count;e.put(I.clone().addScaledVector(M,E).toArray(),.3,ho(g),M0+.5),e.put(I.clone().addScaledVector(M,-E).toArray(),.3,ho(g),M0+.5),e.put(Q.toArray(),.95,ho(g),M0+.5),e.index.push(z,z+1,z+2)}})}var Cv=e=>{let o=new oe(0,0,1).addScaledVector(e,-e.z).normalize();return[o,new oe().crossVectors(e,o)]};function Qd(e,o,n){for(let r=0;r<7;r++){let a=-.55+2.7*(r/6)+.2*(ho(r)-.5),s=.13+.08*ho(r*3+1),A=.15+.07*ho(r*5+2),h=[_n(a),Dt(a)],d=10,p=i=>{let u=o[0]+h[0]*s*i,c=o[1]+h[1]*s*i;return new oe(u,n(o[0],o[1])-.01+A*(1.62*i-1.02*i*i),c)};e.id=r;let f=new oe(-h[1],0,h[0]);for(let i of[-1,1])for(let u=1;u<=d;u++){let c=.1+.88*u/d,m=p(c),g=p(Js(1,c+.085)).sub(m),B=.056*Dt(js*Js(1,.18+.82*c))**.7+.004,y=e.count,x=m.clone().addScaledVector(f,i*B).addScaledVector(g,.9);x.y-=B*.3;let b=.5+.5*ho(u+r*11);e.put(m.toArray(),c,b*.55,Ys),e.put(m.clone().add(g).toArray(),c,b*.7,Ys),e.put(x.toArray(),c,b,Ys),i<0?e.index.push(y,y+1,y+2):e.index.push(y+1,y,y+2)}}}function Rd(e,o,n){o.forEach(([t,r,a,s,A,h],d)=>{for(let p=0;p<h;p++){let f=v=>ho(d*17.3+p*5.9+v),i=t+.05*(f(1)-.5),u=r+.05*(f(2)-.5),c=Math.atan2(s,a)+2.3*(f(3)-.5),m=A*1.3*(.5+.62*f(4)),g=m*(.22+.55*f(5)),B=.0044+.0034*f(6),y=c+1.57+.8*(f(7)-.5),x=n(i,u)-.008,b=e.count,w=(v,l,E,I)=>e.put([i+_n(c)*g*v+_n(y)*B*E*I,x+m*l,u+Dt(c)*g*v+Dt(y)*B*E*I],l,f(8),Dl);e.id=d+p;for(let[v,l,E]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let I of[-1,1])w(v,l,E,I);w(1,1-.12*f(9),0,1),e.index.push(b,b+1,b+2,b+1,b+3,b+2,b+2,b+3,b+4,b+3,b+5,b+4,b+4,b+5,b+6)}})}function kd(e,o,n){let t=new oe(-Dt(o.rod.az),0,_n(o.rod.az)),r=n?8:4;o.rests.forEach((a,s)=>{let A=new oe(a.f,a.g+a.h,a.r),h=s?[-.055,.035]:[-.02,.03],d=a.h+.1,p=s?1:1.25,f=n?s?9:5:2,i=Array.from({length:f+1},(c,m)=>{let g=m/f,B=1-g,y=Dt(js*g)*d*.03;return[A.x+h[0]*B+y*Dt(g*6+s*2),A.y-.01-d*B,A.z+h[1]*B+y*_n(g*5+s)]}),u=c=>1+(n?.16*k0(-(((c-.46)/.05)**2))+.22*Q0(.86,1,c):0);e.id=10+s,e.cord(i,c=>kl(.0148,.0112,c)*u(c),Ks,r);for(let[c,m,g]of[[-1,s?.105:.058,1],[1,s?.072:.074,1.12]]){let B=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*m],[.03+.012*m*8,m]].map(([b,w])=>{let v=A.clone().addScaledVector(t,c*b*g*p);return v.y+=w,v.toArray()});e.id=12+s*2+(c>0?1:0),e.cord(n?B:[B[0],B[2],B[4]],b=>kl(.0104,.0064,b),Ks,r);let y=new oe(...B[4]),x=y.clone().sub(new oe(...B[3])).normalize();n&&e.turned(y.toArray(),x.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],Ks+.5,r)}if(s&&n){let m=new oe(...i[5]);e.id=17,e.cord([m.toArray(),[m.x-.012,m.y+.013,m.z-.016],[m.x-.02,m.y+.03,m.z-.025]],g=>kl(.0075,.005,g),Ks,6),e.turned([m.x-.02,m.y+.03,m.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],Ks+.5,6)}})}var Td=`

float cwBark(vec2 q) {
  float broad = abs(cwNoise(q * vec2(5.2, 33.) + 9.) - .5) * 2., fine = abs(cwNoise(q * vec2(15., 71.) + 31.) - .5) * 2.;
  return .70 * smoothstep(.03, .40, broad) + .30 * smoothstep(0., .40, fine); }
vec3 cwOak(vec2 q, vec2 sun, float px, float near) {
  float slow = cwNoise(q * vec2(3.1, 5.) + 3.), dab = cwNoise(q * vec2(9., 54.) + 17.); vec2 w = q + vec2(0., .022 * (slow - .5));
  float h = cwBark(w), soft = 4. * px, cleft = 1. - smoothstep(.12 - soft, .56 + soft, h), rise = h - cwBark(w + sun * .0080);
  vec3 c = mix(vec3(.150, .098, .068), vec3(.268, .192, .130), smoothstep(.50, .96, h)); c *= mix(vec3(.88, .95, 1.10), vec3(1.10, 1.02, .90), smoothstep(.25, .75, slow)) * (.86 + .28 * dab);
  c = mix(c, vec3(.062, .038, .034), cleft * .92);
  c += vec3(.240, .165, .085) * clamp(rise * 1.3, 0., .8) * mix(.35, 1., near); return c * (1. + .80 * clamp(rise, -.5, 0.)); }
vec3 cwMoss(vec3 p, vec3 n, float up, float r, float tip, float near) {
  float tuft = cwNoise(vec2(p.x + p.y * .8, p.z - p.y * .5) * 120.), bed = cwNoise(vec2(p.x - p.y, p.z) * 27.), fine = mix(.5, cwNoise(vec2(p.x + p.y * .6, p.z + p.y * .7) * 330.), near);
  float t = .10 + .42 * smoothstep(-.2, .95, n.y) + .20 * up + .55 * (tuft - .5) * mix(.5, 1., near) + .34 * (bed - .5) + .22 * (fine - .5) + tip * (.26 + .18 * r);
  return mix(mix(vec3(.052, .076, .020), vec3(.158, .204, .046), smoothstep(0., .45, t)), vec3(.370, .400, .092), smoothstep(.42, .95, t)); }
vec3 cwLog(vec3 p, vec3 n, vec4 m, float kind, float part, float id, float px, float near) {
  vec3 c; float belly = smoothstep(-.85, .55, n.y);
  if (kind < .5) {
    bool stub = id > 1.5; float x = stub ? m.y + 3. : m.x, a = stub ? m.x * 1.2 : m.y; vec2 q = vec2(x, a * .250), sun = normalize(vec2(.485, .84 * cos(a) - .242 * sin(a)));
    c = cwOak(q, stub ? vec2(0., 1.) : sun, px, near);
    if (!stub) {
      float ragged = cwNoise(q * vec2(16., 40.) + 5.), dx = (x - (${Jr.x.toFixed(3)})) / ${Jr.long.toFixed(3)}, da = a / ${Jr.wide.toFixed(3)};

      float damp = smoothstep(.25, -.75, n.x) * smoothstep(-.75, .25, n.y) + .55 * smoothstep(.62, .74, abs(x)); c = mix(c, vec3(.150, .178, .048), .50 * damp * smoothstep(.40, .72, cwNoise(q * vec2(7., 13.) + 11.) + .16 * (ragged - .5)));

      float rub = 1. - smoothstep(.12, 1.25, pow(dx * dx + da * da, 1.5) + .75 * (ragged - .5) + .35 * (cwBark(q) - .8)), grain = cwNoise(q * vec2(4., 88.)); vec3 wood = mix(vec3(.330, .208, .116), vec3(.560, .395, .228), .25 + .45 * grain + .35 * smoothstep(.55, 1., n.y)); c = mix(c, wood, rub * .86);

      float beside = min(abs(x + .100), abs(x - .522)); c *= 1. - .34 * (1. - smoothstep(0., .030, beside)) * smoothstep(-.75, -.35, n.y);
      c *= 1. - .35 * smoothstep(${(Zo-.012).toFixed(3)}, ${Zo.toFixed(3)}, abs(x));
    }
  } else if (kind < 1.5) {
    bool stub = part > .25; float R = stub ? .034 : .262, rr = m.x, a = m.y; vec2 w = rr * R * vec2(sin(a), cos(a)), q = w - vec2(.10, .07) * R * (1. - rr); float r = length(q) / R, t = atan(q.y, q.x), many = stub ? 5. : 15.;
    float wave = r + .020 * sin(3. * t + 1.) * r + .030 * (cwNoise(w * 13. / R * .262) - .5), turns = wave * many + .7 * cwNoise(vec2(wave * 9., 1.));
    c = mix(vec3(.390, .232, .112), vec3(.660, .480, .280), smoothstep(.08, .84, r)); float line = .5 + .5 * sin(6.2832 * turns); c *= 1. - .27 * line * line * (1. - smoothstep(.30, .95, fwidth(turns)));
    c *= .87 + .26 * cwNoise(w * vec2(9., 31.)); c = mix(c, vec3(.560, .500, .400), .26 * smoothstep(.35, .8, cwNoise(w * 11. + id * 5.)));
    for (int k = 0; k < 4; k++) { float f = float(k), at_ = 1.571 * (f + .8 * cwHash(vec2(f, id + 1.))), off = abs(mod(t - at_ + 3.1416 + .10 * (cwNoise(vec2(r * 7., f + id * 9.)) - .5), 6.2832) - 3.1416) * r * R, reach = .22 + .50 * cwHash(vec2(f, id + 7.)), wide = .0036 * smoothstep(reach, 1.05, r); c *= 1. - .74 * (1. - smoothstep(wide, wide + .0008 + px, off)) * step(.0002, wide); }
    float rind = rr + .012 * sin(a * 11. + 2. * sin(a * 3.)) + .010 * sin(a * 23.); float bark = smoothstep(.905 - px * 3., .915 + px * 3., rind), quick = smoothstep(.86, .905, rind) * (1. - bark);
    c = mix(c, vec3(.300, .178, .090), quick * .75); return mix(c, mix(vec3(.130, .082, .058), vec3(.330, .236, .155), smoothstep(.93, 1., rind) * cwNoise(vec2(a * 9., rr * 60.))), bark) * mix(.72, 1.06, smoothstep(-1., .7, cos(a) * rr));
  } else if (kind < 2.5) return cwMoss(p, n, m.x, m.y, part * 2. * m.x, near) * mix(.62, 1., belly);
  else if (kind < 8.5) {
    if (part > .25) return vec3(.640, .470, .280) * (.82 + .30 * cwNoise(vec2(m.y * 900., m.x * 9.)));
    float ring = cwNoise(vec2(m.y * 60. + id * 9., m.x * 2.)), long_ = cwNoise(vec2(m.y * 9. + id * 3., m.x * 15.)); c = mix(vec3(.120, .076, .052), vec3(.290, .204, .134), .30 + .75 * (long_ - .2)); c *= 1. - .30 * smoothstep(.62, .80, ring); c = mix(c, vec3(.190, .215, .070), .55 * smoothstep(.62, .80, cwNoise(vec2(m.y * 14. + id, m.x * 3.))));
    c *= mix(.62, 1.12, smoothstep(-.5, .9, .5 * n.y + .8 * n.x)); return c;
  } else if (kind > 9.5) {
    return mix(mix(vec3(.070, .135, .022), vec3(.265, .375, .054), smoothstep(.02, .55, m.x)), mix(vec3(.440, .520, .092), vec3(.620, .585, .115), m.y), smoothstep(.45, 1., m.x) * .85);
  } else { c = mix(vec3(.130, .205, .042), vec3(.420, .520, .112), m.y * .8 + .28 * m.x * m.y); return c * (.62 + .48 * smoothstep(0., .45, m.x)); }
  return c * mix(vec3(.50, .58, .66), vec3(1.10, 1.03, .92), belly);
}
`;var{sin:Ra,cos:zl,tan:Sv,max:Fl,min:_l,abs:Ll,hypot:Mv,atan2:Qv}=Math,Rv=(e,o,n)=>{let t=_l(1,Fl(0,(n-e)/(o-e)));return t*t*(3-2*t)},mo={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},Dd=(e,o)=>{let n=0;for(let t of[-.034,0,.034])for(let r of[-.15,0,.15])n=Fl(n,zn(e+t,o+r)-.1*Ll(t)-.012*Ll(r));return n};function Hl(e,o,n){let t=(n-.5)*2*mo.half+.03*zl(o*9),r=Ll(t),a=Math.sign(t),s=mo.from+mo.wide*o+.012*Ra(n*5.2+o*3)*(1-.4*o),A=_l(o,1-o)<.004||_l(n,1-n)<.004?-.0055:0,h=o*6.2832,d=a>0?1.1:3.4,p=Rv(.75,1.95,r),f=(.0022+.0165*p)*(.62*Ra(h*3.35+d+.7*Ra(h*1.3+d))+.38*Ra(h*6.2+d*2+1.1*n)),i=.0046*Ra(h*1.6+t*2.1)*Ra(h*.9-t*1.7+1),u=.0105+.0125*p+f+i+A,c,m;if(r<=mo.turn){let g=Dd(s,t)+u;c=g*Ra(t),m=g*zl(t)}else{let g=Dd(s,a*mo.turn),B=(r-mo.turn)*mo.down;c=a*g*Ra(mo.turn)+a*u*(1+.5*p)+a*.05*B*B,m=g*zl(mo.turn)-B;let y=Qv(c,m),x=zn(s,y)+.005+Fl(0,u*.5),b=Mv(c,m);b<x&&(c*=x/b,m>0&&(m*=x/b))}return pe(c,m+e.axisY+s*Sv(e.pitch),s)}var kv=pe(.8,.55,.24).normalize(),zd=e=>{let o=e.dot(kv)*.5+.5;return .56+.78*o*o*(3-2*o)},{sin:Io,cos:Wo,PI:_d}=Math,Nl=24,Tv=5.5/Nl;function Dv({net:e,log:o}){let n=pe(Wo(e.up),Io(e.up),0),t=pe(0,Io(o.pitch),Wo(o.pitch));t.addScaledVector(n,-t.dot(n)).normalize();let r=pe(e.butt.f,e.butt.y,e.butt.r),a=A=>r.clone().addScaledVector(n,A),s=e.hoop*.5;return{axis:n,across:t,normal:n.clone().cross(t),on:a,r:s,center:a(e.handle+s)}}var zv=.33;function Xs({axis:e,across:o,center:n,r:t},r,a){a=Math.max(0,a);let s=pe(e.x,0,e.z).normalize(),A=Math.min(1,a*1.25),h=e.clone().lerp(s,A*A*(3-2*A)),d=t*(1-.1*a)*Math.sqrt(1-.972*a**3.2),p=n.clone().addScaledVector(h,d*Wo(r)).addScaledVector(o,d*Io(r));return p.y-=zv*a**.92+.01*Io(3*r+1)*a,p}function Ld(e,o){let n=Dv(o),{axis:t,across:r,normal:a,on:s,r:A,center:h}=n,{handle:d}=o.net,p=[.31,.56,.83],f=m=>.0065*Io(_d*m)*Io(3.1*m+.6),i=m=>{let g=Io(m*127.1)*43758.5453;return g-Math.floor(g)};e.grid(10,21,(m,g)=>{let B=At*m,y=Math.round(m*10)%10,x=p.reduce((E,I,C)=>E+.0032*Math.exp(-(((g-I)/.03)**2))*(.45+.55*Wo(B-C*2.2)),0),b=.0162-.0038*g+x,w=s((d+.02)*g).addScaledVector(r,b*Wo(B)+f(g)).addScaledVector(a,b*Io(B)),v=.5*i(y*7.3)+.3*i(y*3.1+Math.floor(g*5+y*.37))+.2*i(y+Math.floor(g*13)*1.7),l=p.reduce((E,I,C)=>E+Math.exp(-(((g-I)/.022)**2))*Math.max(0,Wo(B-C*2.2))**3,0);e.point(w,11039807,(.74+.46*v)*(1-.52*Math.min(1,l))*(.86+.16*Math.min(1,Math.abs(g-.42)*3))*zd(r.clone().multiplyScalar(Wo(B)).addScaledVector(a,Io(B))))}),e.tube(s(-.004),s(.225),.0205,.019,6241831,12),e.tube(s(-.01),s(.004),.017,.0215,12159566,12);for(let m=0;m<5;m++)e.tube(s(.226+m*.0052),s(.2312+m*.0052),.0198,.0198,m%2?13214052:14333564,10,!1);for(let m of[-1,1])e.tube(s(d-.125).addScaledVector(r,m*.012),s(d+.012).addScaledVector(r,m*.026),.0085,.0115,11040069,8);for(let m=0;m<9;m++)e.tube(s(d-.108+m*.006),s(d-.1022+m*.006),.0225,.0228,m%2?13214052:14663044,10,!1);e.grid(48,8,(m,g)=>{let B=At*g,y=-At*m,x=A+.0125*Wo(y),b=h.clone().addScaledVector(t,x*Wo(B)).addScaledVector(r,x*Io(B)).addScaledVector(a,.0125*Io(y)),w=.5+.5*Io(y*2+.7),v=i(Math.round(m*8)*5.1+Math.floor(g*9+m*3));e.point(b,11369029,(.76+.22*w+.2*v)*zd(t.clone().multiplyScalar(Wo(y)*Wo(B)).addScaledVector(r,Wo(y)*Io(B)).addScaledVector(a,Io(y))))});let u=12;for(let m of[-1,1])for(let g=0;g<Nl;g++)e.grid(u,1,(B,y,x,b)=>{let w=At*(g/Nl+m*Tv*y),v=Xs(n,w,y),l=Xs(n,w+m*.04,Math.min(1,y+.02)).sub(Xs(n,w,y-.02)).normalize(),E=pe(v.x-h.x,.15,v.z-h.z).normalize(),I=l.clone().cross(E).normalize();v.addScaledVector(I,(B-.5)*.0044).addScaledVector(E,m*.001),b===0&&v.lerp(h.clone().addScaledVector(t,A*Wo(w)).addScaledVector(r,A*Io(w)),.8),e.point(v,m>0?13216626:11242071,1-.34*y)},g%2?!1:[1,5]);let c=Xs(n,0,1).add(Xs(n,_d,1)).multiplyScalar(.5);e.blob(c.x,c.y+.004,c.z,.046,.008,.046,11769184,0,8)}var{sin:Do,cos:un}=Math,$s=-.23,Fd=11102266,tr=13933150,_v=6109732,ta=14265176,Lv=7027234;function Hd(e,o,n,t){let r=o.yaw+.27,a=o.f+.012,s=o.r-.095,A=n(a,s),h=(c,m,g)=>{let B=c*un(r)-g*Do(r),y=c*Do(r)+g*un(r);return pe(a+B,A+m+B*Math.tan(o.tiltF)+y*Math.tan(o.tiltR),s+y)},d=(c,m)=>{let g=e.mark().vertex;m();for(let B=g;B<e.mark().vertex;B++)t[B]=[-1,c]},p=0;function f(c,m,g,B,y,x,b,{tilt:w=0,coat:v=null,far:l=!0}={}){let E=[],I=[B,y,x],C=I.indexOf(Math.max(B,y,x));v===null&&p++;for(let S of[-.5,.5])for(let M of[-.5,.5])for(let Q of[-.5,.5])E.push(h(c+S*B*un(w)-M*y*Do(w),m+M*y*un(w)+S*B*Do(w),g+Q*x));for(let[S,M,Q,z,T]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[S,M,Q,z].map(k=>{let D=e.point(E[k],b,T),R=[k&4?.5:-.5,k&2?.5:-.5,k&1?.5:-.5].map((L,P)=>L*I[P]);return t[D]=v===null?[R[C]-20-p*.37%5,R[0]+R[1]+R[2]-R[C]+p*.119]:[-1,v],D}),l)}let i=(c,m)=>[.176-Do($s)*c+un($s)*m,.216+un($s)*c+Do($s)*m],u=(c,m,g,B,y,x,b,w)=>f(...i(c,m),g,y,B,x,b,{tilt:$s,...w});f(0,.012,0,.3,.02,.508,_v),f(0,.15,0,.284,.01,.49,8015665);for(let c of[-1,1]){for(let m=0;m<2;m++)f(.151*c,.054+m*.1075,0,.02,.1055,.506,[10247989,Fd][m]);f(0,.1075,.256*c,.29,.213,.02,10641976),f(.151*c,.2195,0,.027,.011,.536,tr),f(0,.2195,.2565*c,.276,.011,.024,tr);for(let m of[-1,1])for(let g=0;g<6;g++){let B=.0205+g*.0352;g%2?f(.1555*m,B,.2565*c,.0125,.0335,.0205,8145963,{far:!1}):f(.151*m,B,.261*c,.0208,.0335,.0125,8868911,{far:!1})}for(let m of[-1,1])d(2,()=>{f(.147*m,.0195,.2675*c,.034,.037,.003,ta,{coat:2,far:!1}),f(.1625*m,.0195,.252*c,.003,.037,.034,ta,{coat:2,far:!1})});f(.1625,.196,.165*c,.003,.036,.052,ta,{coat:2,far:!1}),d(2,()=>e.tube(h(.1665,.2205,.165*c-.028),h(.1665,.2205,.165*c+.028),.0062,.0062,ta,8))}u(.15,0,0,.262,.014,.492,Fd);for(let c of[-1,1]){u(.15,0,.2555*c,.3,.03,.025,tr);for(let m of[.014,.286])u(m,.0165,.2505*c,.034,.003,.039,ta,{coat:2,far:!1})}u(.0115,0,0,.023,.03,.488,tr),u(.2885,0,0,.023,.03,.488,tr),d(3,()=>e.grid(12,6,(c,m)=>{let g=-c*At,B=(m-.5)*.172,y=.0105+.03*Do(Math.PI*m)**.55,x=.0062+.003*Do(Math.PI*m)**2,[b,w]=i(.158+1.5*x*un(g),y+x*Do(g));e.point(h(b,w,B),Lv,.92+.22*Do(g))}));for(let c of[-1,1])u(.158,.01,.086*c,.03,.006,.024,ta,{coat:2,far:!1});f(-.163,.186,0,.004,.046,.04,ta,{coat:2}),d(2,()=>{e.tube(h(-.166,.176,0),h(-.173,.176,0),.0072,.006,ta,8)}),u(.3,-.006,0,.026,.004,.034,ta,{coat:2,far:!1}),f(-.012,.186,.018,.276,.062,.01,tr),f(-.02,.18,.136,.01,.05,.226,tr);for(let[c,m,g,B]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let y=e.mark().vertex;e.grid(9,14,(x,b,w,v)=>{let[l,E]=[[1e-4,.156],[.054,.156],[.055,.164],[.046,.172],[.044,.214],[.046,.236],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][v],I=-x*At;e.point(h(c+l*un(I),E,m+l*Do(I)),v===3||v===4||v===5?g:v===9?3810327:B,.94+.1*un(I))}),e.tube(h(c+.046,.18,m),h(c+.066,.16,m+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([c,m],g)=>{let B=g===2?.03:.034,y=g===2?1.12:.92,x=[[.0012,0,9398850],[.004,.002,9398850],[.0045,.05,9398850],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.098,16181448],[.0238,.101,m],[.0205,.12,m],[.011,.134,m],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],b=e.mark().vertex;e.grid(x.length-1,10,(w,v,l,E)=>{let[I,C,S]=x[E],M=-w*At;e.point(h(c+y*I*un(M),.158+.0238*y+y*I*Do(M),B+y*C+.012),S,.96+.06*Do(M))});for(let w=b;w<e.mark().vertex;w++)t[w]=[-1,3]}),u(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([c,m,g,B],y)=>{let x=(b,w,v)=>{let[l,E]=i(m+b,-.0112-w);return h(l,E,c+v)};e.tube(x(-.017,.004,0),x(.016,.006,.002),.0032,.006,g,5,!1);for(let b=0;b<5;b++){let w=-.9+b*.45,v=e.point(x(.01,.004,0),B,.82);e.point(x(.012-.036*un(w),.013+.005*(b%2),.038*Do(w)),B,1.12),e.point(x(.002,.006,.012*(b<2?-1:1)),B,.95),e.face(v,v+1,v+2,void 0,!1)}})}var Fv=`
float slub(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  vec4 h=fract(sin(vec4(dot(i,vec2(41.3,289.1)),dot(i+vec2(1.,0.),vec2(41.3,289.1)),dot(i+vec2(0.,1.),vec2(41.3,289.1)),dot(i+1.,vec2(41.3,289.1))))*15731.7);
  return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y)-.5; }
float yarn(vec2 metres,float count,float k){
  vec2 p=metres*count, w=max(fwidth(p),1e-4);
  vec2 seen=1.-smoothstep(vec2(.25),vec2(.75),w), far=1.-smoothstep(vec2(.4),vec2(1.6),w*.25);
  vec2 lie=cos((fract(p)-.5)*3.14159);
  float over=mod(floor(p.x)+floor(p.y),2.);
  float knit=(mix(lie.x,lie.y,over)-.64)*min(seen.x,seen.y);
  float dye=slub(vec2(p.x*.25,p.y*.021))*far.x+slub(vec2(p.x*.019+7.,p.y*.25))*far.y;
  return 1.+k*(1.5*knit+1.1*dye);
}
`,bt={f:-1.21,r:-.865,halfF:.568,halfR:.824},Hv={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},Nv=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],Pl=.235,or=.0135;function Pd(e,o,n,t){let r=Ls({lod:!0}),{sin:a,cos:s,hypot:A,min:h,max:d,exp:p,PI:f}=Math,i=[],u=(j,O,U,G)=>{let re=r.grid(j,O,U,G);return i.push([re,j,O]),re},c=(j,O)=>o(e.x+j,e.z+O),{hat:m,mug:g,kettle:B,book:y}=Hv,x=(j,O,U)=>{let G=h(1,d(0,(U-j)/(O-j)));return G*G*(3-2*G)},b=[n.kit.f+.012,n.kit.r-.095],w=n.kit.yaw+.27,v=(j,O)=>{let U=0;for(let[fe,Ae,ye]of[m,g,B,y])U=d(U,1-x(ye,ye+.1,A(j-fe,O-Ae)));let G=j-b[0],re=O-b[1],ie=G*s(w)+re*a(w),ae=re*s(w)-G*a(w);return d(U,1-x(0,.09,A(d(0,Math.abs(ie)-.165),d(0,Math.abs(ae)-.27))))},l=(j,O)=>{let U=1-v(j,O),G=h(bt.halfF-Math.abs(j-bt.f),bt.halfR-Math.abs(O-bt.r)),re=.0205+.0022*a(11*j+7*O)+.0016*a(17*O-9*j);for(let[ie,ae,fe,Ae,ye,we]of Nv){let ve=fe-ie,Ce=Ae-ae,Ee=A(ve,Ce),ce=((j-ie)*ve+(O-ae)*Ce)/(Ee*Ee),le=((j-ie)*Ce-(O-ae)*ve)/Ee+.018*a(ce*5+ie*9);ce>-.15&&ce<1.15&&(re+=U*ye*p(-le*le/(we*we*(le>0?.6:1.5)))*a(f*h(1,d(0,(ce+.15)/1.3)))**.8)}return c(j,O)+re-.0095*(1-x(0,.055,G))};function E(j,O){let U=bt.f+bt.halfF*(2*O-1)+.03*(2*j-1)+.014*a(j*13+O*4),G=bt.r+bt.halfR*(2*j-1)-.03*(2*O-1)+.012*a(17*O+j*3),re=0,ie=(Pl-2*bt.halfF*(1-O)-2*bt.halfR*(1-j))/Math.SQRT2;if(ie>0){let ae=h(f,ie/or),fe=or*a(ae)-d(0,ie-f*or),Ae=ie-fe;re=or*(1-s(ae))+.006*x(f*or,.11,ie),U-=Ae/Math.SQRT2,G-=Ae/Math.SQRT2}return pe(U,l(U,G)+re,G)}let I=[],C=(j,O)=>{let U=r.mark().vertex;O();for(let G=U;G<r.mark().vertex;G++)I[G]=[-1,j]};r.grid(28,40,(j,O)=>{I[r.point(E(j,O),16048049,.97+.03*a(9*j+O*7))]=[j,O]});for(let j of[0,1])for(let O=0;O<49;O++){let U=(O+.5)/49,G=.026+.007*a(O*17);r.grid(2,1,(re,ie)=>{let ae=E(U+(re-.5)*.0085*(1-.45*ie)+.004*a(O*5)*ie,j+(2*j-1)*G*ie);ae.y-=.007*ie,r.point(ae,O%3?14796439:12878945,1-.23*ie)})}let S=[0,.012],M=[0,.007];for(let j=1;j<30;j++)S.push(.012+.976*j/30);S.push(.988,1);for(let j=1;j<28;j++)M.push(.007+.986*j/28);M.push(.993,1),r.grid(M.length-1,S.length-1,(j,O,U,G)=>{let re=Hl(n.log,S[U],M[G]);I[r.point(re,16777215,1)]=[S[U]-3,M[G]]});for(let j of[0,1])for(let O=0;O<31;O++){let U=Hl(n.log,.012+.976*(O+.5)/31,j),G=j?1:-1;r.grid(1,2,(re,ie)=>{let ae=U.clone(),fe=re*At;ae.x+=G*(.003+.006*ie*a(O*7))+.0062*(1-.25*ie)*s(fe),ae.y+=.004-ie*(.05+.008*a(O*5)),ae.z+=.0072*(1-.25*ie)*a(fe)+.008*a(O*3)*ie,r.point(ae,O%4?15521448:6263440,1.04-.2*ie)})}let[Q,z]=m,T=l(Q,z),k=(c(Q+.18,z)-c(Q-.18,z))/.36,D=(c(Q,z+.18)-c(Q,z-.18))/.36;function R(j,O,U){let G=O*s(j),re=O*1.065*a(j);return pe(Q+G,T+U+G*k+re*D,z+re)}u(16,40,(j,O,U,G)=>{let re=At*j,ie=.233*O*(1+.029*a(3*re)+.016*s(5*re)),ae=.01+O*O*(.022+.019*a(2*re+.6)+.017*a(re*3));r.point(R(re,ie,ae),G===16?13080658:15779444,(G%2?.92:1)*(.88+.06*a(11*re)+.13*O)*(1-.24*x(.8,.52,O)*x(.44,.52,O))),I[r.mark().vertex-1]=[.233*O-9,1.2*j]});let L=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],P=0;u(L.length-1,36,(j,O,U,G)=>{let[re,ie]=L[G],ae=-At*j;!U&&G&&(P+=A(re-L[G-1][0],ie-L[G-1][1]));let fe=r.point(R(ae,re*(1+.027*a(3*ae)),ie+.003*s(2*ae)),G===1||G===2?9913399:15251816,.89+.085*a(ae*19)+.08*s(ae*5)+.1*O);G>2&&(I[fe]=[P-8.7,1.2*j])});for(let j of[-1,1])r.grid(7,2,(O,U)=>{let G=2.53+j*U*.42;r.point(R(G,.117+.021*(O-.5)+.062*U,.061-.017*U+.009*a(5*U)),11227201,.9+.17*a(U*4))});let[W,N]=g,V=l(W,N)-.002,H=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];C(1,()=>{u(H.length-1,28,(j,O,U,G)=>{let[re,ie]=H[G],ae=-At*j;r.point(pe(W+re*s(ae),V+ie,N+re*a(ae)),G>=11?9061660:G>=5&&G<=8?3431268:16773072,G<9?.96+.08*s(ae)+.04*a(ae):G<11?.7:.78+.16*s(ae))}),u(12,8,(j,O)=>{let U=O*3.5-.18,G=-j*At,re=.034+.0075*s(G);r.point(pe(W+.0075*1.45*a(G),V+.058+re*s(U),N+.054+re*a(U)),16771013,.94+.08*s(G))})}),Gv(r,y,l,I),Ld(r,n),Hd(r,n.kit,l,I),C(1,()=>Ov(r,u,B[0],l(B[0],B[1])-.002,B[1]));let q=r.finish("Tea on the fishing bank"),J=q.geometry.attributes.normal,X=new oe,ne=new oe;for(let[j,O,U]of i)for(let G=0;G<=O;G++){let re=j+G*(U+1),ie=re+U;X.fromBufferAttribute(J,re).add(ne.fromBufferAttribute(J,ie)).normalize(),J.setXYZ(re,X.x,X.y,X.z),J.setXYZ(ie,X.x,X.y,X.z)}q.position.set(e.x,0,e.z),q.castShadow=!0;let K=new Float32Array(q.geometry.attributes.position.count*2).fill(-1);I.forEach((j,O)=>K.set(j,2*O)),q.geometry.setAttribute("blanket",new Ie(K,2));let _=q.material;t(_);let F=_.onBeforeCompile,$=_.customProgramCacheKey.bind(_),te=(j,O,U)=>`near_=max(near_,1.-smoothstep(0.,${U.toFixed(3)},length(vBankAt-vec2(${j[0].toFixed(3)},${j[1].toFixed(3)}))-${O.toFixed(3)}));`;return _.onBeforeCompile=(j,O)=>{F.call(_,j,O),j.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+j.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),j.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+Fv+Pv+j.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 thread=vBlanket*vec2(8.,5.5);
      float blur=max(.016,length(fwidth(thread))*.37);
      if(vBlanket.x>=0.){
        vec2 k=abs(fract(thread)-.5), in_=min(vBlanket,1.-vBlanket)*vec2(${(2*bt.halfR).toFixed(3)},${(2*bt.halfF).toFixed(3)});
        vec2 band=1.-smoothstep(.155-blur,.155+blur,k);
        vec2 pin=1.-smoothstep(.014,.014+blur,abs(k-.253));
        vec3 dye=vec3(.85,.324,.248);
        vec3 weave=mix(vec3(1.),dye,.87*band.x)*mix(vec3(1.),dye,.87*band.y);
        weave*=1.-.43*max(pin.x,pin.y);
        diffuseColor.rgb*=mix(weave,vec3(.85,.60,.54),smoothstep(.09,.42,blur));

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*bt.halfF).toFixed(3)},${(2*bt.halfR).toFixed(3)}); float crease=${Pl.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(or*1.6*Math.SQRT2).toFixed(4)},${(or*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(Pl-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${te(m,.205,.085)} ${te(g,.05,.05)} ${te(B,.1,.085)}
        { vec2 q=vBankAt-vec2(${b.map(U=>U.toFixed(3)).join(",")}); q=vec2((${s(w).toFixed(4)})*q.x+(${a(w).toFixed(4)})*q.y,(${s(w).toFixed(4)})*q.y-(${a(w).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${y[0].toFixed(3)},${y[1].toFixed(3)}); q=vec2((${s(Xr).toFixed(4)})*q.x+(${a(Xr).toFixed(4)})*q.y,(${s(Xr).toFixed(4)})*q.y-(${a(Xr).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
        diffuseColor.rgb*=mix(vec3(1.),vec3(.40,.37,.45),near_*near_*(3.-2.*near_)*.9);
        { vec3 n=normalize(vBankN); if(n.y<0.)n=-n; diffuseColor.rgb*=mix(vec3(.72,.75,.86),vec3(1.04,1.01,.97),smoothstep(.78,.99,n.y))*(1.+.42*dot(n.xz,vec2(.87,.50))); }
      }else if(vBlanket.x<-10.){
        diffuseColor.rgb=boxWood(diffuseColor.rgb,vBlanket,length(fwidth(vBankAt)));
      }else if(vBlanket.x<-6.){

        vec2 p=(vBlanket+vec2(9.,0.))*vec2(111.,111.), w=max(fwidth(p),1e-4);
        float near_=1.-smoothstep(.22,.7,max(w.x,w.y)), row=fract(p.x)-.5;
        float strand=abs(fract(p.y*1.4+abs(row)*1.3+floor(p.x)*.37)-.5);
        diffuseColor.rgb*=1.+near_*(.30*(strand-.25)*2.-.34*smoothstep(.34,.5,abs(row))+.05)+.10*slub(vec2(p.x*.9,p.y*.22));
      }else if(vBlanket.x<-1.5){
        diffuseColor.rgb=throwWool(vBlanket+vec2(3.,0.),normalize(vBankN),normalize(vBankEye));
      }else if(vBlanket.y>.5){
        diffuseColor.rgb=bankGloss(diffuseColor.rgb,normalize(vBankN),normalize(vBankEye),vBlanket.y);
      }`)},_.customProgramCacheKey=()=>$()+"-blanket",q}var Nd=(2*mo.half-2*mo.turn)*mo.down+2*mo.turn*.262,Pv=`

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));
  vec3 c=base*(1.+.52*broad+.30*dab+.26*hair); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${mo.wide.toFixed(2)},${Nd.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${Nd.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${mo.wide.toFixed(2)}-m.x);
  float e=px.y+.0012, s=px.x+.0012;
  vec3 teal=mix(vec3(.055,.196,.222),vec3(.108,.300,.318),clamp(.5+.9*slub(vec2(m.x*23.,m.y*4.))+.7*slub(vec2(m.x*5.,m.y*31.)+9.),0.,1.)), cream=vec3(.86,.72,.46), ochre=vec3(.72,.36,.078), c=teal;
  c=mix(c,cream,smoothstep(.0215-s,.0215+s,side_)*(1.-smoothstep(.0365-s,.0365+s,side_)));
  c=mix(c,cream,max(smoothstep(.050-e,.050+e,end)*(1.-smoothstep(.074-e,.074+e,end)),smoothstep(.083-e,.083+e,end)*(1.-smoothstep(.089-e,.089+e,end))));
  c=mix(c,ochre,smoothstep(.104-e,.104+e,end)*(1.-smoothstep(.129-e,.129+e,end)));
  c*=yarn(m,190.,.26); if(dot(n,eye)<0.)n=-n; float turned=1.-max(0.,dot(n,eye));
  c*=mix(vec3(.60,.70,.86),vec3(1.12,1.06,.98),smoothstep(-.45,.85,n.y+.35*n.x))*(1.+.46*n.z); return c+vec3(.060,.082,.076)*turned*turned; }

vec3 bankGloss(vec3 c,vec3 n,vec3 eye,float kind){
  if(dot(n,eye)<0.)n=-n; float h=max(0.,dot(n,normalize(eye+vec3(.840,.242,.485)))), edge=pow(1.-max(0.,dot(n,eye)),3.), up=.5+.5*n.y;
  if(kind<1.5)return c*mix(vec3(.74,.78,.90),vec3(1.05,1.02,.97),smoothstep(.12,.85,up+.25*n.x))+vec3(1.,.93,.78)*(.40*pow(h,60.)+.12*h*h*h*h*h*h)+vec3(.10,.15,.18)*edge;
  if(kind<2.5)return c*mix(vec3(.42,.34,.30),vec3(1.34,1.26,1.08),smoothstep(.25,.95,up+.30*n.x))+vec3(1.,.82,.48)*.75*smoothstep(.90,.985,h);
  return c*mix(.74,1.06,up)+vec3(.95,.72,.50)*.20*smoothstep(.86,.985,h); }
`,Xr=.62;function Gv(e,[o,n],t,r){let{sin:a,cos:s}=Math,A=s(Xr),h=a(Xr),d=(i,u,c)=>{let m=o+i*A-c*h,g=n+i*h+c*A;return pe(m,t(o,n)+u,g)},p=(i,u)=>{let c=Math.abs(i);return[.08*i*(1-.03*c),u+.034*(1-c**1.7)-.004*c]},f=e.mark().vertex;e.grid(1,12,(i,u)=>{let[c,m]=p(2*i-1,.01);e.point(d(c,m,(u-.5)*.205),Math.abs(i-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*i-1)))});for(let i of[-1,1])e.grid(1,12,(u,c)=>{let[m,g]=p(i*(2*u-1),.01-.0032*c);e.point(d(m,g,i*.1025),5003312,.85)}),e.grid(1,12,(u,c)=>{let[m,g]=p(.94*i*(2*u-1),.0068-.0062*c);e.point(d(m,Math.max(8e-4,g-.012*c*(1-(2*u-1)**2)),i*.0985),15917757,1-.22*c)}),e.grid(1,1,(u,c)=>{let m=i*(.36+.3*u),[g,B]=p(m,.0106);e.point(d(g,B,i*(c-.5)*.12),14267754,1)});for(let i=f;i<e.mark().vertex;i++)r[i]=[-1,0];e.grid(5,1,(i,u)=>e.point(d(.01+(i-.5)*.007+.02*u*u,.014*(1-u)+.002,.1+.055*u),11026479,1.05-.2*u))}function Ov(e,o,n,t,r){let{sin:a,cos:s}=Math,A=15785138,h=3693920,d=7619623,p=[[1e-4,.002,h],[.09,0,h],[.112,.006,h],[.117,.011,h],[.1235,.018,A],[.133,.04,A],[.139,.074,A],[.139,.107,A],[.1345,.142,A],[.124,.172,A],[.108,.191,A],[.099,.1965,A],[.1025,.2,h],[.1035,.205,h],[.1005,.21,h],[.09,.217,A],[.062,.229,A],[.03,.2345,A],[0,.235,A]];o(p.length-1,32,(f,i,u,c)=>{let[m,g,B]=p[c],y=-f*At;e.point(pe(n+m*s(y),t+g,r+m*a(y)),B,.97+.06*s(y)+.03*a(2*y))}),e.tube(pe(n,t+.228,r),pe(n,t+.256,r),.015,.019,d),e.blob(n,t+.261,r,.035,.015,.035,d),o(12,12,(f,i)=>{let u=f*At,c=.052-.032*i+.006*i**12;e.point(pe(n-.091-.144*i+.69*c*a(u),t+.073+.13*i-.021*a(At*i)+.73*c*a(u),r+c*s(u)),i>.95?h:A,.98+.04*a(u))}),e.tube(pe(n-.235,t+.203,r),pe(n-.237,t+.205,r),.019,.019,3944484),o(28,8,(f,i)=>{let u=Math.PI*i,c=-At*f,m=i>.33&&i<.67,g=m?.0155:.0055;e.point(pe(n+s(c)*g,t+.15+(.209+g*a(c))*a(u),r+(.132+g*a(c))*s(u)),m?d:h,.95+.12*a(c))});for(let f of[-1,1])e.tube(pe(n,t+.15,r+f*.131),pe(n,t+.15,r+f*.143),.0115,.0095,h,8,!1)}var{sin:Yt,cos:po,PI:en,min:D0,max:Ul,abs:Gl}=Math,Ln=en*2,ka=(e,o,n)=>new oe(e,o,n),z0=(e,o,n)=>e+(o-e)*n,T0=3,Ol=4,Wv=5,Gd=6,Wl=7,ql={r:.24,rim:.375,lid:.05,stakes:28,rows:29},Ta=e=>{let o=e/ql.rim;return z0(.176,.214,o)+.064*Yt(en*D0(1,o**.8))**.9-.006};function Uv(e){let o=[],n=(h,d)=>{let p=0;for(let f=1.2;f<2.2;f+=.1)p=Ul(p,zn(h,d*f)*Yt(f));return d*p};for(let[h,d,p,f]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])o.push([n(h,d),h,d,.5*(ho(h*9)-.5),p,f]);for(let[h,d]of[[-.15,.13],[.02,.09],[.15,.12]])o.push([h,Zo+.03,.2,1,d,6]);let{f:t,r,halfF:a,halfR:s}=bt,A=.022;for(let[h,d,p]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])o.push(d===0?[t-a-A,r+h*s,1,.2,p,7]:d===1?[t+h*a,r-s-A,.2,1,p,7]:[t+h*a,r+s+A,.1,-1,p,6]);for(let[h,d]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])o.push([e.creel.f+.205*po(h),e.creel.r+.205*Yt(h),po(h),Yt(h),d,7]);return o}function qv(e,o=()=>e.creel.y){let n=e0(),t=e.log.pitch,r=ka(0,Yt(t),po(t)),a=ka(0,po(t),-Yt(t)),s=ka(0,e.log.axisY,0),A=(v,l,E)=>{let I=s.clone().addScaledVector(r,v).addScaledVector(a,E*po(l));return I.x+=E*Yt(l),[I.x,I.y,I.z]},h=e.creel,d=ka(po(h.yaw),Math.tan(h.tiltF),Yt(h.yaw)).normalize(),p=ka(-Yt(h.yaw),Math.tan(h.tiltR),po(h.yaw)).normalize(),f=p.clone().cross(d).normalize(),i=d.clone().cross(f).normalize(),u=i.clone().cross(f),c=(v,l,E)=>{let I=ka(h.f,h.y,h.r).addScaledVector(i,l*po(v)).addScaledVector(f,E).addScaledVector(u,l*Yt(v));return[I.x,I.y,I.z]},m=Math.atan2(-u.x*.85-u.z*-.3,-i.x*.85-i.z*-.3),g=v=>{Md(n,A,v),v&&(Qd(n,[.265,-.61],o),Rd(n,Uv(e),o)),kd(n,e,v);let{rim:l,stakes:E,rows:I}=ql;n.id=0,n.net(v?6:3,v?28:12,(S,M)=>{let Q=z0(.004,l,M);n.put(c(-S*Ln,Ta(Q)-.0085,Q),S,M,v?Wv:T0+.5)});let C=S=>l+.01+ql.lid*(1-(S/.222)**2);if(!v)n.net(3,12,(S,M)=>{let Q=.226*(1-M);n.put(c(-S*Ln,Q,C(Q)),S,M,T0+.5)});else{let S=(l-.016)/I,M=2,Q=2,z=(D,R,L,P,W,N)=>{n.id=D,n.net(M,P,(V,H)=>{let q=V*Ln,J=po(en*(E*V+D)),X=(H-.5)*en,[ne,K,_,F]=L,$=N*J;n.put(c(-q,ne(K)+(_?$+.0052*po(X):W*Yt(X)*.5),K+(_?Yt(X)*W*.56:0)+(_?0:$+.005*po(X))),V*ne(K)*Ln,H,T0+.49*(.5+.5*J))})};for(let D=0;D<I;D++)z(D,0,[Ta,.01+S*(D+.5),1,0],E*Q,S,.0042);for(let D=0;D<E;D++){let R=-D/E*Ln;n.id=D,n.cord(Array.from({length:6},(L,P)=>{let W=.004+(l-.004)*P/5;return c(R,Ta(W),W)}),.004,Ol,4)}for(let[D,R,L,P]of[[Ta(l)-.001,l+.001,.0068,15],[.224,l+.014,.0056,14]])for(let W=0;W<3;W++)n.id=40+W,n.cord(Array.from({length:57},(N,V)=>{let H=V/56*Ln,q=H*P+W*Ln/3;return c(-H,D+L*.72*po(q),R+L*.72*Yt(q))}),L*.78,Ol,3);for(let D=0;D<12;D++){let R=.216-D*.0172;n.id=60+D,n.net(2,E*Q,(L,P)=>{let W=L*Ln,N=po(en*(E*L+D)),V=(P-.5)*en,H=Ul(.002,R+Yt(V)*.0098);n.put(c(W,H,C(R)+.0034*N*D0(1,R/.06)+.0046*po(V)+(R-H)*.3),L*R*Ln,P,T0+.49*(.5+.5*N))})}for(let D=0;D<2;D++)n.id=80+D,n.cord(Array.from({length:33},(R,L)=>{let P=L/32,W=.01+.056*Yt(en*P)**.62,N=(P-.5)*.17,V=P*26+D*en,H=m+en/2,q=.0052*po(V),J=C(Gl(N))-.008+W+.0052*Yt(V);return c(H+Math.atan2(q,N),Math.hypot(N,q),J)}),.0052,Ol,5);let T=(D,R,L,P)=>{n.id=P;let W=D.length-1,N=0,V=D.map(H=>ka(...H));n.net(W,5,(H,q,J,X)=>{let ne=V[D0(W,X+1)].clone().sub(V[Ul(0,X-1)]).normalize(),K=ka(h.f,h.y+.2,h.r),_=V[X].clone().sub(K);_.addScaledVector(ne,-_.dot(ne)).normalize();let F=ne.clone().cross(_);!J&&X&&(N+=V[X].distanceTo(V[X-1]));let[$,te]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][J],j=V[X].clone().addScaledVector(F,$*R).addScaledVector(_,te);n.put([j.x,j.y,j.z],N,$,L)})},k=[];for(let D=0;D<=26;D++){let R=z0(-.222,.222,D/26);k.push(c(R<0?m+en:m,Gl(R),C(Gl(R))+.0105))}for(let D of[-.017,0,.02,.045,.073,.099,.121]){let R=l-D;k.push(c(m,Ta(D0(R,l))+(D<.005?.015:.0118)+(D>.11?.003:0),R))}T(k,.0135,Gd,0);{let D=l-.063,R=Ta(D)+.015,L=.0205/R,P=[[-L,-.0125],[L,-.0125],[L,.0125],[-L,.0125],[-L,-.0125]];n.id=0,n.cord(P.map(([W,N])=>c(m+W,R,D+N)),.0021,Wl,6),n.cord([[-L*.1,.0125],[0,0],[L*.05,-.014]].map(([W,N])=>c(m+W,R+.0022,D+N)),.0014,Wl,5)}T(Array.from({length:41},(D,R)=>{let L=R/40,P=m+z0(-1.62,1.5,L),W=l-.017-.225*Yt(en*L)**.75-.018*L;return c(P,Ta(W)+.011+.006*Yt(en*L),W)}),.0125,Gd,1);for(let[D,R]of[[m-1.62,l-.017],[m+1.5,l-.035]])n.id=1,n.cord(Array.from({length:17},(L,P)=>{let W=P/16*Ln;return c(D+po(W)*.0165/.22,Ta(R)+.0125,R+Yt(W)*.0165)}),.0023,Wl,6)}};g(!0);let B=n.index.length;g(!1);let y=n.mesh("","",null,"","").geometry,x=y.attributes.made,b=y.attributes.normal;for(let v=0;v<x.count;v++)x.getZ(v)>=Ys&&b.setXYZ(v,.46,.8,.39);let w=y.index.array;return{geometry:y,near:new Ie(w.slice(0,B),1),far:new Ie(w.slice(B),1)}}var Vv=` if (made.z > ${Dl-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function Od(e,o,n,t,r={value:0}){let{geometry:a,near:s,far:A}=qv(o,t),h=new Ft({side:nt,fog:!0});a.setIndex(s),h.name="log-and-creel",n(h);let d=h.onBeforeCompile,p=h.customProgramCacheKey.bind(h);h.onBeforeCompile=(i,u)=>{d.call(h,i,u),i.uniforms.uTuftTime=r,i.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Vv+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),i.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+Kv+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},h.customProgramCacheKey=()=>p()+"|log-and-creel";let f=new ke(a,h);return f.name="The log and the creel",f.position.set(e.x,0,e.z),f.castShadow=!0,f.receiveShadow=!1,f.userData.lod={near:s,far:A,on:"near"},f}var Kv=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${Td}vec3 campWood(vec3 p, vec3 n, vec4 m) {
  float kind = floor(m.z + .001), part = m.z - kind, id = floor(m.w + .5), px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.0022, .0100, px); vec3 c;
  if (kind < 2.5 || kind > 7.5) return cwLog(p, n, m, kind, part, id, px, near);
  if (kind < 3.5) {
    if (part > .495) { float row = floor(p.y * 80.); return vec3(.330, .195, .085) * (.72 + .30 * cwHash(vec2(row, 1.))); }
    float front = part / .49, tone = cwHash(vec2(id, 3.)), along = m.x, fibre = cwNoise(vec2(along * 22. + id * 7., m.y * 9.)), fine = cwNoise(vec2(along * 90. + id, m.y * 26.)); bool stained = (id > 5.5 && id < 8.5) || (id > 21.5 && id < 24.5) || (id > 65.5 && id < 67.5);
    c = mix(vec3(.400, .235, .095), vec3(.590, .390, .180), tone * .6 + fibre * .4); if (stained) c = mix(vec3(.175, .080, .034), vec3(.270, .130, .055), tone * .5 + fibre * .5); c *= .90 + .20 * fine * near; float round_ = 1. - pow(abs(m.y * 2. - 1.), 2.6);
    return c * mix(.34, 1.06, smoothstep(.06, .62, front)) * mix(.40, 1., mix(.72, round_, near)); }
  if (kind < 4.5) { float fibre = cwNoise(vec2(m.y * 40. + id * 5., m.x * 6.)); return mix(vec3(.300, .165, .066), vec3(.500, .315, .140), fibre * .6 + .4 * cwHash(vec2(id, 8.))) * (id > 39.5 ? 1. : .62); }
  if (kind < 5.5) return vec3(.050, .028, .014);
  if (kind < 6.5) { float e = abs(m.y), stitch = smoothstep(.10, .0, abs(e - .70) - .045) * step(.35, fract(m.x * 130.)); c = vec3(.210, .092, .036) * (.74 + .34 * cwNoise(p.xz * 260. + p.y * 190.) + .20 * cwNoise(vec2(m.x * 30., m.y * 3.))); c *= 1. - .40 * smoothstep(.86, 1., e); if (id < .5) for (int k = 0; k < 4; k++) c *= 1. - .85 * (1. - smoothstep(.0016, .0016 + px, length(vec2(m.x - .545 - .020 * float(k), m.y * .0135)))); return mix(c, vec3(.560, .420, .230), stitch * near * .8); }
  return mix(vec3(.330, .200, .060), vec3(.950, .700, .300), pow(clamp(dot(n, normalize(vec3(.84, .52, .30))) * .5 + .5, 0., 1.), 3.));
}
`;var Yv=e=>.8*Math.min(1,5/Math.max(e,.1)),ft={x:42.45,z:-12.6},Fn={x0:ft.x-4.5,x1:ft.x+9.5,z0:ft.z-12,z1:ft.z+12},_0=Kt.log.len/2,lo={f:.42,r:.32,w:.28},$r={f:2.6,r:.15,w:.45},Zs=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,jv=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${ft.x.toFixed(3)}, ${ft.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-_0).toFixed(3)}), vec2(0.0, ${_0.toFixed(3)})) - ${(Kt.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Zs(Bo.creel)}), dKit = length(q - ${Zs(Bo.kit)});
  float dPath = stationSeg(q, vec2(${lo.f}, 0.0), vec2(${$r.f}, ${$r.r})) - ${$r.w};
  vec2 rug = abs(q - ${Zs(bt)}) - vec2(${bt.halfF}, ${bt.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${lo.f}, ${-lo.r}), vec2(${lo.f}, ${lo.r})) - ${lo.w},
              min(dRug,min(dCreel - ${(Kt.creel.w/2+.02).toFixed(3)}, dKit - ${(Kt.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,nr=(e,o,n,t,r,a)=>{let s=r-n,A=a-t,h=Math.max(0,Math.min(1,((e-n)*s+(o-t)*A)/(s*s+A*A)));return Math.hypot(e-n-s*h,o-t-A*h)};function L0(e,o){let n=e-ft.x,t=o-ft.z,r=nr(n,t,0,-_0,0,_0)-Kt.log.r-.04,a=Math.hypot(n-Bo.creel.f,t-Bo.creel.r),s=Math.hypot(n-Bo.kit.f,t-Bo.kit.r),A=Math.max(Math.abs(n-bt.f)-bt.halfF,Math.abs(t-bt.r)-bt.halfR),h=nr(n,t,lo.f,-lo.r,lo.f,lo.r)-lo.w;return{things:Math.min(r,a-Kt.creel.w/2-.02,A),feet:h,edge:Math.min(r-.75,nr(n,t,lo.f,0,$r.f,$r.r)-$r.w,a-.6,s-.8,A-.28,nr(n,t,-2.55,.32,-.08,.58)-.24)}}function Jv(e,o){let n=nr(e,o,lo.f,-lo.r,lo.f,lo.r)-lo.w,t=nr(e,o,-.21,.55,2.3,-.09)-.18,r=nr(e,o,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,t,r)+.08)/.5)))}var Xv="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",Wd="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",Ud="// STATION_ROOT_SCALE";function qd({scene:e,light:o,water:n=.02,time:t={value:0}}){let r=(b,w,v)=>new oe(ft.x+b,w,ft.z+v),a=[],A=Math.ceil((Fn.x1-Fn.x0)/.5),h=Math.ceil((Fn.z1-Fn.z0)/.5),d=Array.from({length:A*h},()=>[]),p=(b,w)=>[Math.floor((b-Fn.x0)/.5),Math.floor((w-Fn.z0)/.5)];function f(b){let w=b.geometry.attributes.position,v=b.geometry.index;if(!w)return;b.updateWorldMatrix(!0,!1);let l=[new oe,new oe,new oe],E=v?v.count:w.count;for(let I=0;I<E;I+=3){for(let L=0;L<3;L++)l[L].fromBufferAttribute(w,v?v.getX(I+L):I+L).applyMatrix4(b.matrixWorld);let C=Math.min(l[0].x,l[1].x,l[2].x),S=Math.max(l[0].x,l[1].x,l[2].x),M=Math.min(l[0].z,l[1].z,l[2].z),Q=Math.max(l[0].z,l[1].z,l[2].z);if(S<Fn.x0||C>Fn.x1||Q<Fn.z0||M>Fn.z1)continue;let z=a.length;a.push(l.map(L=>[L.x,L.y,L.z]));let[T,k]=p(C,M),[D,R]=p(S,Q);for(let L=Math.max(0,T);L<=Math.min(A-1,D);L++)for(let P=Math.max(0,k);P<=Math.min(h-1,R);P++)d[P*A+L].push(z)}}function i(b,w,v=!1){let[l,E]=p(b,w);if(l<0||E<0||l>=A||E>=h)return v?n:null;let I=-1/0,C=1/0,S=n;for(let M of d[E*A+l]){let[Q,z,T]=a[M],k=(z[2]-T[2])*(Q[0]-T[0])+(T[0]-z[0])*(Q[2]-T[2]);if(Math.abs(k)>1e-12){let D=((z[2]-T[2])*(b-T[0])+(T[0]-z[0])*(w-T[2]))/k,R=((T[2]-Q[2])*(b-T[0])+(Q[0]-T[0])*(w-T[2]))/k,L=1-D-R;D>=-1e-6&&R>=-1e-6&&L>=-1e-6&&(I=Math.max(I,D*Q[1]+R*z[1]+L*T[1]))}if(v)for(let D of a[M]){let R=(D[0]-b)**2+(D[2]-w)**2;R<C&&(C=R,S=D[1])}}return I>-1/0?I:v?S:null}let u=(b,w)=>i(b,w,!0),c=(b,w=16777215)=>{let v=new Ft({map:b,color:w,side:nt,fog:!0});return o(v),v},m=(b,w)=>{let v=[],l=[],E=[],I=[],C=new oe,S=new Qr;for(let T of w)T.updateMatrixWorld(!0),T.traverse(k=>{if(!k.isMesh)return;let{position:D,normal:R,color:L}=k.geometry.attributes,P=v.length/3,W=k.material.color;S.getNormalMatrix(k.matrixWorld);for(let N=0;N<D.count;N++)v.push(...C.fromBufferAttribute(D,N).applyMatrix4(k.matrixWorld)),l.push(...C.fromBufferAttribute(R,N).applyMatrix3(S).normalize()),E.push(W.r*(L?L.getX(N):1),W.g*(L?L.getY(N):1),W.b*(L?L.getZ(N):1));for(let N of k.geometry.index.array)I.push(P+N);k.geometry.dispose()});let M=new et;M.setIndex(I),M.setAttribute("position",new Ye(v,3)),M.setAttribute("normal",new Ye(l,3)),M.setAttribute("color",new Ye(E,3));let Q=c(null);Q.vertexColors=!0;let z=new ke(M,Q);return z.name=b,z},g=new Vt;g.name="fishing_station";async function B(){if(!a.length)return console.warn("station: no turf sampled round the seat"),null;let b=Id((k,D)=>u(ft.x+k,ft.z+D),n);g.add(x.seat=Od(ft,b,o,(k,D)=>u(ft.x+k,ft.z+D),t));let w=kA({material:k=>new Ft({...k,fog:!0}),light:o});w.draw((k,D)=>{let R=b.rod.at(k);return D.set(ft.x+R.f,R.y,ft.z+R.r)});let v=[[.1,.03],...QA.map(k=>[k,RA(k)+.004])].map(([k,D])=>{let R=b.rod.at(k);return r(R.f,R.y-D,R.r)}),l=new cA(new et().setFromPoints([...v,...b.line.pts.map(k=>r(k.f,k.y,k.r))]),new iA({color:15920868,transparent:!0,opacity:.8,fog:!0})),E=r(b.line.pts[0].f,b.line.pts[0].y,b.line.pts[0].r),I=new oe;l.onBeforeRender=(k,D,R)=>{l.material.opacity=Yv(I.setFromMatrixPosition(R.matrixWorld).distanceTo(E))};let C=new ke(MA(12),new Ft({color:16777215})),S=b.line.pts[1];C.scale.setScalar(Xc),C.position.copy(r(S.f,S.y-SA*Xc,S.r));let M=w.group.children[0];w.group.remove(M);let Q=m("rod_fittings",[w.group,C]);for(let k of[M,Q])k.castShadow=!0;M.frustumCulled=!0,g.add(M,Q,l),x.resting=[M,Q,l];let z=[],T=[];for(let k of a){let D=k.map(R=>Jv(R[0]-ft.x,R[2]-ft.z));if(!(Math.max(...D)<.01&&!k.some(R=>Math.abs(R[0]-ft.x)<2.2&&Math.abs(R[2]-ft.z)<2.1)))for(let R=0;R<3;R++)z.push(k[R][0],k[R][1]+.012,k[R][2]),T.push(D[R])}if(z.length){let k=new et;k.setAttribute("position",new Ye(z,3)),k.setAttribute("aWorn",new Ye(T,1)),k.computeVertexNormals();let D=new Ft({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});o(D);let R=D.onBeforeCompile,L=D.customProgramCacheKey.bind(D);D.onBeforeCompile=(W,N)=>{R.call(D,W,N),W.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),W.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+W.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${ft.x},${ft.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${Zs(bt)}) - vec2(${bt.halfF},${bt.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Zs(Bo.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},D.customProgramCacheKey=()=>L()+"|worn";let P=new ke(k,D);P.renderOrder=1,g.add(P)}return x.picnic=Pd(ft,u,b,o),g.add(x.picnic),e.add(g),x.picnic.updateWorldMatrix(!0,!1),x.layout=b,console.info(`station: seat ${b.seat.y.toFixed(2)} m (${(b.seat.y-u(ft.x,ft.z)).toFixed(2)} over the turf), log pitched ${(b.log.pitch*57.3).toFixed(1)} deg, net at ${(b.net.up*57.3).toFixed(0)} deg, rod ${(b.rod.pitch*57.3).toFixed(0)} deg, ${a.length} turf triangles`),b}function y(b,w=()=>null){let v=0,l=(I,C)=>{if(!I||I.userData.station)return;I.userData.station=!0;let S=I.onBeforeCompile,M=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(Q,z)=>{S.call(I,Q,z);for(let[T,k]of C){if(!Q.vertexShader.includes(T)){console.warn("station: meadow anchor missing in",I.name||I.type,T);continue}Q.vertexShader=Q.vertexShader.replace(T,T+k)}Q.vertexShader=jv+Q.vertexShader,C[0][0]===Ud&&Q.fragmentShader?.includes("vEntryRest")&&(Q.fragmentShader=Q.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${ft.x}, ${ft.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},I.customProgramCacheKey=()=>M()+"|station",I.needsUpdate=!0,v++},E=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return b.traverse(I=>{if(!I.isMesh)return;let C=I.material?.name||"";if(/blade/i.test(C))for(let S of[I.material,w(I.material)])l(S,[[Ud,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[Xv," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(C)&&(l(I.material,[[Wd,E]]),l(I.customDepthMaterial,[[Wd,E]]))}),v}let x={sampleGround:f,build:B,clearMeadow:y,ground:u,turfAt:i,group:g,layout:null,resting:[],SEAT:ft,footprint:{...ft,rug:bt,creel:Bo.creel}};return x}var Vd=`
#define _leaf_pivot (treeRow(3).xyz)
#define _leaf_axis (vec3(treeRow(3).w, treeRow(4).xy))
#define _leaf_seed (treeRow(4).z)
mat3 leafAxisRotation(vec3 axis,float angle) {
 float c=cos(angle),s=sin(angle),t=1.0-c;
 float x=axis.x,y=axis.y,z=axis.z;
 return mat3(t*x*x+c,t*x*y+s*z,t*x*z-s*y,
             t*x*y-s*z,t*y*y+c,t*y*z+s*x,
             t*x*z+s*y,t*y*z-s*x,t*z*z+c);
}
mat3 leafMotion() {
 float seed=_leaf_seed;
 vec3 vein=normalize(_leaf_axis+vec3(1e-8));
 vec3 crossAxis=normalize(cross(vein,abs(vein.y)<.9?vec3(0,1,0):vec3(1,0,0)));
 float phase=seed*213.7;
 float rate=6.0+7.0*fract(seed*37.17);
 float gust=.62+.38*wnoise(_leaf_pivot.xz*.43+vec2(uWt*.32,seed*17.0));
 float amplitude=min(.34,max(0.0,uFlutter)*.075)*gust;
 float flutter=sin(uWt*rate+phase)*.65+sin(uWt*(rate*1.731)+phase*.37)*.35;
 float twist=sin(uWt*(4.0+9.0*fract(seed*93.1))+phase*1.31)*.7
            +sin(uWt*19.3+phase*2.9)*.3;
 return leafAxisRotation(crossAxis,amplitude*flutter)*leafAxisRotation(vein,amplitude*.65*twist);
}
`;var{sin:Kd,cos:Vl,tan:$v,abs:Zv,min:F0,max:ex}=Math,zt=(e,o,n)=>new oe(e,o,n),Zr=.3176,H0=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,o])=>({y:-.1575,z:e,w:o,t:.0605,l:1.0776})),Yd=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,o)=>({...e,l:1.063-.004*o})),oa={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Da={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},jt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},na={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},tx=90,ox=Ca;function jd(e=zt(1,1,1),o=!1,n=()=>jt.foot){let{piece:t,bolt:r,mesh:a}=Tr(e,o,tx),s=zt(1,0,0),A=zt(0,Vl(Zr),-Kd(Zr));H0.forEach((f,i)=>t(1+i,zt(-f.l+.004*i,f.y,f.z),zt(f.l-.003*i,f.y,f.z),zt(0,0,1),f.w,f.t,{r:.014,rows:26,dark:(u,c,m,g)=>{let B=g>.3?i<2:g<-.3?i>0:!1,y=(c+f.t)/(2*f.t);return(B?1-.72*F0(1,y*1.8):1)*(c>0?.72:1)}})),Yd.forEach((f,i)=>t(4+i,zt(-f.l,f.y,f.z),zt(f.l,f.y,f.z),A,f.w,f.t,{r:.014,rows:i?26:46,dark:(u,c,m,g)=>g<-.3&&i<2?.62:g>.3&&i>0?.8:1}));for(let f of[-1,1]){let i=$v(Zr),u=c=>zt(f*oa.x,c,oa.z0-i*1.013*c);t(f>0?7:8,u(oa.y[0]),u(oa.y[1]),s,oa.w,oa.t,{rows:14,r:.013,dark:(c,m,g,B,y)=>((oa.y[0]+oa.y[1])/2+g*Vl(Zr)<-.1?.72:1)*(y<-.3||y>.3?1:.94)}),t(f>0?9:10,zt(f*Da.x,Da.y,Da.z[0]),zt(f*Da.x,Da.y,Da.z[1]),s,Da.w,Da.t,{rows:8,dark:()=>.62}),jt.z.forEach(([c,m],g)=>{let B=w=>zt(f*jt.x,w,c+m*(jt.from-w)),y=()=>{let w=jt.foot;for(let v=0;v<4;v++)w=ex(jt.foot-.6,F0(jt.foot,n(f*jt.x,c+m*(jt.from-w))-.05));return w},x=y(),b=B(jt.top).distanceTo(B(x))/2;t(11+g*2+(f>0?0:1),B(jt.top),B(x),s,jt.w,jt.t,{rows:8,r:.013,dark:(w,v,l)=>.66+.34*F0(1,(l+b)/.1)})}),t(f>0?15:16,zt(f*na.x,na.y,na.z[0]),zt(f*na.x,na.y,na.z[1]),s,na.w,na.t,{rows:7,r:.01,caps:[0,0],dark:(c,m,g)=>.7+.3*F0(1,(.2875-Zv(g)-.055)/.05)})}let h=0,d=zt(0,Kd(Zr),Vl(Zr));for(let f of[-1,1]){for(let[i,u]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let c of u)r(zt(f*(.872+.006*ox(h)),H0[i].y+H0[i].t-4e-4,H0[i].z+c),zt(0,1,0),h++);Yd.forEach((i,u)=>{for(let c of u<2?[-.055,.055]:[0])r(zt(f*oa.x,i.y,i.z).addScaledVector(A,c).addScaledVector(d,i.t-4e-4),d,h++)});for(let i of[-.288])for(let[u,c]of jt.z)r(zt(f*(jt.x+jt.w-4e-4),i,u+c*(jt.from-i)),zt(f,0,0),h++);for(let i of[-.119,.426])r(zt(f*(jt.x+jt.w-4e-4),na.y,i),zt(f,0,0),h++)}let p=a();return p.computeBoundingSphere(),p.boundingBox=new lt(zt(-1.081,-.841,-.567),zt(1.08,.839,.564)).applyMatrix4(new je().makeScale(1/e.x,1/e.y,1/e.z)),p}var Jd=Dr+`
vec3 benchOak(vec4 o,vec4 h,vec3 n,float sun){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px);
  if(id>89.5){
    float rust=smoothstep(.42,.70,bnNoise(vec2(cos(o.z),sin(o.z))*o.y*160.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.112,.118,.118),vec3(.120,.062,.028),.60*rust); c*=.62+.62*smoothstep(-.1,1.,dot(n,normalize(vec3(.45,.80,.35)))); return c*(1.-.70*rim);
  }
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0015,.0045,endd),arris=max(h.x-abs(o.y),h.y-abs(o.z)); arris=min(arris,max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));

  vec2 heart=h.xy*vec2((own.x-.5)*2.2,own.y>.5?1.3+own.x:-1.3-own.x),q=o.yz-heart-.014*vec2(bnNoise(vec2(o.x*1.9+id,1.))-.5,bnNoise(vec2(o.x*1.6,id+4.))-.5);
  float r=length(q),space=.0125+.0050*own.y,turn=r/space+1.1*bnNoise(vec2(r*55.,id*3.))+.5*bnNoise(vec2(o.x*2.3,r*30.+id)),ring=pow(.5+.5*sin(6.2832*turn),2.2)*(1.-smoothstep(.30,.95,fwidth(turn)));
  float s=o.y+o.z*1.37+id*.37,coarse=smoothstep(.20,.80,bnNoise(vec2(o.x*2.6+id*5.,s*33.))),fibre=bnNoise(vec2(o.x*8.5,s*135.)),broad=bnNoise(vec2(o.x*1.1+id*2.,s*13.)); coarse=mix(coarse,.5,end); fibre=mix(fibre,bnNoise(o.yz*340.+id),end); broad=mix(broad,.6,end);
  vec3 c=mix(vec3(.098,.0600,.0325),vec3(.152,.0920,.0400),sun);
  c*=.66+.36*coarse+.34*broad; c*=1.+near*.26*(fibre-.5); c*=1.-.26*ring*(1.-.4*end)-.05; c*=1.-.30*(1.-end)*(1.-smoothstep(.26,.34,.7*bnNoise(vec2(o.x*1.9+id*2.,s*24.))+.3*bnNoise(vec2(o.x*4.1,s*57.+id))));
  c=mix(c,c*vec3(1.16,.96,.78),smoothstep(.45,.85,bnNoise(vec2(o.x*.9+id*3.,s*7.))));

  float lane=s*31.+.45*bnNoise(vec2(o.x*3.1,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),at=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.34*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-at));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/31.,w=.0017*gone; c*=1.-.80*step(.66,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0006+px*.8,slit))/(1.+px*140.);
  if(end>.01){ vec3 e=c*1.12; float a=atan(q.y,q.x); for(int k=0;k<5;k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=.0014*smoothstep(.0,.05,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-.70*(1.-smoothstep(open_,open_+.0006+px*.7,off))*step(.35,bnNoise(vec2(r*17.,f*9.+id))); } e*=.80+.34*bnNoise(o.yz*210.+id); c=mix(c,e,end); }

  float open=smoothstep(.30,.85,n.y),silver=smoothstep(.40,.76,fibre*.5+coarse*.5)*(.26+.50*open);
  c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(1.42,1.34,1.22),silver*.62);
  float rub=1.-smoothstep(.0060,.0160+.014*bnNoise(vec2(o.x*13.,s*9.+id)),arris),bare=smoothstep(.16,.52,bnNoise(vec2(o.x*11.+id*9.,s*4.))+.16*(coarse-.5));
  c=mix(c,vec3(.318,.222,.108)*(.72+.40*coarse+.24*(fibre-.5)),rub*bare*.84);
  float seam=smoothstep(.0105,.0150,arris)*(1.-smoothstep(.0150,.0240,arris)); c*=1.-.22*seam*bare*near;
  float low=smoothstep(-.60,-1.02,(id>10.5&&id<14.5)?-.23-(o.x+h.z)*.92:0.),moss=smoothstep(.46,.72,bnNoise(vec2(o.x*21.,s*17.))*.6+bnNoise(vec2(o.x*70.,s*61.))*.4+.22*low+.10*(1.-h.w));
  c=mix(c,vec3(.090,.098,.030)*(.7+.6*fibre),moss*(.10+.52*low+.30*(1.-h.w)));
  return c*mix(.34,1.,smoothstep(.2,1.,h.w));
}


float benchEdge(vec4 o,vec4 h){
  float id=floor(o.w+.5); if(id>16.5||h.w<.5)return 0.;
  float px=length(fwidth(o.xyz)),w=max(.0095,px*.62),top=id<3.5?h.y+o.z:id<6.5?h.x-o.y:9.,side=id<6.5?h.z-o.x:h.x-o.y;
  if(id>6.5&&id<8.5&&o.z<.02)side=9.;
  float broken=smoothstep(.30,.56,bnNoise(vec2(o.x*5.+id*7.,id*3.1+o.y*4.))),far=smoothstep(.004,.030,px);
  float v=id<6.5?w:min(w,h.x*.62);
  return max(1.-smoothstep(w*.45,w,top),.85*(1.-smoothstep(v*.45,v,side)))*mix(broken*(1.-smoothstep(.006,.019,min(max(h.x-abs(o.y),h.y-abs(o.z)),max(h.z-abs(o.x),min(h.x-abs(o.y),h.y-abs(o.z)))))),1.,far);
}
`;function Xd(e,o,n,t,r){e.onBeforeCompile=a=>{Object.assign(a.uniforms,{uBenchSun:o,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),a.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Jd+t+a.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v759"}function N0(e,o,n){let{x:t,z:r,plate:a,arm:s,hood:A,glass:h,cage:d,foot:p,end:f}=o;e.userData.lantern=o;let i=e.onBeforeCompile,u=e.customProgramCacheKey.bind(e),c="-lantern-v647-"+JSON.stringify(o),m=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>u()+c,e.onBeforeCompile=(g,B)=>{i(g,B),g.uniforms.uGardenBrush=wo(),g.vertexShader=`varying vec4 vLantern;
`+g.vertexShader.replace("#include <project_vertex>",`
      vLantern=vec4(0.);
      if(gl_VertexID>=${a} && gl_VertexID<${f}){
        float part=gl_VertexID<${s}?1.:gl_VertexID<${A}?2.:gl_VertexID<${h}?3.:
                   gl_VertexID<${d}?4.:gl_VertexID<${p}?5.:6.;
        vec3 eye=cameraPosition-${n?"vSceneWorld":"gardenWorld"};
        vLantern=vec4(eye*mat3(modelMatrix),part);
        ${n?"vMill=position;":""}
      }
      #include <project_vertex>`),g.fragmentShader=`varying vec4 vLantern;
`+g.fragmentShader.replace("#include <opaque_fragment>",`
      if(vLantern.w>.5){
        vec3 p=${n?"vMill":"vPlank"}-vec3(${t.toFixed(5)},${n?"1.335":"1.645"},${r.toFixed(5)});
        const float height=${n?".215":".245"};
        float sun=${n?"sceneFacing(vSceneNormal,sceneKey)*sceneVisibility":"facing*visibility"};
        vec3 eye=normalize(vLantern.xyz);


        vec3 facet=cross(dFdx(p),dFdy(p));
        vec3 n=facet*inversesqrt(max(1e-25,dot(facet,facet))), ray=reflect(-eye,n);
        vec2 axis=n.xz*inversesqrt(max(dot(n.xz,n.xz),1e-6));
        float across=dot(p.xz,vec2(-axis.y,axis.x));

        float halfWidth=abs(dot(axis,p.xz))*${m};
        float seam=halfWidth-abs(across), inset=min(p.y,height-p.y);
        float pixel=length(fwidth(p));
        float fine=1.-smoothstep(.003,.014,pixel);
        vec4 wash=texture2D(uGardenBrush,vec2(p.x-.67*p.z,p.y+.42*p.z)*2.2);
        float dry=.19*(wash.r-.5)+.12*(wash.g-.5);
        float graze=1.-clamp(dot(n,eye),0.,1.);
        vec3 paint=outgoingLight;
        if(vLantern.w>3.5 && vLantern.w<4.5){


          float u=across/max(.001,halfWidth), v=p.y/height;
          float sky=smoothstep(.28,.89,v+.26*ray.y+.13*u+.24*dry);
          float reflection=(.095+.68*sky+.37*graze*graze)*(1.-.83*sun);
          paint=mix(paint,vec3(.36,.55,.735),min(.90,reflection));
          paint*=1.08+.54*dry-.12*smoothstep(.51,.99,v);
          paint+=vec3(.022,.018,.011)*(1.-sky);

          vec3 cup=p-eye*max(0.,dot(p.xz,eye.xz)/max(.035,dot(eye.xz,eye.xz)));
          vec3 farSide=2.*cup-p;
          vec2 back=abs(farSide.xz);
          float bar=${n?"min(back.y,abs(.866*back.x-.5*back.y))":"min(min(back.x,back.y),.707*abs(back.x-back.y))"};
          float through=smoothstep(.002,.055,min(farSide.y,height-farSide.y));
          paint*=1.-.145*through*(1.-smoothstep(.003,.017+pixel,bar));

          vec3 q=p-vec3(0.,.002,0.), shape=vec3(1.,2.34,1.);
          float bowl=length(cross(q*shape,normalize(eye*shape)))-.037;
          float d=length(cup.xz);
          float brass=min(bowl,max(d-.014,abs(cup.y-.020)-.011));
          float wick=max(d-.003,abs(cup.y-.035)-.007);
          float lip=1.-smoothstep(.001,.005+pixel,abs(cup.y-.021));
          vec3 brassPaint=vec3(.15,.083,.041)*(.68+.56*sun+.84*lip);
          paint*=.62+.38*smoothstep(-.017,.012,cup.y);
          paint=mix(paint,brassPaint,.74*(1.-smoothstep(-.004,.006+pixel,min(brass,wick))));
          float streak=v-.105*u+.11*ray.y-.15*ray.x+.18*dry;
          float wide=1.-smoothstep(.03,.16,abs(streak-.64));
          float line=1.-smoothstep(.002,.022+2.*pixel,abs(streak-.793));
          vec3 gleam=mix(vec3(.75,.87,.95),vec3(1.,.96,.74),sun);
          paint=mix(paint,gleam,(.35*wide+.30*line*fine)*(.65+.35*ray.x));


          float bevel=1.-smoothstep(.0006,.0024+pixel,abs(seam-.013));
          float flare=1.-smoothstep(.03,.18,abs(u+.56+.19*ray.x-.21*v));
          paint+=gleam*(.16*fine*bevel+.117*flare*smoothstep(.16,.70,v)+.09*wash.a+.048*wash.b);
          ${n?"":`
          vec2 fl=vec2(length(cup.xz),cup.y-.092); float body=length(vec2(fl.x*(1.+5.*max(0.,fl.y+.012)),fl.y*.40)), halo=exp(-22.*length(vec2(fl.x,fl.y*.72)));
          vec3 lit=vec3(1.02,.60,.205)*(.50+.70*halo)*(1.+.30*dry)+vec3(.10,.09,.07)*wide*(1.-sky);
          lit=mix(lit,vec3(1.30,1.05,.62),1.-smoothstep(.006,.013+pixel,body));
          paint=mix(paint,lit,.88-.34*graze*graze);`}
          paint*=(.46+.54*smoothstep(.003,.021,seam))*(.45+.55*smoothstep(.001,.033,inset));
        }else{


          float flash=1.-smoothstep(.035,.32,abs(ray.y-.32*ray.x-.17));
          vec3 gold=vec3(.48,.272,.093)*(.40+.53*sun+.23*flash+dry);
          paint*=.81+dry+.18*n.x+.13*n.y;
          paint+=vec3(.016,.019,.025)*(.58+.75*graze+.68*ray.y);
          paint+=gold*(.03+.21*flash+.11*graze*graze+.12*wash.b+.22*wash.a);
          if(vLantern.w<1.5 && abs(n.z)>.8){
            vec2 plate=abs(p.xy-vec2(0.,${n?".245":".382"}));
            float pin=length(plate-vec2(0.,${n?".092":".096"}));
            float edge=min(${n?".047":".0525"}-plate.x,${n?".112":".1195"}-plate.y);
            paint*=.70+.30*smoothstep(.002,.009,edge);
            paint+=gold*fine*(.31*(1.-smoothstep(.0005,.002+pixel,abs(edge-.005)))
                   +.94*(1.-smoothstep(.004,.008+pixel,pin)));
          }else if((vLantern.w>2.5 && vLantern.w<3.5) || vLantern.w>5.5){
            bool cap=vLantern.w<3.5;
            float y=cap?p.y-height:-p.y;
            float band=min(abs(y-.010),abs(y-(cap?.090:.046)));
            float rib=1.-smoothstep(.0007,.003+pixel,abs(band-.004));
            paint*=.80+.32*smoothstep(.0,.018,y);
            paint+=gold*fine*(.54*(1.-smoothstep(.001,.004+pixel,band))+.13*rib);
            if(cap && n.y>0.){
              float vent=length(vec2(min(abs(across),abs(abs(across)-.014)),max(0.,abs(y-.055)-.003)*.72));
              paint=mix(paint,vec3(.075,.109,.092),.44*smoothstep(.046,.098,y+dry*.2));
              paint+=gold*fine*(.24*(1.-smoothstep(.0004,.003+pixel,seam))
                       +.15*(1.-smoothstep(.003,.006+pixel,vent)));
              paint*=1.-.84*fine*(1.-smoothstep(.0014,.0034+pixel,vent));
            }
          }else if(vLantern.w>4.5){
            paint+=gold*fine*.68*(1.-smoothstep(.001,.004+pixel,abs(inset-.014)));
          }
        }
        outgoingLight=mix(outgoingLight,paint,1.-smoothstep(6.,15.,length(vLantern.xyz))${n?"":"*step(.5,abs(vLantern.w-4.))"});
      }
      #include <opaque_fragment>`)}}var nx=[2.377,1.745,-8.098],ax=e=>e.toFixed(3),es=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${nx.map(ax).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{abs:ar,sin:ts,cos:$d,pow:Zd,max:ei}=Math;function eh(e){let o=0;for(let n=0;n<e.count;n++){if(ar(e.getY(n))>.002)continue;let t=e.getX(n),r=e.getZ(n),a=vt.x[t<0?0:1],s=vt.z[r<0?0:1];ar(t-a)>.17||ar(r-s)>.13||(e.setX(n,a+(t<0?.082:-.082)),e.setZ(n,s+(r<0?.082:-.082)),o++)}return o&&(e.needsUpdate=!0),o}function th(e,o,n){let s=[],A=[],h=[];function d(c,m,g,B,y){let x=c*e*.5,b=m*n*.5,w=ar(x),v=ar(b),l=.082,E=ei(0,w-e*.5+l),I=ei(0,v-n*.5+l),C=1-l/ei(l,Math.sqrt(E*E+I*I)),S=Math.exp(-10*(x-.034)*(x-.034)),M=Zd(ei(0,m),6),Q=(N,V)=>ei(0,1-ar(x-N)/V),z=M*(.023*Q(-.49,.094)+.012*Q(-.254,.042)+.027*Q(.49,.061)+.009*Q(.394,.092)),T=.0029*ts(17*x+7*b)+.002*ts(4*x-22*b+.7),k=Zd(ar(c),6),D=o*.5-B+T-.007*S-.003*M-z*y,R=.0023*$d(32*x+3*b)+.003*ts(12*x+7*b),L=x-c*(g+E*C)-c*k*(.006+.008*$d(14*b)+.002*ts(19*b+D*74)),P=b-m*(g+I*C)-M*(.006+.01*S+R+z*y*.69);s.push(L,D,P);let W=(.94+.027*ts(16*x+3*m)+.034*ts(3*x-8*b)+S*.106)*(1-.27*z/.024)*(1+.092*y);return A.push(.52*W,.437*W,.32*W),s.length/3-1}for(let c=0;c<=16;c++)for(let m=0;m<=36;m++){let g=d(2*m/36-1,2*c/16-1,.034,0,0);!m||!c||(m===1&&c===1||m===36&&c===16?h.push(g-37-1,g-1,g,g-37-1,g,g-37):h.push(g-37-1,g-1,g-37,g-37,g-1,g))}let p=[];for(let c=0;c<36;c++)p.push(c);for(let c=0;c<16;c++)p.push(c*37+36);for(let c=36;c>0;c--)p.push(592+c);for(let c=16;c>0;c--)p.push(c*37);let f=p;for(let[c,m,g]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,o,0]]){let B=p.map(y=>d(2*(y%37)/36-1,2*Math.floor(y/37)/16-1,c,m,g));for(let y=0;y<B.length;y++){let x=(y+1)%B.length;h.push(f[y],f[x],B[y],f[x],B[x],B[y])}f=B}let i=d(0,0,0,o,0);for(let c=0;c<f.length;c++)h.push(f[c],f[(c+1)%f.length],i);let u=new et;return u.setAttribute("position",new Ye(s,3)),u.setAttribute("color",new Ye(A,3)),u.setIndex(h),u.computeVertexNormals(),u}function oh(e){let o=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=t=>{o(t),t.uniforms.uGardenBrush=wo(),t.vertexShader=`varying vec3 vStone;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),t.fragmentShader=`varying vec3 vStone;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 p=vStone-vec3(2.229,.075,1.014);
        vec2 paper=vec2(p.x-.411*p.z-.634*p.y,p.z-.949*p.y+.113*p.x);
        vec4 mineral=texture2D(uGardenBrush,paper*vec2(.98,1.28)+.14);
        vec4 salt=texture2D(uGardenBrush,paper*vec2(2.13,3.26)+mineral.r*.048);
        float side=smoothstep(.008,.027,-p.y);
        float wear=(1.-smoothstep(.19,.67,abs(p.x)))*(1.-side);
        float seam=p.y-.006*sin(10.*p.x+3.*p.z)-.011*mineral.g-.006*salt.r;
        float grain=.5+.5*sin(178.*seam+mineral.r*2.1);
        float vein=1.-smoothstep(.0008,.0038+fwidth(seam),abs(seam+.075));
        float tooth=.062*mineral.b-.122*salt.a-.104*salt.b;
        float shade=.782+.355*mineral.r+.201*(mineral.g-.5)+.222*(salt.r-.5);
        shade+=tooth*(1.-.52*wear);
        shade+=side*(.115*grain-.083-.21*vein*mineral.g);


        vec4 grit=texture2D(uGardenBrush,paper*vec2(5.27,6.18)+.047*salt.gr);
        float line=p.x+.481*p.z+.321+.009*sin(p.z*29.)+.009*(salt.g-.5)+.048*(mineral.g-.5);
        float tip=smoothstep(.009,.183,p.z);
        float hair=fwidth(line);
        float fault=tip*(1.-smoothstep(.0005,.0029+hair,abs(line)))*.003/(.003+hair);
        float chalk=tip*(1.-smoothstep(.001,.004+hair,abs(line-.004)))*.004/(.004+hair);
        shade+=.104*chalk-.59*fault+.11*(grit.g-.5)-.36*grit.a+.11*grit.b;
        float dry=smoothstep(-.147,-.065,seam);
        float stain=smoothstep(.59,.83,mineral.g+.4*salt.b)*(1.-dry);
        vec3 moss=vec3(.087,.111,.029)*(.54+.88*salt.g);
        vec3 c=diffuseColor.rgb*shade;
        c=mix(c,moss,.72*stain);
        c*=mix(vec3(.212,.224,.189),vec3(1.),dry);
        float jamb=(1.-smoothstep(-.288,-.19,p.z));
        c*=1.-.47*jamb;
        diffuseColor.rgb=c+(.128*mineral.a+.065*salt.a)*(1.-side);
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var nh=`
vec3 stepOak(vec3 p,vec3 c) {
  float x=p.x-1.466, a=abs(x);
  bool high=p.y>.138||p.z> -8.101;
  float top=high?.25:.135;
  float y=top-p.y;
  float pitch=high?.18:.19666;
  float depth=-p.z-(high?7.67:8.1);
  float board=clamp(floor(depth/pitch),0.,2.);
  float across=depth-pitch*(board+.5);
  float gap=pitch*.5-abs(across);
  float end=(high?.757:.918)-a;
  float i=board+(high?4.:0.);


  float rim=smoothstep(.002,.011,y);
  vec2 paper=vec2(x,across+sign(across)*y*rim)+i*vec2(.305,.219);
  float endFace=smoothstep(-.005,.005,.006-end);
  float apron=smoothstep(.048,.057,y);
  vec2 section=vec2(p.z,y)+.12*i;
  paper=mix(paper,vec2(x,y-.25),apron);
  paper=mix(paper,section,endFace);
  vec3 grain=texture2D(uTimber,paper*vec2(.583,1.48)).rgb;
  vec3 split=texture2D(uTimber,paper*vec2(1.6,3.36)).rgb;
  float knots=smoothstep(.19,.295,grain.r);
  float wear=(1.-smoothstep(.17,.605,a+.063*split.b))*(1.-rim);
  float k=.792+1.043*(grain.r-.417)+.63*(split.r-.46)-.437*grain.g-.19*split.g;
  vec3 timber=mix(vec3(.184,.099,.051),vec3(.218,.153,.095),.53+.42*sin(7.7*i));
  timber*=vec3(.91,.938,1.)*k*(.75+.25*knots);
  vec3 oak=timber+.23*c;
  vec4 water=texture2D(uGardenBrush,paper*vec2(1.23,1.97));
  float frost=smoothstep(.54,.82,water.r+.114*grain.g);
  oak*=.89+.21*water.g;
  oak=mix(oak,oak*vec3(.79,.905,1.21)+vec3(.039,.04,.038),.69*frost);
  oak+=vec3(.04,.026,.017)*water.b;
  oak=mix(oak,oak*1.14+vec3(.061,.051,.03),wear);
  float seam=(1.-smoothstep(.001,.009,gap))*(1.-rim);
  float bright=(1.-smoothstep(.0,.005,abs(gap-.012)))*(1.-rim);
  float front=1.-smoothstep(.008,.021,pitch*.5-across);
  float polish=.55+.68*split.b-.21*grain.g;
  oak*=1.-.64*seam-.29*rim;
  oak+=vec3(.098,.077,.04)*(bright+.53*front)*polish;
  if(endFace>.01){
    vec2 q=vec2(across+.096*cos(i),y+.112+.042*sin(i));
    float rings=sin(431.*length(q)+3.*split.r);
    vec3 cut=vec3(.26,.168,.092)*(.59+.59*split.r+.23*rings);
    oak=mix(oak,cut*(.84-.31*rim),endFace);
  }
  float boundary=1.-smoothstep(.001,.008,gap);
  oak*=1.-.54*boundary*(1.-apron);
  float pins=length(vec2(end-.064,across-.021*cos(12.*i)));
  float polishPin=(1.-smoothstep(.004,.008,pins))*(1.-rim);
  float seat=1.-smoothstep(.007,.018,pins);
  vec3 tack=vec3(.108,.068,.027)+vec3(.49,.322,.15)*smoothstep(-.004,.004,across-.021*cos(12.*i));
  oak=mix(oak*(1.-.69*seat),tack,polishPin);

  float crown=.46+.39*smoothstep(.054,.099,y);
  vec3 skirt=mix(vec3(.144,.079,.047),vec3(.096,.065,.048),split.b);
  oak=mix(oak,skirt*(.61+.92*grain.r-.54*grain.g+.047*water.r)*crown,apron);
  float dry=smoothstep(-.018,.123,p.y+.039*(grain.r-.5));
  float stop=high?abs(p.z+7.805):length(max(vec2(a-.733,-p.z-8.202),vec2(0.)));

  vec2 boot=max(abs(vec2(p.x-.665,p.z+8.385))-vec2(.070,.105),vec2(0.));
  if(!high)oak*=1.-.62*(1.-smoothstep(.004,.075,length(boot)))*(1.-apron);
  return oak*(.34+.66*dry)*(.35+.65*smoothstep(.0,.126,stop));
}`;var rx=`
float woHash(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float woNoise(vec2 p){ vec2 i=floor(p),u=fract(p); u=u*u*(3.-2.*u); return mix(mix(woHash(i),woHash(i+vec2(1.,0.)),u.x),mix(woHash(i+vec2(0.,1.)),woHash(i+1.),u.x),u.y); }
vec3 wornOak(vec3 crisp,vec3 soft,vec2 uv,vec3 p,vec3 n){
  float px=length(fwidth(p)), near=1.-smoothstep(.003,.014,px);
  vec3 c=mix(soft,crisp,.34);

  bool box=p.x>3.62&&p.x<5.72&&p.y>.50&&p.y<1.115&&p.z<-7.766, knee=box&&p.y<.82; float seam=0.;
  if(box){
    float cut=knee?floor(p.x*2.)*.37:step(.957,p.y)*.61+step(1.080,p.y)*.23; uv=(knee?vec2(p.y-.55*p.z,p.x+.35*p.z):vec2(p.x+cut*7.,p.y+.8*p.z))/3.+cut;
    c=mix(vec3(.072,.041,.025),mix(soft,crisp,.12),knee?0.:.55);
    float fine=1.-smoothstep(.0008,.0030,px), pore=woNoise(vec2(uv.x*96.,uv.y*2700.)), ring=woNoise(vec2(uv.x*7.,uv.y*330.+2.*woNoise(uv*vec2(9.,24.))));
    c*=(.86+.30*ring)*(1.-.42*fine*smoothstep(.60,.86,pore));
    if(!knee){ float d=abs(p.y-.957); seam=1.-smoothstep(.0012,.0026+px,d); c*=1.+.30*fine*(1.-smoothstep(.001,.004,abs(p.y-.9525))); }
  }
  float wash=woNoise(uv*vec2(5.,21.)+3.), bristle=woNoise(vec2(uv.x*17.+wash,uv.y*190.)), hair=woNoise(vec2(uv.x*46.,uv.y*620.));
  float grey=dot(c,vec3(.30,.59,.11));
  c=mix(c*vec3(1.24,1.03,.84),vec3(grey)*vec3(1.42,1.34,1.22),.55*smoothstep(.46,.80,wash*.72+bristle*.28));
  c*=.80+.34*bristle+.12*(hair-.5)*near;
  c*=1.-.46*near*smoothstep(.80,.90,bristle)*smoothstep(.40,.62,woNoise(vec2(uv.x*9.,uv.y*190.+7.)));
  c*=1.+.34*smoothstep(.45,.95,n.y);
  c*=1.-.72*seam;

  if(p.x>3.62&&p.x<5.72&&p.y>.82&&p.y<1.115&&p.z<-7.95){
    float foot=smoothstep(.98,.85,p.y); c*=mix(vec3(1.),vec3(.70,.73,.66),foot*(.55+.45*woNoise(vec2(p.x*7.,p.y*16.))));
    c*=1.-.34*smoothstep(1.00,1.075,p.y)*(1.-smoothstep(1.075,1.082,p.y)); c*=1.+.42*smoothstep(1.080,1.086,p.y)*woNoise(vec2(p.x*24.,2.));
  }
  return c;
}`,sx=`




vec2 rearGrain(vec3 p,out vec2 cut){
  cut=vec2(.073,1.);
  bool shutter=p.y>2.7&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262;
  float pitch=0., at=0.;
  if(shutter){
    cut.x=.24+.60*(1.-smoothstep(.01,.21,min(abs(p.y-2.815),abs(p.y-4.092))));
    if(p.z> -7.8885){ pitch=.099; at=(p.x-(p.x>1.5?4.6655:-1.6345))/pitch-8.157; }
  }else if(p.y>2.40&&p.y<2.66&&abs(p.x-1.466)<.83&&p.z> -8.272){ pitch=.165; at=(p.x-1.466)/pitch; cut.x=.18; }
  if(pitch==0.){
    vec2 grain=p.xy+vec2(.6,.34)*p.z;
    return p.y<2.25&&abs(p.x-1.466)<.69||p.y<.812&&p.x>3.5?grain.yx:grain;
  }
  float n=floor(at), edge=(.5-abs(at-n-.5))*pitch, foot=fwidth(p.x)+1e-5;
  cut.y=(1.-.62*(1.-smoothstep(.0010,.0030+foot,edge))/(1.+foot*180.))*(1.+.17*(1.-smoothstep(.003,.0085,abs(edge-.0065)))*step(foot,.006));
  return shutter?vec2(p.y+.31*n,p.x*1.4+.173*n):vec2(p.z+.27*n,p.x+.41*n);
}`;function P0(e,o,n,t,r,a=null,s=!1){let A=s&&e.userData?.lantern;e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uGardenSun:o,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s&&(h.uniforms.uTimber=Qn(),h.vertexShader=`varying vec3 vPlank;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),h.fragmentShader=`uniform mat4 modelMatrix;
`+es+Rn+nh+sx+rx+`varying vec3 vPlank;
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26${A?" && vLantern.w<.5":""}){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),s&&(h.uniforms.uGardenBrush=wo()),a&&(h.uniforms.uSillFlowerDetail={value:a},h.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),h.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+h.fragmentShader),h.vertexShader=h.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),h.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+h.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),h.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+t+h.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uGardenSun,uGardenLive));
      float facing=sceneFacing(vGardenNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uGardenLive);
      outgoingLight=diffuseColor.rgb*(.72+.60*facing*visibility)*sceneShadowContrast(facing*visibility);
      ${s?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${a?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!a+"-"+s,A&&N0(e,A,!1)}var ix=`
uniform sampler2D uSillField;
uniform vec2 uSillFieldMin, uSillFieldSize;
uniform float uSillTime;
uniform mat3 uSillWorldToLocal;
vec3 sillBreeze(vec3 p) {
  vec3 world = (modelMatrix * vec4(p, 1.)).xyz;
  vec2 uv = clamp((world.xz-uSillFieldMin)/uSillFieldSize, 0., 1.);
  vec3 field = texture2D(uSillField, uv).xyz;
  vec2 direction = length(field.xy)>.00001 ? normalize(field.xy) : normalize(vec2(.92,.39));
  vec2 bow = field.xy*.9;
  bow *= inversesqrt(1.+dot(bow,bow)/(.035*.035));
  float phase = p.x*.85+p.z*.35;
  float amplitude = min(.034,field.z*.012);
  vec2 rock = direction*sin(uSillTime*1.55+phase)
    +vec2(-direction.y,direction.x)*sin(uSillTime*1.13+phase+.8)*.20;
  vec2 offset = bow+rock*amplitude;
  return uSillWorldToLocal*vec3(offset.x,0.,offset.y);
}
float stemLength(vec3 p) { return p.z>0.?.43:.357; }
float sillFlex(vec3 p) {


  float lip=p.z<0.?1.12:(p.x<0.?.611:.568);
  float rise=p.y-lip;
  if(p.z>1.076&&rise<0.)rise=-.5*rise;
  return clamp(rise/stemLength(p),0.,1.);
}
`;function ah(e,o,n,t){let r=e.onBeforeCompile,a=e.customProgramCacheKey.bind(e);e.onBeforeCompile=s=>{r(s),e.isMeshDepthMaterial||lu(s),Object.assign(s.uniforms,{uSillField:o.uTex,uSillFieldMin:o.uMin,uSillFieldSize:o.uSize,uSillTime:n,uSillWorldToLocal:{value:t}}),s.vertexShader=ix+s.vertexShader,s.vertexShader=s.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>a()+"-sill-wind-v369g"}var cx=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],lx=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),go=new Set(cx.filter(e=>!lx.has(e))),rh=[...go].map(e=>{let o="LOOK_"+e.toUpperCase();return`#ifndef ${o}
#define ${o}
#endif
`}).join("");var sr=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,rr=16,dn={rect:{value:Array.from({length:rr},()=>new Bt(0,0,-1,-1))},no:{value:new Float32Array(rr)},span:{value:Array.from({length:4},()=>new De(0,0))},kind:{value:new Float32Array(rr)},n:0},ti=[];function sh(e,o=!1,n=-3.52,t=1.47){if(dn.n>=rr)return;let r=e.max.x-e.min.x,a=e.max.z-e.min.z,s={rect:null,wall:0,kind:o?1:0,no:dn.n++};a<r?(s.rect=[e.min.x,e.min.y,e.max.x,e.max.y],s.wall=e.min.z>n?0:1):(s.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],s.wall=e.min.x<t?2:3),ti.push(s),ti.sort((A,h)=>A.wall-h.wall||A.no-h.no),ti.forEach((A,h)=>{dn.rect.value[h].fromArray(A.rect),dn.kind.value[h]=A.kind,dn.no.value[h]=A.no}),dn.span.value.forEach((A,h)=>A.set(ti.filter(d=>d.wall<h).length,ti.filter(d=>d.wall<=h).length))}var ih=`uniform vec4 uHwOpen[${rr}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${rr}], uHwOpenKind[${rr}];
`,ch=`{
  float near=uShLite>1.5?0.:hwNear();
  if(near>0.){
    vec2 q=vPlasterLocal.xy; float h=vPlasterLocal.z;
    float gable=wall;
    float along=mix(q.x,q.y,gable);
    float wallId=gable>.5 ? (q.x<.5*(uWearBounds.x+uWearBounds.z)?2.:3.) : (q.y<.5*(uWearBounds.y+uWearBounds.w)?0.:1.);


    float quiet=wallId<.5 ? 1. : gable*(1.-smoothstep(.06,.52,q.y-uWearBounds.y));
    vec2 wp=vec2(along+wallId*23.7,h);
    vec3 W=vec3(1.);

    float m1=hwNoise(wp*vec2(1.5,1.9)), m2=hwNoise(wp*vec2(.55,.70)+5.3);
    vec2 brush=vec2(wp.x,wp.y+.08*wp.x+.16*m1);
    float dry=hwNoise(brush*vec2(7.,28.));
    float skip=hwNoise(brush*vec2(2.8,9.)+.27*dry);
    float detail=1.-smoothstep(.014,.05,length(fwidth(wp)));
    float scuff=hwNoise(brush*vec2(16.,48.)+.32*dry);



    float brushwork=.019*(m1-.5)+.029*(m2-.5)+.021*(skip-.5)
         +detail*(.033*(scuff-.5)+.023*(dry-.5));
    W*=1.+brushwork;
    if(wallId>.5){
      float wash=.44*m1+.31*m2+.17*skip+.08*dry;
      float rim=1.-smoothstep(.004,.042,abs(wash-.413));
      float chalk=smoothstep(.525,.672,wash);
      vec3 coat=vec3(.046,.044,.04)*chalk-vec3(.029,.038,.04)*rim*detail*skip;
      coat+=brushwork*1.65+.048*(m2-.5);
      W+=coat*(1.+.51*gable)*(1.-quiet);
    }

    float hg=h-.06;
    float rag=hwNoise(vec2(along*1.9+wallId*7.,.5));
    float damp=1.-smoothstep(-.05,.38+.30*rag,hg);
    W*=mix(vec3(1.),vec3(.50,.55,.62),damp*mix(.68,.90,quiet));

    float top=.72+.34*hwNoise(vec2(along*1.25+wallId*3.,2.));
    float splash=(1.-smoothstep(top-.38,top,hg))*(.50+.50*hwNoise(wp*vec2(3.1,4.7)+2.));
    W*=mix(vec3(1.),vec3(.80,.73,.62),splash*mix(.404,.29,quiet));


    float eaveH=4.39, gTop=mix(8.165-.812*abs(q.y-3.52),4.39,meld);
    float underTop=mix(eaveH,gTop,gable)-h;
    float overhang=(1.-smoothstep(0.,mix(1.1,.65,gable*(1.-meld)),underTop));
    W*=mix(vec3(1.),vec3(.42,.45,.56),overhang*sqrt(overhang));


    if(wallId<.5){
      float lamp=1.-smoothstep(.09,.22,length(vec2(along-1.19,(h-1.44)*.64)));
      W*=1.-vec3(.18,.19,.17)*lamp;

      float dx=along<2.?along+1.921:along-5.838;
      float y=h+(along<2.?0.:.043);
      vec2 stop=max(vec2(0.),abs(vec2(dx,y-.49))-vec2(.478,.103));
      float kneeDist=length(max(vec2(0.),abs(vec2(abs(dx)-.322,y-.331))-vec2(.025,.082)));
      float shade=.37*(1.-smoothstep(.0,.114,length(stop)));
      shade+=.21*(1.-smoothstep(.02,.21,length(stop+vec2(.019,.029))));
      shade+=.32*(1.-smoothstep(.0,.067,kneeDist));
      W*=1.-vec3(.93,1.,.91)*shade;
    }
    float apron=0., reveal=0., lip=0., sill=0., streak=0.;
    vec2 own=uHwOpenSpan[int(wallId+.5)];
    for(int i=int(own.x+.5);i<int(own.y+.5);i++){
      vec4 r=uHwOpen[i];
      vec2 c=.5*(r.xy+r.zw), e=.5*(r.zw-r.xy);
      vec2 d=abs(vec2(along,h)-c)-e;
      if(d.x>.27||d.y>(h>c.y?.30:1.48)) continue;
      float sd=length(max(d,0.))+min(max(d.x,d.y),0.);
      reveal=max(reveal,(1.-smoothstep(.0,.075,sd))*step(0.,sd)*mix(.75,1.,step(c.y,h)));



      vec2 under=vec2(along,h)-c+vec2(.056,.059);
      vec2 surround=abs(under)-e-vec2(.067,.091);
      float falloff=length(max(vec2(0.),surround));
      apron=max(apron,(1.-smoothstep(.0,.142,falloff))*step(0.,sd));
      float outside=sd-mix(.038,.085,uHwOpenKind[i])+.012*(dry-.5);
      lip=max(lip,1.-smoothstep(.001,.022,abs(outside)));
      if(uHwOpenKind[i]>.5 || wallId<.5) continue;
      float x=along-c.x, below=r.y-.07-h;
      float inX=1.-smoothstep(e.x+.03,e.x+.11,abs(x));
      sill=max(sill,inX*step(0.,below)*(1.-smoothstep(0.,.20,below)));
      if(below>0. && below<1.4 && abs(x)<e.x+.16){
        float wob=x+.010*sin(below*7.+c.x*3.);
        float k=floor(wob/.09), f=fract(wob/.09);
        float hk=hwHash(vec2(k+uHwOpenNo[i]*13.,c.y));
        float len=.25+.65*hwHash(vec2(k,uHwOpenNo[i]+.5));
        float col=smoothstep(.05,.50,f)*(1.-smoothstep(.50,.95,f))*step(.72,hk)*(1.-smoothstep(.0,len,below));

        float endD=abs(abs(x)-e.x-.015);
        float ends=(1.-smoothstep(.01,.075,endD))*(1.-smoothstep(.0,.55+.45*hwHash(vec2(sign(x)+uHwOpenNo[i],2.)),below));
        streak=max(streak,max(col*.55,ends)*(1.-smoothstep(e.x+.10,e.x+.16,abs(x))));
      }
    }
    W*=mix(vec3(1.),vec3(.68,.72,.81),apron*.72);
    W*=mix(vec3(1.),vec3(.48,.49,.57),reveal*.89);
    W+=vec3(.13,.11,.086)*lip*(.4+.6*skip)*(1.-smoothstep(.012,.055,fwidth(along)));
    W*=mix(vec3(1.),vec3(.44,.46,.53),sill*.85);
    W*=mix(vec3(1.),vec3(.72,.68,.62),streak*.42);
    float exposed=max(splash,max(streak,sill));
    float chip=(.49*skip+.3*dry+.21*m1)+.25*exposed;
    if(wallId>.5) W*=mix(vec3(1.),vec3(.84,.67,.57),smoothstep(.767,.88,chip)*(.16+.52*exposed)*(1.-quiet));
    W*=mix(vec3(1.),vec3(.72,.78,.93),.55*overhang+.32*reveal);


    if(wallId==1.){
      float grain=hwNoise(wp*vec2(5.,12.));
      float mineral=hwNoise(wp*vec2(2.2,3.4)+grain*.32);
      float tide=1.-smoothstep(.046,.375,hg+.145*(mineral-.5));
      float rub=smoothstep(.49,.77,.48*mineral+.33*dry+.19*grain);
      W*=mix(vec3(1.),vec3(.914,.819,.726),tide*(.4+.64*rub));
      W+=vec3(.058,.054,.041)*rub*splash;


      float frameDist=min(abs(along-4.6655),abs(along+1.6345));
      vec2 shutter=max(abs(vec2(frameDist-.857,h-3.435))-vec2(.241,.62),0.);
      vec2 hood=max(abs(vec2(along-1.466,h-2.417))-vec2(.774,.064),0.);
      float contact=.24*(1.-smoothstep(0.,.126,length(shutter)));
      contact+=.35*(1.-smoothstep(.01,.236,length(hood)));
      float boxWidth=1.-smoothstep(.90,1.11,abs(along-4.666));
      contact+=.32*boxWidth*(1.-smoothstep(.045,.272,abs(h-.923)));
      W*=1.-contact*vec3(1.,.96,.83);

      float drain=abs(abs(along-4.666)-.816+.024*(grain-.5));
      float trail=(1.-smoothstep(.001,.084,drain))*(1.-smoothstep(.12,.58,.86-h));
      W*=mix(vec3(1.),vec3(.76,.78,.73),trail*step(h,.86)*(.24+.31*skip));
    }
    outgoingLight*=mix(vec3(1.),W,near);
  }
}`,lh=`{
  float rear=step(vRoofLocal.z,-3.52);
  float course=(vRoofLocal.y-mix(4.451,4.436,rear))/mix(.3768,.3775,rear);
  float col=(u+5.246)/.2685;


  float dx=length(vec2(dFdx(col),dFdy(col)));
  float dy=length(vec2(dFdx(course),dFdy(course)));
  float rolls=1.-smoothstep(.19,.54,dx);
  float rows=1.-smoothstep(.13,.50,dy);
  float tile=min(rows,rolls);
  float tiny=smoothstep(.40,1.,max(dx,dy));
  float paint=smoothstep(13.,51.,distRoof);
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  vec3 wash=softPic(map,vMapUv,5.).rgb*diffuse;
  wash=mix(wash,vec3(.532,.206,.086),(.68-.15*tile+.26*tiny)*roofFar);
  outgoingLight*=mix(vec3(1.),wash/max(baseTile,vec3(.018)),.75+.24*roofFar);
  #endif
  if(paint>0.){
    float pool=hwNoise(vec2(u*.69,v*.61));
    float ink=hwNoise(vec2(u*1.41+.16*course,course*.74)+17.*rear);
    float daub=mix(hwNoise(vec2(u*2.9+course*.28,course*1.18)),.5,.65*tiny);

    float patchy=smoothstep(.18,.79,.37*pool+.43*ink+.20*daub);
    vec3 fired=mix(vec3(.843,.649,.617),vec3(1.118,1.126,1.13),patchy);
    float tileFace=smoothstep(-.23,.29,course)*(1.-smoothstep(9.63,10.23,course));
    float joint=0., barrel=0.;
    if(rows+rolls>0. && tileFace>0.){
      float arch=cos(6.283185*(col+.034*(ink-.5)));
      float side=sin(6.283185*col);


      vec2 id=vec2(floor(col+.5),floor(course-.03));
      float tone=hwHash(id+vec2(7.27,5.14));
      float stroke=mix(hwNoise(vec2(u*4.03,course*1.42)+.36*daub),.5,tiny);
      float rake=mix(.53,1.31,smoothstep(.23,.77,.73*stroke+.27*tone));
      float crown=(.079*arch+.061*side+.014*(arch*arch-.5));
      barrel=rolls*crown*rake;
      float wobble=.095*(daub-.5)+.053*(ink-.5)+.077*(stroke-.5)*tile;
      float band=fract(course-.03+wobble-.046*arch*rolls);
      float w=min(dy,.35);
      float shade=1.-smoothstep(.013,.137+w*.59,abs(fract(band+.591)-.5));
      float sun=1.-smoothstep(.012,.108+w*.56,abs(fract(band+.445)-.5));
      float accent=smoothstep(.27,.73,.63*stroke+.37*daub);
      joint=rows*(.013+.142*sun*(.41+accent)-.218*shade)*(.48+.94*accent);
      barrel+=tile*((tone-.5)*.212+(stroke-.5)*.06);
      fired*=mix(vec3(1.),mix(vec3(1.035,1.02,.92),vec3(.95,.99,1.07),tone),tile);
    }
    float relief=tileFace*(barrel+joint);
    fired=mix(fired,vec3(.994,.957,.959),.43*tiny);
    outgoingLight*=1.+roofFar*.28*(pool-.5);
    float dabs=smoothstep(55.,105.,distRoof);
    outgoingLight*=mix(vec3(1.),fired*(1.+relief*(1.-.65*dabs)),paint);


    if(dabs>0.){
      float lane=(u+5.246)/.537+.10*(hwNoise(vec2(u*.8,v*1.1))-.5), li=floor(lane), lx=(fract(lane)-.5)*.537;
      float run=v/1.25+7.3*hwHash(vec2(li,3.7+rear)), ri=floor(run), ry=fract(run);
      float h=hwHash(vec2(li,ri)+11.3), k=hwHash(vec2(ri,li)+4.1);
      float px=length(vec2(dFdx(u),dFdy(u))), py=length(vec2(dFdx(run),dFdy(run)));
      float wide=(.030+.045*h)*(1.-.5*abs(ry-.4)), from=.06+.22*k, to=.60+.36*h;
      float dab=(1.-smoothstep(wide-.5*px,wide+.7*px,abs(lx+.05*(k-.5))))*smoothstep(from-py,from+py,ry)*(1.-smoothstep(to-py,to+py,ry));
      dab*=step(.14,k)*(.55+.45*h)*(1.-smoothstep(9.4,9.9,course));
      outgoingLight=mix(outgoingLight,mix(outgoingLight*vec3(1.09,1.17,1.10),outgoingLight*vec3(.66,.40,.27),dab),dabs);
    }
  }
}`,fh=`{
  float near=uShLite>1.5?0.:hwNear();
  if(near>0.){
    vec3 rl=vRoofLocal;
    float rear=step(rl.z,-3.52);
    float t=(rl.y-mix(4.451,4.436,rear))/mix(.3768,.3775,rear);
    float colI=floor((rl.x+5.246+.134)/.2685), courseI=floor(t-.03), f=fract(t-.03);
    vec2 id=vec2(colI,courseI);
    float h1=hwHash(id+.5), h2=hwHash(id+vec2(31.7,7.3)), h3=hwHash(id+vec2(5.1,63.2));
    vec3 R=vec3(1.);
    vec3 alb=max(diffuseColor.rgb,vec3(.03));


    float batch=hwFbm(vec2(rl.x*.55,t*.42)+rear*9.);
    vec3 hue=mix(vec3(.727,.308,.115),vec3(.62,.30,.155),smoothstep(.35,.70,batch));
    hue/=dot(hue,vec3(.2126,.7152,.0722));
    R*=mix(vec3(1.),dot(alb,vec3(.2126,.7152,.0722))*hue/alb,.40);



    float kiln=hwNoise(vec2(rl.x*.94+.2*t,t*.73)+rear*13.);
    float glaze=smoothstep(.33,.71,.62*batch+.38*kiln);
    R*=mix(vec3(.79,.53,.52),vec3(1.19,1.06,.91),glaze);
    float foot=1.-smoothstep(.06,.32,fwidth(t));
    float stroke=hwNoise(vec2(rl.x*8.,t*2.6));


    float tooth=hwNoise(vec2(rl.x*34.+stroke*.8,t*4.)+h2);
    float rake=hwNoise(vec2(rl.x*14.+stroke*.26,t*1.38)+3.);
    float fine=foot*(1.-smoothstep(.009,.037,fwidth(rl.x)));
    float seam=f+.075*(stroke-.5)+fine*.047*(tooth-.5);
    R*=1.+fine*((tooth-.5)*.17+(rake-.5)*.29);
    R+=vec3(.22,.17,.10)*fine*smoothstep(.61,.79,.53*rake+.47*tooth);


    float across=(rl.x+5.246)/.2685;
    float row=fract(across+.018*(stroke-.5));
    float arc=cos(6.28318*row);
    float edge=smoothstep(.61,.99,abs(row-.5)*2.);
    float rollOff=1.-smoothstep(.22,.94,fwidth(across));
    R*=1.+rollOff*(.102*arc+.067*sin(6.28318*row)-.079*edge)*(.72+.35*kiln);
    R*=mix(vec3(1.),vec3(.66,.599,.68),smoothstep(.76,.998,seam)*foot*(.79+.21*stroke));
    R+=vec3(.27,.202,.132)*(1.-smoothstep(.01,.124,seam))*foot*(.22+.78*stroke);
    float clayWash=hwNoise(vec2(rl.x*1.86+.44*t,t*.52)+3.);
    R*=mix(vec3(.91,.85,.84),vec3(1.044,1.039,1.07),smoothstep(.32,.71,clayWash));
    R*=1.+(h1-.5)*.078+(stroke-.5)*.155*foot;
    R*=mix(vec3(1.045,.985,.93),vec3(.95,.975,1.02),h2);

    float lifted=step(.93,h3);
    R*=1.+lifted*(hwHash(id+9.9)-.45)*.34;


    vec2 sp=vec2(rl.x,t*.596);
    float sx=fract((rl.x+5.246+.134)/.2685);
    float zone=(1.-smoothstep(.3,2.6,t))+.8*smoothstep(8.4,9.9,t);
    float dens=zone*mix(.50,1.,rear);
    if(dens>=.05){
    float lodge=max(smoothstep(.45,.95,f),1.-smoothstep(.10,.30,min(sx,1.-sx)));
    float clump=hwFbm(sp*vec2(3.3,4.1)+vec2(rear*17.,0.))+.22*lodge;
    float moss=smoothstep(1.01-.30*dens,1.12-.30*dens,clump)*step(.08,dens);
    vec3 mossC=mix(vec3(.060,.070,.018),vec3(.150,.140,.036),hwNoise(sp*9.+3.));

    vec2 cell=floor(sp/.18), cf=fract(sp/.18);
    float lh=hwHash(cell+vec2(rear*7.,3.));
    vec2 ctr=.3+.4*vec2(hwHash(cell+1.7),hwHash(cell+8.3));
    float rad=.16+.20*hwHash(cell+4.4);
    float rr=length(cf-ctr)+.10*(hwNoise((cell+cf)*7.)-.5);
    float lich=(1.-smoothstep(rad*.55,rad,rr))*step(.985-.14*dens,lh)*step(.05,dens);
    R*=mix(vec3(1.),mix(vec3(1.10,1.32,1.50),vec3(1.0,1.18,1.42),hwHash(cell+6.6)),lich*.55);
    R=mix(R,mossC/alb,moss*.48);
    }
    outgoingLight*=mix(vec3(1.),R,near);
  }
}`,Ah=`{
  vec3 cl=vChimneyLocal;
  float around=cl.x+cl.z*1.3;
  float rag=hwNoise(vec2(around*3.1,1.));
  float soot=smoothstep(8.50+.30*rag,8.95,cl.y);

  float footprint=fwidth(cl.y);
  float cap=1.-smoothstep(.034,.163,footprint);
  float lip=1.-smoothstep(.008,.068+footprint*.55,abs(cl.y-8.985));
  outgoingLight*=1.+cap*(.028-.233*lip);
  float run=smoothstep(.50,.70,hwNoise(vec2(around*8.,.0)))*(1.-smoothstep(0.,.35+.45*hwNoise(vec2(around*5.,3.)),8.85-cl.y));
  soot=max(soot,run*.55);
  outgoingLight*=mix(vec3(1.),vec3(.26,.23,.22),soot*.90*max(hwNear(),.39*cap));
}`,fx=`
vec3 oiledPlank(vec3 c,float mean,vec2 p,float id,float fine){
  float art=clamp(dot(c,vec3(.2126,.7152,.0722))/mean,.30,1.45), shift=17.*id;
  float sway=.010*sin(p.y*2.3+id*1.9)+.006*hwNoise(vec2(p.y*3.1,id*5.));
  float figure=hwNoise(vec2((p.x+sway)*46.+shift,p.y*.9+id*3.)), pores=hwNoise(vec2((p.x+sway)*620.+shift,p.y*9.)), wash=hwNoise(vec2(p.x*9.+shift,p.y*1.7+id));
  vec3 oak=mix(vec3(.300,.098,.022),vec3(.640,.270,.072),clamp(.62+.30*(figure-.5)+.26*(wash-.5)+.26*(hwNoise(vec2(id*7.3,2.1))-.5),0.,1.));
  oak*=1.-.12*fine*smoothstep(.62,.92,pores);
  return oak*1.4*mix(1.,art,.34);
}
`,Ax=`{
  vec2 du=vMapUv; float foot=1.-du.y;



  vec2 clear=abs(du-vec2(.855,.455));
  float oldHandle=(1.-smoothstep(.083,.102,clear.x))*(1.-smoothstep(.078,.103,clear.y));
  vec3 timberUnder=texture2D(map,du+vec2(0.,.204)).rgb*diffuse;
  diffuseColor.rgb=mix(diffuseColor.rgb,timberUnder,oldHandle);
  float n=hwFbm(du*vec2(16.,4.5));

  float worn=(1.-smoothstep(.02,.10+.20*n,foot))*smoothstep(.30,.70,.45*hwFbm(du*vec2(7.,11.)+3.)+.55*hwFbm(du*vec2(46.,5.)+7.));
  float l=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(l)*vec3(1.16,1.0,.72)*1.06,worn*.55);
  float kick=1.-smoothstep(.0,.055+.03*n,foot);
  diffuseColor.rgb*=mix(vec3(1.),vec3(.72,.70,.68),kick*.8);

  float brush=hwNoise(du*vec2(98.,8.)+n*2.);
  diffuseColor.rgb*=1.+(brush-.5)*.26*hwNear()*(1.-smoothstep(.003,.012,fwidth(du.x)));


  float fine=1.-smoothstep(.003,.019,fwidth(du.x));
  float joint=du.x<.31?.217:du.x<.505?.405:du.x<.696?.601:.787;
  float board=step(.217,du.x)+step(.405,du.x)+step(.601,du.x)+step(.787,du.x);
  diffuseColor.rgb=timberFinish(diffuseColor.rgb,du.yx*vec2(1.74,1.08)+board*vec2(.39,.137),.12);
  float gap=du.x-joint+.0027*(brush-.5);
  float raised=1.-smoothstep(.001,.009,abs(gap-.010));
  float recess=1.-smoothstep(.001,.010,abs(gap+.003));
  float planks=smoothstep(.012,.027,min(du.y,foot));
  diffuseColor.rgb*=1.-.42*recess*fine*planks;
  diffuseColor.rgb+=vec3(.16,.114,.056)*raised*fine*(.32+.68*n)*planks;
  vec2 knot=vec2((du.x-.338)*18.,(du.y-.765)*8.);
  float ring=length(knot)+.32*n;
  float fibre=.5+.5*sin(25.*du.x+1.8*n+3.*brush+17.*ring);
  diffuseColor.rgb*=1.-.25*fibre*fine*(1.-smoothstep(.38,1.35,ring));
  float rubbed=length((du-vec2(.845,.462))*vec2(7.,9.));
  diffuseColor.rgb*=1.+.29*hwNear()*(1.-smoothstep(.15,.97,rubbed))*(.3+.7*brush);
  vec2 unit=abs(uDoorSize);
  vec3 eye=normalize(vDoorEye);
  bool outside=eye.z*uDoorSize.y>0.;

  if(!outside)diffuseColor.rgb=oiledPlank(diffuseColor.rgb,max(dot(texture2D(map,du,5.).rgb*diffuse,vec3(.2126,.7152,.0722)),.004),du*unit,board,fine);
  float approach=1.-smoothstep(4.,15.,1./gl_FragCoord.w);


  vec2 h=(du-vec2(.823,.454))*unit;
  float edge=max(abs(h.x)-.023,abs(h.y-.009)-.074);
  float rose=1.-smoothstep(-.004,.016,edge);
  vec2 lever=h-vec2(.004,.034);
  lever.x+=clamp(-lever.x,.0,.127);
  float handleCast=1.-smoothstep(.003,.042,length(lever));
  float straps=0.;
  if(outside){
    float width=mix(.034,.013,smoothstep(.076,.241,du.x));
    vec2 d=abs(vec2(du.x-.148,(min(du.y-.006,foot+.006)-.17)*unit.y));
    straps=1.-smoothstep(-.003,.019,max(d.x-.141,d.y-width));
  }
  float jointShade=max(.54*rose+.26*handleCast,.48*straps);
  diffuseColor.rgb*=1.-approach*jointShade;


  vec2 tile=(du-vec2(.5,.198))/vec2(.055,.047);
  float diamond=abs(tile.x)+abs(tile.y);
  float aa=clamp(fwidth(diamond),.008,.26);
  float pane=(1.-smoothstep(.9-aa,.9+aa,diamond))*approach;
  float socket=1.-smoothstep(.955,1.33+aa,abs(tile.x-.034)+abs(tile.y-.044));
  diffuseColor.rgb*=1.-.61*socket*approach;
  if(pane>.002){
    vec2 view=tile+eye.xy*vec2(.66,-.77);
    float horizon=smoothstep(-.075,.19,view.y+.16*view.x+.039*(brush-.5));
    vec3 reflection=outside?mix(vec3(.151,.302,.385),vec3(.066,.124,.135),horizon):
      mix(vec3(.156,.134,.094),vec3(.047,.054,.074),horizon);
    float streak=view.x+.54*view.y+.15;
    float glint=(1.-smoothstep(.043,.139+aa,abs(streak)))+
       .48*(1.-smoothstep(.006,.046+aa,abs(streak-.21)));
    float bevel=smoothstep(.56,.825,diamond);
    vec3 trim=tile.x+tile.y>0.?vec3(.60,.43,.252):vec3(.082,.073,.056);
    reflection+=glint*(outside?vec3(.40,.422,.37):vec3(.36,.216,.081));
    reflection=mix(reflection,trim,.78*bevel);
    reflection+=.09*(1.-abs(eye.z));
    diffuseColor.rgb=mix(diffuseColor.rgb,reflection,pane);
  }
  float side=1.-smoothstep(.0,.035,min(du.x,1.-du.x));
  diffuseColor.rgb*=mix(1.,.86,side*(.5+.5*n));
}`;function uh(e,o){let n=new De(o.x[1]-o.x[0],o.side*(o.y[1]-o.y[0])),t=`
  if(vDoorEye.z*uDoorSize.y>0.)diffuseColor.rgb*=1.+3.4*porchLight(vec3(${o.x[0].toFixed(3)}+vMapUv.x*uDoorSize.x,${o.y[1].toFixed(3)}-vMapUv.y*abs(uDoorSize.y),-7.700),vec3(0.,0.,-1.),1./gl_FragCoord.w);`;e.onBeforeCompile=r=>{r.uniforms.uTimber=Qn(),r.uniforms.uDoorSize={value:n},r.vertexShader=`varying vec3 vDoorEye;
`+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),r.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+(o.side<0?es:"")+Rn+sr+fx+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+Ax+(o.side<0?t:""))},e.customProgramCacheKey=()=>"door-light-v647-"+o.side}var dh=go.has("house");function hh(e,o,n,t,r,a,s=!1){let A=h=>new o.Color(...h.map(d=>d/255)).convertSRGBToLinear();e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uChimneySun:n,uChimneyLive:a,uChimneyLit:{value:A(s?[103,106,98]:dh?[152,120,92]:[169,155,128])},uChimneyShade:{value:A(s?[43,47,43]:dh?[54,41,26]:[49,54,45])},uChimneyMedian:{value:A(s?[147,151,149]:[197,177,151])},uShMatrix:t.matrix,uShMap:t.map,uShSize:t.size,uShOn:t.on,uShLite:t.lite}),h.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),h.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+sr+r+h.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${s?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${s?"":Ah}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+s}var mh=`
uniform float uSkimSea, uSkimTime;
float rippleWeb(vec2 p,float t){
  vec2 q=p+vec2(.37*sin(1.3*p.y+.9*t)+.15*sin(3.7*p.y-1.3*t),.34*sin(1.6*p.x-.8*t)+.14*sin(3.1*p.x+1.1*t));
  float a=1.-abs(sin(1.9*q.x+.7*q.y+.5*t)), b=1.-abs(sin(.8*q.x-2.3*q.y-.4*t));
  float thread=a*a*a+.7*b*b*b, calm=.5+.5*sin(.63*p.x+.41*p.y+.23*t)*sin(.37*p.x-.71*p.y-.17*t+1.);
  return clamp(thread,0.,1.2)*(.12+.88*smoothstep(.30,.85,calm));
}
vec3 waterLight(vec3 c,vec3 at,vec3 n,vec3 key,float over){
  float up=at.y-uSkimSea, faces=max(0.,dot(n,vec3(key.x,-key.y,key.z)))+.42*max(0.,-n.y);
  float on=over*faces*smoothstep(-.02,.05,up)*exp(-1.15*max(up,0.));
  if(on<.01)return c;
  vec2 way=normalize(key.xz); float far=length(cameraPosition-at), web=mix(rippleWeb(3.1*(at.xz-way*up*1.7),uSkimTime),.20,smoothstep(6.,20.,far));
  return c*(1.+on*(.26+1.75*web)*vec3(1.,1.12,1.02))+on*web*vec3(.012,.026,.024);
}
`;var Uo=.05,aa=800,os=720,ns=-12,oi=-20,{smoothstep:ph}=kt;function G0(e,o){return(o===2?.1:.16)*Math.sin(.38*e+o*2.1)+.05*Math.sin(e*1.05+.7)}function as(e,o){return o===1?.34+.07*Math.sin(e*.5+1):o===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function gh(e){let o=367,n=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,t=new Float32Array(aa*os*2);function r(d,p,f,i,u){let c=(d-ns)/Uo-.5,m=(p-oi)/Uo-.5;for(let g=Math.max(0,Math.ceil(m-11));g<=Math.min(os-1,m+11);g++)for(let B=Math.max(0,Math.ceil(c-11));B<=Math.min(aa-1,c+11);B++){let y=(B-c)*Uo,x=(g-m)*Uo,b=y*f+x*i,w=x*f-y*i,v=1-b*b*20-w*w*64,l=1-b*b*3.45-w*w*5.4,E=2*(g*aa+B);v>0&&(t[E]+=u*v*v),l>0&&(t[E+1]+=u*l*l)}}for(let[d,p]of e.entries()){let f=0,i=p.slice(1).map(([m,g],B)=>{let[y,x]=p[B],b=m-y,w=g-x,v=Math.hypot(b,w);return f+=v,{x:y,z:x,u:b/v,v:w/v,start:f-v,end:f}}),u=[132,48,138][d],c=[4.3,3.1,1.35][d];for(let m=0;m<u;m++){let g=m%9===0,B=(n()+n()+n()-1.5)*.78+(g?(m%2?1:-1)*1.13:0),y=6.283*n(),x=.51+.21*n(),b=m%2?1:-1,w=0,v=f-n()**2*c;for(let l=n()*x;l<v;l+=x+.11*(n()-.5)){for(;l>i[w].end;)w++;let E=i[w],I=l-E.start,C=d===1?0:1-ph(l,.15,2.2),S=as(l,d)+.3*C,M=B+.19*Math.sin(y+l*1.12)+.13*(n()-.5),Q=G0(l,d)+S*M+b*(.068+.042*n()),z=E.x+I*E.u-Q*E.v,T=E.z+I*E.v+Q*E.u;r(z,T,E.u,E.v,(g?.72:1)*(1-ph(l,v-.85,v))),b=-b}}}let a=new Uint8Array(t.length);for(let d=0;d<t.length;d+=2)t[d+1]&&(a[d]=Math.round(255*(1-Math.exp(-.154*t[d]))),a[d+1]=Math.round(255*(1-Math.exp(-.027*t[d+1]))));for(let d=Math.floor((11-oi)/Uo);d<os;d++){let p=oi+(d+.5)*Uo;for(let f=Math.floor((9-ns)/Uo);f<(12-ns)/Uo;f++){let i=ns+(f+.5)*Uo,u=Vu(i,p);if(!u)continue;let c=2*(d*aa+f);a[c]=Math.max(a[c],Math.round(255*.73*u)),a[c+1]=Math.max(a[c+1],Math.round(255*.84*Math.sqrt(u)))}}t=null;let s=new Jo(a,aa,os,Sn);s.minFilter=s.magFilter=Ao,s.needsUpdate=!0;let A=new Bt(ns,oi,Uo*aa,Uo*os);function h(d,p,f=0){let i=(d-ns)/Uo-.5,u=(p-oi)/Uo-.5,c=Math.floor(i),m=Math.floor(u);if(c<0||m<0||c>=aa-1||m>=os-1)return 0;let g=(m*aa+c)*2+f,B=g+2*aa;return((a[g]*(1-i+c)+a[g+2]*(i-c))*(1-u+m)+(a[B]*(1-i+c)+a[B+2]*(i-c))*(u-m))/255}return{texture:s,frame:A,sample:h}}var vh=go.has("ground"),xh=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],yh=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],wh=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function ux(e,{N:o,x0:n,z0:t,cw:r,ch:a}){let A=7.839999999999999;for(let h of[xh,wh,yh])for(let d=1;d<h.length;d++){let[p,f]=h[d-1],[i,u]=h[d],c=i-p,m=u-f,g=c*c+m*m,B=Math.max(0,Math.floor((Math.min(p,i)-2.8-n)/r)),y=Math.min(o-1,Math.ceil((Math.max(p,i)+2.8-n)/r)),x=Math.max(0,Math.floor((Math.min(f,u)-2.8-t)/a)),b=Math.min(o-1,Math.ceil((Math.max(f,u)+2.8-t)/a));for(let w=x;w<=b;w++){let v=t+w*a-f;for(let l=B;l<=y;l++){let E=n+l*r-p,I=Math.max(0,Math.min(1,(E*c+v*m)/g)),C=E-I*c,S=v-I*m,M=C*C+S*S;if(M>=A)continue;let Q=(w*o+l)*4;e[Q]=Math.max(e[Q],Math.round(255*(1-rs(1.6,2.8,Math.sqrt(M)))))}}}}var rs=(e,o,n)=>{let t=Math.min(Math.max((n-e)/(o-e),0),1);return t*t*(3-2*t)};function dx(e,o){let n=Math.sin(e*127.1+o*311.7)*43758.5453;return n-Math.floor(n)}function Kl(e,o,n,t=0,r=0){let{N:a,x0:s,z0:A,cw:h,ch:d}=e;function p(c,m,g,B){let y=new Int32Array(a),x=new Float64Array(a),b=Math.floor(c*g+B);for(let w=0;w<a;w++){let v=(c+w*m)*g+B,l=Math.floor(v),E=v-l;y[w]=l-b,x[w]=E*E*(3-2*E)}return{first:b,index:y,weight:x,n:y[a-1]+2}}let f=p(s,h,o,t),i=p(A,d,n,r),u=new Float64Array(f.n*i.n);for(let c=0;c<i.n;c++)for(let m=0;m<f.n;m++)u[m+c*f.n]=dx(f.first+m,i.first+c);return(c,m)=>{let g=f.index[c]+i.index[m]*f.n,B=f.weight[c],y=i.weight[m],x=u[g]*(1-B)+u[g+1]*B,b=u[g+f.n]*(1-B)+u[g+f.n+1]*B;return x*(1-y)+b*y}}function hx({N:e,cw:o,ch:n,h:t},r,a,s){let A=(o+n)*.25,h=Math.max(o,n);for(let d=0,p=0;d<e;d++)for(let f=0;f<e;f++,p++){let i=s[p]-a[p],u=Math.abs(i),c=i-Math.sign(i)*Math.min(A,u*.5);if(u<2*h&&f>0&&f<e-1&&d>0&&d<e-1){let m=(t[p+1]-t[p-1])/(2*o),g=(t[p+e]-t[p-e])/(2*n),B=Math.sqrt(m*m+g*g);if(B>.001){let y=Math.max(-u,Math.min(u,(r-t[p])/B));c+=(y-c)*(1-rs(h,2*h,u))}}s[p]=Math.max(-8,Math.min(8,c))}return s}function Eh(e,o=.02,n={}){let{N:t,x0:r,z0:a,cw:s,ch:A,h}=e,d=Math.hypot(s,A),p=w=>{let v=new Float32Array(t*t);for(let l=0;l<t*t;l++)v[l]=w(l)?1e9:0;for(let l=0;l<t;l++)for(let E=0;E<t;E++){let I=l*t+E;if(!v[I])continue;let C=v[I];E>0&&(C=Math.min(C,v[I-1]+s)),l>0&&(C=Math.min(C,v[I-t]+A),E>0&&(C=Math.min(C,v[I-t-1]+d)),E<t-1&&(C=Math.min(C,v[I-t+1]+d))),v[I]=C}for(let l=t-1;l>=0;l--)for(let E=t-1;E>=0;E--){let I=l*t+E;if(!v[I])continue;let C=v[I];E<t-1&&(C=Math.min(C,v[I+1]+s)),l<t-1&&(C=Math.min(C,v[I+t]+A),E<t-1&&(C=Math.min(C,v[I+t+1]+d)),E>0&&(C=Math.min(C,v[I+t-1]+d))),v[I]=C}return v},f=p(w=>h[w]>o),i=p(w=>!(h[w]>o)),u=hx(e,o,f,i),c=new Uint8Array(t*t*4);ux(c,e);let m=Kl(e,.075,.15,1.3,2.1),g=Kl(e,.17,.3,5,9),B=go.has("band")?Kl(e,.3,.3):null;for(let w=0;w<t;w++)for(let v=0;v<t;v++){let l=w*t+v,E=r+v*s,I=a+w*A,C=Math.max(v-1,0),S=Math.min(v+1,t-1),M=Math.max(w-1,0),Q=Math.min(w+1,t-1),z=(h[w*t+S]-h[w*t+C])/((S-C)*s),T=(h[Q*t+v]-h[M*t+v])/((Q-M)*A),k=Math.sqrt(z*z+1+T*T),D=(-z*.84+.242-T*.485)/k,R=Math.min(Math.max(1+.85*(D/.242-1),.75),1.3),L=.62*(m(v,w)-.5)+.38*(g(v,w)-.5);if(L=Math.tanh(4*L)*.5,R*=1+.3*L,B){let X=Math.hypot(15.3,5.4),ne=((E-11.5)*15.3+(I- -7.7)*5.4)/(X*X),K=-5.4/X,_=15.3/X,F=(E-11.5)*K+(I- -7.7)*_+2.5*(B(v,w)-.5),$=rs(-1,1.5,F)*(1-rs(4,14,F))*rs(-.1,.1,ne)*(1-rs(.92,1.12,ne));R*=1-.52*$}let P=Math.min(1,Math.max(0,.5+(R-1)/.84));c[l*4+1]=Math.round(Math.min(f[l]/6,1)*255),c[l*4+2]=Math.round(P*255),c[l*4+3]=Math.round((.5+u[l]/16)*255)}let y=new Jo(c,t,t,No,uo);y.magFilter=Ao,y.minFilter=Ao,y.generateMipmaps=!1,y.wrapS=y.wrapT=Wi,y.flipY=!1,y.needsUpdate=!0;let x=new Bt(r-.5*s,a-.5*A,t*s,t*A),b=gh([ss,is,cs]);return{tex:y,wear:b,uniforms:{uTurf:{value:null},uBedTile:Ia.bed,uTread:{value:b.texture},uTreadFrame:{value:b.frame},uTreeFoot:{value:new De(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new Bt},uStoneHalf:{value:new De},uHomeFrame:{value:new Bt},uHomeHalf:{value:new De},uGround:{value:y},uGroundBox:{value:x}}}}function Yl(e){let o=[];for(let n=0;n+1<e.length;n++){let t=e[Math.max(n-1,0)],r=e[n],a=e[n+1],s=e[Math.min(n+2,e.length-1)],A=Math.max(1,Math.ceil(Math.hypot(a[0]-r[0],a[1]-r[1])/.8));for(let h=0;h<A;h++){let d=h/A,p=d*d,f=p*d;o.push([0,1].map(i=>.5*(2*r[i]+(-t[i]+a[i])*d+(2*t[i]-5*r[i]+4*a[i]-s[i])*p+(-t[i]+3*r[i]-3*a[i]+s[i])*f)))}}return o.push(e[e.length-1]),o}var jl=e=>e.slice(1).reduce((o,n,t)=>o+Math.hypot(n[0]-e[t][0],n[1]-e[t][1]),0),ss=Yl(xh),is=Yl(wh),cs=Yl(yh),Z6=jl(ss),eE=jl(is),tE=jl(cs),za=rh,ra=Ba+`
uniform vec2 uTreeFoot; uniform vec4 uStoneFrame; uniform vec2 uStoneHalf;
uniform sampler2D uGround; uniform vec4 uGroundBox;
uniform sampler2D uTurf;



float sodLay(vec2 p,float soft){
  vec2 i=floor(p),f=fract(p)-.5;
  vec3 h=fract(sin(vec3(dot(i,vec2(12.71,31.17)),dot(i,vec2(26.95,18.33)),dot(i,vec2(41.92,37.19))))*43758.55);
  float a=(h.x-.5)*2.6,ca=cos(a),sa=sin(a);
  f-=(h.yz-.5)*.26; f=vec2(ca*f.x-sa*f.y,sa*f.x+ca*f.y);
  float t=clamp((f.y+.44)/.88,0.,1.),bend=(h.y-.5)*.34*t*t;
  return (1.-smoothstep(-soft,soft,abs(f.x-bend)-.150*(1.-t)*(.75+.5*h.z)))*(.30+.70*t)*(.72+.28*h.x);
}
vec3 turfSod(vec3 c,vec2 p,float worn,float w){
  float d=distance(cameraPosition.xz,p),k=(1.-smoothstep(4.,10.,d))*(1.-smoothstep(.55,.90,worn));
  if(k<.01)return c;
  float v=max(sodLay(vec2(.92*p.x-.39*p.y,.39*p.x+.92*p.y)/.050,.05+w/.050),max(.80*sodLay(vec2(.62*p.x+.78*p.y,-.78*p.x+.62*p.y)/.036+7.3,.05+w/.036),.55*sodLay(vec2(-.35*p.x+.94*p.y,-.94*p.x-.35*p.y)/.068+3.1,.05+w/.068)));
  k*=1.-smoothstep(.008,.026,w);

  float bare=smoothstep(.06,.30,worn);
  return c*mix(vec3(1.),mix(mix(vec3(.60,.70,.72),vec3(.36,.56,.46),bare),mix(vec3(1.62,1.46,1.02),vec3(1.70,1.86,1.25),bare),v),k);
}
vec3 turfDepth(vec3 c,vec2 p,float worn,float pixel){
  c=turfSod(c,p,worn,pixel);
  vec2 lawn=texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw).rg;
  float under=smoothstep(.0,.40,lawn.g)*smoothstep(.045,.20,lawn.r)*(1.-smoothstep(3.,13.,distance(cameraPosition.xz,p)))*(1.-.72*smoothstep(.06,.34,worn));
  return c*mix(vec3(1.),vec3(.50,.60,.62),under);
}
float gpNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.99,78.23)))*43758.55), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.99,78.23)))*43758.55), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.99,78.23)))*43758.55), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.99,78.23)))*43758.55); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }


vec2 coastPoint(vec2 xz){ return xz-.5*uGroundBox.zw/vec2(textureSize(uGround,0)); }
vec4 groundMask(vec2 xz){ return texture2D(uGround, (xz - uGroundBox.xy) / uGroundBox.zw); }


uniform sampler2D uTread;
uniform sampler2D uBedTile;
uniform vec4 uTreadFrame;
vec2 footTraffic(vec2 p){
  return texture2D(uTread,(p-uTreadFrame.xy)/uTreadFrame.zw).rg;
}
float pathEarth(vec2 traffic,float h){
  float wear=dot(traffic,vec2(.69,.31));
  float tooth=(h-.5)*.31*smoothstep(.025,.23,wear);
  return smoothstep(.120,.585,wear+tooth);
}


float groundBladeScale(vec2 root,float camDist,out float footSink,out float bladeWidth){
  float k=1.;
  float narrow=.5;
  footSink=0.;
  if(groundMask(root).r>.004){
    vec2 tr=footTraffic(root);
    float pressure=dot(tr,vec2(.33,.67));
    float seed=fract(sin(dot(root,vec2(91.7,47.3)))*15731.7);
    float keep=1.-smoothstep(.19,.63,pressure+.14*(tr.x-.35));
    float pressed=smoothstep(.0,.61,sqrt(pressure)*(.89+.21*seed));
    narrow+=.27*pressed;
    k=step(seed,keep)*mix(1.,.074+.076*seed,pressed);

    footSink=-.069*smoothstep(.23,.69,pressure);
  }
  #ifdef LOOK_LAWN
  k*=mix(1.,.89,smoothstep(45.,110.,camDist));
  #endif


  vec2 offset=root-uTreeFoot;
  float d2=dot(offset,offset);
  if(d2<7.3){
    float fringe=fract(sin(dot(root,vec2(41.35,37.12)))*8311.5);
    k*=mix(.30+.30*fringe,1.,smoothstep(.79,3.76+2.73*fringe,d2));
  }
  k*=1.+.105*smoothstep(24.,72.,camDist);
  bladeWidth=mix(1.,k,narrow);


  k*=1.-.50*smoothstep(60.,112.,camDist);
  return k;
}


vec3 gardenContact(vec3 c,vec2 p) {
  if(uStoneHalf.x>.01&&p.x> -9.&&p.x<4.&&p.y<-.45&&p.y> -10.){
    vec2 axis=uStoneFrame.zw, delta=p-uStoneFrame.xy;
    vec2 q=vec2(dot(delta,axis),dot(delta,vec2(-axis.y,axis.x)));


    bool rear=q.y< -5.;
    if(rear)q+=vec2(.763,9.422);
    vec2 size=rear?vec2(.896,.284):uStoneHalf;
    vec2 edge=abs(q)-size;
    if(max(edge.x,edge.y)<.36){
      vec4 tooth=texture2D(uGardenBrush,q*vec2(2.63,3.04));
      float gap=length(max(edge+.037,vec2(0.)))-.037;
      float dirt=1.-smoothstep(.021,.237,gap+.115*(tooth.r-.5));
      float soft=1.-smoothstep(.0,.215,gap);
      float tight=1.-smoothstep(.0,.062,gap);
      float apex=1.-smoothstep(-.006,.019,gap);
      vec3 flecks=mix(vec3(.123,.073,.039),vec3(.337,.293,.181),tooth.g);
      c=mix(c,flecks,dirt*(.27+.55*tooth.b));
      c*=1.+.39*dirt*(tooth.g-.5);
      c*=1.-.39*soft;
      c*=1.-.5*tight;
      return c*(1.-.426*apex);
    }
  }
  if (p.x<8.4||p.x>28.2||p.y>-.8||p.y< -8.8)return c;
  vec2 d;
  if(p.x>25.1){
    vec2 b=p-vec2(26.71,-2.185);
    d=abs(abs(vec2(dot(b,vec2(.788,.6157)),dot(b,vec2(.6157,-.788))))-vec2(.883,.351))-vec2(.065,.058);
  }else if(p.x<14.66&&p.y< -6.68){
    d=vec2(length(p-(p.x<11.?vec2(8.956,-8.255):vec2(14.102,-7.162)))-.068,0.);
  }else return c;
  d=max(d,vec2(0.));
  float r=dot(d,d);
  float dark=.5*(1.-smoothstep(.0,.008,r))+.29*(1.-smoothstep(.0003,.095,r));
  return c*(1.-dark*vec3(.96,1.,.83));
}

float earthLaid=0., earthSun=1.;
float dirtSkin(vec2 p){ return .66*gpNoise(p*vec2(1.7,2.1))+.34*gpNoise(p*4.9+5.); }
vec3 groundDirt(vec3 c,vec2 xz,float footprint){
  if(groundMask(xz).r<.004)return c;
  vec2 tr=footTraffic(xz);
  if(tr.y<.002)return c;
  vec2 paper=vec2(xz.x+.46*xz.y,xz.y-.42*xz.x);
  vec4 wash=texture2D(uGardenBrush,paper*vec2(.24,.41));
  vec4 crumbs=texture2D(uGardenBrush,paper.yx*vec2(.71,.86)+.13*wash.r);

  float nap=.5+.25*(crumbs.r-.5), high=.388+.45*(wash.r-.5);
  float nearDirt=1.-smoothstep(.012,.047,footprint);

  float calm=(1.-smoothstep(.040,.150,footprint))*(1.-smoothstep(26.,44.,length(cameraPosition.xz-xz)));
  float soil=pathEarth(tr,high), trod=pathEarth(tr,.5);
  float pressure=dot(tr,vec2(.7,.3));
  float broken=(crumbs.r-.5)*.88+(crumbs.g-.5)*.46+.39*(nap-.5);
  float middle=4.*soil*(1.-soil);


  soil=clamp(soil+middle*broken+.53*middle*(wash.b-crumbs.b),0.,1.);
  soil=mix(soil,smoothstep(.34,.66,soil+.22*(crumbs.g-.5)),.75*nearDirt);

  float line=max(.018,footprint*2.2), rim=trod+1.9*trod*(1.-trod)*(.70*(gpNoise(xz*vec2(1.5,1.9)+31.)-.5)+.40*(crumbs.r-.5)+.24*(crumbs.g-.5)+.20*(wash.b-crumbs.b));

  float fringe=(1.-smoothstep(4.,9.,distance(cameraPosition.xz,xz)))*step(.12,rim)*step(rim,.80);
  if(fringe>.01) rim-=fringe*(.26*max(sodLay(vec2(.81*xz.x-.59*xz.y,.59*xz.x+.81*xz.y)/.062+5.7,.05+footprint/.062),.8*sodLay(vec2(.45*xz.x+.89*xz.y,-.89*xz.x+.45*xz.y)/.047+2.9,.05+footprint/.047))-.07);
  soil=mix(soil,smoothstep(.45-2.*line,.45+2.*line,rim),.90*calm);

  float lip=calm*nearDirt*smoothstep(.45,.45+line,rim)*(1.-smoothstep(.47,.74,rim+.10*(crumbs.r-.5)));
  float dust=smoothstep(.36,.82,pressure+.16*(wash.r-.5));
  float bank=gpNoise(xz*vec2(2.6,3.9));

  float edge_=mix(.195,.045,nearDirt), bristle=nearDirt*(.30*(crumbs.r-.5)+.16*(crumbs.g-.5));
  float clay=smoothstep(.495-edge_,.495+edge_,.67*wash.r+.33*bank+bristle);
  vec3 pigment=mix(vec3(.55,.325,.172),vec3(.80,.545,.282),clay);
  float dry=smoothstep(.45-.62*edge_,.45+.62*edge_,bank+.19*(crumbs.g-.5)+bristle);
  pigment=mix(pigment,vec3(.91,.665,.372),dry*dust*.50);
  vec3 e=mix(vec3(.522,.365,.142),pigment,.76);
  e*=.83+.245*dust+.23*(wash.g-.5)+.14*(bank-.5);
  e*=1.+nearDirt*(.19*(crumbs.g-.5)+.13*smoothstep(.57,.82,high));
  e+=vec3(.215,.17,.101)*(crumbs.a+.54*mix(wash.b,.5*crumbs.b,nearDirt))+vec3(.21,.15,.08)*crumbs.b*mix(1.,.6,nearDirt);


  float matting=smoothstep(mix(.025,.15,nearDirt),mix(.52,.36,nearDirt),tr.y+.09*broken+.55*bristle);
  vec3 turf=c*mix(1.,.61+.78*nap,matting);
  vec3 straw=mix(turf,vec3(.54,.373,.105),.51+.32*(wash.r-.5));
  turf=mix(turf,straw,matting*(.74+.23*broken));
  turf+=vec3(.23,.155,.051)*matting*(crumbs.a+wash.b);


  float tuft=smoothstep(.30,.67,crumbs.b+.57*wash.b+.32*nap);
  turf=mix(turf,c*vec3(.86,.96,.87),tuft*matting);

  turf=mix(turf,mix(c,c*vec3(1.16,1.04,.80)+vec3(.020,.012,.0),smoothstep(.01,.30,trod+.12*(crumbs.g-.5))),.86*calm);
  e=mix(e,mix(turf,e,mix(.74,1.,calm)),1.-dust);


  vec3 sprouts=mix(c*vec3(.66,.84,.65),vec3(.45,.478,.098),crumbs.g);
  e=mix(e,sprouts,tuft*(1.-dust)*mix(.79,.0,max(calm,.67*nearDirt)));
  e*=1.-.23*middle*smoothstep(.33,.83,bank+.23*broken);


  if(calm>.01){
    vec2 ray=vec2(.866,.500);


    vec2 q=xz+.10*vec2(gpNoise(xz*4.3),gpNoise(xz*4.3+17.));
    float skin=dirtSkin(q)+.20*(dust-.5)+.10*(crumbs.r-.5)+.07*(crumbs.g-.5), worn=smoothstep(.50-line,.50+line,skin), hollow=1.-smoothstep(.335-line,.335+line,skin);
    vec3 laid=mix(vec3(.600,.375,.180),vec3(.795,.530,.258),worn)*(1.-.15*hollow)*(.90+.20*wash.r+.12*(crumbs.g-.5));
    laid*=1.+clamp(5.5*(dirtSkin(q-ray*.022)-dirtSkin(q+ray*.022)),-.13,.13)*mix(.25,1.,earthSun)*(1.-smoothstep(.0,.16,abs(skin-.50)));
    e=mix(e,laid,.88*calm*smoothstep(.25,.75,soil));
    float dent=gpNoise((xz+ray*.05)*5.3)-gpNoise((xz-ray*.05)*5.3)+.6*(gpNoise((xz+ray*.03)*11.7+3.)-gpNoise((xz-ray*.03)*11.7+3.));
    e*=1.+nearDirt*soil*clamp(-.42*dent*dust,-.20,.20)*mix(.25,1.,earthSun);
  }
  e*=mix(vec3(1.),vec3(.58,.60,.72),.80*lip);

  float across=smoothstep(50.,105.,length(cameraPosition.xz-xz));
  earthLaid=soil*(1.-across);
  return mix(turf,e*mix(vec3(1.),vec3(.60,.62,.50),across),soil*(1.-.30*across));
}

vec3 groundPaint(vec3 c, vec2 xz){
  vec4 g = groundMask(xz);
  vec2 fromTrunk=xz-uTreeFoot;
  float r2=dot(fromTrunk,fromTrunk);
  if(r2<5.2) {
    float shade=1.-smoothstep(.56,2.48+1.23*gpNoise(xz*4.),r2);
    c=mix(c,vec3(.25,.205,.078)*(.8+.46*gpNoise(xz*9.)),shade*.39);
  }
  if (g.r > .004) {
    vec2 tr=footTraffic(xz);
    float straw=smoothstep(.055,.65,tr.y);
    float l=dot(c,vec3(.2126,.7152,.0722));
    c=mix(c,vec3(1.35*l+.095,1.02*l+.035,.46*l+.016),straw*.79);
  }
  #ifdef LOOK_PATCH

  float pv = (g.b - 0.5) * 2.0;
  c *= 1.0 + 0.42 * pv;
  c *= mix(vec3(1.0), pv < 0.0 ? vec3(0.90, 0.98, 1.14) : vec3(1.04, 1.01, 0.90), abs(pv));
  #endif
  return c;
}
`;var qo={half:55,near:200,far:700},bh={tan:.012,max:.5},O0=e=>e.toFixed(4),ni="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Ih=`

float sceneDepth(vec2 uv){return dot(textureLod(uShMap,uv,0.),vec4(255./256.)/vec4(16777216.,65536.,256.,1.));}





float sceneBilinear(vec2 uv,vec3 c,vec2 slope,float k){
 vec2 p=(uv*uShSize-.5)/k,b=(floor(p)*k+.5)/uShSize,f=fract(p),q=b+vec2(k)/uShSize;
 float shK=4096./uShSize.x,cap=.0008*shK*k;
 vec4 z=c.z+clamp(slope.x*(vec4(b.x,q.x,b.x,q.x)-c.x)+slope.y*(vec4(b.y,b.y,q.y,q.y)-c.y),-cap,cap)-.00013*shK;
 vec4 s=step(z,vec4(sceneDepth(b),sceneDepth(vec2(q.x,b.y)),sceneDepth(vec2(b.x,q.y)),sceneDepth(q)));
 return mix(mix(s.x,s.y,f.x),mix(s.z,s.w,f.x),f.y);
}

float scenePcf(vec3 c,vec2 slope,float k){
 bool lake=uShLite>1.5;
 vec2 r=lake?vec2(0.):vec2(1.5*k)/uShSize;float v=0.;int taps=lake?1:4;
 for(int i=0;i<taps;i++){
  v+=sceneBilinear(c.xy+r,c,slope,k);
  r=i==1?vec2(r.x,-r.y):-r;
 }
 return mix(1.,v/float(taps),uShOn);
}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float shK=4096./uShSize.x,texM=${O0(2*qo.half)}/uShSize.x,rFar=${O0(bh.max)}/texM;
 float n=0.,dz=0.,dmin=1.;


 bool lite=uShLite>.5;vec2 way=lite?vec2(.5):vec2(1.,0.);int taps=uShLite>1.5?-1:lite?4:8;
 for(int i=0;i<=taps;i++){
  vec2 o=i==taps?vec2(0.):way*rFar,uv=c.xy+o/uShSize;
  float cap=.0008*shK*max(1.,length(o)/2.5),z=c.z+clamp(dot(slope,uv-c.xy),-cap,cap)-.00013*shK,d=sceneDepth(uv);
  if(d<z){n+=1.;dz+=z-d;dmin=min(dmin,z-d);}
  way=!lite&&i==3?vec2(.424):vec2(-way.y,way.x);
 }


 float k0=1.,also=0.;
 if(n>.5){


  float w=mix(dmin,dz/n,.25)*${O0(qo.far-qo.near)}*${O0(bh.tan)}/texM;
  float k=clamp(w/2.5,1.,max(1.,rFar/2.5)),lk=log2(k),l0=floor(lk),fk=lk-l0;
  k0=exp2(l0);also=fk;

  if(lite){also=smoothstep(.2,.8,fk);if(also>.998){k0*=2.;also=0.;}}
 }
 float v=0.;
 for(int i=0;i<2;i++){
  float one=scenePcf(c,slope,k0);v=i==0?one:mix(v,one,also);
  if(also<.002)break;
  k0*=2.;
 }
 return v;
}
#endif
`,Co=za+Ba+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Ih}vec3 sceneShadeTint(float lit){
#ifdef LOOK_SHADE

 return mix(vec3(1.),vec3(.90,.99,1.26),.65*(1.-clamp(lit,0.,1.)));
#else
 return vec3(1.);
#endif
}
float meadowShadow();

float shFaces=1.;

float shNear=0.;

float meadowShadowFast(){
 if(uShLite<.5)return meadowShadow();
 if(uShOn<.01)return 1.;
 vec3 c=vShCoord.xyz/vShCoord.w;
 vec3 dx=dFdx(c),dy=dFdy(c);float det=dx.x*dy.y-dx.y*dy.x;
 vec2 slope=abs(det)>1e-10?vec2(dy.y*dx.z-dx.y*dy.z,dx.x*dy.z-dy.x*dx.z)/det:vec2(0.);
 if(shFaces<=0.)return 1.;
 if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
 return scenePcf(c,slope,1.);
}


vec3 shRest=vec3(0.);
float meadowShadow(vec3 plane){
#ifdef IQ_INDOORS
 return 0.;
#endif
 if(uShOn<.01)return 1.;
 vec3 c=vShCoord.xyz/vShCoord.w;
 vec3 dx=dFdx(c),dy=dFdy(c);float det=dx.x*dy.y-dx.y*dy.x;
 vec2 slope=abs(det)>1e-10?vec2(dy.y*dx.z-dx.y*dy.z,dx.x*dy.z-dy.x*dx.z)/det:vec2(0.);
 if(shRest.z>.5)slope=mix(shRest.xy,slope,smoothstep(1e-10,4e-10,abs(det)));
 if(plane.z>0.)slope=mix(slope,plane.xy,plane.z);
 if(shFaces<=0.)return 1.;
 if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
 #ifdef LOOK_SOFT
 if(shNear<.5||uShLite<.5)return sceneSoft(c,slope);
 #endif
 return scenePcf(c,slope,1.);
}
float meadowShadow(){return meadowShadow(vec3(0.));}




vec3 sceneTurfTint(float lit){
#ifdef LOOK_SHADE
 return mix(vec3(1.),vec3(.70,1.03,1.46),1.-clamp(lit,0.,1.));
#else
 return vec3(1.);
#endif
}


vec3 sceneTurfSoft(vec3 c,float away){
 float near=1.-smoothstep(16.,44.,away); if(near<=0.) return c;
 vec3 knee=vec3(.318,.380,1.), over=max(c-knee,0.);
 vec3 soft=min(c,knee)+over/(1.+over*vec3(2.35,1.5,0.)); soft.b+=.055*over.r;
 return mix(c,soft,near);
}

vec3 sceneMeadowPigment(vec3 c,vec2 p){
 float l=dot(c,vec3(.2126,.7152,.0722));
 float pigmentRegion=.5+.26*sin(p.x*.29+p.y*.13)+.18*sin(p.y*.43-p.x*.16);
 vec3 hue=mix(vec3(1.02,.98,.78),vec3(1.12,.98,.65),clamp(pigmentRegion,0.,1.));
 vec3 earthy=mix(vec3(l),c,.75)*hue;
 vec3 closeCol=earthy*(.88-.10*smoothstep(.28,.75,l));









 float dcam=length(cameraPosition.xz-p);
 float distant=.35*smoothstep(30.,110.,dcam);
 vec3 target=vec3(.270,.310,.110);
 float lc=dot(closeCol,vec3(.2126,.7152,.0722));
 vec3 distCol=mix(target*(lc/.287),target,.45);


 float sunny=smoothstep(.22,.84,pigmentRegion);
 vec3 bank=mix(vec3(.82,.91,.98),vec3(1.16,1.035,.87),sunny);
 vec3 outC=mix(closeCol,distCol,distant)*bank;
#ifdef LOOK_GRASS

 float lo=dot(outC,vec3(.2126,.7152,.0722));
 outC=max(vec3(0.),vec3(lo)+(outC-vec3(lo))*1.12)*vec3(1.12,1.0,.78);
 outC*=lo/max(dot(outC,vec3(.2126,.7152,.0722)),1e-4);
#endif


 vec4 pool=texture2D(uGardenBrush,vec2(p.x+.32*p.y,p.y-.21*p.x)*vec2(.082,.135));
 float gold=smoothstep(.27,.75,pool.r+.14*(sunny-.5));
 vec3 stains=mix(vec3(.62,.89,1.30),vec3(1.14,1.045,.74),gold);


 float across=smoothstep(28.,100.,dcam);
 stains=mix(stains,mix(vec3(.93,.955,.80),vec3(1.10,1.045,.66),gold),.72*across);
 outC*=stains*mix(.87+.25*pool.g,1.02,.5*across);

 float by=1.-smoothstep(12.,30.,dcam);
 outC+=(mix(vec3(.12,.095,.026),vec3(.085,.100,.016),by)*pool.b+mix(vec3(.23,.16,.071),vec3(.115,.130,.020),by)*pool.a)*(1.-.7*across);


 if(across>.35){
  float far=smoothstep(.35,1.,across),l1=dot(outC,vec3(.2126,.7152,.0722));
  outC=mix(outC,vec3(1.12,1.055,.29)*mix(.315,l1,.6),.42*far);
  float lie=texture2D(uGardenBrush,vec2(p.x*.017+.13,(p.y-.09*p.x)*.075+.4)).r,edge=texture2D(uGardenBrush,vec2(p.x*.09,p.y*.31)).g;
  float stroke=smoothstep(.52,.40,lie+.14*(edge-.5));
  outC*=mix(vec3(1.),mix(vec3(1.10,1.06,1.10),vec3(.68,.66,.62),stroke),far);
 }
 return outC;
}

float sceneShadowContrast(float sunlight){return mix(.70,1.,smoothstep(0.,.85,sunlight));}
#ifdef LOOK_SHADOW


float sceneTurfLight(float visibility){return mix(.47,1.,visibility)*sceneShadowContrast(visibility);}
#else
float sceneTurfLight(float visibility){return mix(.62,1.,visibility)*sceneShadowContrast(visibility);}
#endif
float sceneFacing(vec3 n,vec3 sun){return smoothstep(-.12,.8,dot(normalize(n),normalize(sun)));}
float sceneSurfaceLight(float facing,float visibility){return (.62+.46*facing*visibility)*sceneShadowContrast(facing*visibility);}
`,mx=`
float mossHash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float mossNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u);
  return mix(mix(mix(mossHash(i), mossHash(i + vec3(1., 0., 0.)), u.x), mix(mossHash(i + vec3(0., 1., 0.)), mossHash(i + vec3(1., 1., 0.)), u.x), u.y),
    mix(mix(mossHash(i + vec3(0., 0., 1.)), mossHash(i + vec3(1., 0., 1.)), u.x), mix(mossHash(i + vec3(0., 1., 1.)), mossHash(i + 1.), u.x), u.y), u.z); }
vec4 barkMoss(vec3 p, float shade, float low, float furrow, float foot) {
  float patches = mossNoise(p * vec3(3.1, 1.7, 3.1)); if (.66 * patches + .24 * (shade - .5) + .25 * low + .18 * (furrow - .5) < .33) return vec4(0.);
  float lobes = mossNoise(p * vec3(12., 8., 12.) + 7.), ragged = mossNoise(p * 38.);
  float bed = .66 * patches + .24 * lobes + .10 * ragged + .24 * (shade - .5) + .25 * low - .12 + .18 * (furrow - .5), on = smoothstep(.55, .70, bed) * .85;
  float fine = 1. - smoothstep(.002, .009, foot), clump = 1. - smoothstep(.010, .030, foot), tuft = .5 + (fine > 0. ? .62 * fine * (mossNoise(p * 210.) - .5) : 0.) + (clump > 0. ? .75 * clump * (mossNoise(p * 58.) - .5) : 0.), crown = smoothstep(.56, .86, bed + .10 * (lobes - .5));
  vec3 c = mix(vec3(.044, .058, .018), vec3(.190, .212, .056), clamp(.16 + .52 * crown + .62 * (tuft - .5), 0., 1.));
  return vec4(c * (.70 + .30 * smoothstep(.56, .68, bed)), on);
}
`,px=`
vec3 barkWay(vec3 p) {
  vec2 out_ = p.xz - vec2(29.507, -3.097); float r = max(length(out_), .001), low = 1. - smoothstep(1.6, 2.9, p.y), fork = clamp(p.y - 5.15, 0., 4.);
  vec2 lean = vec2(.14 * p.y + .70 * fork, -.02 * p.y + .13 * fork), foot = .42 * out_ / r + vec2(29.507, -3.097), way = mix(p.xz, foot, low) - lean;
  return vec3(way.x, p.y * (1. + .22 * min(fork, 1.)) - 1.1 * low * max(r - .35, 0.), way.y);
}
float barkFace(vec3 q) { return .64 * mossNoise(q * vec3(15., .95, 15.)) + .36 * mossNoise(q * vec3(29., 2.1, 29.) + 11.); }


float barkPlate(vec3 q, vec3 spread, float out_) {
  float d = out_ < 1. ? abs(mossNoise(q * vec3(19., 1.35, 19.) + 41.) - .5) : 0.; return out_ > 0. ? mix(d, abs(mossNoise((q + spread) * vec3(19., 2.1, 19.) + 41.) - .5), out_) : d; }
vec3 barkNear(vec3 c, vec3 p, vec3 q, vec3 sun, float px, float lit) {
  float near = 1. - smoothstep(.0068, .0185, px); if (near <= 0.) return c;
  vec2 out_ = p.xz - vec2(29.507, -3.097); float r = max(length(out_), .001), root = smoothstep(.62, .98, r) * (1. - smoothstep(1.6, 2.9, p.y)); vec3 spread = vec3(out_.x, 0., out_.y) * (1.75 / r);
  vec3 bent = q + vec3(.016, 0., .016) * (mossNoise(q * vec3(31., 9., 31.)) - .5); float d = barkPlate(bent, spread, root), worn = mossNoise(q * vec3(9., 2.6, 9.) + 17.);
  float wide = mix(.018, .072, smoothstep(.25, .75, worn)) + .022 * root, seam = 1. - smoothstep(wide * .35, wide + 9. * px, d);
  float rise = smoothstep(0., .17, d) - smoothstep(0., .17, barkPlate(bent + vec3(sun.x, .12, sun.z) * .0075, spread, root));
  float check = 1. - smoothstep(.012, .034 + 9. * px, abs(mossNoise(q * vec3(23., 12.5, 23.) + 63.) - .5)); check *= smoothstep(.45, .70, worn) * smoothstep(.03, .10, d);
  c *= 1. + near * clamp((2.2 + .6 * root) * rise, -.42, .38) * (.55 + .45 * lit);
  return mix(c, c * vec3(.30, .27, .32), near * max(seam * .92, check * .55));
}


vec3 barkFar(vec3 c, vec3 q, vec3 sun, float px, float lit) {
  float on = smoothstep(.0062, .0115, px) * (1. - smoothstep(.024, .042, px)); if (on <= 0.) return c;
  vec3 b = q + vec3(.030, 0., .030) * (mossNoise(q * vec3(11., 3.4, 11.) + 5.) - .5), f = vec3(9.5, .74, 9.5);
  float n = mossNoise(b * f + 53.) - .5, press = smoothstep(.30, .72, mossNoise(q * vec3(5., 1.7, 5.) + 71.)), wide = mix(.002, .050, press), seam = (1. - smoothstep(wide, wide + 3.4 * px, abs(n))) * mix(.45, 1., press);
  float rise = smoothstep(0., .20, abs(n)) - smoothstep(0., .20, abs(mossNoise((b + vec3(sun.x, .1, sun.z) * .016) * f + 53.) - .5));
  c *= 1. + on * clamp(1.7 * rise, -.30, .30) * (.55 + .45 * lit);
  return mix(c, c * vec3(.27, .22, .28), on * .90 * seam);
}
vec3 barkPaint(vec3 p, vec3 sun, float px, float lit) {
  float sway = mossNoise(p * vec3(1.9, .75, 1.9)); vec3 q = barkWay(p) + vec3(.09, 0., -.07) * (sway - .5);
  float near = 1. - smoothstep(.004, .020, px), hair = near > 0. ? mix(.5, mossNoise(q * vec3(76., 5.5, 76.) + 3.), near) : .5, soft = .013 + 4. * px;
  float face = barkFace(q), h = face + .07 * (hair - .5) + .10 * (sway - .5), cleft = 1. - smoothstep(.400 - soft, .400 + soft, h), plate = smoothstep(.560 - 2. * soft, .560 + 2. * soft, h);
  float crack = px > .032 ? 0. : (1. - smoothstep(.245 - 1.6 * soft, .245 + 1.6 * soft, mossNoise(q * vec3(24., .80, 24.) + 29.) + .10 * (hair - .5))) * (1. - smoothstep(.010, .032, px));
  vec3 c = mix(vec3(.238, .158, .104), vec3(.352, .246, .160), plate); c = mix(c, vec3(.112, .071, .055), max(cleft * .84, crack * .74));
  if (px < .030) { float lip = face - barkFace(q + vec3(sun.x, 0., sun.z) * .009); c *= 1. + clamp(2.4 * lip, -.24, .26) * (1. - smoothstep(.006, .030, px)) * (.45 + .55 * lit); }
  c = barkFar(c, q, sun, px, lit);
  return barkNear(c * mix(vec3(.94, .97, 1.07), vec3(1.06, 1.01, .93), smoothstep(.3, .7, sway)) * (1. + .15 * (hair - .5)), p, q, sun, px, lit);
}
`,Bh="vec3(.97815,0.,.20791)",ai=`
#ifdef SHADE_AT_POINTS
${za}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Ih}
float pointShadeFast(vec3 c){ return uShOn<.01||min(min(c.x,c.y),c.z)<0.||max(max(c.x,c.y),c.z)>1.?1.:scenePcf(c,vec2(0.),1.); }
float pointShade(vec3 c){
 if(uShOn<.01||min(min(c.x,c.y),c.z)<0.||max(max(c.x,c.y),c.z)>1.)return 1.;
 #ifdef LOOK_SOFT
 return sceneSoft(c,vec2(0.));
 #else
 return scenePcf(c,vec2(0.),1.);
 #endif
}
#endif
`;function tn(e,o,n,t,{wind:r=!1,turf:a=!1,glass:s=!1,roof:A=!1,bark:h=!1,soft:d=!1,stiff:p=!1,skim:f=!1,trim:i=!1,leafy:u=!1,low:c=!1,houseCentre:m=null,bank:g=null,ground:B=null}={}){let y=!!e.userData.glints,x=e.onBeforeCompile,b=e.customProgramCacheKey.bind(e);e.onBeforeCompile=w=>{x(w),(a||h||i)&&(w.uniforms.uGardenBrush=wo()),A&&(w.uniforms.uLimeTile=Ia.lime),w.vertexShader=w.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(w.uniforms,{uSceneSun:o,uSceneLive:t,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),i&&(w.uniforms.uHouseCentre={value:m},w.uniforms.uTimber=Qn()),a&&B&&Object.assign(w.uniforms,B.uniforms),a&&B&&g&&Object.assign(w.uniforms,{uSea:g.level,uBankTime:g.time});let v=f&&g;v&&Object.assign(w.uniforms,{uSkimSea:g.level,uSkimTime:g.time});let l=a&&B&&!r;w.vertexShader=(l?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+ni+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(A?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+w.vertexShader.replace("#include <project_vertex>",`${A?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${A?".012":f?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${p?"+uSceneSun*.9":""},1.);`}
   ${l?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(p||f)&&(w.vertexShader=`uniform vec3 uSceneSun;
`+w.vertexShader),h&&(w.vertexShader=`varying vec3 vWoodRest;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),w.fragmentShader=`varying vec3 vWoodRest;
`+mx+px+w.fragmentShader);let E=a&&B?`uniform mat4 uShMatrix;
  float apronShadow(vec2 p){
    { vec3 g=vSceneNormal.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+vSceneNormal.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+vSceneNormal.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
      if(abs(g.z)>1e-9)shRest=vec3(-g.xy/g.z,1.); }
    vec2 d=p-uStoneFrame.xy;
    float r2=dot(d,d);
    if(uShLite<.5||uShSize.x>1024.||r2>=7.){



      d=p+vec2(9.19,17.67);



      d-=vec2(2.99,-2.73)*clamp(dot(d,vec2(2.99,-2.73))/16.393,0.,1.);
      r2=dot(d,d);
      vec3 plane=vec3(0.);
      if(r2<7.){
        vec3 n=cross(uShMatrix[0].xyz,uShMatrix[2].xyz);
        if(abs(n.z)>1e-7)plane=vec3(-n.xy/n.z,1.-smoothstep(2.2,7.,r2));
      }
      if(plane.z>0.&&uShOn>.01){
        vec3 c=vShCoord.xyz/vShCoord.w; float crisp=scenePcf(c,plane.xy,1.);
        return plane.z>.999?crisp:mix(meadowShadow(plane),crisp,plane.z);
      }
      return meadowShadow(plane);
    }
    if(uShOn<.01)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    float closeTap=mix(1.,sceneBilinear(c.xy,c,vec2(0.),1.),uShOn);
    if(r2<2.2)return closeTap;
    return mix(closeTap,meadowShadow(),smoothstep(2.2,7.,r2));
  }
`:"",I=f?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.01||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",C=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${h?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${a||h||u||y?"":`shFaces=${A?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${A?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${a&&B?"apronShadow(vSceneGround)":f?"timberShadow()":h||p?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${a?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${a&&B?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${a&&B&&g?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${h?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


      vec3 p=vWoodRest;


      vec2 ridges=vec2(p.x-.63*p.z,p.y);
      vec4 splitBark=texture2D(uGardenBrush,ridges*vec2(3.4,.45));
      float foot=1.-smoothstep(1.1,2.18,vSceneWorld.y+.37*splitBark.g);
      vec2 grain=vec2(p.y+.17*p.x,p.x+.69*p.z-.15*p.y);
      vec4 wood=texture2D(uGardenBrush,grain*vec2(.48,1.26));
      vec4 moss=texture2D(uGardenBrush,vec2(p.x-.68*p.z,p.y)*.64);
      float light=smoothstep(.06,.83,f+.30*(wood.r-.5));
      vec3 glaze=mix(vec3(.70,.79,1.27),vec3(1.34,1.11,.85),light);
      outgoingLight*=glaze*(.81+.39*wood.g+.18*(wood.r-.5));
      outgoingLight+=vec3(.098,.075,.052)*wood.b*.2;
      float fleck=(.12+.55*moss.b+.42*moss.a)*smoothstep(.48,.75,moss.r+.18*wood.r);
      float beside=1.-smoothstep(9.,24.,distance(cameraPosition,vSceneWorld));
      outgoingLight=mix(outgoingLight,vec3(.255,.32,.135),fleck*.79*(1.-beside));
      outgoingLight+=vec3(.09,.064,.037)*wood.a*.2;
      outgoingLight*=.69+.46*splitBark.g+.21*splitBark.r;
      outgoingLight=mix(outgoingLight,vec3(.178,.158,.063),foot*(.34+.15*splitBark.g));
      float intimate=1.-smoothstep(5.,23.,distance(cameraPosition,vSceneWorld)), laid=.94*(1.-smoothstep(30.,55.,distance(cameraPosition,vSceneWorld)));
      if(laid<.93) {
        vec3 q=barkWay(p); float broad=.60*mossNoise(q*vec3(5.2,.55,5.2)+3.)+.40*mossNoise(q*vec3(12.,1.3,12.)+7.);
        float away=1.-smoothstep(-.10,.16,dot(normalize(vSceneNormal),normalize(vec3(.88,.12,.30)))+1.9*(broad-.5)-.20), roofed=smoothstep(6.1,8.0,p.y+1.6*(broad-.5));
        vec3 far=mix(vec3(1.16,1.10,1.02)*mix(.80,1.10,smoothstep(.34,.60,broad)),vec3(.43,.44,.50),away); far*=mix(vec3(1.),vec3(.50,.52,.50),roofed);
        outgoingLight*=mix(vec3(1.),far,1.-laid/.94);
      }
      #ifdef HAS_GIRTH
      laid*=smoothstep(.012,.035,vGirth);
      #endif
      if(laid>0.)outgoingLight=mix(outgoingLight,mix(barkPaint(p,sceneKey,length(fwidth(p)),light)*mix(vec3(1.),glaze,.80),vec3(.178,.158,.063),foot*.30),laid);
      if(intimate>.0) {
        float scale=1.-smoothstep(.005,.046,length(fwidth(p)));

        vec3 cut=p-vec3(29.70,5.36,-3.06), up=vec3(-.3600,.9253,.1200); float end=dot(cut,up);
        if(abs(end)<.30&&dot(cut,cut)<.16) {
          float ring=length(cut-end*up)+.012*(wood.r-.5), cap=smoothstep(.30,.62,dot(normalize(vSceneNormal),up))*(1.-smoothstep(.25,.32,ring))*smoothstep(-.24,-.16,end);
          float fibre=mossNoise(p*vec3(62.,9.,62.)); vec3 heart=mix(vec3(.300,.190,.112),vec3(.560,.395,.235),fibre)*(1.+.13*sin(250.*ring)*scale)*mix(1.,.66,smoothstep(.13,.24,ring));
          outgoingLight=mix(outgoingLight,heart,cap*intimate*.88);
        }
      }
      if(beside>0.){ vec4 cushion=barkMoss(p,1.-smoothstep(-.35,.45,dot(normalize(vSceneNormal),sceneKey)),1.-smoothstep(1.7,3.9,vSceneWorld.y),1.-splitBark.g,length(fwidth(p)));
        float under=dot(outgoingLight,vec3(.3,.6,.1));
        outgoingLight=mix(outgoingLight,cushion.rgb*(.62+4.2*min(under,.30)),cushion.a*beside*.90); }
      outgoingLight *= mix(1.,(.46+.80*f)*sceneShadowContrast(f),uSceneLive);

      vec3 look=normalize(vSceneWorld-cameraPosition), skin=normalize(vSceneNormal); if(dot(skin,look)>0.)skin=-skin;
      float graze=1.-min(1.,-dot(skin,look)), against=max(0.,dot(look,sceneKey));
      float rim=smoothstep(.58,1.,graze)*smoothstep(-.42,.12,dot(skin,sceneKey))*against*against*mix(.6,1.,sceneVisibility)*(1.-smoothstep(14.,38.,distance(cameraPosition,vSceneWorld)));
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:d?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive);

      vec3 look=vSceneWorld-cameraPosition; float away=length(look); look/=away; vec3 toEye=vSceneNormal/max(length(vSceneNormal),1e-4);
      if(dot(toEye,look)>0.)toEye=-toEye;

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${Bh})*sign(dot(sceneKey,${Bh}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*(1.-smoothstep(16.,40.,away))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:u?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${c?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${c?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${a?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${a?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${a&&B?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${i?`{ vec3 tn=normalize(vSceneNormal);
      vec2 toCentre=normalize(uHouseCentre.xz-vSceneWorld.xz);
      float under=(1.-smoothstep(-.5,-.05,tn.y));
      float inward=smoothstep(.35,.8,dot(normalize(tn.xz+vec2(1e-5)),toCentre))*(1.-smoothstep(.6,.9,abs(tn.y)));
      outgoingLight *= mix(1.,.28,max(under,inward));
      vec4 rake=texture2D(uGardenBrush,vec2(vSceneWorld.x+.54*vSceneWorld.z,vSceneWorld.y)*vec2(.39,2.3));
      vec2 eave=vec2(dot(vec2(.644,-.765),vSceneWorld.xz),dot(vec2(.765,.644),vSceneWorld.xz));
      vec2 board=vec2(eave.x+eave.y,vSceneWorld.y+.29*eave.y);
      float joint=abs(fract(board.x*.382+.21)-.5);
      float seam=1.-smoothstep(.001,.002+max(fwidth(board.x)*.5,.001),joint);
      vec3 grain=texture2D(uTimber,board*vec2(.36,1.4)).rgb;
      outgoingLight=timberFinish(outgoingLight,board,.59);
      outgoingLight=mix(outgoingLight,vec3(.18,.117,.069),.22+.18*rake.r);
      vec2 wornUV=vec2(board.x*.62,vSceneWorld.y*4.8);
      vec3 salt=texture2D(uGardenBrush,wornUV*.38).rgb;
      float knot=length(vec2((fract(board.x*.52)-.5)*7.,(fract(vSceneWorld.y*2.1+.3)-.5)*10.));
      float age=smoothstep(.37,.69,salt.r+.16*grain.g);
      outgoingLight*=.49+.69*grain.r-.24*grain.g-.41*seam;
      outgoingLight*=1.-.33*(1.-smoothstep(.08,.96,knot+.18*grain.r));
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.71,.81,.76),age);
      outgoingLight+=vec3(.061,.049,.036)*smoothstep(.65,.83,salt.b+grain.g*.5);


      float nearTrim=1.-smoothstep(.007,.036,length(fwidth(board)));
      float endSplit=1.-smoothstep(.0,.12,joint);
      float thread=fract(11.*vSceneWorld.y+.16*grain.g+.12*sin(eave.x*4.));
      float split=1.-smoothstep(.015,.096,abs(thread-.5));
      outgoingLight*=1.-nearTrim*(.49*split*endSplit+.19*salt.g);
      outgoingLight*=.76+.37*rake.g+.13*rake.r;
      outgoingLight+=vec3(.102,.078,.047)*rake.b;
      outgoingLight *= mix(vec3(.71,.57,.43),vec3(.94,.84,.74),smoothstep(.15,.85,tn.y)); }`:""}
   ${A?`{


    float distRoof=length(cameraPosition-vSceneWorld);
    float roofFar=smoothstep(17.,78.,distRoof);
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.22,.99,roofFar)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    ${go.has("house")?lh:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${fh}
    { vec3 along=normalize(cross(vec3(0.,1.,0.),vSlopeNormal)), up=cross(vSlopeNormal,along);
      if(uShLite<1.5)outgoingLight*=clay(vec2(u*sign(vSlopeNormal.z),v),vec2(dot(sceneKey,along),dot(sceneKey,up)),oldLight);


      vec3 tn=normalize(vSceneNormal); float turned=(1.-smoothstep(-.06,.22,dot(normalize(vSlopeNormal),sceneKey)))*uSceneLive
        *smoothstep(.01,.10,dot(normalize(cameraPosition-vSceneWorld),normalize(vSlopeNormal)));
      float crown=clamp(dot(tn,normalize(vSlopeNormal)),0.,1.), roll=dot(tn,along);
      float open=mix(smoothstep(.35,1.,crown)*(1.+.55*roll),.72,roofFar);
      outgoingLight*=mix(vec3(1.),vec3(1.42,1.20,1.10)+open*vec3(1.10,.92,1.02),turned); }



    if(dot(cameraPosition-vSceneWorld,vSlopeNormal)<0. && vRoofLocal.y>5.1 && abs(vRoofLocal.x-1.466)<6.45)
      outgoingLight=vec3(.03,.016,.012);
   }`:""}
   ${v?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,S=s?"vec2 q = vGlassUv;":"#include <opaque_fragment>";w.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(i?Rn+" uniform vec3 uHouseCentre;":"")+(A?" varying vec3 vRoofLocal, vSlopeNormal;"+n0+sr+t0+wA:"")+`
`+Co+(a&&B?ra:"")+(a&&B&&g?ju:"")+(v?mh:"")+E+I+w.fragmentShader.replace(S,C+S)},e.customProgramCacheKey=()=>b()+"-scene-light-v713-"+(A?"hw-":"")+(p?"stiff-":"")+(f?"skim-":"")+(u?"leafy-":"")+(c?"low-":"")+(y?"glints-":"")+[r,a,s,A,h,d,i,!!B,!!(a&&B&&g)].join("-"),e.needsUpdate=!0}function Ch(e,o=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(o)||/^WEB_Illustrated(Bark|Leaf)/.test(o)||/^WEB_petal_/.test(o)}var Sh=Co.slice(Co.indexOf("vec3 sceneTurfTint("),Co.indexOf("float sceneFacing("));var{sin:ls,cos:fs,PI:Jl,abs:Mh,max:ri,sqrt:Qh}=Math,gx=2*Jl,vx=(e,o=.04)=>.5*(e+Qh(e*e+o));function Rh({lobes:e,deep:o,lean:n=0,off:t,big:r}){let a=r?[0,1,2,3].map(s=>{let A=e[0]+s*1.62+.5*ls(e[1]+s*2),h=s?.16+.34*Mh(ls(e[2]+s*1.7)):.93,d=Qh(1-h*h);return[d*fs(A),h,d*ls(A),(s?.84:.93)+.08*ls(e[1]*3+s*2.3)]}):[];return(s,A)=>{let h=fs(A),d=ls(A),p=r?.86:.92,f=ri(0,h)**p,i=1+o[0]*.7*fs(2*s+e[0])+.5*o[1]*fs(3*s+e[1]+d)+(r?o[2]*.5*fs(5*s+e[2]+2*d):0),u=f*fs(s)*i+t[0]*.6*ri(0,d)*(1-ri(0,d)**3),c=Math.sign(d)*Mh(d)**p,m=f*ls(s)*i+t[1]*.6*ri(0,d)*(1-ri(0,d)**3);for(let[g,B,y,x]of a){let b=vx(u*g+c*B+m*y-x)*.8;u-=g*b,c-=B*b,m-=y*b}return[u,c*(1+n*u*.55),m]}}function kh(e,o,n,t,r,a,s=1){let A=(p,f,i)=>r(...e(p,f),i);for(let p=0;p<n;p++)for(let f=0;f<o;f++)A((f+p%2*.5)/o*gx,-.34+(Jl/2+.34)*(p/n)**s,p);A(0,Jl/2,n);for(let p=0;p+1<n;p++)for(let f=0;f<o;f++){let i=(f+1)%o,u=t+p*o;p%2?a.push(u+f,u+o+f,u+o+i,u+f,u+o+i,u+i):a.push(u+f,u+o+f,u+i,u+i,u+o+f,u+o+i)}let h=t+(n-1)*o,d=t+n*o;for(let p=0;p<o;p++)a.push(h+p,d,h+(p+1)%o)}var W0=`
float wsHash(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float wsNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); vec2 e = vec2(0., 1.);
  return mix(mix(mix(wsHash(i), wsHash(i + e.yxx), u.x), mix(wsHash(i + e.xyx), wsHash(i + e.yyx), u.x), u.y), mix(mix(wsHash(i + e.xxy), wsHash(i + e.yxy), u.x), mix(wsHash(i + e.xyy), wsHash(i + 1.), u.x), u.y), u.z); }

vec4 wornRock(vec3 tone, vec3 p, vec3 n, vec3 m, float sea) {
  float px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.004, .014, px), close = 1. - smoothstep(.0009, .0030, px), up = m.y, rock = fract(m.x * 7.31), id = m.x * 91.; vec3 q = p + id;
  float cloud = wsNoise(q * 9.), mid = near > 0. ? wsNoise(q * 38.) : .5, fine = close > 0. ? wsNoise(q * 210.) : .5;
  vec3 c = tone * (.80 + .40 * cloud);
  if (rock < .40) {
    float grain = near > 0. ? wsNoise(q * 95.) : .5, mica = close > 0. ? wsNoise(q * 330. + 7.) : .5; c *= 1. + near * .42 * (grain - .5) + close * .22 * (fine - .5); c = mix(c, c * .50, close * smoothstep(.62, .84, mica) * .7); c = mix(c, c * 1.18 + .03, close * smoothstep(.66, .86, fine) * .6);
  } else if (rock < .74) {
    vec3 lie = normalize(vec3(sin(id), 1.6, cos(id * 1.7))); float d = dot(q, lie) + .010 * cloud + .003 * mid, bed = d * 48. + 3.2 * wsNoise(vec3(d * 17., id, 2.)); float soft_ = clamp(px * 62., .08, 1.);
    float line = smoothstep(.5 - soft_, .5 + soft_, abs(fract(bed) * 2. - 1.)) * wsHash(vec3(floor(bed + .5), 3., 9.)); c *= 1. - .34 * line * (1. - smoothstep(.35, .9, px * 62.)); c *= 1. + near * .16 * (mid - .5);
  } else {
    c *= vec3(.74, .76, .80) * (1. + near * .22 * (mid - .5)); vec3 lie = normalize(vec3(cos(id * 2.3), .8, sin(id * 1.3))); float d = abs(dot(q, lie) * 7. + .22 * cloud + .05 * mid - floor(dot(q, lie) * 7. + .22 * cloud + .05 * mid) - .5);
    float wide = .004 + .026 * wsNoise(q * 5. + 11.) * wsNoise(q * 23. + 4.) * 2.;
    c = mix(c, vec3(.66, .62, .55), (1. - smoothstep(wide * .6, wide + px * 7., d)) * .8 * step(.38, fract(m.x * 23.7)));
  }
  c *= 1. - close * .20 * smoothstep(.34, .20, wsNoise(q * 118. + 2.)) + close * .10 * (fine - .5);

  float dry = p.y - sea, high = smoothstep(.07, .14, dry) * smoothstep(.12, .17, m.z) * smoothstep(.25, .8, n.y);
  if (high > 0.) { vec3 w = q + .030 * vec3(mid, cloud, 1. - mid); float patch_ = .72 * wsNoise(w * 17.) + .46 * wsNoise(w * 53. + 5.) + .16 * (fine - .5), yolk = step(.66, wsNoise(q * 6. + 3.)); c = mix(c, mix(vec3(.40, .43, .33), vec3(.52, .34, .09), yolk) * (.78 + .44 * mid), high * smoothstep(.72, .80 + px * 21., patch_) * .72); }

  float edge = dry + .010 * (cloud - .5), reach = min(.026, m.z * .22), wet = 1. - smoothstep(reach * .75, reach * 1.35, edge), tide = smoothstep(reach * 1.2, reach * 1.6, edge) * (1. - smoothstep(reach * 1.7, reach * 2.6, edge)); c *= 1. + .20 * tide * near;
  return vec4(c, wet);
}
vec3 wornStone(vec3 tone, vec3 p, vec3 n, vec3 eye, vec3 m, float sea) {
  vec4 rock = wornRock(tone, p, n, m, sea); float wet = rock.w, dry = p.y - sea, reach = min(.026, m.z * .22);

  vec3 sun = vec3(.840, .242, .485); float lit = (.52 + .34 * n.y + .60 * smoothstep(-.10, 1., dot(n, sun))) * (.46 + .54 * smoothstep(-.22, .34, m.y));

  vec3 c = mix(rock.rgb, rock.rgb * vec3(.44, .47, .52), wet) * lit * (.62 + .38 * smoothstep(-.004, reach * .8, dry)); vec3 look = normalize(eye - p), mid_ = normalize(look + sun); float sheen = pow(max(dot(n, mid_), 0.), 40.) * .22 + .08 * pow(1. - max(dot(n, look), 0.), 4.);
  return c + wet * sheen * vec3(1., .86, .66);
}
`;var{abs:As,min:eo,max:ir,sqrt:Th}=Math,Hn={x:2.229,z:1.014,w:1.4,d:.62},U0=Hn;function zo(e,o,n,t){let r=ir(As(e)-n,0),a=ir(As(o)-t,0);return Th(r*r+a*a)}function xx(e,o){let{x:[n,t],z:[r,a]}=vt,s=zo(e-(n+t)*.5,o-(r+a)*.5,(t-n)*.5,(a-r)*.5),A=zo(e-U0.x,o-U0.z,U0.w*.5+.045,U0.d*.5+.048),h=zo(e-1.466,o+8.19,.94,.54),d=.048+zo(e-1.466,o+8.708,1.036,.298),p=eo(As(e+1.921),As(e-5.838)),f=.074+zo(p,o-.927,.524,.208);return eo(s,A,h,d,f)}function us(e,o,n,t){if(!t||e<-9||e>-2||n<-11||n>-5)return 0;let r=t[0]*e+t[8]*n+t[12]-1.466,a=t[2]*e+t[10]*n+t[14]+8.38,s=eo(1,zo(r,a,1.04,.485)/.53);return eo(0,.026-(o+t[13]))*(1-s*s*(3-2*s))}function Dh(e,o,n,t,r,a,s,A){if(o>=.6)return us(e,o,n,t);let h=r(e,n);if(h>=.25)return 0;let d=h-o,p=eo(1,(.25-h)/.1),f=p*p*(3-2*p);if(a){let i=1-.54*f;for(let u=s;u<s+2;u++){let c=a.getX(u),m=a.getZ(u),g=a.getY(u);(c*A.x)**2+(m*A.z)**2>.11**2||a.setXYZ(u,c*i,g+eo(0,-.016/A.y-g)*f,m*i)}}return(d-ir(.012,eo(.023,d)))*f}function cr(e,o,n,t){let r=1/0;if(n&&e>-16&&e<14&&o>-19&&o<14&&(r=xx(n[0]*e+n[8]*o+n[12],n[2]*e+n[10]*o+n[14])),o>6&&o<22&&e>4&&e<17&&(r=eo(r,.96*ir(0,qu(e,o)))),o<-10&&e<0&&e>-17){let a=e+7.86,s=o+19.78;r=eo(r,zo(.849*a+.529*s,.529*a-.849*s,.622,2.778))}if(e>18&&e<35&&o>-10&&o<6){let a=e-26.71,s=o+2.185,A=As(.788*a+.6157*s),h=As(.6157*a-.788*s);r=eo(r,zo(A-.882,h-.338,.112,.111),.249+zo(A,h,.954,.37))}if(e>2&&e<21&&o>-15&&o<0&&(r=eo(r,zo(e-8.956,o+8.255,.109,.105),zo(e-14.102,o+7.162,.109,.105))),t&&e>34){let a=e-t.x,s=o-t.z;r=eo(r,zo(a,s,.27,.75),zo(a-t.rug.f,s-t.rug.r,t.rug.halfF+.03,t.rug.halfR+.03),zo(a-t.creel.f,s-t.creel.r,.34,.34))}return r}function Xl(e,o){return .5+.31*Math.sin(2.32*e+2.83*o+.41*Math.sin(1.1*o-.3*e))+.19*Math.sin(4.17*e-5.16*o)}function zh(e,o,n,t,r){let a=e.attributes.position,s=e.attributes._height??e.attributes._height4,A=t?.tex?.image,h=t?.uniforms.uGroundBox.value,d=A?.data,p=A?.width,f=A?.height,i=o.x,u=o.z;return(c,m,g,B,y,x=0)=>{let b=cr(c,g,n,r),w=1/0;if(d&&m<.6){let Q=(c-h.x)*p/h.z-1,z=(g-h.y)*f/h.w-1,T=Math.floor(Q),k=Math.floor(z),D=Q-T,R=z-k;if(T>=0&&T<p-1&&k>=0&&k<f-1){let L=4*(T+k*p)+3,P=L+4*p,W=d[L]+(d[L+4]-d[L])*D,N=d[P]+(d[P+4]-d[P])*D,V=8-(W+(N-W)*R)*(16/255);if(V<2.3){if(V<.044)return 0;let H=x0(c,g),q=Xl(c,g),J=.075+.403*H-(.6-.36*H)*q,X=V-J;if(X<.133)return 0;b=eo(b,X*(.85+.15*eo(1,X/.75))),w=.22+.205*q+.54*V}else b=eo(b,V)}}if(b<.035)return 0;if(b>5.84||(b-.39)*x>.68)return 32767;let v=0,l=0;for(let Q=B;Q<B+y;Q++){let z=a.getX(Q)*i,T=a.getZ(Q)*u;v=ir(v,z*z+T*T),l=ir(l,s.getX(Q))}let E=Th(v),I=.367*l,C=b-.022,S=E+I,M=C<S?C/S:(C-I)/ir(1e-4,E);return w<1/0&&(l>w&&(M=eo(M,w/l)),l*eo(1,M)<.115)||M<.081?0:eo(32767,Math.floor(M*(32767/8)))}}var{smoothstep:lr}=kt,$l=[];for(let[e,o]of[ss,is,cs].entries()){let n=0;for(let t=1;t<o.length;t++){let[r,a]=o[t-1],s=o[t][0]-r,A=o[t][1]-a,h=Math.hypot(s,A);$l.push({x:r,z:a,along:n,route:e,len:h,u:s/h,v:A/h}),n+=h}}function Lh(e,o){let n=o===1?1:lr(e,1.14,2.4),t=o===0?lr(e,13,16):o===1?lr(e,14,16):lr(e,10,12);return n*(1-t)}function yx(e,o){let n=2,t,r,a;for(let f of $l){let i=e-f.x,u=o-f.z;if(Math.abs(i)>2||Math.abs(u)>2)continue;let c=i*f.u+u*f.v,m=u*f.u-i*f.v,g=Math.max(0,Math.min(c,f.len)),B=(c-g)**2+m*m;B>=n||(n=B,t=f,r=g,a=m)}if(!t)return 0;let s=t.route,A=t.along+r,h=Math.abs((a<0?-1:1)*Math.sqrt(n)-G0(A,s))/as(A,s),d=1-lr(h,.22,1.13),p=lr(h,.75,1.16)*(1-lr(h,1.16,1.86));return Lh(A,s)*(-.072*d+p*(.023+.012*Math.sin(A*4.3)))}function wx(e,o,n,t){e.updateWorldMatrix(!0,!1);let r=e.geometry,a=r.attributes.position,s=r.index.array,A=e.matrixWorld,h=new oe(0,1,0).transformDirection(A),d=new oe().setFromMatrixScale(A);if(h.y<.999)throw Error("Expected upright island");let p=new Float32Array(a.count*3),f=new Uint8Array(a.count),i=new oe,u=new Map;for(let c=0;c<a.count;c++){if(i.fromBufferAttribute(a,c).applyMatrix4(A),i.y<.09&&i.y>-.04){let m=Wu(n,i.x,i.y,i.z,t);m!==i.y&&(a.setY(c,a.getY(c)+(m-i.y)/d.y),i.y=m)}if(i.x>-12&&i.x<28&&i.z>-19&&i.z<16&&i.y>.14){let m=yx(i.x,i.z)+us(i.x,i.y,i.z,o);m!==0&&(a.setY(c,a.getY(c)+m/d.y),i.y+=m,f[c]=1)}n&&i.y<.17&&i.y>-.058&&(i.z>13&&i.z<18&&i.x>8&&i.x<14||i.z<-16&&i.z>-21&&i.x>-11&&i.x<-6)&&(f[c]=1),i.toArray(p,c*3)}a.needsUpdate=!0;for(let c=0;c<s.length;c+=3){if(!(f[s[c]]||f[s[c+1]]||f[s[c+2]]))continue;let m=3*s[c],g=3*s[c+1],B=3*s[c+2],y=p[m],x=p[m+2],b=p[g]-y,w=p[g+2]-x,v=p[B]-y,l=p[B+2]-x,E=b*l-w*v;if(Math.abs(E)<1e-7)continue;let I={i:m,j:g,l:B,x:y,z:x,u:b,v:w,a:v,b:l,det:E};for(let C=Math.floor(y+Math.min(0,b,v));C<=y+Math.max(0,b,v);C++)for(let S=Math.floor(x+Math.min(0,w,l));S<=x+Math.max(0,w,l);S++){let M=128*C+S;u.has(M)||u.set(M,[]),u.get(M).push(I)}}return(c,m)=>{for(let g of u.get(Math.floor(c)*128+Math.floor(m))||[]){let B=c-g.x,y=m-g.z,x=(B*g.b-y*g.a)/g.det,b=(y*g.u-B*g.v)/g.det;if(x>=-1e-5&&b>=-1e-5&&x+b<=1.00001){let w=p[g.i+1],v=p[g.j+1]-w,l=p[g.l+1]-w;return{y:w+x*v+b*l,sx:(v*g.b-l*g.v)/g.det,sz:(l*g.u-v*g.a)/g.det}}}}}function _h([e,o,n],t){let r=Math.atan2(n,e),a=1+.075*Math.cos(3*r+t)+.035*Math.cos(5*r+2.3*t);return[e*a,o>0?o**.34*(1+.1*Math.sin(2.1*e+t)*Math.cos(1.7*n-t)):o,n*a]}function Ex(e,o=.022){let n=0;for(let t of[.12,.35,.7])for(let r=0;r<16;r++)n=Math.max(n,e(r/16*2*Math.PI,t)+.007);return Math.min(o,n)}function Fh(e,o,n,t){let r=wx(e,o,n,t),a=1366,s=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,A=[],h=[],d=[],p=[],f=[],i=new tt,u=0;function c(x,b,w,v,l,E,I,C=!1){let S=r(x,b);if(!S||Math.abs(S.sx)+Math.abs(S.sz)>.65)return;i.set(I);let M=Math.cos(l),Q=Math.sin(l);for(let V=0,H=1+5*(w>.12?9:6);V<H;V++)s();let z=Math.imul(Math.round(x*991),73856093)^Math.imul(Math.round(b*991),19349663)|1,T=()=>(z=Math.imul(z,1664525)+1013904223>>>0)/4294967296,k=w>.12,D=k?22:w>=.049?13:7,R=k?6:w>=.049?4:2,L=A.length/3,P=++u*.618034%1,W=Rh({lobes:[T()*6.28,T()*6.28,T()*6.28],deep:[.05+.09*T(),.03+.05*T(),.04*T()],lean:(T()-.5)*.5,off:[(T()-.5)*.3,(T()-.5)*.3],big:k}),N=6.28*P;C&&(S.y+=Ex((V,H)=>{let[q,J,X]=_h(W(V,H),N),ne=M*w*q-Q*v*X,K=Q*w*q+M*v*X,_=r(x+ne,b+K);return _?_.y-(S.y+S.sx*ne+S.sz*K+E*J):-1})),kh(C?(V,H)=>_h(W(V,H),N):W,D,R,L,(V,H,q,J)=>{let X=M*w*V-Q*v*q,ne=Q*w*V+M*v*q,K=S.y+S.sx*X+S.sz*ne,_=J===0?r(x+X,b+ne):null;A.push(x+X,_?Math.min(_.y,K)-.012-.05*w:K+E*H,b+ne),h.push(i.r,i.g,i.b),p.push(C?-w:w),f.push(P,C?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(J/R)**.62)):H)},d,C?.62:1)}let m=[11310198,12493958,12034437,9865077,14401427,11702640];for(let x of $l){let b=s()*x.len,w=x.along+b,v=x.route;if(Lh(w,v)<.78||s()<.25)continue;let l=s()<.5?-1:1,E=G0(w,v)+l*as(w,v)*(.62+s()*.51),I=x.x+x.u*b-x.v*E,C=x.z+x.v*b+x.u*E,S=Math.atan2(x.v,x.u),M=s()<.39?.122+s()*.1:.052+s()*.05;c(I,C,M*1.12,M*(.8+.26*s()),S+s()*2-1,.009+.055*M,m[Math.floor(s()*5)],!0)}let g=new et;g.setAttribute("position",new Ye(A,3)),g.setAttribute("color",new Ye(h,3)),g.setAttribute("girth",new Ye(p,1)),g.setAttribute("worn",new Ye(f,2)),g.setIndex(d),g.computeVertexNormals();let B=new ke(g,new Ft({vertexColors:!0,side:nt}));B.name="path_shale";let y=B.material;return y.customProgramCacheKey=()=>"worn-path-v761",y.onBeforeCompile=x=>{x.uniforms.uGardenBrush=wo(),x.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),x.fragmentShader=Ba+`varying vec3 vWorn,vWornAt,vWornN;
`+W0+x.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec4 wash=texture2D(uGardenBrush,(vWornAt.xz+vWornAt.y*vec2(.83,.67))*1.8);
      vec3 rock=wornStone(diffuseColor.rgb,vWornAt,normalize(vWornN),cameraPosition,vWorn.z<0.?vec3(vWorn.x,.9,-vWorn.z):vWorn,${Number.isFinite(t)?t.toFixed(4):"-99."});

      float dust=(1.-smoothstep(-.02,.42,vWorn.y+.5*(wash.r-.5)))*smoothstep(.02,.07,vWornAt.y-(${Number.isFinite(t)?t.toFixed(4):"-99."}));
      if(vWorn.z<0.)dust=0.;
      rock=mix(rock,vec3(.52,.37,.19)*(.7+.5*wash.g),.62*dust);


      if(vWorn.z<0.){
        vec3 n_=normalize(vWornN); float to=dot(n_.xz,vec2(.866,.500))/max(length(n_.xz),.05)*smoothstep(.02,.22,length(n_.xz)), away=smoothstep(.25,-.65,to), in_=vWorn.y+mix(.03,.12,away)*(wash.r-.5);
        float seam=(1.-smoothstep(.02,mix(.07,.17,away),in_))*mix(.42,.72,away), lip=smoothstep(.05,.14,in_)*(1.-smoothstep(.16,.44,in_)), id_=vWorn.x*61.;
        float broad=wsNoise(vec3(vWornAt.xz*13.,id_)), hollow=smoothstep(.40,.74,broad*.62+wash.b*.42), grown=smoothstep(.70,.78,wsNoise(vec3(vWornAt.xz*46.,id_+4.))*.62+broad*.42);
        rock=rock*mix(vec3(1.05,.98,.88),vec3(1.14,1.02,.80),fract(vWorn.x*5.7))*(.84+.34*broad);
        rock=mix(rock,vec3(.50,.375,.225)*(.74+.52*wash.g),.30+.45*hollow*smoothstep(.1,.5,in_));
        rock=mix(rock,vec3(.335,.350,.235)*(.8+.4*wash.g),.55*grown*smoothstep(.16,.40,in_)*step(.45,fract(vWorn.x*9.1)));
        rock*=1.+lip*mix(.06,-.10,away)-.20*(1.-away)*(1.-smoothstep(.04,.16,in_)); rock=mix(rock,rock*vec3(1.08,.98,.78),(1.-smoothstep(.2,.5,in_))*(1.-away));
        rock*=mix(vec3(1.04,.99,.86),vec3(1.24,1.21,1.12),smoothstep(.16,.42,in_)); { float v=dot(rock,vec3(.2126,.7152,.0722)); rock*=(min(v,.25)+.30*max(0.,v-.25))/max(v,.01); }
        rock=mix(rock,vec3(.215,.140,.074),seam);
      }

      diffuseColor.rgb=mix(rock,rock*(vWorn.z<0.?vec3(1.58,1.36,1.08):vec3(1.42,1.30,1.10))+vec3(.030,.024,.014)*step(0.,vWorn.z),smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(t)?t.toFixed(4):"-99."})));

      { float v=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),up=smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(t)?t.toFixed(4):"-99."})),k=vWorn.z<0.?1.:clamp(.46/max(v,.02),1.,5.);
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},B}function Hh(e,o,n,t,r){let a=[],s=[],A=[],h=[],d=[-1,1],p=2477,f=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296;function i(u,c){let m=x0(u,c),g=Xl(u,c);if(m>.46||f()+.92*m>1.13*g-.28||cr(u,c,n,t)<.63)return;let B=e(u-.18,c)-e(u+.18,c),y=e(u,c-.18)-e(u,c+.18),x=Math.atan2(y,B),b=x+.8*(f()-.5),w=Math.cos(x),v=Math.sin(x),l=.62+.25*g+.36*f(),E=new tt(6260064),I=new tt(13752944).lerp(new tt(10009956),f());for(let C=0;C<4;C++){let S=b+(C-1.5)*.69+.46*(f()-.5),M=Math.cos(S),Q=Math.sin(S),z=(f()-.5)*.11,T=.039+.043*(C%2),k=u-w*T-v*z,D=c-v*T+w*z,R=e(k,D)-.017,L=l*(.094+.097*f()),P=l*(.154+.184*f()),W=l*(.009+.007*f()),N=(.95+.2*f())*L,V=Math.min(.57,Math.sqrt(2.2*N)),H=I.clone().multiplyScalar(.85+.32*f()),q=E.clone().lerp(H,.26),J=E.clone().lerp(H,.61),X=a.length/3,ne=C%2?.6:-.6,K=(_,F,$,te,j)=>{let O=$+ne*_*(1-j)*.28;a.push(k+M*_-Q*O,R+F+ne*$,D+Q*_+M*O);let U=$<0?.89:1.06;s.push(te.r*U,te.g*U,te.b),A.push(k,R,D,j*V)};for(let _ of d)K(0,0,_*W*.12,E,0);for(let _ of d)K(.23*P,.41*L,_*W*.89,q,.33);for(let _ of d)K(.56*P,.755*L,_*W*.53,J,.66);K(P,N,0,H,1);for(let _=X;_<X+4;_+=2)h.push(_,_+2,_+1,_+1,_+2,_+3);h.push(X+4,X+6,X+5)}}if(r){let{N:u,x0:c,z0:m,cw:g,ch:B,h:y}=r,x=.0225;for(let b=0;b<u-1;b++)for(let w=0;w<u-1;w++){let v=w+u*b,l=y[v],E=y[v+1],I=y[v+u],C=c+(w+.5)*g,S=m+(b+.5)*B;l<x!=E<x&&i(C+g*(x-l)/(E-l),S),l<x!=I<x&&i(C,S+B*(x-l)/(I-l))}}return si(a,s,A,h,o,"path_grass")}function si(e,o,n,t,r,a,s=null){let A=new et;A.setAttribute("position",new Ye(e,3)),A.setAttribute("color",new Ye(o,3)),A.setAttribute("baseAndT",new Ye(n,4)),A.setIndex(t);let h=new Float32Array(e.length);for(let f=1;f<h.length;f+=3)h[f]=1;A.setAttribute("normal",new Ie(h,3));let d=new Ft({side:nt,vertexColors:!0});d.customProgramCacheKey=()=>s?"verge-near":"verge",d.onBeforeCompile=f=>{f.fragmentShader&&(f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(f.uniforms,{field:r.uTex,fieldMin:r.uMin,fieldSize:r.uSize,lean:r.uLean}),f.vertexShader=`attribute vec4 baseAndT;
      uniform sampler2D field;
      uniform vec2 fieldMin,fieldSize;
      uniform float lean;
    `+f.vertexShader.replace("#include <begin_vertex>",`
      vec3 base=baseAndT.xyz;
      float reach=baseAndT.w;

      vec2 bow=texture2D(field,(base.xz-fieldMin)/fieldSize).rg*lean;
      bow*=inversesqrt(1.+dot(bow,bow)/.032);
      vec3 transformed=position;
      transformed.xz+=bow*reach*reach;
${s?`      transformed=mix(transformed,base,smoothstep(${s[0].toFixed(1)},${s[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let p=new ke(A,d);return p.name=a,p}var{sin:sa,cos:fr,PI:Nh,hypot:bx,sqrt:Bx}=Math,Zl=2*Nh,Ix=[20,27],Cx=[[0,.16,1,.06,.26],[0,.4,1,.02,.34],[0,.43,1,.1,.2],[0,.6,-1,.04,.32],[0,.73,1,.04,.28],[1,.16,-1,.04,.26],[1,.36,1,.04,.32],[1,.4,1,.12,.18],[1,.62,-1,.04,.3],[1,.8,1,.06,.26]];function Sx([e,o,n,t]){let r=e?is:ss,a=Math.min(r.length-2,Math.floor(o*(r.length-1))),s=r[a],A=r[a+1],h=bx(A[0]-s[0],A[1]-s[1])||1,d=n*(as(o*18,e)*.92+.2+t);return[s[0]-(A[1]-s[1])/h*d,s[1]+(A[0]-s[0])/h*d]}var ef=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function Ph(e,o,n=()=>!1,t=!1){let r=764,a=()=>{r=r+1831565813|0;let c=Math.imul(r^r>>>15,1|r);return c=c+Math.imul(c^c>>>7,61|c)^c,((c^c>>>14)>>>0)/4294967296},s=[],A=[],h=[],d=[],p=(c,m,g,B,y,x)=>(s.push(c,m,g),A.push(...B),h.push(...y,x),s.length/3-1),f=0,i=0;for(let c of Cx){let[m,g]=Sx(c),B=c[4],y=Math.round(B*B*(t?520:1050));for(let x=0;x<y;x++){let b=Bx((x+.5)/y),w=x*2.39996+.5*a(),v=1+.22*sa(3*w+m)+.12*sa(5*w+g),l=m+B*b*v*fr(w)*1.2,E=g+B*b*v*sa(w),I=e(l,E);if(I==null||I<.1||n(l,E,.06))continue;let C=b<.8&&a()<.035,S=(C?.17:.026+.105*(1-b*b))*(.8+.4*a()),M=[l,I,E],Q=a()*Zl,z=.86+.28*a(),T=a()<.1?1:0,k=.035*fr(Q),D=.035*sa(Q),R=l+k,L=I+S,P=E+D,W=p(l-.0022*sa(Q),I-.01,E+.0022*fr(Q),[.05,.11,.035],M,0),N=p(l+.0022*sa(Q),I-.01,E-.0022*fr(Q),[.05,.11,.035],M,0),V=p(R,L,P,[.17,.3,.09],M,.5);if(d.push(W,N,V),C){i++;let K=.0125,_=3,F=7,$=s.length/3;for(let te=0;te<=_;te++)for(let j=0;j<F;j++){let O=te/_*Nh*.92,U=j/F*Zl+te*.45,G=K*sa(O+.06)*(1+.2*((j+te)%2)),re=te/_;p(R+G*fr(U),L+K*(1-fr(O))-.004,P+G*sa(U),[.52+.28*re,.42+.32*re,.36+.26*re],M,.5)}for(let te=0;te<_;te++)for(let j=0;j<F;j++){let O=$+te*F+j,U=$+te*F+(j+1)%F;d.push(O,U,O+F,U,U+F,O+F)}continue}f++;let H=(.036+.017*a())*(1-.18*b),q=.1+.22*a(),J=[.115*z,.285*z,.08*z],X=[(.205+.07*T)*z,.425*z,(.11-.02*T)*z],ne=[.4*z,.56*z,.25*z];for(let K=0;K<3;K++){let _=Q+K/3*Zl+.12*(a()-.5),F=fr(_),$=sa(_),te=(U,G,re,ie)=>p(R+H*(F*G-$*U),L+H*re,P+H*($*G+F*U),ie,M,.5),j=s.length/3,O=te(0,.52,q*.52-.1,ne);for(let[U,G]of ef)te(U,G,q*G+.22*Math.abs(U)-.16*G*G,G<.05?J:X);for(let U=0;U<ef.length;U++)d.push(O,j+1+U,j+1+(U+1)%ef.length)}}}let u=si(s,A,h,d,o,"path_clover",Ix);return u.userData.leaves=f,u.userData.heads=i,u}var _a={x:-7.86,z:-19.78,half:[.622,2.778]};function Mx(e,o){let n=e-_a.x,t=o-_a.z;return Math.hypot(q0(0,La(.849*n+.529*t)-_a.half[0]),q0(0,La(.529*n-.849*t)-_a.half[1]))}function Qx(e,o,n){let t=Mx(e,o),r=Ar(1,q0(0,(n-.036)/.014));if(t<.01||t>.72||!r)return 0;for(let[a,s]of cs)if((e-a)**2+(o-s)**2<.52**2)return 0;return r*(.8+.2*Ar(1,t/.45))}var{min:Ar,max:q0,abs:La,sin:ii,cos:ci,sqrt:tf,PI:of}=Math,Rx=.62;function Gh(e,o){return La(e-Hn.x)<Hn.w/2+.2&&o>0||La(e-1.466)<1.16&&o<-7?0:o>0&&Ar(La(e+1.921),La(e-5.838))<.62?.55:1}var nf=[new tt(6063680),new tt(10011234)],Oh=[new tt(7310652),new tt(11979872)],kx=[new tt(6457918),new tt(9942611)],Tx=[new tt(9075524),new tt(15519882)];function af(e,o){let n=[],t=[],r=[],a=[],s=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function A(d,p,f,i,u,c,m,g,[B,y],x){let b=n.length/3,w=-u,v=i,l=.86+.28*s(),E=(S,M)=>{let Q=g*S*S,z=m*M*(S<.01?.45:1),T=B.clone().lerp(y,S**1.2);n.push(d+i*Q+w*z,p+c*S*(1-.13*S*g/c),f+u*Q+v*z);let k=l*(M<0?.9:1.05)*(.78+.22*Ar(1,S*2.4));t.push(T.r*k,T.g*k,T.b*k),r.push(d,p,f,S*x)},I=o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[S,M]of I)E(S,-M),E(S,M);E(1,0);let C=b+I.length*2-2;for(let S=b;S<C;S+=2)a.push(S,S+2,S+1,S+1,S+2,S+3);a.push(C,C+2,C+1)}return{rand:s,blade:A,sown:(d,p)=>{let f=si(n,t,r,a,d,p),i=f.geometry.index;return f.userData.lod={near:i,far:new Ie(new i.array.constructor(0),1),on:"near"},f}}}function Wh(e,o,n,t=!1,r=!1){let a=new je().fromArray(n).invert(),s=new oe,A=new oe,{rand:h,blade:d,sown:p}=af(4127,t),{x:[f,i],z:[u,c]}=vt;for(let[m,g,B,y,x,b,w]of[[f,c,1,0,0,1,i-f],[f,u,1,0,0,-1,i-f],[f,u,0,1,-1,0,c-u],[i,u,0,1,1,0,c-u]])for(let v=-.04;v<w+.04;v+=.06+.085*h()){let l=.5+.5*ii(v*2.1+m*3+g)*ci(v*.83+g*2+1),E=.015+.1*h()*h(),I=m+B*v+x*E,C=g+y*v+b*E,S=Gh(I,C),M=h()>.34+.8*l,Q=h()<.13,z=h()<.1,T=h();if(!S)continue;s.set(I,0,C).applyMatrix4(a);let k=e(s.x,s.z)+us(s.x,e(s.x,s.z),s.z,n)-.03,D=M?.1+.07*h():S*(.17+.28*l*(.45+.55*h())),R=t||M?3:Q?4:5;for(let L=0;L<R;L++){let P=((L+.5)/R-.5)*of*.92+(h()-.5)*.35,W=x*ci(P)+B*ii(P),N=b*ci(P)+y*ii(P);A.set(W,0,N).transformDirection(a);let V=z&&L===1,H=D*(V?1.45:.62+.55*h())*(Q?.62:1),q=V?.0045:Q?.03+.014*h():.014+.013*h();d(s.x+(h()-.5)*.05*A.z,k,s.z-(h()-.5)*.05*A.x,A.x,A.z,H,q*(t?Q?.8:1.25:1),H*(V?.22:Q?.95:.34+.5*h()),V?Tx:T+.3*h()>.58?Oh:nf,Ar(.42,tf(q0(.02,H))*.62))}}for(let[m,g,B,y,x,b,w]of[[f,c,1,0,0,1,i-f],[f,u,1,0,0,-1,i-f],[f,u,0,1,-1,0,c-u],[i,u,0,1,1,0,c-u]]){let v=Math.round(w*(t?30:34));for(let l=0;l<v;l++){let E=-.5+(w+1)*h(),I=.1+Rx*h(),C=m+B*E+x*I,S=g+y*E+b*I,M=2*of*h(),Q=h(),z=h(),T=h();if(!Gh(C,S)||b>0&&La(C-Hn.x)<Hn.w/2+.4+.5*I||b<0&&La(C-1.466)<1.3)continue;s.set(C,0,S).applyMatrix4(a);let k=e(s.x,s.z),D=k+us(s.x,k,s.z,n)-.03,R=(.13+.17*z)*(.7+.55*I);A.set(ci(M),0,ii(M)),d(s.x,D,s.z,A.x,A.z,R,(.015+.014*z)*(t?1.4:1),R*(.25+.45*T),Q>.55?Oh:nf,Ar(.42,tf(R)*.62))}}if(r)for(let m=0,g=t?2600:4200;m<g;m++){let B=(2*h()-1)*(_a.half[0]+.8),y=(2*h()-1)*(_a.half[1]+.8),x=_a.x+.849*B+.529*y,b=_a.z+.529*B-.849*y,w=2*of*h(),v=h(),l=h(),E=h(),I=e(x,b),C=Qx(x,b,I);if(!C)continue;let S=C*(.12+.15*l);d(x,I-.012,b,ci(w),ii(w),S,(.0075+.0075*l)*(t?1.5:1),S*(.25+.5*E),v>.5?kx:nf,Ar(.42,tf(S)*.62))}return p(o,"wall_grass")}var qh=e=>[[8826192,13886588],[8102990,11850088]].map(([o,n])=>[new tt(o).multiplyScalar(1+.5*e),new tt(n).multiplyScalar(1+.7*e)]),Dx=qh(1),zx=qh(.12),{min:Uh,max:rf,sin:_x,cos:Lx,sqrt:Fx,PI:Hx}=Math,ds={f:[-3.1,3.2],r:[-3.2,2.6]};function Nx(e,o,n){let{things:t,feet:r,edge:a}=L0(e,o),s=Uh(1,rf(0,(n-.07)/.1));return t<.015||a>.16||!s?0:s*(.66+.34*Uh(1,rf(0,(a+.3)/.55)))*(r<0?.55:1)}function Vh(e,o,n=!1){let{rand:t,blade:r,sown:a}=af(7841,!0),s=n?12500:24e3;for(let A=0;A<s;A++){let h=ft.x+ds.f[0]+(ds.f[1]-ds.f[0])*t(),d=ft.z+ds.r[0]+(ds.r[1]-ds.r[0])*t(),p=2*Hx*t(),f=t(),i=t(),u=t(),c=t(),m=e(h,d),g=m==null?0:Nx(h,d,m);if(!g||c>1.1-4*rf(0,L0(h,d).edge))continue;let B=g*(.065+.065*i);r(h,m-.006,d,Lx(p),_x(p),B,(.004+.0036*i)*(n?1.6:1),B*(.22+.55*u),(L0(h,d).edge<-.24+.16*c?Dx:zx)[f>.45?0:1],.3*Fx(B))}return a(o,"camp_grass")}var Kh=`
float sideDab(vec2 p, vec2 size, float lo, float px) {
  vec2 s = vec2(.80 * p.x - .60 * p.y, .80 * p.y + .60 * p.x) + .16 * (hwNoise(p * 2.3) - .5); float n = hwNoise(s / size), hair = hwNoise(s * vec2(3.1, 24.));
  float soft = .075 + .5 * min(px, .3); return smoothstep(lo - soft, lo + soft, n + .07 * (hair - .5)) * (.78 + .22 * hair);
}
float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.55, 1.75)) / vec2(1.75, 1.90); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float broad = sideDab(p + 3.7, vec2(.80, .60), .83 - .36 * heap, px), small = sideDab(p + 11.3, vec2(.42, .33), .90 - .30 * heap, px), loose = sideDab(p + 29.1, vec2(.56, .42), .92, px);
  return max(max(broad * .85, small), loose * .70) * smoothstep(.10, .45, p.y);
}


float coatPass(vec2 p, vec2 size) { vec2 s = vec2(p.x + .10 * p.y, p.y - .07 * p.x + .10 * (hwNoise(p * vec2(1.1, 2.3)) - .5)); return hwNoise(s / size); }
vec3 longCoat(vec2 p, vec2 sun, float px, float lit) {
  float fine = 1. - smoothstep(.006, .022, px), soft = .035 + 1.6 * px; vec2 off = .016 * sun;
  float hair = hwNoise(vec2(p.x * 3.3 + .4 * p.y, p.y * 46. - 3. * p.x)), rag = .16 * (hair - .5) + .10 * (hwNoise(p * vec2(9., 21.)) - .5);
  float a = coatPass(p, vec2(1.35, .40)) + rag, b = coatPass(p + 17.3, vec2(.62, .21)) + rag, over = smoothstep(.50 - soft, .50 + soft, a), again = smoothstep(.66 - soft, .66 + soft, b), thin = smoothstep(.30 + soft, .30 - soft, b);
  vec3 c = mix(vec3(.960, .922, .892), vec3(1.036, 1.042, 1.046), over); c *= mix(vec3(1.), vec3(1.045, 1.052, 1.060), again); c *= mix(vec3(1.), vec3(.955, .915, .880), thin * (.6 + .4 * hair));

  float lip = smoothstep(.44, .56, a) - smoothstep(.44, .56, coatPass(p + off, vec2(1.35, .40)) + rag), lap = smoothstep(.60, .72, b) - smoothstep(.60, .72, coatPass(p + 17.3 + off, vec2(.62, .21)) + rag);
  c *= 1. + fine * clamp(.62 * lip + .46 * lap, -.13, .10) * mix(.45, 1., lit) + fine * .050 * (hair - .5) * (.4 + .6 * over); return c;
}
`;var Px=go.has("house"),Yh={front:4.24,rear:4.28};function jh(e,o,n,t,r,a,s){let A=d=>new o.Color(...d.map(p=>p/255)).convertSRGBToLinear(),h={uPlasterCenter:{value:new o.Vector3(...n.center)},uPlasterLit:{value:A(n.lit_srgb)},uFrontLit:{value:A(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:A(n.shade_srgb)},uRearShade:{value:A(n.rear_shade_srgb)},uPlasterMedian:{value:A(n.source_median_srgb)},uWearBounds:{value:new o.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:A([127,128,110])},uPlasterSun:t,uPlasterLive:s,uLimeTile:Ia.lime,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:dn.rect,uHwOpenSpan:dn.span,uHwOpenNo:dn.no,uHwOpenKind:dn.kind};e.onBeforeCompile=d=>{Object.assign(d.uniforms,h),d.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),d.fragmentShader=d.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis)*(1.-smoothstep(22.,42.,1./gl_FragCoord.w)));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),d.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint; uniform vec3 uGableMedian; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+n0+t0+sr+ih+es+Kh+a.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+d.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 n=normalize(vPlasterNormal);


      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(n,radial)<0.) n=-n;





      float meld=0.;



      float wall=step(.5,vWallAxis);
      vec3 square, corner45;
      {
        vec2 q=vPlasterLocal.xy;
        float dxE=min(abs(q.x-uWearBounds.x),abs(q.x-uWearBounds.z));
        float dyE=min(abs(q.y-uWearBounds.y),abs(q.y-uWearBounds.w));
        vec3 other=vec3(n.z,0.,-n.x);
        if(dot(other,radial)<0.) other=-other;
        float was=wall;
        if(max(dxE,dyE)<.56) wall=step(dxE,dyE);
        if(was!=wall){ vec3 t=n; n=other; other=t; }
        float dCorner=wall>.5 ? dyE : dxE;



        meld=1.-smoothstep(.088,.50,dCorner);
        square=n; corner45=normalize(n+other);
        n=normalize(mix(n,other,.5*meld));
      }


      float long_=wall>.5?.5*meld:1.-.5*meld;
      vec3 key=normalize(mix(vec3(.840,.242,.485),uPlasterSun,uPlasterLive));
      float facing=smoothstep(-.04,.72,dot(n,key));


      float behind=step(.5*(uWearBounds.y+uWearBounds.w),vPlasterLocal.y);
      facing=mix(facing,mix(smoothstep(-.04,.72,dot(square,key)),smoothstep(-.04,.72,dot(corner45,key)),meld),behind);





      vec2 toEdge=.5*(uWearBounds.zw-uWearBounds.xy)-abs(vPlasterLocal.xy-.5*(uWearBounds.xy+uWearBounds.zw));
      float turn=(1.-smoothstep(.10,.50,toEdge.x))*(1.-smoothstep(.10,.50,toEdge.y));


      float skim=1.-smoothstep(.20,.45,abs(dot(square,key))), texel=1./(length(vec3(uShMatrix[0].x,uShMatrix[1].x,uShMatrix[2].x))*float(textureSize(uShMap,0).x));
      plasterSh=vShCoord+uShMatrix*vec4(n*max(.025,4.*texel*skim)+corner45*.12*turn,0.);
      shFaces=facing; shNear=1.; float visibility=mix(1.,meadowShadow(vec3(0.,0.,min(1.,4.*turn))),uPlasterLive);

      visibility*=1.-min(1.,2.*turn)*smoothstep(4.36,4.50,vPlasterLocal.z);
      float light=facing*visibility;
      vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uPlasterMedian,vec3(.52),vec3(1.45)),.88);


      vec2 q=vPlasterLocal.xy;
      float edge=min(min(length(q-uWearBounds.xy),length(q-uWearBounds.zy)),
                     min(length(q-uWearBounds.zw),length(q-uWearBounds.xw)));
      float corner=1.-smoothstep(.025,.34,edge);
      float foot=1.-smoothstep(.02,.72,vPlasterLocal.z);
      float exposed=1.-smoothstep(.76,.97,dot(diffuseColor.rgb/uPlasterMedian,vec3(.3333)));
      pigment*=1.-exposed*(.18*corner+.085*foot);


      pigment=mix(pigment,mix(vec3(1.),pigment,uSideTextureStrength),vQuietSide);


      float distant=smoothstep(25.,63.,1./gl_FragCoord.w);
      if(uGablePaint>.5){
        vec3 old=(diffuseColor.rgb/uGableMedian-vec3(1.));
        pigment=clamp(vec3(1.)+old*.55,vec3(.80),vec3(1.22));
      }




      pigment=mix(pigment,vec3(1.),.85*meld);
      pigment=mix(pigment,max(pigment,vec3(.84)),1.-.38*distant);
      pigment=mix(pigment,vec3(1.),.28*distant);
      vec3 shade=mix(uPlasterShade,uRearShade,smoothstep(uWearBounds.w-.54,uWearBounds.w-.05,vPlasterLocal.y));
      float front=1.-smoothstep(uWearBounds.y+.05,uWearBounds.y+.20,vPlasterLocal.y);
      float yard=1.-smoothstep(29.,69.,1./gl_FragCoord.w);
      vec3 lit=mix(uPlasterLit,uFrontLit,front);
      pigment=mix(pigment,vec3(1.),.54*yard*front);




      float around=behind*mix(1.,meld,wall);
      float garden=around*yard;
      pigment=mix(pigment,vec3(1.),.59*garden);
      shade+=vec3(.128,.105,.086)*garden;



      float nearEave=(1.-smoothstep(.06,.42,4.39-vPlasterLocal.z))*step(vPlasterLocal.z,4.43);
      float longWall=1.-smoothstep(.10,.24,min(abs(vPlasterLocal.y-uWearBounds.y),abs(vPlasterLocal.y-uWearBounds.w)));
      float eaveOcclusion=1.-.30*nearEave*longWall;



      float skyFill=smoothstep(.05,4.25,vPlasterLocal.z);
      vec3 bounce=mix(vec3(.204,.165,.111),vec3(.174,.17,.179),skyFill);
      float wrap=.82+.18*max(0.,dot(n,key));


      vec3 fill=mix(shade,lit,.065)+bounce*(yard+.15*(1.-yard))*wrap;


      float meadow=exp(-max(vPlasterLocal.z,0.)*.62), above=smoothstep(.9,5.2,vPlasterLocal.z);
      vec3 seen=mix(mix(vec3(1.),vec3(1.15,1.09,.76),meadow*(1.-.5*behind*long_)),vec3(.84,.96,1.23),above*(1.-.35*behind*long_));
      fill*=mix(vec3(1.),seen/dot(seen,vec3(.2126,.7152,.0722))*(1.+.10*meadow),.85*yard);


      float wash_=wall*(1.-meld)*(1.-smoothstep(20.,42.,1./gl_FragCoord.w)), up_=clamp(vPlasterLocal.z/5.6,0.,1.);
      vec3 clear_=mix(mix(vec3(1.20,1.10,.56),vec3(1.09,.925,1.13),smoothstep(.02,.40,up_)),vec3(.82,.96,1.40),smoothstep(.42,1.,up_)), eye_=vec3(.2126,.7152,.0722);
      fill=mix(fill,dot(fill,eye_)*mix(1.62,1.12,step(.5*(uWearBounds.x+uWearBounds.z),q.x))*clear_/dot(clear_,eye_),.85*wash_);
      if(distant>0.){
        vec2 plaster=vec2(mix(q.x,q.y,vWallAxis),vPlasterLocal.z);
        float bloom=hwNoise(plaster*vec2(.62,1.1)+.35*plaster.y);
        float scuff=hwNoise(plaster*vec2(1.8,4.36)-plaster.y*1.43+.42*bloom);
        float edgeWear=(.31+.66*foot)*(scuff-.5);
        float brush=.195*(bloom-.5)+.087*(scuff-.5)+.14*edgeWear;
        pigment*=1.+distant*brush*(1.-meld)*mix(.43,1.,vWallAxis);
      }
      outgoingLight=mix(fill,lit,light)*pigment*sceneShadowContrast(light)*eaveOcclusion;

      ${ch}
      vec3 lamp_=porchLight(vec3(q.x,vPlasterLocal.z,-vPlasterLocal.y),vec3(0.,0.,-1.),1./gl_FragCoord.w)*(behind*long_*(1.-.8*light))*vec3(.60,.54,.46)*mix(vec3(1.),pigment,.5); outgoingLight+=lamp_;


      { vec4 B=uWearBounds; vec2 span=B.zw-B.xy; float west=step(q.x,.5*(B.x+B.z));


        vec2 mid_=.5*(B.xy+B.zw), walk=q, in_=max(vec2(0.),vec2(.30)-(.5*span-abs(q-mid_)));
        if(min(in_.x,in_.y)>0.){ vec2 turned=.60*atan(in_,in_.yx)/1.570796; walk+=sign(q-mid_)*(wall>.5?vec2(0.,turned.y-in_.y):vec2(turned.x-in_.x,0.)); }
        float round_=wall>.5?mix(walk.y-B.y,span.y+span.x+B.w-walk.y,west):mix(walk.x-B.z,span.y+B.z-walk.x,behind);
        round_*=43.2/(2.*(span.x+span.y));
        vec2 rake=vec2(dot(key,vec3(n.z,0.,-n.x)),key.y);
        if(uShLite<1.5)outgoingLight*=limeRelief(vec2(round_,vPlasterLocal.z),rake,light); }

      { float reach_=mix(.62,1.,1.-smoothstep(6.,15.,1./gl_FragCoord.w))*(1.-smoothstep(16.,42.,1./gl_FragCoord.w))*(1.-meld)*mix(mix(1.,.55,behind),.92,wall);
        if(reach_>.01&&uShLite<1.5){ vec2 at_=vec2(mix(q.x+behind*31.7,q.y+63.1+step(q.x,.5*(uWearBounds.x+uWearBounds.z))*21.3,wall),vPlasterLocal.z); outgoingLight*=mix(vec3(1.),longCoat(at_,vec2(mix(key.x,key.z,wall),max(key.y,.35)),max(fwidth(at_.x),fwidth(at_.y)),light),reach_); } }

      if(wall>.5){ float eyeFar=1./gl_FragCoord.w, lake=smoothstep(34.,100.,eyeFar), own=1.-.9*meld; vec2 side_=vec2(q.y-uWearBounds.y+(q.x>.5*(uWearBounds.x+uWearBounds.z)?17.:0.),vPlasterLocal.z);
        float dab=sideDabs(side_,max(fwidth(side_.x),fwidth(side_.y)));
        outgoingLight*=mix(vec3(1.),mix(vec3(.80,.82,.77),vec3(1.),lake),own);
        outgoingLight*=mix(vec3(1.),mix(vec3(1.09,1.10,1.13),vec3(1.46,1.53,2.00),lake),dab*own); }

      outgoingLight*=mix(vec3(1.),vec3(.88,.825,.75),behind*long_*yard);


      { float near_=yard*(1.-smoothstep(20.,42.,1./gl_FragCoord.w))*max(.42*around,wall*(1.-meld))*(1.-light)*(1.-smoothstep(.0,.05,dot(lamp_,eye_)));
        vec3 air_=mix(mix(vec3(1.20,1.10,.70),vec3(1.02,.96,1.13),smoothstep(.0,.36,up_)),vec3(.86,.97,1.34),smoothstep(.24,1.,up_));
        outgoingLight=mix(outgoingLight,dot(outgoingLight,eye_)*air_/dot(air_,eye_),.80*near_); }


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${Px?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${Yh.rear},${Yh.front},front),4.16,smoothstep(.055,.14,fw));
        float band=smoothstep(eaveEdge-fw,eaveEdge+fw,zb)*step(zb,4.43)*longWall;
        outgoingLight=mix(outgoingLight,vec3(.100,.052,.020),band*far*.88);
        if(uGablePaint>.5){


          float own=far*(1.-meld);
          outgoingLight*=mix(vec3(1.),vec3(.86,.90,.97),own);
          outgoingLight*=mix(vec3(1.),vec3(.66,.77,.78),own*smoothstep(62.,105.,1./gl_FragCoord.w));
          float dab=smoothstep(1.06,1.38,dot(pigment,vec3(1./3.)));
          outgoingLight=mix(outgoingLight,vec3(.097,.107,.110),dab*own*.75);
        }
        float footW=1.-smoothstep(.02,.24,vPlasterLocal.z);
        outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.0,.84,.55),footW*far*.85);
      }`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var Gx={z:.958,top:4.55},Ox={z:.99,top:4.538};function Jh({v:e,tri:o,rod:n,grain:t,mark:r}){let a=Kn[0],s=(a.x[0]+a.x[1])/2,A=9794382,h=7096885,d=5850422,p=12161886,f=(g,B,y,x,b)=>{o(g,B,y,b),o(g,y,x,b)};function i(g,B,y,x,b,w,v,l,E,I,C=!1){let S=z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([T,k])=>{let D=T*b/2,R=k*w/2,L=g(B+D,y+R,x+z);return L.uv=C?[R+y,D+B+z,.8]:[D+B,R+y+z,.8],L}),M=S(0),Q=S(v);t(z=>z.uv),f(...Q,l),f(...M.slice().reverse(),E);for(let z=0;z<4;z++){let T=(z+1)%4;f(M[z],M[T],Q[T],Q[z],z===2?I:E)}t(null)}function u(g,B){let y=-6.91+.558*B,x=4.218,b=.683*B,w=(M,Q=0)=>{let z=.043-Q;return[g(y-z,x+Q,M),g(y+z,x+Q,M),g(y+z,x+.144,M),g(y-z,x+.144,M)]},v=w(.01),l=w(.244),E=w(.25,.005);for(let M of[0,1,3]){let Q=(M+1)%4;t(z=>[z.z+b,(M?z.y:z.x)+.59*b,.8]),f(v[M],v[Q],l[Q],l[M],h),f(l[M],l[Q],E[Q],E[M],A)}let I=.33*Math.sin(B*2.64);t(M=>{let Q=M.x-s-y,z=Q/.038+I;return[b+1.6*Q,.37*b+.87*(M.y-x)-.016*z*z,.9]});let C=E[0],S=E[3];for(let M=1;M<=4;M++){let Q=E[0].clone().lerp(E[1],M/4),z=E[3].clone().lerp(E[2],M/4);f(C,Q,z,S,A),C=Q,S=z}t(null)}function c(){let g=(v,l,E)=>e(s+v,l,a.hinge[1]+E),y={x:s+-1.11,z:a.hinge[1]+.235,plate:r()};i(g,-1.11,1.58,.031,.094,.224,.052,d,4470061,p),y.arm=r(),n(g(-1.11,1.65,.054),g(-1.11,1.7,.235),.015,d),n(g(-1.11,1.7,.235),g(-1.11,1.636,.235),.012,p);let x=(v,l,E)=>g(-1.11+E*Math.cos(v*Math.PI/3),l,.235+E*Math.sin(v*Math.PI/3)),b=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function w(v,l){for(let E=v;E<l;E++){let[I,C]=b[E],[S,M]=b[E+1];for(let Q=0;Q<6;Q++)f(x(Q,I,C),x(Q,S,M),x(Q+1,S,M),x(Q+1,I,C),[d,p,Q%2?16764800:16770722,d,7823428,p][E])}}y.hood=r(),w(3,6),y.glass=r(),w(2,3),y.cage=r();for(let v=0;v<6;v++)n(x(v,1.33,.095),x(v,1.556,.122),.007,d);y.foot=r(),w(0,2),y.end=r();for(let v=0;v<23;v++)u(g,v);return m(e,Gx),y}function m(g,{z:B,top:y}){let x=-5.355,b=0;for(;x<8.285;){let w=Math.min(.36+.13*(.5+.5*Math.sin(b*2.39)),8.285-x),v=y+.006*Math.sin(b*1.73),l=.004*Math.sin(b*3.1+.6);i(g,x+w/2,(v+y-.08)/2,B-.03+l,w+.001,v-y+.08,.03,[10324588,10982517,9732452][b%3],8219731,11574396),x+=w,b++}i(g,1.465,y-.041,B-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:c,rear:()=>m((g,B,y)=>e(2.93-g,B,-7.025-y),Ox)}}function Xh(e){for(let o=0;o<e.count;o++){let n=e.getZ(o),t=e.getY(o),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;t>r&&t>4.3&&e.setY(o,r)}}var ia={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},hs={v:.508,height:.056,run:.42};function $h(e){let{position:o,uv:n}=e.attributes,t=e.index,r=new Set,a=new Set;for(let A=0;A<t.count;A+=3){let h=[t.getX(A),t.getX(A+1),t.getX(A+2)],d=h.every(p=>(o.getX(p)<-4.95||o.getX(p)>7.87)&&o.getY(p)>4.3&&n.getY(p)>.74&&n.getY(p)<.775);h.forEach(p=>(d?r:a).add(p))}let s=0;for(let A of r)if(!a.has(A)){let h=o.getX(A),d=o.getY(A),p=o.getZ(A),f=d+.8167*Math.abs(p+3.5125)-8.057,i=Math.min(1,Math.max(0,h<0?-4.98-h:h-7.91)/.4);n.setXY(A,p*hs.run,hs.v+hs.height*Math.min(1,Math.max(0,i>.9?.5+f*3.2:i*.5))),s++}return{count:s,shared:r.size-s}}function Zh(e){let{position:o,uv:n}=e.attributes,t=e.index,r=i=>{let u=o.getX(i),c=o.getY(i),m=o.getZ(i);return(u<ia.x[0]||u>ia.x[1])&&c>ia.y[0]&&c<ia.y[1]&&m>ia.z[0]&&m<ia.z[1]},a=i=>o.getX(i)>7.89&&o.getY(i)>.004&&o.getY(i)<.09&&o.getZ(i)>-5.85&&o.getZ(i)<-4.57,s=i=>o.getX(i)>7.88&&o.getX(i)<7.915&&o.getZ(i)>.705&&o.getZ(i)<.74&&o.getY(i)>3.9&&o.getY(i)<4.74,A=new Set,h=new Set,d=0,p=0;for(let i=0;i<t.count;i+=3){let u=[t.getX(i),t.getX(i+1),t.getX(i+2)];if(u.every(a)){for(let m=1;m<3;m++)t.setX(i+m,u[0]);d++}if(u.every(s)){for(let m=1;m<3;m++)t.setX(i+m,u[0]);p++}let c=u.every(r)?A:h;u.forEach(m=>c.add(m))}let f=0;for(let i of A)if(!h.has(i)){let u=o.getX(i),c=o.getY(i),m=o.getZ(i);n.setXY(i,(u+m)*hs.run,hs.v+hs.height*(c-ia.y[0])/(ia.y[1]-ia.y[0])),f++}return{count:f,shared:A.size-f,planks:d,ribbons:p}}function em(e,o,n,t,r,a=[]){let s=(v,l,E)=>new e.Vector3(v,l,E),A=[],h=[],d=[],p=[],f=null,i,u=null;function c(v,l,E,I){let C=new e.Color(I),S=A.length/3;u?.all&&u.push(S,S+1,S+2);for(let M of[v,l,E]){M.formNormal&&p.push([A.length/3,M.formNormal]),A.push(M.x,M.y,M.z);let Q=M.formTint||C;h.push(Q.r,Q.g,Q.b),f?d.push(...f(M)):d.push(0,0,0)}}function m(v,l,E,I){let C=l.clone().sub(v).normalize(),S=C.clone().cross(Math.abs(C.z)<.9?s(0,0,1):s(0,1,0)).normalize(),M=C.clone().cross(S),Q=z=>S.clone().multiplyScalar(E*Math.cos(z*Math.PI/3)).addScaledVector(M,E*Math.sin(z*Math.PI/3));for(let z=0;z<6;z++){let T=Q(z),k=Q(z+1),D=v.clone().add(T),R=l.clone().add(T),L=v.clone().add(k),P=l.clone().add(k);c(D,L,R,I),c(L,P,R,I),c(l,R,P,I)}}function g(v,l){let E=new e.BufferGeometry;E.setAttribute("position",new e.Float32BufferAttribute(A,3)),E.setAttribute("color",new e.Float32BufferAttribute(h,3)),E.computeVertexNormals(),E.computeBoundingBox(),E.computeBoundingSphere();for(let[S,M]of p)E.attributes.normal.setXYZ(S,M.x,M.y,M.z);p.length=0;let I=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(v===r&&(E.setAttribute("mill",new e.Float32BufferAttribute(d,3)),I.customProgramCacheKey=()=>"painted-sills",I.onBeforeCompile=S=>{S.uniforms.uTimber=Qn(),S.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),S.fragmentShader=Rn+`varying vec3 vMill;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${i?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),v!==r&&(I.userData.glints=!0),n(I),v===r&&i&&N0(I,i,!0),v!==r){let S=I.onBeforeCompile,M=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(Q,z)=>{S(Q,z),Q.fragmentShader=Q.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 toEye=cameraPosition-vSceneWorld;
          float nearMetal=1.-smoothstep(3.8,13.,length(toEye));
          vec3 look=normalize(toEye), metalNormal=normalize(vSceneNormal);
          if(dot(look,metalNormal)<0.)metalNormal=-metalNormal;
          vec3 ray=reflect(-look,metalNormal);
          float polish=smoothstep(.058,.158,vColor.g);
          float sky=smoothstep(.16,.43,ray.y);
          float band=1.-smoothstep(.033,.203,abs(ray.y-.48-.08*ray.x));
          float rim=pow(1.-clamp(dot(metalNormal,look),0.,1.),3.);
          float warm=pow(max(.0,dot(ray,normalize(vec3(.85,.54,.43)))),24.);
          float catchLight=(.245*band+.45*warm+.156*rim)*(.42+.58*sceneVisibility);
          outgoingLight*=1.+nearMetal*(.34*sky-.12);
          outgoingLight+=nearMetal*mix(.13,1.,polish)*(
             vec3(1.,.715,.356)*catchLight+vec3(.048,.044,.044)*sky);
          #include <opaque_fragment>`)},I.customProgramCacheKey=()=>M()+"-lever-catch"}let C=new e.Mesh(E,I);return C.name=l,C.userData.doorHardware=v!==r,C.userData.houseWarp=!0,C.userData.keepPainted=!0,C.receiveShadow=!0,v.add(C),u&&(C.userData.broad=u),u=null,A.length=h.length=d.length=0,C}for(let[v,l]of[t,o].entries()){if(!l)continue;let E=Kn[v],I=E.x[1]-E.x[0],C=E.y[1]-E.y[0];u=[];let S=(M,Q,z)=>s(E.x[0]+I*M,E.y[1]-C*Q,z);for(let M of[!1,!0]){let P=function(V,H){let q,J=[];V.forEach(([ne,K,_,F,$],te)=>{let j=V[Math.max(0,te-1)],O=V[Math.min(V.length-1,te+1)],U=Math.atan2(j[0]-O[0],O[2]-j[2]),G=s(O[0]-j[0],O[1]-j[1],Q*(O[2]-j[2])),re=(O[3]-j[3])/Math.max(1e-4,G.length());G.normalize();let ie=[],ae=M?12947025:12883546;function fe(Ae){let ye=Math.max(0,Math.cos(Ae-1.07));return new e.Color(ae).multiplyScalar($*(.6+.31*Math.sin(Ae)+.66*ye**16+.26*Math.cos(3*Ae+.5)**8))}for(let Ae=0;Ae<H;Ae++){let ye=Ae*2*Math.PI/H,we=F*Math.cos(ye),ve=F*Math.sin(ye),Ce=s(R.x+ne+we*Math.cos(U),R.y+K+ve,z+Q*(_+we*Math.sin(U)));if(te>=9){let Ee=s(Math.cos(ye)*Math.cos(U),Math.sin(ye),Q*Math.cos(ye)*Math.sin(U));Ce.formNormal=Ee.addScaledVector(G,-Ee.dot(G)-re).normalize(),Ce.formTint=fe(ye)}ie.push(Ce)}if(J.push([]),q)for(let Ae=0;Ae<H;Ae++){let ye=A.length/3;te===1&&(J[0][Ae]=ye),J[te][Ae]=ye+1;let we=(Ae+1)%H,ve=te>9?ae:fe((Ae+.5)*2*Math.PI/H);F>0&&c(q[Ae],ie[Ae],ie[we],ve),c(q[Ae],ie[we],q[we],ve)}q=ie});let X=[1,9,13,15,17,20,V.length-1];for(let ne=1;ne<X.length;ne++)for(let K=0;K<H;K+=6){let _=J[X[ne-1]],F=J[X[ne]],$=(K+6)%H;u.push(_[K],F[K],F[$],_[K],F[$],_[$])}},Q=M?-E.side:E.side,z=M?E.inner:E.hinge[1],T=(V,H,q)=>S(V,H,z+Q*q),k=M?9856308:10975296,D=M?4599331:6899249,R=T(.823,.454,0),L=(V,H,q)=>{let[J,X]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][V%8];return s(R.x+J*(.023-H),R.y+X*(.074-H)-.009,z+Q*q)};u.all=!0;for(let V=0;V<8;V++){let H=L(V,0,.001),q=L(V+1,0,.001),J=L(V,.003,.005),X=L(V+1,.003,.005);c(H,q,J,k),c(J,q,X,V<3?D:k),c(J,X,T(.823,.454,.005),D)}u.all=!1,P([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let V of[.454-.052/C,.454+.069/C])m(T(.823,V,0),T(.823,V,.008),.005,k),m(T(.82,V-6e-4,.0082),T(.826,V+6e-4,.0082),72e-5,D);let W=.454+.044/C;m(T(.823,W,.005),T(.823,W,.006),.0058,2431252),c(T(.823,W,.006),T(.818,W+.007,.006),T(.828,W+.007,.006),2431252),u.all=!0;let N=[T(.5,.151,.009),T(.555,.198,.009),T(.5,.245,.009),T(.445,.198,.009)];for(let V=0;V<4;V++)m(N[V],N[(V+1)%4],.008,V<2?D:k);u.all=!1}u.all=!0;for(let M of[.17,.83]){let Q=(T,k,D)=>S(T,M+k/C,E.hinge[1]+E.side*D),z=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let T=0;T<z.length;T++){let k=z[T],D=z[(T+1)%z.length];c(Q(.063,0,.017),Q(...k,.014),Q(...D,.014),T<4?6047028:5455405),c(Q(...k,0),Q(...D,0),Q(...D,.014),3155234),c(Q(...k,0),Q(...D,.014),Q(...k,.014),T<4?9729101:3155234)}u.all=!1;for(let T of[.061,.137,.25]){m(Q(T,0,.014),Q(T,0,.019),.011,5322530),m(Q(T,0,.019),Q(T,0,.023),.009,11700563),m(Q(T,0,.023),Q(T,0,.024),.0068,14858102);let k=.0028*Math.sin(38*T);m(Q(T-.004,-k,.0241),Q(T+.004,k,.0241),96e-5,5255716)}u.all=!0,m(Q(.018,-.059,.016),Q(.018,.059,.016),.015,4469796)}g(l,E.id+"_lever")}let B=v=>{let l=v.geometry.boundingBox;return l.max.x-l.min.x<l.max.z-l.min.z?"gable":l.min.z>-3.52?"front":"rear"},y=0;function x(v,l,E,{door:I,pair:C,wall:S,underEave:M,sunk:Q=0}){let z=l/2,T=E/2,k=I?.092:.066,D=[4601385,11045210,7760717,11835493,5589042];function R(N,V,H,q,J,X,ne,K=D){let _=J/2,F=Math.min(.011,_*.42),$=[[-_,X],[-_,ne-F],[-_+F,ne],[_-F,ne],[_,ne-F],[_,X]],te=++y*.381;function j(G){return $.map(([re,ie])=>{let ae=N?v(V+re,H+G,ie):v(V+G,H+re,ie);return ae.boardUV=[G+te,re+ie*.46+te*.37,1],ae})}let O=j((N?-1:1)*q/2),U=j((N?1:-1)*q/2);f=G=>G.boardUV;for(let G=0;G<5;G++)c(O[G],O[G+1],U[G],K[G]),c(U[G],O[G+1],U[G+1],K[G]),G>0&&G<5&&(c(O[0],O[G],O[G+1],6047541),c(U[0],U[G],U[G+1],7559744));f=null}let L=[3615524,7821113,5325358,8874305,4272676],P=z+(I?.006:-.025),W=2*(P+k);for(let N of[-1,1]){let V=N*(P+k/2);R(!0,V,0,E,k,-.028,.053-Q),R(!0,N*(P+.008),0,E,.016,.049,.067,L);for(let H of[T-.072,.082-T])m(v(V,H,.05),v(V,H,.058),.007,5193004)}if(M)S==="front"?(R(!1,0,T+.028,W,.056,-.026,.065),y+=2,R(!1,0,T+.064,W+.056,.022,.008,.094,L)):(y+=3,R(!1,0,T+.069,W+.104,.022,.008,.118,L));else{if(R(!1,0,T+.031,W,.062,-.026,.064),R(!1,0,T+.069,W+.044,.018,-.019,.077,L),R(!1,0,T+.095,W+.106,.034,-.025,I?.16:.108),C&&R(!0,0,0,E,.082,-.012,.063),I||C)return;R(!1,0,T+.117,W+.119,.013,.008,.116,L)}for(let N of[-T*.685,T*.67]){let V=P-.011;m(v(V,N-.042,.071),v(V,N+.042,.071),.012,5784622),m(v(V,N+.028,.071),v(V,N+.043,.071),.013,12095838)}if(S==="front"){R(!1,0,-T-.026,W,.055,-.026,.053);return}R(!1,0,-T-.063,W-.071,.072,-.032,.054,L),R(!1,0,-T-.015,W+.102,.049,-.036,.157),R(!1,0,-T-.047,W+.067,.017,.021,.135,L);for(let N of[-1,1]){let V=N*(z-.053),H=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],q=ne=>H.map(([K,_])=>v(V+ne*.025,K-T,_)),J=q(-1),X=q(1);for(let ne=1;ne<J.length;ne++)c(J[ne-1],X[ne-1],J[ne],5323305),c(X[ne],X[ne-1],J[ne],6769974),ne>1&&(c(J[0],J[ne-1],J[ne],5654063),c(X[0],X[ne-1],X[ne],8480330))}}let b=Jh({v:s,tri:c,rod:m,grain:v=>{f=v},mark:()=>A.length/3}),w={};for(let v of[...a].sort((l,E)=>B(l).localeCompare(B(E)))){let D=function(L,P,W,N,V){let H=W*.5,q=[[-N,-.003],[-N,V-.005],[-N*.65,V],[N*.65,V],[N,V-.005],[N,-.003]],J=q.map(([K,_])=>L?k(P+K,-H,_):k(-H,P+K,_)),X=q.map(([K,_])=>L?k(P+K,H,_):k(H,P+K,_)),ne=L?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let K=0;K<5;K++)c(J[K],J[K+1],X[K],ne[K]),c(X[K],J[K+1],X[K+1],ne[K])},l=B(v),E=w[l]??={start:A.length/3,count:0};if(!E.count&&(l==="front"&&t||l==="rear"&&o)){l==="front"?i=b.porch():b.rear();let L=Kn[l==="front"?0:1];x((P,W,N)=>s((L.x[0]+L.x[1])/2+L.side*P,(L.y[0]+L.y[1])/2+W,L.hinge[1]+L.side*N),L.x[1]-L.x[0],L.y[1]-L.y[0],{door:!0,sunk:l==="rear"?.035:0})}let I=v.geometry.boundingBox,C=I.getCenter(s()),S=I.getSize(s()),M=S.z>S.x,Q=M?s(Math.sign(C.x-1.47),0,0):s(0,0,Math.sign(C.z+3.52)),z=s(0,1,0).cross(Q),T=Math.max(S.x,S.z),k=(L,P,W)=>C.clone().addScaledVector(z,L).addScaledVector(Q,W).setY(C.y+P);m(k(-.038,.005,.036),k(.022,.005,.036),.009,6705206),m(k(.018,.005,.036),k(.03,.028,.04),.01,11962696),D(!0,0,.94*S.y,.016*T,.026),D(!1,0,.91*T,.009*S.y,.02);for(let L of[-1,1])D(!0,L*.452*T,.94*S.y,.012*T,.022),D(!1,L*.462*S.y,.92*T,.008*S.y,.023);l==="rear"&&C.y<2.4&&C.x>3?C.x<4.666&&x((L,P,W)=>k(L-T*.5,P,W),2*T,S.y,{pair:!0}):x(k,T,S.y,{wall:l,underEave:!M&&C.y>2.4}),E.count=A.length/3-E.start}A.length&&(g(r,"window_beads").userData.sashRanges=w)}var{sin:li,cos:V0,PI:sf,max:tm,sqrt:Wx}=Math,fi=2*sf;function nm(e){let o=[],n=e()*fi,t=(a,s,A)=>{let h=Wx(1-s*s);o.push([h*V0(a),s,h*li(a),A])};t(n,.93+.06*e(),.7+.14*e());let r=6+Math.floor(e()*2.99);for(let a=0;a<r;a++)t(n+(a+.7*(e()-.5))/r*fi,-.04+.3*e(),.76+.22*e());for(let a=0;a<4;a++)t(n+.6+(a+.8*(e()-.5))/4*fi,.46+.26*e(),.78+.13*e());for(let a=0;a<5;a++)t(e()*fi,.05+.8*e(),.9+.06*e());return o}function Ux(e,o,n,t,r=20){let a=0,s=0,A=0;for(let[h,d,p,f]of e){let i=tm(0,(h*o+d*n+p*t)/f);a+=i**r,i>s?(A=s,s=i):i>A&&(A=i)}return[a**(-1/r),tm(0,1-(s-A)/s/.1)]}var om=-.42;function am(e,o,n,t,r,a){let s=(d,p,f)=>{let i=V0(p)*V0(d),u=li(p),c=V0(p)*li(d),[m,g]=Ux(e,i,u,c),B=1+.012*li(9*i+5*u+e[0][3]*40)*li(7*c-8*u+e[1][3]*50);r(i*m*B,u*m*B,c*m*B,g,f)};for(let d=0;d<n;d++)for(let p=0;p<o;p++)s((p+d%2*.5)/o*fi,om+(sf/2-om)*d/n,d);s(0,sf/2,n);for(let d=0;d+1<n;d++)for(let p=0;p<o;p++){let f=(p+1)%o,i=t+d*o;d%2?a.push(i+p,i+o+p,i+o+f,i+p,i+o+f,i+f):a.push(i+p,i+o+p,i+f,i+f,i+o+p,i+o+f)}let A=t+(n-1)*o,h=t+n*o;for(let d=0;d<o;d++)a.push(A+d,h,A+(d+1)%o)}var rm=`
vec3 cragPaint(vec3 p, vec3 n, vec3 m, float dry, float foot) {
  float id = m.x * 91., px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.004, .014, px), close = 1. - smoothstep(.0010, .0034, px); vec3 q = p + id;
  float cloud = wsNoise(q * vec3(6.5, 9., 6.5)), dab = wsNoise(q * vec3(24., 40., 24.) + 3.), fine = near > 0. ? wsNoise(q * 105.) : .5, grit = close > 0. ? wsNoise(q * 390.) : .5;

  float kind = fract(m.x * 7.31); vec3 deep = kind < .48 ? vec3(.330, .300, .255) : kind < .78 ? vec3(.235, .262, .295) : vec3(.350, .270, .232), pale = kind < .48 ? vec3(.560, .515, .430) : kind < .78 ? vec3(.420, .445, .455) : vec3(.575, .470, .400);
  vec3 c = mix(deep, pale, smoothstep(.26, .70, cloud * .62 + .38 * dab)) * (.88 + .26 * fract(m.x * 5.3)); c *= 1. + near * .26 * (fine - .5);

  vec3 lie = normalize(vec3(1.5 * sin(id), 1., 1.5 * cos(id * 1.7))); float bed = dot(q, lie) * 30. + .8 * cloud + .3 * dab, line = abs(fract(bed) - .5), which = wsHash(vec3(floor(bed), 3., 9.)), runs = smoothstep(.36, .58, wsNoise(vec3(q.xz * 9., floor(bed) * 7.))), sharp = 1. - smoothstep(.006, .020, px);
  c *= 1. + sharp * .13 * (which - .5); float crack = sharp * step(.70, which) * runs * (1. - smoothstep(.02, .07 + px * 24., line)); c = mix(c, vec3(.115, .108, .120), .60 * crack);

  float vein_ = abs(dot(q, normalize(vec3(sin(id * 2.3), .55, cos(id * 3.1)))) - id * .37 + .010 * (dab - .5) + .006 * (fine - .5)); vein_ = abs(mod(vein_, .19) - .095);
  float vein = step(.64, fract(m.x * 11.7)) * (1. - smoothstep(.0016, .0036 + px, vein_)) * smoothstep(.30, .46, cloud); c = mix(c, vec3(.760, .720, .640), .72 * vein);

  c *= 1. + close * (.40 * smoothstep(.66, .82, grit) - .42 * smoothstep(.32, .18, grit));

  float sun = dot(n, vec3(.840, .242, .485)) + .42 * max(n.y, 0.), lit = smoothstep(.16, .42, sun + .17 * (dab - .5) + .08 * (fine - .5)); c *= mix(vec3(.80, .86, .98), vec3(1.42, 1.27, 1.02), lit); c *= .86 + .24 * max(n.y, 0.);

  c += vec3(.022, .040, .042) * (1. - lit) * (1. - smoothstep(.0, .16, dry)) * smoothstep(.3, .7, dab);

  float worn_ = smoothstep(.40, .92, m.z + .55 * (dab - .5) + .25 * (fine - .5)) * smoothstep(-.25, .30, n.y); c = mix(c, mix(vec3(.520, .520, .540), vec3(.960, .870, .710), lit), .66 * worn_ * (1. - crack));

  float spot = smoothstep(.70, .74 + px * 14., .62 * wsNoise(q * 34. + 40.) + .42 * wsNoise(q * 105. + 11.)) * smoothstep(.05, .10, dry); c = mix(c, mix(vec3(.500, .520, .400), vec3(.620, .440, .160), step(.72, wsNoise(q * 7. + 5.))) * mix(.62, 1.1, lit), .62 * spot);

  float moss = step(.62, fract(m.x * 3.7)) * smoothstep(.56, .66, .50 * dab + .30 * fine + .42 * cloud - 2.2 * foot + .10) * smoothstep(.03, .07, dry); c = mix(c, mix(vec3(.105, .150, .035), vec3(.290, .335, .080), fine) * mix(.7, 1.15, lit), .85 * moss);

  float edge = dry - .022 * (dab - .5) - .012 * (cloud - .5), wet = 1. - smoothstep(.020, .034, edge); c = mix(c, c * vec3(.62, .66, .68) + vec3(.030, .040, .046) * smoothstep(.55, .9, n.y + .3 * (fine - .5)), wet);
  c = mix(c, vec3(.130, .150, .070), .38 * (1. - smoothstep(-.012, .010, edge))); c *= 1. + .16 * smoothstep(.030, .036, edge) * (1. - smoothstep(.036, .052, edge));

  return c * mix(.50, 1., smoothstep(-.004, .040, foot + .012 * (dab - .5)));
}
`;var{sin:cf,cos:lf,PI:qx,hypot:ff,abs:Af}=Math,Ai=2*qx,Fa=[10,-1],ms={near:320,far:520,last:46,big:92},Vx=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],sm=9;function Kx(e,o){if(Vx.some(([r,a,s])=>ff(e-r,o-a)<s))return 0;let n=e-mt.centre[0],t=o-mt.centre[1];return Af(n*mt.axis[0]+t*mt.axis[1])<3.4&&Af(t*mt.axis[0]-n*mt.axis[1])<.95?0:1}function im(e,o,n=()=>!1,t=!1,r=null){let a=7610,s=()=>{a=a+1831565813|0;let v=Math.imul(a^a>>>15,1|a);return v=v+Math.imul(v^v>>>7,61|v)^v,((v^v>>>14)>>>0)/4294967296},A=[],h=[],d=[],p=[],f=[],i=[],u=(v,l)=>{let E=e(v,l);return E??null},c=0,m=0;function g(v,l,E,I,C=.72,S=!1){let M=u(v,l),Q=s()*.3,z=.62+.28*s(),T=.56+.34*s(),k=(c*.618034+.21)%1,D=nm(s);if(M===null||M<o-.34||M>o+.3||n(v,l,E)||!Kx(v,l)||i.some(([q,J,X])=>ff(v-q,l-J)<C*(E+X)))return!1;if(i.push([v,l,E]),S)return c++,!0;let R=E>.115,L=E>.06,P=R?t?20:34:L?t?12:22:t?8:12,W=R?t?8:13:L?t?5:8:t?3:5,N=lf(I),V=cf(I),H=A.length/3;return am(D,P,W,H,(q,J,X,ne)=>{let K=E*q,_=E*z*X,F=v+N*K-V*_,$=l+V*K+N*_,te=M-.1*E+E*T*(J+Q*q*.5);A.push(F,te,$),h.push(E),d.push(k,ne),p.push(te-(u(F,$)??M))},f),c++,R&&m++,!0}let B=v=>{let l=lf(v),E=cf(v),I=12,C=12;for(;C<60;){let S=u(Fa[0]+l*C,Fa[1]+E*C);if(S===null||S<o)break;I=C,C+=.4}if(C>=60)return null;for(let S=0;S<9;S++){let M=(I+C)/2,Q=u(Fa[0]+l*M,Fa[1]+E*M);Q!==null&&Q>=o?I=M:C=M}return[Fa[0]+l*I,Fa[1]+E*I]},y=r?[-1,1].map(v=>Math.atan2(r.z+v*3.1-Fa[1],r.x+1.4-Fa[0])):[],x=v=>y.slice(0,2).some(l=>Af(Math.atan2(cf(v-l),lf(v-l)))<.26);for(let v=0;v<sm;v++){let l=(v+.5+.62*(s()-.5))/sm*Ai;(!r||!x(l))&&y.push(l)}for(let v of y){let l=B(v),E=B(v+.015);if(!l||!E)continue;let I=ff(E[0]-l[0],E[1]-l[1])||1,C=[(E[0]-l[0])/I,(E[1]-l[1])/I],S=[C[1],-C[0]],M=Math.atan2(C[1],C[0]),Q=(k,D)=>[l[0]+C[0]*k+S[0]*D,l[1]+C[1]*k+S[1]*D],z=.19+.09*s(),T=s()<.5?-1:1;if(g(...Q(0,.1+.22*s()),z,M+.8*(s()-.5))){g(...Q(T*z*(1.1+.3*s()),.04+.22*s()),z*(.62+.22*s()),M+1.4*(s()-.5)),g(...Q(-T*z*(1.05+.4*s()),.2+.22*s()),z*(.4+.2*s()),s()*Ai),s()<.75&&g(...Q(T*z*(1.9+.8*s()),.1+.4*s()),z*(.38+.22*s()),s()*Ai),s()<.6&&g(...Q(-T*z*(2.6+1.6*s()),.28+.5*s()),z*(.45+.25*s()),s()*Ai);for(let k=0;k<9;k++){let D=(s()+s()+s()-1.5)*1.5;g(...Q(D,.02+.6*s()),.022+.042*s()*s()+.012*s(),s()*Ai,.9,t&&k%2>0)}}}let b=new et;for(let[v,l,E]of[["position",A,3],["girth",h,1],["worn",d,2],["foot",p,1]])b.setAttribute(v,new Ye(l,E));b.setIndex(f),b.computeVertexNormals();let w=new ke(b,new Ft);return w.name="shore_stones",w.userData.stones=c,w.userData.boulders=m,w.userData.lain=i,Yx(w.material,o),w}function Yx(e,o){e.customProgramCacheKey=()=>"crag-v795",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(ms.far/ms.last).toFixed(2)}, ${(ms.far/ms.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${ms.near}., ${ms.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+W0+rm+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), .62)), vCrag.xyz, vCragAt.y - (${o.toFixed(4)}), vCrag.w);`)}}function cm(e,o){let n=e.index,t=e.attributes.position;if(!n)return 0;let r=new Map,a=[],s=new Int32Array(t.count);for(let x=0;x<t.count;x++){let b=[t.getX(x),t.getY(x),t.getZ(x)],w=b.map(v=>Math.round(v*1e4)).join();r.has(w)||(r.set(w,a.length),a.push(b)),s[x]=r.get(w)}let A=a.length,h=(x,b)=>x<b?x*A+b:b*A+x,d=new Map;for(let x=0;x<n.count;x+=3)for(let b=0;b<3;b++){let w=s[n.getX(x+b)],v=s[n.getX(x+(b+1)%3)];w!==v&&d.set(h(w,v),(d.get(h(w,v))||0)+1)}let p=[...d].filter(([,x])=>x===1).map(([x])=>[Math.floor(x/A),x%A]),f=[...new Set(p.flat())],i=new Map;for(let[x,b]of p){let w=a[x],v=a[b].map((I,C)=>I-w[C]),l=Math.hypot(...v);if(l<2*.004)continue;let E=[];for(let I of f){let C=[a[I][0]-w[0],a[I][1]-w[1],a[I][2]-w[2]],S=(C[0]*v[0]+C[1]*v[1]+C[2]*v[2])/l/l;S*l<.004||(1-S)*l<.004||Math.hypot(C[0]-S*v[0],C[1]-S*v[1],C[2]-S*v[2])<.001&&E.push(I)}E.length&&i.set(h(x,b),E)}if(!i.size)return 0;let u=[],c=[...s],m=[],g=x=>a[c[x]],B=x=>{for(let b=0;b<3;b++){let w=x[b],v=x[(b+1)%3],l=x[(b+2)%3],E=g(w),I=g(v),C=i.get(h(c[w],c[v]))||i.get(x.cut?.[b]);if(!C)continue;let S=I.map((W,N)=>W-E[N]),M=S[0]**2+S[1]**2+S[2]**2,Q=W=>((a[W][0]-E[0])*S[0]+(a[W][1]-E[1])*S[1]+(a[W][2]-E[2])*S[2])/M,z=C.map(W=>[Q(W),W]).filter(([W])=>W>1e-4&&W<1-1e-4).sort((W,N)=>W[0]-N[0]);if(!z.length)continue;let[T,k]=z[z.length>>1],D=t.count+u.length,R=x.cut?.[b]??h(c[w],c[v]);u.push([w,v,T]),c.push(k);let L=[w,D,l],P=[D,v,l];L.cut=[R,void 0,x.cut?.[(b+2)%3]],P.cut=[R,x.cut?.[(b+1)%3],void 0],B(L),B(P);return}m.push(x[0],x[1],x[2])};for(let x=0;x<n.count;x+=3)B([n.getX(x),n.getX(x+1),n.getX(x+2)]);let y=t.count+u.length;for(let[x,b]of Object.entries(e.attributes)){let w=b.itemSize,v=new o(new b.array.constructor(y*w),w,b.normalized);for(let l=0;l<t.count;l++)for(let E=0;E<w;E++)v.setComponent(l,E,b.getComponent(l,E));u.forEach(([l,E,I],C)=>{let S=t.count+C;for(let M=0;M<w;M++)v.setComponent(S,M,x==="position"?a[c[S]][M]:v.getComponent(l,M)*(1-I)+v.getComponent(E,M)*I)}),e.setAttribute(x,v)}return e.setIndex(new o(new(y>65535?Uint32Array:Uint16Array)(m),1)),u.length}function lm(e){let o=e.index,n=e.attributes.position;if(!o)return 0;let t=new Map,r=Int32Array.from({length:n.count},(p,f)=>f),a=p=>{for(;r[p]!==p;)p=r[p]=r[r[p]];return p};for(let p=0;p<n.count;p++){let f=[n.getX(p),n.getY(p),n.getZ(p)].map(i=>Math.round(i*1e3)).join();t.has(f)?r[a(p)]=a(t.get(f)):t.set(f,p)}for(let p=0;p<o.count;p+=3){let f=a(o.getX(p));r[a(o.getX(p+1))]=f,r[a(o.getX(p+2))]=f}let s=new Map;for(let p=0;p<o.count;p+=3){let f=a(o.getX(p)),i=s.get(f)||s.set(f,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(f);i.n++;for(let u=0;u<3;u++){let c=o.getX(p+u);[n.getX(c),n.getY(c),n.getZ(c)].forEach((m,g)=>{i.lo[g]=Math.min(i.lo[g],m),i.hi[g]=Math.max(i.hi[g],m)})}}let A=p=>{let f=s.get(p),[i,u,c]=f.hi.map((m,g)=>m-f.lo[g]);return f.n<=24&&i<.4&&c<.4&&i>.1&&c>.1&&u>4},h=[];for(let p=0;p<o.count;p+=3)A(a(o.getX(p)))||h.push(o.getX(p),o.getX(p+1),o.getX(p+2));let d=(o.count-h.length)/3;return d&&e.setIndex(new o.constructor(new o.array.constructor(h),1)),d}var fm={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var uf={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var K0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Ha={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var me={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var Y0=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Am=[],um=e=>{Am.push(e)},to=e=>{for(let o of Am)o(e);Y0&&window.parent.postMessage({isola:"v1",...e},location.origin)},e5={opening:!1};function dm(e,o,n){return new Promise(t=>{let r=null,a=!1,s=()=>{clearTimeout(A),removeEventListener("message",h),t(r)},A=setTimeout(()=>{a||s()},2500);function h(d){d.origin!==location.origin||!d.data||(d.data.isola==="ack"?(a=!0,e5.opening=!!d.data.opening):d.data.isola==="go"&&(d.data.world instanceof Blob&&(r=d.data.world),s()))}addEventListener("message",h),to({type:"hello",glb:e,build:o,bytes:n})})}function hm(e){let o=e.geometry,{position:n,uv:t}=o.attributes;if(t?.count!==288||n.count!==t.count)return null;let r=Array.from({length:32},()=>new oe),a=new Uint8Array(32),s=new oe,A=new Ie(new Float32Array(t.count*3),3);for(let c=0;c<t.count;c++){let m=Math.round(31*t.getX(c));if(m<0||m>31)return null;t.getY(c)<.99&&(r[m].add(s.fromBufferAttribute(n,c).applyMatrix4(e.matrixWorld)),a[m]++)}if(a.some(c=>c!==8))return null;let h=new oe(.006,0,.06),d=new Float32Array(32),p=new oe,f=0,i=0,u=0;for(let c=0;c<r.length;c++){let m=Math.max(0,(c-2)/29),g=4*m*(1-m);r[c].multiplyScalar(1/a[c]).addScaledVector(h,kt.smoothstep(m,.9,1)),c&&(s.subVectors(r[c],r[c-1]),d[c]=d[c-1]+s.length(),s.normalize(),p.addScaledVector(s,m-i),f+=s.y*(g-u)),i=m,u=g}if(Math.abs(f)<.01)return null;for(let c=0;c<t.count;c++){let m=Math.round(31*t.getX(c));A.setXYZ(c,Math.max(0,(m-2)/29),d[m],t.getY(c))}return o.setAttribute("cord",A),{eye:r[2],sag:p.divideScalar(f),tie:h}}var mm=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,pm=`
  {
    float lay=vLay.y*30.-3.*vLay.z;
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x));
    float twist=1.-smoothstep(.12,.45,fwidth(lay));
    float fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float cordLight=sin(6.2831853*lay);
    float catchLight=smoothstep(.44,.96,cordLight);
    outgoingLight*=mix(vec3(1.),vec3(1.72,1.44,1.20),twist);
    outgoingLight*=1.+twist*(.36*cordLight-.24*smoothstep(.48,.96,-cordLight));
    outgoingLight+=vec3(.081,.053,.022)*twist*catchLight;
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var{sin:ps,cos:j0,PI:ui,abs:on,min:oo,max:Ht,hypot:di,floor:hf,sign:t5}=Math,xt=(e,o,n)=>new oe(e,o,n),gm={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},o5=1,n5=2,vm=3,a5=4,xm=5,r5=6,ym=7,wm=8,Em=9,bm=10,s5=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],i5={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},gs=e=>e<=0?0:e>=12?13:e+.5,c5=[-1,...Array.from({length:11},(e,o)=>(o-5)*.19),1],Bm=(e,o,n,t,r)=>o+.5*r*(n-e+r*(2*e-5*o+4*n-t+r*(3*(o-n)+t-e))),mi=(e,o)=>{if(e<0){let t=mi(0,o),r=mi(1,o);return t.map((a,s)=>2*a-r[s])}if(e>12){let t=mi(12,o),r=mi(11,o);return t.map((a,s)=>2*a-r[s])}if(e===0||e===12){let t=i5[e?1:-1][o];return[t[0],.0175,t[1]]}let n=s5[on(e-6)][o];return[c5[e],n[0],n[1]]},l5=Array.from({length:7},(e,o)=>Array.from({length:15},(n,t)=>mi(t-1,o))),hn=(e,o)=>{let n=oo(12.99999,Ht(0,o*13)),t=oo(11,Ht(0,n<1.5?0:hf(n-.5))),r=gs(t),a=gs(t+1),s=a-r,A=(n-r)/s,h=l5[e],d=(p,f)=>{let i=p?gs(p)-gs(p-1):1.5,u=p<12?gs(p+1)-gs(p):1.5,c=(h[p+1][f]-h[p][f])/i,m=(h[p+2][f]-h[p+1][f])/u;return(c*u+m*i)/(i+u)};return[0,1,2].map(p=>{let f=h[t+1][p],i=h[t+2][p],u=d(t,p)*s,c=d(t+1,p)*s,m=A*A,g=m*A;return(2*g-3*m+1)*f+(g-2*m+A)*u+(3*m-2*g)*i+(g-m)*c})},f5=(e,o)=>e<0?hn(0,o).map((n,t)=>2*n-hn(1,o)[t]):e>6?hn(6,o).map((n,t)=>2*n-hn(5,o)[t]):hn(e,o),ca=(e,o)=>{let n=oo(5,hf(o)),t=o-n,r=[-1,0,1,2].map(a=>f5(n+a,e));return[0,1,2].map(a=>Bm(r[0][a],r[1][a],r[2][a],r[3][a],t))},pi=(e,o)=>{let t=ca(Ht(0,e-.004),o),r=ca(oo(1,e+.004),o),a=ca(e,Ht(0,o-.05)),s=ca(e,oo(6,o+.05)),A=xt(r[0]-t[0],r[2]-t[2],r[1]-t[1]);return xt(s[0]-a[0],s[2]-a[2],s[1]-a[1]).cross(A).normalize().multiplyScalar(-1)},df=e=>{let o=0,n=1;for(let t=0;t<24;t++){let r=(o+n)/2;hn(4,r)[0]<e?o=r:n=r}return(o+n)/2},ur=.027,J0=(e,o,n=ur)=>{let t=ca(e,o),r=pi(e,o);return xt(t[0]-r.x*n,t[2]-r.y*n,Ht(.004,t[1]-r.z*n))},hi=e=>{let o=0,n=1;for(let t=0;t<24;t++){let r=(o+n)/2;hn(6,r)[0]<e?o=r:n=r}return hn(6,(o+n)/2)},_o={x:.48,w:.05,y:.058,t:.0175};function Im(e=!1){let{put:o,index:n,mesh:t}=Tr(xt(1,1,1),e,900),[r,a]=gm.c,[s,A]=gm.axis,h=(y,x)=>x?xt(y.x*s-y.z*A,y.y,y.x*A+y.z*s):xt(r+y.x*s-y.z*A,.02+y.y,a+y.x*A+y.z*s),d=(y,x,b,w,v)=>v?n.push(y,b,x,y,w,b):n.push(y,x,b,y,b,w),p=(y,x)=>y*20+x,f=(y,x,b=0)=>{let w=Ht(0,oo(1,(hi(Ht(-1.2,oo(1.2,y)))[2]-x)/.2)),v=x<_o.y-.01?.3*Ht(0,1-Ht(0,on(on(y)-_o.x)-_o.w)/.07):0,l=.26*Ht(0,oo(1,(on(y)-.8)/.25));return Ht(.25,1-.38*w-v-l*(.4+.6*w))},i=e?26:46,u=.0062;for(let y of[1,-1])for(let x=0;x<6;x++)for(let b of[0,1]){let w=e?[0,.5,1]:[0,.33,.67,1],v=[],l=b?[...w.map(E=>[E,-ur-u*.8*(1-E),0]),[1,-ur-u*.8,1]]:[[0,-.001,1],[0,u-.0014,1],...w.map(E=>[E+(E?0:.02),u*(1-E),0])];for(let[E,I,C]of l){let S=[];for(let M=0;M<=i;M++){let Q=M/i,z=Q,T=oo(6,x+E),k=ca(z,T),D=pi(z,T),R=oo(1,oo(z,1-z)*14),L=b?I:I*R,P=xt(k[0]+D.x*L,k[2]+D.y*L,Ht(b?.003:0,k[1]+D.z*L)),W=xt(0,1,0).addScaledVector(D,-D.y).normalize(),N=b?C?W.clone():D.clone().multiplyScalar(-1):C?W.clone().multiplyScalar(-1).addScaledVector(D,.35):D.clone();N.normalize(),P.z*=y,N.z*=y;let V=k[0],H=(E-.5)*2,q=di(...hn(x+1,z).map((J,X)=>J-hn(x,z)[X]))/2;S.push(o(h(P),h(N,1),[V,H*q,C?1:0,p(b?n5:o5,x+(y<0?6:0))],[q,1,1.2,b?f(V,k[2])*(C?.62:1):C?.5:1]))}v.push(S)}for(let E=0;E+1<v.length;E++){if(!b&&E===1)continue;let I=b&&E===v.length-2?y>0:y>0!=!!b;for(let C=0;C<i;C++)d(v[E][C],v[E+1][C],v[E+1][C+1],v[E][C+1],I)}}function c(y,x,b,w,v,{r:l=.004,caps:E=[1,1],shade:I=()=>1,h:C=null}={}){let S=e?1:2,M=4*(S+1),Q=[],z=[];for(let P=0;P<=x;P++)z.push(b(P/x));let T=0,k=z.map(([P,W],N)=>{let V=z[Ht(0,N-1)][0],H=z[oo(x,N+1)][0],q=H.clone().sub(V).normalize(),J=W.clone().addScaledVector(q,-W.dot(q)).normalize();return[P,q,J,q.clone().cross(J)]}),D=z.reduce((P,W,N)=>P+(N?W[0].distanceTo(z[N-1][0]):0),0),R=(P,W)=>{let[N,V,H,q]=k[P],[J,X]=C?C(P/x):[w,v],ne=[],K=oo(l,J*.8,X*.8),_=W?K*.45:0;for(let F=0;F<4;F++)for(let $=0;$<=S;$++){let te=(F+$/S)*ui/2,j=[1,-1,-1,1][F],O=[1,1,-1,-1][F],U=j0(te),G=ps(te),re=j*(J-K-_)+U*K,ie=O*(X-K-_)+G*K,ae=N.clone().addScaledVector(H,re).addScaledVector(q,ie),fe=H.clone().multiplyScalar(U).addScaledVector(q,G).addScaledVector(V,W*.8).normalize();ne.push(o(h(ae),h(fe,1),[T-D/2,re,ie,y],[J,X,D/2,I(ae,fe)]))}return ne},L=oo(.0035,D/x*.3);for(let P=0;P<=x;P++)if(P&&(T+=z[P][0].distanceTo(z[P-1][0])),P===0&&E[0])Q.push(R(0,-1)),k[0][0]=k[0][0].clone().addScaledVector(k[0][1],L),Q.push(R(0,0));else if(P===x&&E[1]){let W=k[x][0].clone();k[x][0]=W.clone().addScaledVector(k[x][1],-L),Q.push(R(x,0)),k[x][0]=W,Q.push(R(x,1))}else Q.push(R(P,0));for(let P=0;P+1<Q.length;P++)for(let W=0;W<M;W++)d(Q[P][W],Q[P][(W+1)%M],Q[P+1][(W+1)%M],Q[P+1][W]);for(let P of[0,1])if(E[P]){let W=Q[P?Q.length-1:0],[N,V]=k[P?x:0],H=V.clone().multiplyScalar(P?1:-1),q=o(h(N),h(H,1),[(P?1:-1)*D/2,0,0,y],[w,v,D/2,I(N,H)]);for(let J=0;J<M;J++)P?n.push(q,W[J],W[(J+1)%M]):n.push(q,W[(J+1)%M],W[J])}}let m=xt(0,0,1),g=xt(0,1,0);{let y=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],x=y.length-1,b=l=>{let E=oo(x-1e-6,l*x),I=hf(E),C=E-I,S=Q=>y[Ht(0,oo(x,Q))];return[0,1].map(Q=>Bm(S(I-1)[Q],S(I)[Q],S(I+1)[Q],S(I+2)[Q],C))},w=l=>.026+.012*Ht(0,oo(1,(on(l)-.8)/.3)),v=l=>{let E=b(Ht(0,l-.01)),I=b(oo(1,l+.01)),C=di(I[0]-E[0],I[1]-E[1]);return[-(I[1]-E[1])/C,(I[0]-E[0])/C]};c(p(ym,0),e?40:70,l=>{let E=b(l),I=v(l),C=w(E[0]);return[xt(E[0]+I[0]*C,E[1]+I[1]*C,0),m]},.0175,.03,{r:.006,h:l=>[.0175+.002*Ht(0,on(l-.5)*2-.93)/.07,w(b(l)[0])]});for(let l of[1,-1])c(p(ym,l>0?1:2),9,E=>{let I=l>0?1:0,C=E*5.9+.05,S=ca(I,C);return[xt(S[0]-l*(.04-.006*E),S[2]+.012*(1-E),0),m]},.023,.016,{r:.004,shade:E=>f(E.x,E.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((y,x)=>{let b=df(y);c(p(vm,x),e?18:30,w=>{let v=w*2-1,l=on(v)*5.88,E=J0(b,l,ur+.0085);if(l<.9){let I=J0(b,.9,ur+.0085);E.y=Ht(E.y,I.y)}return E.z*=t5(v)||1,on(v)<.02&&(E.z=0),[E,xt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:w=>f(w.x,w.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([y,x],b)=>{let w=v=>-.0585+.078*v*v+.002*ps(b*2.1);c(p(a5,b),e?6:12,v=>{let l=(v*2-1)*x;return[xt(l+.008*ps(b*3),w(l),y*(1-.1*(l/x)**2)),m]},.048,.0065,{r:.0035,shade:(v,l)=>f(v.x,v.y+.03)*(l.y<-.3?.5:1)*(1-.22*Ht(0,(on(v.z)-.2)/.06))})});for(let y of[1,-1])c(p(vm,y>0?10:11),e?10:18,x=>{let b=(x*2-1)*.74,w=df(b),v=3,l=6;for(let I=0;I<18;I++){let C=(v+l)/2;ca(w,C)[2]<.029?v=C:l=C}let E=J0(w,v,ur+.021);return E.y=.029,E.z*=y,[E,g]},.0125,.0065,{r:.003,shade:x=>f(x.x,x.y)});for(let y of[1,-1]){let x=df(y*_o.x),b=4,w=6;for(let l=0;l<18;l++){let E=(b+w)/2;ca(x,E)[2]<_o.y?b=E:w=E}let v=J0(x,b,ur+.004).z;c(p(wm,y>0?1:0),12,l=>[xt(y*_o.x,_o.y+.003*j0((l-.5)*ui),(l*2-1)*v),xt(1,0,0)],_o.w,_o.t,{r:.006,shade:(l,E)=>(E.y<-.3?.42:1)*(1-.34*Ht(0,(on(l.z)-.28)/.13))});for(let l of[1,-1]){let E=hi(y*_o.x);c(p(wm,2+(y>0?2:0)+(l>0?1:0)),6,I=>{let C=I*ui/2,S=E[2]-_o.y-.012;return[xt(y*_o.x,_o.y+_o.t+.004+S*(1-j0(C))*.92,l*(v-.004-.07*(1-ps(C))+.01*I)),xt(1,0,0)]},.0095,.009,{r:.003,h:I=>[.0095,.007+.009*ps(I*ui)],shade:()=>.86})}}for(let y of[1,-1]){let x=(b,w,v)=>{let l=b,E=hn(6,l),I=pi(l,5.9),C=di(I.x,I.z)||1,S=xt(I.x/C,0,I.z/C);return xt(E[0]+S.x*w,E[2]+v,Ht(.012,E[1]+S.z*w)*y)};c(p(xm,y>0?0:1),e?30:54,b=>{let w=pi(b,5.9),v=di(w.x,w.z)||1;return[x(b,-.0145,.0275),xt(w.x/v,.12,y*w.z/v)]},.0295,.0265,{r:.007,shade:(b,w)=>{let v=w.z*y<-.3;return w.y<-.4?.5:v?.74:1}}),c(p(r5,y>0?0:1),e?30:54,b=>{let w=pi(b,5.8),v=di(w.x,w.z)||1;return[x(b,.0065,-.0165),xt(0,1,0).addScaledVector(xt(w.x/v,0,y*w.z/v),-.12)]},.0125,.0085,{r:.006,shade:(b,w)=>w.y<-.4?.72:1})}for(let[y,x,b]of[[1,.945,1.225],[-1,.93,1.262]]){let w=e?5:9,v=e?4:8,l=C=>Ht(.003,hi(y*C)[1]-.03),E=(C,S)=>hi(y*C)[2]+.03+.008*(1-S*S),I=[];for(let C=0;C<=w;C++){let S=x+(b-x)*C/w,M=[];for(let Q=0;Q<=v;Q++){let z=Q/v*2-1,T=C===0?.035*(1-z*z):.035*(1-z*z)*(1-C/w)**2;M.push(o(h(xt(y*(S+T),E(S,z),z*l(S))),h(xt(0,1,.06*z).normalize(),1),[y*(S+T),z*l(S),0,p(Em,y>0?0:1)],[l(S),1,1.3,1-.3*Ht(0,on(z)-.72)/.28]))}I.push(M)}for(let C=0;C<w;C++)for(let S=0;S<v;S++)d(I[C][S],I[C][S+1],I[C+1][S+1],I[C+1][S],y<0);c(p(Em,y>0?2:3),e?6:12,C=>{let S=C*2-1;return[xt(y*(x+.035*(1-S*S)),E(x,S)-.01,S*(l(x)+.006)),g]},.0125,.007,{r:.004,shade:(C,S)=>S.y<-.3?.5:.95})}for(let y of[1,-1]){let b=hi(.15),w=b[2]+.054,v=y*(b[1]-.016);c(p(xm,y>0?2:3),4,E=>[xt(.15+(E-.5)*.17,w+.0045,v),m],.023,.0085,{r:.005});let l=E=>{let I=(E-.5)*1.36*ui;return xt(.15+.024*ps(I)*(1+.1*on(E-.5)*2),w+.052-.03*j0(I),v)};c(p(bm,0),e?9:16,E=>[l(E),m],.0052,.0046,{r:.0044}),c(p(bm,1),2,E=>[xt(.15,w+.008+.016*E,v),m],.0064,.0064,{r:.006})}return t()}var Cm=`
vec3 boatPaint(vec4 o,vec4 h,vec4 hull){
  float code=floor(o.w+.5),kind=floor(code/20.),n=code-kind*20.,px=length(fwidth(o.xyz)),near=1.-smoothstep(.0010,.0050,px),shade=mix(.24,1.,smoothstep(.2,1.,h.w));
  float s=o.y+o.z*1.31+code*.413,coarse=bnNoise(vec2(o.x*3.1+code*5.,s*82.)),fibre=bnNoise(vec2(o.x*10.,s*470.)),broad=bnNoise(vec2(o.x*1.5+code*2.,s*15.)),speck=bnNoise(vec2(o.x*55.+code,s*190.));
  float grain=(.76+.30*coarse+.20*broad)*(1.+near*.40*(fibre-.5));
  if(kind==10.){ float r=smoothstep(.45,.70,bnNoise(o.xy*160.+code)); return mix(vec3(.150,.160,.165),vec3(.150,.074,.034),.55*r)*(.7+.5*fibre)*shade; }
  bool skin_=kind==1.||kind==2.;
  float ex=h.x-abs(o.y),ez=skin_||kind==9.&&n<1.5?1.:h.y-abs(o.z),edge=skin_?h.x+o.y:max(min(ex,1.),min(ez,1.)); edge=skin_?edge:min(edge,1.);

  vec3 larch=vec3(.330,.185,.080)*grain;
  if(kind==5.||kind==6.||kind==7.||kind==8.){
    vec3 c=kind==5.?vec3(.500,.275,.092):kind==6.?vec3(.420,.150,.028):kind==7.?vec3(.330,.135,.028):vec3(.330,.155,.056);
    float turn=(o.y*1.7+o.z*2.3+.012*bnNoise(vec2(o.x*2.,code)))/.0072,ring=pow(.5+.5*sin(6.2832*(turn+.8*bnNoise(vec2(o.x*2.4,s*21.)))),2.)*(1.-smoothstep(.3,.95,fwidth(turn)));
    c*=grain*(1.-.26*ring);
    float worn=smoothstep(.44,.76,bnNoise(vec2(o.x*5.+code,s*7.))+.24*(coarse-.5)); c=mix(c,vec3(dot(c,vec3(.32,.5,.18)))*vec3(1.42,1.26,1.02),worn*(kind==5.?.52:.22));
    float arris=1.-smoothstep(.0025,.0075+.004*coarse,max(0.,edge)); c=mix(c,vec3(.560,.380,.190)*(.72+.45*coarse),arris*.50*smoothstep(.3,.6,bnNoise(vec2(o.x*9.,code))));
    if(kind==5.){

      float wash=bnNoise(vec2(o.x*2.3+code*7.,s*38.)),streak=bnNoise(vec2(o.x*4.3+code,s*230.)),open=bnNoise(vec2(o.x*7.+code*3.,s*640.));
      c=mix(vec3(.400,.205,.058),vec3(.690,.470,.225),smoothstep(.24,.74,.62*wash+.38*streak))*(.86+.24*broad);
      c=mix(c,vec3(.560,.455,.310)*(.80+.34*streak),.62*smoothstep(.50,.72,bnNoise(vec2(o.x*3.7+code*2.,s*13.))));
      c*=1.-near*.42*smoothstep(.60,.76,open)*(1.-.4*wash); c*=1.-.30*smoothstep(.66,.80,streak);
      c=mix(c,vec3(.720,.560,.340)*(.8+.3*coarse),.42*(1.-smoothstep(.0015,.0055+.004*coarse,max(0.,edge))));
      if(n<1.5&&o.z>0.){
        float cut=abs(abs(o.x+.04)-.41+o.y*1.6); c*=1.-.66*(1.-smoothstep(.0009,.0018+px*.6,cut/1.89));
        vec2 q=vec2((fract(o.x/.19+.5)-.5)*.19,o.y); float d=length(q); c=mix(c,vec3(.330,.170,.058)*(.7+.5*bnNoise(q.yx*vec2(900.,90.)+code)),(1.-smoothstep(.0052,.0058+px*.5,d))*.8*(1.-smoothstep(.002,.006,px))); c*=1.-.35*near*(1.-smoothstep(0.,.0012,abs(d-.0058)));
      }
    }
    if(kind==8.){ float rub=exp(-6.*o.x*o.x); c*=mix(vec3(1.),vec3(1.16,1.22,1.34),rub*step(0.,1.)); }
    return c*shade;
  }

  vec3 cream=vec3(.800,.690,.440),oiled=vec3(.300,.150,.062),paint=kind==1.?cream:kind==9.?vec3(.640,.575,.390):kind==3.?vec3(.400,.215,.092):kind==4.?vec3(.440,.262,.128):oiled;
  if(kind==1.){ float keel=1.-smoothstep(-.047,-.041,hull.w+.004*(coarse-.5)); paint=mix(paint,vec3(.290,.092,.012),keel); }
  paint*=.90+.14*broad+.10*(coarse-.5); paint*=1.+near*.13*(fibre-.5);
  paint=mix(paint,vec3(dot(paint,vec3(.33,.5,.17)))*(kind==1.?vec3(1.05,.98,.83):vec3(1.36,.98,.62)),.30*smoothstep(.35,.75,bnNoise(vec2(o.x*2.1+code,s*4.))));
  float tread=kind==4.?.62*(1.-smoothstep(.10,.42,abs(o.x)))*(1.-.4*smoothstep(.03,.048,abs(o.y))):0.;
  float lost=bnNoise(vec2(o.x*13.+code*3.,s*47.))*.52+speck*.26+fibre*.10,wear=skin_?1.-smoothstep(.001,.011,edge):1.-smoothstep(.001,.006,max(0.,edge));
  float chip=smoothstep(.70,.735,lost+.17*wear+.16*tread+(o.z>.5&&skin_?.06:0.));
  float rim=smoothstep(.66,.70,lost+.17*wear+.16*tread)*(1.-chip);
  vec3 c=mix(paint*(1.-.10*rim),larch*(kind==1.?1.1:.72),kind==1.?chip:.2*chip);
  if(kind==1.||kind==2.){
    float bay=o.x/.19-.5,near_=abs(fract(bay+.5)-.5)*.19; vec2 rv=vec2(near_,edge-.010); float d=length(rv),on=step(abs(o.x),.93)*(1.-step(.5,o.z)); c=mix(c,kind==1.?c*vec3(.80,.74,.66):vec3(.170,.085,.040),on*(1.-smoothstep(.0034,.0040+px*.7,d))*near); c*=1.-.20*on*near*(1.-smoothstep(.0,.0018,abs(d-.0044)));
    c*=1.-.34*exp(-max(0.,h.x-o.y)*(kind==1.?230.:0.))*(kind==1.?1.:0.); c*=kind==2.?1.-.30*exp(-max(0.,edge)*170.):1.;
  }
  if(kind==9.&&n<1.5){ float seam=abs(fract(o.y/.052+.5)-.5)*.052; c*=1.-.62*(1.-smoothstep(.0008,.0016+px*.6,seam)); }
  if(kind==4.)c*=.90+.18*fract(n*.37+.2);

  if(kind==2.||kind==3.||kind==4.){ float low=1.-smoothstep(-.07,.02,hull.w); c*=1.-.28*low*(.4+.6*bnNoise(vec2(o.x*7.,s*11.))); }
  if(kind==1.){
    float hh=hull.z+.002*sin(28.*hull.x+17.*hull.y),damp=1.-smoothstep(.008,.058,hh); c*=1.-damp*vec3(.36,.30,.22); c+=vec3(.021,.032,.036)*(1.-smoothstep(.001,.007,abs(hh-.005)))*near;
    float run=smoothstep(.55,.85,bnNoise(vec2(o.x*38.,1.7))); c*=1.-.10*run*smoothstep(-.02,.08,hull.w)*vec3(.6,.9,1.);
  }
  return c*shade;
}
`;var yt={c:{value:new oe(0,.02,0)},axis:{value:new De(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Sm(e,o={value:.02}){yt.level=o,e.then(n=>{yt.c.value.set(n.center[0],.02,n.center[1]);let t=0,r=[1,0];for(let a of n.polygon)for(let s of n.polygon){let A=s[0]-a[0],h=s[1]-a[1],d=A*A+h*h;d>t&&(t=d,r=[A,h])}yt.axis.value.set(r[0],r[1]).normalize(),yt.ready=!0}).catch(()=>{})}var vs=e=>2*Math.PI/e;function Mm(e,o=yt.level.value){yt.heave.value=o-.02+.02*Math.sin(e*vs(4.3))+.008*Math.sin(e*vs(3.1)+1.3),yt.roll.value=.021*Math.sin(e*vs(4.7)+.7)+.009*Math.sin(e*vs(3.3)),yt.pitch.value=.012*Math.sin(e*vs(3.9)+2)+.005*Math.sin(e*vs(5)+.4)}function Qm(e,o,n){o.updateWorldMatrix(!0,!1);let t=n&&hm(o),r={value:o.matrixWorld.clone().invert()},a=e.onBeforeCompile;e.onBeforeCompile=s=>{a&&a.call(e,s),Object.assign(s.uniforms,{uBoatC:yt.c,uBoatAxis:yt.axis,uBoatHeave:yt.heave,uBoatRoll:yt.roll,uBoatPitch:yt.pitch,uBoatInv:r}),t&&Object.assign(s.uniforms,{uEye:{value:t.eye},uSag:{value:t.sag},uTie:{value:t.tie}}),n||(s.uniforms.uBoatSea=yt.level);let A=t?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";s.vertexShader=A+(t?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${t?mm:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),s.fragmentShader=A+(n?"":Dr+Cm)+s.fragmentShader.replace("#include <opaque_fragment>",(t?pm:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(t?"mooring":n?"rope":"hull-v482")}var{sin:la,cos:X0,PI:A5,abs:gi,min:Rm,max:km}=Math,Nn=(e,o,n)=>new oe(e,o,n),mf=A5*2,Aa={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Pn={t:.335,w:.083,y:[.118,.283]},fa={t:.372,w:.078,y:[.34,.418]},Na={r:.086,top:.876,foot:-1.25},dr={r:.097,top:.868,tie:.735},pf={s:.092,t:.052,foot:-1.15},Vo={s:.128,w:.04,y:[.04,.116],t:.7},Tm=200,gf=150,vf=100,u5=()=>{let e=[],[o,n]=Aa.s,t=29,r=o,a=Array.from({length:t},(h,d)=>.15+.062*Ca(d+3)),s=Array.from({length:t-1},(h,d)=>.007+.01*Ca(d+71)),A=(n-o-s.reduce((h,d)=>h+d,0))/a.reduce((h,d)=>h+d,0);return a.forEach((h,d)=>{e.push({s:r+h*A/2,w:h*A/2,k:d}),r+=h*A+(s[d]||0)}),e};function Dm(e=!1){let{piece:o,bolt:n,put:t,index:r,mesh:a}=Tr(Nn(1,1,1),e,Tm),[s,A]=mt.centre,[h,d]=mt.axis,p=Nn(h,0,d),f=Nn(-d,0,h),i=Nn(0,1,0),u=(x,b,w)=>Nn(s+h*x-d*b,w,A+d*x+h*b),c=1;for(let x of[-1,1])o(c++,u(Aa.s[0]+.035,x*Pn.t,(Pn.y[0]+Pn.y[1])/2),u(Aa.s[1]-.04,x*Pn.t,(Pn.y[0]+Pn.y[1])/2),i,(Pn.y[1]-Pn.y[0])/2,Pn.w,{rows:14,r:.012,dark:(b,w)=>b>.02?.62:w*x>0?.8:.92});c=10;for(let{s:x,w:b,k:w}of u5()){let v=I=>Ca(w*7+I)-.5,l=Aa.top-Aa.thick/2+.004*v(1),E=Aa.t;o(c++,u(x+.006*v(2),-E+.02*v(3),l+.003*v(4)),u(x-.006*v(2),E+.02*v(5),l-.003*v(4)),p,b,Aa.thick/2,{rows:9,r:.009,dark:(I,C,S,M)=>gi(S)>E-.014?.5:(gi(M)>.5?.5:1)*(C>0?.55:1)*(1-.3*km(0,Rm(1,(gi(S)-.25)/.05)))})}c=50;for(let x of[-1,1]){let b=x<0?.42:-.36,w=(fa.y[0]+fa.y[1])/2;for(let[v,l]of[[Aa.s[0]-.012,b-.004],[b+.004,Aa.s[1]+.012]]){let E=Ca(c*3)-.5;o(c++,u(v,x*fa.t+.006*E,w),u(l,x*fa.t-.006*E,w+.003*E),f,fa.w,(fa.y[1]-fa.y[0])/2,{rows:16,r:.013,dark:(C,S)=>S>.01?.66:1});let I=Math.round((l-v)/.85);for(let C=0;C<I;C++)n(u(v+(l-v)*(C+.5)/I+.05*(Ca(c*5+C)-.5),x*fa.t,fa.y[1]-6e-4),i,c*9+C-450)}}c=60;for(let x of[-1,1])for(let b of[-1,1])o(c++,u(x*mt.end[0],b*mt.end[1],pf.foot),u(x*mt.end[0],b*mt.end[1],Pn.y[0]+.004),p,pf.s,pf.t,{rows:6,r:.012,dark:(w,v,l)=>l>.52?.62:1});for(let x of[-1,1])o(c++,u(x*Vo.s,-Vo.t-.012*x,(Vo.y[0]+Vo.y[1])/2),u(x*Vo.s,Vo.t-.01*x,(Vo.y[0]+Vo.y[1])/2),p,Vo.w,(Vo.y[1]-Vo.y[0])/2,{rows:9,r:.01,dark:(b,w,v)=>gi(v)<.44?.52:1});let m=60;for(let x of[-1,1])for(let b of[-1,1])n(u(x*(Vo.s+Vo.w-4e-4),b*mt.middle,.078),p.clone().multiplyScalar(x),m++);c=vf;let g=[[.01,-.006],[-.008,.01]];[-1,1].forEach((x,b)=>o(c++,u(0,x*mt.middle,Na.foot),u(g[b][0],x*mt.middle+g[b][1],Na.top-.02*b),p,Na.r,Na.r,{round:!0,taper:.045,rows:14,r:.014,dark:(w,v,l)=>{let E=(Na.foot+Na.top)/2+l;return E<.42&&E>.1&&v*x<0?.74:1}}));let[B,y]=mt.mooring;o(c++,u(B,y,Na.foot),u(B-.004,y+.006,dr.top),p,dr.r,dr.r,{round:!0,taper:.03,rows:14,r:.016,dark:(x,b,w)=>{let v=(Na.foot+dr.top)/2+w;return gi(v-dr.tie+.03)<.075?.66:1}});{let b=e?40:76,w=e?5:8,v=dr.r*.985+.0135*.82,l=2.62,E=Math.atan2(.48-y,2.645-B),I=[],C=0,S=null,M=null;for(let T=0;T<=b;T++){let k=T/b,D=E-k*l*mf,R=Nn(B+X0(D)*(v+.004*la(k*40)),y+la(D)*(v+.004*la(k*40)),dr.tie-.003-k*l*.0135*1.92+.004*la(D*2+1));I.push(R)}{let T=I[b],k=E-l*mf,D=Nn(X0(k),la(k),0),R=Nn(la(k),-X0(k),0);for(let L=1;L<=10;L++){let P=L/10;I.push(T.clone().addScaledVector(D,.016*la(P*2.4)).addScaledVector(R,.04*la(P*1.6)).add(Nn(0,0,-.19*P*(.45+.55*P))))}}let Q=[];I.forEach((T,k)=>{let D=u(T.x,T.y,T.z),R=I[Rm(k+1,I.length-1)],L=I[km(k-1,0)],P=u(R.x,R.y,R.z).sub(u(L.x,L.y,L.z)).normalize(),W=Nn(0,0,0);M=(M||i.clone()).addScaledVector(P,-(M||i).dot(P)).normalize(),W.crossVectors(P,M),S&&(C+=D.distanceTo(S)),S=D;let N=k===I.length-1,V=k>I.length-3?1.22:1;for(let H=0;H<w;H++){let q=H/w*mf,J=M.clone().multiplyScalar(X0(q)).addScaledVector(W,la(q));Q.push(t(D.clone().addScaledVector(J,.0135*(N?.55:V)),J,[C,q,0,gf],[.0135,.0135,1,k<b?.86:1]))}});for(let T=0;T+1<I.length;T++)for(let k=0;k<w;k++){let D=Q[T*w+k],R=Q[T*w+(k+1)%w],L=Q[(T+1)*w+k],P=Q[(T+1)*w+(k+1)%w];r.push(D,R,L,R,P,L)}let z=(I.length-1)*w;for(let T=1;T+1<w;T++)r.push(Q[z],Q[z+T+1],Q[z+T])}return a()}var d5=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${Tm-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${gf-.5}&&id<${gf+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${vf-.5}&&id<${vf+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0015,.0045,endd),turnA=atan(o.z,o.y);
  float arris=round_?endd:min(max(h.x-abs(o.y),h.y-abs(o.z)),max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));
  vec2 heart=round_?h.xy*(own-.5)*.35:h.xy*vec2((own.x-.5)*2.,own.y>.5?1.4+own.x:-1.4-own.x),q=o.yz-heart-.016*vec2(bnNoise(vec2(o.x*1.7+id,1.))-.5,bnNoise(vec2(o.x*1.4,id+4.))-.5);
  float r=length(q),space=.0105+.0050*own.y,turn=r/space+1.2*bnNoise(vec2(r*50.,id*3.))+.6*bnNoise(vec2(o.x*2.1,r*28.+id));
  float s=round_?turnA*h.x+id*.7:o.y+o.z*1.37+id*.37, late=round_?1.-smoothstep(.27,.43,.75*bnNoise(vec2(o.x*2.1+id,s*30.))+.25*bnNoise(vec2(o.x*4.3,s*71.+id))):.5+.5*sin(6.2832*turn);
  float ring=pow(mix(late,.5+.5*sin(6.2832*turn),end),1.9)*(1.-smoothstep(.30,.95,mix(fwidth(round_?s*30.:turn),fwidth(turn),end)));
  float coarse=smoothstep(.20,.80,bnNoise(vec2(o.x*2.3+id*5.,s*31.))),fibre=bnNoise(vec2(o.x*7.5,s*125.)),broad=bnNoise(vec2(o.x*1.0+id*2.,s*11.)); coarse=mix(coarse,.5,end); broad=mix(broad,.55,end); fibre=mix(fibre,bnNoise(o.yz*340.+id),end);

  vec3 tan_=vec3(.232,.178,.098),silver=vec3(.258,.244,.202),c=mix(tan_,silver,clamp(.13+.44*own.y+(round_?.22:.55)*(broad-.5)+.35*(coarse-.5)+(kerb?-.10:0.),0.,1.));
  c*=(plank?.92:.84)+.34*own.x*(plank?1.:.5)+(kerb?.08:0.); c*=.76+.18*coarse+(round_?.12:.26)*broad+(round_?.06:0.); c*=1.+near*.22*(fibre-.5); c*=1.-.20*ring*(plank?1.-.35*end:1.+.4*end);

  float lane=s*27.+.5*bnNoise(vec2(o.x*2.9,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),mid=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.30*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-mid));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/27.,w=.0019*gone; c*=1.-.62*step(.76,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0006+px*.8,slit))/(1.+px*140.);

  float split=1.-smoothstep(.0012,.0036,px);
  if(end>.01){ vec3 e=c*1.02; float a=atan(q.y,q.x); for(int k=0;k<(round_?6:2);k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=(round_?.0026:.0014)*smoothstep(.0,.06,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-(round_?.72:.52*split)*(1.-smoothstep(open_,open_+.0006+px*.7,off))*step(.30,bnNoise(vec2(r*15.,f*9.+id))); } e*=mix(.96,.76+.40*bnNoise(o.yz*170.+id),round_?1.:split); if(plank)e*=vec3(.90,.86,.80)*(.80+.30*smoothstep(-h.y,h.y,-abs(o.z)*sign(o.z))); c=mix(c,e,end); }

  if(!round_){ vec2 kc=vec2(floor(o.x*1.7+id*3.3),0.),kd=vec2(o.x-(kc.x+.5-id*3.3+.5*(bnHash(kc+id)-.5))/1.7,o.y-(bnHash(kc+id+4.)-.5)*1.5*h.x); float kr=length(kd*vec2(.72,1.)),big=.010+.012*bnHash(kc+id+9.),has2=step(.62,bnHash(kc+id+2.))*(1.-end)*step(abs(o.z),h.y+.01)*step(h.y-.012,abs(o.z)); c=mix(c,vec3(.090,.058,.030)*(.8+.5*sin(kr*1500.)*near),has2*(1.-smoothstep(big*.62,big,kr))*.55); c*=1.-.24*has2*smoothstep(big*2.2,big,kr); }

  if(plank){ vec2 nl=vec2(abs(o.x)-.262,abs(o.y)-.56*h.x); float d=length(nl),up=step(.5,n.y); c=mix(c,vec3(.060,.048,.040),up*(1.-smoothstep(.0042,.0052+px*.6,d))); c*=1.-up*vec3(.20,.34,.42)*(1.-smoothstep(.004,.020,d))*smoothstep(.0045,.007,d); c*=1.+.10*up*(1.-smoothstep(.12,.24,abs(o.x))); }
  float rub=1.-smoothstep(.0035,.0110+.008*bnNoise(vec2(o.x*12.,s*9.+id)),arris),bare=smoothstep(.30,.62,bnNoise(vec2(o.x*10.+id*9.,s*4.))); if(!round_)c=mix(c,vec3(.330,.268,.168)*(.74+.44*coarse),rub*bare*(kerb?.72:.40));

  float damp=.30*(1.-h.w)+.16*step(n.y,.3)+(round_?.24*smoothstep(.62,.16,at.y):0.)+.10*smoothstep(0.,.8,-n.z),moss=smoothstep(.56,.84,bnNoise(vec2(o.x*13.,s*31.)+id)*.52+bnNoise(vec2(o.x*41.,s*90.))*.38+damp);
  c=mix(c,vec3(.112,.128,.040)*(.7+.6*fibre),moss*.30);
  if(round_&&end>.5)c=mix(c,silver*(.72+.5*fibre),.42);

  float soak=at.y-sea+.030*(coarse-.5),wet=1.-smoothstep(.021,.119,soak);
  c=mix(c,vec3(dot(c,vec3(.3,.5,.2)))*vec3(.62,.68,.50),.55*wet); c*=1.-vec3(.40,.32,.18)*wet; c+=vec3(.018,.026,.022)*near*(1.-smoothstep(.0005,.008,abs(soak-.013)));
  return c*shade;
}
`;function zm(e,o){let n=e.onBeforeCompile;e.onBeforeCompile=t=>{n.call(e,t),t.uniforms.uPierSea=o,t.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),t.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+fl+Dr+d5+t.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v701"}function _m(e,o){let{geometry:n}=e,{position:t,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements;if(Math.abs(a[1])+Math.abs(a[9])+Math.abs(a[4])+Math.abs(a[6])>.001||a[5]<=0)return;let s=1.538,A=.31,h=s+A,d=0;for(let p=0;p<t.count;p++){let f=t.getY(p)*a[5]+a[13];if(f>h||f<s-.002)continue;let i=t.getX(p)*a[0]+t.getZ(p)*a[8]+a[12],u=t.getX(p)*a[2]+t.getZ(p)*a[10]+a[14],c=s-o(i,u)+.045;if(!(c<=0||c>.61)){if(t.setY(p,t.getY(p)-c*(h-f)/(A*a[5])),r){let m=r.getX(p),g=r.getY(p)/(1+c/A),B=r.getZ(p),y=1/Math.max(1e-4,Math.sqrt(m*m+g*g+B*B));r.setXYZ(p,m*y,g*y,B*y)}d++}}return d&&(t.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),d}function Lm(e,o,n,t,r,a){let s=e.position,A=e._root3q,h=t.elements,d=s.array,p=A.array;if(!(d instanceof Int16Array&&s.normalized&&p instanceof Int16Array))return()=>null;let f=s.isInterleavedBufferAttribute?s.data.stride:s.itemSize,i=s.offset||0,u=n.x/32767,c=n.y/32767,m=n.z/32767,g=h[0]/32767,B=h[5]/32767,y=h[10]/32767,x=r<=2.04?[2.04]:[1,4,8];function b(w,v,l,E,I,C,S){for(let M=w;M<v;M++){let Q=o[M],z=o[M+1];if(Q===z)continue;let T=p[Q*4+3]*(8/32767);if(!T)continue;let k=h[12]+p[Q*4]*g,D=h[13]+p[Q*4+1]*B,R=h[14]+p[Q*4+2]*y,L=(p[4*Q]+32768>>11)*32+(p[4*Q+2]+32768>>11),P=l[L];if(!P){P=new Float64Array(2+x.length*4);for(let ne=0;ne<P.length;ne+=2)P[ne]=1/0,P[ne+1]=-1/0;l[L]=P,P.number=E.push(P)-1}S[M-w]=P.number,I[0]=Math.min(I[0],k),I[2]=Math.min(I[2],R),C[0]=Math.max(C[0],k),C[2]=Math.max(C[2],R);let W=0,N=0,V=0,H=0,q=0,J=0;for(let ne=Q*f+i,K=z*f+i;ne<K;ne+=f){let _=d[ne],F=d[ne+2];W=Math.min(W,_),N=Math.max(N,_),V=Math.min(V,F),H=Math.max(H,F);let $=d[ne+1];q=Math.min(q,$),J=Math.max(J,$)}let X=c*Math.min(1,T);P[0]=Math.min(P[0],D+q*X),P[1]=Math.max(P[1],D+J*X);for(let ne=0;ne<x.length;ne++){let K=Math.min(T,x[ne]),_=2+ne*4;P[_]=Math.min(P[_],k+W*u*K),P[_+1]=Math.max(P[_+1],k+N*u*K),P[_+2]=Math.min(P[_+2],R+V*m*K),P[_+3]=Math.max(P[_+3],R+H*m*K)}}}return(w,v)=>{let l=[],E=x.map(()=>[]),I=[1/0,0,1/0],C=[-1/0,0,-1/0],S=new Uint16Array(v-w);b(w,v,[],l,I,C,S);for(let M of l)for(let Q=0;Q<x.length;Q++){let z=new lt,T=2+Q*4;z.min.set(M[T]-.39,M[0]-.19,M[T+2]-.39),z.max.set(M[T+1]+.39,M[1]+.02,M[T+3]+.39),E[Q].push(z)}return{min:I,max:C,groups:E,knobs:a,tileOf:S}}}var Fm={path_shale:.08,path_grass:.07,rod_fittings:.08},vi=[],xf=new $t;function Hm(e){return vi.length=0,e.traverse(o=>{o.isMesh&&Fm[o.name]&&vi.push(o)}),vi}function h5(e,o,n){let t=e.geometry;return t.boundingSphere||t.computeBoundingSphere(),xf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),xf.center.distanceTo(o)-xf.radius>Fm[e.name]*n}function Nm(e,o,n,t=()=>null,r=()=>[],a=null,s=()=>null,A=()=>null){let h=new je,d=new co,p=[],f=new je,i=new co,u=new oe,c=new De,m=0,g=[];function B(E,I,C,S){let M=g[m-1]||={at:new je().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return I&&M.look&&M.at.equals(E)&&M.block===C&&M.bank===S&&(!C||C.solid)||(M.n++,M.at.copy(E),M.look=I,M.block=C,M.bank=S),M.n}let y=s0(new je);function x(){for(;p.length;)p.pop().isolaOccluded=!1}function b(E,I=!1){if(a)for(let C of a.bodies)C.mesh.isolaRanges=!I&&E>0&&C.shown?.[E-1]||null;for(let C of o)C.mesh.isolaRanges=E>0&&C.runs?.[E-1]?.live?C.runs[E-1]:null}let w=e.onBeforeRender,v=e.onAfterShadows,l=e.onAfterRender;return e.onBeforeRender=function(E,I,C){w.apply(this,arguments),m++;let S=n.bladeView!==!1&&!n.lodRangeOff&&C.isPerspectiveCamera&&!C.isArrayCamera;S&&d.setFromProjectionMatrix(h.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse));let M=S&&n.houseHides!==!1?t(C):null,Q=S&&n.bankHides!==!1?A(C):null,z=Q?M?{hides:R=>Q.hides(R)||M.hides(R)}:Q:M,T=S&&a?s(C):null,k=B(h,S,M,Q);for(let R of o){let{mesh:L,c:P,width:W}=R;if(!P.cells)continue;let N=(R.runs||=[])[m-1]||={starts:new Int32Array(P.cells.first.length),counts:new Int32Array(P.cells.first.length),count:0,live:!1};if(N.live=!n.lodRangeOff,!N.live||!L.visible||L.isolaOccluded)continue;let V=P.cells.groups[W];(N.sight!==k||N.boxes!==V||N.culled!==L.frustumCulled||!FA(N.pass,R.pass))&&(HA(R,V,S&&L.frustumCulled?d:null,L.frustumCulled?z:null,N),N.sight=k,N.boxes=V,N.culled=L.frustumCulled,N.pass=R.pass),!N.count&&S&&L.frustumCulled&&(L.isolaOccluded=!0,p.push(L))}let D=null;if(a)for(let R of a.bodies){let{mesh:L}=R,P=R.shown||=[];S&&R.frame&&R.frame!==D&&(D=R.frame,i.setFromProjectionMatrix(f.copy(R.frame).invert().premultiply(h)),E?.getDrawingBufferSize&&n.roomLevels!==!1?(u.setFromMatrixPosition(C.matrixWorld).applyMatrix4(R.frame),u.grain=PA.px/(.5*C.projectionMatrix.elements[5]*E.getDrawingBufferSize(c).y)):u.grain=0),S&&L.userData.early&&L.visible&&L.onBeforeRender(E,I,C);let W=S&&n.bodyRuns!==!1&&L.visible&&!L.isolaOccluded?a.pass(R,m-1,R.frame?i:d,R.indoors?T:R.house&&M?.solid?n.houseSelf===!1?null:M.self||null:M,R.frame?u:null,T||M&&!M.solid?0:k):null;P[m-1]=W,W&&!W.count&&(L.isolaOccluded=!0,p.push(L))}if(S&&vi.length&&E?.getDrawingBufferSize&&n.faint!==!1){u.setFromMatrixPosition(C.matrixWorld);let R=.5*Math.abs(C.projectionMatrix.elements[5])*(E.getRenderTarget()?.height||E.getDrawingBufferSize(c).y);for(let L of vi)L.visible&&!L.isolaOccluded&&h5(L,u,R)&&(L.isolaOccluded=!0,p.push(L))}if(M?.solid)for(let{mesh:R,drift:L}of r())R.visible&&!R.isolaOccluded&&R.geometry.boundingBox&&M.hides(y.local(R,L))&&(R.isolaOccluded=!0,p.push(R));b(m,!0)},e.onAfterShadows=function(){x(),b(m),v&&v.apply(this,arguments)},e.onAfterRender=function(){l&&l.apply(this,arguments),m=Math.max(0,m-1),b(m)},()=>{x(),m=0,b(0)}}function $0(e){let o=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||o.some(([,d])=>d.isInterleavedBufferAttribute||d.isInstancedBufferAttribute||d.isGLBufferAttribute||!d.array||d.count!==n))return e;let t=o.map(([,d])=>({bytes:new Uint8Array(d.array.buffer,d.array.byteOffset,d.array.byteLength),size:d.itemSize*d.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),a=r.length-1,s=new(n>65535?Uint32Array:Uint16Array)(n),A=[],h=(d,p)=>{for(let{bytes:f,size:i}of t)for(let u=0,c=d*i,m=p*i;u<i;u++)if(f[c+u]!==f[m+u])return!1;return!0};for(let d=0;d<n;d++){let p=2166136261;for(let{bytes:i,size:u}of t)for(let c=d*u,m=c+u;c<m;c++)p=Math.imul(p^i[c],16777619);let f=(p^p>>>15)&a;for(;r[f]>=0&&!h(d,A[r[f]]);)f=f+1&a;r[f]<0&&(r[f]=A.length,A.push(d)),s[d]=r[f]}if(A.length>n*.9)return e;for(let[d,p]of o){let f=new p.array.constructor(A.length*p.itemSize);A.forEach((i,u)=>f.set(p.array.subarray(i*p.itemSize,(i+1)*p.itemSize),u*p.itemSize)),e.setAttribute(d,new Ie(f,p.itemSize,p.normalized))}return e.setIndex(new Ie(s,1)),e}var xi=-3.52,Pm=.812,Z0=.28,m5=.015,{abs:p5,floor:Gm,max:g5,min:Om,round:Wm}=Math;function v5(e){let o=vt.x[0]+.12,n=vt.x[1]-.12,t=Om(xi-vt.z[0],vt.z[1]-xi)-.12,r=Wm((n-o)/Z0),a=Wm((t-.06)/Z0),s=new oe,A=[],h=[],d=[0,1].map(()=>new Float32Array((r+1)*(a+1)).fill(1/0));for(let[p,f]of e)for(let i=0;i<p.count;i++){s.fromBufferAttribute(p,i).applyMatrix4(f);let u=p5(s.z-xi),c=Gm((s.x-o)/Z0),m=Gm((u-.06)/Z0),g=s.y+Pm*u,B=d[s.z>xi?1:0];for(let y of[c,c+1])for(let x of[m,m+1])y>=0&&y<=r&&x>=0&&x<=a&&(B[x*(r+1)+y]=Om(B[x*(r+1)+y],g))}return d.forEach((p,f)=>{let i=A.length/3,u=0;for(let c of p)c<1/0&&(u=g5(u,c));if(u)for(let c=0;c<=a;c++)for(let m=0;m<=r;m++){let g=p[c*(r+1)+m],B=.06+(t-.06)*c/a;if(A.push(o+(n-o)*m/r,(g<1/0?g:u-.25)-Pm*B-m5,xi+(f?B:-B)),m&&c){let y=i+c*(r+1)+m;h.push(y,y-1,y-r-1,y-1,y-r-2,y-r-1)}}}),{pos:A,index:h}}function Um(e,o,n){let t=new je().copy(n.matrixWorld).invert(),r=[];e.traverse(d=>{let p=d.material?.name,f=d.isMesh&&d.geometry.attributes.position;f&&(p===o.materials.roofPaint1||p===o.materials.roofPaint2)&&(f.array||f.data?.array)&&(d.updateWorldMatrix(!0,!1),r.push([f,t.clone().multiply(d.matrixWorld)]))});let{pos:a,index:s}=v5(r);if(!s.length)return null;let A=new et;A.setAttribute("position",new Ye(a,3)),A.setAttribute("normal",new Ye(a.map((d,p)=>p%3===1?1:0),3)),A.setIndex(s);let h=new ke(A,new Ft({color:3809557,side:nt}));return h.name="The boards under the tiles",h.userData.houseWarp=h.userData.keepPainted=!0,n.add(h),h}var x5=({planes:e},{min:o,max:n})=>!!e&&e.every(({normal:{x:t,y:r,z:a},constant:s})=>t*(t>0?o.x:n.x)+r*(r>0?o.y:n.y)+a*(a>0?o.z:n.z)+s>=1e-6),yf=128,Ym=2400,qm=2;function y5(e,o=Ym){let n=e.geometry,t=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&t&&!t.isGLBufferAttribute&&(t.isInterleavedBufferAttribute?t.data.array:t.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:t.count)>=o*3)}var w5=new je;function Vm(e,o,n,t=e.geometry.attributes.position,r=null){let a=(r?w5.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,s=o?o.length:t.count,A=t.isInterleavedBufferAttribute?t.data.array:t.array,h=t.isInterleavedBufferAttribute?t.data.stride:t.itemSize,d=t.offset||0,p=t.normalized?A instanceof Int16Array?1/32767:A instanceof Uint16Array?1/65535:A instanceof Int8Array?1/127:1/255:1,f=[];for(let i=0;i<s;i+=yf*3){let u=new lt,{min:c,max:m}=u;for(let g=i,B=Math.min(s,i+yf*3);g<B;g++){let y=(o?o[g]:g)*h+d,x=A[y]*p,b=A[y+1]*p,w=A[y+2]*p,v=a[0]*x+a[4]*b+a[8]*w+a[12],l=a[1]*x+a[5]*b+a[9]*w+a[13],E=a[2]*x+a[6]*b+a[10]*w+a[14];v<c.x&&(c.x=v),v>m.x&&(m.x=v),l<c.y&&(c.y=l),l>m.y&&(m.y=l),E<c.z&&(c.z=E),E>m.z&&(m.z=E)}f.push(u.expandByScalar(n))}return f}function jm(){let e=[],o=new WeakSet,n=[],t={};function r(f,i=.02,u=!1){if(o.has(f)||!y5(f,u||f.userData.houseWarp?1:Ym))return null;o.add(f),f.updateWorldMatrix(!0,!1);let c=f.geometry,m=new Map,g=f.matrixWorld.clone(),B=u?.isMatrix4?n.find(x=>x.equals(u))||n[n.push(u.clone())-1]:null;for(let x of new Set([c.index,f.userData.lod?.near,f.userData.lod?.far,...(f.userData.lod?.fine||[]).map(b=>b.index)])){if(x===void 0||x&&!x.array)continue;let b=Vm(f,x?x.array:null,i,void 0,B),w=new lt;for(let v of b)w.union(v),B&&(v.room=!0,v.slack=Math.max(0,i-.02));m.set(x||t,{boxes:b,all:w,bytes:x?x.array.BYTES_PER_ELEMENT:1,count:x?x.count:c.attributes.position.count})}let y={mesh:f,g:c,at:g,levels:m,runs:[],stray:i,indoors:!!u,frame:B,house:!!f.userData.houseWarp,own:f.onBeforeRender!==Rr.prototype.onBeforeRender&&!f.userData.early,most:Math.max(...[...m.values()].map(x=>x.boxes.length))};return e.push(y),y}function a(f,i=null){let u=e.find(B=>B.mesh===f),c=f.userData.lod,m=f.geometry.attributes.position;if(!u||!c||!u.at.equals(f.matrixWorld))return;let g=i?{array:i,itemSize:3,count:i.length/3}:m;if(g.isInterleavedBufferAttribute?g.data.array:g.array){for(let B of[c.near,c.far,...(c.fine||[]).map(y=>y.index)])if(B?.array&&!u.levels.has(B)){let y=Vm(f,B.array,u.stray,g,u.frame),x=new lt;for(let b of y)x.union(b),u.frame&&(b.room=!0,b.slack=Math.max(0,u.stray-.02));u.levels.set(B,{boxes:y,all:x,bytes:B.array.BYTES_PER_ELEMENT,count:B.count}),y.length>u.most&&(u.most=y.length,u.runs.length=0)}}}function s(f,i,{whole:u,ranges:c,boxes:m,levels:g},B){let y=e.find(w=>w.mesh===f);if(!y||!y.frame||y.own||!y.levels.has(f.geometry.index))return!1;let x=[],b=new lt;for(let w=0;w<m.length;w+=6){let v=new lt;v.min.fromArray(m,w),v.max.fromArray(m,w+3),v.expandByScalar(y.stray),v.room=!0,v.slack=Math.max(0,y.stray-.02),x.push(v),b.union(v)}return y.levels.set(i,{boxes:x,all:b,bytes:i.array.BYTES_PER_ELEMENT,count:u,ranges:c,levels:g,errors:B}),x.length>y.most&&(y.most=x.length,y.runs.length=0),f.geometry.setIndex(i),f.geometry.setDrawRange(0,u),!0}let A={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function h(f,i,u,c,m=null,g=0){let{mesh:B,g:y,at:x}=f,b=B.geometry===y?f.levels.get(y.index||t):null;if(!b||!B.frustumCulled||!x.equals(B.matrixWorld))return null;let{count:w}=b,v=f.runs[i]||={starts:new Int32Array(f.most),counts:new Int32Array(f.most),count:0,drawn:0},l=Math.max(0,y.drawRange.start),E=Math.min(w,l+y.drawRange.count),I=m?m.grain:0;return g&&v.sight===g&&v.level===b&&v.block===c&&v.grain===I&&v.from===l&&v.upto===E?v.said:(v.sight=g,v.level=b,v.block=c,v.grain=I,v.from=l,v.upto=E,v.said=d(f,b,v,u,c,m,l,E))}function d(f,i,u,c,m,g,B,y){let{boxes:x,bytes:b}=i;if(u.count=u.drawn=0,!c.intersectsBox(i.all))return u;let w=x5(c,i.all);if(m?.apart?.(i.all)&&(m=null),f.own)return x.some(C=>(w||c.intersectsBox(C))&&!(m&&m.hides(C)))?null:A;if(i.ranges){let{ranges:C,levels:S,errors:M}=i,Q=0,z=-1;for(let T=0;T<x.length;T++){let k=x[T];if(!(w||c.intersectsBox(k))||m&&m.hides(k))continue;let D=0;if(g){let P=Math.max(k.min.x-g.x,0,g.x-k.max.x),W=Math.max(k.min.y-g.y,0,g.y-k.max.y),N=Math.max(k.min.z-g.z,0,g.z-k.max.z),V=Math.sqrt(P*P+W*W+N*N)*g.grain;for(;D<M.length&&M[D]<=V;)D++}let R=C[(T*S+D)*2],L=C[(T*S+D)*2+1];L&&(R===z?u.counts[Q-1]+=L:(u.starts[Q]=R*b,u.counts[Q++]=L),z=R+L,u.drawn+=L)}return u.count=Q,u}let v=yf*3,l=0,E=-qm-2,I=0;for(let C=Math.floor(B/v),S=Math.min(x.length,Math.ceil(y/v));C<S;C++){if(!(w||c.intersectsBox(x[C]))||m&&m.hides(x[C]))continue;let M=Math.max(B,C*v),Q=Math.min(y,(C+1)*v);l&&C-E<=qm+1?u.counts[l-1]+=Q-I:(u.starts[l]=M*b,u.counts[l++]=Q-M),E=C,I=Q}u.count=l;for(let C=0;C<l;C++)u.drawn+=u.counts[C];return u}return{add:r,boxesNow:f=>e.find(u=>u.mesh===f&&!u.frame)?.levels.get(f.geometry.index||t)?.boxes||null,has:f=>e.some(i=>i.mesh===f),levelsOf:a,graded:s,pass:h,bodies:e}}var Km={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function yi(e,o){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Km[e.name])return Km[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===o.materials.pier||n==="WEB_island_mat"?.15:0}var{abs:ec,atan2:tc,ceil:Jm,cos:wf,floor:wi,max:Ei,min:E5,PI:Ef,sin:bf,sqrt:Xm}=Math,oc=(e,o)=>Xm(e*e+o*o),Ko=300,xs=.5,b5=84,Pa=Jm(b5/xs),B5=.06,I5=.1,Bf=.06,C5=0;function $m(e,o=.02){let{N:n,x0:t,z0:r,cw:a,ch:s,h:A}=e,h=new Float32Array(Ko*Pa),d=new Float32Array(Ko),p=NaN,f=0,i=0,u=0,c=2*Ef/Ko,m=0,g=!0,B=0,y=new Float64Array(n*n).fill(-9);for(let C=0;C<n-1;C++)for(let S=0;S<n-1;S++){let M=C*n+S;y[M]=E5(A[M],A[M+1],A[M+n],A[M+n+1])}let x=new Float64Array(Pa),b=new Float64Array(Pa),w=new Int32Array(Ko);function v(C){w[C]=B;let S=n-1,M=o+B5,Q=wf(u+C*c),z=bf(u+C*c),T=-1/0,k=g,D=0;for(let R=0,L=C*Pa;R<Pa;R++,L++){let P=x[R],W=wi((p+Q*P-t)/a-.5),N=wi((i+z*P-r)/s-.5),V=W<0||N<0||W>=S||N>=S?-9:y[N*n+W];if(V<M)T=-1/0,k=!1;else{let H=(V-I5-f)/b[R];H>T&&(T=H),k&&(D=b[R])}h[L]=T}d[C]=D}function l(C){if(!(C.y<o-.2))return!1;if(ec(C.x-p)+ec(C.y-f)+ec(C.z-i)<Bf)return!0;p=C.x,f=C.y,i=C.z,B=++C5;let S=t+n*a,M=r+n*s;if(m=wi(oc(Ei(t-p,0,p-S),Ei(r-i,0,i-M))/xs)*xs,g=m<4,u=-Ef,c=2*Ef/Ko,!g){let Q=tc((r+M)/2-i,(t+S)/2-p),z=wf(Q),T=bf(Q),k=0;for(let D of[t-p,S-p])for(let R of[r-i,M-i])k=Ei(k,ec(tc(z*R-T*D,z*D+T*R)));u=Q-k,c=2*k/(Ko-1)}for(let Q=0;Q<Pa;Q++)x[Q]=m+(Q+.5)*xs,b[Q]=m+(Q+1)*xs;return!0}function E(C){return C.bank>>1!==B&&(C.bank=B*2+(I(C)?1:0)),(C.bank&1)===1}function I({min:C,max:S}){let M=Ei(C.x-p,0,p-S.x),Q=Ei(C.z-i,0,i-S.z),z=oc(M,Q)-Bf,T=wi((z-m)/xs)-2;if(T<0||T>=Pa)return!1;let k=(C.x+S.x)/2-p,D=(C.z+S.z)/2-i,R=tc(D,k),L=oc(S.x-C.x,S.z-C.z)/2,P=oc(k,D);if(P<2*L)return!1;let W=L/Xm(P*P-L*L),N=P+L,V=(S.y-f+Bf)/z,H=g?R-u:tc(bf(R-u-c*Ko/2),wf(R-u-c*Ko/2))+c*Ko/2,q=wi((H-W)/c)-1,J=Jm((H+W)/c)+1;if(!g&&(q<0||J>=Ko))return!1;for(let X=q;X<=J;X++){let ne=(X%Ko+Ko)%Ko;if(w[ne]!==B&&v(ne),!(h[ne*Pa+T]>V)||d[ne]&&N>d[ne]-1)return!1}return!0}return{from:l,hides:E}}var Zm=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],S5=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],M5=[7,4,9,9,4,11,4,0,11,11,0,13],nc=[Zm,S5,M5];function e2(e,o){let n=0,t=e.length*16;for(;n<t;){let r=n+t>>1;e[r>>4]>o?t=r:n=r+1}return n*3}function t2(e,o,n){let t=e.index.array,r=t.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let a=new Uint32Array(r),s=new Float32Array(r);for(let i=0;i<r;i++){let u=i*48,c=t[u];for(let g=1;g<48;g++)if(t[u+g]!==c+Zm[g])return null;let m=Math.min(4095,Math.max(0,o(c)*4096|0));a[i]=m<<16|i}a.sort();for(let i=0;i<r;i++)s[i]=o(t[(a[i]&65535)*48]);let A=e2(s,n),h=A/48,d=[],p=0;for(let i of nc)d.push(p),p+=h*i.length;let f=new t.constructor(p);for(let i=0;i<h;i++){let u=t[(a[i]&65535)*48];nc.forEach((c,m)=>{for(let g=0;g<c.length;g++)f[d[m]+i*c.length+g]=u+c[g]})}return e.setIndex(new e.index.constructor(f,1)),{split:A,seeds:s,at:d}}function If(e,{split:o,seeds:n,at:t},r,a,s){let A=e2(n,r)/48,h=s?2:Math.min(2,Math.floor(a)),d=nc[h].length,p=h<2&&A*48===o?Math.floor(A*(a-h)):0;e.setDrawRange(t[h]+p*d,(A-p)*d+(p?p*nc[h+1].length:0))}function o2(e,o){let n=e.index.array,t=n.length/3,r=new Float32Array(t);for(let p=0;p<t;p++)r[p]=o(n[p*3]);let a=4096,s=new Uint32Array(a+1),A=p=>Math.min(a-1,Math.max(0,p*a|0));for(let p=0;p<t;p++)s[A(r[p])+1]++;for(let p=0;p<a;p++)s[p+1]+=s[p];let h=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),d=new Float32Array(t);for(let p=0;p<t;p++){let f=s[A(r[p])]++;h[f*3]=n[p*3],h[f*3+1]=n[p*3+1],h[f*3+2]=n[p*3+2],d[f]=r[p]}return e.setIndex(new Ie(h,1)),d}var n2=(e,o)=>{let n=0,t=e.length;for(;n<t;){let r=n+t>>1;e[r]>o?t=r:n=r+1}return n*3},ys=(e,o,n)=>{let t=Math.min(Math.max((n-e)/(o-e),0),1);return t*t*(3-2*t)};function a2({keep:e=.76,mirrorKeep:o=.76,scale:n=1,mirrorScale:t=1,far:r=null}){let a={uLeafKeep:{value:e},uLeafScale:{value:n}},s=null,A=null,h=e,d=n,p=null,f=0;function i(m,g,B=!1){let y=m.geometry.index.count;if(p=B?t2(m.geometry,g,e):null,A=p?null:o2(m.geometry,g),s=m,u(h,d),p){let x=null,b=m.geometry;m.onBeforeShadow=()=>{x={...b.drawRange},If(b,p,h,1,!0)},m.onAfterShadow=()=>{x&&b.setDrawRange(x.start,x.count),x=null}}console.info(`leaf cards: ${y/3} triangles sorted by seed; the main pass draws ${(m.geometry.drawRange.count/y*100).toFixed(0)} %`)}function u(m,g,B=!1){a.uLeafKeep.value=m,a.uLeafScale.value=g,p?If(s.geometry,p,m,f,B):s&&s.geometry.setDrawRange(0,n2(A,m))}function c(m,g=0){if(f=r?ys(10,17,m)+ys(18,30,m):ys(Math.max(10,.017*g),Math.max(18,.034*g),m)+ys(Math.max(28,.049*g),Math.max(52,.096*g),m),r){let B=ys(r.from,r.to,m);h=e+(r.keep-e)*B,d=Math.min(Math.sqrt(.76/h),n)}return h}return{uniforms:a,attach:i,update:c,main:()=>u(h,d),mirror:()=>u(Math.min(o,h*(o/e)),r?d:t,!0),keep:e}}function r2({near:e=1,far:o=.3,from:n=40,to:t=90}){let r=[];function a(A,h){let d=o2(A.geometry,h);A.geometry.computeBoundingSphere(),r.push({o:A,seeds:d})}function s(A){for(let{o:h,seeds:d}of r){let p=h.geometry.boundingSphere.center.clone().applyMatrix4(h.matrixWorld),f=Math.hypot(A.position.x-p.x,A.position.z-p.z)-h.geometry.boundingSphere.radius*h.getWorldScale(new oe).x;h.geometry.setDrawRange(0,n2(d,e+(o-e)*ys(n,t,f)))}}return{attach:a,update:s}}var s2=!1;function ua(e){s2||(s2=!0,to({type:"error",message:e}));let o=document.getElementById("loading");o||(o=document.createElement("div"),o.id="loading",document.body.appendChild(o)),o.style.opacity=1,o.classList.add("failed"),o.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),o.appendChild(n)}function i2(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function c2(e){addEventListener("error",()=>{i2()&&ua("The island could not load.")}),addEventListener("unhandledrejection",()=>{i2()&&ua("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),ua("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function l2(e,o=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},o)}var _t={uniform:{value:new oe(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1,whole:!1},Q5=_t.step.toFixed(2),R5=10,ac=8,nn=36,mn=12,u2=e=>e!==0&&(e&1)===0,d2=(e,o)=>e?o?Math.max(2,e&-2):e|1:0,h2=(e,o,n)=>(e===4||e===6)&&o.length===(e-2)*3&&n.startsWith(o.join()+",");function m2(e,o,n,t,r,a){if(e.getY(o+n-1)===e.getY(o)&&e.getX(o+n-1)===e.getX(o))return 0;let s=t+Math.min(e.getY(o),e.getY(o+1))*a.y-r;if(!(s>.05&&s<.8))return 0;for(let A=o;A<o+2;A++)e.setY(A,e.getY(A)-(s+.02)/a.y);return s}function p2(e,o,n){let t=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<o.length;r++){let a=3*(o[r]+n[r]-2),s=a+3,A=a-6,h=a-3,d=0,p=0;for(let i=0;i<3;i++){let u=e[a+i]+e[s+i]-e[A+i]-e[h+i],c=e[s+i]-e[a+i];d+=u*u/4,p+=c*c}let f=Math.min(.8,.9*Math.sqrt(p)/Math.max(1,Math.sqrt(d)));for(let i=0;i<3;i++){let u=(e[a+i]+e[s+i])/2,c=u+f*(u-(e[A+i]+e[h+i])/2),m=.03*(e[s+i]-e[a+i]);e[a+i]=t(c-m),e[s+i]=t(c+m)}}}var k5=.27,T5=.23,Cf=.22;function g2(e,o,n,t){let r=0,a=[0,0,0,0];for(let s=n;s<t;){if(!u2(o[s*4+3])){s++;continue}let A=s*3;s+=ac;let h=0,d=0,p=!1,f=0,i=0,u=0,c=0,m=0,g=0;for(let w=0;w<4;w++){let v=A+w*6,l=e[v+3]-e[v],E=e[v+4]-e[v+1],I=e[v+5]-e[v+2],C=(e[v]+e[v+3])/2,S=(e[v+1]+e[v+4])/2,M=(e[v+2]+e[v+5])/2;a[w]=Math.sqrt(l*l+E*E+I*I),a[w]>d&&(d=a[w]),w&&(h+=Math.sqrt((C-c)**2+(S-m)**2+(M-g)**2),l*f+E*i+I*u<0&&(p=!0)),f=l,i=E,u=I,c=C,m=S,g=M}if(!h||!p&&d<=k5*h&&a[3]<=Cf*1.6*d)continue;r++;let B=Math.min(1,T5*h/d),y=0,x=0,b=0;for(let w=0;w<4;w++){let v=A+w*6,l=(e[v+3]-e[v])*y+(e[v+4]-e[v+1])*x+(e[v+5]-e[v+2])*b<0?-1:1,E=l*.5*B*(w===3&&a[3]>Cf*d?Cf*d/a[3]:1);for(let I=0;I<3;I++){let C=(e[v+I]+e[v+I+3])/2,S=E*(e[v+I+3]-e[v+I]);e[v+I]=Math.round(C-S),e[v+I+3]=Math.round(C+S)}y=e[v+3]-e[v],x=e[v+4]-e[v+1],b=e[v+5]-e[v+2]}}return r}function D5(e,o,n,t){let r=n.length/4,a=0,s=f=>{for(let i=0;i<r;)u2(n[i*4+3])?((e[(i+6)*3+1]||e[(i+7)*3+1])&&f(i),i+=ac):i++};s(()=>a++);let A=new Int16Array(a*nn),h=new Uint8Array(a*mn),d=new Float32Array(a),p=0;return s(f=>{let i=p*nn,u=p*mn;for(let c=f;c<f+ac;c++)A[i++]=e[c*3],A[i++]=e[c*3+1],A[i++]=e[c*3+2],A[i++]=c-f&1?c-f===1?t[f]-32768:0:Math.round(o[c*4+3]*32767/255);for(let c=0;c<4;c++)A[i++]=n[f*4+c];for(let c=f;c<f+ac;c+=2)for(let m=0;m<3;m++)h[u++]=o[c*4+m]+o[c*4+4+m]+1>>1;d[p++]=t[f]/65535}),{count:a,shape:A,tint:h,own:d}}var v2="swA swB swC swD swE swF swG swH".split(" "),x2=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${v2.join(", ")}, swT0, swT1, swT2;
  vec3 swPos, swTint; vec4 _height4; float _phase;
  #define position swPos


  void swardPoint() {
    float t = float(gl_VertexID >> 1) / float(SWARD), u = 1. - t, at = 3. * t, off = distance(cameraPosition.xz, uRootC.xz + uRootH.xz * _root3q.xz), far = sqrt(max(uSward.z, .01)) - ${Q5}, away = smoothstep(.66 * far, far, off);
    vec4 soft = vec4(u * u * u, 3. * u * u * t, 3. * u * t * t, t * t * t), hard = max(1. - abs(vec4(0., 1., 2., 3.) - at), 0.), w = mix(soft, hard, away);
    bool other = (gl_VertexID & 1) == 1;
    vec3 a = swA.xyz, b = swC.xyz, c = swE.xyz, d = swG.xyz, a1 = swB.xyz, b1 = swD.xyz, c1 = swF.xyz, d1 = swH.xyz;
    vec3 spine = .5 * mat4x3(a + a1, b + b1, c + c1, d + d1) * w, half_ = .5 * mat4x3(a1 - a, b1 - b, c1 - c, d1 - d) * w * mix(1.22 * mix(.30, 1., smoothstep(0., .30, t)), 1., away);

    vec3 foot = uRootC + uRootH * _root3q.xyz, mid = foot + .25 * SWARD_SCALE * (b + b1 + c + c1), tip = foot + .5 * SWARD_SCALE * (d + d1);
    half_ *= mix(.26, 1., smoothstep(.25, 1.35, min(distance(cameraPosition, mid), distance(cameraPosition, tip))));
    swPos = (spine + (other ? half_ : -half_)) * mix(1., 1. - smoothstep(.45 * far, .98 * far, off), step(.5, swD.w));
    _height4 = vec4(dot(vec4(swA.w, swC.w, swE.w, swG.w), w)); _phase = (swB.w * 32767. + 32768.) / 65535.;
    swTint = mat4x3(swT0.rgb, vec3(swT0.a, swT1.rg), vec3(swT1.ba, swT2.r), swT2.gba) * w;

    float tone = dot(swTint, vec3(.2126, .7152, .0722)), low = (1. - smoothstep(.75, 1.20, foot.y)) * (1. - away);
    swTint *= mix(1., max(1., mix(1., .40 / max(tone, .08), .78)), low);
  }
  #endif
`,y2=`
  #ifdef BLADE_NEAR
  { vec2 off = _root - uSward.xy; bool here = dot(off, off) < uSward.z && mod(floor(_root3q.w * 32767. + .5), 2.) < .5 && uMirror < .5;
    #ifdef SWARD
    here = !here;
    #endif
    if (here) transformed.xyz = vec3(0., -1.0e4, 0.); }
  #endif
`;function z5(e,o,n,t){let r=i=>{let u=Math.sin(n*917.3+i*78.2)*43758.5;return u-Math.floor(u)},a=1.5*(r(1)-.5),s=Math.cos(a)*(.78+.18*r(2)),A=Math.sin(a)*(.78+.18*r(2)),h=6.2832*r(3),d=.08+.11*r(4),p=.74+.24*r(5);for(let i=o;i<o+32;i+=4){let u=e[i],c=e[i+2];e[i]=s*u+A*c,e[i+1]*=p,e[i+2]=s*c-A*u}e[o+15]=32767;let f=(i,u)=>{e[o+i]=Math.max(-32767,Math.min(32767,e[o+i]+u/t[i-32]))};f(32,d*Math.cos(h)),f(33,-.012),f(34,d*Math.sin(h))}function _5(e,o,n){let t=.8+.09*(n*13.7%1);for(let r=o;r<o+mn;r++)e[r]=Math.round(e[r]*(r%3===(o+2)%3?Math.min(1,t+.07):t))}var bi=3,pn=12,Yo=1.2,L5=.9,F5=(e,o)=>e*e+o*o<Yo*Yo?0:1+Math.min(pn-1,Math.floor((Math.atan2(o,e)/Math.PI+1)*pn/2)),da=[2,3],H5=e=>e<da[0]?0:e<da[1]?1:2,f2=(e,o)=>e<0?0:e===0?Yo:e>da.length?o:da[e-1],N5=(e,o,n=Yo)=>[e,e+1].flatMap(t=>{let r=(t*2/pn-1)*Math.PI;return[n*Math.cos(Math.PI/pn),o/Math.cos(Math.PI/pn)].map(a=>[a*Math.cos(r),a*Math.sin(r)])}),P5=[[-Yo,-Yo],[-Yo,Yo],[Yo,-Yo],[Yo,Yo]],G5=[],O5=(e,o,n)=>{let t=G5[e]||=[],r=t.find(s=>s.reach===o&&s.from===n);if(r)return r.at;let a=N5(e,o,n);return t.push({reach:o,from:n,at:a}),a};function W5(e,o,n,t,r,a,s,A=Yo){let h=o<0?P5:O5(o,r,A);for(let d=0;d<e.length;d++){let{normal:p,constant:f}=e[d],i=Math.max(p.y*a,p.y*s)+f+L5,u=!1;for(let c=0;c<4&&!u;c++)u=p.x*(n+h[c][0])+p.z*(t+h[c][1])+i>0;if(!u)return!1}return!0}var A2=(e,o,n,t,r)=>{for(let a=0;a<r;a++)e[o+a]=n[t+a]};function w2(e,o,{pairs:n=10,reach:t=_t.reach,thick:r=!1,points:a=!1,sync:s=!1}={}){_t.reach=t,_t.sync=s;let A=e.getContext(),h=new je,d=new co,p=new Map,f=new De(1e6,1e6),i=null,u=null,c=0,m=[],g=[],B=[],y,x,b=!0,w=0,v=0,l=[];function E(z){let T=[],k=new Ie(new Float32Array(n*6),3);c=z;for(let R=2;R<n*2;R+=2)T.push(R-2,R-1,R,R-1,R+1,R);y=new Yc(new Int16Array(z*nn),nn),x=new Yc(new Uint8Array(z*mn),mn);for(let R of[y,x])R.setUsage(Mr);let D=new eA(T,1);return Array.from({length:pn+1},()=>Array.from({length:da.length+1},()=>{let R=new Zi;return R.setIndex(D),R.setAttribute("position",k),R.boundingSphere=new $t,I(R,0,0),R}))}function I(z,T,k){let D=T*nn,R=T*mn;z.instanceCount=k,z.userData.from=T,z.userData.filled=v,v2.forEach((L,P)=>z.setAttribute(L,new Vn(y,4,D+P*4,!0))),z.setAttribute("_root3q",new Vn(y,4,D+32,!0));for(let L=0;L<3;L++)z.setAttribute("swT"+L,new Vn(x,4,R+L*4,!0))}function C(z){return u||(u=z.clone(),u.onBeforeCompile=z.onBeforeCompile,Object.hasOwn(z,"customProgramCacheKey")&&(u.customProgramCacheKey=z.customProgramCacheKey),u.defines={...z.defines,SWARD:n-1,...a?{SHADE_AT_POINTS:1}:{}},u.name=(z.name||"blade")+" sward",u)}function S(z){let T=z.mesh.geometry,k=T.attributes,D=k.position.count,R=[k.position,k.color,k._root3q,k._phase].map(H=>e.isolaAttributes.get(H)?.buffer);if(R.some(H=>!H))return null;let L=[D*6,D*4,D*8,D*2],P=L.reduce((H,q)=>H+q),W=A.createBuffer(),N=0;A.bindBuffer(A.COPY_WRITE_BUFFER,W),A.bufferData(A.COPY_WRITE_BUFFER,P,A.STREAM_READ),R.forEach((H,q)=>{A.bindBuffer(A.COPY_READ_BUFFER,H),A.copyBufferSubData(A.COPY_READ_BUFFER,A.COPY_WRITE_BUFFER,0,N,L[q]),N+=L[q]}),A.bindBuffer(A.COPY_READ_BUFFER,null),A.bindBuffer(A.COPY_WRITE_BUFFER,null);let V=_t.sync?null:A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),{buffer:W,wait:V,n:D,total:P,seen:w,blades:null}}function M(z){if(z.blades)return!0;if(z.wait){let D=A.clientWaitSync(z.wait,0,0);if(D!==A.ALREADY_SIGNALED&&D!==A.CONDITION_SATISFIED)return!1;A.deleteSync(z.wait)}let T=new ArrayBuffer(z.total),k=z.n;return A.bindBuffer(A.COPY_READ_BUFFER,z.buffer),A.getBufferSubData(A.COPY_READ_BUFFER,0,new Uint8Array(T)),A.bindBuffer(A.COPY_READ_BUFFER,null),A.deleteBuffer(z.buffer),z.buffer=z.wait=null,z.blades=D5(new Int16Array(T,0,k*3),new Uint8Array(T,k*6,k*4),new Int16Array(T,k*10,k*4),new Uint16Array(T,k*18,k)),b=!0,!0}function Q(z,T,k){let D=o.c.value,R=o.h.value,L=[R.x/32767,R.y/32767,R.z/32767],P=_t.reach*_t.reach,W=Math.ceil(_t.reach*3),N=Array.from({length:(pn+1)*W},()=>[]),V=0,H=0;if(k.forEach(({blades:J},X)=>{for(let ne=0;ne<J.count;ne++){let K=ne*nn+32,_=D.x+L[0]*J.shape[K]-z,F=D.z+L[2]*J.shape[K+2]-T,$=_*_+F*F;if($>=P)continue;let te=Math.sqrt($);J.own[ne]<=Math.max(r0(Math.max(0,te-1)),r0(te),r0(te+1))+1e-4&&(N[F5(_,F)*W+Math.floor(te*3)].push(X*65536+ne),V+=r?2:1)}}),V>c){for(let J of l.flat())J.dispose();l=E(Math.ceil(V*1.35)),i.children.forEach((J,X)=>{J.geometry=l[X][0]})}let q=da.length+1;v++,B=Array((pn+1)*q+1).fill(0),m=Array((pn+1)*q).fill(1e9),g=Array((pn+1)*q).fill(-1e9);for(let J=0;J<N.length;J++){let X=J%W,ne=Math.floor(J/W)*q+H5((X+.5)/3);(X===0||X===da[0]*3||X===da[1]*3)&&(B[ne]=H);for(let K of N[J]){let _=k[K>>>16].blades,F=K&65535,$=D.y+L[1]*_.shape[F*nn+33];$<m[ne]&&(m[ne]=$),$>g[ne]&&(g[ne]=$);for(let te=0;te<=+r;te++)A2(y.array,H*nn,_.shape,F*nn,nn),A2(x.array,H*mn,_.tint,F*mn,mn),te&&(z5(y.array,H*nn,_.own[F],L),_5(x.array,H*mn,_.own[F])),H++}}for(let[J,X]of[[y,nn],[x,mn]])J.clearUpdateRanges(),J.addUpdateRange(0,V*X),J.needsUpdate=!0;B[(pn+1)*q]=V,f.set(z,T),b=!1}return{get mesh(){return i},held:p,state:_t,material:C,update(z){let T=_t.uniform.value,k=fn[0];if(!k?.near||!k.mesh.parent)return;if(!i){i=new Vt,i.name="near_sward",i.matrixAutoUpdate=!1,i.matrix.copy(k.mesh.matrix),k.mesh.parent.add(i),l=E(1024);for(let[J]of l){let X=new ke(J,C(k.near));X.name="near_sward",X.renderOrder=-1,X.castShadow=X.frustumCulled=X.matrixAutoUpdate=!1,X.raycast=()=>{},X.layers.set(bi),i.add(X)}i.updateMatrixWorld(!0)}u.clippingPlanes!==k.near.clippingPlanes&&(u.clippingPlanes=k.near.clippingPlanes,u.clipIntersection=k.near.clipIntersection,u.needsUpdate=!0),w++;let{x:D,y:R,z:L}=z.position,P=_t.reach+_t.step,W=[],N=_t.on,V=!1;if(_t.on)for(let J of fn){let{min:X,max:ne}=J.c,K=Math.max(X[0]-D,0,D-ne[0]),_=Math.max(X[1]-R,0,R-ne[1]),F=Math.max(X[2]-L,0,L-ne[2]);if(K*K+_*_+F*F>P*P)continue;V=!0;let $=p.get(J);if(!$){if($=S(J),!$){N=!1;continue}p.set(J,$)}$.seen=w,M($)?W.push($):N=!1}let H=Math.hypot(D-f.x,L-f.y);if(N&&V&&(b||H>_t.step)){Q(D,L,W);for(let[J,X]of p)p.size>R5&&X.seen!==w&&X.blades&&p.delete(J)}let q=_t.on&&V&&Math.hypot(D-f.x,L-f.y)<1.2&&B.at(-1)>0;if(T.set(f.x,f.y,q?_t.reach*_t.reach:-1),i.visible=q,q){z.layers.enable(bi),z.updateMatrixWorld(),d.setFromProjectionMatrix(h.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse));let J=da.length+1;i.children.forEach((X,ne)=>{let K=-1,_=0;for(let j=0,O=ne*J;j<J;j++,O++)B[O+1]>B[O]&&(_t.whole||W5(d.planes,ne-1,f.x,f.y,f2(j+1,_t.reach),m[O]-.05,g[O],f2(j,_t.reach)))&&(K<0&&(K=j),_=j);if(X.visible=K>=0,!X.visible)return;let F=l[ne][K],$=B[ne*J+K],te=B[ne*J+_+1]-$;(F.userData.from!==$||F.userData.filled!==v)&&I(F,$,te),F.instanceCount=te,X.geometry=F})}}}}var rc=8;function E2({groundY:e,every:o=.2,radius:n=.7,fade:t=1.5}){let r=Array.from({length:rc},()=>new Bt(0,0,-1e4,0)),a={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new Bt(1,1,-1,-1)}},s=-1e9,A=NaN,h=NaN,d=()=>{for(let f of r)f.set(0,0,-1e4,0);s=-1e9};function p(f,i){if(a.uPartNow.value=i,Math.hypot(f.x-A,f.z-h)>2.5&&d(),A=f.x,h=f.z,f.y-e(f.x,f.z)>2.6)r[0].w=0;else{if(i-s>o&&r[0].w>0&&Math.hypot(f.x-r[1].x,f.z-r[1].y)>.05){for(let c=rc-1;c>1;c--)r[c].copy(r[c-1]);r[1].set(f.x,f.z,i,1),s=i}r[0].set(f.x,f.z,i,1)}let u=a.uPartBox.value;u.set(1e9,1e9,-1e9,-1e9);for(let c of r)c.w>0&&i-c.z<t&&(u.x=Math.min(u.x,c.x-n),u.y=Math.min(u.y,c.y-n),u.z=Math.max(u.z,c.x+n),u.w=Math.max(u.w,c.y+n))}return{uniforms:a,update:p,clear:d,on:a.uPartOn}}var sc=(e=.7,o=1.5)=>`
uniform vec4 uPart[${rc}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${rc-1}; i++) {
    vec4 a = uPart[i], b = uPart[i + 1];
    if (a.w < .5) continue;
    if (b.w < .5) b = a;
    vec2 ab = b.xy - a.xy; float t = clamp(dot(xz - a.xy, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
    vec2 d = xz - (a.xy + ab * t); float r = length(d);
    float w = (1. - smoothstep(.12, ${e.toFixed(2)}, r)) * (1. - smoothstep(0., ${o.toFixed(2)}, uPartNow - mix(a.z, b.z, t)));
    if (w > best) { best = w; push = (r > 1e-4 ? d / r : vec2(0.)) * w; }
  }
  return push;
}
`;var Ot=1,cc=2.2,U5=e=>Math.pow(cc/Math.max(e,cc),1.45),q5={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[2.4,4],[3.6,4],[5.2,3],[7.5,3],[10.5,2],[15,2]]},b2={desk:1800,phone:1e3},V5=e=>q5[e].map(([o,n],t,r)=>{let a=t?r[t-1][0]:0;return{to:o,pairs:n,from:a,blades:Math.ceil(b2[e]*U5(a))}});function B2(e,o,n,t=320){let r=new Uint16Array(t*t*2),a=Ds.toHalfFloat;for(let A=0,h=0;A<t;A++)for(let d=0;d<t;d++){let p=e.x+(d+.5)/t*e.z,f=e.y+(A+.5)/t*e.w,i=o(p,f);r[h++]=a(i),r[h++]=a(i>-.06?Math.max(-.5,Math.min(1,n(p,f))):-.5)}let s=new Jo(r,t,t,Sn,Ho);return s.magFilter=s.minFilter=Ao,s.generateMipmaps=!1,s.needsUpdate=!0,s.name="turf-map",s}var K5=`
uniform float uMost, uReach, uPx;
uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt, uWindMean; uniform vec3 uGustDir, uTurfSun;
uniform mat4 uShMatrix; attribute vec4 aSquare; varying vec3 vC; varying float vAcross;
uvec3 stir(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 lots(ivec3 p){ return vec3(stir(uvec3(p+ivec3(40000))))*(1./4294967295.); }
void main(){
  float t=position.x, side=position.y; int n=gl_InstanceID%int(aSquare.w); float rank=(float(n)+.5)/uMost;
  gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); vAcross=side;

  vec2 root=aSquare.xy+${Ot.toFixed(1)}*fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910));
  vec3 h=lots(ivec3(n,ivec2(aSquare.xy)));
  ivec2 cell=ivec2(floor(root/.21)); vec3 tuft=lots(ivec3(cell,7)); vec2 from=root-(vec2(cell)+.25+.5*tuft.xy)*.21;
  root-=from*(.50-.25*h.x);
  vec2 off=root-cameraPosition.xz; vec4 soil=texture2D(uTurf,(root-uGroundBox.xy)/uGroundBox.zw);
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(${cc.toFixed(1)}/max(d,${cc.toFixed(1)}),1.45);
  float grow=clamp((share-rank)/(.30*share),0.,1.)*(1.-smoothstep(.62,1.,d/uReach));
  if(grow<=0.||soil.g<=.01)return;
  float sink, slim, held=groundBladeScale(root,d,sink,slim);

  vec2 trod=footTraffic(root); float worn=dot(trod,vec2(.69,.31)), tough=.55*tuft.y+.45*h.x;
  if(worn>.002){ if(worn>.215+.24*tough*tough*tough+.09*tough)return; held=mix(1.,.46,smoothstep(.02,.36,worn))*(.72+.56*tuft.y); sink=-.05*smoothstep(.23,.69,worn); }
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05)return;
  float swell=.5+.5*sin(.74*root.x+.48*root.y)*sin(.58*root.y-.32*root.x);
  float L=(.130+.17*h.y*h.y+.060*h.x)*(.62+.72*tuft.z)*(.80+.40*swell)*held*grow*smoothstep(.0,.28,soil.g)*mix(.66,1.,smoothstep(.05,.36,soil.r))*mix(.55,1.,rim);

  if(L<mix(.045,.012,smoothstep(.06,.14,soil.r)))return;

  float a=6.2831853*h.z; vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+1.1*out_*smoothstep(.0,.07,length(from))+.001);
  float bend=.22+.60*h.x*h.x+.18*tuft.x;

  vec4 air=texture2D(uGrassTex,(root-uGrassMin)/uGrassSize); float speed=air.b;
  float along=dot(root,uGustDir.xy), over=dot(root,vec2(-uGustDir.y,uGustDir.x)), run=along-uGustDir.z;
  float crest=.5+.5*sin(.571*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7)); crest*=crest*(1.5-.5*crest);
  float gust=crest*smoothstep(.45,1.05,speed/max(uWindMean*.62,.25))*smoothstep(.3,1.2,uWindMean)*min(uGrassLean*.1,1.);
  vec2 blown=air.rg*uGrassLean*(1.04+.68*h.y)*(1.+.7*gust); blown*=inversesqrt(1.+dot(blown,blown)/(.36*.36));
  float beat=uWt*(8.2+5.6*h.x)+6.2831853*h.y; blown+=vec2(sin(beat),sin(beat*.79+1.3))*min(uGrassFlut*speed,.12)+partPush(root)*.62;
  blown*=min(1.,.80/max(length(blown),1e-4));
  vec2 lie=way*bend*t*t+blown*t*sqrt(t); float down=dot(lie,lie), up=t*(1.-.18*bend*t);
  vec3 at=vec3(root.x+L*lie.x,soil.r+sink-.014+L*max(up*sqrt(max(1.-.55*down,.05)),.04*t),root.y+L*lie.y);

  vec2 v=off/max(length(off),.01), cross_=vec2(-v.y,v.x), flat_=vec2(-way.y,way.x); flat_*=dot(flat_,cross_)<0.?-1.:1.;
  float broad=max(0.0052*(.70+.60*h.z)*min(inversesqrt(share),3.2),.58*uPx*d)*(1.-pow(t,2.2))*mix(.62,1.,smoothstep(0.,.30,t));

  float bare=smoothstep(.13,.32,worn)*(1.-smoothstep(.02,.36,t)); broad*=1.-.62*bare;
  at.xz+=normalize(mix(flat_,cross_,.45))*side*broad;
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);

  vec3 c=mix(vec3(.205,.375,.100),vec3(.330,.455,.125),.55*h.y+.45*tuft.y); c=mix(c,vec3(.52,.47,.20),step(.955,h.x)*.7);
  c=groundPaint(sceneMeadowPigment(c,root),root);
  float deep=smoothstep(.0,.62,t), thick=smoothstep(.10,.45,held)*(1.-.75*smoothstep(.35,.95,d/uReach));
  c*=mix(vec3(1.),mix(vec3(.20,.30,.33),vec3(1.60,1.50,1.10),deep),mix(.45,1.,thick)); c+=vec3(.060,.074,.022)*t*t*(.5+.5*h.y); c=mix(c,vec3(.56,.375,.165),.80*bare);
  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.24,.36,.10)*through*through*through*t;
  c*=1.+.16*t*dot(way,normalize(sun.xz)); c*=1.+gust*vec3(.62,.52,.30)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);
  vC=sceneTurfSoft(c*sceneTurfLight(lit)*sceneTurfTint(lit),0.);
}
`,Y5=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,j5=[],ic=[],J5=(e,o)=>e.d-o.d;function X5(e,o,n,t,r){for(let a=0;a<e.length;a++){let{normal:s,constant:A}=e[a];if(!(s.x*(o+(s.x>0?Ot+.2:-.2))+s.y*(s.y>0?r+.35:t)+s.z*(n+(s.z>0?Ot+.2:-.2))+A>0))return!1}return!0}function $5(e,o,n,t,r,a){let s=n.at(-1).to,A=Math.floor((e.x-s)/Ot),h=Math.floor((e.x+s)/Ot),d=Math.floor((e.z-s)/Ot),p=Math.floor((e.z+s)/Ot),f=0;for(let i=A;i<=h;i++)for(let u=d;u<=p;u++){let c=i*Ot,m=u*Ot,g=Math.max(c-e.x,0,e.x-c-Ot),B=Math.max(m-e.z,0,e.z-m-Ot);if(g*g+B*B>s*s*1.0001)continue;let y=t(c,m),x=r(c,m);if(x<y)continue;let b=Math.max(y-e.y,0,e.y-x),w=Math.sqrt(g*g+b*b+B*B);if(w>=s||o&&!X5(o,c,m,y,x))continue;let v=j5[f]||={x:.5,z:.5,d:.5,level:0},l=0;for(;l<n.length&&!(w<n[l].to);)l++;v.x=c,v.z=m,v.d=w,v.level=l,ic[f++]=v}ic.length=f,ic.sort(J5);for(let i=0;i<f;i++)a(ic[i]);return f}function I2(e,o,n,t){o.uTurf.value=n;let r=V5(e),a=new Vt,s=new je,A=new co,h=new De;a.name="fine_turf";let d=new Tt({side:nt,defines:{SHADE_AT_POINTS:1},vertexShader:za+ra+y0+sc()+ai+Sh+K5,fragmentShader:Y5,uniforms:{...o,uMost:{value:b2[e]},uReach:{value:r.at(-1).to},uPx:{value:.001}}});d.name="fine turf";let p=n.image.width,f=Ds.fromHalfFloat,i=new Map,u=(v,l)=>Math.round(v/Ot)*4096+Math.round(l/Ot);{let v=n.image.data;for(let l=0;l<p;l++)for(let E=0;E<p;E++){let I=(l*p+E)*2,C=f(v[I]);if(f(v[I+1])<=0||C<.05)continue;let S=t.x+(E+.5)/p*t.z,M=t.y+(l+.5)/p*t.w,Q=u(Math.floor(S/Ot)*Ot,Math.floor(M/Ot)*Ot),z=i.get(Q);z?(z[0]=Math.min(z[0],C),z[1]=Math.max(z[1],C)):i.set(Q,[C,C])}}let c=(v,l)=>i.get(u(v,l))?.[0]??1,m=(v,l)=>i.get(u(v,l))?.[1]??0,g=r.map(v=>{let l=new Zi,E=[],I=[],C=Math.ceil(Math.PI*((v.to/Ot+1.5)**2-Math.max(0,v.from/Ot-1)**2));for(let Q=0;Q<v.pairs;Q++){let z=Q/(v.pairs-1);E.push(z,-1,0,z,1,0),Q&&(I.push(Q*2-2,Q*2-1,Q*2),Q<v.pairs-1&&I.push(Q*2-1,Q*2+1,Q*2))}l.setAttribute("position",new Ye(E,3)),l.setIndex(I);let S=new sA(new Float32Array(C*4),4,!1,v.blades);S.setUsage(Mr),l.setAttribute("aSquare",S),l.instanceCount=0;let M=new ke(l,d);return M.name="fine_turf",M.frustumCulled=M.castShadow=M.matrixAutoUpdate=!1,M.raycast=()=>{},M.renderOrder=-1,M.layers.set(bi),a.add(M),{m:M,g:l,squares:S,most:C,count:0,blades:v.blades}}),B=()=>{for(let v of g)v.m.visible=v.count>0,v.g.instanceCount=v.count*v.blades,v.count&&(v.squares.clearUpdateRanges(),v.squares.addUpdateRange(0,v.count*4),v.squares.needsUpdate=!0)},y=({x:v,z:l,level:E})=>{let I=g[E];if(I.count>=I.most)return;let C=Math.sin(v*12.9898+l*78.233)*43758.5453,S=I.squares.array,M=I.count++*4;S[M]=v,S[M+1]=l,S[M+2]=C-Math.floor(C),S[M+3]=I.blades},x=new Map,b=(v,l)=>{let E=u(v,l),I=x.get(E);return I||x.set(E,I=new lt(new oe(v-.15,c(v,l)-.05,l-.15),new oe(v+Ot+.15,m(v,l)+.5,l+Ot+.15))),I},w={group:a,levels:r,material:d,on:!0,squares:0,update(v,l){if(a.visible=w.on&&v.position.y<24,!!a.visible){v.layers.enable(bi),v.updateMatrixWorld(),A.setFromProjectionMatrix(s.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse)),l.getDrawingBufferSize(h),d.uniforms.uPx.value=2/(v.projectionMatrix.elements[5]*h.y);for(let E of g)E.count=0;w.squares=$5(v.position,A.planes,r,c,m,y),B()}},cut(v){if(!(!v||!a.visible)){w.squares=0;for(let l of g){let E=l.squares.array,I=0;for(let C=0;C<l.count;C++){let S=C*4;v.hides(b(E[S],E[S+1]))||(I!==C&&E.copyWithin(I*4,S,S+4),I++)}l.count=I,w.squares+=I}B()}}};return w}var Z5=2.823529411764706,e4=2,t4=130,Sf=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function C2(e,o,n=0,t=65536){let{nb:r,cnt:a,pat:s,root:A,phase:h,pos:d,hf:p,col:f}=e,i=new Uint32Array(r+1),u=new Map,c=new Map;for(let w=0;w<r;w++)i[w+1]=i[w]+a[w];let m=w=>s[w]*16+a[w],g=(w,v)=>(w+512)*1024+v+512,B=w=>[A[w*3]*1,A[w*3+2]*.68];for(let w=0;w<r;w++)if(h[w]<o){let[v,l]=B(w),E=g(Math.floor(v/256),Math.floor(l/256)),I=u.get(E);I||u.set(E,I=[]),I.push(w),I=c.get(m(w)),I||c.set(m(w),I=[]),I.push(w)}let y=new Float32Array(r);for(let w=0;w<r;w++)if(h[w]<o){let v=255;for(let l=i[w];l<i[w+1];l++)v=Math.min(v,p[l*4]);y[w]=v*Z5}let x=(w,v,l)=>{let E=A[w*3+1]*.033,I=Math.floor(v/256),C=Math.floor(l/256),S=0,M=0;for(let Q=I-1;Q<=I+1;Q++)for(let z=C-1;z<=C+1;z++)for(let T of u.get(g(Q,z))||[]){if(y[T]>600)continue;let k=A[T*3]*1-v,D=A[T*3+2]*.68-l,R=1/(k*k+D*D+900);S+=R*(A[T*3+1]*.033-y[T]),M+=R}return M?E-S/M:0},b=0;for(let w=0;w<r;w++){if(h[w]<o||h[w]>=t)continue;let[v,l]=B(w),E=Sf(n+w),I=Sf(n+w+1540483477),C=E*6.283185307179586,S=380+380*I,M=v+S*Math.cos(C),Q=l+S*Math.sin(C),z=m(w),T=-1,k=1/0,D=Math.floor(M/256),R=Math.floor(Q/256),L=x(w,v,l);if(L>t4)continue;for(let J=0;J<=3&&(J-1)*256<k;J++)for(let X=D-J;X<=D+J;X++)for(let ne=R-J;ne<=R+J;ne++)if(Math.max(Math.abs(X-D),Math.abs(ne-R))===J)for(let K of u.get(g(X,ne))||[]){if(m(K)!==z)continue;let _=Math.hypot(A[K*3]*1-M,A[K*3+2]*.68-Q)+e4*Math.abs(y[K]-L);_<k&&(k=_,T=K)}if(T<0){let J=c.get(z);if(!J)continue;T=J[Math.floor(I*J.length)]}let P=(Sf(n+w+461845907)-.5)*.9,W=Math.cos(P),N=Math.sin(P),V=i[w]*4,H=i[T]*4,q=a[w]*4;for(let J=0;J<q;J+=4){let X=d[H+J],ne=d[H+J+2];d[V+J]=Math.round(W*X+N*ne),d[V+J+1]=d[H+J+1],d[V+J+2]=Math.round(W*ne-N*X),p[V+J]=p[H+J],f[V+J]=f[H+J],f[V+J+1]=f[H+J+1],f[V+J+2]=f[H+J+2]}b++}return b}var kf="ISOLA_meadow_codec",o4=843271497,Qf=11,lc=1<<Qf,S2=1<<23,fc=64,Rf=fc+88,n4=0,a4=1,r4=11,s4=12,i4=13,c4=14,l4=24,k2=32,T2=k2+128,D2=T2+64,z2=D2+48,M2=z2+8;var Q2=e=>e>>>1^-(e&1),f4=255/720,_2=8192,Tf=32768,A4=e=>{let o=Math.imul(e^e>>>16^1013904242,73244475);return o=Math.imul(o^o>>>15,739982445),o^=o>>>14,(o>>>8)%65535};function Ac(e,o,n){e[o]=n-.5,e[o+1]=n+.5}function dc(e,o,n,t){return Math.round((n-(e[o]+e[o+1])*.5)*t)}function uc(e,o,n,t,r){let a=dc(e,o,n,r),s=n-.5-a*t,A=n+.5-a*t,h=s>e[o]?s:e[o],d=A<e[o+1]?A:e[o+1];return h<d?(e[o]=h,e[o+1]=d,!0):(e[o]=s,e[o+1]=A,!1)}var u4=(e,o)=>e>>o&1&&e>>o+1===0;function Mf(e,o,n,t,r,a,s){let A=new Float64Array(2),h=!1;for(let d=0;d<n;d++){if(u4(s,d))continue;if(!h){Ac(A,0,e[(o+d)*4+t]),h=!0;continue}let p=e[(o+d)*4+t],f=dc(A,0,p,a),i=Math.round(f*r+A[0]),u=Math.round(f*r+A[1]);if(p!==i&&(p!==u||u===i)||!uc(A,0,p,r,a))return 0}return 1}function d4(e,o,n){let t=255;for(let a=0;a<n;a++)e[(o+a)*4]<t&&(t=e[(o+a)*4]);let r=0;for(let a=0;a<n;a++)e[(o+a)*4]===t&&(r|=1<<a);return r}function h4(e,o,n,t){let{nb:r,cnt:a,pat:s,root:A}=n,h=0,d=0,p=0;for(let i=0;i<r;i++){let u=a[i]=e.res(n4,8,a[i]);s[i]=e.res(a4+(u<9?u:9),0,s[i]),h=A[i*3]=e.res(r4,h,A[i*3]),d=A[i*3+1]=e.res(s4,d,A[i*3+1]),p=A[i*3+2]=e.res(i4,p,A[i*3+2])}let f=new Uint32Array(r+1);for(let i=0;i<r;i++)f[i+1]=f[i]+a[i];R2(e,n,t,f,!0),o&&R2(o,n,t,f,!1)}function R2(e,o,n,t,r){let{nb:a,cnt:s,pat:A,phase:h,pos:d,hf:p,col:f}=o,i=e.enc,u=n.w,c=n.cw,m=n.cs,g=[n.step[0],n.step[2],n.step[1]],B=g.map(C=>1/C),y=new Float64Array(24),x=new Float64Array(32),b=new Float64Array(6),w=new Float64Array(3),v=[];for(let C of Object.keys(u)){let S=new Float64Array(256);u[C].forEach((M,Q)=>{M&&M.forEach((z,T)=>z.forEach((k,D)=>{S[(Q*4+T)*8+D]=k}))}),v[C]=S}let l=128,E=128,I=128;for(let C=0;C<a;C++){if(h[C]<_2!==r)continue;let S=t[C],M=s[C],Q=A[C],z=Q===0&&M===8?0:1,T=v[Q],k=c[Q],D=e.res(c4+(M<9?M:9),3,i?d4(p,S,M):0),R=e.res(l4+z,5,i?Mf(d,S,M,0,g[0],B[0],D)|Mf(d,S,M,1,g[1],B[1],D)<<1|Mf(d,S,M,2,g[2],B[2],D)<<2:0),L=0,P=0,W=0,N=!1;for(let q=0;q<M;q++){let J=(S+q)*4,X=D>>q&1,ne=X&&D>>q+1===0,K=k2+(z*8+(q<7?q:7))*8;if(ne)d[J]=e.res(K+6,-L,d[J]),d[J+2]=e.res(K+6,-W,d[J+2]),d[J+1]=e.res(K+6,-P,d[J+1]);else{if(q===0)w[0]=0,w[1]=0,w[2]=0;else if(T){let te=y[0],j=y[1],O=y[2],U=q*32;for(let G=1;G<q;G++){let re=x[G*4],ie=x[G*4+1],ae=x[G*4+2],fe=T[U+G-1],Ae=T[U+8+G-1];te+=fe*re-Ae*ae,O+=fe*ae+Ae*re,j+=T[U+16+G-1]*ie+T[U+24+G-1]*x[G*4+3]}w[0]=te,w[1]=j,w[2]=O}else w[0]=y[(q-1)*3],w[1]=y[(q-1)*3+1],w[2]=y[(q-1)*3+2];for(let te=0;te<3;te++){let j=J+te;if(N&&R>>te&1){let O=g[te],U=e.res(K+3+te,dc(b,te*2,w[te],B[te]),i?dc(b,te*2,d[j],B[te]):0),G=U*O+b[te*2],re=U*O+b[te*2+1],ie=Math.round(G),ae=Math.round(re);if(ie===ae)d[j]=ie;else{let fe=(ie+.5-G)/(re-G),Ae=fe<0?0:fe>=1?7:Math.floor(fe*8);d[j]=ie+e.res(z2+Ae,0,d[j]-ie)}}else d[j]=e.res(K+te,Math.round(w[te]),d[j])}}let _=d[J],F=d[J+1],$=d[J+2];if(y[q*3]=_,y[q*3+1]=F,y[q*3+2]=$,q){let te=_-y[0],j=$-y[2];x[q*4]=te,x[q*4+1]=F-y[1],x[q*4+2]=j,x[q*4+3]=Math.sqrt(te*te+j*j)}X&&(L+=_,P+=F,W+=$),!ne&&(N?(R&1&&uc(b,0,_,g[0],B[0]),R&2&&uc(b,2,F,g[1],B[1]),R&4&&uc(b,4,$,g[2],B[2])):(Ac(b,0,_),Ac(b,2,F),Ac(b,4,$),N=!0))}let V=-1;for(let q=0;q<M;q++){let J=(S+q)*4,X=D>>q&1,ne=T2+(z*8+(q<7?q:7))*4,K;if(X&&V>=0)K=e.res(ne,V,p[J]);else{let _=-1,F=-1;for(let te=q-1;te>=0;te--){let j=p[(S+te)*4];if(j>0&&j<255){_=te;break}F<0&&(F=te)}let $=_>=0?1:2;if(_<0&&(_=F),_>=0){let te=Math.round(p[(S+_)*4]+f4*(y[q*3+1]-y[_*3+1]));te=te<0?0:te>255?255:te,K=e.res(ne+$,te,p[J])}else K=e.res(ne+3,0,p[J])}p[J]=K,X&&V<0&&(V=K)}let H=S*4;for(let q=0;q<M;q++){let J=(S+q)*4,X=z*8+(q<7?q:7),ne=D2+X*3,K=k&&k[q],_,F,$;if(q===0)_=E,F=l,$=I;else if(K){let re=f[H],ie=f[H+1],ae=f[H+2],fe=K[0],Ae=K[1],ye=K[2];F=re+fe[q-1],_=ie+Ae[q-1],$=ae+ye[q-1];for(let we=1;we<q;we++){let ve=H+we*4;F+=fe[we-1]*(f[ve]-re),_+=Ae[we-1]*(f[ve+1]-ie),$+=ye[we-1]*(f[ve+2]-ae)}}else F=f[J-4],_=f[J-3],$=f[J-2];let te=e.res(ne+1,Math.round(_),f[J+1]),j=te-_,O=m[X],U=e.res(ne,Math.round(F+O[0]*j),f[J]),G=e.res(ne+2,Math.round($+O[1]*j),f[J+2]);f[J]=U,f[J+1]=te,f[J+2]=G,q===0&&(l=U,E=te,I=G)}}}function L2(e){let o=0,n=()=>{let s=0,A=0,h;do h=e[o++],s+=(h&127)*2**A,A+=7;while(h&128);return s},t=new Uint32Array(M2*Rf),r=new Uint8Array(M2*lc),a=n();for(let s=0;s<a;s++){let A=n(),h=n(),d=0,p=0;for(let f=0;f<h;f++){d+=n();let i=n();t[A*Rf+d]=i|p<<16,r.fill(d,A*lc+p,A*lc+p+i),p+=i}}return{fc:t,lut:r}}var hc=class{constructor(o,n,t){this.enc=!1,this.fc=o.fc,this.lut=o.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=t,this.bp=0,this.acc=0,this.nacc=0}raw(o){for(;this.nacc<o;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<o)-1;return this.acc>>>=o,this.nacc-=o,n}res(o,n){let t=this.x,r=t&lc-1,a=this.lut[o<<Qf|r],s=this.fc[o*Rf+a];if(t=(s&65535)*(t>>>Qf)+r-(s>>>16),t<S2){let d=this.buf;do t=(t<<8|d[this.p++])>>>0;while(t<S2)}if(this.x=t,a<fc)return n+Q2(a);let A=a-fc,h=A>>2;return n+Q2(((4|A&3)<<h|this.raw(h))+fc-4)}};function F2(e){let o=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(o.buffer,o.byteOffset,o.byteLength);if(n.getUint32(0,!0)!==o4)throw new Error("meadow codec: not a packed meadow (or an older one)");let t=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(o.subarray(8,8+t)));return r.body=8+t,r}function m4(e,o){return{nb:e,nv:o,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(o*4),hf:new Uint8Array(o*4),col:new Uint8Array(o*4)}}function H2(e,o,n,t,r,a=!1){let s=m4(n.nb,n.nv);for(let A=0;A<n.nb;A++)s.phase[A]=A4(n.b0+A);return h4(new hc(e,t.rans,t.bits),r?new hc(e,r.rans,r.bits):null,s,o),a&&!r&&C2(s,_2,n.b0,a===!0?65536:a),p4(s)}var N2={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function p4(e){let{nb:o}=e,n=new Int16Array(o*4),t=new Uint16Array(o*2),r=new Uint8Array(o*4),a=new Uint8Array(o*4);for(let s=0;s<o;s++)n[s*4]=e.root[s*3],n[s*4+1]=e.root[s*3+1],n[s*4+2]=e.root[s*3+2],t[s*2]=e.phase[s],r[s*4]=e.cnt[s],a[s*4]=e.pat[s];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:t.buffer,count:r.buffer,pattern:a.buffer}}function Df(e,o,n,t){let r=o instanceof Uint8Array?o:new Uint8Array(o),a=e.body+e.tablesLength+t.a,s={rans:r.subarray(a,a+t.aRans),bits:r.subarray(a+t.aRans,a+t.aRans+t.aBits)},A=null;if(n){let h=n instanceof Uint8Array?n:new Uint8Array(n);A={rans:h.subarray(t.b,t.b+t.bRans),bits:h.subarray(t.b+t.bRans,t.b+t.bRans+t.bBits)}}return{a:s,b:A}}function zf(e,o){return(o instanceof Uint8Array?o:new Uint8Array(o)).subarray(e.body,e.body+e.tablesLength)}function g4(e){let o={},n=[];for(let[t,[r,a,s]]of Object.entries(N2)){let A=r*a,h=s==="b",d=new Uint8Array((h?e.nb:e.nv)*A);n.push({name:t,dst:d,stride:A,blade:h}),o[t]=d.buffer}return{views:o,put(t,r){let a=e.segments[t];for(let{name:s,dst:A,stride:h,blade:d}of n)A.set(new Uint8Array(r[s]),(d?a.b0:a.v0)*h)}}}var P2=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function v4(e,o,{workerUrl:n,workers:t=4,twins:r=!1}={}){let a=F2(e),s=a.segments,A=Math.min(s.length,t),h=g4(a),d=async()=>{let f=L2(zf(a,e));for(let[i,u]of s.entries()){await new Promise(g=>setTimeout(g,0));let{a:c,b:m}=Df(a,e,o,u);h.put(i,H2(f,a.params,u,c,m,r))}return{header:a,views:h.views}};if(!n||A<1||typeof Worker>"u")return d();let p=[];try{await new Promise((f,i)=>{let u=0,c=0,m=g=>{if(u>=s.length)return;let B=u++,{a:y,b:x}=Df(a,e,o,s[B]),b={i:B,seg:s[B],params:a.params,twins:r,a:P2(y),b:P2(x)};g.tables||(b.tables=zf(a,e).slice(),g.tables=!0),g.postMessage(b,[b.a.rans.buffer,b.a.bits.buffer,...b.b?[b.b.rans.buffer,b.b.bits.buffer]:[],...b.tables?[b.tables.buffer]:[]])};for(let g=0;g<A;g++){let B=new Worker(n,{type:"module"});B.onmessage=({data:y})=>{if(y.error){i(new Error("meadow worker: "+y.error));return}try{h.put(y.i,y.views)}catch(x){i(x);return}++c===s.length?f():m(B)},B.onerror=y=>i(y.error||new Error("meadow worker: "+(y.message||"failed to start"))),p.push(B),m(B)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),d()}finally{for(let f of p)f.terminate()}return{header:a,views:h.views}}var mc=class{constructor(o,n){this.name=kf,this.parser=o,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(o){let n=this.parser.json.bufferViews[o].extensions?.[kf];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(t=>{let r=performance.now();return v4(t,this.opts.rest,this.opts).then(a=>(this.ms=performance.now()-r,a))})),this.decoded.then(t=>t.views[n.stream])):null}};async function G2(e,o,n,t){let r=new Uint32Array(e.count+1),a=new Uint16Array(e.count),s=0;for(let A=0;A<e.count;A++){A&&!(A&16383)&&await t();let h=e.getX(A);r[A+1]=r[A]+h,a[A]=Math.round(o.getX(A)*65535),(!n||a[A]<32768||a[A]===65535)&&(s+=h)}return{fileStart:r,bph:a,capacity:s}}async function O2(e,o,n,t,r=!1){let a=e.position,s=e.color,A=e._height4;if(Object.keys(e).length!==3||!a?.normalized||!s?.normalized||!A?.normalized||a.itemSize!==3||s.itemSize!==3||A.itemSize!==4||a.data?.stride!==4||s.data?.stride!==4||a.offset||s.offset||A.isInterleavedBufferAttribute||a.count!==s.count||a.count!==A.count||!(a.array instanceof Int16Array&&s.array instanceof Uint8Array&&A.array instanceof Uint8Array))return null;let h=a.array,d=s.array,p=A.array,f=o.length-1,i=o[f],u=r||i===a.count,c=u?h:new Int16Array(3*i),m=u?d:new Uint8Array(4*i);function g(B,y){let x=3*o[B],b=4*o[B];for(let w=B;w<y;w++){let v=4*o[w+1];for(let l=4*n[w];b<v;l+=4)c[x++]=h[l],c[x++]=h[l+1],c[x++]=h[l+2],m[b++]=d[l],m[b++]=d[l+1],m[b++]=d[l+2],m[b++]=p[l]}}for(let B=0;B<f;B+=8192)B&&await t(),g(B,Math.min(B+8192,f));return{position:new Ie(c.subarray(0,3*i),3,!0),paint(B,y,x){let b=new rA(m.subarray(4*y,4*x),4);B.setAttribute("color",new Vn(b,3,0,!0)),B.setAttribute("_height4",new Vn(b,1,3,!0))}}}var x4=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let o=this.workerCreator();o.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=o}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,o){let n=this.workersResolve[e];if(n&&n(o),this.queue.length){let{resolve:t,msg:r,transfer:a}=this.queue.shift();this.workersResolve[e]=t,this.workers[e].postMessage(r,a)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,o){return new Promise(n=>{let t=this._getIdleWorker();t!==-1?(this._initWorker(t),this.workerStatus|=1<<t,this.workersResolve[t]=n,this.workers[t].postMessage(e,o)):this.queue.push({resolve:n,msg:e,transfer:o})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},y4=0,W2=2,w4=1,U2=2,E4=0,b4=1,B4=10,I4=0,K2=9,Y2=15,j2=16,J2=22,X2=37,$2=43,Z2=76,ep=83,tp=97,op=100,np=103,ap=109,rp=165,sp=166,C4=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},Bi=class{constructor(e,o,n,t){this._dataView=new DataView(e.buffer,e.byteOffset+o,n),this._littleEndian=t,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,o=0){let n=this._offset,t=0;for(;this._dataView.getUint8(this._offset)!==o&&t<e;)t++,this._offset++;return t<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,t)}},l8=new Uint8Array([0]),So=[171,75,84,88,32,50,48,187,13,10,26,10];function q2(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function S4(e){let o=new Uint8Array(e.buffer,e.byteOffset,So.length);if(o[0]!==So[0]||o[1]!==So[1]||o[2]!==So[2]||o[3]!==So[3]||o[4]!==So[4]||o[5]!==So[5]||o[6]!==So[6]||o[7]!==So[7]||o[8]!==So[8]||o[9]!==So[9]||o[10]!==So[10]||o[11]!==So[11])throw new Error("Missing KTX 2.0 identifier.");let n=new C4,t=17*Uint32Array.BYTES_PER_ELEMENT,r=new Bi(e,So.length,t,!0);n.vkFormat=r._nextUint32(),n.typeSize=r._nextUint32(),n.pixelWidth=r._nextUint32(),n.pixelHeight=r._nextUint32(),n.pixelDepth=r._nextUint32(),n.layerCount=r._nextUint32(),n.faceCount=r._nextUint32();let a=r._nextUint32();n.supercompressionScheme=r._nextUint32();let s=r._nextUint32(),A=r._nextUint32(),h=r._nextUint32(),d=r._nextUint32(),p=r._nextUint64(),f=r._nextUint64(),i=new Bi(e,So.length+t,3*a*8,!0);for(let D=0;D<a;D++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+i._nextUint64(),i._nextUint64()),uncompressedByteLength:i._nextUint64()});let u=new Bi(e,s,A,!0),c={vendorId:u._skip(4)._nextUint16(),descriptorType:u._nextUint16(),versionNumber:u._nextUint16(),descriptorBlockSize:u._nextUint16(),colorModel:u._nextUint8(),colorPrimaries:u._nextUint8(),transferFunction:u._nextUint8(),flags:u._nextUint8(),texelBlockDimension:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],bytesPlane:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],samples:[]},m=(c.descriptorBlockSize/4-6)/4;for(let D=0;D<m;D++){let R={bitOffset:u._nextUint16(),bitLength:u._nextUint8(),channelType:u._nextUint8(),samplePosition:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&R.channelType?(R.sampleLower=u._nextInt32(),R.sampleUpper=u._nextInt32()):(R.sampleLower=u._nextUint32(),R.sampleUpper=u._nextUint32()),c.samples[D]=R}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(c);let g=new Bi(e,h,d,!0);for(;g._offset<d;){let D=g._nextUint32(),R=g._scan(D),L=q2(R),P=g._scan(D-R.byteLength);n.keyValue[L]=L.match(/^ktx/i)?q2(P):P,g._offset%4&&g._skip(4-g._offset%4)}if(f<=0)return n;let B=new Bi(e,p,f,!0),y=B._nextUint16(),x=B._nextUint16(),b=B._nextUint32(),w=B._nextUint32(),v=B._nextUint32(),l=B._nextUint32(),E=[];for(let D=0;D<a;D++)E.push({imageFlags:B._nextUint32(),rgbSliceByteOffset:B._nextUint32(),rgbSliceByteLength:B._nextUint32(),alphaSliceByteOffset:B._nextUint32(),alphaSliceByteLength:B._nextUint32()});let I=p+B._offset,C=I+b,S=C+w,M=S+v,Q=new Uint8Array(e.buffer,e.byteOffset+I,b),z=new Uint8Array(e.buffer,e.byteOffset+C,w),T=new Uint8Array(e.buffer,e.byteOffset+S,v),k=new Uint8Array(e.buffer,e.byteOffset+M,l);return n.globalData={endpointCount:y,selectorCount:x,imageDescs:E,endpointsData:Q,selectorsData:z,tablesData:T,extendedData:k},n}var _f,ha,Of,Lf={env:{emscripten_notify_memory_growth:function(e){Of=new Uint8Array(ha.exports.memory.buffer)}}},M4=class{init(){return _f||(_f=typeof fetch<"u"?fetch("data:application/wasm;base64,"+V2).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,Lf)).then(this._init):WebAssembly.instantiate(Buffer.from(V2,"base64"),Lf).then(this._init),_f)}_init(e){ha=e.instance,Lf.env.emscripten_notify_memory_growth(0)}decode(e,o=0){if(!ha)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,t=ha.exports.malloc(n);Of.set(e,t),o=o||Number(ha.exports.ZSTD_findDecompressedSize(t,n));let r=ha.exports.malloc(o),a=ha.exports.ZSTD_decompress(r,o,t,n),s=Of.slice(r,r+a);return ha.exports.free(t),ha.exports.free(r),s}},V2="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",Ff=new WeakMap,Hf=0,Nf,hr=class Ii extends dA{constructor(o){super(o),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new x4,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(o){return this.transcoderPath=o,this}setWorkerLimit(o){return this.workerPool.setWorkerLimit(o),this}async detectSupportAsync(o){return this.workerConfig={astcSupported:await o.hasFeatureAsync("texture-compression-astc"),etc1Supported:await o.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await o.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await o.hasFeatureAsync("texture-compression-bc"),bptcSupported:await o.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await o.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(o){return o.isWebGPURenderer===!0?this.workerConfig={astcSupported:o.hasFeature("texture-compression-astc"),etc1Supported:o.hasFeature("texture-compression-etc1"),etc2Supported:o.hasFeature("texture-compression-etc2"),dxtSupported:o.hasFeature("texture-compression-bc"),bptcSupported:o.hasFeature("texture-compression-bptc"),pvrtcSupported:o.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:o.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:o.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:o.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:o.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:o.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:o.extensions.has("WEBGL_compressed_texture_pvrtc")||o.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let o=new $i(this.manager);o.setPath(this.transcoderPath),o.setWithCredentials(this.withCredentials);let n=o.loadAsync("basis_transcoder.js"),t=new $i(this.manager);t.setPath(this.transcoderPath),t.setResponseType("arraybuffer"),t.setWithCredentials(this.withCredentials);let r=t.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,r]).then(([a,s])=>{let A=Ii.BasisWorker.toString(),h=["/* constants */","let _EngineFormat = "+JSON.stringify(Ii.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(Ii.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(Ii.BasisFormat),"/* basis_transcoder.js */",a,"/* worker */",A.substring(A.indexOf("{")+1,A.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([h])),this.transcoderBinary=s,this.workerPool.setWorkerCreator(()=>{let d=new Worker(this.workerSourceURL),p=this.transcoderBinary.slice(0);return d.postMessage({type:"init",config:this.workerConfig,transcoderBinary:p},[p]),d})}),Hf>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Hf++}return this.transcoderPending}load(o,n,t,r){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let a=new $i(this.manager);a.setResponseType("arraybuffer"),a.setWithCredentials(this.withCredentials),a.load(o,s=>{if(Ff.has(s))return Ff.get(s).promise.then(n).catch(r);this._createTexture(s).then(A=>n?n(A):null).catch(r)},t,r)}_createTextureFrom(o,n){let{faces:t,width:r,height:a,format:s,type:A,error:h,dfdFlags:d}=o;if(A==="error")return Promise.reject(h);let p;if(n.faceCount===6)p=new AA(t,s,uo);else{let f=t[0].mipmaps;p=n.layerCount>1?new fA(f,r,a,n.layerCount,s,uo):new Vc(f,r,a,s,uo)}return p.minFilter=t[0].mipmaps.length===1?Ao:Ui,p.magFilter=Ao,p.generateMipmaps=!1,p.needsUpdate=!0,p.colorSpace=ip(n),p.premultiplyAlpha=!!(d&w4),p}async _createTexture(o,n={}){let t=S4(new Uint8Array(o));if(t.vkFormat!==I4)return R4(t);let r=n,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:o,taskConfig:r},[o])).then(s=>this._createTextureFrom(s.data,t));return Ff.set(o,{promise:a}),a}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Hf--,this}};hr.BasisFormat={ETC1S:0,UASTC_4x4:1};hr.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};hr.EngineFormat={RGBAFormat:No,RGBA_ASTC_4x4_Format:V1,RGBA_BPTC_Format:K1,RGBA_ETC2_EAC_Format:q1,RGBA_PVRTC_4BPPV1_Format:O1,RGBA_S3TC_DXT5_Format:P1,RGB_ETC1_Format:W1,RGB_ETC2_Format:U1,RGB_PVRTC_4BPPV1_Format:G1,RGBA_S3TC_DXT1_Format:N1};hr.BasisWorker=function(){let e,o,n,t=_EngineFormat,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(c){let m=c.data;switch(m.type){case"init":e=m.config,s(m.transcoderBinary);break;case"transcode":o.then(()=>{try{let{faces:g,buffers:B,width:y,height:x,hasAlpha:b,format:w,dfdFlags:v}=A(m.buffer);self.postMessage({type:"transcode",id:m.id,faces:g,width:y,height:x,hasAlpha:b,format:w,dfdFlags:v},B)}catch(g){console.error(g),self.postMessage({type:"error",id:m.id,error:g.message})}});break}});function s(c){o=new Promise(m=>{n={wasmBinary:c,onRuntimeInitialized:m},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function A(c){let m=new n.KTX2File(new Uint8Array(c));function g(){m.close(),m.delete()}if(!m.isValid())throw g(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let B=m.isUASTC()?a.UASTC_4x4:a.ETC1S,y=m.getWidth(),x=m.getHeight(),b=m.getLayers()||1,w=m.getLevels(),v=m.getFaces(),l=m.getHasAlpha(),E=m.getDFDFlags(),{transcoderFormat:I,engineFormat:C}=f(B,y,x,l);if(!y||!x||!w)throw g(),new Error("THREE.KTX2Loader:	Invalid texture");if(!m.startTranscoding())throw g(),new Error("THREE.KTX2Loader: .startTranscoding failed");let S=[],M=[];for(let Q=0;Q<v;Q++){let z=[];for(let T=0;T<w;T++){let k=[],D,R;for(let P=0;P<b;P++){let W=m.getImageLevelInfo(T,P,Q);Q===0&&T===0&&P===0&&(W.origWidth%4!==0||W.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),w>1?(D=W.origWidth,R=W.origHeight):(D=W.width,R=W.height);let N=new Uint8Array(m.getImageTranscodedSizeInBytes(T,P,0,I));if(!m.transcodeImage(N,T,P,Q,I,0,-1,-1))throw g(),new Error("THREE.KTX2Loader: .transcodeImage failed.");k.push(N)}let L=u(k);z.push({data:L,width:D,height:R}),M.push(L.buffer)}S.push({mipmaps:z,width:y,height:x,format:C})}return g(),{faces:S,buffers:M,width:y,height:x,hasAlpha:l,format:C,dfdFlags:E}}let h=[{if:"astcSupported",basisFormat:[a.UASTC_4x4],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[t.RGBA_ASTC_4x4_Format,t.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[t.RGBA_BPTC_Format,t.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.BC1,r.BC3],engineFormat:[t.RGBA_S3TC_DXT1_Format,t.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[t.RGB_ETC2_Format,t.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.ETC1],engineFormat:[t.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[t.RGB_PVRTC_4BPPV1_Format,t.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],d=h.sort(function(c,m){return c.priorityETC1S-m.priorityETC1S}),p=h.sort(function(c,m){return c.priorityUASTC-m.priorityUASTC});function f(c,m,g,B){let y,x,b=c===a.ETC1S?d:p;for(let w=0;w<b.length;w++){let v=b[w];if(e[v.if]&&v.basisFormat.includes(c)&&!(B&&v.transcoderFormat.length<2)&&!(v.needsPowerOfTwo&&!(i(m)&&i(g))))return y=v.transcoderFormat[B?1:0],x=v.engineFormat[B?1:0],{transcoderFormat:y,engineFormat:x}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),y=r.RGBA32,x=t.RGBAFormat,{transcoderFormat:y,engineFormat:x}}function i(c){return c<=2?!0:(c&c-1)===0&&c!==0}function u(c){if(c.length===1)return c[0];let m=0;for(let y=0;y<c.length;y++){let x=c[y];m+=x.byteLength}let g=new Uint8Array(m),B=0;for(let y=0;y<c.length;y++){let x=c[y];g.set(x,B),B+=x.byteLength}return g}};var Q4=new Set([No,Sn,Sr]),Pf={[ap]:No,[tp]:No,[X2]:No,[$2]:No,[np]:Sn,[ep]:Sn,[j2]:Sn,[J2]:Sn,[op]:Sr,[Z2]:Sr,[Y2]:Sr,[K2]:Sr,[sp]:Wc,[rp]:Wc},Gf={[ap]:Va,[tp]:Ho,[X2]:uo,[$2]:uo,[np]:Va,[ep]:Ho,[j2]:uo,[J2]:uo,[op]:Va,[Z2]:Ho,[Y2]:uo,[K2]:uo,[sp]:uo,[rp]:uo};async function R4(e){let{vkFormat:o}=e;if(Pf[o]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===W2&&(Nf||(Nf=new Promise(async a=>{let s=new M4;await s.init(),a(s)})),n=await Nf);let t=[];for(let a=0;a<e.levels.length;a++){let s=Math.max(1,e.pixelWidth>>a),A=Math.max(1,e.pixelHeight>>a),h=e.pixelDepth?Math.max(1,e.pixelDepth>>a):0,d=e.levels[a],p;if(e.supercompressionScheme===y4)p=d.levelData;else if(e.supercompressionScheme===W2)p=n.decode(d.levelData,d.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;Gf[o]===Va?f=new Float32Array(p.buffer,p.byteOffset,p.byteLength/Float32Array.BYTES_PER_ELEMENT):Gf[o]===Ho?f=new Uint16Array(p.buffer,p.byteOffset,p.byteLength/Uint16Array.BYTES_PER_ELEMENT):f=p,t.push({data:f,width:s,height:A,depth:h})}let r;if(Q4.has(Pf[o]))r=e.pixelDepth===0?new Jo(t[0].data,e.pixelWidth,e.pixelHeight):new $1(t[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");r=new Vc(t,e.pixelWidth,e.pixelHeight)}return r.mipmaps=t,r.type=Gf[o],r.format=Pf[o],r.colorSpace=ip(e),r.needsUpdate=!0,Promise.resolve(r)}function ip(e){let o=e.dataFormatDescriptor[0];return o.colorPrimaries===b4?o.transferFunction===U2?ko:Y1:o.colorPrimaries===B4?o.transferFunction===U2?j1:J1:o.colorPrimaries===E4?Uc:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${o.colorPrimaries}"`),Uc)}var Ga=e=>+(e/1048576).toFixed(1),pc="isola-visit";function cp(e){let o=e.isInterleavedBufferAttribute?e.data:e;return o.array?o.array.BYTES_PER_ELEMENT:o.userData&&o.userData.bpe||(e.normalized?2:4)}function k4(e){let o=new Set,n=0,t={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let a=r.geometry,s=0;for(let h of Object.values(a.attributes)){let d=h.isInterleavedBufferAttribute?h.data:h;o.has(d)||(o.add(d),s+=(h.isInterleavedBufferAttribute?d.stride*d.count:h.count*h.itemSize)*cp(h))}a.index&&!o.has(a.index)&&(o.add(a.index),s+=a.index.count*cp(a.index)),n+=s;let A=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";t[A]=(t[A]||0)+s}),{bytes:n,by:t}}function T4(e,o=[]){let n=new Set,t=0,r=[],a=s=>{if(!s||!s.isTexture||s.isRenderTargetTexture||n.has(s)||!s.image)return;n.add(s);let A=s.image,h=A.width||0,d=A.height||0;if(!h||!d)return;let p=h*d*(s.isCompressedTexture?1:4)*(s.generateMipmaps||s.isCompressedTexture&&s.mipmaps&&s.mipmaps.length>1?4/3:1);t+=p,r.push({name:s.name||(A.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:h,h:d,mb:Ga(p)})};e.traverse(s=>{let A=s.material?[].concat(s.material):[];for(let h of A){for(let d of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])a(h[d]);if(h.uniforms)for(let d of Object.values(h.uniforms))a(d&&d.value)}});for(let s of o)a(s);return r.sort((s,A)=>A.mb-s.mb),{bytes:t,list:r}}function lp(e){let{renderer:o,scene:n}=e,t=[],r=!1,a=null;try{let p=localStorage.getItem(pc);(p==="loading"||p==="ready")&&(a="died while "+p),localStorage.setItem(pc,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(pc,"left")}catch{}});let s=null,A=-1e9,h=(p=!0)=>{let f=performance.now();(p||!s||f-A>1e4)&&(s={geo:k4(n),tex:T4(n,e.extraTextures||[])},A=f);let{geo:i,tex:u}=s,c=(e.targets?e.targets():[]).map(v=>({...v,mb:Ga(v.w*v.h*v.bpp)})),m=+c.reduce((v,l)=>v+l.mb,0).toFixed(1),g=t.slice().sort((v,l)=>v-l),B=g.length?{median:+g[g.length>>1].toFixed(1),p90:+g[Math.floor(g.length*.9)].toFixed(1),n:g.length}:null,y=performance.memory?Ga(performance.memory.usedJSHeapSize):null,x=e.load?e.load():{},b=v=>x[v]===void 0?null:Math.round(x[v]-x.t0),w=o.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+o.getPixelRatio().toFixed(2),canvas:[w.width,w.height],css:[innerWidth,innerHeight],geometryMB:Ga(i.bytes),geometryBy:Object.fromEntries(Object.entries(i.by).sort((v,l)=>l[1]-v[1]).slice(0,12).map(([v,l])=>[v,Ga(l)])),texturesMB:Ga(u.bytes),textures:u.list.slice(0,12),targetsMB:m,targets:c,totalMB:+(Ga(i.bytes)+Ga(u.bytes)+m+(y||0)).toFixed(0),heapMB:y,frame:B,programs:(o.info.programs||[]).length,load:{fetched:b("fetched"),parsed:b("parsed"),meadow:b("meadow"),visited:b("visited"),ready:b("ready"),meadowFetched:b("meadowFetched"),meadowReady:b("meadowReady")},ready:r,lastVisit:a}};window.STATS=()=>h(!0);let d=null;if(e.overlay){d=document.createElement("pre"),d.id="stats",d.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(d);let p=()=>{let f=h(!1),i=f.tier||{};d.textContent=[`${f.build}  ${i.memory?"phone tier":"desktop tier"}${i.touch?" touch":""}  dpr ${f.dpr}  ${f.canvas[0]}x${f.canvas[1]}`,`gpu  geo ${f.geometryMB} + tex ${f.texturesMB} + targets ${f.targetsMB}${f.heapMB!=null?" + heap "+f.heapMB:""} = ${f.totalMB} MB`,`frame ${f.frame?f.frame.median+" ms (p90 "+f.frame.p90+")":"-"}  programs ${f.programs}${i.applied&&i.applied.length?"  ladder "+JSON.stringify(i.applied):""}`,`load  fetch ${f.load.fetched}  parse ${f.load.parsed}  build ${f.load.visited}  ready ${f.load.ready} ms  meadow ${f.load.meadowReady} ms`,f.lastVisit?`last visit: ${f.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(p,1e3),setTimeout(p,100)}return{frame(p){p>0&&p<500&&(t.push(p),t.length>240&&t.shift())},ready(){r=!0;try{localStorage.setItem(pc,"ready")}catch{}},snapshot:h}}function fp({camera:e,grid:o,eye:n=1.8,pad:t=1.3}){let r={grid:o,boxes:[],lines:[],trunk:null,eye:n,pad:t};function a(u){let m=u.geometry.attributes.position;u.updateWorldMatrix(!0,!1);let g=new oe,B=new lt().setFromObject(u),y={N:112,x0:B.min.x,z0:B.min.z,cw:(B.max.x-B.min.x)/112,ch:(B.max.z-B.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let x=0;x<m.count;x++){g.fromBufferAttribute(m,x).applyMatrix4(u.matrixWorld);let b=Math.min(111,Math.max(0,Math.floor((g.x-y.x0)/y.cw))),v=Math.min(111,Math.max(0,Math.floor((g.z-y.z0)/y.ch)))*112+b;g.y>y.h[v]&&(y.h[v]=g.y)}for(let x=0;x<6;x++){let b=y.h.slice();for(let w=0;w<112;w++)for(let v=0;v<112;v++){let l=w*112+v;if(b[l]>-1e8)continue;let E=-1e9;for(let[I,C]of[[1,0],[-1,0],[0,1],[0,-1]]){let S=v+I,M=w+C;if(S<0||M<0||S>=112||M>=112)continue;let Q=b[M*112+S];Q>E&&(E=Q)}E>-1e8&&(y.h[l]=E)}}for(let x=0;x<12544;x++)y.h[x]<-1e8&&(y.h[x]=0);r.grid=y}function s(u,c){let m=r.grid;if(!m)return 0;let g=(u-m.x0)/m.cw-.5,B=(c-m.z0)/m.ch-.5;if(g<-1||B<-1||g>m.N||B>m.N)return 0;let y=Math.min(m.N-2,Math.max(0,Math.floor(g))),x=Math.min(m.N-2,Math.max(0,Math.floor(B))),b=Math.min(1,Math.max(0,g-y)),w=Math.min(1,Math.max(0,B-x)),v=m.h,l=m.N,E=v[x*l+y]*(1-b)+v[x*l+y+1]*b,I=v[(x+1)*l+y]*(1-b)+v[(x+1)*l+y+1]*b;return E*(1-w)+I*w}let A=new oe,h=new oe;function d(u,c,m){u.updateWorldMatrix(!0,!1),u.geometry.computeBoundingBox();let g=new oe;u.matrixWorld.decompose(new oe,new Xt,g);let B=u.geometry.boundingBox.clone();B.min.x-=c/g.x,B.max.x+=c/g.x,B.min.y-=c/g.y,B.max.y+=c/g.y,B.min.z-=c/g.z,B.max.z+=c/g.z,r.boxes.push({mat:u.matrixWorld.clone(),inv:u.matrixWorld.clone().invert(),bb:B,tag:m})}function p(u,c){u.updateWorldMatrix(!0,!1);let m=u.geometry.attributes.position,g=new oe,B=[],y=0,x=0,b=-1e9;for(let Q=0;Q<m.count;Q+=Math.max(1,Math.floor(m.count/2e3)))g.fromBufferAttribute(m,Q).applyMatrix4(u.matrixWorld),B.push([g.x,g.z]),y+=g.x,x+=g.z,b=Math.max(b,g.y);y/=B.length,x/=B.length;let w=0,v=0,l=0;for(let[Q,z]of B)w+=(Q-y)**2,v+=(Q-y)*(z-x),l+=(z-x)**2;let E=.5*Math.atan2(2*v,w-l),I=Math.cos(E),C=Math.sin(E),S=1e9,M=-1e9;for(let[Q,z]of B){let T=(Q-y)*I+(z-x)*C;S=Math.min(S,T),M=Math.max(M,T)}r.lines.push({ax:y+I*S,az:x+C*S,bx:y+I*M,bz:x+C*M,r:c,top:b+c})}function f(u,c){let m=u.dot(c);m<0&&u.addScaledVector(c,-m)}function i(u){let c=e.position;for(let B of r.boxes){if(A.copy(c).applyMatrix4(B.inv),!B.bb.containsPoint(A))continue;let y=[A.x-B.bb.min.x,B.bb.max.x-A.x,1/0,B.bb.max.y-A.y,A.z-B.bb.min.z,B.bb.max.z-A.z],x=0;for(let b=1;b<6;b++)y[b]<y[x]&&(x=b);x===0?A.x=B.bb.min.x:x===1?A.x=B.bb.max.x:x===3?A.y=B.bb.max.y:x===4?A.z=B.bb.min.z:A.z=B.bb.max.z,c.copy(A.applyMatrix4(B.mat)),u&&(h.set(x===0?-1:x===1?1:0,x===3?1:0,x===4?-1:x===5?1:0).transformDirection(B.mat),f(u,h))}for(let B of r.lines){if(c.y>B.top)continue;let y=B.bx-B.ax,x=B.bz-B.az,b=y*y+x*x||1,w=Math.min(1,Math.max(0,((c.x-B.ax)*y+(c.z-B.az)*x)/b)),v=c.x-(B.ax+w*y),l=c.z-(B.az+w*x),E=Math.hypot(v,l);if(E<B.r){let I=B.r/Math.max(E,1e-4);c.x=B.ax+w*y+v*I,c.z=B.az+w*x+l*I,u&&E>1e-4&&f(u,h.set(v/E,0,l/E))}}let m=r.trunk;if(m&&c.y<m.top){let B=c.x-m.x,y=c.z-m.z,x=Math.hypot(B,y);if(x<m.r){let b=m.r/Math.max(x,1e-4);c.x=m.x+B*b,c.z=m.z+y*b,u&&x>1e-4&&f(u,h.set(B/x,0,y/x))}}let g=Math.max(1.2,s(c.x,c.z)+r.eye);c.y<g&&(c.y=g,u&&u.y<0&&(u.y=0))}return{COLLIDE:r,groundY:s,registerBox:d,registerLine:p,buildGroundGrid:a,collideCamera:i}}function Ap({camera:e,controls:o,canvas:n,hud:t,stickEl:r,turnEl:a,collideCamera:s,fov0:A,touchFirst:h,onHeroKey:d,groundY:p=null,locked:f=()=>!1}){let i=t,u=0,c={on:!0,vel:new oe,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:A};function m(){let R=new oe;e.getWorldDirection(R),c.pitch=Math.asin(kt.clamp(R.y,-1,1)),c.yaw=Math.atan2(-R.x,-R.z),c.roll=0,c.vel.set(0,0,0),c.lookX=c.lookY=0}let g={f:0,r:0},B=!1;function y(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),B=!0,i.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let x=R=>{R.pointerId===c.dragId&&(c.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",R=>{if(!(f()||!c.on||R.button>1)&&(R.pointerType==="touch"&&y(),!c.drag)){c.drag=!0,c.dragId=R.pointerId,c.lastX=R.clientX,c.lastY=R.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(R.pointerId)}catch{}}}),addEventListener("pointermove",R=>{if(f()||!c.on||!c.drag||R.pointerId!==c.dragId)return;let L=R.pointerType==="touch"?.003:.0016,P=W=>Math.max(-150,Math.min(150,W));c.lookX-=P(R.clientX-c.lastX)*L,c.lookY-=P(R.clientY-c.lastY)*L,c.lastX=R.clientX,c.lastY=R.clientY}),addEventListener("pointerup",x),addEventListener("pointercancel",x),n.addEventListener("lostpointercapture",x),n.addEventListener("contextmenu",R=>{R.preventDefault(),c.drag&&x({pointerId:c.dragId})});let b=r.querySelector(".knob"),w={id:-1,cx:0,cy:0,R:40};function v(R){let L=R.clientX-w.cx,P=R.clientY-w.cy,W=Math.hypot(L,P),N=Math.min(W/w.R,1),V=W>0?L/W:0,H=W>0?P/W:0,q=N<.12?0:(N-.12)/.88;g.r=V*q,g.f=-H*q,b.style.transform=`translate(${(V*N*w.R).toFixed(1)}px, ${(H*N*w.R).toFixed(1)}px)`}function l(R){R&&R.pointerId!==w.id||(w.id=-1,g.f=g.r=0,r.classList.remove("live"),b.style.transform="")}r.addEventListener("pointerdown",R=>{if(f()||w.id>=0)return;y();let L=r.getBoundingClientRect();w.cx=L.left+L.width/2,w.cy=L.top+L.height/2,w.id=R.pointerId,r.classList.add("live");try{r.setPointerCapture(R.pointerId)}catch{}v(R),R.preventDefault()}),r.addEventListener("pointermove",R=>{R.pointerId===w.id&&v(R)}),r.addEventListener("pointerup",l),r.addEventListener("pointercancel",l),r.addEventListener("lostpointercapture",l),h&&y();function E(R){if(f())return;let P=R>0&&Math.abs(c.lookX)+Math.abs(c.lookY)<1e-7&&!D()?1:1-Math.exp(-R*14),W=c.lookX*P,N=c.lookY*P;c.lookX-=W,c.lookY-=N,c.yaw+=W,c.pitch=kt.clamp(c.pitch+N,-1.25,1.25);let V=c.yaw,H=c.pitch,q=Math.cos(H),J=c.ground&&c.ground.update(e.position,R),X=!!(J&&J.walk),ne=X?Q.set(-Math.sin(V),0,-Math.cos(V)):Q.set(-Math.sin(V)*q,Math.sin(H),-Math.cos(V)*q),K=z.set(Math.cos(V),0,-Math.sin(V)),_=T.set(0,0,0);S.w&&_.add(ne),S.s&&_.sub(ne),S.d&&_.add(K),S.a&&_.sub(K),(g.f||g.r)&&_.addScaledVector(ne,g.f).addScaledVector(K,g.r);let F=_.lengthSq()>0,$=p?p(e.position.x,e.position.z):0,te=$>.15?1-Math.min(1,Math.max(0,(e.position.y-$-6)/14)):0,j=J?J.speed:18,O=j+(Math.min(j,9)-j)*te;if(F){let G=_.length();_.multiplyScalar(O*Math.min(G,1)/G)}let U=F?4:6;if(F&&(u+=R,u>=.65&&i.classList.add("used")),c.vel.lerp(_,1-Math.exp(-R*U)),!F&&c.vel.lengthSq()<1e-4&&c.vel.set(0,0,0),e.position.addScaledVector(c.vel,R),X)c.ground.constrain(e.position,c.vel,R);else{e.position.y<1.2&&(e.position.y=1.2,c.vel.y<0&&(c.vel.y=0));let G=e.position.x-14.5,re=e.position.z,ie=Math.hypot(G,re);ie>300&&(e.position.x=14.5+G*300/ie,e.position.z=re*300/ie)}c.roll=0,e.rotation.set(H,V,0,"YXZ"),X||s(c.vel),o.target.copy(e.position).addScaledVector(ne,60)}let I=new Set(["w","a","s","d"]);function C(R){return R instanceof Element&&!!R.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",R=>{if(f()||R.repeat||R.isComposing||R.metaKey||R.ctrlKey||R.altKey||C(R.target))return;let L=R.key.toLowerCase();if(L==="h"){c.ground?.guiding||d();return}I.has(L)&&(S[L]=!0,i.querySelector(`[data-key="${L}"]`).classList.add("held"),R.preventDefault())}),addEventListener("keyup",R=>{let L=R.key.toLowerCase();I.has(L)&&(S[L]=!1,i.querySelector(`[data-key="${L}"]`).classList.remove("held"))});let S={w:!1,a:!1,s:!1,d:!1};function M(){for(let R in S)S[R]=!1;i.querySelectorAll(".held").forEach(R=>R.classList.remove("held")),c.drag=!1,document.body.classList.remove("dragging"),c.lookX=c.lookY=0,c.vel.set(0,0,0),l()}addEventListener("blur",M),addEventListener("focusin",R=>{C(R.target)&&M()}),addEventListener("visibilitychange",()=>{document.hidden&&M()});let Q=new oe,z=new oe,T=new oe;function k(R){if(f()||!(S.w||S.a||S.s||S.d)||(e.getWorldDirection(Q),Q.y=0,Q.lengthSq()<1e-6))return;Q.normalize(),z.set(-Q.z,0,Q.x);let L=Math.max(o.getDistance(),8)*.2*R;T.set(0,0,0),S.w&&T.addScaledVector(Q,L),S.s&&T.addScaledVector(Q,-L),S.d&&T.addScaledVector(z,L),S.a&&T.addScaledVector(z,-L),e.position.add(T),o.target.add(T);let P=o.target.x-14.5,W=o.target.z,N=Math.hypot(P,W);if(N>260){let V=260/N,H=new oe(P*(V-1),0,W*(V-1));o.target.add(H),e.position.add(H)}}function D(){return S.w||S.a||S.s||S.d||!!(g.f||g.r)||c.drag||c.vel.lengthSq()>1e-4||Math.abs(c.lookX)+Math.abs(c.lookY)>1e-4}return{FLY:c,MOVE:g,KEYS:S,syncFromCamera:m,fly:E,walk:k,releaseMovement:M,enableTouch:y,active:D,get touchActive(){return B}}}function up({renderer:e,q:o,touchFirst:n,dev:t,knobs:r,mirrorTarget:a,onDprChange:s,light:A=!1,hooks:h={}}){let d=n||o.get("tier")==="phone"||A;d&&(r.shadow=2048),t&&o.get("shadow")&&(r.shadow=+o.get("shadow"));let p=T=>Math.min(T,A?1:d?1.5:2),f=p(devicePixelRatio),i=()=>o.get("dpr")?Math.max(.5,Math.min(+o.get("dpr")||f,f)):f,u=i(),c=d?2e6:42e5,m=T=>{let k=innerWidth*innerHeight*T*T;return k>c?T*Math.sqrt(c/k):T},g={on:!o.has("capture")&&o.get("tier")!=="full"&&!o.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:d?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},B=1/0;function y(){e.setDrawingBufferSize(innerWidth,innerHeight,m(u)),s()}function x(T){u=T,y()}let b,w=!1;function v(){clearTimeout(b),w=!1,b=setTimeout(()=>{w=innerWidth>0&&innerHeight>0},100)}function l(){return w?(w=!1,y(),!0):!1}function E(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{f=p(devicePixelRatio),u=Math.min(i(),B),v(),E()},{once:!0})}E();function I(T){let k=[];if(T.dpr!==void 0){if(T.dpr>=u)return null;let D=B;B=T.dpr,x(Math.min(u,B)),k.push(()=>{B=D,x(Math.min(i(),B))})}if(T.mirror){let D=a();if(!D)return null;let R=D.width;D.setSize(T.mirror,T.mirror),k.push(()=>D.setSize(R,R))}if(T.shadow){let D=r.shadow;r.shadow=Math.min(r.shadow||4096,T.shadow),k.push(()=>{r.shadow=D})}if(T.mirrorHalf){let D=r.mirrorHalf;r.mirrorHalf=!0,k.push(()=>{r.mirrorHalf=D})}if(T.shadowHold){let D=r.shadowHold;r.shadowHold=!0,k.push(()=>{r.shadowHold=D})}if(T.kuwHalf&&h.kuwHalf){let D=h.kuwHalf(!0);k.push(()=>h.kuwHalf(D))}if(T.samples!==void 0&&h.samples){let D=h.samples(T.samples);k.push(()=>h.samples(D))}if(T.bladeNear!==void 0&&h.bladeNear){let D=h.bladeNear(T.bladeNear);k.push(()=>h.bladeNear(D))}return g.applied.push(T),console.info("tier: "+JSON.stringify(T)+" (late frames)"),()=>{for(let D of k)D();g.applied.splice(g.applied.lastIndexOf(T),1),console.info("tier: back from "+JSON.stringify(T))}}let C=2e3,S=1e4;function M(T){return T.sort((k,D)=>k-D),T[Math.floor(T.length*.1)]}if(g.on&&typeof requestAnimationFrame=="function"){let T=[],k=0,D=performance.now(),R=L=>{let P=L-D;D=L,P>0&&P<200&&(T.push(P),k+=P),k>=C&&T.length>=30&&(g.period=Math.min(g.period,M(T)),T.length=0,k=0),!g.readyAt&&performance.now()-g.t0<6e4&&requestAnimationFrame(R)};requestAnimationFrame(L=>{D=L,requestAnimationFrame(R)})}function Q(T,k,D=20){if(T>=200||(g.dts.push(T),g.span+=T,g.span<C||g.dts.length<30))return;let R=g.dts;g.dts=[],g.span=0,g.period=Math.min(g.period,M(R));let L=Math.max(1.5*g.period,D),P=0;for(let N of R)N>L&&P++;if(g.late=P/R.length,g.late>.2){if(g.calm=0,k-g.lastDown<4e3&&g.lastStepUp<g.lastDown)return;for(;g.step<g.ladder.length;){let N=g.step++,V=I(g.ladder[N]);if(V){g.undo.push({i:N,undo:V}),g.lastDown=k;break}}return}g.calm=g.late<.02?g.calm+C:0;let W=g.undo[g.undo.length-1];g.calm<S||!W||(g.ups[W.i]||0)>=2||(g.undo.pop(),W.undo(),g.step=W.i,g.ups[W.i]=(g.ups[W.i]||0)+1,g.calm=0,g.lastStepUp=k)}return{memory:d,light:A,TIER:g,get dpr(){return u},fitDpr:m,applyDpr:x,tierApply:I,tierStep:Q,wholeLadder:()=>{for(let T of g.ladder)I(T);g.step=g.ladder.length},requestResize:v,resizeForFrame:l,get resizePending(){return w}}}function Wf(e,o){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(o,n)}function dp(e){let n=new Uint8Array(131072),t=30263;function r(f,i){let u=new Float32Array(f*i);for(let c=0;c<u.length;c++)t=Math.imul(t,1664525)+1013904223>>>0,u[c]=t/4294967296-.5;return(c,m)=>{let g=c*f/256,B=m*i/256,y=Math.floor(g),x=Math.floor(B),b=g-y,w=B-x,v=l=>u[l*f+y]*(1-b)+u[l*f+(y+1)%f]*b;return v(x)*(1-w)+v((x+1)%i)*w}}let a=r(256,256),s=r(108,132),A=r(36,95),h=r(21,18),d=f=>Math.min(255,Math.max(0,Math.round(127.5+255*f)));for(let f=0;f<256;f++)for(let i=0;i<256;i++){let u=2*(f*256+i),c=A(i,f);n[u]=d(.54*a(i,f)+.67*s(i,f)+.38*c),n[u+1]=d(1.08*h(i,f)+.46*c)}let p=new e.DataTexture(n,256,256,e.RGFormat);return p.wrapS=p.wrapT=e.RepeatWrapping,p.minFilter=p.magFilter=e.LinearFilter,p.needsUpdate=!0,p}function hp({renderer:e,samples:o,halfKuwahara:n=!1}){let t=new ba(2,2,{minFilter:Ao,magFilter:Ao,colorSpace:ko,samples:o});t.depthTexture=new Yi(2,2),t.depthTexture.type=H1;let r=new kr,a=new oA(-1,1,1,-1,0,1),s=new Tt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:dp(Ve)},tDiffuse:{value:t.texture},tDepth:{value:t.depthTexture},tBox:{value:null},uRes:{value:new De(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
      void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D tDiffuse;
      uniform sampler2D tDepth, tPaper;
      uniform sampler2D tBox;
      uniform vec2 uRes;
      uniform float uRadius;
      uniform float uGrain;
      uniform float uMix;
      uniform float uEdge;
      uniform float uSat;
      uniform float uCel;
      uniform float uSepia;
      uniform float uTime;
      uniform float uNear;
      uniform float uFar;
      float luma(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
      void main(){
        vec2 px = 1.0 / uRes;



        ivec2 at = ivec2(gl_FragCoord.xy), last = ivec2(uRes) - 1;
        vec3 raw = texelFetch(tDiffuse,min(at,last),0).rgb;
        float dz=texelFetch(tDepth,min(at,last),0).r;
        float zLin=uNear*uFar/(uFar-dz*(uFar-uNear));
        if (zLin >= 2100.) {
          gl_FragColor = vec4(raw, 1.0);
          #include <colorspace_fragment>
          return;
        }
        #if FAST


        vec2 two = 2. * px;
        vec4 b0 = texture2D(tBox, vUv - two), b1 = texture2D(tBox, vUv + vec2(two.x, -two.y)), b2 = texture2D(tBox, vUv + vec2(-two.x, two.y)), b3 = texture2D(tBox, vUv + two);
        vec3 d0 = raw - b0.rgb, d1 = raw - b1.rgb, d2 = raw - b2.rgb, d3 = raw - b3.rgb;


        vec4 w = .0015 / (.0015 + vec4(b0.a, b1.a, b2.a, b3.a) + .62 * vec4(dot(d0,d0), dot(d1,d1), dot(d2,d2), dot(d3,d3)));
        w *= w;
        vec3 wash = (b0.rgb * w.x + b1.rgb * w.y + b2.rgb * w.z + b3.rgb * w.w) / max(w.x + w.y + w.z + w.w, 1e-10);
        #else
        float r = uRadius;
        vec3 mean[4]; vec3 sq[4]; float vr[4];
        for (int k = 0; k < 4; k++){ mean[k] = vec3(0.0); sq[k] = vec3(0.0); vr[k] = 0.0; }
        vec2 off[4];
        off[0] = vec2(-r, -r); off[1] = vec2(0.0, -r);
        off[2] = vec2(-r, 0.0); off[3] = vec2(0.0, 0.0);
        float n = (r + 1.0) * (r + 1.0);
        if (uMix > .001) {
        for (int k = 0; k < 4; k++){
          for (float i = 0.0; i <= 8.0; i += 1.0){
            if (i > r) break;
            for (float j = 0.0; j <= 8.0; j += 1.0){
              if (j > r) break;
              vec3 c = texture2D(tDiffuse, vUv + (off[k] + vec2(i, j)) * px).rgb;
              mean[k] += c; sq[k] += c * c;
            }
          }
        }
        for (int k = 0; k < 4; k++){
          mean[k] /= n; sq[k] = abs(sq[k] / n - mean[k] * mean[k]);
          vr[k] = sq[k].r + sq[k].g + sq[k].b;
        }
        }
        vec3 wash = vec3(0.);
        float sum = 0.;
        for (int k=0; k<4; k++) {
          vec3 d = raw-mean[k];
          float w = .0015 / (.0015+vr[k]+.62*dot(d,d));
          wash += mean[k]*w*w;
          sum += w*w;
        }
        wash = uMix > .001 ? wash / max(sum,1e-10) : raw;
        #endif



        vec3 x0=texelFetch(tDiffuse,ivec2(max(at.x-1,0),at.y),0).rgb;
        vec3 x1=texelFetch(tDiffuse,ivec2(min(at.x+1,last.x),at.y),0).rgb;
        vec3 y0=texelFetch(tDiffuse,ivec2(at.x,max(at.y-1,0)),0).rgb;
        vec3 y1=texelFetch(tDiffuse,ivec2(at.x,min(at.y+1,last.y)),0).rgb;
        vec3 around=.25*(x0+x1+y0+y1);
        float value=luma(raw);
        float ax=luma(x1-x0), ay=luma(y1-y0);
        float slope=length(vec2(ax,ay));
        float delta=luma(around)-value;
        float spot=smoothstep(.018,.122,abs(delta)-.38*slope);
        vec2 paper=texelFetch(tPaper,at&255,0).rg-.5;
        float strength=clamp(uMix*8.,0.,1.);
        float tooth=paper.x*uGrain, pool=paper.y*uGrain;
        float nearMask=1.-smoothstep(58.,128.,zLin);
        float edge=smoothstep(.018,.24,slope);

        float weight=clamp(uMix*(2.85-2.24*edge+pool*16.),0.,1.);
        vec3 result=mix(raw,wash,weight);
        result=mix(result,around,strength*(.46*spot+.165*edge));


        float darkSide=smoothstep(-.022,.052,delta);
        float ink=uEdge*nearMask*edge*(.18+.67*darkSide)*(1.+pool*12.);
        result*=1.-vec3(.51,.63,.69)*ink;
        result+=vec3(.008,.007,.005)*(1.-darkSide)*edge*nearMask*strength;

        #if CEL
        {
          float lc = luma(result);
          float lq = floor(lc * 4.0 + 0.5) / 4.0;
          vec3 toon = result * (lq + 0.02) / (lc + 0.02);
          result = mix(result, toon, uCel);
        }
        #endif

        result *= 1.+(1.85*tooth+.78*pool)*(1.-.50*value);
        result += max(0.,tooth)*vec3(.11,.10,.092)*nearMask;
        float l = luma(result);
        result = mix(vec3(l), result, uSat);



        if (uSepia > 0.001) {
          vec3 sep = vec3(
            dot(result, vec3(0.393, 0.769, 0.189)),
            dot(result, vec3(0.349, 0.686, 0.168)),
            dot(result, vec3(0.272, 0.534, 0.131)));
          result = mix(result, min(sep, vec3(1.0)), uSepia);
        }




        float bgMask = smoothstep(1800.0, 2100.0, zLin);
        result = mix(result, raw, bgMask);





        vec3 afternoon = result * vec3(1.075, 1.018, .935);
        result = mix(afternoon * (luma(result) / max(luma(afternoon), .00001)), raw, bgMask);
        gl_FragColor = vec4(result, 1.0);



        #include <colorspace_fragment>
      }`});r.add(new ke(new Mn(2,2),s));let A=n,h,d;function p(){let C=A?Ao:qn,S={type:Ho,minFilter:C,magFilter:C,depthBuffer:!1,generateMipmaps:!1};h?.dispose(),d?.dispose(),h=new ba(2,2,{...S,minFilter:qn,magFilter:qn}),d=new ba(2,2,S)}p();let f=new Tt({glslVersion:qc,uniforms:{tA:{value:null},uStep:{value:new De}},vertexShader:`varying vec2 vUv;
      void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oMean;
      void main(){
        vec3 m = vec3(0.0); float s = 0.0;
        for (int i = -2; i <= 2; i++){
          vec3 c = texture2D(tA, vUv + float(i) * uStep).rgb;
          m += c; s += dot(c, c);
        }
        m *= 0.2;
        oMean = vec4(m, max(s * 0.2 - dot(m, m), 0.0));
      }`}),i=new Tt({glslVersion:qc,uniforms:{tA:{value:null},uStep:{value:new De}},vertexShader:f.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),u=new kr,c=new kr;u.add(new ke(new Mn(2,2),f)),c.add(new ke(new Mn(2,2),i));let m=(()=>{let C=e.getContext();return!!(C.getExtension("EXT_color_buffer_float")||C.getExtension("EXT_color_buffer_half_float"))})();m||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function g(){let C=e.getPixelRatio(),S=Math.floor(innerWidth*C),M=Math.floor(innerHeight*C);t.setSize(S,M);let Q=A?.5:1;h.setSize(Math.ceil(S*Q),Math.ceil(M*Q)),d.setSize(h.width,h.height),s.uniforms.tDepth.value=t.depthTexture,s.uniforms.uRes.value.set(S,M)}g();let B=null,y=C=>{B=C};function x(C,S,M){s.uniforms.uNear.value=S.near,s.uniforms.uFar.value=S.far,e.setRenderTarget(t),e.render(C,S);let Q=B?B(t,S):t.texture;s.uniforms.tDiffuse.value=Q;let z=m&&!M.kuwLoop&&s.uniforms.uRadius.value===4&&s.uniforms.uMix.value>.001;if(z){let D=f.uniforms;D.tA.value=Q,D.uStep.value.set(1/t.width,0),e.setRenderTarget(h),e.render(u,a),i.uniforms.tA.value=h.texture,i.uniforms.uStep.value.set(0,1/h.height),e.setRenderTarget(d),e.render(c,a),s.uniforms.tBox.value=d.texture}let T=s.defines,k=s.uniforms.uCel.value>.001?1:0;(T.FAST!==+z||T.CEL!==k)&&(T.FAST=+z,T.CEL=k,s.needsUpdate=!0),e.setRenderTarget(null),e.render(r,a)}async function b(C,S,M=null,Q=[]){let z=e.getRenderTarget(),T=C.fog;try{e.setRenderTarget(t);let k=M?e.compileAsync(w(M),S,C):e.compileAsync(C,S),D=null;try{C.fog=null,D=Q.length&&e.compileAsync(w(Q),S,C)}finally{C.fog=T}let R=m&&Promise.all([u,c].map(P=>e.compileAsync(P,a)));e.setRenderTarget(null),s.defines.FAST=+m;let L=e.compileAsync(r,a);await Promise.all([k,D,R,L])}finally{e.setRenderTarget(z)}}let w=C=>({traverse:S=>C.forEach(S),traverseVisible(){}});function v(C,S,M){let Q=e.getRenderTarget();try{e.setRenderTarget(t),e.compile(w([C]),M,S)}finally{e.setRenderTarget(Q)}}function l(C){t.samples!==C&&(t.samples=C,t.dispose())}function E(C){A!==!!C&&(A=!!C,p(),g())}return{material:s,resize:g,render:x,setDay:y,prepare:b,prepareOne:v,targets:()=>[{name:"painterly "+t.samples+"x",w:t.width,h:t.height,bpp:8*(t.samples+1)},{name:"kuwahara",w:h.width,h:h.height,bpp:16}],setSamples:l,setKuwaharaHalf:E,get kuwaharaHalf(){return A},get samples(){return t.samples},get target(){return t}}}function gc(e,o,n){let t=Math.max(0,Math.min(1,(n-e)/(o-e)));return t*t*(3-2*t)}function mp(e,o){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let t=Math.max(n.x-o.x,0,o.x-n.x-n.z),r=Math.max(n.y-o.z,0,o.z-n.y-n.w),a=Math.hypot(t,r);return a<=8?1:1-gc(8,32,a)*(1-gc(.06,.16,(o.y-.02)/a))}function pp(e,o,n,t){let r=e?.tex?.image,a=e?.uniforms?.uGroundBox?.value;if(!r?.data||!a||o.y>10||o.y<.5)return n;let{width:s,height:A,data:h}=r,d=(o.x-a.x)*s/a.z-1,p=(o.z-a.y)*A/a.w-1;if(!(d>=-.5&&p>=-.5&&d<s-1&&p<A-1))return n;let f=Math.max(0,d),i=Math.max(0,p),u=Math.floor(f),c=Math.floor(i),m=f-u,g=i-c,B=4*(u+c*s)+3,y=B+4*s,x=h[B]+(h[B+4]-h[B])*m,b=h[y]+(h[y+4]-h[y])*m,w=8-(x+(b-x)*g)*(16/255),v=gc(2.9,6.3,w)*(1-gc(5.5,10,o.y));return n+(Math.min(t?.085:.13,n)-n)*v}var Ci=class e extends ke{constructor(o,n={}){super(o),this.isReflector=!0,this.type="Reflector",this.camera=new Vi;let t=this,r=n.color!==void 0?new tt(n.color):new tt(8355711),a=n.textureWidth||512,s=n.textureHeight||512,A=n.clipBias||0,h=n.shader||e.ReflectorShader,d=n.multisample!==void 0?n.multisample:4,p=new Ki,f=new oe,i=new oe,u=new oe,c=new je,m=new oe(0,0,-1),g=new Bt,B=new oe,y=new oe,x=new Bt,b=new je,w=new je,v=this.camera,l=new ba(a,s,{samples:d,type:Ho}),E=new je;this.projectionInverse=E,n.soft&&(l.texture.generateMipmaps=!0,l.texture.minFilter=Ui,l.depthTexture=new Yi(a,s));let I=new Tt({name:h.name!==void 0?h.name:"unspecified",uniforms:tA.clone(h.uniforms),fragmentShader:h.fragmentShader,vertexShader:h.vertexShader});I.uniforms.tDiffuse.value=l.texture,I.uniforms.color.value=r,I.uniforms.textureMatrix.value=b,this.material=I,this.onBeforeRender=function(C,S,M){if(t.holdAll&&!t.holdDirection||(i.setFromMatrixPosition(t.matrixWorld),u.setFromMatrixPosition(M.matrixWorld),c.extractRotation(t.matrixWorld),f.set(0,0,1),f.applyMatrix4(c),B.subVectors(i,u),B.dot(f)>0))return;if(B.reflect(f).negate(),B.add(i),c.extractRotation(M.matrixWorld),m.set(0,0,-1),m.applyMatrix4(c),m.add(u),y.subVectors(i,m),y.reflect(f).negate(),y.add(i),v.position.copy(B),t.holdAll){v.updateMatrixWorld(),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(w),b.multiply(v.matrixWorldInverse),b.multiply(t.matrixWorld);return}if(v.up.set(0,1,0),v.up.applyMatrix4(c),v.up.reflect(f),v.lookAt(y),v.far=M.far,v.updateMatrixWorld(),v.projectionMatrix.copy(M.projectionMatrix),v.projectionMatrix.elements[8]*=-1,t.margin>1){let R=v.projectionMatrix.elements,L=t.margin;R[0]/=L,R[5]/=L,R[8]/=L,R[9]/=L}{let R=v.projectionMatrix.elements,L=R[14]/(R[10]-1),P=6e4;R[10]=-(P+L)/(P-L),R[14]=-2*P*L/(P-L)}w.copy(v.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(v.projectionMatrix),b.multiply(v.matrixWorldInverse),b.multiply(t.matrixWorld),p.setFromNormalAndCoplanarPoint(f,i),p.applyMatrix4(v.matrixWorldInverse),g.set(p.normal.x,p.normal.y,p.normal.z,p.constant);let Q=v.projectionMatrix;if(x.x=(Math.sign(g.x)+Q.elements[8])/Q.elements[0],x.y=(Math.sign(g.y)+Q.elements[9])/Q.elements[5],x.z=-1,x.w=(1+Q.elements[10])/Q.elements[14],g.multiplyScalar(2/g.dot(x)),Q.elements[2]=g.x,Q.elements[6]=g.y,Q.elements[10]=g.z+1-A,Q.elements[14]=g.w,t.holdTexture)return;E.copy(Q).invert(),t.visible=!1;let z=C.getRenderTarget(),T=C.xr.enabled,k=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(l),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(S,v),C.xr.enabled=T,C.shadowMap.autoUpdate=k,C.setRenderTarget(z);let D=M.viewport;D!==void 0&&C.state.viewport(D),t.visible=!0},this.getRenderTarget=function(){return l},this.dispose=function(){l.dispose(),t.material.dispose()}}};Ci.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function gp(e){let o=null,n=!1,t=!1,r=!1,a=0,s=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(A){return A||(t=r=!1,a=0),o&&!n&&e.getQueryParameter(o,e.QUERY_RESULT_AVAILABLE)&&(r=t&&!e.getQueryParameter(o,e.QUERY_RESULT),e.deleteQuery(o),o=null),r},begin(A){o||A<a||!e.createQuery||e.isContextLost()||(o=e.createQuery(),o&&(t=n=!0,e.beginQuery(s,o),a=A+(r?75:240)))},end(){n&&(e.endQuery(s),n=!1)}}}function vp(e,o,n,t,r=!1){return e&&n>=0&&n<(o?330:r?125:t?63:32)}function xp({renderer:e,camera:o,scene:n,memoryTier:t,time:r,shadow:a,boatWaterline:s,sun:A,dev:h=[],ground:d=null,mirror:{MIRROR:p,MIRROR_KEEP:f,LOD:i,knobs:u,applyBladeLod:c,skip:m=[],leaf:g=null,holdFrame:B=null,lods:y=null}}){let x=new Ci(new Ji(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:t&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});x.margin=t?1.12:1;{let k=e.getContext();!k.getExtension("EXT_color_buffer_float")&&!k.getExtension("EXT_color_buffer_half_float")&&(x.getRenderTarget().texture.type=uo)}x.rotation.x=-Math.PI/2,x.position.set(14.5,.02,0);let b=x.material;b.uniforms.uTime=r,Object.assign(b.uniforms,{uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),b.uniforms.uBoatPointCount={value:0},b.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new oe)},b.uniforms.uBoatCenter={value:new De},s.then(k=>{D4(k).forEach((D,R)=>b.uniforms.uBoatPlanes.value[R].set(...D)),b.uniforms.uBoatCenter.value.set(...k.center),b.uniforms.uBoatPointCount.value=k.polygon.length}).catch(k=>console.error(k));let w=x.getRenderTarget(),v=gp(e.getContext()),l=-1/0;Object.assign(b.uniforms,{tMirrorDepth:{value:w.depthTexture},uMirrorProjInv:{value:x.projectionInverse},uMirrorRad:{value:new De(1,1)},uMirrorSize:{value:new De(w.width,w.height)},uSoft:{value:new De(.008,1)}}),b.uniforms.uSun=A;let E=Array.from({length:6},()=>new Bt(0,0,0,0));b.uniforms.uRip={value:E},b.uniforms.uGlitter={value:new Bt(.1,1.05,.14,.78)},Object.assign(b.uniforms,{uBoatAxis:yt.axis,uBoatHeave:yt.heave,uBoatRoll:yt.roll,uBoatPitch:yt.pitch}),b.uniforms.uCamF={value:new De(0,-1)},b.uniforms.uVfov={value:kt.degToRad(o.fov)},b.uniforms.uCamPitch={value:0},d&&Object.assign(b.uniforms,d.uniforms,{uBedTile:Ia.bed}),t&&(b.defines=Object.assign(b.defines||{},{CHEAP_WATER:""}));for(let k of h)b.defines=Object.assign(b.defines||{},{["WDEV_"+k.toUpperCase()]:""});x.updateMatrixWorld(!0),b.uniforms.uSeaWorldInverse={value:x.matrixWorld.clone().invert()},b.polygonOffset=!1,d&&(b.blending=D1,b.blendSrcAlpha=z1,b.blendDstAlpha=_1),b.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${d?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
    uniform mat4 textureMatrix;
    uniform mat4 uSeaWorldInverse;
    uniform vec2 uCamF;
    varying vec4 vUvR;
    varying vec3 vWorld;
    varying vec2 vHorizon, vWaterSlope;
    void main() {
      vUvR = textureMatrix * vec4(position, 1.0);



      vHorizon = (textureMatrix * vec4(mat3(uSeaWorldInverse) * vec3(uCamF.x, 0.0, uCamF.y), 0.0)).yw;
      vec3 normalSh=cross(uShMatrix[0].xyz,uShMatrix[2].xyz);
      vWaterSlope=abs(normalSh.z)>1e-7 ? -normalSh.xy/normalSh.z : vec2(0.);
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorld = wp.xyz;
      vShCoord=uShMatrix*wp;
      ${d?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*qo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,b.fragmentShader=`
    ${Co}
    ${d?`#define WATER_GROUND
`+ra+EA:""}
    ${zu}
    ${Al}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${ni}
    uniform mat4 uMirrorProjInv;
    uniform vec2 uMirrorRad, uMirrorSize, uSoft;
    uniform vec3 uSun;
    uniform vec4 uGlitter;
    uniform mat4 textureMatrix;
    uniform mat4 uSeaWorldInverse;
    uniform float uTime;
    uniform vec4 uRip[6];
    uniform vec2 uCamF;
    uniform float uVfov;
    uniform float uCamPitch;
    varying vec4 vUvR;
    varying vec3 vWorld;
    varying vec2 vHorizon, vWaterSlope;
    varying vec4 vWaterShadow;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
    float vnoise(vec2 p){
      vec2 i = floor(p), f = fract(p);
      f = f*f*(3.0-2.0*f);
      return mix(mix(hash(i), hash(i+vec2(1,0)), f.x),
                 mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
    }
    #ifdef WATER_GROUND



    float coastFine(vec2 xz) {
      ivec2 size=textureSize(uGround,0);
      vec2 q=clamp((xz-uGroundBox.xy)/uGroundBox.zw*vec2(size)-.5,vec2(0.),vec2(size-1));
      ivec2 lo=ivec2(q), hi=min(lo+1,size-1);
      vec2 u=fract(q);
      float a=mix(texelFetch(uGround,lo,0).a,texelFetch(uGround,ivec2(hi.x,lo.y),0).a,u.x);
      float b=mix(texelFetch(uGround,ivec2(lo.x,hi.y),0).a,texelFetch(uGround,hi,0).a,u.x);
      return (mix(a,b,u.y)-.5)*16.;
    }
    #endif










    vec3 lin2srgb(vec3 c){ c = max(c, 0.0); return mix(pow(c, vec3(1.0/2.4))*1.055 - 0.055, c*12.92, vec3(lessThanEqual(c, vec3(0.0031308)))); }
    vec3 srgb2lin(vec3 c){ c = max(c, 0.0); return mix(pow((c + 0.055)/1.055, vec3(2.4)), c/12.92, vec3(lessThanEqual(c, vec3(0.04045)))); }
    void main() {


      float rise=vWorld.y-.02, hullShade;
      bool inBoat = insideBoat(vWorld,hullShade);
      float d = length(vWorld.xz - vec2(14.5, 0.0));















      vec2 wd = normalize(vec2(0.92, 0.39));
      vec2 rel = vWorld.xz - vec2(14.5, 0.0);
      float across = dot(rel, wd);
      float depth  = dot(rel, vec2(-wd.y, wd.x));



      depth += (vnoise(vec2(across*0.025, depth*0.06) + 2.1) - 0.5) * 6.0;







      vec3 toP = vWorld - cameraPosition;
      float ang = degrees(atan(max(-toP.y, 0.0), max(length(toP.xz), 1.0)));

      float acrossPx = max(fwidth(across), 1e-5);
      float depthPx  = max(fwidth(depth), 1e-5);
      float planePx  = max(max(fwidth(vWorld.x), fwidth(vWorld.z)), 1e-5);

      #define VIS(period, px) smoothstep(6.0, 12.0, (period) / (px))
      const vec2 bandFreq = vec2(0.045, 0.28);
      const vec2 wobFreq  = vec2(0.055, 0.22);
      const float f2 = 1.1;


      vec3 base = mix(vec3(0.307,0.429,0.493), vec3(0.576,0.530,0.490),
                      smoothstep(0.0, 900.0, d));



      float v1 = VIS(4.5, depthPx), v2 = VIS(1.1, depthPx), v3 = VIS(0.6, depthPx);
      float resolved = smoothstep(1.6,4.5,1.72/depthPx);
      float rowWeight = smoothstep(1.8,4.3,.96/depthPx);
      float bandWeight = VIS(3.6,depthPx), foldWeight = VIS(.34,planePx);
      bool drawRow = rowWeight>0. || (ang>9. && foldWeight>0.);
      bool drawStroke = drawRow || resolved>0. || bandWeight>0.;
      float n1=.5, n2=.5, n3=.5;
      if (drawStroke || v1>0.) n1 = vnoise(vec2(across*wobFreq.x, depth*wobFreq.y) + uTime*0.10);
      #ifndef CHEAP_WATER
      if (drawRow || v2>0.) n2 = vnoise(vec2(across*0.120, depth*0.90) - uTime*0.14);
      if (v3>0.) n3 = vnoise(vec2(across*0.90, depth*1.60) + vec2(uTime*0.90, uTime*0.25));
      #endif






      float vr1 = VIS(2.5, depthPx), vr2 = VIS(0.9, planePx);
      float nearW = 1.0 - smoothstep(120.0, 700.0, d);
      float r1=.5, r2=.5;
      #ifndef CHEAP_WATER
      if (vr1>0. && nearW>0.) r1 = vnoise(vec2(across * 0.12, depth * 0.40) + vec2(uTime * 0.30, 0.0));
      if (vr2>0. && nearW>0.) r2 = vnoise(vWorld.xz * 1.10 - wd * uTime * 0.70 + 7.0);
      #endif


      float ripple = ((r1 - 0.5) * 0.03 * vr1 + (r2 - 0.5) * 0.03 * vr2) * nearW;




      vec2 wob = vec2((n1-0.5)*0.005*v1 + (r2-0.5)*0.003*vr2*nearW + (n3-0.5)*0.0035*v3,
                      (n1-0.5)*0.011*v1 + (n2-0.5)*0.005*v2 + (r1-0.5)*0.006*vr1*nearW + (n3-0.5)*0.006*v3);


      wob.x+=((n1-.5)*.036*v1+(r1-.5)*.014*vr1)*(1.-smoothstep(60.,105.,length(cameraPosition.xz-vec2(14.5,0.))));


      vec3 reflected=normalize(vec3(toP.x,-toP.y,toP.z));
      vec3 cottage=vec3(-1.75,4.,-4.39)-vWorld;
      vec3 miss=(cottage-reflected*max(0.,dot(reflected,cottage)))/vec3(8.5,5.,8.5);
      float shelter=1.-smoothstep(.6,2.8,dot(miss,miss));
      wob*=1.-.63*shelter;


      for (int i = 0; i < 6; i++) {
        vec4 rp = uRip[i];
        if (rp.w > 0.) {
          vec2 dv = vWorld.xz - rp.xy;
          float front = .05 + .40 * rp.z, width = .07 + .09 * rp.z;

          float extent=front+5.*width, r2s=dot(dv,dv);
          if (r2s>extent*extent) continue;
          float r=sqrt(r2s), delta=(r-front)/width;
          float env = exp(-delta*delta-rp.z/1.6) / sqrt(max(r, .2));
          float w = sin((r - front) * 38.) * env * rp.w;
          wob += dv / max(r, .01) * w * .012;
          ripple += w * .05;
        }
      }














      #ifdef WDEV_COMP
      float eRad = radians(ang);
      float hEye = max(cameraPosition.y - vWorld.y, 0.05);
      float D = max(length(toP.xz), 0.1);







      float gate = (1.0 - smoothstep(10.0, 22.0, hEye)) * (1.0 - smoothstep(0.14, 0.30, eRad));
      float expand = 6.0 * min(eRad, 0.12) * gate;
      float D2 = hEye / tan(min(eRad * (1.0 + expand), 1.5));
      vec3 P2 = vec3(cameraPosition.x + toP.x * (D2 / D), vWorld.y, cameraPosition.z + toP.z * (D2 / D));
      vec2 islq = (P2.xz - vec2(14.5, 0.0)) / vec2(36.0, 26.0);
      #ifndef WDEV_NOELLIPSE
      P2 = mix(vWorld, P2, smoothstep(1.0, 1.15, length(islq)));
      #endif
      vec4 uv2 = textureMatrix * (uSeaWorldInverse * vec4(P2, 1.0));
      vec2 st2 = uv2.xy / max(uv2.w, 1e-4);
      #else
      vec2 st2 = vUvR.xy / max(vUvR.w, 1e-4);
      #endif





      vec2 st = vec2(clamp(st2.x, 0.002, 0.998), max(st2.y, 0.002)) + wob;



      float yh = vHorizon.x / vHorizon.y;


      float paws = 0.0;
      #ifndef CHEAP_WATER
      float detail = VIS(0.9, depthPx);
      if(detail>0.){
        float band2 = vnoise(vec2(across*.04 - uTime*.038, depth*f2 - uTime*.185) + 5.3);
        paws = smoothstep(0.35, 0.65, band2) * detail;
      }
      #endif
      #ifdef WDEV_NOPAWS
      paws = 0.0;
      #endif
      float sm = 1.0 + 1.2 * paws * (1.-.55*shelter);



      float yTop = yh - 0.0015;

      #ifdef WATER_GROUND


      vec2 beyond = max(abs(vWorld.xz-uGroundBox.xy-.5*uGroundBox.zw)-.5*uGroundBox.zw,0.);
      float extension=length(beyond);
      vec2 coastUV=coastPoint(vWorld.xz);
      float shoreD=(groundMask(coastUV).a-.5)*16. + extension;
      if (shoreD<4.8 && shoreD>-.8 && ang>1.8) {
        float nearCoast=(1.-smoothstep(3.,4.8,shoreD))*smoothstep(-.8,-.5,shoreD);
        shoreD=mix(shoreD,coastFine(coastUV)+extension,nearCoast*smoothstep(1.8,5.,ang));
      }


      shoreD+=rise*(28.8-550.*rise)-.048;
      float coast=max(shoreD,0.);
      #endif
      #ifdef LOOK_ROWS











      float crest = 0.0, trough = 0.0, lip = 0.0;
      float wv = (1.0 - smoothstep(6.0, 30.0, ang));
      {
        vec3 fwd = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
        float hk = atan(fwd.z, fwd.x) / 0.39269908;
        float k0 = floor(hk), tk = smoothstep(0.25, 0.75, fract(hk));



        vec2 drift = (.52*wd + .76*vec2(-wd.y,wd.x))*uTime;
        for (int f = 0; f < 2; f++) {
          float wf = f == 0 ? 1.0 - tk : tk;
          if (wf <= 0.0) continue;
          float a = (k0 + float(f)) * 0.39269908;
          float kf = mod(k0 + float(f), 8.0);
          vec2 nn = vec2(cos(a), sin(a));
          vec2 tangent = vec2(-nn.y, nn.x);
          vec2 rest = vec2(dot(rel,nn),dot(rel,tangent));
          vec2 flow = vec2(dot(drift,nn),dot(drift,tangent));
          float dPx = max(fwidth(rest.x), 1e-5);
          if (wv<=0.) continue;
          float c = 0.0, tr = 0.0, edge = 0.0;
          for (int o = 0; o < 4; o++) {
            float P = 0.50 * pow(3.55, float(o));
            float v = smoothstep(4.8, 8.4, P / dPx) * (1.0 - smoothstep(26.0, 65.0, P / dPx));
            if (v <= 0.0) continue;
            vec2 sd = vec2(9.3 + 3.1 * float(o) + 17.0 * kf, 4.7 * float(o) + 1.3 * kf);



            float rootP = sqrt(P);
            float Lr = 4.6 * rootP;
            vec2 p = rest - flow * (.18 * rootP);



            float bend = vnoise(vec2((rest.y+p.y)/(4.2*Lr), (rest.x+p.x)/(6.*P)) + sd) - .5;
            float y = p.x/P + .57*bend;
            float row = floor(y), fy = fract(y);
            float hr = hash(vec2(row, sd.x));
            float L = Lr * (0.4 + 1.6 * hr);
            float xs = p.y/L + 7.13*hr + .18*bend, fx = fract(xs);
            vec2 id = vec2(floor(xs), row);
            float hc = hash(id + sd), ht = hash(id.yx + sd.yx + 3.7);
            float taper = smoothstep(0.0, 0.22, fx) * (1.0 - smoothstep(0.62, 1.0, fx));
            float head = smoothstep(.08,.55,hc)*taper*smoothstep(.02,.14,fy)*v;
            c += head * (1. - smoothstep(.26,.40,fy));


            edge += head*(1.-smoothstep(.14,.23,fy))*smoothstep(.43,.91,ht)
                  * smoothstep(9.,17.,P/dPx);
            tr += smoothstep(0.15, 0.65, ht) * taper * smoothstep(0.54, 0.64, fy) * (1.0 - smoothstep(0.76, 0.90, fy)) * v;
          }
          lip += min(1.,edge)*wf;
          crest += clamp(c, 0.0, 1.0) * wf; trough += clamp(tr, 0.0, 1.0) * wf;
        }
      }
      if (wv>0.) wv *= mix(0.63, 1.0, smoothstep(0.30, 0.70, vnoise(rel / 34.0 + 2.9)));
      #ifdef WATER_GROUND
      wv *= mix(0.25, 1.0, smoothstep(0.5, 7.0, coast));
      #endif
      crest *= wv; trough *= wv; lip *= wv;
      st.y -= 0.024 * crest * (1.-.8*shelter);
      #endif






      float lod = 0.0, vs = 0.0;



      float solid = 0.0, z0 = 0.0;
      #ifndef WDEV_NOSOFT
      {
        vec2 sd = vec2(st.x, min(st.y, yTop));
        float z = texture2D(tMirrorDepth, sd).r; z0 = z;
        vec4 pv = uMirrorProjInv * vec4(sd * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
        float dW = length(toP);
        float dObj = z > 0.99999 ? 1e6 : max(length(pv.xyz / pv.w), dW);
        float th = uSoft.x * (1.0 - dW / dObj);
        float room = max(yTop - sd.y, 0.0);
        lod = log2(clamp(th * uMirrorRad.x * uMirrorSize.x, 1.0, max(room * uMirrorSize.y, 1.0)));
        vs = min(th * uMirrorRad.y * uSoft.y, room);
        if (ang > 5.0) {


          vec3 zs = vec3(texture2D(tMirrorDepth, vec2(st.x, min(st.y - 0.5 * vs, yTop))).r,
                         texture2D(tMirrorDepth, vec2(st.x, min(st.y + 0.006 * sm + 0.25 * vs, yTop))).r,
                         texture2D(tMirrorDepth, vec2(st.x, min(st.y + 0.016 * sm + vs, yTop))).r);
          float close = 1.0 - smoothstep(2.0, 13.0, dObj - dW);
          solid = dot(vec3(lessThan(zs, vec3(0.99999))), vec3(0.5, 0.3, 0.2)) * close * smoothstep(5.0, 11.0, ang);
        }
      }
      #endif
      vec3 refl = textureLod(tDiffuse, vec2(st.x, min(st.y - 0.5 * vs, yTop)), lod).rgb * 0.5;
      refl += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.006 * sm + 0.25 * vs, yTop)), lod).rgb * 0.3;
      refl += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.016 * sm + vs, yTop)), lod).rgb * 0.2;
      refl = lin2srgb(refl);
      float rl = dot(refl, vec3(0.299,0.587,0.114));
      refl = mix(vec3(rl), refl, 0.84) * vec3(0.94, 0.97, 1.02);






      refl *= mix(mix(0.85, 0.72, smoothstep(1.0, 5.0, ang)), 0.90, solid);
      float rl2 = dot(refl, vec3(0.299,0.587,0.114));
      refl += max(mix(0.28, 0.19, solid) - rl2, 0.0);



      float ashore = 1.0 - smoothstep(60.0, 105.0, length(cameraPosition.xz - vec2(14.5, 0.0))), peach = 0.0;
      #if defined(LOOK_ROWS) && !defined(WDEV_NOSOFT)
      float cloudStrokes = 1.0;
      float laid = cloudStrokes * ashore * smoothstep(0.99995, 0.99999, z0) * (1.0 - smoothstep(16.0, 34.0, ang));
      if (laid > 0.0) {
        float lit = refl.r - refl.b + 0.6 * (dot(refl, vec3(0.299,0.587,0.114)) - 0.42);
        peach = laid * smoothstep(0.02, 0.20, lit + 0.24 * crest - 0.26 * trough + 0.30 * (n1 - 0.5) * v1)
              * mix(0.42, 1.0, clamp(1.7 * crest, 0.0, 1.0)) * (0.82 - 0.45 * smoothstep(4.0, 20.0, ang));
        refl = mix(refl, mix(vec3(0.27,0.43,0.52), vec3(0.86,0.665,0.560), peach), 0.85 * laid);
      }
      #endif







      float kAng = mix(0.92, 0.39, smoothstep(0.45, 5.0, ang)) * mix(1.0, 0.55, smoothstep(6.0, 30.0, ang));





      float k = kAng * (0.88 + 0.10 * paws)
              * (1.0 - 0.5 * smoothstep(1200.0, 2500.0, d));
      k = mix(k, 0.60, solid);








      float shoreM = 12.0, litSun = 1.0;
      #if defined(LOOK_SHALLOWS) && defined(WATER_GROUND)
      shoreM = coast;
      #endif
      #ifdef LOOK_SHADE
      if (uShOn > 0.5) {
        vec3 c = vShCoord.xyz / vShCoord.w;
        if (c.x > vWaterShadow.x && c.x < vWaterShadow.z && c.y > vWaterShadow.y && c.y < vWaterShadow.w && c.z > 0.0 && c.z < 1.0) {
          const float BOX = ${(2*qo.half).toFixed(1)};
          float rM = mix(0.06, 1.3, smoothstep(0.4, 9.0, shoreM));
          vec2 bend = (vec2(vnoise(vWorld.xz * 0.8 + uTime * 0.30), vnoise(vWorld.zx * 0.8 - uTime * 0.26 + 5.1)) - 0.5) * (0.24 / BOX);
          vec2 stray = shadeWander(vWorld.xz); bend += stray.x * uShMatrix[0].xy + stray.y * uShMatrix[2].xy;


          bool still = uShLite > 0.5; float a0 = still ? 0.7 : 6.2831853 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          int n = 12; float sum = 0.0;
          for (int i = 0; i < 12; i++) {
            if (still && i == 5 && (sum < 0.02 || sum > 4.98)) { n = 5; break; }
            float at = still ? float(11 - i) : float(i), r = sqrt((at + 0.5) / 12.0), a = a0 + at * 2.39996323;
            sum += sceneBilinear(c.xy + bend + (rM / BOX) * r * vec2(cos(a), sin(a)), c, vWaterSlope, 1.0);
          }
          litSun = sum / float(n);
        }
      }




      float bodyLit = mix(litSun, 1.0, 0.65 * smoothstep(3.0, 20.0, shoreM));


      float skyFill=.76*smoothstep(4.5,11.,ang)*smoothstep(1.8,10.,shoreM);
      bodyLit=mix(bodyLit,1.,skyFill);
      base *= mix(mix(vec3(0.50, 0.57, 0.72), vec3(1.0), bodyLit), vec3(1.0), 1.0 - smoothstep(1.0, 4.5, ang));
      #endif
      vec3 col = mix(base, refl, k);


      float run=across-.74*uTime;
      float grain=.5;
      if(ang>2.5 && planePx<.15) {
        float resolvedGrain=smoothstep(2.5,6.,ang)*(1.-smoothstep(.06,.15,planePx));
        grain+=resolvedGrain*(vnoise(vec2(run*1.77,depth*2.75-uTime*.5)+21.6)-.5);
      }
      float transmission=0.;
      #if defined(LOOK_SHALLOWS) && defined(WATER_GROUND)
      vec2 floorX=dFdx(vWorld.xz), floorY=dFdy(vWorld.xz);
      if (coast < 7.8 && shoreD > -.62) {



        float wob2 = 0.8 * (vnoise(vWorld.xz * 0.6 + vec2(.17,-.13)*uTime) - 0.5);
        float tide = smoothstep(-.62,-.012,shoreD);
        float shallow = (1. - smoothstep(1.2,7.6,coast+1.6*wob2)) * tide;

        vec3 V0=normalize(vWorld-cameraPosition);
        vec2 slant=V0.xz/max(-V0.y,.30)*.55;
        vec2 bent=vec2(vnoise(vWorld.xz*2.3+uTime*.41),vnoise(vWorld.zx*2.3-uTime*.37+4.7))-.5;
        vec3 sandW=lakeBed(vWorld.xz,.045+.17*max(coast,0.)+.016*coast*coast,slant,litSun,uTime,bent,floorX,floorY);
        float see = smoothstep(2.5, 14.0, ang);
        col = mix(col, sandW, .88 * shallow * see);


        float lap=1.-smoothstep(0.,.19,abs(shoreD+.16*wob2));
        float bend=.82*sin(.74*vWorld.x-.57*vWorld.z);
        float swash=sin(shoreD*5.8+1.53*uTime+.52+bend+1.62*wob2+1.28*(grain-.5));


        float fringe=shoreD+.13*(grain-.5)+.12*wob2+.027*swash;
        transmission=.92*tide*(1.-smoothstep(.035,.395,fringe))
                   *smoothstep(1.,8.,ang)*VIS(1.2,planePx);
        float lace=smoothstep(.78,.997,swash)*smoothstep(-.19,.26,wob2+.52*(grain-.5))
                  *(1.-smoothstep(.32,2.3,coast))*VIS(.65,planePx)*see;
        float film=lap*smoothstep(.26,.86,grain+.38*wob2+.22*swash);
        col=mix(col,vec3(.79,.79,.73)*mix(vec3(.47,.53,.62),vec3(1.),litSun),tide*(film*.22*(.2+.8*see)+lace*.20)*mix(.45,1.,litSun));
      }
      #endif


      float crossWind = abs(dot(normalize(toP.xz + 1e-5), wd));
      float strokeWeight = smoothstep(1.4, 4.0, ang) * (1.0 - smoothstep(14.0, 28.0, ang))
                         * (1.0 - smoothstep(0.55, 0.95, crossWind)) * nearW;


      float swell = depth - .237*uTime + .46*(n1-.5);
      float stroke=.5;
      if(drawStroke) stroke = vnoise(vec2(run*.08, swell*.58) + 19.7);
      ripple += (stroke - 0.5) * 0.17 * resolved * strokeWeight;


      float row=.5;
      if(drawRow) row = vnoise(vec2(run*.21 + n1*.24, depth*1.05 + n2*.35 - uTime*.32) + 12.1);
      float warmCrest = smoothstep(.46,.81,row) * smoothstep(.28,.74,stroke);
      float glaze = strokeWeight * rowWeight;
      col += glaze * (vec3(.078,.050,.024)*warmCrest - vec3(.029,.018,.004)*(1.-row));
      ripple += (row-.5)*.15*glaze;



      if(ang>9. && foldWeight>0.) {
        float nearRipple=smoothstep(9.,30.,ang)*foldWeight*nearW;
        nearRipple*=1.-.70*smoothstep(.66,.97,crossWind);
        float fold=sin(17.4*(depth-.17*uTime) + 4.5*row + 3.7*stroke + 4.4*(grain-.5));
        float sheen=smoothstep(.32,.86,grain)*smoothstep(.63,.98,fold);
        col+=nearRipple*(vec3(.032,.042,.048)*sheen + (grain-.55)*.022);
        ripple+=nearRipple*.029*fold*(.22+.78*grain);
      }
      col *= 1.0 + ripple;





      float glowW = 0.95 * smoothstep(0.42, 0.62, ang) * exp(-max(ang - 0.62, 0.0) / 1.9);
      vec3 glow = mix(vec3(0.680, 0.620, 0.550), refl, 0.25);
      col = mix(col, glow, glowW);



      vec2 current = vec2(across-.46*uTime, swell+.33*(stroke-.5));
      float band=.5;
      if(bandWeight>0.) band = vnoise(current*bandFreq + 3.7);


      float wash = (band-.5)*bandWeight*smoothstep(.9,3.6,ang)*nearW;
      col += vec3(.058,.051,.037)*wash;
      float streak = smoothstep(0.62, 0.86, band) * bandWeight;
      #ifdef LOOK_ROWS
      { vec3 fw = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
        streak *= 1.0 - 0.8 * smoothstep(0.55, 0.92, abs(dot(normalize(fw.xz + 1e-5), wd))); }
      #endif
      col = mix(col, vec3(0.816,0.792,0.741), streak*0.037*(1.0-smoothstep(200.0,900.0,d)));



      #ifndef CHEAP_WATER
      if (d<250.) {
        float mottle = (vnoise(vWorld.xz*2.1 - wd*uTime*.47 + 11.0) - 0.5) * (1.0 - smoothstep(80.0, 250.0, d));
        col *= 1.0 + mottle*0.04;
      }
      #endif

      vec3 meltTo = vec3(0.600,0.570,0.540);



      if (ashore > 0.0) {
        float open = ashore * smoothstep(6.0, 95.0, d) * (1.0 - smoothstep(6.0, 16.0, ang));
        float wash1 = vnoise(vWorld.xz * vec2(0.0062, 0.0088) - wd * uTime * 0.004 + 5.3), wash2 = vnoise(vWorld.xz * vec2(0.019, 0.027) - wd * uTime * 0.011 + 1.9);
        float lay = (wash1 - 0.5) * VIS(150.0, depthPx) + (wash2 - 0.5) * 0.7 * VIS(48.0, depthPx);
        vec3 lake = mix(vec3(0.236,0.424,0.556), vec3(0.398,0.572,0.690), clamp(0.20 + 0.55 * smoothstep(250.0, 2200.0, d) + 0.75 * lay, 0.0, 1.0));
        col = mix(col, lake * (0.55 + 0.45 * dot(col, vec3(0.299,0.587,0.114)) / 0.47), 0.72 * open * (1.0 - 0.75 * peach));
        meltTo = mix(meltTo, vec3(0.478,0.610,0.692), 0.85 * ashore);
      }
      col = mix(col, meltTo, smoothstep(1400.0, 2500.0, d));
      #ifdef LOOK_SHADE

      { float graze = 1.0 - smoothstep(1.0, 4.5, ang);
        col *= mix(mix(vec3(1.0), vec3(0.80, 0.86, 0.94), graze), vec3(1.0), litSun); }
      #else
      litSun = meadowShadowFast();
      col*=mix(.96,1.,litSun);
      #endif
      #ifndef WDEV_NOGLITTER








      {
        vec2 gn = normalize(uSun.xz + vec2(1e-6, 0.0)), rx = dFdx(rel), ry = dFdy(rel);
        vec2 g = vec2(dot(rel, vec2(-gn.y, gn.x)), dot(rel, gn));
        vec2 gPx = max(vec2(length(rx), length(ry)), vec2(1e-5));
        vec3 V = normalize(cameraPosition - vWorld), Ls = normalize(uSun);
        vec3 H = normalize(V + Ls);
        vec2 sl = H.xz / max(H.y, 1e-3);
        float pr = exp(-dot(sl, sl) / (2.0 * uGlitter.x * uGlitter.x)) * smoothstep(0.0, 0.08, Ls.y)
                 * litSun * (1.0 - smoothstep(1200.0, 2400.0, d));
        float glint = 0.0;
        if (pr > 0.002) {
          float large = max(1.0, 0.00055 * length(cameraPosition - vWorld) / gPx.x);
          vec2 lv = log2(gPx * large * vec2(20.0, 5.0)), cs = exp2(ceil(lv)), seam = smoothstep(0.0, 0.07, fract(lv)) * smoothstep(1.0, 0.93, fract(lv));
          vec2 q = g / cs; float shift = hash(vec2(floor(q.y), cs.y)); q.x += shift;
          vec2 id = floor(q) + vec2(0.0, 0.37 * log2(cs.y)), fr = fract(q) - 0.5;
          float h1 = hash(id + 1.7), h2 = hash(id.yx + 5.1), h3 = hash(id * 1.31 + 9.3), h4 = hash(id * 0.71 + 23.1);
          float row = smoothstep(0.30, 0.72, vnoise(vec2(id.x * 0.21, id.y * 0.43 + uTime * 0.05)));
          float ph = fract(uTime * (0.45 + 0.55 * h2) + h3), flash = smoothstep(0.0, 0.16, ph) * (1.0 - smoothstep(0.30, 0.56, ph));
          vec2 dc = fr - (vec2(h2, h3) - 0.5) * vec2(0.16, 0.45);
          float along = min(1.0, abs(dc.x) / mix(0.20, 0.42, h4)), thick = mix(0.10, 0.24, h4) * (1.0 - along * along);
          float dab = clamp((thick - abs(dc.y)) * cs.y / gPx.y + 0.5, 0.0, 1.0) * step(along, 0.999);
          vec2 mid = (floor(q) + 0.5 - vec2(shift, 0.0)) * cs, at = vec2(-gn.y, gn.x) * mid.x + gn * mid.y + vec2(14.5, 0.0);
          vec3 Hm = normalize(normalize(cameraPosition - vec3(at.x, vWorld.y, at.y)) + Ls);
          float likely = exp(-dot(Hm.xz, Hm.xz) / max(Hm.y * Hm.y, 1e-6) / (2.0 * uGlitter.x * uGlitter.x)) * litSun;
          glint = step(h1, likely * uGlitter.y * mix(0.25, 1.5, row)) * flash * dab * mix(0.45, 1.0, h2) * seam.x * seam.y * smoothstep(0.8, 1.9, ang);
        }
        col = mix(col, vec3(1.0, 0.93, 0.76), uGlitter.z * pr + uGlitter.w * glint);
      }
      #endif
      col*=1.-vec3(.31,.245,.17)*pierContact(vWorld.xz);
      #ifdef LOOK_ROWS


      float gold=smoothstep(-.06,.15,refl.r-refl.b);
      col*=1.-vec3(.161,.134,.102)*trough;
      float lightEdge = smoothstep(2.6,8.,ang) * (1.-.75*shelter);
      col+=mix(vec3(.065,.085,.105),vec3(.163,.114,.072),gold)
          * (.58*crest + lightEdge*(.21*crest+1.25*lip));
      #endif
      if (inBoat) discard;
      col*=1.-vec3(.25,.18,.12)*hullShade;
      gl_FragColor = vec4(srgb2lin(col), 1.-transmission);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;{let k=x.onBeforeRender,D=new co,R=new je,L=[];x.drawMirror=function(...W){if(u.noMirror)return;let N=u.mirrorHoldMode!=="texture";x.holdAll=C&&N,x.holdDirection=u.mirrorHoldMode==="direction",x.holdTexture=C&&!N;let V=()=>{k.apply(this,W);let X=x.camera.projectionMatrix.elements;b.uniforms.uMirrorRad.value.set(X[0]/2,X[5]/2),b.uniforms.uMirrorSize.value.set(w.width,w.height)};if(C){(!x.holdAll||x.holdDirection)&&V();return}S.copy(o.matrixWorld),M.copy(o.projectionMatrix),l=performance.now(),y&&y.mirror(),p.value=1;let H=a.lite.value;H&&u.mirrorPlain!==!1&&(a.lite.value=2);let q=f.value;u.mirrorKeep===void 0&&(f.value=pp(d,o.position,q,t));let J=u.mirrorKeep===void 0?mp(d,o.position):0;c(o,f.value,i.value>=.5,u.lodRangeOff,!0,J),g&&g.mirror();for(let X of m)L.push(X.visible),X.visible=!1;try{V()}finally{p.value=0,a.lite.value=H,f.value=q;for(let X=m.length-1;X>=0;X--)m[X].visible=L.pop();g&&g.main(),y&&y.main(),c(o,1,i.value>=.5,u.lodRangeOff)}};let P=n.onAfterShadows;n.onAfterShadows=function(W,N,V){P&&P.apply(this,arguments),!(V!==o||!x.visible)&&(R.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),D.setFromProjectionMatrix(R),(!x.frustumCulled||D.intersectsObject(x))&&x.drawMirror(W,N,V))},x.onBeforeRender=function(W,N,V){V===o&&v.begin(performance.now())},x.onAfterRender=function(W,N,V){V===o&&v.end()}}x.renderOrder=1,n.add(x);let I=new oe,C=!1,S=new je,M=new je,Q=()=>u.mirrorHold!==void 0&&u.mirrorHold!==null?!!u.mirrorHold:(u.mirrorHalf!==void 0?u.mirrorHalf:t)&&!u.mirrorEveryFrame&&!!(B?B():(z++&1)===1),z=0;function T(k,D,R=!1,L=null){let P=L?Math.hypot(k.position.x-L.x,k.position.z-L.z):1/0,W=R?0:kt.smoothstep(P,3.2,6.4);D.value=x.position.y=.02+W*(Ku(b.uniforms.uTime.value)-.02),x.updateMatrixWorld(),b.uniforms.uSeaWorldInverse.value.copy(x.matrixWorld).invert(),k.updateWorldMatrix(!0,!1);let N=S.equals(k.matrixWorld)&&M.equals(k.projectionMatrix),V=v.update(N),H=performance.now()-l;u.mirrorHold!=null||u.mirrorEveryFrame||u.mirrorHalf===!1?C=Q()&&(u.mirrorHold!=null||N):C=vp(N,V,H,t,Q()),!(C&&u.mirrorHoldMode!=="texture")&&(k.getWorldDirection(I),x.material.uniforms.uCamPitch.value=Math.min(Math.max(-I.y,0),1),x.material.uniforms.uVfov.value=kt.degToRad(k.fov),I.y=0,I.lengthSq()>1e-6&&(I.normalize(),x.material.uniforms.uCamF.value.set(I.x,I.z)))}return{mesh:x,updateCamera:T,ripples:E}}function D4({polygon:e,center:o}){return e.map(([n,t],r)=>{let[a,s]=e[(r+1)%e.length],A=Math.hypot(a-n,s-t);if(!A)return[0,0,1];let h=(s-t)/A,d=(n-a)/A;return[h,d,h*(n-o[0])+d*(t-o[1])]})}var vc=.008333333333333333,Uf=e=>{let o=Math.sin(e*127.1+37.7)*43758.5453;return o-Math.floor(o)};function yp(e,o,n,t){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:o,drag:n,stiffening:t}}function Ep(){return{remainder:0,trunk:yp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,o)=>yp(.53+.3*Uf(o),.3+.12*Uf(o+9),.95+.35*Uf(o+3),2.2))}}function wp(e,o,n,t){let r=Math.hypot(...o),a=e.drag*r/(1+r*r/36),s=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let A=0;A<2;A++)e.a[A]=a*o[A]-s*e.d[A]-2*e.damping*e.w*e.v[A]-.24*(n?.[A]||0),e.v[A]+=e.a[A]*t,e.d[A]+=e.v[A]*t}function bp(e,o,n,t){if(!(!Number.isFinite(o)||o<=0))for(e.remainder+=Math.min(o,.1);e.remainder+1e-10>=vc;)wp(e.trunk,n,null,vc),e.branches.forEach((r,a)=>wp(r,t[a],e.trunk.a,vc)),e.remainder-=vc}var Si={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function Bp({wind:e,collide:o}){let n={base:3,height:17,cx:24,cz:3,tmp:new De,bbox:null,dynamics:Ep(),uTrunk:{value:new De},uBranch:{value:Array.from({length:6},()=>new De)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new De},uWidth:{value:12},init(h){this.bbox?this.bbox.union(h):this.bbox=h.clone(),h=this.bbox,this.base=h.min.y,this.height=h.max.y-h.min.y,this.cx=(h.min.x+h.max.x)/2,this.cz=(h.min.z+h.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(h.max.x-h.min.x,h.max.z-h.min.z),o.trunk&&(o.trunk.top=this.base+.55*this.height)},step(h){let d=e();d.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let p=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let f=Array.from({length:6},(i,u)=>{let c=u*2.39996323;return d.at(this.cx+Math.cos(c)*this.uWidth.value*.3,this.base+this.height*(.42+u*.095),this.cz+Math.sin(c)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});bp(this.dynamics,h,p,f),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((i,u)=>i.fromArray(this.dynamics.branches[u].d))}},t={centers:{value:Si.centers.map(h=>new oe(h[0],h[1],h[2]))},radii:{value:Si.radii.map(h=>new oe(...h))},right:{value:new oe(...Si.right)},depth:{value:new oe(...Si.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function a(h){if(h&&h.isCompressedTexture){h.userData.bled=!0;return}if(!h||!h.image||h.userData.bled)return;let d=performance.now(),p=h.image.width,f=h.image.height,i=document.createElement("canvas");i.width=p,i.height=f;let u=i.getContext("2d",{willReadFrequently:!0});u.drawImage(h.image,0,0);let c=u.getImageData(0,0,p,f),m=c.data,g=p*f,B=new Float32Array(g),y=0,x=0,b=0,w=0;for(let C=0;C<g;C++){let S=m[C*4],M=m[C*4+1],Q=m[C*4+2],z=(Math.max(S,M,Q)-Math.min(S,M,Q))/255,T=Math.min(Math.max((z-.05)/.07,0),1),k=T*T*(3-2*T);B[C]=k,k>.95&&(y+=S,x+=M,b+=Q,w++)}let v=y/Math.max(w,1),l=x/Math.max(w,1),E=b/Math.max(w,1),I=228;for(let C=0;C<g;C++){let S=B[C],M=C*4;if(S<.5)m[M]=v,m[M+1]=l,m[M+2]=E;else if(S<1)for(let Q=0;Q<3;Q++)m[M+Q]=Math.min(255,Math.max(0,(m[M+Q]-(1-S)*I)/S));m[M+3]=Math.round(S*255)}u.putImageData(c,0,0),h.image=i,h.needsUpdate=!0,h.userData.bled=!0,console.info(`leaf atlas: ${w} leaf texels of ${g}, backdrop -> (${v|0},${l|0},${E|0}), ${(performance.now()-d).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:t,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:a,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function Ip({scene:e,oilSun:o,plasterLive:n,visibleSunOn:t,shadow:r,knobs:a}){let s=new Vt,A={base:new oe(-.84,-.242,-.485).normalize(),light:null,t:.5};{let i=new pA("#ffedd2",.55);i.castShadow=!0,i.shadow.mapSize.set(4096,4096);let u=i.shadow.camera;u.left=-qo.half,u.right=qo.half,u.top=qo.half,u.bottom=-qo.half,u.near=qo.near,u.far=qo.far,i.shadow.bias=-8e-5,i.shadow.normalBias=.055;let c=new Rr;c.position.set(8,2,0),s.add(c),i.target=c,s.add(i),s.add(new mA("#f4f2e8","#aeb492",.45)),A.light=i,h(.5)}function h(i){A.t=i;let u=(i-.5)*Math.PI*.85,c=A.base.clone().applyAxisAngle(new oe(0,1,0),u);o.value.copy(c).negate(),A.light.position.copy(c.multiplyScalar(-420)).add(A.light.target.position)}function d(i){n.value=i?1:0,t.value=i?1:0,i?e.add(s):e.remove(s)}function p(){if(!A.light)return;let i=a.shadow||4096;if(i!==A.light.shadow.mapSize.x){A.light.shadow.mapSize.set(i,i),A.light.shadow.map&&(A.light.shadow.map.dispose(),A.light.shadow.map=null);let u=4096/i;A.light.shadow.bias=-8e-5*u,A.light.shadow.normalBias=.055*u}}function f(){A.light&&(A.light.shadow.map&&(r.map.value=A.light.shadow.map.texture,r.matrix.value.copy(A.light.shadow.matrix),r.size.value.copy(A.light.shadow.mapSize)),r.on.value=s.parent===e&&A.light.shadow.map?r.strength??1:0)}return{SUN:A,sunRig:s,placeSun:h,setLiveLight:d,updateShadowMapSize:p,updateShadowUniforms:f}}var xc=e=>e.userData.castIndex||e.geometry.index;function Cp({renderer:e,light:o,knobs:n}){let t=e.shadowMap,r=t.render,a=e.getContext(),s=new Vt,A=new WeakSet,h=new WeakMap,d=[],p=[],f=[],i=[],u=[],c=[],m=null,g=!0,B=[],y=new $t,x=new oe,b=new je,w=new oe,v=!0,l=null,E=2,I=.1,C=3;function S(q,J,X,ne,K=!1){let _=q.geometry;if(!_||q.isInstancedMesh||q.isBatchedMesh||q.isSkinnedMesh||q.morphTargetInfluences||(!_.boundingSphere&&_.attributes.position?.array&&_.computeBoundingSphere(),!_.boundingSphere||!isFinite(_.boundingSphere.radius)||!J.camera.isOrthographicCamera))return null;y.copy(_.boundingSphere).applyMatrix4(q.matrixWorld);let F=J.camera,$=X*F.zoom/(F.right-F.left),te=ne*F.zoom/(F.top-F.bottom),j=_.attributes._flower_root&&_.attributes.flowerWind?.normalized,O=j||K&&!q.customDepthMaterial?.52:E+I*y.radius,U,G;if((j||K)&&_.boundingBox&&!_.boundingBox.isEmpty()){b.multiplyMatrices(J.matrix,q.matrixWorld);let Ae=b.elements;_.boundingBox.getCenter(x).applyMatrix4(b),_.boundingBox.getSize(w).multiplyScalar(.5),U=(Math.abs(Ae[0])*w.x+Math.abs(Ae[4])*w.y+Math.abs(Ae[8])*w.z)*X+O*$,G=(Math.abs(Ae[1])*w.x+Math.abs(Ae[5])*w.y+Math.abs(Ae[9])*w.z)*ne+O*te}else x.copy(y.center).applyMatrix4(J.matrix),U=(y.radius+O)*$,G=(y.radius+O)*te;let re=Math.max(0,Math.floor(x.x*X-U)-C),ie=Math.min(X,Math.ceil(x.x*X+U)+C),ae=Math.max(0,Math.floor(x.y*ne-G)-C),fe=Math.min(ne,Math.ceil(x.y*ne+G)+C);return isFinite(re+ae+ie+fe)?ie>re&&fe>ae?[re,ae,ie,fe]:[0,0,0,0]:null}let M=q=>(q[2]-q[0])*(q[3]-q[1]);function Q(q,J){q[0]=Math.min(q[0],J[0]),q[1]=Math.min(q[1],J[1]),q[2]=Math.max(q[2],J[2]),q[3]=Math.max(q[3],J[3])}function z(q,J){if(!B.length)return 0;if(B.length===1)return M(B[0])/(q*J);let X=B[0].slice(),ne=0;for(let K of B)Q(X,K),ne+=M(K);return B.length>1&&M(X)<=ne&&(B.length=1,B[0]=X,ne=M(X)),ne/(q*J)}let T={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},k=()=>{},D=q=>!!(q.userData.shadowDynamic||q.customDepthMaterial&&!q.userData.shadowStatic||q.isSkinnedMesh||q.morphTargetInfluences||A.has(q));function R(q){d.length=p.length=i.length=u.length=0;let J=o.shadow;u.push(J.mapSize.x,J.mapSize.y);for(let X of J.matrix.elements)u.push(X);q.traverseVisible(X=>{if(!X.castShadow||!(X.isMesh||X.isLine||X.isPoints))return;let ne=h.get(X);if(ne&&!A.has(X)&&!X.matrixWorld.equals(ne.matrix)&&A.add(X),D(X)){i.push(X);return}d.push(X);let K=X.geometry,_=Array.isArray(X.material)?X.material:[X.material];ne&&ne.index!==xc(X)&&p.push(X),u.push(X,K,K.drawRange.start,K.drawRange.count,X.frustumCulled,X.customDepthMaterial);for(let F of _)u.push(F,F.visible,F.side,F.shadowSide,F.alphaTest,F.map,F.alphaMap)}),T.staticCasters=d.length,T.dynamicCasters=i.length}let L=q=>q.isMesh&&!q.isInstancedMesh&&!q.isBatchedMesh&&!Array.isArray(q.material)&&!q.material.displacementMap&&(!q.customDepthMaterial||q.customDepthMaterial.userData.warped);function P(q,J,X){let ne=null;for(let K of p){let _=K.userData.lod,F=h.get(K).index,$=xc(K);if(!L(K)||!_||!_.far||!(F===_.far&&$===_.near||F===_.near&&$===_.far))return null;let te=S(K,q,J,X,!0);if(!te||!M(te))return null;ne?Q(ne,te):ne=te}return ne&&M(ne)<.5*J*X?ne:null}let W=()=>{if(u.length!==c.length)return!0;for(let q=0;q<u.length;q++)if(u[q]!==c[q])return!0;return!1},N=(q,J)=>{let X=new ba(q,J,{minFilter:qn,magFilter:qn});return X.texture.name="sun.shadowCache",X},V=(q,J)=>{let X=e.info.render,ne=X.triangles,K=X.calls;q(),J.tris=X.triangles-ne,J.calls=X.calls-K};return t.render=function(q,J,X){let ne=n.shadowCache===!1||this.type===R1;if(ne&&m&&(m.dispose(),m=null,c.length=0),ne||!this.enabled||!this.autoUpdate&&!this.needsUpdate||q.length!==1||q[0]!==o)return r.call(this,q,J,X);let K=o.shadow,_=K.mapSize.x,F=K.mapSize.y,$=e.getRenderTarget(),te=e.getActiveCubeFace(),j=e.getActiveMipmapLevel();if(K.map||(K.map=N(_,F),K.map.texture.name=o.name+".shadowMap",K.camera.updateProjectionMatrix()),K.updateMatrices(o),(!m||m.width!==_||m.height!==F)&&(m&&m.dispose(),m=N(_,F),g=!0,T.reason="size"),R(J),W()&&(g=!0,T.reason=T.reason||"casters"),g||p.length){let ae=g||n.shadowPartial===!1?null:P(K,_,F);if(ae){let[Ae,ye,we,ve]=ae;m.scissor.set(Ae,ye,we-Ae,ve-ye),m.scissorTest=!0;for(let Ce of d){let Ee=L(Ce)&&S(Ce,K,_,F,!0);Ee&&(Ee[0]>=we||Ee[1]>=ve||Ee[2]<=Ae||Ee[3]<=ye)&&f.push(Ce)}}let fe=K.map;K.map=m;for(let Ae of i)Ae.castShadow=!1;for(let Ae of f)Ae.castShadow=!1;try{this.needsUpdate=!0,V(()=>r.call(this,q,J,X),T.build)}finally{for(let Ae of i)Ae.castShadow=!0;for(let Ae of f)Ae.castShadow=!0;f.length=0,K.map=fe,m.scissorTest=!1}for(let Ae of d){let ye=h.get(Ae);ye?(ye.matrix.copy(Ae.matrixWorld),ye.index=xc(Ae)):h.set(Ae,{matrix:Ae.matrixWorld.clone(),index:xc(Ae)})}c.length=0;for(let Ae of u)c.push(Ae);g=!1,T.builds++,T.builtAt=performance.now(),T.lastReason=T.reason||"indices",T.reason="",ae?B.push(ae):v=!0}let O=v||n.shadowPartial===!1||K.map!==l?1:z(_,F),U=O>.5;l=K.map,T.copied=U?1:O,e.setRenderTarget(K.map);let G=e.properties,re=e.state;if(re.setScissorTest(!1),re.bindFramebuffer(a.READ_FRAMEBUFFER,G.get(m).__webglFramebuffer),re.bindFramebuffer(a.DRAW_FRAMEBUFFER,G.get(K.map).__webglFramebuffer),U)a.blitFramebuffer(0,0,_,F,0,0,_,F,a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);else for(let ae of B)a.blitFramebuffer(ae[0],ae[1],ae[2],ae[3],ae[0],ae[1],ae[2],ae[3],a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);re.bindFramebuffer(a.READ_FRAMEBUFFER,null),re.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),B.length=0,v=!1;for(let ae of i){let fe=S(ae,K,_,F);if(!fe){v=!0;break}M(fe)&&B.push(fe)}s.children=i;let ie=e.clear;e.clear=k;try{this.needsUpdate=!0,V(()=>r.call(this,q,s,X),T.frame)}finally{e.clear=ie,s.children=[]}e.setRenderTarget($,te,j),this.needsUpdate=!1},{stats:T,invalidate:(q="invalidate")=>{g=!0,T.reason=q},get cache(){return m}}}function Sp(e,o,n){if(!n.bbox||o.x<=0||!e.isPerspectiveCamera)return!1;let t=e.projectionMatrix.elements;if(!(t[0]>0&&t[5]>0)||t[1]||t[4])return!1;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements,a=r[0]/t[0],s=r[4]/t[5];if(!(-r[8]+a*t[8]+s*t[9]>Math.abs(a)+Math.abs(s)))return!1;let h=0;for(let p of n.uBranch.value)h=Math.max(h,p.length());let d=5+2*n.uTrunk.value.length()+4*h;return r[12]>n.bbox.max.x+d}var Mp={type:"change"},qf={type:"start"},Qp={type:"end"},yc=new qi,Rp=new Ki,_4=Math.cos(70*kt.DEG2RAD),wc=class extends X1{constructor(o,n){super(),this.object=o,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new oe,this.cursor=new oe,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ua.ROTATE,MIDDLE:Ua.DOLLY,RIGHT:Ua.PAN},this.touches={ONE:qa.ROTATE,TWO:qa.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return A.phi},this.getAzimuthalAngle=function(){return A.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(Z){Z.addEventListener("keydown",ce),this._domElementKeyEvents=Z},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ce),this._domElementKeyEvents=null},this.saveState=function(){t.target0.copy(t.target),t.position0.copy(t.object.position),t.zoom0=t.object.zoom},this.reset=function(){t.target.copy(t.target0),t.object.position.copy(t.position0),t.object.zoom=t.zoom0,t.object.updateProjectionMatrix(),t.dispatchEvent(Mp),t.update(),a=r.NONE},this.update=(function(){let Z=new oe,ge=new Xt().setFromUnitVectors(o.up,new oe(0,1,0)),Be=ge.clone().invert(),Oe=new oe,Te=new Xt,dt=new oe,at=2*Math.PI;return function(ht=null){let it=t.object.position;Z.copy(it).sub(t.target),Z.applyQuaternion(ge),A.setFromVector3(Z),t.autoRotate&&a===r.NONE&&M(C(ht)),t.enableDamping?(A.theta+=h.theta*t.dampingFactor,A.phi+=h.phi*t.dampingFactor):(A.theta+=h.theta,A.phi+=h.phi);let St=t.minAzimuthAngle,Pt=t.maxAzimuthAngle;isFinite(St)&&isFinite(Pt)&&(St<-Math.PI?St+=at:St>Math.PI&&(St-=at),Pt<-Math.PI?Pt+=at:Pt>Math.PI&&(Pt-=at),St<=Pt?A.theta=Math.max(St,Math.min(Pt,A.theta)):A.theta=A.theta>(St+Pt)/2?Math.max(St,A.theta):Math.min(Pt,A.theta)),A.phi=Math.max(t.minPolarAngle,Math.min(t.maxPolarAngle,A.phi)),A.makeSafe(),t.enableDamping===!0?t.target.addScaledVector(p,t.dampingFactor):t.target.add(p),t.target.sub(t.cursor),t.target.clampLength(t.minTargetRadius,t.maxTargetRadius),t.target.add(t.cursor);let so=!1;if(t.zoomToCursor&&v||t.object.isOrthographicCamera)A.radius=P(A.radius);else{let de=A.radius;A.radius=P(A.radius*d),so=de!=A.radius}if(Z.setFromSpherical(A),Z.applyQuaternion(Be),it.copy(t.target).add(Z),t.object.lookAt(t.target),t.enableDamping===!0?(h.theta*=1-t.dampingFactor,h.phi*=1-t.dampingFactor,p.multiplyScalar(1-t.dampingFactor)):(h.set(0,0,0),p.set(0,0,0)),t.zoomToCursor&&v){let de=null;if(t.object.isPerspectiveCamera){let Ze=Z.length();de=P(Ze*d);let Y=Ze-de;t.object.position.addScaledVector(b,Y),t.object.updateMatrixWorld(),so=!!Y}else if(t.object.isOrthographicCamera){let Ze=new oe(w.x,w.y,0);Ze.unproject(t.object);let Y=t.object.zoom;t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/d)),t.object.updateProjectionMatrix(),so=Y!==t.object.zoom;let ee=new oe(w.x,w.y,0);ee.unproject(t.object),t.object.position.sub(ee).add(Ze),t.object.updateMatrixWorld(),de=Z.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),t.zoomToCursor=!1;de!==null&&(this.screenSpacePanning?t.target.set(0,0,-1).transformDirection(t.object.matrix).multiplyScalar(de).add(t.object.position):(yc.origin.copy(t.object.position),yc.direction.set(0,0,-1).transformDirection(t.object.matrix),Math.abs(t.object.up.dot(yc.direction))<_4?o.lookAt(t.target):(Rp.setFromNormalAndCoplanarPoint(t.object.up,t.target),yc.intersectPlane(Rp,t.target))))}else if(t.object.isOrthographicCamera){let de=t.object.zoom;t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/d)),de!==t.object.zoom&&(t.object.updateProjectionMatrix(),so=!0)}return d=1,v=!1,so||Oe.distanceToSquared(t.object.position)>s||8*(1-Te.dot(t.object.quaternion))>s||dt.distanceToSquared(t.target)>s?(t.dispatchEvent(Mp),Oe.copy(t.object.position),Te.copy(t.object.quaternion),dt.copy(t.target),!0):!1}})(),this.dispose=function(){t.domElement.removeEventListener("contextmenu",Qe),t.domElement.removeEventListener("pointerdown",ie),t.domElement.removeEventListener("pointercancel",fe),t.domElement.removeEventListener("wheel",we),t.domElement.removeEventListener("pointermove",ae),t.domElement.removeEventListener("pointerup",fe),t.domElement.getRootNode().removeEventListener("keydown",Ce,{capture:!0}),t._domElementKeyEvents!==null&&(t._domElementKeyEvents.removeEventListener("keydown",ce),t._domElementKeyEvents=null)};let t=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},a=r.NONE,s=1e-6,A=new jc,h=new jc,d=1,p=new oe,f=new De,i=new De,u=new De,c=new De,m=new De,g=new De,B=new De,y=new De,x=new De,b=new oe,w=new De,v=!1,l=[],E={},I=!1;function C(Z){return Z!==null?2*Math.PI/60*t.autoRotateSpeed*Z:2*Math.PI/60/60*t.autoRotateSpeed}function S(Z){let ge=Math.abs(Z*.01);return Math.pow(.95,t.zoomSpeed*ge)}function M(Z){h.theta-=Z}function Q(Z){h.phi-=Z}let z=(function(){let Z=new oe;return function(Be,Oe){Z.setFromMatrixColumn(Oe,0),Z.multiplyScalar(-Be),p.add(Z)}})(),T=(function(){let Z=new oe;return function(Be,Oe){t.screenSpacePanning===!0?Z.setFromMatrixColumn(Oe,1):(Z.setFromMatrixColumn(Oe,0),Z.crossVectors(t.object.up,Z)),Z.multiplyScalar(Be),p.add(Z)}})(),k=(function(){let Z=new oe;return function(Be,Oe){let Te=t.domElement;if(t.object.isPerspectiveCamera){let dt=t.object.position;Z.copy(dt).sub(t.target);let at=Z.length();at*=Math.tan(t.object.fov/2*Math.PI/180),z(2*Be*at/Te.clientHeight,t.object.matrix),T(2*Oe*at/Te.clientHeight,t.object.matrix)}else t.object.isOrthographicCamera?(z(Be*(t.object.right-t.object.left)/t.object.zoom/Te.clientWidth,t.object.matrix),T(Oe*(t.object.top-t.object.bottom)/t.object.zoom/Te.clientHeight,t.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),t.enablePan=!1)}})();function D(Z){t.object.isPerspectiveCamera||t.object.isOrthographicCamera?d/=Z:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function R(Z){t.object.isPerspectiveCamera||t.object.isOrthographicCamera?d*=Z:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function L(Z,ge){if(!t.zoomToCursor)return;v=!0;let Be=t.domElement.getBoundingClientRect(),Oe=Z-Be.left,Te=ge-Be.top,dt=Be.width,at=Be.height;w.x=Oe/dt*2-1,w.y=-(Te/at)*2+1,b.set(w.x,w.y,1).unproject(t.object).sub(t.object.position).normalize()}function P(Z){return Math.max(t.minDistance,Math.min(t.maxDistance,Z))}function W(Z){f.set(Z.clientX,Z.clientY)}function N(Z){L(Z.clientX,Z.clientX),B.set(Z.clientX,Z.clientY)}function V(Z){c.set(Z.clientX,Z.clientY)}function H(Z){i.set(Z.clientX,Z.clientY),u.subVectors(i,f).multiplyScalar(t.rotateSpeed);let ge=t.domElement;M(2*Math.PI*u.x/ge.clientHeight),Q(2*Math.PI*u.y/ge.clientHeight),f.copy(i),t.update()}function q(Z){y.set(Z.clientX,Z.clientY),x.subVectors(y,B),x.y>0?D(S(x.y)):x.y<0&&R(S(x.y)),B.copy(y),t.update()}function J(Z){m.set(Z.clientX,Z.clientY),g.subVectors(m,c).multiplyScalar(t.panSpeed),k(g.x,g.y),c.copy(m),t.update()}function X(Z){L(Z.clientX,Z.clientY),Z.deltaY<0?R(S(Z.deltaY)):Z.deltaY>0&&D(S(Z.deltaY)),t.update()}function ne(Z){let ge=!1;switch(Z.code){case t.keys.UP:Z.ctrlKey||Z.metaKey||Z.shiftKey?Q(2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):k(0,t.keyPanSpeed),ge=!0;break;case t.keys.BOTTOM:Z.ctrlKey||Z.metaKey||Z.shiftKey?Q(-2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):k(0,-t.keyPanSpeed),ge=!0;break;case t.keys.LEFT:Z.ctrlKey||Z.metaKey||Z.shiftKey?M(2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):k(t.keyPanSpeed,0),ge=!0;break;case t.keys.RIGHT:Z.ctrlKey||Z.metaKey||Z.shiftKey?M(-2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):k(-t.keyPanSpeed,0),ge=!0;break}ge&&(Z.preventDefault(),t.update())}function K(Z){if(l.length===1)f.set(Z.pageX,Z.pageY);else{let ge=Se(Z),Be=.5*(Z.pageX+ge.x),Oe=.5*(Z.pageY+ge.y);f.set(Be,Oe)}}function _(Z){if(l.length===1)c.set(Z.pageX,Z.pageY);else{let ge=Se(Z),Be=.5*(Z.pageX+ge.x),Oe=.5*(Z.pageY+ge.y);c.set(Be,Oe)}}function F(Z){let ge=Se(Z),Be=Z.pageX-ge.x,Oe=Z.pageY-ge.y,Te=Math.sqrt(Be*Be+Oe*Oe);B.set(0,Te)}function $(Z){t.enableZoom&&F(Z),t.enablePan&&_(Z)}function te(Z){t.enableZoom&&F(Z),t.enableRotate&&K(Z)}function j(Z){if(l.length==1)i.set(Z.pageX,Z.pageY);else{let Be=Se(Z),Oe=.5*(Z.pageX+Be.x),Te=.5*(Z.pageY+Be.y);i.set(Oe,Te)}u.subVectors(i,f).multiplyScalar(t.rotateSpeed);let ge=t.domElement;M(2*Math.PI*u.x/ge.clientHeight),Q(2*Math.PI*u.y/ge.clientHeight),f.copy(i)}function O(Z){if(l.length===1)m.set(Z.pageX,Z.pageY);else{let ge=Se(Z),Be=.5*(Z.pageX+ge.x),Oe=.5*(Z.pageY+ge.y);m.set(Be,Oe)}g.subVectors(m,c).multiplyScalar(t.panSpeed),k(g.x,g.y),c.copy(m)}function U(Z){let ge=Se(Z),Be=Z.pageX-ge.x,Oe=Z.pageY-ge.y,Te=Math.sqrt(Be*Be+Oe*Oe);y.set(0,Te),x.set(0,Math.pow(y.y/B.y,t.zoomSpeed)),D(x.y),B.copy(y);let dt=(Z.pageX+ge.x)*.5,at=(Z.pageY+ge.y)*.5;L(dt,at)}function G(Z){t.enableZoom&&U(Z),t.enablePan&&O(Z)}function re(Z){t.enableZoom&&U(Z),t.enableRotate&&j(Z)}function ie(Z){t.enabled!==!1&&(l.length===0&&(t.domElement.setPointerCapture(Z.pointerId),t.domElement.addEventListener("pointermove",ae),t.domElement.addEventListener("pointerup",fe)),!be(Z)&&(Le(Z),Z.pointerType==="touch"?le(Z):Ae(Z)))}function ae(Z){t.enabled!==!1&&(Z.pointerType==="touch"?xe(Z):ye(Z))}function fe(Z){switch(Ge(Z),l.length){case 0:t.domElement.releasePointerCapture(Z.pointerId),t.domElement.removeEventListener("pointermove",ae),t.domElement.removeEventListener("pointerup",fe),t.dispatchEvent(Qp),a=r.NONE;break;case 1:let ge=l[0],Be=E[ge];le({pointerId:ge,pageX:Be.x,pageY:Be.y});break}}function Ae(Z){let ge;switch(Z.button){case 0:ge=t.mouseButtons.LEFT;break;case 1:ge=t.mouseButtons.MIDDLE;break;case 2:ge=t.mouseButtons.RIGHT;break;default:ge=-1}switch(ge){case Ua.DOLLY:if(t.enableZoom===!1)return;N(Z),a=r.DOLLY;break;case Ua.ROTATE:if(Z.ctrlKey||Z.metaKey||Z.shiftKey){if(t.enablePan===!1)return;V(Z),a=r.PAN}else{if(t.enableRotate===!1)return;W(Z),a=r.ROTATE}break;case Ua.PAN:if(Z.ctrlKey||Z.metaKey||Z.shiftKey){if(t.enableRotate===!1)return;W(Z),a=r.ROTATE}else{if(t.enablePan===!1)return;V(Z),a=r.PAN}break;default:a=r.NONE}a!==r.NONE&&t.dispatchEvent(qf)}function ye(Z){switch(a){case r.ROTATE:if(t.enableRotate===!1)return;H(Z);break;case r.DOLLY:if(t.enableZoom===!1)return;q(Z);break;case r.PAN:if(t.enablePan===!1)return;J(Z);break}}function we(Z){t.enabled===!1||t.enableZoom===!1||a!==r.NONE||(Z.preventDefault(),t.dispatchEvent(qf),X(ve(Z)),t.dispatchEvent(Qp))}function ve(Z){let ge=Z.deltaMode,Be={clientX:Z.clientX,clientY:Z.clientY,deltaY:Z.deltaY};switch(ge){case 1:Be.deltaY*=16;break;case 2:Be.deltaY*=100;break}return Z.ctrlKey&&!I&&(Be.deltaY*=10),Be}function Ce(Z){Z.key==="Control"&&(I=!0,t.domElement.getRootNode().addEventListener("keyup",Ee,{passive:!0,capture:!0}))}function Ee(Z){Z.key==="Control"&&(I=!1,t.domElement.getRootNode().removeEventListener("keyup",Ee,{passive:!0,capture:!0}))}function ce(Z){t.enabled===!1||t.enablePan===!1||ne(Z)}function le(Z){switch(qe(Z),l.length){case 1:switch(t.touches.ONE){case qa.ROTATE:if(t.enableRotate===!1)return;K(Z),a=r.TOUCH_ROTATE;break;case qa.PAN:if(t.enablePan===!1)return;_(Z),a=r.TOUCH_PAN;break;default:a=r.NONE}break;case 2:switch(t.touches.TWO){case qa.DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;$(Z),a=r.TOUCH_DOLLY_PAN;break;case qa.DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;te(Z),a=r.TOUCH_DOLLY_ROTATE;break;default:a=r.NONE}break;default:a=r.NONE}a!==r.NONE&&t.dispatchEvent(qf)}function xe(Z){switch(qe(Z),a){case r.TOUCH_ROTATE:if(t.enableRotate===!1)return;j(Z),t.update();break;case r.TOUCH_PAN:if(t.enablePan===!1)return;O(Z),t.update();break;case r.TOUCH_DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;G(Z),t.update();break;case r.TOUCH_DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;re(Z),t.update();break;default:a=r.NONE}}function Qe(Z){t.enabled!==!1&&Z.preventDefault()}function Le(Z){l.push(Z.pointerId)}function Ge(Z){delete E[Z.pointerId];for(let ge=0;ge<l.length;ge++)if(l[ge]==Z.pointerId){l.splice(ge,1);return}}function be(Z){for(let ge=0;ge<l.length;ge++)if(l[ge]==Z.pointerId)return!0;return!1}function qe(Z){let ge=E[Z.pointerId];ge===void 0&&(ge=new De,E[Z.pointerId]=ge),ge.set(Z.pageX,Z.pageY)}function Se(Z){let ge=Z.pointerId===l[0]?l[1]:l[0];return E[ge]}t.domElement.addEventListener("contextmenu",Qe),t.domElement.addEventListener("pointerdown",ie),t.domElement.addEventListener("pointercancel",fe),t.domElement.addEventListener("wheel",we,{passive:!1}),t.domElement.getRootNode().addEventListener("keydown",Ce,{passive:!0,capture:!0}),this.update()}};var L4=18/36;function Ec(e){return 2*Math.atan(L4/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(Ec(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Vf=-.135;function F4(e){let o=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Vf+o*(-.2068-Vf))*n}var kp=.122,K8={w:3840,h:1600,ax:3840*(.5-Vf),ay:1600*(.5+kp)};function Tp({canvas:e}){let o=new Vi(Ec(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:kp,hold:1};function t(){o.setViewOffset(innerWidth,innerHeight,F4(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}t();let r=new oe(3,4.45,120),a=new oe(8,4.45,0);o.position.copy(r);let s=new wc(o,e);s.target.copy(a),s.enableDamping=!0,s.dampingFactor=.06,s.minDistance=6,s.maxDistance=320,s.maxPolarAngle=Math.PI*.495;let A=null,h=()=>{};function d(m){A=m.FLY,h=()=>m.syncFromCamera()}function p(m,g,B,y,x,b){return o.position.set(m,g,B),o.lookAt(y,x,b),h(),{eye:o.position.toArray(),yaw:A.yaw,pitch:A.pitch}}function f(m){if(A.on=m==="fly",A.on)s.update(),h(),s.enabled=!1;else{let B=new oe;o.getWorldDirection(B),s.target.copy(o.position).addScaledVector(B,60),o.rotation.z=0,o.fov=A.fov0,t(),s.enabled=!0,s.update()}let g=document.getElementById("c-cam");g&&g.value!==m&&(g.value=m)}function i(){s.enabled=!1,o.position.copy(r),s.target.copy(a),o.up.set(0,1,0),o.lookAt(a),o.rotation.z=0,o.aspect=innerWidth/innerHeight,o.fov=A.fov0=Ec(o.aspect),t(),o.updateProjectionMatrix(),A.on=!0,h();let m=document.getElementById("c-cam");m&&(m.value="fly")}let u=1.33;function c(){i(),o.position.lerpVectors(a,r,u),s.target.copy(a)}return{camera:o,controls:s,heroFov:Ec,HORIZON:n,applyHorizon:t,HERO_POS:r,HERO_TARGET:a,DEFAULT_PULLBACK:u,LOOKAT:p,setCamMode:f,restoreHero:i,restoreDefault:c,bindFly:d}}var Mo=.008333333333333333,H4=Mo*Mo,Kf=Math.exp(-.7*Mo),N4=28,Mi=class{constructor({nx:o,ny:n,positions:t,pins:r}){this.nx=o,this.ny=n,this.rest=Float64Array.from(t),this.x=Float64Array.from(t),this.previous=Float64Array.from(t),this.velocity=new Float64Array(t.length),this.inv=new Float64Array(t.length/3).fill(1);for(let d of r)this.inv[d]=0;this.pins=r;let a=[];this.accumulator=0,this.time=0;let s=(d,p,f)=>{let i=Math.hypot(...[0,1,2].map(u=>t[d*3+u]-t[p*3+u]));a.push({a:d,b:p,length:i,compliance:f})};for(let d=0;d<n;d++)for(let p=0;p<o;p++){let f=d*o+p;p+1<o&&s(f,f+1,1e-8),d+1<n&&s(f,f+o,1e-8),p+1<o&&d+1<n&&(s(f,f+o+1,5e-8),s(f+1,f+o,5e-8)),p+2<o&&s(f,f+2,2e-4),d+2<n&&s(f,f+2*o,2e-4)}let A=a.filter(d=>this.inv[d.a]+this.inv[d.b]>0),h=A.length;this.ends=new Int32Array(h*2),this.length=new Float64Array(h),this.alpha=new Float64Array(h),this.lambda=new Float64Array(h),this.share=new Float64Array(h),this.give=new Float64Array(h*2),A.forEach((d,p)=>{this.give[p*2]=this.inv[d.a],this.give[p*2+1]=this.inv[d.b],this.ends[p*2]=d.a*3,this.ends[p*2+1]=d.b*3,this.length[p]=d.length,this.alpha[p]=d.compliance/H4,this.share[p]=1/(this.inv[d.a]+this.inv[d.b]+this.alpha[p])}),this.taut=a.filter(d=>d.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let d=0;d<this.inv.length;d++){let p=r[0],f=1/0;for(let i of r){let u=Math.hypot(...[0,1,2].map(c=>t[d*3+c]-t[i*3+c]));u<f&&(f=u,p=i)}this.tetherPin[d]=p*3,this.tetherLength[d]=f*1.015}}step(o,n,t=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(o,.1)),.1);this.accumulator+1e-10>=Mo;)this.substep(n,t),this.accumulator-=Mo}substep(o,n){let{x:t,previous:r,velocity:a,inv:s,rest:A,nx:h,ny:d}=this,p=s.length;r.set(t),this.time+=Mo;let f=this.time*2.6,i=this.time*4.3;for(let v=0,l=0,E=0;v<p;v++,++E===h&&(E=0,l++)){let I=v*3;if(!s[v]){t[I]=A[I],t[I+1]=A[I+1],t[I+2]=A[I+2],a[I]=a[I+1]=a[I+2]=0;continue}let C=E>0?I-3:I,S=E+1<h?I+3:I,M=l>0?I-3*h:I,Q=l+1<d?I+3*h:I,z=r[S]-r[C],T=r[S+1]-r[C+1],k=r[S+2]-r[C+2],D=r[Q]-r[M],R=r[Q+1]-r[M+1],L=r[Q+2]-r[M+2],P=T*L-k*R,W=k*D-z*L,N=z*R-T*D,V=Math.sqrt(P*P+W*W+N*N)||1;P/=V,W/=V,N/=V;let H=o(r[I],r[I+1],r[I+2]),q=H[0],J=H[1],X=q-a[I],ne=-a[I+1],K=J-a[I+2],_=X*P+ne*W+K*N,F=Math.sqrt(q*q+J*J),$=Math.max(0,Math.min(1,(3.5-F)/1.5)),te=1+3*$*$*(3-2*$),j=A[I]*.72+A[I+2]*.61,O=$*Math.min(1.3,F*1.35)*(.72*Math.sin(f+j+A[I+1]*.65)+.28*Math.sin(i+j*1.7-A[I+1]*1.2)),U=_+O,G=Math.max(-28,Math.min(28,1.05*te*U*Math.abs(U))),re=(.06+.18*Math.min(10,Math.sqrt(X*X+ne*ne+K*K)))*(1+1.8*$);a[I]=(a[I]+(G*P+re*(X-_*P))*Mo)*Kf,a[I+1]=(a[I+1]+(G*W+re*(ne-_*W)-9.81)*Mo)*Kf,a[I+2]=(a[I+2]+(G*N+re*(K-_*N))*Mo)*Kf,t[I]+=a[I]*Mo,t[I+1]+=a[I+1]*Mo,t[I+2]+=a[I+2]*Mo}let{ends:u,give:c,length:m,alpha:g,lambda:B,share:y,tetherPin:x,tetherLength:b}=this,w=m.length;B.fill(0);for(let v=0;v<N4;v++){for(let l=0;l<w;l++){let E=u[l*2],I=u[l*2+1],C=t[I]-t[E],S=t[I+1]-t[E+1],M=t[I+2]-t[E+2],Q=Math.sqrt(C*C+S*S+M*M)||1e-9,z=(m[l]-Q-g[l]*B[l])*y[l];B[l]+=z;let T=z/Q,k=c[l*2]*T,D=c[l*2+1]*T;t[E]-=k*C,t[E+1]-=k*S,t[E+2]-=k*M,t[I]+=D*C,t[I+1]+=D*S,t[I+2]+=D*M}for(let l=0;l<p;l++)if(s[l]){let E=l*3,I=x[l],C=b[l],S=t[E]-A[I],M=t[E+1]-A[I+1],Q=t[E+2]-A[I+2],z=S*S+M*M+Q*Q;if(z>C*C){let T=C/Math.sqrt(z);t[E]=A[I]+S*T,t[E+1]=A[I+1]+M*T,t[E+2]=A[I+2]+Q*T}t[E+1]<n&&(t[E+1]=n)}}for(let v=0;v<p;v++)if(s[v]){let l=v*3;a[l]=(t[l]-r[l])/Mo,a[l+1]=(t[l+1]-r[l+1])/Mo,a[l+2]=(t[l+2]-r[l+2])/Mo}}maxStretch(){return Math.max(...this.taut.map(o=>Math.hypot(...[0,1,2].map(n=>this.x[o.a*3+n]-this.x[o.b*3+n]))/o.length))}};function Dp(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),P4(e)}function P4(e){return(e.parent?e.parent.matrixWorld.clone().invert():new je).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new lt().setFromObject(e)}function zp(e,o){let n=new Map,t=[],r=new Float64Array(e.length);for(let a=0;a<o.length;a+=3){let[s,A,h]=[o[a]*3,o[a+1]*3,o[a+2]*3],d=(f,i,u)=>e[f+u]-e[i+u],p=[0,1,2].map(f=>{let i=(f+1)%3,u=(f+2)%3;return d(h,A,i)*d(s,A,u)-d(h,A,u)*d(s,A,i)});for(let f of[s,A,h])for(let i=0;i<3;i++)r[f+i]+=p[i]}for(let a=0;a<r.length;a+=3){let s=1/(Math.hypot(r[a],r[a+1],r[a+2])||1);r[a]*=s,r[a+1]*=s,r[a+2]*=s}for(let a=0;a<e.length/3;a++){let s=Math.round(e[a*3]*2e4)+","+Math.round(e[a*3+1]*2e4)+","+Math.round(e[a*3+2]*2e4),A=n.get(s);if(!A){n.set(s,[[a]]);continue}let h=A.find(([d])=>r[d*3]*r[a*3]+r[d*3+1]*r[a*3+1]+r[d*3+2]*r[a*3+2]>.15);h?h.push(a):A.push([a])}for(let a of n.values())for(let s of a)s.length>1&&t.push(s.length,...s);return Int32Array.from(t)}function _p(e,o){for(let n=0;n<o.length;n+=o[n]+1){let t=0,r=0,a=0,s=n+1+o[n];for(let h=n+1;h<s;h++){let d=o[h]*3;t+=e[d],r+=e[d+1],a+=e[d+2]}let A=1/(Math.sqrt(t*t+r*r+a*a)||1);t*=A,r*=A,a*=A;for(let h=n+1;h<s;h++){let d=o[h]*3;e[d]=t,e[d+1]=r,e[d+2]=a}}}function G4(e){return e.garments.map(({patch:o,binding:n})=>{let t=new Int32Array(n.length),r=new Int32Array(4*t.length),a=new Float64Array(r.length),s=new Float64Array(t.length);for(let A=0;A<t.length;A++){let h=n[A];t[A]=h.id,s[A]=h.blend,r.set(h.keys,A*4),a.set(h.weights,A*4)}return{nx:o.nx,ny:o.ny,positions:Array.from(o.rest),pins:Array.from(o.pins),ids:t,keys:r,weights:a,blend:s}})}var O4=1/30;function Lp(e,o,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(t){let r=this.bind(t);for(;!r.next().done;);},async prepare(t,r){let a=this.bind(t),s=performance.now();for(;!a.next().done;)performance.now()-s<4||(await r(),s=performance.now())},*bind(t){let r=t.geometry,a=r.attributes.position,s=Float32Array.from(a.array),A=a.count;t.updateWorldMatrix(!0,!1);for(let T=0;T<A;T++)s[T*3+1]=-a.getZ(T),s[T*3+2]=a.getY(T);let h=t.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),d=new e.Vector3(1,0,0).transformDirection(h),p=new e.Vector3(d.z,0,-d.x),f=T=>.208+.12*T*T,i=new Uint8Array(A),u=Int32Array.from({length:A},(T,k)=>k),c=T=>{for(;u[T]!==T;)u[T]=u[u[T]],T=u[T];return T},m=(T,k)=>{i[T]&&i[k]&&(u[c(T)]=c(k))},g=new Map;for(let T=0;T<A;T++){T%2048||(yield);let k=s[T*3],D=s[T*3+2];if(i[T]=Math.abs(k)<.858&&D<f(k)-.012,!i[T])continue;let R=k>.704?1:0,L=Math.round(k*1e4),P=Math.round(s[T*3+1]*1e4),W=Math.round(D*1e4),N=Math.abs(L)<5e4&&Math.abs(P)<5e4&&Math.abs(W)<5e4?(((L+5e4)*100001+(P+5e4))*100001+(W+5e4))*2+R:`${L},${P},${W},${R}`;g.has(N)?m(T,g.get(N)):g.set(N,T)}let B=r.index?.array||Uint32Array.from({length:A},(T,k)=>k);for(let T=0;T<B.length;T+=3)for(let k=0;k<3;k++){!k&&!(T%6144)&&(yield);let D=B[T+k],R=B[T+(k+1)%3];s[D*3]>.704==s[R*3]>.704&&m(D,R)}let y=new Map;for(let T=0;T<A;T++){if(T%4096||(yield),!i[T])continue;let k=c(T);y.has(k)||y.set(k,[]),y.get(k).push(T)}let x=[...y.values()].filter(T=>T.length>150),b=.004,w=.003,v=new Map,l=new Uint8Array(A),E=(T,k,D)=>Math.abs(T)<5e4&&Math.abs(k)<5e4&&Math.abs(D)<5e4?((T+5e4)*100001+(k+5e4))*100001+(D+5e4):`${T},${k},${D}`,I=0;for(let T=0;T<x.length;T++)for(let k of x[T]){I++%1024||(yield),l[k]=1;let D=E(Math.floor(s[k*3]/b),Math.floor(s[k*3+1]/b),Math.floor(s[k*3+2]/b));v.has(D)||v.set(D,[]),v.get(D).push({id:k,garment:T})}for(let T=0;T<A;T++)if(i[T]&&!l[T]){I++%384||(yield);let k=s[T*3],D=s[T*3+1],R=s[T*3+2],L=Math.floor(k/b),P=Math.floor(D/b),W=Math.floor(R/b),N=-1,V=w*w;for(let H=-1;H<=1;H++)for(let q=-1;q<=1;q++)for(let J=-1;J<=1;J++)for(let X of v.get(E(L+H,P+q,W+J))||[]){let ne=X.id*3,K=k-s[ne],_=D-s[ne+1],F=R-s[ne+2],$=K*K+_*_+F*F;$<V&&(V=$,N=X.garment)}N>=0&&x[N].push(T)}yield,Dp(t),r.computeBoundingSphere(),t.boundingSphere=r.boundingSphere.clone(),t.boundingSphere.radius+=3,t.frustumCulled=!0;let C=new Int8Array(A).fill(-1);x.forEach((T,k)=>{for(let D of T)C[D]=k});let S=this.line=bu(r,T=>C[T]>=0);r.index&&r.setIndex(S.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let M=[];for(let T of x){let k=1/0,D=-1/0,R=1/0;for(let X of T)k=Math.min(k,s[X*3]),D=Math.max(D,s[X*3]),R=Math.min(R,s[X*3+2]);let L=h.getMaxScaleOnAxis(),P=(D-k)*L,W=Math.max(5,Math.ceil(P/.09)+1),N=Math.max(5,Math.ceil((f((k+D)/2)-R)*L/.09)+1),V=[],H=new e.Vector3;for(let X=0;X<N;X++)for(let ne=0;ne<W;ne++){let K=k+(D-k)*ne/(W-1),_=X/(N-1);H.set(K,0,f(K)+(R-f(K))*_).applyMatrix4(h),V.push(...H.toArray())}let q=new Mi({nx:W,ny:N,positions:V,pins:[0,W-1]}),J=[];for(let X of T){I++%1024||(yield);let ne=s[X*3],K=s[X*3+2],_=Math.max(0,Math.min(W-1.00001,(ne-k)/(D-k)*(W-1))),F=Math.max(0,Math.min(N-1.00001,(f(ne)-K)/(f(ne)-R)*(N-1))),$=Math.floor(_),te=Math.floor(F),j=_-$,O=F-te,U=[te*W+$,te*W+$+1,(te+1)*W+$,(te+1)*W+$+1],G=[(1-j)*(1-O),j*(1-O),(1-j)*O,j*O],re=(f(ne)-K)*L,ie=Math.min(1,Math.max(0,(re-.03)/.09));J.push({id:X,keys:U,weights:G,blend:ie})}this.garments.push({patch:q,binding:J,normal:p}),M.push({ids:T,w:(D-k)*L,x:(k+D)/2,at:X=>[(s[X*3]-k)*L,(f(s[X*3])-s[X*3+2])*L]})}yield;let Q=gu(A,M.sort((T,k)=>T.x-k.x),r.index?.array),z=M.map(T=>{let k=Math.ceil(T.w*100)+1,D=new Float64Array(k),R=new Uint16Array(k);for(let L of T.ids)if(Q[L*4+1]<900){let W=Math.min(k-1,Math.floor(Q[L*4]/100));D[W]+=Q[L*4+2],R[W]++}return L=>{let P=L*100-.5,W=Math.floor(P),N=V=>{for(let H=0;H<9;H++)for(let q of[V-H,V+H])if(q>=0&&q<k&&R[q])return D[q]/R[q];return 0};return N(W)+(N(W+1)-N(W))*(P-W)}});for(let T of S.strays){let k=-1,D=null,R=.1;M.forEach((L,P)=>{let W=L.at(T),N=Math.max(-W[0],W[0]-L.w,0);(N<R||N===R&&k>=0&&L.w<M[k].w)&&(R=N,k=P,D=[Math.min(L.w,Math.max(0,W[0])),Math.max(0,W[1])])}),k>=0&&(Q[T*4]=D[0]*1e4,Q[T*4+1]=D[1]*1e4,Q[T*4+2]=z[k](D[0]),Q[T*4+3]=k+2)}r.setAttribute("aCloth",new e.BufferAttribute(Q,4)),this.mesh=t,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((T,k)=>T+k.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(t){let r;try{r=new Worker(t.url,{type:"module"})}catch(p){console.warn("cloth worker unavailable, solving on the main thread",p);return}let a=this.mesh.geometry,s=a.index?Int32Array.from(a.index.array):Int32Array.from({length:this.position.count},(p,f)=>f);r.onmessage=p=>{let f=p.data;if(f.type==="ready"){this.affected=f.affected,this.normal.array.set(f.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(f.type==="result"){let i=new Float32Array(f.data),u=i.length,c=this.from;if(!this.to)this.from=i.slice();else if(this.alpha===1)this.from=this.to;else{let B=this.from,y=this.to,x=this.alpha;for(let b=0;b<u;b++)B[b]+=(y[b]-B[b])*x;c=y}let m=performance.now(),g=this.lastResultAt?(m-this.lastResultAt)/1e3:0;this.lastResultAt=m,this.to=i,this.alpha=0,this.blendDt=Math.max(f.dt||0,Math.min(g,.25),.001),this.buffer=c?c.buffer:null,this.inFlight=!1,this.lastMaxStretch=f.maxStretch}},r.onerror=p=>{console.warn("cloth worker failed, solving on the main thread",p.message||p),this.worker=null,this.workerReady=!1,this.inFlight=!1};let A=Float32Array.from(this.rest),h=G4(this),d=[s.buffer,A.buffer];for(let p of h)d.push(p.keys.buffer,p.weights.buffer,p.blend.buffer,p.ids.buffer);r.postMessage({type:"init",rest:A,index:s,garments:h,dir:t.dir,top:t.top},d),this.worker=r,this.cfg=t},step(t){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+t,O4);let s=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(s&&this.ran>8)){let[A,h]=this.cfg.state(),d=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:A,adv:h,buffer:d},d?[d]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+t/this.blendDt),s)return;let A=this.from,h=this.to,d=this.alpha,p=this.position.array,f=this.normal.array,i=this.affected;for(let u=0;u<i.length;u++){let c=i[u]*3,m=u*6;p[c]=A[m]+(h[m]-A[m])*d,p[c+1]=A[m+1]+(h[m+1]-A[m+1])*d,p[c+2]=A[m+2]+(h[m+2]-A[m+2])*d;let g=A[m+3]+(h[m+3]-A[m+3])*d,B=A[m+4]+(h[m+4]-A[m+4])*d,y=A[m+5]+(h[m+5]-A[m+5])*d,x=Math.sqrt(g*g+B*B+y*y)||1;f[c]=g/x,f[c+1]=B/x,f[c+2]=y/x}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,a=this.normal.array;for(let{patch:s,binding:A}of this.garments){s.step(t,o);for(let{id:h,keys:d,weights:p,blend:f}of A)for(let i=0;i<3;i++){let u=0;for(let c=0;c<4;c++)u+=(s.x[d[c]*3+i]-s.rest[d[c]*3+i])*p[c];r[h*3+i]=this.rest[h*3+i]+u*f,a[h*3+i]=this.restNormal[h*3+i]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),_p(this.normal.array,this.joined||=zp(this.rest,this.mesh.geometry.index.array))}}}function Fp({islandTop:e,clothWorkerUrl:o,syncCloth:n,field:t=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new oe(.9207,.3903,0)}},a=e;function s(y,x){let b=Math.sin(y*127.1+x*311.7)*43758.5453;return b-Math.floor(b)}let A=new Float64Array(256*6).fill(NaN);function h(y,x,b){A[y]=x,A[y+1]=b,A[y+2]=s(x,b),A[y+3]=s(x+1,b),A[y+4]=s(x,b+1),A[y+5]=s(x+1,b+1)}function d(y,x){let b=((x&15)*16+(y&15))*6;return(A[b]!==y||A[b+1]!==x)&&h(b,y,x),b+2}function p(y,x){let b=Math.floor(y),w=Math.floor(x),v=y-b,l=x-w;v=v*v*(3-2*v),l=l*l*(3-2*l);let E=d(b,w),I=A[E],C=A[E+1],S=A[E+2],M=A[E+3];return(I*(1-v)+C*v)*(1-l)+(S*(1-v)+M*v)*l}let f=Ds.toHalfFloat;function i(){let y=0,x=0;for(;y===0;)y=Math.random();for(;x===0;)x=Math.random();return Math.sqrt(-2*Math.log(y))*Math.cos(2*Math.PI*x)}let u={x:NaN,y:NaN,z:NaN},c={dir:new De(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(y){let b=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*y+b*Math.sqrt(y)*i(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*y,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(y,x,b,w){return u.x=y,u.y=x,u.z=b,this.atPoint(u,w)},atPoint({x:y,y:x,z:b},w){let v=this.dir,l=y*v.x+b*v.y-this.adv,E=-y*v.y+b*v.x,I=p(l*.04,E*.1),C=p(l*.17+7.3,E*.24-3.1),S=.45+1*I+.35*(C-.5),M=.55+.45*Math.min(Math.max((x-a+.4)/5,0),1),Q=this.U*S*M,z=(C-.5)*.45,T=Math.cos(z),k=Math.sin(z);return w.x=Q*(v.x*T-v.y*k),w.y=Q*(v.x*k+v.y*T),w}},m={W:t[0],H:t[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new De},uSize:{value:new De(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(y){this.box=y;let x=this.W*this.H;this.d=new Float32Array(x*2),this.v=new Float32Array(x*2),this.w0=new Float32Array(x);for(let b=0;b<this.H;b++)for(let w=0;w<this.W;w++)this.w0[b*this.W+w]=2*Math.PI*(1.15+.09*(p(w*.11,b*.13)-.5));this.data=new Uint16Array(x*4),this.tex=new Jo(this.data,this.W,this.H,No,Ho),this.tex.minFilter=this.tex.magFilter=Ao,this.tex.wrapS=this.tex.wrapT=Wi,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(y.min.x,y.min.z),this.uSize.value.set(y.max.x-y.min.x,y.max.z-y.min.z)},step(y){if(!this.box)return;let{W:x,H:b,d:w,v,w0:l,data:E}=this,I=this.uSize.value.x/x,C=this.uSize.value.y/b,S=this.uMin.value.x,M=this.uMin.value.y,Q=.38,z=.7,T=.16,k=3,D=c.dir.x,R=c.dir.y,L=c.adv,P=c.U,W=.55+.45*Math.min(Math.max((a+.4-a+.4)/5,0),1),N=NaN,V=NaN,H=0,q=0,J=0,X=0,ne=NaN,K=NaN,_=0,F=0,$=0,te=0;for(let j=0;j<b;j++){let O=M+(j+.5)*C,U=O*R,G=O*D;for(let re=0;re<x;re++){let ie=j*x+re,ae=ie*2,fe=S+(re+.5)*I,Ae=fe*D+U-L,ye=-fe*R+G,we=Ae*.04,ve=ye*.1,Ce=Math.floor(we),Ee=Math.floor(ve);if(we-=Ce,ve-=Ee,we=we*we*(3-2*we),ve=ve*ve*(3-2*ve),Ce!==N||Ee!==V){N=Ce,V=Ee;let it=d(Ce,Ee);H=A[it],q=A[it+1],J=A[it+2],X=A[it+3]}let ce=(H*(1-we)+q*we)*(1-ve)+(J*(1-we)+X*we)*ve;if(we=Ae*.17+7.3,ve=ye*.24-3.1,Ce=Math.floor(we),Ee=Math.floor(ve),we-=Ce,ve-=Ee,we=we*we*(3-2*we),ve=ve*ve*(3-2*ve),Ce!==ne||Ee!==K){ne=Ce,K=Ee;let it=d(Ce,Ee);_=A[it],F=A[it+1],$=A[it+2],te=A[it+3]}let le=(_*(1-we)+F*we)*(1-ve)+($*(1-we)+te*we)*ve,xe=P*(.45+1*ce+.35*(le-.5))*W,Qe=(le-.5)*.45,Le=Math.cos(Qe),Ge=Math.sin(Qe),be=xe*(D*Le-R*Ge),qe=xe*(D*Ge+R*Le),Se=Math.sqrt(be*be+qe*qe),Fe=l[ie],Z=re>0?ae-2:ae,ge=re<x-1?ae+2:ae,Be=j>0?ae-2*x:ae,Oe=j<b-1?ae+2*x:ae,Te=w[Z]+w[ge]+w[Be]+w[Oe]-4*w[ae],dt=w[Z+1]+w[ge+1]+w[Be+1]+w[Oe+1]-4*w[ae+1],at=z*Se*be-Fe*Fe*w[ae]-2*Q*Fe*v[ae]+k*Te,Ct=z*Se*qe-Fe*Fe*w[ae+1]-2*Q*Fe*v[ae+1]+k*dt;v[ae]+=at*y,v[ae+1]+=Ct*y,w[ae]+=v[ae]*y,w[ae+1]+=v[ae+1]*y;let ht=Math.sqrt(w[ae]*w[ae]+w[ae+1]*w[ae+1]);ht>T&&(w[ae]*=T/ht,w[ae+1]*=T/ht),E[ie*4]=f(w[ae]),E[ie*4+1]=f(w[ae+1]),E[ie*4+2]=f(Se)}}this.tex.needsUpdate=!0}},g=new De,B=Lp(Ve,(y,x,b)=>(c.at(y,x,b,g),[g.x,g.y]),n?null:{url:o,dir:c.dir.toArray(),top:a,state:()=>[c.U,c.adv]});return{WIND:r,Wind:c,Grass:m,Cloth:B}}function Hp({onReport:e,onEnd:o}){let n=document.getElementById("loading"),t=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),a=-1,s=0,A=0,h=0,d="loading",p=u=>{if(!Number.isFinite(u))return;s=Math.max(s,Math.min(1,u));let c=s===1?100:Math.min(99,Math.round(s*100));c!==a&&(a=c,n?.report?.(c),t&&(t.style.transform="scaleX("+c/100+")"),r&&(r.textContent=c+"%"),n&&n.setAttribute("aria-valuenow",String(c)))},f=u=>{Number.isFinite(u)&&(A=Math.max(A,u),p(A))},i=u=>{clearInterval(h),h=setInterval(()=>{if(s>=u-5e-4){clearInterval(h);return}p(Math.max(A,s+(u-s)*.08))},120)};return p(.02),e(u=>{if(u.type==="progress"&&u.total)f(.02+.43*Math.min(1,u.loaded/u.total));else if(u.type==="stage"){let c={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[u.stage];c&&typeof u.frac=="number"?(clearInterval(h),f(c[0]+(c[1]-c[0])*Math.min(1,u.frac))):c&&(f(c[0]),i(u.stage==="warming"?.855:c[1]))}else u.type==="ready"&&(clearInterval(h),f(1))}),addEventListener("message",u=>{u.origin!==location.origin||u.source!==window.parent||!u.data||d==="done"||u.data.isola==="progress"&&typeof u.data.f=="number"&&f(Math.min(.99,u.data.f))}),{ready(){d!=="done"&&(d="done",clearInterval(h),o())},get state(){return d}}}var Np=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),W4=e=>Math.atan2(Math.sin(e),Math.cos(e)),U4=1.9;function Pp({camera:e,canvas:o,FLY:n,moving:t,groundY:r,trunk:a,onChange:s,enabled:A,lens:h=()=>{}}){let d={up:.79,ahead:-.02,reach:.09,wide:{fov:48,pitch:.02},tall:{fov:64,pitch:.035},open:40.2,near:.12,down:-1.15,high:.75},p=(_=innerWidth/innerHeight)=>{let F=Np((_-.5)/1.1),$=d.tall,te=d.wide,j=$.fov+(te.fov-$.fov)*F,O=2*Math.atan(Math.tan(d.open*Math.PI/180)/_)*180/Math.PI;return{fov:Math.min(j,Math.max(32,O)),pitch:$.pitch+(te.pitch-$.pitch)*F}},f=0,i=_=>{_===f&&!_||(f=_,h(_,p().fov,d.near))},u=null,c=[],m="free",g=null,B=new gA,y=new De;function x(_){_.updateWorldMatrix(!0,!1);let F=_.geometry;F.boundingBox||F.computeBoundingBox();let $=F.boundingBox.clone(),te=F.attributes.position,j=-1/0,O=new oe,U=($.max.x-$.min.x)*.2,G=($.min.z+$.max.z)/2;if(te&&te.array)for(let fe=0;fe<te.count;fe++)O.fromBufferAttribute(te,fe),Math.abs(O.x)<U&&O.z>G&&O.y>j&&(j=O.y);Number.isFinite(j)||(j=$.min.y+($.max.y-$.min.y)*.4);let re=_.matrixWorld.clone(),ie=new oe(0,j,G+($.max.z-G)*.15).applyMatrix4(re),ae=new oe().setFromMatrixColumn(re,2);ae.y=0,ae.normalize(),u={mat:re,inv:re.clone().invert(),bb:$,seat:ie,fwd:ae}}function b(_,F=0){_.updateWorldMatrix(!0,!1);let $=_.geometry;$.boundingBox||$.computeBoundingBox();let te=$.boundingBox.clone();F&&te.expandByScalar(-F),c.push({inv:_.matrixWorld.clone().invert(),bb:te})}let w=new oe,v=new oe,l=new lt,E=new qi,I=new oe;function C(_,F,$,te,j){if(w.copy($.origin).applyMatrix4(_),v.copy($.direction).transformDirection(_),l.copy(F),te){let O=new oe().setFromMatrixColumn(j,0).length(),U=new oe().setFromMatrixColumn(j,1).length(),G=new oe().setFromMatrixColumn(j,2).length();l.min.x-=te/O,l.max.x+=te/O,l.min.y-=te/U,l.max.y+=te/U,l.min.z-=te/G,l.max.z+=te/G}return E.set(w,v),E.intersectBox(l,I)?I.applyMatrix4(_.clone().invert()).distanceTo($.origin):1/0}function S(_,F,$){if(!u||!A())return!1;let te=o.getBoundingClientRect();y.set((_-te.left)/te.width*2-1,-((F-te.top)/te.height)*2+1),e.updateMatrixWorld(),B.setFromCamera(y,e);let j=B.ray,O=u.seat.distanceTo(j.origin),U=te.height/2/Math.tan(e.fov*Math.PI/360),G=Math.max(.05,($?14:4)*O/U),re=C(u.inv,u.bb,j,G,u.mat);if(!Number.isFinite(re))return!1;for(let ie of c)if(C(ie.inv,ie.bb,j,0,null)<re-.3)return!1;if(a()){let ie=a(),ae=j.origin.x-ie.x,fe=j.origin.z-ie.z,Ae=j.direction.x,ye=j.direction.z,we=Ae*Ae+ye*ye,ve=2*(ae*Ae+fe*ye),Ce=ae*ae+fe*fe-.6*.6,Ee=ve*ve-4*we*Ce;if(we>1e-9&&Ee>0){let ce=(-ve-Math.sqrt(Ee))/(2*we);if(ce>0&&ce<re-.3&&j.origin.y+j.direction.y*ce<ie.top)return!1}}return!0}let M=(_,F,$,te=new oe)=>te.set(u.seat.x+u.fwd.x*$-u.fwd.z*_,u.seat.y+F,u.seat.z+u.fwd.z*$+u.fwd.x*_),Q=()=>Math.atan2(-u.fwd.x,-u.fwd.z);function z(_,F,$=new oe){let te=Math.cos(F),j=d.reach;return M(0,d.up,d.ahead-j,$),$.x-=Math.sin(_)*te*j,$.z-=Math.cos(_)*te*j,$.y+=Math.sin(F)*j,$}let T=()=>{let _=Q(),{pitch:F}=p();return{pos:z(_,F),yaw:_,pitch:F}};function k(){let _=new oe;u.mat.decompose(new oe,new Xt,_);let F=u.seat.clone().applyMatrix4(u.inv),$=M(0,0,(u.bb.max.z-F.z)*_.z+U4+.35),te=a();if(te){let j=$.x-te.x,O=$.z-te.z,U=Math.hypot(j,O);if(U<te.r+.2){let G=(te.r+.2)/Math.max(U,.001);$.x=te.x+j*G,$.z=te.z+O*G}}return $.y=Math.max(1.2,r($.x,$.z)+1.8),{pos:$,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function D(_){for(let F=1;F<_.length;F++)_[F].yaw=_[F-1].yaw+W4(_[F].yaw-_[F-1].yaw);return Object.fromEntries([["x",F=>F.pos.x],["y",F=>F.pos.y],["z",F=>F.pos.z],["yaw",F=>F.yaw],["pitch",F=>F.pitch]].map(([F,$])=>{let te={t:_.map(G=>G.t),v:_.map($),m:null},{t:j,v:O}=te,U=O.length-1;return te.m=O.map((G,re)=>{if(!re||re===U)return 0;let ie=(O[re]-O[re-1])/(j[re]-j[re-1]),ae=(O[re+1]-O[re])/(j[re+1]-j[re]);return ie*ae<=0?0:3*(j[re+1]-j[re-1])/((2*j[re+1]-j[re]-j[re-1])/ie+(j[re+1]+j[re]-2*j[re-1])/ae)}),[F,te]}))}function R(_,F){let{t:$,v:te,m:j}=_,O=0;for(;O<$.length-2&&F>$[O+1];)O++;let U=$[O+1]-$[O],G=Math.min(1,Math.max(0,(F-$[O])/U)),re=G*G*(3-2*G),ie=G*G*G;return te[O]+(te[O+1]-te[O])*re+U*((ie-2*G*G+G)*j[O]+(ie-G*G)*j[O+1])}function L(_,F){g={lens:f,T:_.at(-1).t,line:_.at(-1).t>0?D(_):null,end:_.at(-1),t:0,next:F}}let P=()=>({t:0,pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch});function W(){let _=P(),F=_.pos,$=F.x-u.seat.x,te=F.z-u.seat.z,j=u.fwd,O=-$*j.z+te*j.x,U=$*j.x+te*j.z,G=T(),re=[_],ie=ce=>Math.atan2(ce.x-u.seat.x,ce.z-u.seat.z),ae=O<0?-1:1,fe=0,Ae=a(),ye=(ce,le,xe,Qe)=>re.push({t:fe+=ce,pos:le,yaw:xe,pitch:Qe}),we=()=>re.at(-1).pos,ve=ce=>Math.min(2.6,.35+Math.pow(we().distanceTo(ce),.62)*.42);if(U<.9&&!(Math.abs(O)<1.2&&U>.2)){if(Ae){let le=M(ae*1.95,0,-.1),xe=le.x-F.x,Qe=le.z-F.z,Le=Math.min(1,Math.max(0,((Ae.x-F.x)*xe+(Ae.z-F.z)*Qe)/(xe*xe+Qe*Qe||1)));Math.hypot(F.x+xe*Le-Ae.x,F.z+Qe*Le-Ae.z)<1.1&&(ae=-ae)}if(Math.abs(O)<1.6||U<-.6){let le=M(ae*1.95,1.02,-.15);ye(ve(le),le,ie(le),-.3)}let ce=M(ae*1.15,1.03,.95);ye(ve(ce),ce,G.yaw+ae*.85,-.42)}else{if(Math.abs(O)>1.4&&(ae=Math.sign(O)),U>1.9){let le=M(Math.max(-2,Math.min(2,O*.45+ae*.5)),1.1,Math.max(1.5,Math.min(3,U*.4)));ye(ve(le),le,ie(le),-.36)}let ce=M(ae*Math.min(.9,Math.abs(O)),1.03,1.05);ye(ve(ce),ce,G.yaw+ae*1,-.4)}let Ce=-.92,Ee=z(G.yaw,Ce);return Ee.y-=.035,ye(1.25,Ee,G.yaw,Ce),ye(1.7,G.pos,G.yaw,G.pitch),re}function N(_){!u||m==="in"||m==="seated"||(m="in",s(!0),L(_?[{t:0,...T()}]:W(),"seated"),_&&H(0))}function V(){if(m!=="seated"&&m!=="in")return;let _=P(),F=k(),$=m==="seated"||e.position.distanceTo(u.seat)<1.6;m="out",s(!1),L($?[_,{t:.55,pos:M(0,1,.75),yaw:_.yaw,pitch:Math.max(-.32,Math.min(_.pitch,F.pitch)-.1)},{t:1.35,...F}]:[_,{t:1,...F}],"free")}function H(_){if(m!=="free"){if((m==="seated"||m==="in")&&t()&&V(),n.vel.set(0,0,0),g){let F=g,$=F.line;F.t=Math.min(F.T,F.t+_);let te=F.T>0?Np(F.t/F.T):1;$?(e.position.set(R($.x,F.t),R($.y,F.t),R($.z,F.t)),n.yaw=R($.yaw,F.t),n.pitch=R($.pitch,F.t)):(e.position.copy(F.end.pos),n.yaw=F.end.yaw,n.pitch=F.end.pitch),n.lookX=n.lookY=0,i(F.lens+((F.next==="seated"?1:0)-F.lens)*te),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),F.t>=F.T&&(m=F.next,g=null);return}m==="seated"&&(i(1),n.pitch=Math.max(d.down,Math.min(d.high,n.pitch)),z(n.yaw,n.pitch,e.position),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let q=null,J=0,X=0,ne=!1;o.addEventListener("pointerdown",_=>{_.isPrimary&&_.button===0&&(q={id:_.pointerId,x:_.clientX,y:_.clientY,t:performance.now()})}),addEventListener("pointerup",_=>{let F=q;if(q=null,!F||_.pointerId!==F.id)return;let $=_.pointerType!=="mouse",te=$?12:6;Math.hypot(_.clientX-F.x,_.clientY-F.y)>te||performance.now()-F.t>600||m==="free"&&S(_.clientX,_.clientY,$)&&N(!1)}),o.addEventListener("pointermove",_=>{if(_.pointerType!=="mouse"||_.buttons){ne&&K(!1);return}let F=_.clientX,$=_.clientY,te=()=>{J=performance.now(),K(m==="free"&&S(F,$,!1))};clearTimeout(X),performance.now()-J>60?te():X=setTimeout(te,60)}),o.addEventListener("pointerleave",()=>K(!1));function K(_){_!==ne&&(ne=_,document.body.classList.toggle("over-bench",_))}return{addBench:x,addOccluder:b,tick:H,sit:N,stand:V,pose:T,headAt:z,holds:()=>m!=="free",release(){m!=="free"&&(m="free",g=null,i(0),s(!1))},refit(){f&&h(f,p().fov,d.near)},lens:p,get state(){return m},get info(){return u&&{seat:u.seat.toArray(),fwd:u.fwd.toArray(),ground:r(u.seat.x,u.seat.z)}},LOOK:d}}function Gp(e,o){let n=e.matrixWorld.clone().invert(),t=new je,r=s0(n),a=new co,s=new lt,A=new oe,h=new oe,d=[],p=new WeakMap;function f(g){if(!g.isPerspectiveCamera||g.isArrayCamera||!e.visible)return 0;g.updateWorldMatrix(!0,!1),t.multiplyMatrices(n,g.matrixWorld),A.setFromMatrixPosition(t);let B=A.z>o.z[1]?1:A.z<o.z[0]?-1:0;if(!B||A.y<.2||A.y>3.2)return 0;let y=o.z[B>0?1:0];if(Math.abs(A.z-y)>5)return 0;t.multiply(g.projectionMatrixInverse);for(let x=0;x<4;x++)if(h.set(x&1?1:-1,x&2?1:-1,-1).applyMatrix4(t),(h.z-y)*B<.1||(h.sub(A),h.z*B>=0)||(h.multiplyScalar((y-.4*B-A.z)/h.z).add(A),!(h.x>o.x[0]+.6&&h.x<o.x[1]-.6&&h.y>-.35&&h.y<3.3)))return 0;return B}function i(g){g?.visible&&(g.visible=!1,d.push(g))}function u(g,B){if(!g.visible||g.castShadow||!g.geometry.boundingBox)return;let y=p.get(g);y||(g.updateWorldMatrix(!0,!1),y=g.geometry.boundingBox.clone().applyMatrix4(t.multiplyMatrices(n,g.matrixWorld)),p.set(g,y)),(B>0?y.max.z<o.z[1]-1.5:y.min.z>o.z[0]+1.5)&&i(g)}function c(g,B,y,x,b){let w=f(g);if(w){if(i(B),b){t.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse).multiply(e.matrixWorld),a.setFromProjectionMatrix(t);let v=o.z[w>0?1:0],l=(E,I)=>{!E.visible||!E.geometry.boundingBox||(s.copy(r.local(E,I)),w>0?s.min.z=Math.max(s.min.z,v-.45):s.max.z=Math.min(s.max.z,v+.45),(s.isEmpty()||!a.intersectsBox(s))&&r.omit(E))};for(let{mesh:E,drift:I}of b)l(E,I);for(let E of y)l(E.mesh,1.05);for(let E of x)for(let I of E.meshes)l(I,1.05);return}for(let v of y)u(v.mesh,w);for(let v of x)for(let l of v.meshes)u(l,w)}}function m(){for(r.end();d.length;)d.pop().visible=!0}return{covered:f,begin:c,end:m}}var q4="6.0.21",V4="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Op(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var Kp=typeof window>"u";function K4(e,o){if(!o)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),t=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,a=t?parseInt(t[1],10):void 0;return r!==void 0&&a!==void 0?r>=7&&a>r?a:r:r??a}var ma=(()=>{if(Kp)return;let{userAgent:e,platform:o,maxTouchPoints:n}=window.navigator,t=/(iphone|ipod|ipad)/i.test(e),r=o==="iPad"||o==="MacIntel"&&n>0,a=/android/i.test(e),s=K4(e,t||r);return{isIpad:r,isMobile:a||t||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:s}})(),Wp=34962;function Y4(e,o,n){if(!n)return[o];let t="801621810",r="8016218135",a="80162181161",s=ma?.isIpad?[["a7",a,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",t,15],["a12x",t,15],["a12z",t,15],["a14",t,15],["a15",t,15],["a16",t,15],["a17 pro",t,15],["m1",t,15],["m2",t,15],["m3",t,15],["m4",t,15],["m5",t,15]]:[["a7",a,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",t,15],["a12",t,15],["a13",t,15],["a14",t,15],["a15",t,15],["a16",t,15],["a17 pro",t,15],["a18",t,15],["a18 pro",t,15],["a19",t,15],["a19 pro",t,15]];if(!(ma?.iOSVersion!==void 0&&ma.iOSVersion>=14)){let A=$4(e);if(A==="80162181255")s=s.filter(([,,h])=>h>=14);else{let h=s.filter(([,d])=>d===A);h.length&&(s=h)}}return s=X4(s,ma?.iOSVersion,!!ma?.isIpad),s.map(([A])=>`apple ${A} gpu`)}var j4=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function J4(e,o){let n=j4.findLast(t=>e>=t.minIOS);return n?o?n.ipad:n.iphone:0}function X4(e,o,n){if(!o)return e;let t=J4(o,n);return t?e.filter(([r])=>{if(r.startsWith("m"))return!0;let a=/^a(\d+)/.exec(r);return a?parseInt(a[1],10)>=t:!0}):e}function $4(e){let o=e.createShader(35633),n=e.createShader(35632),t=e.createProgram();if(!(n&&o&&t))return;e.shaderSource(o,`
    precision highp float;
    attribute vec3 aPosition;
    varying float vvv;
    void main() {
      vvv = 0.31622776601683794;
      gl_Position = vec4(aPosition, 1.0);
    }
  `),e.shaderSource(n,`
    precision highp float;
    varying float vvv;
    void main() {
      vec4 enc = vec4(1.0, 255.0, 65025.0, 16581375.0) * vvv;
      enc = fract(enc);
      enc -= enc.yzww * vec4(1.0 / 255.0, 1.0 / 255.0, 1.0 / 255.0, 0.0);
      gl_FragColor = enc;
    }
  `),e.compileShader(o),e.compileShader(n),e.attachShader(t,o),e.attachShader(t,n),e.linkProgram(t),e.detachShader(t,o),e.detachShader(t,n),e.deleteShader(o),e.deleteShader(n),e.useProgram(t);let r=e.createBuffer();e.bindBuffer(Wp,r),e.bufferData(Wp,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let a=e.getAttribLocation(t,"aPosition");e.vertexAttribPointer(a,3,5126,!1,0,0),e.enableVertexAttribArray(a),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let s=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,s),e.deleteProgram(t),e.deleteBuffer(r),s.join("")}function Z4(e,o,n){return o==="apple gpu"?Y4(e,o,n):[o]}function Qi(e){"@babel/helpers - typeof";return Qi=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(o){return typeof o}:function(o){return o&&typeof Symbol=="function"&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},Qi(e)}function ey(e,o){if(Qi(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var t=n.call(e,o||"default");if(Qi(t)!="object")return t;throw TypeError("@@toPrimitive must return a primitive value.")}return(o==="string"?String:Number)(e)}function ty(e){var o=ey(e,"string");return Qi(o)=="symbol"?o:o+""}function oy(e,o,n){return(o=ty(o))in e?Object.defineProperty(e,o,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[o]=n,e}var Up=class extends Error{constructor(...e){super(...e),oy(this,"name","OutdatedBenchmarksError")}};function ny(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var Yf=[],qp=[];function ay(e,o){if(e===o)return 0;let n=e;e.length>o.length&&(e=o,o=n);let t=e.length,r=o.length;for(;t>0&&e.charCodeAt(t-1)===o.charCodeAt(r-1);)t--,r--;let a=0;for(;a<t&&e.charCodeAt(a)===o.charCodeAt(a);)a++;if(t-=a,r-=a,t===0)return r;let s,A=0,h,d,p=0,f=0;for(;p<t;)qp[p]=e.charCodeAt(a+p),Yf[p]=++p;for(;f<r;)for(s=o.charCodeAt(a+f),h=f++,A=f,p=0;p<t;p++)d=s===qp[p]?h:h+1,h=Yf[p],A=Yf[p]=h>A?d>A?A+1:d:d>h?h+1:d;return A}function ry(e){return e.split(/[.,()[\]/\s]/g).sort().filter((o,n,t)=>n===0||o!==t[n-1]).join(" ")}function sy(e,o=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:o,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function iy(e){return e!=null}var Yp=async({mobileTiers:e=[0,15,30,60],desktopTiers:o=[0,15,30,60],override:n={},glContext:t,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:a=`https://unpkg.com/@pmndrs/detect-gpu@${q4}/dist/benchmarks`}={})=>{let s={},A=!1;if(Kp)return{tier:0,type:"SSR"};let{isIpad:h=!!ma?.isIpad,isMobile:d=!!ma?.isMobile,screenSize:p=window.screen,loadBenchmarks:f=async v=>{let[l,...E]=await fetch(`${a}/${v}`).then(I=>I.json());if(parseInt(l.split(".")[0],10)<4)throw new Up("Detect GPU benchmark data is out of date. Please update to version 4x");return E}}=n,{renderer:i}=n,u=v=>{let l=d?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let E of l)if(v.includes(E))return E};async function c(v){let l=u(v);if(!l)return;let E=`${d?"m":"d"}-${l}${h?"-ipad":""}.json`,I=s[E]=s[E]??f(E),C;try{C=await I}catch(V){if(V instanceof Up)throw V;A=!0;return}let S=ny(v),M=C.filter(([,V])=>V===S);M.length||(M=C.filter(([V])=>V.includes(v)));let Q=M.length;if(Q===0)return;let z=ry(v),[T,,,,k]=Q>1?M.map(V=>[V,ay(z,V[2])]).sort(([,V],[,H])=>V-H)[0][0]:M[0],D=Number.MAX_VALUE,R,{devicePixelRatio:L}=window,P=p.width*L*p.height*L;for(let V of k){let[H,q]=V,J=H*q,X=Math.abs(P-J);X<D&&(D=X,R=V)}if(!R)return;let[,,W,N]=R;return[D,W,T,N]}let m=(v,l,E,I,C)=>({device:C,fps:I,gpu:E,isMobile:d,tier:v,type:l}),g,B="";if(i)i=Op(i),g=[i];else{let v=t||sy(ma?.isSafari12,r);if(!v)return m(0,"WEBGL_UNSUPPORTED");let l=ma?.isFirefox?null:v.getExtension("WEBGL_debug_renderer_info");if(i=l?v.getParameter(l.UNMASKED_RENDERER_WEBGL):v.getParameter(v.RENDERER),!i)return m(1,"FALLBACK");B=i,i=Op(i),g=Z4(v,i,d)}if(!d&&i==="apple gpu")return m(Vp(60,o),"BENCHMARK","apple m-series",60);let y=(await Promise.all(g.map(c))).filter(iy).sort(([v=Number.MAX_VALUE,l],[E=Number.MAX_VALUE,I])=>v===E?l-I:v-E);if(!y.length){let v=i.replace(/,/g,""),l=V4.find(E=>v.includes(E));return l?m(0,"BLOCKLISTED",l):A?m(1,"BENCHMARK_FETCH_FAILED",`${i} (${B})`):m(1,"FALLBACK",`${i} (${B})`)}let[,x,b,w]=y[0];return x===-1?m(0,"BLOCKLISTED",b,x,w):m(Vp(x,d?e:o),"BENCHMARK",b,x,w)};function Vp(e,o){for(let n=o.length-1;n>=0;n--)if(e>=o[n])return n;return 0}var jf=5e4,jp=e=>e.isInterleavedBufferAttribute?e.data:e,Jf=e=>{let o=e.getWorldScale(new oe);return Math.max(o.x,o.y,o.z)||1};function Jp(e,o){let n=new Set;for(let r of o){for(let a of Object.values(r.geometry.attributes))n.add(jp(a));r.geometry.index&&n.add(r.geometry.index)}let t=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(a=>n.has(jp(a)))&&t.push(r)}),t}function Xp(e,o,{workerUrl:n,ratio:t=.2,error:r=.03,far:a=null,farOnly:s=[],keep:A=new Set}){return new Promise((h,d)=>{let p;try{p=new Worker(n,{type:"module"})}catch(g){d(g);return}let f=[],i=performance.now(),u=0,c=(g,B,y,x)=>{let b=g.geometry,w=b.index,v=b.attributes.position;if(!w||!w.array||!v||b.groups.length)return;let l=v.count,E=new Float32Array(l*3);for(let C=0;C<l;C++)E[C*3]=v.getX(C),E[C*3+1]=v.getY(C),E[C*3+2]=v.getZ(C);let I=new Uint32Array(w.array);f.push({id:u,o:g,level:B,before:I.length/3,n:l}),p.postMessage({id:u++,index:I,positions:E,target:Math.max(3,Math.floor(I.length*y/3)*3),error:x/Jf(g),lock:B==="near"},[I.buffer,E.buffer])};for(let g of e)c(g,"near",g.userData.lightenRatio||t,g.userData.lightenError||r),a&&c(g,"far",a.ratio,a.error);if(a)for(let g of s)c(g,"far",a.ratio,a.error);if(!f.length){p.terminate(),h([]);return}let m=new Map;p.onerror=g=>{p.terminate(),d(g.error||new Error(g.message))},p.onmessage=({data:{id:g,index:B}})=>{if(m.set(g,B),m.size<f.length)return;p.terminate();for(let b of o)b.geometry.dispose();let y=new Map;for(let b of f){let w=m.get(b.id),v=new Ie(b.n<=65536?new Uint16Array(w):w,1),l=b.o.userData.lod||(b.o.userData.lod={near:b.o.geometry.index,far:null,on:"near"});b.level==="near"?(b.o.geometry.setIndex(v),l.near=v):l.far=v;let E=y.get(b.o)||y.set(b.o,[b.o.name,b.before,b.before,b.before]).get(b.o);E[b.level==="near"?2:3]=w.length/3}for(let b of o)A.has(b.geometry)||zr(b,new Set);let x=[...y.values()];x.forEach(b=>b.push(Math.round(performance.now()-i))),h(x)}})}function $p(e){return e.filter(o=>o.geometry.index&&o.geometry.index.array&&o.geometry.attributes.position&&!o.geometry.groups.length).map(o=>{let n=o.geometry.attributes.position,t=n.count,r=new Float32Array(t*3);for(let a=0;a<t;a++)r[a*3]=n.getX(a),r[a*3+1]=n.getY(a),r[a*3+2]=n.getZ(a);return{o,positions:r,index:new Uint32Array(o.geometry.index.array),n:t,scale:Jf(o)}})}function Zp(e,{workerUrl:o,ratio:n=.04,error:t=.4,fine:r=null}){return new Promise((a,s)=>{let A;try{A=new Worker(o,{type:"module"})}catch(i){s(i);return}let h=performance.now(),d=new Map,p=[];for(let i of e)if(i.before=i.index.length/3,p.push({j:i,ratio:n,error:t}),r)for(let u of r.errors)p.push({j:i,ratio:0,error:u,fine:!0});let f=p.length;if(!f){A.terminate(),a([]);return}A.onerror=i=>{A.terminate(),s(i.error||new Error(i.message))},A.onmessage=({data:{id:i,index:u}})=>{let{j:c,error:m,fine:g}=p[i],B=new Ie(c.n<=65536?new Uint16Array(u):u,1),y=d.get(c)||d.set(c,[c.o.name,c.before,0]).get(c),x=c.o.userData.lod||(c.o.userData.lod={near:c.o.geometry.index,far:null,on:"near"});if(g?((y.fine||={})[m]=u.length/3,u.length<x.near.count/2&&((x.fine||=[]).push({error:m,index:B}),x.fine.sort((b,w)=>b.error-w.error))):(x.far=B,y[2]=u.length/3),--f===0){if(A.terminate(),r)for(let{o:w}of e){let{near:v,fine:l}=w.userData.lod;l&&ly(w,r.moving.includes(w)?l.at(-1).index:v)}let b=[...d.values()];b.forEach(w=>w.push(Math.round(performance.now()-h))),a(b)}},p.forEach(({j:i,ratio:u,error:c},m)=>{let g=p[m+1]?.j!==i,B=g?i.index:i.index.slice(),y=g?i.positions:i.positions.slice();A.postMessage({id:m,index:B,positions:y,target:Math.max(3,Math.floor(i.before*u)*3),error:c/i.scale,lock:!1},[B.buffer,y.buffer]),g&&(i.index=i.positions=null)})})}var cy=e=>{let o=e.getWorldScale(new oe),n=Math.max(o.x,o.y,o.z);return n/Math.min(o.x,o.y,o.z)<1.01?null:o.toArray().map(t=>t/n)};function Xf(e){return e.filter(o=>(o.userData.lod?.near||o.geometry.index)?.array&&o.geometry.attributes.position&&!o.geometry.groups.length).map(o=>{let n=o.geometry,t=n.attributes.position.count,r=a=>{let s=new Float32Array(t*a.itemSize);for(let A=0,h=0;A<t;A++)for(let d=0;d<a.itemSize;d++)s[h++]=a.getComponent(A,d);return s};return{o,n:t,index:new Uint32Array((o.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:Jf(o),stretch:cy(o),attributes:Object.keys(n.attributes).filter(a=>a!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(a)).map(a=>({name:a,size:n.attributes[a].itemSize,array:r(n.attributes[a])}))}})}function $f(e,o=3e3,n=()=>!1){let t=new Map,r=[];return e.traverse(a=>{a.isMesh&&t.set(a.geometry,(t.get(a.geometry)||0)+1)}),e.traverse(a=>{let s=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||s.isInstancedBufferGeometry||Array.isArray(a.material)||!s.index||(a.userData.lod?.near||s.index).count<o*3||s.groups.length||s.morphAttributes.position||s.drawRange.start||s.drawRange.count!==1/0||a.onBeforeRender!==Rr.prototype.onBeforeRender||t.get(s)>1||s.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(s.attributes).some(A=>A.isInstancedBufferAttribute||A.usage===Mr)||n(a)||r.push(a)}),r}function eg(e,{workerUrl:o,errors:n=[.003,.006,.01,.02],each:t=()=>{}}){return new Promise((r,a)=>{if(!e.length){r([]);return}let s;try{s=new Worker(o,{type:"module"})}catch(f){a(f);return}let A=[],h=performance.now(),d=0,p=()=>{let{o:f,index:i,positions:u,attributes:c,scale:m,stretch:g}=e[d];s.postMessage({mesh:{index:i,positions:u,attributes:c,scale:m,stretch:g,errors:n,keep:f.userData.keepThin??.5}})};s.onerror=f=>{s.terminate(),a(f.error||new Error(f.message))},s.onmessage=({data:f})=>{let i=e[d],u=i.o.userData.lod||={near:i.o.geometry.index,far:null,on:"near"},c=u.near.count,m=[i.o.name,i.index.length/3,c/3];f.forEach((g,B)=>{g.length>c/1.5||(c=g.length,m.push(c/3),(u.fine||=[]).push({error:n[B],index:new Ie(i.n<=65536?new Uint16Array(g):g,1)}))}),A.push(m),t(i),i.index=i.positions=i.attributes=null,++d<e.length?p():(s.terminate(),A.ms=Math.round(performance.now()-h),r(A))},p()})}function ly(e,o){let n=null;e.userData.castIndex=o,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(o)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function mr({at:e=80,back:o=65}){let n=[],t=new oe,r=new oe;function a(i){i.geometry.boundingSphere||i.geometry.computeBoundingSphere(),n.push(i)}let s=!1;function A(i){s=!1;for(let u of n){let c=u.userData.lod;if(!c||!c.far)continue;t.copy(u.geometry.boundingSphere.center).applyMatrix4(u.matrixWorld),u.getWorldScale(r);let m=t.distanceTo(i.position)-u.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);c.on==="near"&&m>e?(u.geometry.setIndex(c.far),c.on="far",s=!0):c.on==="far"&&m<o&&(u.geometry.setIndex(c.near),c.on="near",s=!0)}}function h(i){return A(i),s}function d(){for(let i of n){let u=i.userData.lod;u&&u.far&&u.on==="near"&&i.geometry.setIndex(u.far)}}function p(){for(let i of n){let u=i.userData.lod;if(u&&u.far&&u.on==="near"){let c=u.drawn||u.near;i.geometry.index!==c&&i.geometry.setIndex(c)}}}function f(i,u,c=1/3){for(let m of n){let g=m.userData.lod;if(!g.fine)continue;t.copy(m.geometry.boundingSphere.center).applyMatrix4(m.matrixWorld),m.getWorldScale(r);let B=t.distanceTo(i.position)-m.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),y=g.on==="far"?g.far:g.near;for(let{error:x,index:b}of g.fine)b.count<y.count&&B>(g.drawn===b?.9:1)*x*u/c&&(y=b);g.drawn=y,m.geometry.index!==y&&m.geometry.setIndex(y)}}return{add:a,update:h,meshes:n,mirror:d,main:p,eye:f}}var ya=typeof WebAssembly=="object"&&Jc.supported,vn=ya?Jc:Go;ya||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var rn="v801",d1="v797",hg,fy=new Promise(e=>{hg=e}),ut=new URLSearchParams(location.search).has("dev");ut&&document.body.classList.add("dev");var mg=Promise.resolve(fm).then(Du),Xe=new URLSearchParams(location.search),wa=matchMedia("(hover: none) and (pointer: coarse)").matches,pt={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=pt;pt.slim=DA;var He=(()=>{try{return new nA({powerPreference:wa?"high-performance":"default",antialias:Xe.has("aa"),preserveDrawingBuffer:Xe.has("capture")})}catch(e){throw ua("This browser could not start WebGL 2 for the island."),e}})();He.debug.checkShaderErrors=ut;var{WORLD_URL:pg,GLB_URL:gg,GLB_ABS:n1,GLB_BYTES:ng,MEADOW_URL:Ay,MEADOW_ABS:vg,MEADOW_SOURCE:h1,MEADOW_REST_URL:uy,MEADOW_REST_ABS:xg}=tu(Xe,ut,wa&&ya);window.WORLD_URL=pg;wa&&Wf(He,4);yA(He,{size:wa?512:1024});var Pc=Hp({onReport:um,onEnd:()=>{xn.readyAt||(xn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Y0?1800:300)}}),dy=performance.now(),yg=(async()=>{let e=Y0?await dm(n1,rn,ng):null;return c0({url:gg,abs:n1,blob:e,size:ng,cache:!pg&&!ut&&!e?"background":!1},(o,n)=>to({type:"progress",loaded:o,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),ua("The island could not load."),null));c2(He);He.shadowMap.enabled=!0;He.shadowMap.type=Q1;var xa=!wa&&!Xe.get("tier")&&!Xe.has("capture")?await Yp({glContext:He.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,m1=!!(xa&&xa.type==="BENCHMARK"&&xa.tier<=1),hy=m1||!ya;ya||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");xa&&console.info(`gpu: ${xa.gpu||"?"} rank ${xa.tier} (${xa.type})${xa.fps?" (~"+xa.fps+" fps in the table)":""}${m1?" - the light tier":""}`);var wg=!1,bn=up({renderer:He,q:Xe,touchFirst:wa,dev:ut,knobs:pt,mirrorTarget:()=>wn&&wn.getRenderTarget(),onDprChange:()=>{wg&&Lo.resize()},light:hy,hooks:{samples:e=>{let o=Lo.samples;return Lo.setSamples(e),o},kuwHalf:e=>{let o=Lo.kuwaharaHalf;return Lo.setKuwaharaHalf(e),o},bladeNear:e=>{let o=Hc.value;return Hc.value=e,Zc({near:e,far:b1.value,from:Fi.value.x,to:Fi.value.y,feet:B1.value}),o}}}),ze=bn.memory,xn=bn.TIER;ze&&Wf(He,4);window.TIER=xn;window.applyDpr=bn.applyDpr;Object.assign(He.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});He.setDrawingBufferSize(innerWidth,innerHeight,bn.fitDpr(bn.dpr));addEventListener("resize",bn.requestResize);He.toneMapping=L1;He.outputColorSpace=ko;document.getElementById("app").appendChild(He.domElement);var Pe=new kr;Xe.has("noorder")||UA(Ve,He,Pe);var a1=null,vo=jm(),Eg=e=>{let o=window.HOUSE_WALK;return o?.ajar?o.windows?.glass(e)||null:zi?.from(e.position)?zi:null},my=Nm(Pe,fn,pt,Eg,()=>i1,vo,e=>pt.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>a1?.from(e.position)?a1:null);Pe.background=new tt("#8b95ab");Pe.fog=new aA("#98a0b2",900,3400);var bg={value:null},Gc={value:new oe(.84,.242,.485).normalize()},p1={value:1},br=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+rn)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);return Tu(await e.arrayBuffer())}).catch(e=>{throw ua("The island could not load."),e});a1=$m(br.island);var Cs={...br.profile,originalGround:br.ground},xo=vh?Eh(br.island,.02,{trunk:Zn}):null,Bg=Cs.offsets[me.nodes.house],Ue={state:"idle",pending:!1,door:null,load:()=>{}},Jt={value:1};for(let e of Object.values(K0.views))for(let o of["eye","target"])e[o][1]+=Bg;var Er=[],Oc={value:new hA().load("./interior-warm.webp?v="+d1)};ze&&(Oc.value.userData.halved=!0);Er.push(Oc.value);Oc.value.colorSpace=ko;var Pi=Xe.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,py=!ze&&(!Pi||ut||Xe.has("capture")),Un=CA({scene:Pe,build:d1,phone:ze&&!(ut&&Xe.get("phonesky")==="0"),visibleSun:Gc,visibleSunOn:p1,billow:py,still:Pi,halve:e=>{ze?i0(e,1024):ut&&Xe.get("sky")==="half"&&i0(e,1024)}});Er.push(Un.panoTex);Un.billowTex&&Er.push(Un.billowTex);bg.value=Un.panoTex;window.SKY=Un;var Ig=Tp({canvas:He.domElement}),{camera:_e,controls:g1,heroFov:Cg,HORIZON:Sg,applyHorizon:v1,LOOKAT:x1,setCamMode:Mg,restoreHero:y1,restoreDefault:Qg}=Ig,w1=e=>(...o)=>(En.release(),e(...o));window.LOOKAT=w1(x1);window.restoreHero=w1(y1);window.restoreDefault=w1(Qg);var{COLLIDE:Wn,groundY:qt,registerBox:ag,registerLine:gy,buildGroundGrid:vy,collideCamera:Rg}=fp({camera:_e,grid:br.island}),Lc=E2({groundY:qt});window.COLLIDE=Wn;window.groundY=qt;var yn=Ap({camera:_e,controls:g1,groundY:qt,locked:()=>Ue.pending,canvas:He.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{En.holds()||Rg(e)},fov0:Cg(innerWidth/innerHeight),touchFirst:wa,onHeroKey:()=>{En.release(),y1()}});Ig.bindFly(yn);var{FLY:jo,MOVE:r1,fly:kg,walk:Tg}=yn;await new Promise(e=>setTimeout(e,0));var yr=nd({scene:Pe,camera:_e,groundY:qt,still:Pi,lightTier:ze,wind:()=>fo.gust.value});window.LIFE=yr;await new Promise(e=>setTimeout(e,0));var Fc=sd({scene:Pe,camera:_e,groundY:qt,obstacles:Wn,still:Pi,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!ao?.busy&&!Ss?.on&&Pc.state==="done"});window.SONGBIRD=Fc;window.MOVE=r1;var En=Pp({camera:_e,canvas:He.domElement,FLY:jo,groundY:qt,trunk:()=>Wn.trunk,moving:()=>yn.KEYS.w||yn.KEYS.a||yn.KEYS.s||yn.KEYS.d||!!(r1.f||r1.r),enabled:()=>Pc.state==="done"&&jo.on&&!Ue.pending,lens:(e,o,n)=>{Sg.hold=1-e,_e.near=1.5+(n-1.5)*Math.min(1,e*2.4),_e.fov=jo.fov0+(o-jo.fov0)*e,v1()},onChange:e=>{document.body.classList.toggle("seated",e),xy(e)}});ut&&(window.OPENING=Pc,window.SEAT=En);var Ss=null,rg=null;function xy(e){if(Ss)return Ss.sit(e);!e||!Ms||(rg||=import("./hours-CPMFIHAT.js").then(({createHours:o})=>{let n=[];return Pe.traverse(t=>{t.material?.name?.startsWith(me.prefixes.houseWindow)&&t.geometry.attributes.position.count===4&&n.push(t)}),o({renderer:He,scene:Pe,camera:_e,sky:Un,sea:wn,sun:wr,oilSun:Rt,shadow:gt,post:Lo,seat:En,groundY:qt,panes:n,canvas:He.domElement,life:yr,phone:ze,touch:wa,still:Pi})}).then(o=>{Ss=o,ut&&(window.HOURS=o),o.sit(En.state==="in"||En.state==="seated")}).catch(o=>{rg=null,console.warn("the hours did not load",o)}))}var Es=[],Di=[],Qo=[],s1,i1=[],zi=null,bc=null,Oa=mr({at:38,back:32}),Rc=mr({at:54,back:51}),kc=mr(ze?{at:45,back:40}:{at:90,back:80}),Gn=ze&&ya&&!Xe.has("fulldetail")?[]:null,Ri=ze&&ya&&!Xe.has("fulldetail"),vr=!ze&&ya&&!(ut&&Xe.get("mirrorlod")==="0")?[]:null,yy=[.003,.01],c1=vr?mr({at:1/0,back:-1/0}):null,E1=ze&&!Xe.has("fullmeadow"),an=[],wn=null,Ms=null,Dg=E0(2.45,Cs),{WIND:fo,Wind:Li,Grass:no,Cloth:wt}=Fp({islandTop:Dg,clothWorkerUrl:new URL("./cloth-worker.js?v="+rn,import.meta.url).href,syncCloth:Xe.has("syncCloth"),field:ze?[96,48]:[160,80]}),{Tree:ro,TREE_VOLUME:Bc,LEAF_CUTOUT:sg,BARK_DECL:wy,BARK_GIRTH:Ey,bleedLeafAtlas:by}=Bp({wind:()=>Li,collide:Wn}),By=fetch("./crown.bin?v="+rn).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),Iy=fetch("./tree-foot.bin?v="+rn).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),Cy={value:new tt(.269,.1863,.1262)},ig=null,pa=null,Qs=a2(ze?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),b1={value:ze?.06:.25},Fi={value:new De(ze?6:5,ze?60:38)},Hc={value:ze?.24:1},zg={value:ze?2.04:1e3},B1={value:ze?.3:0};Zc({near:Hc.value,far:b1.value,from:Fi.value.x,to:Fi.value.y,feet:B1.value});var Tc=ze?r2({near:.6,far:.3,from:40,to:90}):null,ga=ze?mr({at:80,back:65}):null,Dc=ze?mr({at:1/0,back:-1/0}):null,ki=null;window.CROWN=pa;var Wa={level:{value:.02}};Sm(mg,Wa.level);var Ic=new lt,Rt=Gc,gt={map:{value:null},matrix:{value:new je},size:{value:new De(2048,2048)},on:{value:0},lite:{value:ze&&!Xe.has("fulldetail")&&!(ut&&Xe.get("shlite")==="0")?1:0}},_g={value:0},Nc={value:1},I1={value:ze?.35:.25},Hi={c:{value:new oe},h:{value:new oe(1,1,1)}},C1=w2(He,Hi,{pairs:ze?7:10,reach:ze?4.2:5.4,points:ze,sync:Xe.has("capture")});Xe.get("sward")==="0"&&(_t.on=!1);var bs=null;ut&&(window.SWARD_AT=C1);var gn={c:{value:new Bt(0,0,1,0)},half:{value:new De(0,0)},hc:{value:new Bt(0,0,1,0)},hh:{value:new De(0,0)}};function Sy(e,o){let n=[.6436,-.7654],t=[-.7654,-.6436],r=e.x+1.75,a=e.z+4.387,s=r*n[0]+a*n[1],A=r*t[0]+a*t[1],h=o.max.y-o.min.y,d=Math.min(1,Math.max(0,(e.y-o.min.y)/h)),p=(x,b,w)=>{let v=Math.min(1,Math.max(0,(w-x)/(b-x)));return v*v*(3-2*v)},f=s/6.87,i=A/4.63,u=x=>Math.min(1.2,Math.max(-1.2,x)),c=-.16*(1-f*f)*p(.45,1,d)+.045*Math.sin(f*5.1+1.3)*p(.4,.62,d),m=.055*d*(.6+.4*Math.sin(f*2.3+.7))*u(i),g=.04*d*(.6+.4*Math.sin(i*2.9+2.1))*u(f),B=t[0]*m+n[0]*g+.018*Math.sin(e.y*1.7+s*.9)*d,y=t[1]*m+n[1]*g+.018*Math.sin(e.y*1.3+A*1.1)*d;return new oe(B,c,y)}var My={value:Ha.points.slice(0,-1).map((e,o)=>new Bt(...e,...Ha.points[o+1]))},Qy=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${ni}
  vec2 shDab = vec2(0.);
  uniform float uWt;
  uniform float uMirror;
  uniform float uLod, uLodFar, uLodNear, uLodFeet, uWidenMax; uniform vec2 uLodRamp;
  uniform float uMirrorKeep, uMirrorScale;
  uniform vec4 uStepC;
  uniform vec2 uStepHalf;
  uniform vec4 uHouseC;
  uniform vec2 uHouseHalf;
  uniform sampler2D uGrassTex;
  uniform vec2 uGrassMin, uGrassSize;
  uniform float uGrassLean, uGrassFlut;
  uniform vec2 uTrunk;
  uniform vec2 uBranch[6];
  uniform float uTreeBase, uTreeH, uFlutter, uTreeW, uLeafScale;
  uniform vec2 uTreeC;
  const float ISLAND_TOP = ${Dg.toFixed(2)};
  float whash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float wnoise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(whash(i), whash(i+vec2(1,0)), f.x),
               mix(whash(i+vec2(0,1)), whash(i+vec2(1,1)), f.x), f.y);
  }

  float meadowFlutterPhase(float time, float seed, float offset) {
    return time * 6.2831853 * (1.30 + 0.90 * seed) + 6.2831853 * offset;
  }

  float stw(float x){ float t = abs(fract(x + 0.5) * 2.0 - 1.0); return t * t * (3.0 - 2.0 * t); }
`,cg=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,Ry=`
  #ifndef BLADE_FAR
  if (vBladeNear > .001) {
    float e = abs(vBladeSide - .5) * 2.;



    float keepW = mix(.84, 0., smoothstep(.02, .42, vBladeAlong)) * mix(.42, 1., smoothstep(-.005, .055, vBladeAlong));


    float fw = max(fwidth(e), .002), kw = mix(1. + 1.5 * fw, keepW, vBladeNear), a = 1. - smoothstep(kw - 1.5 * fw, kw, e);

    float wide = min(kw, 1.) / max(length(vec2(dFdx(vBladeSide), dFdy(vBladeSide))), 1e-4);
    a *= mix(1., smoothstep(1.7, 2.5, wide), vBladeNear);
    if (a < .02) discard;
    diffuseColor.a *= a;


    vec4 stain=texture2D(uGardenBrush,vec2(vEntryRest.x-.63*vEntryRest.y,vEntryRest.y)*1.78);
    float tip=smoothstep(.06,.385,vBladeAlong);
    vec3 stroke=diffuseColor.rgb*mix(vec3(1.02,1.06,1.05),vec3(1.12,1.10,.94),tip)*(.95+.10*stain.r);
    stroke+=vec3(.095,.105,.035)*tip*tip;

    float through=max(0.,dot(normalize(vBladeW-cameraPosition),normalize(uBladeSun)));
    stroke+=stroke*vec3(.12,.20,.04)*through*through*through*tip;
    diffuseColor.rgb=mix(diffuseColor.rgb,stroke,vBladeNear);
    vec3 dpx = dFdx(vBladeW), dpy = dFdy(vBladeW);
    float a11 = dot(dpx, dpx), a12 = dot(dpx, dpy), a22 = dot(dpy, dpy), det = a11 * a22 - a12 * a12;
    if (det > 1e-14) {
      vec2 sxy = vec2(dFdx(vBladeSide), dFdy(vBladeSide));
      vec3 across = dpx * (a22 * sxy.x - a12 * sxy.y) + dpy * (a11 * sxy.y - a12 * sxy.x);
      float fold = -(vBladeSide - .5) * 2. * dot(normalize(across + 1e-9), normalize(uBladeSun));
      diffuseColor.rgb *= 1. + vBladeNear * (clamp(.30 * fold, -.09, .09));
    }
  }
  #endif`,ky=`
  { float near_=1.-smoothstep(24.,58.,length(cameraPosition.xz-vEntryRest)); vDeep=vec3(1.);
  if(near_>0.){ vec2 q=vEntryRest; float hill=.5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vec3(1.),mix(vec3(.38,.51,.58),mix(vec3(.92,.96,.97),vec3(1.10,1.11,1.03),hill),open_),near_${ze?"*mix(.22,1.,smoothstep(8.,22.,length(cameraPosition.xz-vEntryRest)))":""}); } }`,Ty="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function pr(e,o,n=!1,t=[1,1,1],r=!1,a=!1,s=!1,A=null){let[h,d,p]=t.map(f=>f.toFixed(4));e.onBeforeCompile=f=>{(o==="blade"||o==="tree")&&(f.uniforms.uGardenBrush=wo()),f.uniforms.uWt=fo.t,o==="blade"&&(f.uniforms.uWindMean=fo.spd,f.uniforms.uGustDir=fo.gust,f.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+f.vertexShader),o==="tree"&&A&&Object.assign(f.uniforms,A),f.uniforms.uMirror=_g,f.uniforms.uLod=Nc,f.uniforms.uLodFar=b1,f.uniforms.uLodNear=Hc,f.uniforms.uLodFeet=B1,f.uniforms.uLodRamp=Fi,f.uniforms.uWidenMax=zg,f.uniforms.uMirrorKeep=I1,f.uniforms.uMirrorScale=zA,f.uniforms.uStepC=gn.c,f.uniforms.uStepHalf=gn.half,f.uniforms.uHouseC=gn.hc,f.uniforms.uHouseHalf=gn.hh,xo&&(o==="blade"||o==="petal")&&(Object.assign(f.uniforms,xo.uniforms),f.vertexShader=za+ra+(o==="blade"?y0:"")+f.vertexShader,f.fragmentShader=za+ra+f.fragmentShader),o==="tree"&&(f.vertexShader=f.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),o==="tree"&&n&&(f.vertexShader=Vd+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),o==="tree"&&(f.vertexShader=id+f.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
#include <defaultnormal_vertex>`)),o==="blade"&&n&&(f.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+f.vertexShader),o==="petal"&&n&&(f.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+f.vertexShader),o==="petal"&&a&&(f.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+f.fragmentShader.replace("#include <map_fragment>",""),f.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+f.vertexShader,f.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+f.vertexShader),o==="blade"&&r&&(f.vertexShader=`#define HAS_PHASE
#ifndef SWARD
attribute float _phase;
#endif
`+f.vertexShader),o==="blade"&&a&&s?(f.vertexShader=`#define HAS_ROOT
#define ROOT_REL
#ifndef SWARD
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#endif
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+f.vertexShader,f.uniforms.uRootC=Hi.c,f.uniforms.uRootH=Hi.h,f.vertexShader=f.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),f.vertexShader=`#define SWARD_SCALE vec3(${h}, ${d}, ${p})
`+x2+f.vertexShader,f.uniforms.uSward=_t.uniform):o==="blade"&&a&&(f.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+f.vertexShader),f.uniforms.uGrassLean=no.uLean,f.uniforms.uGrassFlut=no.uFlut,f.uniforms.uGrassTex=no.uTex,f.uniforms.uGrassMin=no.uMin,f.uniforms.uGrassSize=no.uSize,f.uniforms.uTrunk=ro.uTrunk,f.uniforms.uBranch=ro.uBranch,f.uniforms.uTreeBase=ro.uBase,f.uniforms.uTreeH=ro.uHeight,f.uniforms.uFlutter=ro.uFlutter,f.uniforms.uTreeC=ro.uCentre,f.uniforms.uTreeW=ro.uWidth,f.uniforms.uLeafScale=Qs.uniforms.uLeafScale,f.uniforms.uShMatrix=gt.matrix,f.uniforms.uShMap=gt.map,f.uniforms.uShSize=gt.size,f.uniforms.uShOn=gt.on,f.uniforms.uShLite=gt.lite,(o==="blade"||o==="petal")&&(Object.assign(f.uniforms,Lc.uniforms),f.vertexShader=`#define HAS_PART
`+sc()+f.vertexShader),o==="blade"&&(f.uniforms.uBladeSun=Rt,f.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+cg+ai+f.vertexShader,f.fragmentShader=cg+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+f.fragmentShader),o!=="tree"&&(f.uniforms.uRearEntry=My,f.uniforms.uRearEntryBounds={value:new Bt(Math.min(...Ha.points.map(i=>i[0]))-.6,Math.min(...Ha.points.map(i=>i[1]))-.6,Math.max(...Ha.points.map(i=>i[0]))+.6,Math.max(...Ha.points.map(i=>i[1]))+.6)},f.vertexShader=`uniform vec4 uRearEntry[8];
`+f.vertexShader,f.fragmentShader=`uniform vec4 uRearEntry[8]; uniform vec4 uRearEntryBounds; varying vec2 vEntryRest; varying float vBladeH;
`+f.fragmentShader.replace("#include <alphatest_fragment>",`


        if(all(greaterThan(vEntryRest,uRearEntryBounds.xy)) && all(lessThan(vEntryRest,uRearEntryBounds.zw))) {
        float entryDistance=1000.0;
        for(int i=0;i<8;i++) {
          vec2 a=uRearEntry[i].xy,b=uRearEntry[i].zw,v=b-a;
          float t=clamp(dot(vEntryRest-a,v)/max(dot(v,v),.00001),0.0,1.0);
          entryDistance=min(entryDistance,length(vEntryRest-(a+t*v)));
        }
        ${o==="petal"?"if(entryDistance<.46) discard;":""}
        }
        ${o==="petal"&&xo?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${o==="petal"?`${ru}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),f.fragmentShader=Co+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 ${o==="blade"?`diffuseColor.rgb=sceneMeadowPigment(diffuseColor.rgb,vEntryRest);



         #ifdef LOOK_LAWN


         { float lf = smoothstep(45., 110., length(cameraPosition.xz - vEntryRest));
           diffuseColor.rgb*=mix(mix(.72,.97,lf),mix(1.22,1.03,lf),clamp(vBladeH,0.,1.)); }
         #else
         diffuseColor.rgb*=mix(.72,1.22,clamp(vBladeH,0.,1.));
         #endif
         #ifdef LOOK_GROUND
         diffuseColor.rgb=groundPaint(diffuseColor.rgb,vEntryRest);
         #endif
         ${Ry}
         diffuseColor.rgb*=vDeep;
         ${Ty}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${o==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb, length(cameraPosition.xz - vEntryRest));":""} }`)),f.vertexShader=Qy+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        #ifdef SWARD
        transformed = swPos;
        #endif
        #ifdef ROOT_REL
        float clearance=8.*_root3q.w;
        float hem=min(1.,clearance);
        transformed*=hem;
        #ifdef LOOK_GROUND
        float footSink, bladeWidth;
        float gk = groundBladeScale(_root, length(cameraPosition.xz - _root),footSink,bladeWidth);


        float pasture=.5+.5*sin(.74*_root.x+.48*_root.y)*sin(.58*_root.y-.32*_root.x);
        gk*=.659+.152*pasture;
        bladeWidth*=(.773+.099*pasture)*mix(.52,1.,smoothstep(8.,24.,length(cameraPosition.xz-_root)));

        if(_root3.y<.135){ float off_=length(cameraPosition.xz-_root); if(off_<16.) gk*=mix(smoothstep(.02,.30,turfRim(_root,_root3.y,.5)),1.,smoothstep(9.,16.,off_)); }
        transformed *= gk < .02 ? vec3(0.) : vec3(bladeWidth,gk,bladeWidth);
        #endif
        // STATION_ROOT_SCALE
        #ifdef BLADE_NEAR

        vBladeAlong=length(transformed*vec3(${h}, ${d}, ${p}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${d};
        #endif
        transformed += _root3 / vec3(${h}, ${d}, ${p});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${o==="tree"?`vec3 anchor=treeAnchor(${n?"_leaf_pivot":"wpos"});
             ${n?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${o==="petal"?`

                 vec2 rootXZ=wpos.xz;
                 #ifdef HAS_FLOWER_ROOT
                 vFlowerForm=flowerForm;vFlowerTone=flowerTone*1.5;vFlowerUV=uv;
                 rootXZ=_flower_root.xz;


                 vEntryRest=rootXZ;
                 vec4 rootField=texture2D(uGrassTex,(rootXZ-uGrassMin)/uGrassSize);
                 lean=rootField.rg;spd=rootField.b;
                 #endif
                 float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);
                 float variation=fract(sin(seed*78.233+1.7)*43758.5453);
                 float phase=meadowFlutterPhase(uWt,seed,variation);
                 float ll=length(lean);
                 vec2 wd=ll>1e-5?lean/ll:vec2(1.,0.);
                 vec2 bow=lean*uGrassLean*(.75+.5*variation);
                 bow*=inversesqrt(1.+dot(bow,bow)/(.085*.085));
                 vec2 rock=(wd*.55*sin(phase)
                         +vec2(-wd.y,wd.x)*sin(phase*.79+6.2831853*seed+1.3))*uGrassFlut*spd;
                 rock*=inversesqrt(1.+dot(rock,rock)/(.045*.045));
                 vec2 dspW=bow+rock;
                 #ifdef HAS_PART
                 if(uMirror<.5) dspW+=partPush(rootXZ)*.10;
                 #endif
                 #ifdef HAS_FLOWER_FLEX
                 float flex = clamp(_flower_flex,0.0,1.0);


                 if(flowerForm<.5){
                   float dist=length(cameraPosition-wpos);
                   float halfWidth=mix(.00243,.00172,sqrt(flex))+.00143*smoothstep(1.,8.,dist);

                   halfWidth*=mix(1.,1.65+.75*smoothstep(1.5,7.,dist),1.-smoothstep(9.,20.,dist));
                   vec3 right=vec3(viewMatrix[0].x,viewMatrix[1].x,viewMatrix[2].x);
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${h},${d},${p});
                 }
                 dspW+=vec2(cos(seed*6.28),sin(seed*6.28))*.017;


                 float curve = 4.*flex*(1.-flex);
                 dspW *= flex;
                 dspW += vec2(cos(seed*6.28),sin(seed*6.28))*(.009+.013*variation)*curve;
                 #ifdef HAS_FLOWER_ROOT
                 dspW*=flowerWind;
                 #endif
                 #endif
                 transformed.y -= 0.6 * dot(dspW,dspW) / ${d};
                 vec2 dsp = dspW / vec2(${h}, ${p});`:`



                 #ifdef HAS_HEIGHT




                 float hf = clamp(_height, 0.0, 1.0);
                 #else
                 float hf = smoothstep(ISLAND_TOP - 0.35, ISLAND_TOP + 0.65, wpos.y);
                 float treadDistance=1000.;
                 for(int i=0;i<8;i++) {
                   vec2 a=uRearEntry[i].xy,b=uRearEntry[i].zw,v=b-a;
                   float t=clamp(dot(wpos.xz-a,v)/max(dot(v,v),.00001),0.,1.);
                   treadDistance=min(treadDistance,length(wpos.xz-(a+t*v)));
                 }
                 float compressed=1.-smoothstep(.30,1.05,treadDistance);
                 transformed.y-=hf*.72*.78*compressed/${d};
                 hf*=1.-.78*compressed;

                 vec2 homeDelta=wpos.xz-vec2(-1.75014,-4.38657);
                 vec2 homeLocal=vec2(dot(homeDelta,vec2(.6436,-.7654)),dot(homeDelta,vec2(-.7654,-.6436)));
                 vec2 outside=max(abs(homeLocal)-vec2(6.45,4.26),vec2(0.));
                 float foundation=1.-smoothstep(.25,2.4,length(outside));
                 transformed.y-=hf*.72*.43*foundation/${d};
                 hf*=1.-.43*foundation;
                 #endif
                 vBladeH = hf;
                 ${o==="blade"?ky:""}
                 #ifdef ROOT_REL
                 hf *= hem;
                 #endif
                 #if defined(BLADE_NEAR) && !defined(ROOT_REL)
                 vBladeAlong = hf * 1.6;
                 #endif
                 #if defined(LOOK_GROUND) && defined(ROOT_REL)
                 hf *= gk;
                 #endif
                 float sh = hf * sqrt(hf);








                 #ifdef HAS_PHASE
                 float r1 = fract(_phase);
                 float r2 = fract(sin(r1 * 78.233 + 1.7) * 43758.5453);
                 #else







                 float r1 = wnoise(wpos.xz * 0.35);
                 float r2 = wnoise(wpos.zx * 0.29 + 11.7);
                 #endif
                 const float TAU = 6.2831853;
                 #if defined(HAS_ROOT) && defined(HAS_PHASE)








                 float lodDist = length(cameraPosition.xz - _root);
                 #ifdef ROOT_REL


                 shDab = (shadeWander(_root)
                        + .42 * (vec2(r1, r2) - .5)) * smoothstep(1., 5., clearance);
                 #endif
                 float keep = mix(1.0, mix(uLodNear, uLodFar, smoothstep(uLodRamp.x, uLodRamp.y, lodDist)), uLod);
                 float widest = uWidenMax;
                 if (uLodFeet > uLodNear) {
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${$c[0].toFixed(1)}, ${$c[1].toFixed(1)}, lodDist)), uLod);
                   widest = mix(1.2, uWidenMax, smoothstep(2., 9., lodDist));
                 }



                 float fade=1.-keep, widthShare=keep;
                 if (uMirror > 0.5) {
                   widthShare=min(keep,uMirrorKeep);
                   float farShare=min(uMirrorKeep,.085);
                   keep=min(keep,mix(uMirrorKeep,farShare,smoothstep(2.6,8.,lodDist*uMirrorScale)));
                   fade=widthShare-keep;
                 }
                 if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);


                 float grow = uMirror < .5 || fade>0. ? smoothstep(0., max(.0001,min(fade,.18*keep)), keep-r1) : 1.;
                 float spread=min(1.0/widthShare,widest);
                 #ifdef ROOT_REL
                 spread=min(spread,max(1.,clearance));
                 #else



                 vec2 sd = _root - uStepC.xy;
                 vec2 sl = vec2(dot(sd, uStepC.zw), dot(sd, vec2(-uStepC.w, uStepC.z)));
                 if (abs(sl.x) < uStepHalf.x && abs(sl.y) < uStepHalf.y) transformed.xyz = vec3(0.0, -1.0e4, 0.0);



                 vec2 hRoot0 = _root - uHouseC.xy, hEye0 = cameraPosition.xz - uHouseC.xy;
                 vec2 hRoot = vec2(dot(hRoot0, uHouseC.zw), dot(hRoot0, vec2(-uHouseC.w, uHouseC.z))), hEye = vec2(dot(hEye0, uHouseC.zw), dot(hEye0, vec2(-uHouseC.w, uHouseC.z)));
                 if (all(lessThan(abs(hRoot), uHouseHalf)) && all(lessThan(abs(hEye), uHouseHalf + 5.4))) transformed.xyz = vec3(0.0, -1.0e4, 0.0);
                 #endif
                 vec2 fromRoot=(wpos.xz-_root)*(spread*grow-1.);
                 transformed.x += fromRoot.x / ${h};
                 transformed.z += fromRoot.y / ${p};
                 #ifdef ROOT_REL
                 ${y2}
                 #endif
                 #endif


















                 float hgt = hf * 0.72 + 0.02;
                 float cap = hgt * (.28 + .107 * r2);








                 vGust = 0.;
                 float bow = 1.;
                 if (uMirror < 0.5) {
                   #if defined(HAS_ROOT) && defined(HAS_PHASE)
                   vec2 at = _root;
                   #else
                   vec2 at = wpos.xz;
                   #endif
                   float along = dot(at, uGustDir.xy), over = dot(at, vec2(-uGustDir.y, uGustDir.x)), run = along - uGustDir.z;
                   float crest = .5 + .5 * sin(.571 * run + 1.35 * sin(.19 * over + .6 * sin(.05 * run)) + .8 * sin(.083 * over - .021 * uGustDir.z + 1.7));
                   crest *= crest * (1.5 - .5 * crest);
                   vGust = crest * smoothstep(.45, 1.05, spd / max(uWindMean * .62, .25)) * smoothstep(.3, 1.2, uWindMean) * min(uGrassLean * .1, 1.) * (1. - smoothstep(55., 105., distance(cameraPosition.xz, at)));
                   bow += .7 * vGust;
                 }
                 vec2 leanW = lean * sh * uGrassLean * (1.04 + 0.68 * r2) * bow;
                 leanW *= inversesqrt(1.0 + dot(leanW, leanW) / (cap * cap));







                 vec2 flut = vec2(0.0);
                 if (uMirror < 0.5) {
                   float ll = length(lean);
                   vec2 wdir = ll > 1e-5 ? lean / ll : vec2(1.0, 0.0);
                   vec2 wperp = vec2(-wdir.y, wdir.x);
                   float t1 = meadowFlutterPhase(uWt, r1, r2);
                   flut = (wdir * (0.55 * sin(t1))
                         + wperp * sin(t1 * 0.79 + TAU * r1 + 1.3)) * uGrassFlut * spd * sh;
                   float fc = .067 * hgt;
                   flut *= inversesqrt(1.0 + dot(flut, flut) / (fc * fc));
                 }
                 vec2 dspW = leanW + flut;
                 #ifdef HAS_PART
                 if (uMirror < 0.5) {
                   #ifdef HAS_ROOT
                   dspW += partPush(_root) * (0.40 * hgt);
                   #else
                   dspW += partPush(wpos.xz) * (0.40 * hgt);
                   #endif
                 }
                 #endif
                 dspW *= min(1.0, 0.5 * hgt / max(length(dspW), 1e-5));
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${d};
                 vec2 dsp = dspW / vec2(${h}, ${p});`}
             transformed.x += dsp.x;
             transformed.z += dsp.y;`}
        vShCoord = uShMatrix * vec4((modelMatrix * vec4(transformed, 1.0)).xyz + vec3(shDab.x, 0., shDab.y), 1.0);
        #ifdef SHADE_AT_POINTS
        vShade = pointShade(vShCoord.xyz / vShCoord.w);
        #endif
        #ifdef BLADE_NEAR
        vBladeW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vBladeSide = float(gl_VertexID & 1);
        vBladeNear = uMirror < 0.5 ? 1.0 - smoothstep(2.8, 6.4, distance(cameraPosition, vBladeW)) : 0.0;
        #endif
      }`)},(o==="blade"||o==="petal"&&a)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function Dy(e,o,n){let t=e.geometry,r=t.attributes._height,a=t.attributes.position;if(r&&!t.userData.bladeRestBaked){let A=e.matrixWorld.elements,h=a.count,d=[];for(let m=0;m<8;m++){let g=o[m],B=o[m+1];d.push(g&&B?[g[0],g[1],B[0],B[1]]:[0,0,0,0])}let p=(m,g,B)=>{let y=Math.min(Math.max((B-m)/(g-m),0),1);return y*y*(3-2*y)},f=1/n.y,i=performance.now(),u=a.array,c=r.array;for(let m=0;m<h;m++){let g=u[m*3],B=u[m*3+1],y=u[m*3+2],x=A[0]*g+A[4]*B+A[8]*y+A[12],b=A[2]*g+A[6]*B+A[10]*y+A[14],w=Math.min(Math.max(c[m],0),1),v=1e3;for(let[k,D,R,L]of d){let P=R-k,W=L-D,N=Math.min(Math.max(((x-k)*P+(b-D)*W)/Math.max(P*P+W*W,1e-5),0),1),V=x-(k+N*P),H=b-(D+N*W);v=Math.min(v,Math.hypot(V,H))}let l=1-p(.3,1.05,v),E=w*.72*.78*l;w*=1-.78*l;let I=x+1.75014,C=b+4.38657,S=I*.6436-C*.7654,M=-I*.7654-C*.6436,Q=Math.max(Math.abs(S)-6.45,0),z=Math.max(Math.abs(M)-4.26,0),T=1-p(.25,2.4,Math.hypot(Q,z));E+=w*.72*.43*T,w*=1-.43*T,u[m*3+1]=B-E*f,c[m]=w}a.needsUpdate=!0,r.needsUpdate=!0,t.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${h} verts in ${(performance.now()-i).toFixed(0)} ms`)}for(let A of["normal","uv","_flower_flex"])t.attributes[A]&&t.deleteAttribute(A);let s=t.attributes.color;if(s&&s.array instanceof Float32Array){let A=new Uint8Array(s.count*s.itemSize);for(let h=0;h<A.length;h++)A[h]=Math.round(Math.min(Math.max(s.array[h],0),1)*255);t.setAttribute("color",new Ie(A,s.itemSize,!0))}}function zy(e){let o=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!o||o.length<2||!n)return[e];let t=e.geometry,r=t.attributes.position,a=n.array,s=new oe,A=o.map(d=>{let p=new et;for(let[i,u]of Object.entries(t.attributes))p.setAttribute(i,u);p.setIndex(new Ie(a.subarray(d.start,d.start+d.count),1));let f=new lt;if(t.userData.meadowRepack&&d.min&&d.max)f.min.set(...d.min).divide(e.scale),f.max.set(...d.max).divide(e.scale);else for(let i=d.start;i<d.start+d.count;i++)f.expandByPoint(s.fromBufferAttribute(r,a[i]));return p.boundingBox=f,p.boundingSphere=f.getBoundingSphere(new $t),p.userData=t.userData,p});e.geometry=A[0],t.setIndex(null);for(let d of Object.keys(t.attributes))t.deleteAttribute(d);let h=[e];for(let d=1;d<A.length;d++){let p=new ke(A[d],e.material);p.name=e.name+"_c"+d,p.userData=e.userData,p.castShadow=e.castShadow,p.receiveShadow=e.receiveShadow,e.parent.add(p),p.position.copy(e.position),p.quaternion.copy(e.quaternion),p.scale.copy(e.scale),Es.push(p),h.push(p)}return console.info(`blades: split into ${A.length} frustum-culled chunks`),h}var Ni=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));vn.useWorkers?.(Ni);var l1=1,_y=()=>{l1++===0&&vn.useWorkers?.(Ni);let e=!0;return()=>{e&&--l1===0&&vn.useWorkers?.(0),e=!1}},Lg=new MessageChannel,Fg=[];Lg.port1.onmessage=()=>Fg.shift()();var va=()=>new Promise(e=>{Fg.push(e),Lg.port2.postMessage(0)}),f1=0,On=async e=>{performance.now()-f1<4||(e&&to(e),await va(),f1=performance.now())},Je={t0:dy};if(ut){let e=(o,n,t)=>{let r=o[n];r&&(o[n]=function(...a){let s=performance.now();Je[t+"First"]||(Je[t+"First"]=s),Je[t+"N"]=(Je[t+"N"]||0)+1;let A=r.apply(this,a);return A&&A.then?A.then(h=>(Je[t+"Last"]=performance.now(),h)):A})};e(vn,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Bs=new o0().setMeshoptDecoder(vn),_i=/island_world_phone/.test(gg)?new hr().setWorkerLimit(Ni).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(He):null;_i&&(Bs.setKTX2Loader(_i),_i.init());var Lt=Xe.get("fish")!=="0"?qd({scene:Pe,time:fo.t,light:e=>tn(e,Rt,gt,Jt)}):null;Lt&&Qo.push(Lt.group);var A1=[],Zf=[],ao=null,zc=await yg;yg=null;to({type:"stage",stage:"decoding"});Je.fetched=performance.now();var Ly=ut&&Xe.has("meadowrest")&&!h1&&!E1,Hg=()=>Promise.all([c0({url:Ay,abs:vg,cache:"background"},()=>{}),Ly?c0({url:uy,abs:xg,cache:"background"},()=>{}):null]);async function lg([e,o],n){Je.meadowFetched=performance.now();let t={rest:o,twins:o?0:E1?Tf:65536,workerUrl:new URL("./meadow-worker.js?v="+rn,import.meta.url).href,workers:n},r=h1?Bs:new o0().register(a=>t.plugin=new mc(a,t));try{let a=await r.parseAsync(e,"./");return t.plugin&&(Je.meadowDecode=Math.round(t.plugin.ms)),Je.meadowParsed=performance.now(),a}finally{t.rest=null}}var Cc,Is=zc&&Hg();Is&&Is.catch(()=>{});zc&&Bs.parse(zc,"./",async e=>{zc=null,Je.parsed=performance.now(),!h1&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Xe.has("interior")&&!navigator.connection?.saveData&&(Cc=Is.then(l=>lg(l,1)),Cc.catch(()=>{}),Is=null),await fy,to({type:"stage",stage:"building",frac:0}),await va();let o=e.scene;e=null,cd(o,Ve,Cs);let n=o.getObjectByName(me.nodes.house);n?.updateWorldMatrix(!0,!1);let t=n?.matrixWorld.clone().invert().elements,r={},a=new Map;{let l=[];o.traverse(E=>{E.isMesh&&E.userData.lodOf!==void 0&&l.push(E)});for(let E of l){let I=a.get(E.userData.lodOf)||{};I[E.userData.lodLevel]=E.geometry.index,a.set(E.userData.lodOf,I),E.removeFromParent()}l.length&&console.info(`phone levels: ${a.size} meshes baked in the file - no simplifier`)}let s=l=>{let E=l;for(;E.parent;)E=E.parent;return E},A=async l=>{if(!l.isMesh)return;let E=l.geometry.userData&&l.geometry.userData.quant;if(E&&!l.geometry.userData.dequantized){l.geometry.userData.dequantized=!0;let K=performance.now();for(let[$,te]of Object.entries(E)){let j=performance.now(),O=$==="POSITION"?"position":$==="TEXCOORD_0"?"uv":$.startsWith("TEXCOORD_")?"uv"+$.slice(9):$.toLowerCase(),U=l.geometry.attributes[O];if(!U)continue;let G=U.isInterleavedBufferAttribute?U.data.array:U.array;if(!(G instanceof Int16Array))continue;let re=U.itemSize,ie=U.count,ae=new Float32Array(ie*re),fe=U.isInterleavedBufferAttribute?U.data.stride:re,Ae=U.isInterleavedBufferAttribute?U.offset:0,ye=te.c,we=te.h.map(ve=>ve/32767);for(let ve=0;ve<ie;ve+=16384){ve&&await On();let Ce=Math.min(ie,ve+16384);for(let Ee=ve,ce=Ae+ve*fe;Ee<Ce;Ee++,ce+=fe)for(let le=0;le<re;le++){let xe=G[ce+le];ae[Ee*re+le]=ye[le]+we[le]*(xe<-32767?-32767:xe)}}l.geometry.setAttribute(O,new Ie(ae,re)),ut&&(Je.dequantDetail=Je.dequantDetail||[]).push([l.name,$,+(performance.now()-j).toFixed(1),U.isInterleavedBufferAttribute?"IL":"BA"])}let _=l.material?.name;if(_===me.materials.houseRoofBoards&&eh(l.geometry.attributes.position),_===me.materials.houseRoofBoards&&(Zh(l.geometry),$h(l.geometry)),(_===me.materials.houseRoofBoards||_===me.materials.houseRoofEdgeTrim||_?.startsWith(me.prefixes.housePlaster))&&Xh(l.geometry.attributes.position),_?.startsWith(me.prefixes.housePlaster)){let $=lm(l.geometry);ut&&$&&(Je.posts=$),cm(l.geometry,Ie)}let F=performance.now();l.geometry.boundingBox=null,l.geometry.boundingSphere=null,l.geometry.attributes._tree_id||l.geometry.computeBoundingSphere(),ut&&(Je.dequant=Je.dequant||[]).push([l.name,Math.round(performance.now()-K),"sphere",Math.round(performance.now()-F)])}if(l.material?.name?.endsWith(me.substrings.oil)){if(!pa){l.visible=!1;return}l.geometry=l.material.name.includes(me.substrings.leaf)?pa.leaf:pa.wood;for(let K=l;K&&K!==o;K=K.parent)K.position.set(0,0,0),K.quaternion.identity(),K.scale.set(1,1,1),K.updateMatrix();l.updateWorldMatrix(!0,!1)}if(l.name.includes(me.substrings.clothes)){let K=l.geometry.attributes.normal;if(K&&!(K.array instanceof Float32Array)){let _=new Float32Array(K.count*3);for(let F=0;F<K.count;F++)for(let $=0;$<3;$++)_[F*3+$]=K.getComponent(F,$);l.geometry.setAttribute("normal",new Ie(_,3))}}if(l.name.includes(me.substrings.bench)){l.position.set(26.8,l.position.y,-2.3),l.updateWorldMatrix(!0,!1),l.geometry.dispose();let K=l.matrixWorld.elements,_=l.scale;l.geometry=jd(_,ze,(F,$)=>qt(K[0]*F/_.x+K[8]*$/_.z+K[12],K[2]*F/_.x+K[10]*$/_.z+K[14])-K[13])}l.name.includes(me.substrings.clothes)&&_m(l,qt),l.material?.name===me.materials.pier&&(l.geometry.dispose(),l.geometry=Dm(ze)),l.material?.name===me.materials.boat&&(l.geometry.dispose(),l.geometry=Im(ze));let I=l.material,C=I&&(I.emissiveMap||I.map)||null;C&&(C.colorSpace=ko,l.userData.uniformPlaster=!!I?.name?.startsWith(me.prefixes.housePlaster),I?.name?.startsWith(me.prefixes.housePart)&&(C.anisotropy=Math.min(8,He.capabilities.getMaxAnisotropy()))),go.has("warp")&&I?.name?.startsWith(me.prefixes.housePart)&&(l.userData.houseWarp=!0,l.updateWorldMatrix(!0,!1),l.geometry.boundingBox||l.geometry.computeBoundingBox(),Ic.union(l.geometry.boundingBox.clone().applyMatrix4(l.matrixWorld))),l.geometry.attributes.color_1&&(l.geometry.setAttribute("color",l.geometry.attributes.color_1),l.geometry.deleteAttribute("color_1"));let S=!!l.geometry.attributes.color,M=!!I?.name?.includes(me.substrings.bark),Q=!!I?.name?.includes(me.substrings.leaf),z=!!I?.name?.endsWith(me.substrings.oil)&&(M||Q);z&&Q&&(C=ld());let T=Object.keys(me.pictures).find(K=>C?.name===me.pictures[K]);T&&(C=Ad(T),C.anisotropy=Math.min(8,He.capabilities.getMaxAnisotropy()));let k=Q,D=!k&&I&&I.name&&I.name.includes(me.substrings.petal);if(l.name===me.nodes.water){Ms=xp({renderer:He,camera:_e,scene:Pe,memoryTier:ze,time:fo.t,shadow:gt,boatWaterline:mg,sun:Rt,dev:ut&&Xe.get("wdev")?Xe.get("wdev").split(","):[],ground:xo,mirror:{MIRROR:_g,MIRROR_KEEP:I1,LOD:Nc,knobs:pt,applyBladeLod:el,skip:an,leaf:Qs,holdFrame:()=>(u1&1)===1,lods:ga||c1}}),wn=Ms.mesh,yr.setRipples(Ms.ripples),l.visible=!1,l.userData.replaced=!0;return}let R=new Ft({map:C,vertexColors:k||M?S:S&&!C,side:nt,fog:!0});R.name=I?.name||"",I?.name===me.materials.pier&&zm(R,Wa.level),I?.name===me.materials.housePaintRetint&&R.color.setRGB(.86,.82,.76),I?.userData.tint&&R.color.setRGB(...I.userData.tint),I?.name===me.materials.houseRearDoor&&R.color.setRGB(4.5,2.9,1.9);let L=I?.name===me.materials.housePaintRetint||I?.name===me.materials.houseRearDoor;if((L||I?.name?.startsWith(me.prefixes.houseWindow)&&l.geometry.attributes.position.count===4)&&(l.geometry.boundingBox||l.geometry.computeBoundingBox(),sh(l.geometry.boundingBox,L)),I?.name===me.materials.houseRearDoor){let K=l.geometry.attributes.uv;for(let _=0;_<K.count;_++)K.setX(_,1-K.getX(_));K.needsUpdate=!0}if(L&&uh(R,Kn[I.name===me.materials.houseRearDoor?1:0]),(I?.name===me.materials.boat||I?.name===me.materials.rope)&&Qm(R,l,I.name===me.materials.rope),!C&&!S&&I&&R.color.copy(I.emissive&&I.emissive.getHex()?I.emissive:I.color),(D||k)&&(l.renderOrder=1),k&&(l.userData.treeCards=!0),M&&(l.userData.treeBark=!0),k&&(R.alphaTest=.5,R.transparent=!1,C||console.warn("tree cards: no atlas texture in the GLB")),I?.name?.startsWith(me.prefixes.houseWindow)){l.geometry.boundingBox||l.geometry.computeBoundingBox();let K=Mu(l.geometry.boundingBox);l.geometry.attributes.position.count>4&&(R.polygonOffset=!0,R.polygonOffsetFactor=1,R.polygonOffsetUnits=0,l.renderOrder=.5),R.onBeforeCompile=_=>{_.uniforms.uWindowSky=bg,_.uniforms.uSkyShift=Un.shift,_.uniforms.uSkyNear=Un.near,_.uniforms.uVisibleSun=Gc,_.uniforms.uVisibleSunOn=p1;let F=K0.materials[I.name]||{reflection:1,blur:1};_.uniforms.uGlazing={value:new De(F.reflection,F.blur)},_.uniforms.uRoomPaint=Oc,_.uniforms.uDrape={value:K},_.uniforms.uRoomSettings={value:new De(F.interior||0,F.roomVariation||0)},_.uniforms.uBlindOpening={value:F.blindOpening||0},_.uniforms.uFrontDaylight={value:F.frontDaylight||0},_.uniforms.uRoomSun=Rt,_.uniforms.uFrontGlazing={value:F.frontGlazing||0},_.uniforms.uSideCurtains={value:F.sideCurtains||0},_.uniforms.uGlazingLift={value:F.lift||0},_.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),_.fragmentShader=bA+BA+IA+Ru+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+_.fragmentShader.replace("#include <opaque_fragment>",`
          vec2 q = vGlassUv;

          if(uFrontDaylight>0.) q.y=1.-q.y;
          float px = smoothstep(.060,.074,q.x)*(1.0-smoothstep(.468,.485,q.x))
                   + smoothstep(.530,.549,q.x)*(1.0-smoothstep(.928,.946,q.x));
          float py = smoothstep(.039,.056,q.y)*(1.0-smoothstep(.480,.497,q.y))
                   + smoothstep(.517,.534,q.y)*(1.0-smoothstep(.937,.955,q.y));
          vec3 eye = normalize(cameraPosition-vGlassWorld);
          vec3 n = normalize(vGlassNormal);
          n = dot(n,eye) < 0. ? -n : n;
          vec2 paneId=step(vec2(.5),q);
          vec3 acrossGlass=normalize(cross(vec3(0,1,0),n));
          float ripple=sin(q.y*18.+paneId.x*1.8)*.005+sin(q.x*23.+paneId.y*2.3)*.003;
          vec3 glassNormal=normalize(n+acrossGlass*ripple+vec3(0,sin(q.y*13.)*.003,0));
          vec3 ray = reflect(-eye,glassNormal);
          float u = fract(atan(ray.x,ray.z)/6.28318530718);
          float v = (ray.y/max(length(ray.xz),.001)/.747+.216134)/(.548344+.216134);
          v = v < .717 ? v : .717+(v-.717)/1.22;
          vec2 envUv = skySway(vec2(u,clamp(v,.16,.97)));
          vec3 sky = texture2D(uWindowSky,envUv).rgb*.5;
          sky += texture2D(uWindowSky,envUv+vec2(.0025,.004)*uGlazing.y).rgb*.25;
          sky += texture2D(uWindowSky,envUv-vec2(.0025,.004)*uGlazing.y).rgb*.25;
          sky=paintedSun(ray,cloudWash(skyJoin(sky,envUv),v),uSkyShift);
          sky=mix(sky,vec3(.62,.68,.78),uGlazingLift);
          float fresnel = .177+.40*pow(1.0-abs(dot(n,eye)),5.0);


          float exposedGlass = smoothstep(.60,.88,diffuseColor.b/max(diffuseColor.r,.001));


          vec3 across=normalize(cross(vec3(0,1,0),n));
          float faceOn=max(.28,abs(dot(eye,n)));
          vec2 roomShift=vec2(dot(eye,across),eye.y)/faceOn;
          vec2 roomUv=vec2((q.x-.50)*1.8,q.y)*.76+vec2(.12,.12);
          if(uBlindOpening>0.0) roomUv=q*.76+vec2(.12,.12);
          if(uFrontDaylight>0. && uBlindOpening>0.) roomUv=vec2(q.x,q.y/max(uBlindOpening,.001))*.76+vec2(.12,.12);
          if(uSideCurtains>0.) roomUv=vec2((q.x-.5)*1.6+.5,q.y*.86+.07);
          roomUv-=clamp(roomShift,vec2(-1.6),vec2(1.6))*.09;
          roomUv.x+=uRoomSettings.y;
          vec3 room=texture2D(uRoomPaint,clamp(roomUv,vec2(.025),vec2(.975))).rgb;
          float opening=smoothstep(.51,.54,q.x);
          if(uBlindOpening>0.0) opening=1.0-smoothstep(uBlindOpening-.015,uBlindOpening,q.y);

          if(uSideCurtains>0.) {


            float edge=.155+.155*pow(clamp(abs(q.y-.535)/.46,0.,1.),.70);
            opening=smoothstep(edge,edge+.025,q.x)*(1.-smoothstep(1.-edge-.025,1.-edge,q.x));
          }
          float roomMask=px*py*opening*uRoomSettings.x;


          float roomSun=max(0.,dot(n,normalize(uRoomSun)));
          vec3 daylightRoom=room*(.95+.30*roomSun)+vec3(.105,.067,.035);
          vec3 roomLight=mix(room*.62,daylightRoom,uFrontDaylight);
          if(uFrontGlazing>0.) {

            float cloth=(1.-opening*uSideCurtains)*px*py;
            vec3 linen=outgoingLight*1.08;
            float tone=dot(linen,vec3(.2126,.7152,.0722));
            linen=mix(linen,vec3(tone)*vec3(1.06,1.0,.90),.28);
            outgoingLight=mix(outgoingLight,linen,cloth);

            roomLight=room*.56+vec3(.16,.125,.075);
          }
          outgoingLight=mix(outgoingLight,roomLight,roomMask*.34);
          exposedGlass=mix(exposedGlass,opening,uRoomSettings.x);
          float sheen = mix(.22,1.0,exposedGlass)*uGlazing.x;
          float reflectionWeight=clamp(fresnel*sheen,0.,.56);
          if(uFrontGlazing>0.) {


            reflectionWeight=clamp((.46+.34*pow(1.-abs(dot(n,eye)),5.))*uGlazing.x,0.,.72);
          }

          float slant=q.x*.41+q.y+.17*dot(eye,across)+.041*paneId.x;
          float shine=(1.-smoothstep(.012,.095,abs(slant-.897)))
            *(1.-smoothstep(13.,47.,1./gl_FragCoord.w));
          outgoingLight = mix(outgoingLight,sky*.92,px*py*reflectionWeight);
          outgoingLight+=shine*vec3(.072,.079,.081)*px*py;
          {

            float nearW=.64*(1.-smoothstep(16.,56.,1./gl_FragCoord.w));
            vec2 pane=fract(vec2(q.x,uFrontDaylight>0.?q.y:1.-q.y)*2.);
            float film=(1.-smoothstep(.0,.30,pane.y))*(.45+.55*(1.-smoothstep(.0,.32,min(pane.x,1.-pane.x))));
            film*=.75+.25*sin(pane.x*23.+q.y*7.);
            outgoingLight*=mix(vec3(1.),vec3(.66,.64,.58),film*px*py*nearW*.60); }
          ${go.has("house")?`{






            vec2 dqx=dFdx(q), dqy=dFdy(q); float dq=dqx.x*dqy.y-dqx.y*dqy.x;
            vec3 dPu=(dFdx(vGlassWorld)*dqy.y-dFdy(vGlassWorld)*dqx.y)/dq, dPv=(dFdy(vGlassWorld)*dqx.x-dFdx(vGlassWorld)*dqy.x)/dq;
            vec3 wc=vGlassWorld-dPu*(q.x-.5)-dPv*(q.y-.5);
            float wid=fract(sin(dot(wc,vec3(1.31,2.17,.73)))*7.3+dot(wc,vec3(.37,.61,.29)));
            vec3 sunL=normalize(uRoomSun); vec3 acrossW=normalize(cross(vec3(0,1,0),n));
            float facing=dot(n,sunL), slide=dot(acrossW,sunL);
            float w=clamp(.06+.55*abs(slide)/max(facing,.12),.06,.62)*(.85+.3*wid);
            float sx=dot(dFdx(vGlassWorld),acrossW)*dFdx(q.x)+dot(dFdy(vGlassWorld),acrossW)*dFdy(q.x);
            float xr=sx>=0.?q.x:1.-q.x;
            float xs=slide>0.?xr:1.-xr;
            float yUp=uFrontDaylight>0.?q.y:1.-q.y;
            float jamb=smoothstep(1.-w-.07,1.-w+.07,xs);
            float lintel=smoothstep(.80-.10*wid,.95,yUp)*.75;
            float shade=max(max(jamb,lintel),1.-smoothstep(-.05,.12,facing));
            float edgeIn=min(min(q.x,1.-q.x),min(yUp,1.-yUp));
            shade=max(shade,(1.-smoothstep(.0,.16,edgeIn))*.45);








            float kitchen=float(uDrape==2.), tall=mix(1.6,1.16,kitchen), wide=mix(1.6,10.,kitchen);
            vec3 dir=-eye, p0=vec3((2.*xr-1.)/wide,(2.*yUp-1.)/tall,0.);
            vec3 dIn=vec3(dot(dir,acrossW)/(wide*.425),dir.y/(tall*.575),max(dot(eye,n),.05)/2.6);

            vec3 tb=(1.-sign(dIn)*p0)/max(abs(dIn),vec3(.00001)); float tHit=min(min(tb.x,tb.y),1./dIn.z);
            vec3 hit=p0+dIn*tHit;
            vec2 sc=1./(1.+hit.z*(1./vec2(.86,.60)-1.));
            vec2 roomUv=vec2(.43+hit.x*sc.x*(hit.x>0.?.57:.43),.75+hit.y*sc.y*(hit.y>0.?.25:.75));
            vec3 roomC=texture2D(uRoomPaint,clamp(roomUv,vec2(.01),vec2(.99))).rgb*(.32+.14*wid);


            float openSky=(1.-.54*hit.z)*(.46+.54*yUp);
            float spill=max(0.,facing)*(1.-max(jamb,lintel))*(1.-.68*hit.z);
            roomC *= 1.22+.45*openSky+.33*spill;
            roomC += vec3(.041,.053,.063)*openSky+vec3(.062,.044,.023)*spill*(1.-yUp);
            roomC+=kitchen*vec3(.34,.185,.060)*exp(-2.6*dot(hit.xy*vec2(2.,1.)-vec2(.10,.55),hit.xy*vec2(2.,1.)-vec2(.10,.55)))*(.35+.65*hit.z);
            if(kitchen>.5&&hit.z>.995) roomC=kitchenShelf(roomC,hit.xy*vec2(4.25,.67),wid,1.7*fwidth(q.x));
            ${Qu}

            glassC=mix(glassC,glassC*vec3(.49,.43,.37),shade*mix(.56,.78,max(jamb,lintel)));

            float refl=clamp((.16+.42*pow(1.-abs(dot(n,eye)),5.))*uGlazing.x*(1.-.35*cov),0.,.56);
            glassC=mix(glassC,sky,refl);



            { float sl=xr*.9-yUp*.55+1.6*dot(reflect(-eye,n),acrossW)+.25*wid;
              float gl=(1.-smoothstep(.0,.07,abs(fract(sl*.8)-.5)))*.10+(1.-smoothstep(.0,.02,abs(fract(sl*.8+.09)-.5)))*.06;
              glassC+=vec3(1.,.96,.88)*gl*(.55+.45*smoothstep(.0,.5,facing)); }
            glassC*=.94+.12*wcNoise(q*vec2(90.,120.));


            float across=uFrontDaylight*smoothstep(55.,105.,1./gl_FragCoord.w);
            if(across>0.){
              float low=1.-smoothstep(2.6,2.9,vGlassWorld.y);
              float dark=max(smoothstep(.44+.16*wid,.56+.16*wid,xr),smoothstep(.84,.94,yUp));
              dark=max(dark,low*(1.-smoothstep(.40+.12*wid,.50+.12*wid,yUp)));
              glassC=mix(glassC,mix(vec3(.56,.46,.225),vec3(.075,.052,.026),dark),.90*clamp(across,0.,1.));
            }



            vec2 lo=mix(vec2(.060,.039),vec2(.530,.517),paneId);
            vec2 hi=mix(vec2(.485,.497),vec2(.946,.955),paneId);
            vec2 d=min(q-lo,hi-q);
            float edge=min(d.x,d.y);
            float top=uFrontDaylight>0.?hi.y-q.y:q.y-lo.y;
            float detail=1.-smoothstep(.011,.05,max(fwidth(q.x),fwidth(q.y)));
            float lip=1.-smoothstep(.003,.012,abs(edge-.014));
            float bar=1.-smoothstep(.004,.064,top);
            glassC*=1.-detail*(.29*bar+.22*(1.-smoothstep(.0,.032,edge)));
            glassC+=detail*lip*(.065+.22*refl)*mix(vec3(.82,.85,.94),sky,.31);
            float bead=1.-smoothstep(.001,.008,abs(edge+.009));
            outgoingLight*=1.-detail*.34*(1.-smoothstep(.002,.013,abs(edge)));
            outgoingLight+=vec3(.13,.098,.054)*bead*detail*(.62+.38*fold);
            outgoingLight=mix(outgoingLight,glassC,px*py); }`:""}
          #include <opaque_fragment>`)},R.customProgramCacheKey=()=>"painted-window-glass-v368b"}l.userData.uniformPlaster&&jh(R,Ve,uf,Rt,gt,Co,Jt);let P=!!I?.name?.startsWith(me.prefixes.houseChimney),W=!!I?.name?.startsWith(me.prefixes.houseFlashing);(P||W)&&hh(R,Ve,Rt,gt,Co,Jt,W);let N=l.name.includes(me.substrings.bench);N&&Xd(R,Rt,gt,Co,Jt);let V=!!I?.name?.startsWith(me.prefixes.houseGarden);if(V&&P0(R,Rt,gt,Co,Jt,null,I.name===me.materials.doorStep),I?.name?.startsWith(me.materials.houseSillFlowers)&&(l.visible=!1,l.userData.replaced=!0),l.material=R,l.userData.basic=R,l.userData.oilTree=z,l.userData.keepPainted=V||N||P||W||l.userData.uniformPlaster||S&&!C||D||!z&&(M||Q),Es.push(l),Ch(l.name,I?.name)){if(l.castShadow=!(ze&&(M||l.name.includes(me.substrings.clothes))),l.receiveShadow=!0,ze&&(M||l.name.includes(me.substrings.clothes))&&an.push(l),ze&&M&&(l.userData.lightenRatio=.1,l.userData.lightenError=.06),ze&&l.name.includes(me.substrings.clothes)&&(l.userData.lightenRatio=.3),l.name.includes(me.substrings.house)?(ag(l,Wn.pad,"house"),En.addOccluder(l)):l.name.includes(me.substrings.bench)&&ag(l,1.9),l.name.includes(me.substrings.bench)){let K=new oe(1,0,0).transformDirection(l.matrixWorld),_=new oe(0,0,1).transformDirection(l.matrixWorld),F=l.geometry.boundingBox.getCenter(new oe).applyMatrix4(l.matrixWorld),$=l.geometry.attributes.position,te=new oe,j=-1e9;for(let U=0;U<$.count;U++)j=Math.max(j,te.fromBufferAttribute($,U).applyMatrix4(l.matrixWorld).y);let O=new Map;for(let U=0;U<$.count;U++){if(te.fromBufferAttribute($,U).applyMatrix4(l.matrixWorld),te.y<j-.12)continue;let G=te.clone().sub(F).dot(K),re=Math.round(G/.05),ie=O.get(re);(!ie||te.y>ie.y)&&O.set(re,{a:re*.05,y:te.y,f:te.clone().sub(F).dot(_)})}Fc.setPerch({c:F,along:K,front:_,bins:[...O.values()].sort((U,G)=>U.a-G.a)})}else l.name.includes(me.substrings.clothes)&&gy(l,1.8);l.name.includes(me.substrings.bench)&&En.addBench(l)}else l.receiveShadow=!0;if(z&&Q&&(l.receiveShadow=!0),l.name===me.nodes.meadow||l.parent?.name===me.nodes.meadow){let it=function(de,Ze){let Y=1/0,ee=1/0,se=1/0,he=-1/0,ue=-1/0,Re=-1/0;for(let Me=de*3;Me<Ze*3;Me+=3){let We=Z[Me],st=Z[Me+1],Et=Z[Me+2];Y=Math.min(Y,We),ee=Math.min(ee,st),se=Math.min(se,Et),he=Math.max(he,We),ue=Math.max(ue,st),Re=Math.max(Re,Et)}return{min:[Y,ee,se],max:[he,ue,Re]}},K=s(l).getObjectByName(me.nodes.meadowTable),_=K&&(K.geometry||K.children[0]?.geometry);if(!_){console.warn("meadow repack: no WEB_meadow_table");return}let F=l.geometry,$=F.userData||{};to({type:"stage",stage:"expanding"});let te=$.patterns||[],j={root:_.attributes.position,col:_.attributes.color||null,ph:_.attributes._phase,cnt:_.attributes._count,pat:_.attributes._pattern},O=!!F.attributes.color,U=j.root.count,G=F.attributes.position.count,re=performance.now();K.updateWorldMatrix(!0,!1);let ie=(K.geometry?K:K.children[0]).matrixWorld,ae=new oe,fe=Uint16Array.from({length:U},(de,Ze)=>j.pat.getX(Ze)),Ae=te.map(de=>de.join()===a0),ye=te.map(de=>de.length/3),we=te.map(de=>de.join()===a0?TA:de),ve=zh(F,l.scale,t,xo,Lt?.footprint),Ce=E1,{fileStart:Ee,bph:ce,capacity:le}=await G2(j.cnt,j.ph,Ce,On),xe=new Int16Array(le*4),Qe=O?null:new Uint8Array(le*3),Le=new Uint16Array(le),Ge=0,be=te.map(de=>h2(Math.max(...de)+1,de,a0)),qe=[],Se=[],Fe=new Uint32Array(U+1),Z=new Float32Array(U*3);for(let de=0;de<U;de++){(de&16383)===0&&de&&await On({type:"stage",stage:"expanding",frac:.6*de/U});let Ze=Math.round(j.root.getX(de)*32767),Y=Math.round(j.root.getY(de)*32767),ee=Math.round(j.root.getZ(de)*32767);ae.set(Ze,Y,ee).divideScalar(32767).applyMatrix4(ie),Z[de*3]=ae.x,Z[de*3+1]=ae.y,Z[de*3+2]=ae.z;let se=Ee[de+1]-Ee[de],he=ce[de];if(Fe[de]=Ge,ce[de]=he===65535?0:he,Ce&&ce[de]>=Tf)continue;let ue=ve(ae.x,ae.y,ae.z,Ee[de],se,ce[de]/65535),Re=ue?se:Ce?0:se&1;if(!Re)continue;let Me=ue?Dh(ae.x,ae.y,ae.z,t,qt,F.attributes.position,Ee[de],l.scale):0,We=Y+Math.round(Me*(32767/ie.elements[5]));ue&&be[fe[de]]&&(qe.push(Ge),Se.push(se),m2(F.attributes.position,Ee[de],se,ae.y,qt(ae.x,ae.z),l.scale));let st=d2(ue,se===8&&Ae[fe[de]]);for(let Et=0;Et<Re;Et++){let rt=(Ge+Et)*4;xe[rt]=Ze,xe[rt+1]=We,xe[rt+2]=ee,xe[rt+3]=st,Le[Ge+Et]=he}if(Qe){let Et=Math.round(j.col.getX(de)*255),rt=Math.round(j.col.getY(de)*255),sn=Math.round(j.col.getZ(de)*255);for(let Wt=0;Wt<Re;Wt++)Qe[(Ge+Wt)*3]=Et,Qe[(Ge+Wt)*3+1]=rt,Qe[(Ge+Wt)*3+2]=sn}Ge+=Re}Fe[U]=Ge,Ee[U]!==G&&console.warn("meadow repack: vertex count mismatch",Ee[U],G);let ge=de=>Fe[de+1]>Fe[de]&&xe[Fe[de]*4+3]!==0;{let de=new oe,Ze=new Xt,Y=new oe;ie.decompose(de,Ze,Y),Math.abs(Ze.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),Hi.c.value.copy(de),Hi.h.value.copy(Y)}F.attributes._height&&!F.attributes._height4&&(F.setAttribute("_height4",F.attributes._height),F.deleteAttribute("_height"));let Be={},Oe=de=>{let Ze=de.isInterleavedBufferAttribute?de.data.array:de.array,Y=de.itemSize,ee=de.isInterleavedBufferAttribute?de.data.stride:Y,se=de.isInterleavedBufferAttribute?de.offset:0,he=new Ze.constructor(Ge*Y);for(let ue=0;ue<U;ue++){let Re=Fe[ue+1]-Fe[ue];if(!Re)continue;let Me=Fe[ue]*Y,We=Ee[ue]*ee+se;for(let st=0;st<Re;st++,Me+=Y,We+=ee)for(let Et=0;Et<Y;Et++)he[Me+Et]=Ze[We+Et]}return new Ie(he,Y,de.normalized)},Te=await O2(F.attributes,Fe,Ee,On,!Ce);if(Te){Be.position=Te.position,p2(Te.position.array,qe,Se);for(let de=0;de<U;de+=32768)g2(Te.position.array,xe,Fe[de],Fe[Math.min(U,de+32768)]),await On()}else for(let[de,Ze]of Object.entries(F.attributes))Be[de]=Ge<G?Oe(Ze):Ze;Ce&&await On(),Be._root3q=new Ie(xe.subarray(0,Ge*4),4,!0),Be._phase=new Ie(Le.subarray(0,Ge),1,!0),Qe&&(Be.color=new Ie(Qe.subarray(0,Ge*3),3,!0));let dt=(de,Ze,Y)=>de.isInterleavedBufferAttribute?new Vn(de.data,de.itemSize,de.offset+Ze*de.data.stride,de.normalized):new Ie(de.array.subarray(Ze*de.itemSize,Y*de.itemSize),de.itemSize,de.normalized),at=_.userData||{},Ct=Lm(Be,Fe,l.scale,ie,zg.value,pt),ht=at.bladeChunks&&at.bladeChunks.length?at.bladeChunks:[{bladeStart:0,bladeCount:U}],St=[];for(let de=0;de<ht.length;de++){let Ze=ht[de],Y=Ze.bladeStart+Ze.bladeCount,{min:ee,max:se}=it(Ze.bladeStart,Y),he=Ze.max?[0,1,2].map(We=>Math.max(Ze.max[We]-se[We],ee[We]-Ze.min[We],0)):[1,1,1],ue=Math.ceil(Ze.bladeCount/4),Re=Ce?Fe:Ee,Me=Ze.bladeStart;for(;Me<Y;){let We=Me,st=0;for(;We<Y&&We-Me<ue;){let ct=Re[We+1]-Re[We];if(st+ct>65535)break;st+=ct,We++}We===Me&&(We=Me+1);let Et=1048576,rt=Ct(Me,We),{tileOf:sn}=rt,Wt=new Float64Array(We-Me),Ro=0,Rs=0,Gi=0;for(let ct=Me;ct<We;ct++)ge(ct)&&(Wt[Ro++]=(sn[ct-Me]*65536+ce[ct])*Et+(ct-Me),Rs+=ye[fe[ct]]||0,Gi+=we[fe[ct]]?.length||0);Wt.subarray(0,Ro).sort();let cn=new Uint16Array(Rs*3+Gi),$e=new Float32Array(Ro),Mt=new Uint32Array(Ro),io=new Uint32Array(Ro),Gt=Rs*3,Nt=Fe[Me],Bn=Fe[We],Fo=0,In=0,Br=Gt;rt.first=new Uint32Array(rt.groups[0].length+1).fill(Ro),delete rt.tileOf;for(let ct=0;ct<Ro;ct++){let yo=Me+Wt[ct]%Et,Ea=ce[yo];for(;In<=sn[yo-Me];)rt.first[In++]=ct;let Ir=te[fe[yo]],ks=Fe[yo]-Nt;for(let ln=0;ln<Ir.length;ln++)cn[Fo++]=ks+Ir[ln];$e[ct]=Math.fround(Ea/65535),Mt[ct]=Fo;let Cr=we[fe[yo]];for(let ln=0;ln<Cr.length;ln++)cn[Br++]=ks+Cr[ln];io[ct]=Br}let{min:Oi,max:Cn}=it(Me,We);for(let ct=0;ct<3;ct++)Oi[ct]-=he[ct],Cn[ct]+=he[ct];St.push({vA:Nt,vB:Bn,index:cn,min:Oi,max:Cn,lodR1:$e,lodEnd:Mt,slimEnd:io,whole:Gt,cells:rt}),Me=We}await On({type:"stage",stage:"expanding",frac:.6+.4*(de+1)/ht.length})}K.removeFromParent(),_.dispose(),Je.meadow=performance.now(),console.info(`meadow repack: ${U} blades, ${Ge+" of "+G+(Ce?" verts (phone: half the blades)":" verts")}, ${te.length} patterns, ${St.length} sub-chunks (uint16) expanded in ${(performance.now()-re).toFixed(0)} ms`),l.updateWorldMatrix(!0,!1);let Pt=new oe;l.matrixWorld.decompose(new oe,new Xt,Pt),R.vertexColors=!0,R.needsUpdate=!0,pr(R,"blade",!0,Pt.toArray(),!0,!0,!0);let so=[];St.forEach((de,Ze)=>{let Y=new et;for(let[he,ue]of Object.entries(Be))Y.setAttribute(he,dt(ue,de.vA,de.vB));Te&&Te.paint(Y,de.vA,de.vB),Y.setIndex(new Ie(de.index,1)),de.index=null;let ee=new lt;ee.min.set(...de.min).divide(l.scale),ee.max.set(...de.max).divide(l.scale),Y.boundingBox=ee,Y.boundingSphere=ee.getBoundingSphere(new $t),Y.userData=F.userData;let se;Ze===0?(se=l,l.geometry=Y):(se=new ke(Y,l.material),se.name=l.name+"_c"+Ze,se.userData=l.userData,se.castShadow=l.castShadow,se.receiveShadow=l.receiveShadow,l.parent.add(se),se.position.copy(l.position),se.quaternion.copy(l.quaternion),se.scale.copy(l.scale),Es.push(se)),so.push(se),fn.push({mesh:se,c:de})}),F.dispose(),console.info(`blades: ${so.length} frustum-culled sub-chunks`),l.userData.keepPainted=!0,l.userData.shadowRole={material:I?.name,cast:!1,receive:!0,response:"meadow"};return}if(l.name===me.nodes.meadowTable||l.parent?.name===me.nodes.meadowTable){l.visible=!1;return}let H=(I?.name||"").startsWith(me.prefixes.housePart);if(S&&!C&&!V&&!H){l.updateWorldMatrix(!0,!1);let K=new oe;l.matrixWorld.decompose(new oe,new Xt,K),Dy(l,Ha.points,K),pr(R,"blade",!!l.geometry.attributes._height,K.toArray(),!!l.geometry.attributes._phase,!!l.geometry.attributes._root),l.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),zy(l),l.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(D){l.updateWorldMatrix(!0,!1);let K=new oe;l.matrixWorld.decompose(new oe,new Xt,K);let _=await au(l,On);if(_){if(R.map=null,R.transparent=!1,pr(R,"petal",!0,K.toArray(),!1,!0),Tc){let $=l.geometry.attributes._flower_root;Tc.attach(l,te=>{let j=Math.sin($.getX(te)*12.9898+$.getZ(te)*78.233)*43758.5453;return j-Math.floor(j)})}l.castShadow=!1;let F=nu(l,_,!!Tc);F&&(Di.push(F),Es.push(...F.meshes)),ze&&an.push(l,...F?.meshes||[])}else R.alphaTest=.5,R.forceSinglePass=!0}else if(l.parent&&l.parent.name===me.nodes.island&&C&&!D){if(xo){let K=Fh(l,t,br.island,Wa.level.value);tn(K.material,Rt,gt,Jt,{leafy:!0,low:!0}),Pe.add(K),Qo.push(K)}Lt&&Lt.sampleGround(l),Wn.grid||setTimeout(()=>{Wn.grid||vy(l)},1500)}else if(l.name===me.nodes.tree||M){ro.init(pa.box),A1.push(l),Wn.trunk={x:Zn[0]+.2,z:Zn[2]+.03,r:2.1,top:ro.base+.55*ro.height};let K=wl(l.geometry);pr(R,"tree",!1,[1,1,1],!1,!1,!1,K);let _=new zs({depthPacking:Ts,side:nt});pr(_,"tree",!1,[1,1,1],!1,!1,!1,K),_.customProgramCacheKey=()=>"wood-depth-v755";{let F=R.onBeforeCompile;R.onBeforeCompile=$=>{F($),$.uniforms.uBarkFlat=Cy,$.vertexShader=wy+$.vertexShader.replace("#include <project_vertex>",Ey+"#include <project_vertex>"),$.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+$.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}l.customDepthMaterial=_}else if(k){A1.push(l);let K=wl(l.geometry);pr(R,"tree",Us(l.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,K),z&&Q&&by(C);let _=R.onBeforeCompile;if(R.onBeforeCompile=F=>{if(_&&_(F),z){F.uniforms.uOilSun=Rt,F.uniforms.uOilLive=Jt,F.uniforms.uCanopyC=Bc.centers,F.uniforms.uCanopyR=Bc.radii,F.uniforms.uCanopyRight=Bc.right,F.uniforms.uCanopyDepth=Bc.depth;let $=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
            uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
            float canopyTransmission(vec3 p,vec3 sun) {
              float thickness=0.0;
              for(int i=0;i<6;i++) {
                vec3 offset=p-uCanopyC[i];
                vec3 o=vec3(dot(offset,uCanopyRight),offset.y,dot(offset,uCanopyDepth))/uCanopyR[i];
                vec3 d=vec3(dot(sun,uCanopyRight),sun.y,dot(sun,uCanopyDepth))/uCanopyR[i];
                float a=dot(d,d),b=dot(o,d),c=dot(o,o)-1.0,disc=b*b-a*c;
                if(disc>0.0) {
                  float nearT=(-b-sqrt(disc))/a,farT=(-b+sqrt(disc))/a;
                  thickness+=max(0.0,farT-max(.12,nearT));
                }
              }
              return exp(-thickness*.78);
            }


            float crownThin(vec3 p,vec3 way) {
              vec3 a=vec3(30.6,10.0,-2.9)-p, b=vec3(32.7,14.1,-3.0)-p, u=cross(a,way), v=cross(b,way);
              return exp(-2.5*exp(-dot(u,u)/4.2)*smoothstep(-1.9,.9,dot(a,way))-1.7*exp(-dot(v,v)/1.7)*smoothstep(-1.2,.6,dot(b,way)));
            }

            float canopySkin(vec3 p) {
              float r=9.;
              for(int i=0;i<6;i++) {
                vec3 offset=p-uCanopyC[i];
                r=min(r,length(vec3(dot(offset,uCanopyRight),offset.y,dot(offset,uCanopyDepth))/uCanopyR[i]));
              }
              return smoothstep(.35,1.1,r);
            }
            `,te=ze?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",j=`uniform vec3 uOilSun; uniform float uOilLive;
`+(te&&te+$+ai),O=Us(l.geometry,"_leaf_seed");F.vertexShader=j+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump;
`+F.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${Us(l.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${O?"_leaf_seed":"0.5"};
             vClump = treeRow(4).w;
             ${te&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),F.fragmentShader=Co+(te&&te+`varying float vShade;
`||$)+ud+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump;
            `+F.fragmentShader.replace("#include <map_fragment>",sg).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));










              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));

              float plate=smoothstep(30.,75.,length(cameraPosition-vOilPosition));
              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              bool counts=plate<1.||against>0.;
              float facing=clamp(dot(normalize(vOilNormal),leafKey)*.5+.5,0.,1.);








              ${te?"float shell=vCanopy.x;":"float shell=1.; if(counts)shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float form=smoothstep(-0.55,0.65,vSunSide);
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);

              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition));
              float score=mix(.40,.23,group)*facing+mix(.65,.78,group)*shell+mix(.18,.08,group)*(r1-.5);








              float own=1.; ${te?"own=vShade;":"if(counts)own=meadowShadowFast();"}
              float thr=mix(0.66,0.33,form)+0.10*(1.0-own);
              float lit=smoothstep(thr-.22,thr+.22,score);


              float skyFace=smoothstep(-.57,.63,vOilNormal.y);
              float spray=.5+.5*sin(dot(vLeafRest,vec3(2.17,3.11,2.81))+1.6*r1);
              float broken=score-.21*(1.-spray)-.17*(1.-skyFace)-.16*(1.-r2);
              float nearLeaf=1.-group;
              lit=mix(lit,smoothstep(thr-.29,thr+.48,broken),nearLeaf*.86);
              float brush=clamp(dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))/.216,.64,1.27);




              vec2 xy=vec2(vLeafRest.x+.48*vLeafRest.z,vLeafRest.y-.31*vLeafRest.z);
              vec4 paint=texture2D(uGardenBrush,xy*.34);
              float value=clamp(lit+.39*(paint.r-.5)+.07*(paint.g-.5),0.,1.);


              float honey=smoothstep(-.42,.50,crownWhole(vLeafRest)+.22*vClump);
              float skylight=smoothstep(-.45,.72,vOilNormal.y);
              value=clamp(value*.87+.047*honey+.13*(paint.r-.52)-.10*(1.-skylight),0.,1.);
              value=clamp(value+nearLeaf*(.62*vClump+.05),0.,1.);
              vec3 shadeCol=mix(vec3(.020,.036,.018),vec3(.062,.084,.024),paint.r);
              vec3 midCol=mix(vec3(.108,.158,.040),vec3(.195,.256,.034),honey);
              vec3 litCol=mix(vec3(.300,.374,.058),vec3(.582,.509,.071),(.45*form+.55*honey)*(1.-.49*nearLeaf));
              vec3 col=mix(shadeCol,midCol,smoothstep(.02,.56,value));
              col=mix(col,litCol,smoothstep(.45,.98,value));
              col*=1.+(.17-.10*group)*(r2-.5)+.24*(paint.g-.5);
              col+=vec3(.19,.155,.045)*paint.b*(.18+value);
              col+=vec3(.32,.21,.09)*paint.a*smoothstep(.31,.75,value);
              col+=vec3(.156,.122,.048)*max(0.,brush-.88)*value;

              { float crestLit=nearLeaf*smoothstep(.52,.96,value), belly=nearLeaf*smoothstep(-.05,-.70,vClump)*(1.-smoothstep(.34,.80,value));
                col=mix(col,mix(vec3(.300,.372,.058),vec3(.462,.436,.070),clamp(.25*honey+.75*form*smoothstep(.1,.9,vClump),0.,1.))*(.74+.36*r1)*(.74+.48*paint.r),.72*crestLit); col*=mix(vec3(1.),vec3(.50,.58,.47),belly); }
              float backlit=pow(max(0.,dot(normalize(vOilPosition-cameraPosition),sunDir)),4.);
              float amber=nearLeaf*backlit*shell*(.22+.78*skyFace);
              col+=amber*vec3(.114,.080,.009);


              if(nearLeaf>0.){
                float skin=${te?"vCanopy.z":"canopySkin(vOilPosition)"}, shaded=1.-smoothstep(.30,.75,value);
                col*=mix(1.,mix(.66,1.10,skin),nearLeaf*shaded);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.014,.030,.019);
                col+=nearLeaf*shaded*(1.-skyFace)*skin*(.2+.9*r2)*vec3(.024,.036,.005);
              }
              { float l=dot(col,vec3(.2126,.7152,.0722)); col=max(vec3(0.),mix(vec3(l),col,1.+.06*nearLeaf*(1.-value)))*mix(vec3(1.),vec3(1.03,1.03,.96),nearLeaf); }
              if(plate>0.)col=mix(col,paintedCrown(vLeafRest,vSunSide,vClump,r2),plate);


              if(against>0.){
                float thin=${te?"vCanopy.y":"crownThin(vOilPosition,through)"};
                thin=clamp(smoothstep(-.10,1.02,thin)+.30*(spray-.5)+.42*(paint.r-.5)+.30*(r2-.5)+.36*vClump,0.,1.);
                vec3 glow=mix(vec3(.040,.098,.030),vec3(.125,.205,.034),smoothstep(.12,.56,thin)); glow=mix(glow,vec3(.262,.345,.046),smoothstep(.50,.98,thin))*(.58+.36*r1+.50*skyFace);
                col=mix(col,max(col,glow),against*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
              }


              float edge=1.-smoothstep(.48,.91,diffuseColor.a);
              outgoingLight=col*mix(mix(brush,1.,.58*edge),1.,.55*group);
              outgoingLight+=nearLeaf*edge*lit*vec3(.042,.044,.008);
              #include <opaque_fragment>`)}F.fragmentShader=F.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},z){let F=new zs({depthPacking:Ts,map:C,alphaTest:.5,side:nt});pr(F,"tree",Us(l.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,K);let $=F.onBeforeCompile;F.onBeforeCompile=te=>{$(te),te.fragmentShader=te.fragmentShader.replace("#include <map_fragment>",sg)},F.customProgramCacheKey=()=>"leaf-depth-v223-"+l.name,l.customDepthMaterial=F}R.customProgramCacheKey=()=>"treecards-"+l.name,console.log(`tree cards: ${l.geometry.attributes.position.count} verts, tint ${S?"COLOR_0":"none"}, canopy ${ro.height.toFixed(1)} m x ${ro.uWidth.value.toFixed(1)} m`)}else l.name.includes(me.substrings.clothes)&&(l.userData.shadowDynamic=!0,vu(R),wt.pending=l);let q=S&&!C&&!V&&!(I?.name||"").startsWith(me.prefixes.housePart)||D,J=l.userData.uniformPlaster||P||W||N||V||k||q;J||tn(R,Rt,gt,Jt,{wind:l.name===me.nodes.tree||M,turf:l.parent?.name===me.nodes.island,glass:!!I?.name?.startsWith(me.prefixes.houseWindow),roof:I?.name===me.materials.roofPaint1||I?.name===me.materials.roofPaint2,bark:M,soft:l.name.includes(me.substrings.clothes),stiff:ze&&l.name.includes(me.substrings.clothes),skim:I?.name===me.materials.boat||I?.name===me.materials.pier,trim:I?.name===me.materials.houseRoofEdgeTrim,houseCentre:new oe(...uf.center),ground:l.parent?.name===me.nodes.island?xo:null,bank:{level:Wa.level,time:fo.t}}),l.userData.keepPainted=!0,l.userData.shadowRole={material:I?.name,cast:l.castShadow,receive:l.receiveShadow,response:k?"translucent canopy":q?"meadow":J?"authored sun/fill":"shared sun/fill"};let X=l.geometry.userData.lod&&a.get(l.geometry.userData.lod.id),ne=l.userData.uniformPlaster?"walls":I?.name===me.materials.roofPaint1?"roof":null;if(ne){r[ne]=l;let K=l.geometry.attributes.position;for(let _ of new Set([l.geometry.index,X?.near,X?.far]))_?.array&&OA(_.array,F=>K.getZ(F)+3.52)}GA(r.roof,r.walls),I?.name===me.materials.ground&&R.side===nt&&(R.side=k1,R.shadowSide=nt,WA(l,R,Ve)),X&&ga?X.near?l.userData.lodPending={near:X.near,far:X.far||null}:X.far&&(l.userData.lod={near:l.geometry.index,far:X.far,on:"near"},ga.add(l)):Gn&&!X&&!q&&!k&&!D&&l.geometry.index&&l.geometry.index.count>=jf*3&&Gn.push(l),vr&&!q&&!k&&!D&&l.geometry.index&&l.geometry.index.count>=jf*3&&vr.push(l)},h=await By;h&&await vn.ready,pa=h&&bd(Ed(vn,h),{keep:ze?Qs.keep:1,phone:ze});let d=[];o.traverse(l=>{l.isMesh&&d.push(l)});let p=[],f=performance.now();for(let l=0;l<d.length;l++){let E=d[l];performance.now()-f>4&&(to({type:"stage",stage:"building",frac:l/d.length}),await va(),f=performance.now()),f1=performance.now();let I=performance.now();await A(E),ut&&p.push([E.name,Math.round(performance.now()-I)])}ut&&(Je.visits=p.sort((l,E)=>E[1]-l[1]).slice(0,8)),Je.visited=performance.now(),Pe.add(o),Qo.push(o),Ue.doors=(()=>{let l=o.getObjectByName(me.nodes.house);return l?Kn.map(E=>l.localToWorld(new oe(...E.at))):[]})(),n&&(Ue.view=Gp(n,vt)),Ue.door=Ue.doors[0]||null;{let l=o.getObjectByName(me.nodes.house);if(l){l.updateWorldMatrix(!0,!1);let E=l.matrixWorld.clone().invert(),I=new oe;yr.setKeepOut((C,S)=>(I.set(C,l.matrixWorld.elements[13],S).applyMatrix4(E),I.x>-5.3&&I.x<8.32&&I.z>-8.18&&I.z<1.16))}}let i,u=!1;Ue.prefetch=()=>{if(u||Xe.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;u=!0;let l=eu(Ri);i=caches.open("isola-world").then(async E=>{if(await E.match(l))return null;let I=await fetch(l,{priority:"low"});if(!I.ok)return null;let C=0,S=Ri?2309096:2246376,Q=await(I.body&&typeof TransformStream=="function"?new Response(I.body.pipeThrough(new TransformStream({transform(z,T){C+=z.byteLength,Ue.state==="loading"&&(Ue.progress=Math.max(Ue.progress||0,.55*Math.min(C/S,1))),T.enqueue(z)}}))):I).blob();return Q.size!==(Ri?2309096:2246376)?null:(E.put(l,new Response(Q)).catch(()=>{}),Q)}).catch(()=>null),i.then(()=>setTimeout(()=>{i=null},15e3))},Ue.load=async()=>{if(Ue.state!=="idle"||Xe.has("nohouse"))return;Ue.state="loading",Ue.t0=performance.now();let l=Ue.T={};Ue.progress=0;let E=i;i=null;let I,C=Bs;try{if(I=_y(),Ri){let M=new hr().setWorkerLimit(Ni).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(He);C=new o0().setMeshoptDecoder(vn).setKTX2Loader(M)}let{loadInterior:S}=await import("./interior-3OU6APEI.js");await S({approaching:E,yieldTask:va,THREE:Ve,scene:Pe,loader:C,phone:Ri,still:vo,levelsWorker:Xe.has("nolevels")?null:new URL("./simplify-worker.js?v="+rn,import.meta.url).href,onProgress:M=>{Ue.T===l&&Ue.state==="loading"&&(Ue.progress=Math.max(Ue.progress,M))},root:o,collide:Wn,memoryTier:ze,marks:l,lookat:x1,pose:Xe.get("interior"),renderer:He,camera:_e,fly:jo,clipAlso:[me.nodes.meadow,me.nodes.island],roof:{box:Ic,names:me}}),Ue.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Ue.t0)} ms`),Ue.pending&&(Ka().show("100%",null),window.HOUSE_WALK.enter())}catch(S){Ue.state="failed",Ka().hide(),console.error("the house failed to load",S)}finally{Ue.pending&&(Ue.pending=!1,yn.releaseMovement()),I?.(),C!==Bs&&C.ktx2Loader.dispose()}},(Xe.has("interior")||ut&&Xe.has("scroll"))&&Ue.load();let c=()=>{--l1===0&&vn.useWorkers?.(0),_i&&_i.dispose()},m=async()=>{let l=I=>to({type:"stage",stage:"warming",frac:I}),E;for(let I=0;I<2;I++)try{l(.035),E=await(Cc||(Is||Hg()).then(C=>lg(C,Ni)));break}catch(C){console.warn("meadow load",C),await Promise.allSettled([l0(vg),l0(xg)])}finally{Cc=Is=null}if(c(),!E){l2("The meadow could not load.");return}{l(.09);let I=E.scene;E=null,I.userData.terrainProfile!==Cs.version&&console.warn("meadow: terrain profile "+I.userData.terrainProfile+" vs the core's "+Cs.version);let C=[];I.traverse(S=>{S.isMesh&&C.push(S)});for(let S of C)await On(),await A(S);if(l(.19),Lt&&Lt.clearMeadow(I,_A),zr(I,new Set),fn.length&&!Xe.has("capture")){I.updateMatrixWorld(!0);let S=fn[0].mesh,M=[...LA(),C1.material(S.material)].filter(Q=>Q!==S.material).map(Q=>qA(S,Q));await tl(Ve,He,Pe,I,M,"meadow",null,Q=>l(.19+.19*Q)).catch(Q=>console.warn("meadow staging",Q))}Pe.add(I),Qo.push(I),Je.meadowReady=performance.now(),ou().then(S=>{S&&console.info(`cache: ${S} old world file${S>1?"s":""} removed`)})}};{let l=null,E=null;if(o.traverse(C=>{C.isMesh&&C.userData.treeBark&&(l=C),C.isMesh&&C.userData.treeCards&&(E=C)}),E&&pa){let C=dd(E.geometry,"_leaf_seed");Qs.attach(E,S=>C.getX(S),!0)}l&&pa&&(l.userData.lod={near:l.geometry.index,far:pa.far,on:"near"},Oa.add(l));let I=l&&await Iy;if(I&&(await vn.ready,ig=gd(l,pd(vn,I),ze)),l&&!l.castShadow){let C=Iu(l.geometry.attributes.position,[31.38,md+.5,-3.01],10.5);C&&(Pe.add(C),an.push(C))}}Je.twigs=performance.now(),await va();let g=rd(o,me);if(g){if(go.has("warp"))for(let l of g.spots)l.add(Sy(l,Ic));Fc.setRoof(g.spots,g.yaw)}o.traverse(l=>{l.isMesh&&l.material?.name===me.materials.chimneyFlue&&l.material.color.setHex(1971729)});{let l=o.getObjectByName(me.nodes.house),E=null;if(o.traverse(I=>{I.isMesh&&I.material?.name===me.materials.doorStep&&(E=I)}),l){l.updateWorldMatrix(!0,!1);let I,C,S=[];l.traverse(N=>{N.material?.name?.startsWith(me.prefixes.houseWindow)&&N.geometry.attributes.position.count===4&&S.push(N),N.material?.name===me.materials.houseRearDoor&&(I=N),N.material?.name===me.materials.housePaintRetint&&(C=N)}),Um(o,me,l);let M=uu(),Q=bc=du(),z=new Qr().setFromMatrix4(l.matrixWorld).invert();for(let N of[M,Q])P0(N.material,Rt,gt,Co,Jt,null,N===Q),N.userData.houseWarp=!0,N.castShadow=!0,N.userData.keepPainted=!0,l.add(N),Oa.add(N);M.geometry.boundingSphere.radius+=.09,M.customDepthMaterial=new zs({depthPacking:Ts,side:nt});for(let N of[M.material,M.customDepthMaterial])ah(N,no,fo.t,z);em(Ve,I,N=>tn(N,Rt,gt,Jt),C,l,S),l.traverse(N=>{if(N.userData.doorHardware===void 0)return;$0(N.geometry);let{broad:V}=N.userData,H=N.geometry.index?.array;delete N.userData.broad,V&&H&&Dc&&(N.userData.lod={near:N.geometry.index,far:null,on:"near",fine:[{error:.004,index:new Ie(Uint16Array.from(V,q=>H[q]),1)}]},Dc.add(N))});let{w:T,d:k}=Hn,D=l.localToWorld(new oe(Hn.x,0,Hn.z)),R=new oe(1,0,0).transformDirection(l.matrixWorld),L=new oe(0,0,1).transformDirection(l.matrixWorld),P=new De(R.x,R.z).normalize();gn.c.value.set(D.x,D.z,P.x,P.y),gn.half.value.set(T/2+.06,k/2+.06),xo&&(xo.uniforms.uStoneFrame.value.copy(gn.c.value),xo.uniforms.uStoneHalf.value.set(T/2,k/2));let W=l.localToWorld(new oe((vt.x[0]+vt.x[1])/2,0,(vt.z[0]+vt.z[1])/2));if(gn.hc.value.set(W.x,W.z,P.x,P.y),gn.hh.value.set((vt.x[1]-vt.x[0])/2-.42,(vt.z[1]-vt.z[0])/2-.42),xo&&(xo.uniforms.uHomeFrame.value.copy(gn.hc.value),xo.uniforms.uHomeHalf.value.copy(gn.hh.value)),E){E.updateWorldMatrix(!0,!1);let N=E.geometry.index?E.geometry.toNonIndexed():E.geometry.clone(),V=l.matrixWorld.clone().invert().multiply(E.matrixWorld),H=N.attributes.position,q=new oe,J=new oe,X=[],ne=-1e9,K=1e9;for(let F=0;F<H.count;F+=3){if([0,1,2].every(O=>(q.fromBufferAttribute(H,F+O).applyMatrix4(V),rl.old(q.x,q.y,q.z))))continue;let $=0,te=0;for(let O=0;O<3;O++)q.fromBufferAttribute(H,F+O).applyMatrix4(V),$+=q.x/3,te+=q.z/3;if(!($>1.3&&$<3.16&&te>.62&&te<1.56)){X.push(F);continue}for(let O=0;O<3;O++)J.fromBufferAttribute(H,F+O).applyMatrix4(E.matrixWorld),ne=Math.max(ne,J.y),K=Math.min(K,J.y)}if(ne>-1e8){let F=new et;for(let[U,G]of Object.entries(N.attributes)){let re=new G.array.constructor(X.length*3*G.itemSize);X.forEach((ie,ae)=>re.set(G.array.subarray(ie*G.itemSize,(ie+3)*G.itemSize),ae*3*G.itemSize)),F.setAttribute(U,new Ie(re,G.itemSize,G.normalized))}E.geometry.dispose(),E.geometry=F,K-=.23;let $=ne-K,te=th(T,$,k);te.applyMatrix4(new je().makeBasis(R,new oe(0,1,0),L).setPosition(D.x,K+$/2,D.z)),te.applyMatrix4(E.matrixWorld.clone().invert());let j=E.material.clone();P0(j,Rt,gt,Co,Jt),oh(j);let O=new ke(te,j);O.name="IQ_door_step_stone",O.castShadow=E.castShadow,O.receiveShadow=E.receiveShadow,O.userData={...E.userData},O.position.copy(E.position),O.quaternion.copy(E.quaternion),O.scale.copy(E.scale),E.parent.add(O)}let _=Kn.find(F=>F.tint&&F.frame===me.materials.doorStep);if(_){let F=E.geometry.index?E.geometry.toNonIndexed():E.geometry,$=F.attributes.position,te=l.matrixWorld.clone().invert().multiply(E.matrixWorld),j=new oe,O=[],U=[];for(let G=0;G<$.count;G+=3){let re=0,ie=0,ae=0,fe=1e9;for(let ye=0;ye<3;ye++)j.fromBufferAttribute($,G+ye).applyMatrix4(te),re+=j.x/3,ie+=j.y/3,ae+=j.z/3,fe=Math.min(fe,j.y);(re>_.x[0]-.08&&re<_.x[1]+.08&&ae>_.hinge[1]-.105&&ae<_.hinge[1]+.035&&fe>_.y[0]-.025&&ie>_.y[0]+.01?U:O).push(G)}if(U.length){let G=Ae=>{let ye=new et;for(let[we,ve]of Object.entries(F.attributes)){let Ce=new ve.array.constructor(Ae.length*3*ve.itemSize);Ae.forEach((Ee,ce)=>Ce.set(ve.array.subarray(Ee*ve.itemSize,(Ee+3)*ve.itemSize),ce*3*ve.itemSize)),ye.setAttribute(we,new Ie(Ce,ve.itemSize,ve.normalized))}return ye},re=G(O),ie=G(U);for(let Ae of[re,ie])Ae.computeBoundingSphere(),Ae.computeBoundingBox();F!==E.geometry&&F.dispose(),E.geometry.dispose(),E.geometry=re;let ae=E.material.clone();ae.onBeforeCompile=E.material.onBeforeCompile,ae.customProgramCacheKey=E.material.customProgramCacheKey,ae.color.multiply(new tt(..._.tint)),ae.name=E.material.name+"_frame";let fe=new ke(ie,ae);fe.name="IQ_rear_door_frame",fe.castShadow=E.castShadow,fe.receiveShadow=E.receiveShadow,fe.userData={...E.userData},fe.position.copy(E.position),fe.quaternion.copy(E.quaternion),fe.scale.copy(E.scale),E.parent.add(fe),$0(ie)}}$0(E.geometry)}}}console.info("shadow-audit-v166 "+JSON.stringify(Es.map(l=>({name:l.name,...l.userData.shadowRole,movingDepth:!!l.customDepthMaterial}))));{let l=o.getObjectByName(me.nodes.island),E=new lt().setFromObject(l||o);no.init(E)}if(window.S=Pe,window.RENDERER=He,window.CAM=_e,window.CTRL=g1,window.PHYS={Wind:Li,Grass:no,Tree:ro,Cloth:wt,Part:Lc},Og(!0),Je.halve0=performance.now(),ze){let l=[];ol(Pe,E=>l.push(E),Er);for(let E of l)i0(E,1024)&&await On()}Je.halve=performance.now();let B=Gn&&Gn.length?Jp(Pe,Gn):[],y=vr&&vr.length?$p(vr):null,x=l=>!!l.material?.name?.includes(me.substrings.bark),b=l=>!!l.userData.sashRanges||(l.name===me.nodes.island||l.parent?.name===me.nodes.island)&&!l.userData.lod?.far||!!l.geometry.attributes._leaf_pivot||!!l.geometry.attributes._root3q||l===wt.mesh||l===wt.pending;if(ga&&ya&&!Xe.has("fulldetail")){ki=Xf($f(Pe,1500,b));for(let{o:l}of ki)(x(l)||l.name===me.nodes.island||l.parent?.name===me.nodes.island)&&(l.userData.keepThin=0)}s1=NA(Es,me),i1=[...s1,...Di.flatMap(l=>l.meshes).map(l=>({mesh:l,drift:.95}))],bc&&(bc.geometry.computeBoundingBox(),i1.push({mesh:bc,drift:.35}));{let l=o.getObjectByName(me.nodes.house);l&&(l.updateWorldMatrix(!0,!1),zi=Ns(l.matrixWorld))}Pe.traverse(l=>{let E=yi(l,me);E&&vo.add(l,E)});let w=zr(Pe,new Set([(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry,...B.map(l=>l.geometry)]));if(console.info(`memory: ${(w/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Je.release=performance.now(),go.has("warp")){let l=Ic,E={uHB0:{value:l.min.clone()},uHB1:{value:l.max.clone()}},I=S=>{Object.assign(S.uniforms,E);let M=/uniform mat4 uShMatrix/.test(S.vertexShader)&&/vShCoord\s*=/.test(S.vertexShader);S.vertexShader=`uniform vec3 uHB0, uHB1;
`+S.vertexShader.replace("#include <project_vertex>",`
          { vec3 w = (modelMatrix * vec4(transformed, 1.0)).xyz;
            vec2 c = vec2(-1.750, -4.387);
            vec2 A = vec2(.6436, -.7654), Bv = vec2(-.7654, -.6436);
            float la = dot(w.xz - c, A), lb = dot(w.xz - c, Bv);
            float hA = 6.87, hB = 4.63;
            float H = uHB1.y - uHB0.y, h = clamp((w.y - uHB0.y) / H, 0., 1.);
            float u = la / hA, v = lb / hB;
            vec3 d = vec3(0.);
            d.y -= .16 * (1. - u * u) * smoothstep(.45, 1., h);
            d.y += .045 * sin(u * 5.1 + 1.3) * smoothstep(.40, .62, h);
            vec2 out2 = Bv * clamp(v, -1.2, 1.2) * (.055 * h * (.6 + .4 * sin(u * 2.3 + .7)))
                      + A * clamp(u, -1.2, 1.2) * (.040 * h * (.6 + .4 * sin(v * 2.9 + 2.1)));
            d.xz += out2 + .018 * vec2(sin(w.y * 1.7 + la * .9), sin(w.y * 1.3 + lb * 1.1)) * h;
            transformed += inverse(mat3(modelMatrix)) * d;${M?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},C=S=>{if(S.userData.warped)return;S.userData.warped=!0;let M=S.onBeforeCompile,Q=S.customProgramCacheKey.bind(S);S.onBeforeCompile=(z,T)=>{M&&M(z,T),I(z)},S.customProgramCacheKey=()=>Q()+"-warp",S.needsUpdate=!0};Pe.traverse(S=>{if(!(!S.isMesh||!S.userData.houseWarp)){for(let M of Array.isArray(S.material)?S.material:[S.material])C(M);S.castShadow&&(S.customDepthMaterial?C(S.customDepthMaterial):(S.customDepthMaterial=new zs({depthPacking:Ts}),C(S.customDepthMaterial),S.userData.shadowStatic=!0))}})}let v=ig;if(v&&(Pe.add(v),Qo.push(v),vo.add(v,1),Oa.add(v)),xo&&go.has("grass")){let l=Hh(qt,no,t,Lt?.footprint,br.island);tn(l.material,Rt,gt,Jt,{leafy:!0}),Pe.add(l),Qo.push(l),vo.add(l,yi(l,me));{let C=Ph(qt,no,(S,M,Q)=>cr(S,M,t,Lt?.footprint)<Q,ze);tn(C.material,Rt,gt,Jt,{turf:!0}),Pe.add(C),Qo.push(C),vo.add(C,.2),an.push(C)}if(Xe.get("turf")!=="0"){let C=xo.uniforms.uGroundBox.value;bs=I2(ze?"phone":"desk",{...xo.uniforms,...Lc.uniforms,uGardenBrush:wo(),uTurfSun:Rt,uWt:fo.t,uWindMean:fo.spd,uGustDir:fo.gust,uGrassLean:no.uLean,uGrassFlut:no.uFlut,uGrassTex:no.uTex,uGrassMin:no.uMin,uGrassSize:no.uSize,uShMatrix:gt.matrix,uShMap:gt.map,uShSize:gt.size,uShOn:gt.on,uShLite:gt.lite},B2(C,qt,(S,M)=>cr(S,M,t,Lt?.footprint)),C),Pe.add(bs.group),Qo.push(bs.group),ut&&(window.TURF=bs)}let E=t&&Wh(qt,no,t,ze,!0);E&&(tn(E.material,Rt,gt,Jt,{turf:!0}),Pe.add(E),Qo.push(E),kc.add(E),vo.add(E,yi(E,me)));let I=Lt&&Vh((C,S)=>Lt?.ground(C,S)??qt(C,S),no,ze);I&&(tn(I.material,Rt,gt,Jt,{turf:!0}),Pe.add(I),Qo.push(I),kc.add(I),vo.add(I,yi(I,me)),ze&&an.push(I));{let C=im(qt,Wa.level.value,(S,M,Q)=>cr(S,M,t,Lt?.footprint)<Q,ze,Lt?.SEAT);tn(C.material,Rt,gt,Jt),Pe.add(C),Qo.push(C),vo.add(C,.05),ze&&an.push(C)}{let C=ed(qt,{level:Wa.level,time:fo.t},ze);tn(C.material,Rt,gt,Jt,{leafy:!0}),Pe.add(C),Qo.push(C),C.userData.lod={near:C.geometry.index,far:new Ie(new C.geometry.index.array.constructor(0),1),on:"near"},Rc.add(C),an.push(C);let S=td(qt,{level:Wa.level},ze);S.userData.lod={near:S.geometry.index,far:C.userData.lod.far,on:"near"},Pe.add(S),Qo.push(S),Rc.add(S),an.push(S)}}(async()=>{to({type:"stage",stage:"warming"});let l=Promise.resolve(null);Lt&&(l=Lt.build().catch(k=>(console.error("station failed",k),null)));try{await m()}catch(k){console.error("meadow",k),ua("The meadow could not load.");return}let E=await l;Lt&&E&&(Oa.add(Lt.picnic),Oa.add(Lt.seat)),await va(),Oa.update(_e),kc.update(_e),Rc.update(_e);let I=jA(Ve,Pe,_e,{hides:zi?.from(_e.position)?(k,D)=>!D.userData.houseWarp&&zi.hides(k):null,boxes:k=>vo.boxesNow(k)});try{await Lo.prepare(Pe,_e,I.now,JA(He,Pe,wr.light))}catch(k){console.warn("compileAsync",k)}Je.compiled=performance.now();let C=[];if(ol(Pe,k=>{!k.isDataTexture&&!k.isVideoTexture&&!k.isCubeTexture&&k.version&&k.image?.width&&k.image?.height&&k.image.complete!==!1&&C.push(k)}),await KA(He,C,k=>to({type:"stage",stage:"warming",frac:.415+.15*k})),Je.uploaded=performance.now(),Je.programs=await $A(He,va),Je.bindings=performance.now(),!Xe.has("capture")){let k=d.filter(D=>D.visible&&!D.isSkinnedMesh&&!D.geometry.userData.dynamic&&!Array.isArray(D.material)&&D.geometry.attributes.position?.count>=16e3);if(k.length){let D=R=>to({type:"stage",stage:"warming",frac:.565+.185*R});await tl(Ve,He,Pe,new Vt,k,"island",null,D).catch(R=>console.warn("island staging",R))}}Je.staged=performance.now(),to({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(k=>requestAnimationFrame(k));let S=performance.now();S1(),Je.warm=[Math.round(performance.now()-S)],to({type:"stage",stage:"warming",frac:.94});let M=YA(He.getContext());if(wt.pending){let k=wt.pending;await wt.prepare(k,va),wt.pending=null;let D=Bu(L=>tn(L,Rt,gt,Jt));if(await Lo.prepare(Pe,_e,[D]),Pe.add(D),Qo.push(D),Oa.add(D),ze&&(D.castShadow=!1,an.push(D)),!k.castShadow){let L=Cu(wt);L&&(Pe.add(L),an.push(L))}let R=k.userData.lodPending;if(R&&ga){k.userData.lodPending=null;for(let L of["near","far"])R[L]&&(R[L]=wt.line.thin(R[L]));k.userData.lod={near:R.near,far:R.far,on:"near"},k.geometry.setIndex(R.near),ga.add(k)}}await M,to({type:"stage",stage:"warming",frac:1}),await va(),Je.warmed=performance.now(),nl(Pe,He,Er),setTimeout(()=>nl(Pe,He,Er),15e3),Je.ready=performance.now(),setTimeout(()=>XA(He,I.later,k=>Lo.prepareOne(k,Pe,_e)).then(k=>{Je.allPrograms=[k,performance.now()]},k=>console.warn("later shaders",k)),250),!Xe.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let k=document.querySelector("meta[name=rooms]")?.getAttribute("content");k&&!Xe.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:k,fetchPriority:"low"}))},4e3),Lt&&E&&import("./host-ER3QXIZD.js").then(({createSeat:k})=>{ao=k({renderer:He,camera:_e,scene:Pe,station:Lt,sea:wn,pano:Un.panoTex,onChange:D=>{yr.setQuiet(D),D||(_e.fov=jo.fov0,_e.updateProjectionMatrix(),yn.releaseMovement(),yn.syncFromCamera())}}),ut&&(window.FISHSEAT=ao),ao&&Xe.get("fish")==="seat"&&ao.sit()}).catch(k=>console.warn("the fishing seat did not load",k)),Lt&&ut&&(window.STATION=Lt);let Q=(k,D)=>Math.round(Je[D]-Je[k]);console.info(`load: fetch ${Q("t0","fetched")} ms, parse ${Q("fetched","parsed")} ms, build ${Q("parsed","visited")} ms, finish ${Q("visited","ready")} ms (warm-up included)`),window.T_LOAD=Je;let z=document.getElementById("loading");if(z.style.opacity=0,setTimeout(()=>z.remove(),700),to({type:"ready"}),Pg.ready(),ga&&!Xe.has("fulldetail")&&Hm(Pe),Pc.ready(),ut&&Xe.get("off")){let k=new Set(Xe.get("off").split(","));if(k.has("post")&&Gg(!1),k.has("mirror")&&(pt.noMirror=!0),k.has("shadow")&&(He.shadowMap.enabled=!1),k.has("meadow"))for(let{mesh:D}of fn)D.visible=!1;k.has("tree")&&Pe.traverse(D=>{D.isMesh&&D.geometry.attributes._tree_id&&(D.visible=!1)}),k.has("water")&&wn&&(wn.visible=!1),console.info("off: "+[...k].join(", "))}if(Bs.loadAsync("./fish.glb?v="+d1).then(k=>{let D=null;k.scene.traverse(R=>{R.isMesh&&!D&&(D=R)}),D&&yr.leap.setModel(D)}).catch(k=>console.warn("fish.glb did not load; no fish leaps",k)),y){for(let k of y)vo.has(k.o)&&(k.corners=k.positions.slice());Je.lightenPending=!0,Zp(y,{workerUrl:new URL("./simplify-worker.js?v="+rn,import.meta.url).href,ratio:.04,error:.4,fine:{errors:yy,moving:vr.filter(k=>k.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||k===wt.mesh||k===wt.pending)}}).then(k=>{Je.mirrorFar=k;for(let D of y)D.o.userData.lod&&c1.add(D.o),D.corners&&(vo.levelsOf(D.o,D.corners),D.corners=null);console.info("mirror levels (desktop): "+k.map(D=>`${D[0]} ${D[1]} -> ${D[2]}`).join("; ")+` in ${k[0]?k[0][3]:0} ms`)},k=>console.warn("mirror levels failed; the mirror keeps every triangle",k)).finally(()=>{Je.lightenPending=!1})}let T=()=>{if(!ki)return;let k=$f(Pe,1500,R=>b(R)||ki.some(L=>L.o===R)).filter(R=>R.geometry.attributes.position.array),D=wt.mesh?.userData.lod?[wt.mesh]:[];eg([...ki,...Xf([...k,...D])],{workerUrl:new URL("./simplify-worker.js?v="+rn,import.meta.url).href,each:R=>{R.o.userData.lod.fine&&Dc.add(R.o),vo.has(R.o)&&vo.levelsOf(R.o,R.positions)}}).then(R=>{Je.eyeLevels=R,console.info("eye levels (phone): "+R.map(L=>L.join(" ")).join("; ")+` in ${R.ms} ms`)},R=>console.warn("no eye levels; the near ones stay",R))};if(Gn?.length||T(),Gn&&Gn.length){Je.lightenPending=!0;let k=(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry;Xp(Gn,B,{workerUrl:new URL("./simplify-worker.js?v="+rn,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([k])}).then(D=>{Je.lightened=D;for(let R of Gn)R.userData.lod&&(ga.add(R),vo.levelsOf(R));console.info("lightened (phone): "+D.map(R=>`${R[0]} ${R[1]} -> ${R[2]} near / ${R[3]} far tris`).join("; ")+` in ${D[0]?D[0][4]:0} ms`)},D=>{console.warn("lightening failed; the phone keeps every triangle",D),zr(Pe,new Set([(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry]))}).finally(()=>{Je.lightenPending=!1,Je.lighten=performance.now(),T()})}if(xn.readyAt||(xn.readyAt=performance.now()),ze){let k=new co,D=new je,R=new $t;wt.seen=()=>{let L=wt.mesh;return!L||L.castShadow||!L.visible?!!L&&L.castShadow:(L.geometry.boundingSphere||L.geometry.computeBoundingSphere(),R.copy(L.geometry.boundingSphere).applyMatrix4(L.matrixWorld),R.radius+=1,D.multiplyMatrices(_e.projectionMatrix,_e.matrixWorldInverse),k.setFromProjectionMatrix(D),k.intersectsSphere(R))}}Xe.get("tier")==="phone"&&bn.wholeLadder()})()},e=>{l0(n1),console.error("island_world.glb failed to parse",e),ua("The island could not load.")});var Ng=!0,Lo=hp({renderer:He,samples:ut&&+Xe.get("msaa")||(ze&&!m1?4:2),halfKuwahara:!1});wg=!0;VA(Lo.target);ut&&(window.POST=Lo);var Pg=lp({renderer:He,scene:Pe,extraTextures:Er,build:rn,overlay:Xe.has("stats"),tier:()=>({memory:ze,touch:document.body.classList.contains("touch"),applied:xn.applied,ladderOn:xn.on}),load:()=>Je,targets:()=>{let e=He.domElement,o=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(o.push(...Lo.targets()),wn){let n=wn.getRenderTarget();o.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return wr.light&&wr.light.shadow.map&&o.push({name:"shadow",w:wr.light.shadow.mapSize.x,h:wr.light.shadow.mapSize.y,bpp:8}),_c.cache&&o.push({name:"shadow cache",w:_c.cache.width,h:_c.cache.height,bpp:8}),o}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(fo.on=!1);Qg();function Gg(e){Ng=e}var{SUN:wr,placeSun:Fy,setLiveLight:Og,updateShadowMapSize:Hy,updateShadowUniforms:Ny}=Ip({scene:Pe,oilSun:Rt,plasterLive:Jt,visibleSunOn:p1,shadow:gt,knobs:pt}),_c=Cp({renderer:He,light:wr.light,knobs:pt});ut&&(window.SHADOW_CACHE=_c);{let e=He.shadowMap,o=e.render,n=ro,t=new De,r=n.uBranch.value.map(()=>new De);e.render=function(...a){if(!(ze&&pt.shadowHold&&pt.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return o.apply(this,a);let s=n.uFlutter.value,A=[yt.heave.value,yt.roll.value,yt.pitch.value];t.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((h,d)=>{r[d].copy(h),h.set(0,0)}),n.uFlutter.value=0,yt.heave.value=yt.roll.value=yt.pitch.value=0;try{return o.apply(this,a)}finally{n.uTrunk.value.copy(t),n.uBranch.value.forEach((h,d)=>h.copy(r[d])),n.uFlutter.value=s,[yt.heave.value,yt.roll.value,yt.pitch.value]=A}}}if(ut){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:oe,MathUtils:kt,camera:_e,FLY:jo,setCamMode:Mg,restoreHero:y1,LOOKAT:x1,HOME_DROP:Bg,postMat:Lo.material,Wind:Li,WIND:fo,placeSun:Fy,HORIZON:Sg,applyHorizon:v1,COLLIDE:Wn,groundY:qt,windowVariants:K0,TERRAIN_PROFILE:Cs,setPainterly:Gg,setLiveLight:Og,VISIBLE_SUN:Gc,BUILD:rn})}var Py=document.getElementById("fps"),e1=0,t1=performance.now(),xr=performance.now(),gr=0,Ti=0,ws=wa;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{xr=performance.now()},{passive:!0});var fg=0,Sc=performance.now(),o1=new oe;function Wg(){if(!Ue.door||Ue.state==="ready"||Ue.pending||Xe.has("nohouse"))return;_e.getWorldDirection(o1);let e=!1;for(let o of Ue.doors){let n=o.x-_e.position.x,t=o.z-_e.position.z,r=Math.hypot(n,t);r>30||Math.abs(_e.position.y-o.y)>3||(Ue.state==="idle"&&r<20&&Ue.prefetch(),r<4.5&&n*o1.x+t*o1.z>.35*r&&(e=!0))}Ue.byDoor=e,e?Ka().show(Ue.state==="failed"?"try again":vA.in,()=>{jo.on||Mg("fly"),yn.releaseMovement(),Ue.pending=!0,Ka().show("0%",null),Ue.state==="failed"&&(Ue.state="idle"),Ue.load()}):Ka().hide()}var Mc=ZA(He.getContext()),Ag={position:new oe,rotation:new Xt,projection:new je,w:0,h:0,remember(){this.position.copy(_e.position),this.rotation.copy(_e.quaternion),this.projection.copy(_e.projectionMatrix),this.w=He.domElement.width,this.h=He.domElement.height},unchanged(){return this.w===He.domElement.width&&this.h===He.domElement.height&&this.position.distanceToSquared(_e.position)<1e-8&&1-Math.abs(this.rotation.dot(_e.quaternion))<1e-10&&this.projection.equals(_e.projectionMatrix)}};He.setAnimationLoop(e=>{if(!Je.ready)return;let o=window.SCROLL;if(o?.busy&&(xr=performance.now(),o.inside)){Ti=gr=0,Sc=xr,o.frame(e);return}let n=Mc.ready(),t=performance.now(),r=Ue.pending&&Ue.state==="loading";if(r&&(Ka().show(Math.min(99,Math.round(100*Ue.progress))+"%",null),(!n||!bn.resizePending)&&Ag.unchanged()&&(Mc.slow||Ue.view?.covered(_e)))){Ti=gr=0,Sc=t;return}(yn.active()||Ss?.busy)&&(xr=t);let a=!(ao&&ao.busy)&&t-xr>(ws?2e4:2e3),s=pt.dragFps!==!1&&t-xr<400,h=a&&window.HOUSE_WALK?.cat?.inAction()?ws?1e3/30:1e3/60:ws?1e3/20:1e3/30,d=r?1e3/12:a?h:ws&&!s?1e3/30:0;if(ut&&(window.__rest={idle:a,minInterval:d,sinceInput:Math.round(t-xr),touch:ws}),e>0||(e=t),d||(gr=0),d){if(e<gr-4)return;gr=e-gr>d?e+d:gr+d}let p=performance.now(),f=Ti?e-Ti:p-Sc;Ti=e;let i=f/1e3,u=Math.min(i,a?1/15:1/30),c=Math.min(i,.1);xn.on&&xn.readyAt&&p-xn.readyAt>3e3&&!a&&!r&&bn.tierStep(f,p,ws?40:20),xn.readyAt&&Pg.frame(f),Sc=p,fo.on&&(fg+=u,Li.step(u),no.step(u),ro.step(u),wt.step(u)),fo.t.value=fg,Un.update(c),yr.update(c),Fc.update(c),n&&Ug(),ao&&ao.busy?ao.tick(c):(jo.on?kg(c):Tg(c),Wg(),En.tick(c)),Ss?.tick(c),Lc.update(_e.position,p/1e3),p-t1>=500&&(Py.textContent=`${Math.round(e1*1e3/(p-t1))} fps \xB7 wind ${Li.U.toFixed(1)} m/s`,e1=0,t1=p),!jo.on&&!(ao&&ao.busy)&&(g1.update(),Rg(null)),ao&&ao.near(_e.position),n&&(e1++,S1(e),o?.busy&&o.after(u),Ue.state==="loading"||Ue.state==="idle"&&Ue.byDoor?(Ag.remember(),Mc.submitted()):Mc.clear())});var Qc=!0,ug=-1,dg=0,u1=0;function Ug(){bn.resizeForFrame()&&(_e.aspect=innerWidth/innerHeight,jo.fov0=Cg(_e.aspect),ao?.busy||(_e.fov=jo.fov0),v1(),En.refit())}function S1(e=performance.now()){bn.resizePending&&Ug(),window.HOUSE_WALK?.cat?.advance(e),u1++;let o=.5*He.domElement.height*Math.abs(_e.projectionMatrix.elements[5]),n=Qs.update(Math.hypot(_e.position.x-ro.cx,_e.position.z-ro.cz),o);if(Qs.main(),ze){Tc.update(_e);let A=ga.update(_e),h=performance.now();(pt.shadowHold&&pt.shadowEveryFrame!==!0?A||Math.abs(n-ug)>.05||h-dg>4e3:pt.shadowEveryFrame!==!1||(u1&1)===1)&&(Qc=!0,ug=n,dg=h),He.shadowMap.autoUpdate=!1,He.shadowMap.needsUpdate=Qc,Qc=!1}Oa.update(_e)&&(Qc=!0),pt.eyeLevel!==!1&&(c1||Dc)?.eye(_e,o,pt.eyePx),kc.update(_e),Rc.update(_e);for(let A of Di)A.update(_e);Ms&&Ms.updateCamera(_e,Wa.level,ao?.busy,ao&&Lt.SEAT),Hy(),Ny(),Mm(fo.t.value),Nc.value=pt.lodOff?0:1,pt.mirrorKeep!==void 0&&(I1.value=pt.mirrorKeep),el(_e,1,Nc.value>=.5,pt.lodRangeOff),C1.update(_e),bs?.update(_e,He);let t=window.HOUSE_WALK,r=(t?t.byClosedWall:Ue.byDoor)&&pt.doorView!==!1&&Ue.view,a=pt.roomView!==!1&&t?.windows,s=ao?.seated&&!ze&&He.shadowMap.autoUpdate&&pt.bankShadows!==!1&&Sp(_e,Rt.value,ro);try{if(s)for(let h of A1)h.castShadow&&(Zf.push(h),h.castShadow=!1);let A=pt.sightLines===!1?null:s1;r&&r.begin(_e,wn,fn,Di,A),a&&a.begin(_e,t.doors,He.shadowMap,Qo,wn,fn,Di,pt.roomInMirror?null:an,pt.roomRanges!==!1,A,Ue.view,pt.storeys!==!1?t.storeys:null),pt.turfCut!==!1&&bs?.cut(Eg(_e)),Ng?Lo.render(Pe,_e,pt):He.render(Pe,_e)}finally{for(;Zf.length;)Zf.pop().castShadow=!0;my(),a&&a.end(),r&&r.end()}}window.RENDER_ONCE=S1;ut&&(window.BODIES=vo);window.STEP=e=>{jo.on?kg(e):Tg(e),Wg()};window.HOUSE=Ue;hg();
