import{a as EA,b as bA,c as BA,e as IA}from"./chunk-QPTNKHJF.js";import{$ as qA,A as Zc,B as o0,C as kA,D as TA,E as n0,F as DA,G as zA,H as _A,I as el,J as LA,K as FA,L as HA,M as r0,P as NA,T as PA,U as GA,V as OA,X as WA,Z as UA,a as Kn,b as vt,ba as tl,c as gA,ca as VA,d as Kr,da as KA,ea as YA,fa as jA,g as pe,ga as JA,h as At,ha as XA,i as Ls,ia as $A,j as vA,ka as Da,l as Mn,la as ol,ma as a0,n as Qn,na as nl,o as wo,oa as ZA,p as Br,pa as eu,q as ho,qa as s0,ra as tu,sa as i0,t as $i,u as Cr,v as ka,w as Ta,x as t0,y as ln,z as $c}from"./chunk-KFGW4PWZ.js";import{a as Ir,b as xA,c as Zi,d as yA,e as wA}from"./chunk-2Q4SOL5D.js";import{a as e0,b as Jc,c as CA,d as Xc,e as SA,f as MA,g as QA,h as RA}from"./chunk-4DLCSN63.js";import{$a as sA,A as F1,Aa as Ye,B as Vr,Ba as et,C as Ho,Ca as Re,D as No,Db as uA,E as Ca,Ea as eA,Eb as Ji,F as Cn,Fa as Tt,Fb as dA,G as H1,Ga as Ui,Gb as hA,H as N1,Ha as qi,I as P1,Ia as co,J as G1,Ja as Sn,Jb as mA,K as O1,L as W1,La as tA,Lb as Xi,M as U1,Ma as Vi,N as q1,Na as zs,O as Wc,Oa as Vt,Ob as Yc,P as V1,Pa as oA,Pb as pA,Qa as nA,Qb as jc,Ra,Rb as Ve,Sa as rA,Ta as Vn,V as Ts,W as Uc,X as ko,Xa as jo,Y as K1,Z as Y1,Za as aA,_ as j1,a as Ur,aa as Sa,ab as iA,b as qr,ba as qc,c as M1,ca as J1,d as Q1,da as kt,e as R1,ea as Te,eb as cA,fa as Ma,g as nt,gb as Vc,hb as lA,i as k1,ia as Bt,ib as fA,ja as br,jb as Ki,k as T1,ka as X1,kb as AA,la as Xt,m as D1,ma as Z,mb as Yi,na as lt,nb as _s,o as z1,oa as $t,ob as Kc,p as _1,pa as Wi,q as L1,qa as je,r as Gi,sa as Qa,sb as ji,t as qn,ta as tt,va as Ft,w as Ao,wa as Ds,xa as Ie,y as Oi,ya as $1,z as uo,za as Z1}from"./chunk-3QNOF7OI.js";import"./chunk-WOT6VMZA.js";function ou(e,o,n=!0){let t=e.geometry,a=t.attributes._flower_root,r=t.index;if(!a||!r)return null;let i=[],A=[],d=new Map,u=t.attributes.position,m=new Z;for(let B=0;B<r.count;B+=3){let y=r.getX(B),x=Math.floor(a.getX(y)/12)*128+Math.floor(a.getZ(y)/12),b=d.get(x);b||(b={box:new lt,indices:[],ordinal:[],far:[],starts:[]},d.set(x,b));let w=o?.get(y);if(w){for(let v=0;v<w.length;v+=3)A.push(B),b.starts.push(B);b.far.push(...w),i.push(...w)}b.ordinal.push(B);for(let v=B;v<B+3;v++){let l=r.getX(v);b.box.expandByPoint(m.fromBufferAttribute(u,l)),b.indices.push(l)}}if(d.size<2)return null;let f=i.length?Uint32Array.from(A):null;f&&t.setIndex(new Ie(new r.array.constructor(i),1));let s=e.matrixWorld.getMaxScaleOnAxis(),h=[];for(let[B,y]of d){let x=new et;for(let[I,C]of Object.entries(t.attributes))x.setAttribute(I,C);let b=y.indices.length,w=new r.array.constructor(b+y.far.length);w.set(y.indices),w.set(y.far,b),x.setIndex(new Ie(w,1)),x.setDrawRange(0,b),x.boundingBox=y.box,x.boundingSphere=y.box.getBoundingSphere(new $t);let v=y.box.clone().applyMatrix4(e.matrixWorld).getSize(m);x.boundingSphere.radius=(v.length()*.5+.52)/s;let l=new Re(x,e.material);l.name=e.name+"_field_"+B,l.position.copy(e.position),l.quaternion.copy(e.quaternion),l.scale.copy(e.scale),l.updateMatrix(),l.matrixAutoUpdate=!1,l.customDepthMaterial=e.customDepthMaterial,l.castShadow=e.castShadow,l.receiveShadow=e.receiveShadow,l.renderOrder=e.renderOrder,l.userData=e.userData,e.parent.add(l);let E=y.box.clone().applyMatrix4(e.matrixWorld);h.push({mesh:l,ordinal:Uint32Array.from(y.ordinal),offset:b,region:E,far:y.starts.length?Uint32Array.from(y.starts):null,small:!1})}t.boundingSphere||t.computeBoundingSphere();let c=t.boundingSphere.clone().applyMatrix4(e.matrixWorld);function p(B,y){let x=0,b=B.length;for(;x<b;){let w=x+b>>>1;B[w]<y?x=w+1:b=w}return x*3}function g(B){let y=n?t.drawRange.count:1/0,x=B.position.distanceTo(c.center)>c.radius+21;e.visible=x,x&&f&&t.setDrawRange(0,p(f,y));for(let b of h){let{mesh:w,ordinal:v,offset:l,region:E,far:I}=b;if(x){b.small=!!I,w.visible=!1;continue}b.small=I&&E.distanceToPoint(B.position)>(n?b.small?10:13:b.small?15:19);let C=p(b.small?I:v,y);w.geometry.setDrawRange(b.small?l:0,C),w.visible=C!==0}}return{meshes:h.map(B=>B.mesh),update:g}}var Fs=2*Math.PI,{sin:fn,cos:za}=Math,Yr=e=>e-Math.floor(e),_a=e=>Math.min(1,Math.max(0,e));function Vg(e){let o=atob(e),n=new Uint8Array(o.length);for(let r=0;r<o.length;r++)n[r]=o.charCodeAt(r);let t=new Float32Array(n.buffer),a=[];for(let r=0;r<t.length;r+=8)a.push({x:t[r],y:t[r+1],z:t[r+2],n:t[r+3],dx:t[r+4],h:t[r+5],dz:t[r+6],yellow:t[r+7]<0?void 0:t[r+7]>0});return a}async function nu(e,o){let n=e.geometry;if(!n.userData.plants)return!1;let t=new Map,a=Vg(n.userData.plants),r=new Z,i=e.matrixWorld.clone().invert(),A=a.length*86,d=new Float32Array(A*3),u=new Float32Array(A*3),m=new Uint16Array(A*2),f=new Uint16Array(A),s=new Uint8Array(A),h=new Uint8Array(A),c=new Uint8Array(A),p=new Uint32Array(a.length*3*80),g=0,B=0,y=0;function x(w,v,l){p[B++]=w,p[B++]=v,p[B++]=l}for(let w of a){let oe=function(ye,qe,Ce,Fe,X,ge,Be,Oe){let ke=g++;return r.set(ye,qe,Ce).applyMatrix4(i),d[ke*3]=r.x,d[ke*3+1]=r.y,d[ke*3+2]=r.z,u[ke*3]=v,u[ke*3+1]=l,u[ke*3+2]=E,m[2*ke]=Math.round(65535*_a(ge)),m[2*ke+1]=Math.round(65535*_a(Be)),f[ke]=Math.round(65535*_a(Fe)),s[ke]=X,c[ke]=L,h[ke]=Math.round(255*_a(Oe/1.5)),ke},Y=function(ye,qe,Ce,Fe,X){let ge=oe(ye,qe,Ce,Fe,0,0,X,.74);oe(ye,qe,Ce,Fe,0,1,X,1.08),K>=0&&(x(K,K+1,ge),x(ge,K+1,ge+1)),(X===0||X===.61||X===.95||X===1)&&J.push(ge),K=ge},fe=function(ye,qe,Ce,Fe,X,ge,Be,Oe){let ke=za(ye),dt=fn(ye),rt=qe*ke-Ce*dt,Ct=qe*dt+Ce*ke,ht=rt*ie+Fe*re;return oe(q+P*(Q*ht-z*Ct),N+P*(Fe*ie-rt*re),W+P*(z*ht+Q*Ct),1,X,ge,Be,Oe)};y&&!(y%32)&&await o(),y++;let{x:v,y:l,z:E}=w,I=Yr(fn(21.92*v+43.17*E)*31415.926),C=Yr(I*23.47),S=Yr(I*137.16),M=Yr(I*317.13)*Fs,Q=za(M),z=fn(M),T=fn(1.13*v+.62*E)*fn(.84*E-.45*v),R=I<.1+.15*Math.max(0,T)?3:I>.96+.1*Math.min(0,T)?4:w.yellow??C>.5?2:1,D=R===4,k=R===2,_=R===3,G=w.n&&w.h/w.n>.13&&w.h/w.n<.65,F=(G?w.h/w.n:.32+.1*C)*(.96+.28*(S-.42)+.068*T+(D?.19:k?-.04:_?-.08:0)),P=(.046+.018*C)*_a(F*3.8+.14)*(D?.66:_?.77:k?.87:1),L=Math.round(255*_a(F*2.45)),O=G?Math.min(.76,.57*F/Math.max(.001,Math.hypot(w.dx,w.dz)/w.n)):0,U=G?w.dx*O/w.n:.07*Q,V=G?w.dz*O/w.n:.07*z,ee=(D?.07:.022)+.012*C,q=v+U+Q*ee,N=l+F,W=E+V+z*ee,ne=g,te=[],J=[];t.set(ne,te);let K=-1;for(let ye of[0,.32,.61,.82]){let qe=ye*ye,Ce=ye*(1.16-.16*ye),Fe=D?.028*qe:ee*qe,X=v+U*Ce+Q*Fe,ge=l+ye*F,Be=E+V*Ce+z*Fe;if(Y(X,ge,Be,qe,ye),ye===0||ye>.7)continue;let Oe=M+(ye<.5?2.56:-.42)+S*.8,ke=za(Oe),dt=fn(Oe),rt=(ye<.5?.096:.072)*(.71+.49*C),Ct=(de,Ze,j,$)=>oe(X+(ke*de-dt*Ze)*rt,ge+j*rt,Be+(dt*de+ke*Ze)*rt,qe,6,.5+Ze*1.98,de,$),ht=Ct(0,0,0,.67),it=Ct(.51,-.24,.37,.87),St=Ct(.52,0,.31,1.18),Pt=Ct(.55,.22,.4,.74),so=Ct(1,0,.73+S*.19,1.21);te.push(ht,it,so,ht,so,Pt),x(ht,it,St),x(ht,St,Pt),x(it,so,St),x(St,so,Pt)}D&&(Y(q-.073*Q,N+.002,W-.073*z,.86,.91),Y(q-.046*Q,N+.026,W-.046*z,.96,.95),Y(q-.022*Q,N+.014,W-.022*z,.995,.98)),Y(q,N,W,1,1);for(let ye=1;ye<J.length;ye++){let qe=J[ye-1],Ce=J[ye];te.push(qe,qe+1,Ce,Ce,qe+1,Ce+1)}let se=D?1.85+.28*C:.108+.5*Yr(I*52.1),ie=za(se),re=fn(se),Ae=fe(0,0,0,-.145,7,.5,0,.68),we=g;for(let ye=0;ye<5;ye++)fe(ye*Fs/5,.306,0,.066,7,ye/4,1,.89+.19*fn(ye*3+M));for(let ye=0;ye<5;ye++)x(Ae,we+ye,we+(ye+1)%5);let Ee=D||k||_?5:8,ve=D?1.25:k?.71:_?.28:.31+.12*S,Qe=fe(0,0,0,0,R,.5,0,.73),be=[];for(let ye=0;ye<Ee;ye++){let qe=I*Fs+Fs*ye/Ee,Ce=.91+.167*Yr(I*27+9.13*ye),Fe=(_?.335:D?.548:k?.5:.271)*Ce,X=ve*(.77+.47*Yr(ye*4.31+17*I)),ge=.99+.161*za(qe+M-.45)+.103*fn(ye*71.3+I),Be=(it,St,Pt,so)=>fe(qe,it*Ce,St*Fe,Pt,R,.5+.5*St,it,so*ge),Oe=Be(.43,-.89,.39*X,.85),ke=Be(.45,.91,.42*X,.98),dt=Be(.748,-1,.8*X+.09,1.12),rt=Be(.787,.98,.82*X+.073,.96),Ct=Be(.96,-.491,X+.032,1.18),ht=Be(1,.4,.906*X,1.02);if(be.push(dt,ht),k||D){let it=Be(.591,0,.34*X,.81);x(Qe,Oe,it),x(Qe,it,ke),x(Oe,dt,it),x(dt,Ct,it),x(it,Ct,ht),x(it,ht,rt),x(it,rt,ke)}else x(Qe,Oe,ke),x(Oe,dt,Ct),x(Oe,Ct,ke),x(ke,Ct,ht),x(ke,ht,rt)}for(let ye=0;ye<be.length;ye++)te.push(Qe,be[ye],be[(ye+1)%be.length]);let ce=fe(0,0,0,0,5,.5,.5,.48),le=fe(0,0,0,D?.53:k?.302:.244,5,.5,.5,1.19),xe=g,ze=D?5:k?6:8,Le=D?.107:k?.163:.193+.022*C,Ge=D?.344:k?.192:.122;for(let ye=0;ye<ze;ye++){let qe=Fs*ye/ze;fe(qe,Le,0,Ge+.025*(ye%2),5,.5+.5*za(qe),.5+.5*fn(qe),.89+.137*fn(qe))}for(let ye=0;ye<ze;ye++){let qe=xe+ye,Ce=xe+(ye+1)%ze;x(le,qe,Ce),x(ce,Ce,qe)}}if(g>A||B>p.length)throw Error("Flower field exceeded its bounds");let b=(w,v,l,E=!1)=>n.setAttribute(w,new Ie(v.subarray(0,g*l),l,E));return b("position",d,3),b("_flower_root",u,3),b("uv",m,2,!0),b("_flower_flex",f,1,!0),b("flowerForm",s,1),b("flowerWind",c,1,!0),b("flowerTone",h,1,!0),n.deleteAttribute("normal"),n.setIndex(new Ie(g<=65535?Uint16Array.from(p.subarray(0,B)):p.subarray(0,B),1)),n.computeBoundingBox(),n.computeBoundingSphere(),t}var ru=`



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
`;var Kg=.35,Yg=.7,Hs={top:7.75,fall:.812,ridge:-3.52};function jg(e=0){let o=Kg+e,[n,t]=vt.x,[a,r]=vt.z,i=Math.SQRT1_2,A=Math.hypot(1,Hs.fall),d=[[1,0,0,t-o],[-1,0,0,-n-o],[0,0,1,r-o],[0,0,-1,-a-o],[0,-1,0,-.05]];for(let u of[1,-1])for(let m of[1,-1]){let f=u>0?t-o:n+o,s=m>0?r-o:a+o;d.push([u*i,0,m*i,i*(u*f+m*s-Yg)])}for(let u of[1,-1])d.push([0,1/A,u*Hs.fall/A,(Hs.top-1.3*e+u*Hs.fall*Hs.ridge)/A]);return d}var Jg=.55;function Ns(e,o=0){let n=o?null:Ns(e,Jg),t=new Ma().setFromMatrix4(e),a=new Z().setFromMatrixPosition(e),r=new Z,i=jg(o).map(([y,x,b,w])=>(r.set(y,x,b).applyMatrix3(t),[r.x,r.y,r.z,w+r.dot(a)])),A=i.length,d=new Float64Array(A),u=Float64Array.from(i.flat()),m=e.clone().invert(),f=0,s=0,h=0;function c(y){if(r.copy(y).applyMatrix4(m),r.x>vt.x[0]-.1&&r.x<vt.x[1]+.1&&r.z>vt.z[0]-.1&&r.z<vt.z[1]+.1)return!1;n?.from(y),f=y.x,s=y.y,h=y.z;for(let x=0;x<A;x++)d[x]=i[x][0]*f+i[x][1]*s+i[x][2]*h-i[x][3];return!0}function p(y,x,b){let w=0,v=1;for(let l=0,E=0;l<A;l++,E+=4){let I=d[l],C=u[E]*y+u[E+1]*x+u[E+2]*b-u[E+3];if(I>0){if(C>=0)return!1;let S=I/(I-C);S>w&&(w=S)}else if(C>0){let S=I/(I-C);S<v&&(v=S)}if(w>=v)return!1}return!0}function g({min:y,max:x}){if(!p((y.x+x.x)/2,(y.y+x.y)/2,(y.z+x.z)/2))return!1;for(let b=0;b<8;b++)if(!p(b&1?x.x:y.x,b&2?x.y:y.y,b&4?x.z:y.z))return!1;return!0}function B({min:y,max:x}){for(let b=0,w=0;b<A;b++,w+=4)if(d[b]>0&&u[w]*(u[w]>0?y.x:x.x)+u[w+1]*(u[w+1]>0?y.y:x.y)+u[w+2]*(u[w+2]>0?y.z:x.z)-u[w+3]>=0)return!0;return!1}return{from:c,hides:g,apart:B,through:p,solid:!0,self:n}}var{cos:c0,sin:La,abs:au,PI:Xg}=Math,Yn=-1.921;function su(e,o,n){function A(m,f,s,h,c,p,g=.004){let B=pe(...m),y=pe(...f).sub(B),x=y.length();y.normalize();let b=(au(y.y)>.92?pe(0,0,1):pe(0,1,0)).cross(y).normalize(),w=y.clone().cross(b),v=s/2,l=h/2,E=g,I=[[-v,-l+E],[-v+E,-l],[v-E,-l],[v,-l+E],[v,l-E],[v-E,l],[-v+E,l],[-v,l-E]],C=La(8*p)*.246,S=c0(7*p)*.726,M=(z,T)=>{let[R,D]=I[T%8],k=B.clone().addScaledVector(y,x*z).addScaledVector(b,R).addScaledVector(w,D),_=k.z<.798?.63:1,G=.53+.29*(1+D/l)+.18*au(R)/v+.06*c0(p);return o(k,c,_*G,x*(z-.5)+C,S+.73*D+.64*R,-42,p)},Q=e.mark().vertex;for(let z=0;z<8;z++)M(0,z),M(1,z);for(let z=0;z<8;z++){let T=Q+z*2,R=Q+(z+1)%8*2;e.face(T,R,T+1,R+1,!1),z>0&&z<7&&(e.face(Q,R,T,void 0,!1),e.face(Q+1,T+1,R+1,void 0,!1))}for(let z=0;z<16;z+=4){let T=Q+z,R=Q+(z+4)%16;e.farFace(T,R,T+1,R+1)}e.farFace(Q,Q+12,Q+4,Q+8),e.farFace(Q+1,Q+5,Q+13,Q+9)}function d(m,f,s,h){e.grid(3,8,(c,p)=>{let g=At*c,B=h*(1-.93*p*p*p),y=pe(m+B*c0(g),f+B*La(g),s+h*(1.71*p-1.56*p*p)-.001);o(y,p===1?5650464:p>0?13215074:5390387,.95+.31*La(g))},!1)}let u=Yn;for(let m of[-1,1]){let f=u+m*.322;A([f,.239,.746],[f,.436,.746],.049,.093,6571570,2),A([f,.386,.738],[f,.386,1.062],.062,.034,7557691,5),A([f,.267,.77],[f,.379,.997],.041,.036,7557691,6),d(f,.252,.793,.007)}A([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),A([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let m of[-1,1]){let f=u+m*.474;A([f,.497,.747],[f,.497,1.023],.036,.177,8476727,m+4),A([f,.59,.74],[f,.59,1.028],.058,.03,9727815,m+7)}A([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),A([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),A([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),A([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let m of[-1,1])for(let f of[.461,.536])d(u+m*.466,f,1.057,.006);e.grid(5,21,(m,f)=>{let s=.562+.008*La(Xg*f)+.004*La(27*m+4*f)+.003*c0(28*f+m),h=pe(u+(m-.5)*.932,s,1.026-.247*f);o(h,n(4732704,6309936,f),.64+.18*La(13*m+6*f),2*m-1,f,-85,0)},[3,2])}var{cos:ot,sin:Ne,abs:l0,PI:Eo}=Math,$g=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],rl=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],Zg=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function Fa(e,o,n,t){return a=>{let r=1-a;return e.clone().multiplyScalar(r*r*r).addScaledVector(o,3*r*r*a).addScaledVector(n,3*r*a*a).addScaledVector(t,a*a*a)}}function iu(e,o=[]){let n=[],t=new tt,a=new tt,r=[{vertex:0,near:0,far:0}],i=(x,b,w)=>t.set(x).lerp(a.set(b),w),A=pe(0,0,0),d=0,u=0;function m(x,b,w=1,v=0,l=0,E=0,I=0){let C=e.point(A.set(x.x+d,x.y-u,x.z),b,w);return n.push(Math.round(127*v),Math.round(127*l),E,Math.round(125*Ne(I*19.3))),C}function f(x,b,w,v,l){let E,I,C;e.grid(v,4,(S,M,Q)=>{if(!Q){E=x(M);let D=x(M+.001).sub(x(M-.001)).normalize();I=D.clone().cross(pe(1,0,.47)).normalize(),C=D.cross(I)}let z=At*S,T=b+(w-b)*M,R=E.clone().addScaledVector(I,T*ot(z)).addScaledVector(C,T*Ne(z));m(R,i(4608817,9349972,M),.86+.26*ot(z+.5),2*S-1,M,0,l)},[1,v>7?4:3])}function s(x,b,w,v,l,E,I=!1){let C=ot(b),S=Ne(b),M=.59*Ne(E*7),Q=Ne(E*3.4)>.26,z=I?Q?5276754:9675598:Q?7379288:10990417,T=I?4:w>.105?7:5,R=I?2:4;e.grid(T,R,(D,k)=>{let _=2*D-1,G=l0(_),H=Ne(Eo*(.005+.99*k)),F=.96+.046*Ne(k*27+E)+.043*Ne(k*35+_),P=I?1+.13*Ne(11*k+E)+.086*ot(7*k):1,L=v*P*H**(I?.62:.86)*(.54+.97*k)*_*F,O=k*w,U=.218*w*Ne(E*4)*k*k,V=M+.53*Ne(E*6+.7)*k+.128*Ne(7*k+E),ee=L*ot(V)+U,q=l*k+w*(.26*Ne(k*Eo*.97)-.095*k*k)+L*Ne(V)+v*H*(.163*G+.132*Ne(k*8+E)*_),N=x.clone().add(pe(C*O-S*ee,q,S*O+C*ee));N.z=Math.max(.818,N.z);let W=Q?1129520:1327920,oe=(.192+.73*k)*(.93+.15*Ne(E)),ne=.61+.28*k+.23*ot(b),te=(I?.98:1.06)*ne*(1-.22*_+.14*G+.09*Ne(k*7+E))*(.58+.51*Math.min(1,Math.max(0,(N.y-.54)*6.9)));m(N,i(W,z,oe),te,_,k,42,E)},[R,Math.ceil(T/2)])}function h(x,b,w){let[v,l,E,I,C,S,M,Q,z,T]=x,R=T>1,D=pe(Yn+v,l,E),k=pe(I,C,S).normalize(),_=pe(0,1,0).cross(k).normalize(),G=k.clone().cross(_),H=N=>_.clone().multiplyScalar(ot(N)).addScaledVector(G,Ne(N)),F=(N,W,oe)=>D.clone().addScaledVector(k,M*W).addScaledVector(H(N),M*oe),P=w*3.81,L=b.clone().lerp(D,.43).add(pe(.03*Ne(w),.024,-.019*ot(w*4))),O=Fa(b,L,F(0,-1.06,0),D);f(O,.0039,.0027,8,w);let U=Math.atan2(E-b.z,Yn+v-b.x);for(let N=0;N<(R?1:3);N++){let W=.229+N*.176+.026*Ne(w),oe=.096+.021*ot(w*7+N)-.017*N,ne=U+(N%2?1:-1)*(1.14+.45*ot(w+N));s(O(W),ne,oe,oe*(.298-.022*N),.034-.005*N+.022*ot(w*6+N),w+2.16*N)}for(let N=0;N<5;N++){let W=P+N*At/5,oe=H(W-Eo/2);e.grid(4,2,(ne,te)=>{let J=2*ne-1,K=-.195+.255*te+(R?.56*te*te:-.082*te*te),Y=.036+(R?.388:.516)*Ne(te*1.78),se=F(W,K,Y).addScaledVector(oe,M*.15*J*(.04+Ne(te*Eo)));m(se,i(3167288,9083457,te),ne===.5?1.14:.81,J,te,0,W)},!1)}let[V,ee,q]=$g[Q];for(let N=0;N<z;N++){let W=P+2.49*N,oe=P+N*At/z+.078*ot(W*6),ne=H(oe-Eo/2),te=H(oe),J=.973+.064*ot(W*3),K=(R?.317:Ne(Eo/z)*.99)*(.94+.14*Ne(W*7)),Y=T+.11*Ne(W*4)+.103*(N%2),se=.129*ot(W*5);e.grid(R?4:8,R?4:8,(ie,re)=>{let fe=2*ie-1,Ae=l0(fe),we=fe*fe,Ee=K*(.049+Ne(Eo*(.009+.958*re))**.59)*(.61+.798*re),ve=re*re*re,Qe=.045*(1-Ae)**3,be=.021*ot(fe*6+W)+.011*Ne(fe*14+W*4)-Qe,ce=.038+J*re+ve*(be-.044*we),le=.012+re*(.14+Y*re)+ve*(se+.063*Ne(fe*6+W)-.19)+we*Ee*(.33+.14*ot(W))+.119*Ee*fe*(Ne(W*8)+.61)+.011*re*Ne(9*fe+W*3);R&&(ce=.032+.38*Ne(2.55*re),le=.012+re*1.04-.079*ve*we);let xe=D.clone().addScaledVector(te,M*ce).addScaledVector(ne,M*Ee*fe).addScaledVector(k,M*le),ze=re<.5?i(V,ee,Math.min(1,2.3*re)):i(ee,q,2*re-1),Le=(.86+.052*re+.081*ot(oe))*(.96+.129*fe+.087*ot(2*Eo*fe+W)*re-.172*Ae**4);m(xe,ze,Le,fe,re,85,W)},R?[2,2]:[4,3])}if(R){e.grid(3,8,(N,W)=>{let oe=F(N*At,.788+.279*W,.245*ot(Eo*.5*W));m(oe,i(V,ee,W),.69+.26*W)},[2,3]);return}e.grid(4,12,(N,W)=>{let oe=N*At,ne=F(oe,.026+.172*Ne(Eo*.5*W),.186*ot(Eo*.5*W));m(ne,i(9782044,Q===0?16761134:16230950,W),.76+.42*W+.12*Ne(oe),2*N-1,W,127,P)},[3,2]);for(let N=0;N<15;N++){let W=P+N*At/15+.066*Ne(N*7),oe=.029+.008*ot(W*8),ne=F(W,.145+.044*Ne(W*7),.234+.035*ot(W*7+P)),te=F(W,.032,.14),J=H(W-Eo/2),K=ne.clone().addScaledVector(k,M*.034),Y=ne.clone().addScaledVector(k,-M*.034),se=m(te.clone().addScaledVector(J,-M*.013),11883814),ie=m(te.clone().addScaledVector(J,M*.013),11883814),re=m(ne.clone().addScaledVector(J,-M*.013),16766055),fe=m(ne.clone().addScaledVector(J,M*.013),16766055);e.face(se,ie,re,fe,!1);let Ae=m(K,16772225,1.34),we=m(Y,12938258),Ee=N%3===1?16759848:16765510;for(let ve=0;ve<4;ve++)m(ne.clone().addScaledVector(H(W+ve*Eo/2),oe*M),Ee,.98+.14*Ne(W+ve));for(let ve=0;ve<4;ve++){let Qe=we+1+ve,be=we+1+(ve+1)%4;e.face(Qe,be,Ae,void 0,!1),e.face(be,Qe,we,void 0,!1)}}}function c(x,b,w){let[v,l,E]=b,I=Math.atan2(E,v),C=pe(x.x+v,l,x.z+E),S=Fa(x,x.clone().add(pe(.065*v,.104,.017)),C.clone().add(pe(-.36*v,.027,-.26*E)),C);f(S,.004,.0021,5,w);for(let M=0;M<6;M++){let Q=M*2.4+w,z=M>>1,T=.387+.227*z+.037*(M%2),R=.113+.023*ot(Q)-.009*z,D=.052-.011*z+.038*Ne(4*Q),k=I+(M%2?1:-1)*(.765+.481*ot(Q)+.26*z)+.298*Ne(w);s(S(T),k,R,R*(.287+.059*ot(3*Q)),D,Q)}s(C,I+.132*Ne(w),.097+.028*Ne(w*8),.03,.016+.027*ot(w),w)}function p(x){for(let{x:w,z:v,seed:l,shoots:E,heads:I,buds:C}of x){r.push(e.mark());let S=pe(Yn+w,.541,v),M=Fa(S,pe(S.x,.584,v+.011),pe(S.x-.025*Ne(l),.617,v),pe(S.x+.025*ot(l),.655,v+.026));f(M,.0061,.0042,5,l);for(let Q=0;Q<E.length;Q++){let z=l+Q*.896,T=S.clone().add(pe(.043*ot(z*3),0,.048*Ne(z)));c(T,E[Q],z)}for(let Q=0;Q<C.length;Q++)h([...C[Q],5,1.18],M(.46+Q*.16),l+2.35+Q);for(let Q=0;Q<I.length;Q++)h(I[Q],M(.52+.148*Q),l+.91*Q)}for(let w=0;w<8;w++){let v=w*2.48+(x===rl?.9:1.8),l=pe(Yn-.397+.112*w,.548,.969+.019*Ne(v)),E=l.clone().add(pe(.026*ot(v),.097+.025*Ne(v*23),.051)),I=Fa(l,l.clone().add(pe(0,.059,.01)),E.clone().add(pe(.021,0,-.03)),E);f(I,.0029,.0023,4,v);for(let C=0;C<5;C++){let S=v+C*2.379;s(I(.641+.089*C),1.57+2.49*ot(S),.096+.022*Ne(S),.032,.017+.013*ot(S*3),S,!0)}}r.push(e.mark());let b=x===rl?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[w,v,l,E]of b){let I=pe(Yn+w,.548,.951),C=pe(I.x+.332*l,.623,1.094),S=Fa(I,I.clone().add(pe(.014,.151,.061)),C.clone().add(pe(-.005,.046,0)),C),M=pe(I.x+l,v,1.104+.021*ot(E)),Q=Fa(C,C.clone().add(pe(.017,.48*(v-.623),.021)),M.clone().add(pe(.035*Ne(E),.031,.013)),M);f(S,.003,.0026,6,E),f(Q,.0026,.0013,6,E);for(let T=0;T<3;T++){let R=E+2.4*T;s(S(.31+.189*T),1.57+Ne(R),.094+.019*Ne(R),.033,.006+.026*ot(R),R)}let z=Math.ceil((.66-v)*29);for(let T=0;T<=z;T++){let R=T/z,D=Q(R),k=E+3.71*T,_=(.054+.014*ot(k))*(1-.32*R),G=T===z?.21*Ne(k):(T%2?1:-1)*(.794+.35*Ne(k)),H=-.143+.63*ot(k*3);e.grid(5,4,(F,P)=>{let L=2*F-1,O=L*.413*_*Ne(Eo*(.005+.99*P))**.66*(1.36-.767*P),U=_*P-.29*l0(O),V=pe(D.x+Ne(G)*U+ot(G)*O,D.y-ot(G)*U+Ne(G)*O,D.z+.28*_*Ne(Eo*P)+.24*l0(O)+H*O+.25*U),q=T>=z-2?10795347:ot(k)>.49?7442767:6133577;m(V,i(1654311,q,.36+.63*P),.834-.197*L+.127*Ne(k*7),L,P,42,k)},[4,3])}}su(e,m,i)}p(rl),d=5.838-Yn,u=.043,p(Zg);let g=e.finish("Kitchen wildflowers"),B=g.geometry,y=new Int8Array(4*B.attributes.position.count);y.set(n,r[1].vertex*4);for(let x=0;x<o.length;x+=5)y.set([Math.round(127*o[x+1]),Math.round(127*Math.min(1,o[x+2])),o[x+3],Math.round(125*Ne(o[x+4]*19.3))],o[x]*4);return B.setAttribute("floret",new $1(y,4,!0)),e3(g,r,e.mark()),g}function e3(e,o,n){let t=e.geometry,a=t.attributes.position,r=pe(0,0,0),i=new je,A=new co;for(let w=0;w<o.length;w++){let v=o[w],l=(o[w+1]??n).vertex;v.box=new lt;for(let E=v.vertex;E<l;E++)v.box.expandByPoint(r.fromBufferAttribute(a,E));v.box.expandByScalar(.195),v.wide=v.box.clone().expandByScalar(.15)}let d=null;e.onBeforeShadow=()=>{let w=e.userData.lod;w.near===t.index&&!t.drawRange.start&&t.drawRange.count===1/0&&(d=t.index,t.setIndex(w.far))},e.onAfterShadow=()=>{d&&t.setIndex(d),d=null};let{near:u,far:m}=e.userData.lod,f=o[1].near-o[1].far,s=new Ie(new u.array.constructor(m.count+f),1);s.array.set(u.array.subarray(0,o[1].near)),s.array.set(m.array.subarray(o[1].far),o[1].near);for(let w of[...o,n])w.mixed=w.far?w.far+f:0;let h=pe(Yn,.705,.924),c=pe(5.838,.662,.924),p=pe(0,0,0),g=!1,B=!1,y=null,x=pe(4.666,1.216,-8.097),b=(w,v)=>r.copy(w).applyMatrix4(e.matrixWorld).distanceToSquared(p)>v*v;e.onBeforeRender=(w,v,l)=>{if(t.drawRange.start||t.drawRange.count!==1/0||l.isArrayCamera||t.index!==u&&t.index!==m)return;let E=t.index===u?"near":"far";p.setFromMatrixPosition(l.matrixWorld),E==="near"&&b(h,6)&&b(c,6)&&(E=b(x,6)?"far":"mixed",t.setIndex(E==="far"?m:s),B=!0),i.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse).multiply(e.matrixWorld),A.setFromProjectionMatrix(i);let I=0,C=o.length;y||=Ns(new je);let S=y.from(r.copy(p).applyMatrix4(i.copy(e.matrixWorld).invert())),M=z=>!A.intersectsBox(z.box)||S&&y.self.hides(z.wide);for(;I<C&&M(o[I]);)I++;for(;C>I+1&&M(o[C-1]);)C--;if(!I&&C===o.length)return;let Q=(o[I]??n)[E];t.setDrawRange(Q,(o[C]??n)[E]-Q),g=!0},e.onAfterRender=()=>{B&&t.setIndex(u),B=!1,g&&t.setDrawRange(0,1/0),g=!1}}function cu(e){e.uniforms.uGardenBrush=wo(),e.uniforms.uTimber=Mn(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=Br+Qn+`varying vec4 vFloret;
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
    }`)}var{sin:Ke,cos:Qt,abs:t3,PI:Sr}=Math,Ps={x:1.466,y:2.511,z:-8.026,pitch:.36},o3=[.12,.42,.68,.88,.99,1,.86,.4],n3=[.1,.42,.74,.93,.97,.78,.46,.02];function fu(e,o,n,t,a,r,i,A,d,u=!1){let m=u?o3:n3,f=m.length-1;e.grid(f,4,(s,h,c,p)=>{let g=2*s-1,B=Math.abs(g),y=u?0:.05*Ke(h*23+d)+.04*Ke(h*37+g*2),x=m[p]*(1+y*B),b=h*h*h,w=u?h+b*(.05*B-.075*(1-B)**2+.02*Ke(g*7+d)):h-.03*B*h,v=u?(.52*g*g*x+h*h)*.64+b*(.1*Ke(g*4+d)-.16*B*B)+.06*Ke(d*3)*g:(.3*B*x+h*h)*.64+.1*B*Ke(h*15+d+g*2)*x,l=n.clone().addScaledVector(t,w).addScaledVector(a,g*x).addScaledVector(r,v);o(e.point(l,f0(i,A,h),(u?.98+.05*g:1.04-.09*g-.05*B)*(.78+.3*h)),g,h,u?85:42,d)},[4,u?5:4])}var r3=new tt,a3=new tt,f0=(e,o,n)=>r3.set(e).lerp(a3.set(o),Math.min(1,n*1.55)),lu=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function s3(e,o,n,t,a,r,i,A,d,u){e.grid(lu.length-1,2,(m,f,s,h)=>{let[c,p]=lu[h],g=2*m-1,B=s===1?Math.max(0,c):c,y=.2*Ke(Sr*Math.max(0,c))-.17*c*c,x=n.clone().addScaledVector(a,i*B).addScaledVector(t,i*p*g).addScaledVector(r,i*(y-.24*p*Math.abs(g)));o(e.point(x,f0(A,d,.18+.62*p*Math.abs(g)+.3*Math.max(0,c)),(s===1?1.26:.88+.14*g)*(.86+.12*Qt(u*5))),g,Math.max(0,c),42,u)},[2,3])}function i3(e,o,n,t,a,r,i,A=5){let d=t.clone().normalize(),u=pe(0,1,0).cross(d).normalize(),m=d.clone().cross(u);for(let s=0;s<A;s++){let h=At*s/A+i,c=a*(A===5?.54:.31),p=u.clone().multiplyScalar(Qt(h)).addScaledVector(m,Ke(h)).multiplyScalar(a*(1+.13*Ke(s*13+i))),g=m.clone().multiplyScalar(Qt(h)*c).addScaledVector(u,-Ke(h)*c);fu(e,o,n,p,g,d.clone().multiplyScalar(a*(.39+.26*Qt(5*s+i))),...r,i+s*2.4,!0)}let f=(s,h,c)=>n.clone().addScaledVector(d,a*h).addScaledVector(u,a*c*Qt(s)).addScaledVector(m,a*c*Ke(s));e.grid(3,8,(s,h)=>{let c=s*At;o(e.point(f(c,.02+.17*Ke(Sr*.5*h),.19*Qt(Sr*.5*h)),f0(10115614,15905340,h),.78+.36*h+.1*Ke(c)),2*s-1,h,127,i)},[2,3]);for(let s=0;s<11;s++){let h=s*At/11+i,c=.17+.05*Ke(s*7),p=.27+.04*Qt(s*5+i),g=e.point(f(h,c-.03,p-.045),14257954,.9),B=e.point(f(h-.13,c+.02,p),16764764,1),y=e.point(f(h+.13,c+.02,p),15773754,1),x=e.point(f(h,c+.05,p+.045),16770442,1.1);e.face(g,B,y,x,!1)}}function Au(){let e=Ls({lod:!0}),o=[],n=(i,A,d,u,m)=>o.push(i,A,d,u,m),t=[14268539,16773589],a=[12546915,15314325],r=1.09;e.grid(3,24,(i,A)=>{n(e.point(pe(3.71+1.91*i,r+.007*Ke(Sr*A)+.0035*Ke(41*i+4*A)+.003*Qt(29*A+23*i),-8.178+.332*A),f0(4140828,5915949,A),.62+.17*Ke(31*i+6*A)),2*i-1,A,-85,0)},[3,3]);for(let[i,A,d,u,m]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let f=pe(i,1.137,-8.051+.034*Ke(u)),s=pe(i,r-.004,f.z);for(let h=0;h<18;h++){let c=u+h*2.4,p=.095+.07*(.5+.5*Ke(h*4+u)),g=pe(p*Ke(c)+d*.5,A*(.48+.48*Qt(h*3.7))+.055,p*Qt(c)-.042),B=f.clone().addScaledVector(g,.31);e.tube(s,B,.0038,.0024,6844732,4,!1);let y=.029+.012*(.5+.5*Ke(h*2.3+u));fu(e,n,B,g,pe(y*Qt(c),.012*Ke(h),-y*Ke(c)),pe(.002,-.105,-.029),h%3?4807993:4875079,h%3?9281112:9218677,c)}for(let h of m){let c=f.clone().add(pe(d*.36+.055*Qt(h),.141,-.06+.033*Ke(h))),p=c.clone().add(pe(.073*Ke(h)+d,A+.053*Qt(4*h),-.084+.063*Qt(h)));e.tube(s,c,.004,.003,7963731,5,!1),e.tube(c,p,.003,.002,9543773,5,!1),vA(e,c,h,.017,.054,.083,5598023,10200425,.019);let g=u===3||u===5||u===7||u===15;i3(e,n,p,pe(.72*Ke(h),.61+.44*Ke(3*h),-.87),.037+.011*Qt(7*h),g?a:t,h,g?5:8)}}for(let[i,A,d,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let m=s=>pe(i+d*s+.024*Ke(s*6+i*4),1.205+.035*Ke(Sr*Math.min(1,s*5))-A*s,-8.185-.095*Math.min(1,s*5)-.012*Ke(s*7+i*9)),f=m(0);e.tube(pe(i-.01,r-.004,-8.115),f,.0036,.0034,7039551,4,!1);for(let s=1;s<=u;s++){let h=s/u,c=m(h),p=s*2.4+i*31,g=s%2?1:-1;e.tube(f,c,.0034-.0016*h,.0032-.0018*h,7039551,4,!1);let B=(.066-.026*h)*(1+.16*Ke(p)),y=g*(.62+.34*Ke(p*1.7))*(1-.45*(s===u)),x=pe(Qt(y),-Ke(y),.16*Ke(p*2.3)).normalize(),b=pe(.25*g*Qt(p),.34+.16*Ke(p*3),-1).normalize(),w=b.clone().cross(x).normalize();w.y>0&&w.negate();let v=c.clone().addScaledVector(x,g*(.026-.012*h)).add(pe(0,.006,-.012-.006*Ke(p)));s3(e,n,v,x,w,b,B,h>.8?6586943:s%2?2902581:4088640,h>.8?11846760:s%2?6061385:9415004,p),f=c}}return iu(e,o)}var al={x:[3.966,5.366],old:(e,o,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&o>.64&&o<.87&&n>-8.09&&n<-7.8};function uu(){let e=Ls({lod:!0}),o=5260085,n=8743241;function t(m,f,s,h,c,p,g,B=0){let y=[];for(let b of[-1,1])for(let w of[-1,1])for(let v of[-1,1]){let l=w*c*.5,E=v*p*.5;y.push(pe(m+b*h*.5,f+l*Qt(B)-E*Ke(B),s+E*Qt(B)+l*Ke(B)))}function x(b,w,v,l,E){let I=e.point(y[b],g,E),C=e.point(y[w],g,E);e.face(I,C,e.point(y[v],g,E),e.point(y[l],g,E))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let a=[8685940,8292471,8555900,7898229,8884603];for(let m of[4.6655,-1.6345])for(let f of[-1,1]){let s=m+f*.857,h=2.815+.011*Ke(6*s);for(let c=0;c<5;c++){let p=c*13+s,g=s+(c-2)*.099,B=h+.009*Qt(p*4),y=1.277+.012*Ke(p*7);t(g,B+y*.5,-7.854,.097,y,.061,a[(c+(f===1?2:0))%5]);for(let x=0;x<7;x++){let b=g+.043*Ke(7*x+p),w=B+(x%2?1.276:0),v=(x%2?-1:1)*(.062+.057*Ke(3*x+p)),l=-7.8856,E=e.point(pe(b-.008,w,l),11442037),I=e.point(pe(b+.006,w,l),11836280);e.face(E,I,e.point(pe(b+.003,w+v,l),9011560))}}for(let c of[.19,1.071]){let p=h+c;t(s,p,-7.901,.5,.079,.039,7633766),t(s,p+.038,-7.926,.5,.009,.009,10921346),t(s-f*.117,p,-7.926,.31,.028,.011,o),e.tube(pe(s-f*.267,p-.038,-7.92),pe(s-f*.267,p+.038,-7.92),.014,.014,o,7);for(let g of[0,.19])e.blob(s-f*g,p,-7.935,.01,.01,.005,10059869,0,4)}}let r=Ps.x;for(let m of[-1,1]){let f=r+.643*m;t(f,2.33,-7.837,.063,.394,.081,6902584),t(f,2.449,-8.046,.058,.062,.47,8020550,-Ps.pitch),t(f,2.321,-8.036,.064,.063,.428,n,.56)}for(let m=0;m<10;m++){let f=r+(m-4.5)*.165,s=.011*Qt(m*1.35)-.016*Ke(m*Sr/9);t(f,Ps.y+s*.4,Ps.z,.163,.044,.598+.016*Ke(m*3),[8744275,9599835,9008734][m%3],-Ps.pitch)}t(r,2.373,-8.289,1.683,.079,.054,7757896),t(r,2.417,-8.302,1.695,.019,.058,10127725);for(let m of al.x){t(m,.706,-7.806,.062,.3,.052,6046258),t(m,.836,-7.964,.056,.04,.3,6703670);let f=7,s=.021,h=[];for(let c=0;c<=f;c++){let p=c/f*Sr/2,g=.232,B=.594+g*Ke(p),y=-7.826-.25*(1-Qt(p)),x=pe(0,.25*Ke(p),g*Qt(p)).normalize(),b=.019+.007*t3(2*c/f-1);h.push([-1,1].map(w=>[-1,1].map(v=>pe(m+v*s,B+w*b*x.y,y+w*b*x.z))))}for(let c=0;c<f;c++){let[p,g]=[h[c],h[c+1]],B=6440757,y=.62+.4*c/f,x=(b,w,v,l,E)=>e.face(e.point(b,B,E),e.point(w,B,E),e.point(v,B,E),e.point(l,B,E));x(p[0][0],p[0][1],g[0][0],g[0][1],1.25-y*.5),x(p[1][1],p[1][0],g[1][1],g[1][0],y),x(p[0][1],p[1][1],g[0][1],g[1][1],.88),x(p[1][0],p[0][0],g[1][0],g[0][0],.88)}}let i=2.377,A=-8.098,d={x:i,z:A,plate:e.mark().vertex};t(i,2.027,-7.824,.105,.239,.064,o),d.arm=e.mark().vertex,t(i,2.082,-7.962,.032,.034,.341,o),e.tube(pe(i,2.08,A),pe(i,1.961,A),.012,.012,o),d.hood=e.mark().vertex,e.tube(pe(i,1.89,A),pe(i,1.993,A),.167,.029,6969410,8),d.glass=e.mark().vertex,e.tube(pe(i,1.626,A),pe(i,1.895,A),.096,.126,14797206,8),d.cage=e.mark().vertex;for(let m=0;m<8;m++){let f=m*Sr/4;e.tube(pe(i+.096*Qt(f),1.627,A+.096*Ke(f)),pe(i+.126*Qt(f),1.89,A+.126*Ke(f)),.009,.009,o,5)}d.foot=e.mark().vertex,e.tube(pe(i,1.581,A),pe(i,1.645,A),.048,.119,o,8),d.end=e.mark().vertex;let u=e.finish("Weathered shutters, rain board and lantern");return u.material.userData.lantern=d,u}var A0=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],du=[3.215,3.375],c3=.112;var Rn=e=>e.toFixed(4),hu=({foot:e,lean:o})=>`vec2(${Rn(e[0])}, ${Rn(e[2])}) + vec2(${Rn(o[0])}, ${Rn(o[1])}) * (p.y - ${Rn(e[1])})`,mu=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${hu(A0[1])} : ${hu(A0[0])}); float r = length(d), up = p.y - (second > .5 ? ${Rn(A0[1].ground)} : ${Rn(A0[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${Rn(c3)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${Rn(du[0])}, p.y) * step(p.y, ${Rn(du[1])}) * smoothstep(.081, .085, r);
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
`;var u0=1e-4,jn=48;function pu(e,o,n=[]){let t=new Int16Array(e*4);for(let i=0;i<e;i++)t[i*4+3]=1;let a=new Int8Array(e).fill(-1),r=new Uint32Array(e);return o.forEach(({ids:i},A)=>i.forEach((d,u)=>{a[d]=A,r[d]=u})),o.forEach(({ids:i,at:A},d)=>{let u=i.map(A),m=0,f=0;for(let[v,l]of u)m=Math.max(m,v),f=Math.max(f,l);let s=new Float32Array(jn).fill(-1),h=new Float32Array(jn).fill(9),c=new Float32Array(jn).fill(-9),p=(v,l)=>Math.min(jn-1,Math.max(0,Math.floor(v/l*jn))),g=(v,l)=>{let E=p(v,m),I=p(l,f);s[E]=Math.max(s[E],l),h[I]=Math.min(h[I],v),c[I]=Math.max(c[I],v)};for(let[v,l]of u)g(v,l);for(let v=0;v<n.length;v++){let l=n[v],E=n[v%3===2?v-2:v+1];if(l>E||a[l]!==d||a[E]!==d)continue;let[I,C]=u[r[l]],[S,M]=u[r[E]],Q=Math.ceil(2*jn*Math.max(Math.abs(S-I)/m,Math.abs(M-C)/f));for(let z=1;z<Q;z++)g(I+(S-I)*z/Q,C+(M-C)*z/Q)}let B=v=>v.map((l,E)=>{let I=[v[E-1],l,v[E+1]].filter(C=>C!==void 0&&Math.abs(C-l)<.03);return I.reduce((C,S)=>C+S,0)/I.length}),y=B(s),x=B(h),b=B(c),w=(v,l,E)=>{let I=Math.min(jn-1,Math.max(0,l/E*jn-.5)),C=Math.floor(I),S=Math.min(jn-1,C+1);return Math.abs(v[C]-v[S])>.05?v[p(l,E)]:v[C]+(v[S]-v[C])*(I-C)};u.forEach(([v,l],E)=>{let I=Math.max(0,Math.min(w(y,v,m)-l,v-w(x,l,f),w(b,l,f)-v)),C=i[E]*4;t[C]=v/u0,t[C+1]=l/u0,t[C+2]=I/u0,t[C+3]=d+2})}),t}var l3=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${mu}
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
`;function gu(e){let o=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(t,a)=>{o?.call(e,t,a),t.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${u0}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);`),t.fragmentShader=`varying highp vec4 vCloth;
`+l3+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-bare",e}var{sin:jr,cos:Ha,PI:wu,min:Jr,max:Pa,abs:Na,hypot:vu,asin:f3,floor:A3}=Math,sl=wu*2,il=(e,o,n)=>{let t=Jr(1,Pa(0,(n-e)/(o-e)));return t*t*(3-2*t)},Zt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},u3=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],d0=e=>{let o=Jr(21.9999,Pa(0,(e+2.75)/.25)),n=A3(o),t=o-n,a=u=>u3[Jr(22,Pa(0,u))],[r,i,A,d]=[a(n-1),a(n),a(n+1),a(n+2)];return i+.5*t*(A-r+t*(2*r-5*i+4*A-d+t*(3*(i-A)+d-r)))},cl=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],Jn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},d3=(e,o,n)=>{let t=e-Zt.mid[0],a=n-Zt.mid[1],r=t*Zt.along[0]+a*Zt.along[1];return[r,t*Zt.across[0]+a*Zt.across[1]-Zt.off,o-d0(r)]},h0=(e,o,n)=>[Zt.mid[0]+e*Zt.along[0]+(o+Zt.off)*Zt.across[0],n+d0(e),Zt.mid[1]+e*Zt.along[1]+(o+Zt.off)*Zt.across[1]];function Eu(e,o){let n=e.attributes.position,t=n.count,a=new Uint8Array(t),r=[];for(let i=0;i<t;i++){let[A,d,u]=d3(n.getX(i),n.getY(i),n.getZ(i));if(Na(A)>2.6||u<-.2||u>.075||Na(d)>.11)continue;let m=cl[0];for(let g of cl)Na(g[0]-A)<Na(m[0]-A)&&(m=g);let f=Na(A-m[0]),s=o(i),h=A>2.262||A<-2.475,c=(!s||h)&&vu(d,u)<(h?.024:.0175),p=!s&&f<.034&&u>.004;if(c||p){a[i]=1;let g=Jr(1,.0028/Pa(1e-4,vu(d,u))),B=f<(h?.3:.17)?m[0]+Math.sign(A-m[0])*Jr(f,.016):A;n.setXYZ(i,...h0(B,d*g,u*g))}else{let g=(1-il(.013,.062,f))*(1-il(-.08,-.165,u));if(g>0){let B=Pa(-Jn.nip,Jr(Jn.nip,d*.16));n.setXYZ(i,...h0(A,d+(B-d)*g,u))}}!s&&f<(Na(A)>2.45?.07:.3)&&r.push(i)}return n.needsUpdate=!0,{strays:r,gone:a,thin:i=>{let A=i.array,d=[];for(let u=0;u<A.length;u+=3)a[A[u]]&&a[A[u+1]]&&a[A[u+2]]||d.push(A[u],A[u+1],A[u+2]);return new Ie(new A.constructor(d),1)}}}var xu=0,yu=1,h3=2,m3=3;function p3(){let e=$i(),o=Jn.r,n=i=>{let A=i?14:6;cl.forEach(([m,f,s],h)=>{e.id=h;let c=1+.05*jr(h*5.1),p=Ha(f),g=jr(f),B=Ha(s),y=jr(s);e.shift=([w,v,l])=>{let E=w*p-l*g,I=w*g+l*p;return h0(m+E,v*B-I*y,v*y+I*B+d0(m)-d0(m+E))};let x=Jn.head*c,b=i?[[x,1e-4],[x-6e-4,.004],[x-.0024,.0073],[x-.0054,.0094],[x-.0086,.0098],[x-.0118,.0088],[x-.0142,.007],[x-.0162,.0064],[x-.0184,.0067],[x-.022,.008],[.019,o],[.015,o],[Jn.crotch,o]]:[[x,1e-4],[x-.004,.0088],[x-.01,.0096],[x-.016,.0064],[Jn.crotch,o]];e.net(b.length-1,A,(w,v,l,E)=>{let[I,C]=b[E],S=w*sl;e.put([C*Ha(S),C*jr(S),I],w,I,xu)}),i&&e.net(3,A,(w,v,l,E)=>{let I=w*sl,C=o+[2e-4,.001,.001,2e-4][E];e.put([C*Ha(I),C*jr(I),[.0108,.011,.0182,.0184][E]],w,E/3,h3)});for(let w of[-1,1]){let v=i?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],l=(E,I)=>{let C=Jn.crotch+(Jn.foot*c-Jn.crotch)*E,S=o*(1-.1*E)*(E>.9?Math.sqrt(Pa(.1,1-((E-.9)/.108)**2)):1),M=.004+.003*il(.55,1,E),Q=f3(Jr(.94,.003/S)),z=Q+(wu-2*Q)*I;return[S*Ha(z),w*(M+S*jr(z)-.003),C]};e.net(v.length-1,i?10:4,(E,I,C,S)=>e.put(l(v[S],E),.5+w*(.05+.4*E),l(v[S],E)[2],xu)),e.net(v.length-1,1,(E,I,C,S)=>e.put(l(v[S],E),E,l(v[S],E)[2],yu)),i&&e.net(1,10,(E,I)=>{let C=l(1,E),S=l(1,.5);e.put(I?[0,(C[1]+S[1])/2,C[2]-8e-4]:C,E,I,yu)})}}),e.shift=m=>m,e.id=20;let d=i?150:40,u=i?9:4;e.net(d,u,(m,f)=>{let s=Zt.end*(2*f-1),h=m*sl;e.put(h0(s,Zt.r*Ha(h),Zt.r*jr(h)),m,s,m3)})};n(!0);let t=e.index.length;n(!1);let a=e.mesh("","",null,"","").geometry,r=a.index.array;return{geometry:a,near:new Ie(r.slice(0,t),1),far:new Ie(r.slice(t),1)}}var g3=`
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
`;function bu(e){let{geometry:o,near:n,far:t}=p3(),a=new Ft({side:nt,fog:!0});o.setIndex(n),o.computeBoundingSphere(),a.name="line-pegs",e(a);let r=a.onBeforeCompile,i=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(d,u)=>{r.call(a,d,u),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+g3+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},a.customProgramCacheKey=()=>i()+"|line-pegs";let A=new Re(o,a);return A.name="The line and its pegs",A.castShadow=!0,A.receiveShadow=!1,A.userData.keepPainted=!0,A.userData.lod={near:n,far:t,on:"near"},A}var m0=.5,Mr=8;function v3(e,o,n){let[t,a,r]=o,i=Array.from({length:Math.ceil((n-a)/m0)},()=>[]);for(let f=0;f<e.count;f++){let s=e.getY(f);if(s<=a||s>=n)continue;let h=e.getX(f),c=e.getZ(f);Math.hypot(h-t,c-r)<4&&i[Math.floor((s-a)/m0)]?.push(h,c)}let A=[],d=t,u=r,m=1;return i.forEach((f,s)=>{for(let h=0;h<4;h++){let c=[];for(let B=0;B<f.length;B+=2)Math.hypot(f[B]-d,f[B+1]-u)<m*1.45+.08&&c.push(f[B],f[B+1]);if(c.length<16)return;let p=B=>{let y=c.filter((x,b)=>b%2===B).sort((x,b)=>x-b);return(y[Math.floor(y.length*.03)]+y[Math.floor(y.length*.97)])/2};d=p(0),u=p(1);let g=[];for(let B=0;B<c.length;B+=2)g.push(Math.hypot(c[B]-d,c[B+1]-u));m=g.sort((B,y)=>B-y)[g.length>>1]}A.push([d,a+(s+.5)*m0,u,m])}),A}function Bu(e,o,n){let t=v3(e,o,n);if(t.length<4)return null;let[a,r]=[t[0],t[t.length-1]];t.unshift([a[0],a[1]-1,a[2],a[3]*1.15]),t.push([r[0],r[1]+m0,r[2],r[3]*.8]);let i=[],A=[];return t.forEach(([d,u,m,f],s)=>{for(let h=0;h<Mr;h++){let c=h/Mr*Math.PI*2;if(i.push(d+f*Math.cos(c),u,m+f*Math.sin(c)),!s)continue;let p=(s-1)*Mr+h,g=(s-1)*Mr+(h+1)%Mr;A.push(p,p+Mr,g,g,p+Mr,g+Mr)}}),Cu("Trunk shade",i,A)}function Iu({garments:e,rest:o}){if(!e.length)return null;let n=[],t=[],a=new Set;for(let{patch:u,binding:m}of e){let{nx:f,ny:s}=u,h=n.length/3,c=new Set;for(let{id:p,keys:g,blend:B}of m)a.add(p),B>.3&&c.add(g[0]);n.push(...u.rest);for(let p=0;p<s-1;p++)for(let g=0;g<f-1;g++){let B=p*f+g;c.has(B)&&t.push(h+B,h+B+f,h+B+1,h+B+1,h+B+f,h+B+f+1)}}let r=o.length/3,i=[[],[]],A=1/0,d=-1/0;for(let u=0;u<r;u++)A=Math.min(A,o[u*3]),d=Math.max(d,o[u*3]);for(let u=0;u<r;u++){let m=o[u*3];!a.has(u)&&(m-A<.16||d-m<.16)&&i[m-A<.16?0:1].push(u)}for(let u of i){if(u.length<8)continue;let m=y=>{let x=u.map(b=>o[b*3+y]).sort((b,w)=>b-w);return[x[Math.floor(x.length*.05)],x[Math.floor(x.length*.95)],x[0],x[x.length-1]]},[f,s]=m(0),[,,h,c]=m(1),[p,g]=m(2),B=n.length/3;for(let y of[h,c])n.push(f,y,p,s,y,p,s,y,g,f,y,g);for(let y=0;y<4;y++){let x=(y+1)%4;t.push(B+y,B+y+4,B+x,B+x,B+y+4,B+x+4)}t.push(B+4,B+7,B+5,B+5,B+7,B+6)}return Cu("Laundry shade",n,t)}function Cu(e,o,n){let t=new et;t.setAttribute("position",new Ye(o,3)),t.setIndex(n);let a=new Re(t,new Ft({colorWrite:!1,depthWrite:!1,side:nt}));return a.name=e,a.castShadow=!0,a.userData.shadowStatic=!0,a}function Su(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var Mu=`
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
`;var Qu=`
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
`;var Go={};Go.supported=!0;Go.ready=Promise.resolve();function Po(e){if(!e)throw new Error("Assertion failed")}function p0(e){return(e&1)!==0?~(e>>>1):e>>>1}Go.decodeVertexBuffer=(e,o,n,t,a)=>{Po(t[0]===160||t[0]===161);let r=t[0]&15,i=Math.min(8192/n&-16,256),A=new Uint8Array(i*n),d=r===0?n:n+n/4,u=t.length-d,m=t.slice(u,u+n),f=r===0?null:t.slice(u+n,u+d),s=1,h=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let p=0;p<o;p+=i){let g=Math.min(o-p,i),B=(g+15&-16)>>>4,y=(B+3&-4)>>>2,x=s;s+=r===0?0:n/4,A.fill(0);for(let b=0;b<n;b++){let w=b*g,v=r===0?0:t[x+(b>>>2)]>>>((b&3)<<1)&3;if(v===2)continue;if(v===3){A.set(t.subarray(s,s+g),w),s+=g;continue}let l=s;s+=y;for(let E=0;E<B;E++){let I=t[l+(E>>>2)]>>>((E&3)<<1)&3,C=h[r===0?0:v+1][I],S=w+(E<<4);if(C!==0)if(C===1){let M=s;s+=2;for(let Q=0;Q<16;Q++){let z=Q&7,T=t[M+(Q>>>3)]>>>z&1;T===1&&(T=t[s++]),A[S+Q]=T}}else if(C===2){let M=s;s+=4;for(let Q=0;Q<16;Q++){let z=6-((Q&3)<<1),T=t[M+(Q>>>2)]>>>z&3;T===3&&(T=t[s++]),A[S+Q]=T}}else if(C===4){let M=s;s+=8;for(let Q=0;Q<16;Q++){let z=4-((Q&1)<<2),T=t[M+(Q>>>1)]>>>z&15;T===15&&(T=t[s++]),A[S+Q]=T}}else A.set(t.subarray(s,s+16),S),s+=16}}for(let b=0;b<g;b++){let w=p+b;for(let v=0;v<n;v+=4){let l=r===0?0:f[v>>>2]&3;if(Po(l!==3),l===0)for(let E=v;E<v+4;E++){let I=p0(A[E*g+b]),C=m[E]+I&255,S=w*n+E;e[S]=m[E]=C}else if(l===1)for(let E=v;E<v+4;E+=2){let I=p0(A[E*g+b]+(A[(E+1)*g+b]<<8)),C=m[E]+(m[E+1]<<8);C=C+I&65535;let S=w*n+E;e[S]=m[E]=C&255,e[S+1]=m[E+1]=C>>>8}else if(l===2){let E=v,I=A[E*g+b]+(A[(E+1)*g+b]<<8)+(A[(E+2)*g+b]<<16)+(A[(E+3)*g+b]<<24),C=m[E]+(m[E+1]<<8)+(m[E+2]<<16)+(m[E+3]<<24),S=f[v>>>2]>>>4;C=C^(I>>>S|I<<32-S);let M=w*n+E;e[M]=m[E]=C&255,e[M+1]=m[E+1]=C>>>8&255,e[M+2]=m[E+2]=C>>>16&255,e[M+3]=m[E+3]=C>>>24}}}}let c=Math.max(d,r===0?32:24);if(Po(s==t.length-c),a==="OCTAHEDRAL"){Po(n===4||n===8);let p=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),g=n===4?127:32767;for(let B=0;B<4*o;B+=4){let y=p[B+0],x=p[B+1],b=p[B+2];y/=b,x/=b;let w=1-Math.abs(y)-Math.abs(x),v=Math.max(-w,0);y-=y>=0?v:-v,x-=x>=0?v:-v;let l=g/Math.hypot(y,x,w);p[B+0]=Math.round(y*l),p[B+1]=Math.round(x*l),p[B+2]=Math.round(w*l)}}else if(a==="QUATERNION"){Po(n===8);let p=new Int16Array(e.buffer);for(let g=0;g<4*o;g+=4){let B=p[g+3],y=B&3,x=Math.SQRT1_2/(B|3),b=p[g+0]*x,w=p[g+1]*x,v=p[g+2]*x,l=Math.sqrt(Math.max(0,1-b**2-w**2-v**2));p[g+(y+1)%4]=Math.round(b*32767),p[g+(y+2)%4]=Math.round(w*32767),p[g+(y+3)%4]=Math.round(v*32767),p[g+(y+0)%4]=Math.round(l*32767)}}else if(a==="EXPONENTIAL"){Po((n&3)===0);let p=new Int32Array(e.buffer),g=new Float32Array(e.buffer);for(let B=0;B<n*o/4;B++){let y=p[B],x=y>>24,b=y<<8>>8;g[B]=2**x*b}}else if(a==="COLOR"){Po(n===4||n===8);let p=(1<<n*2)-1,g=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,o*4),B=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,o*4);for(let y=0;y<o*4;y+=4){let x=g[y+0],b=B[y+1],w=B[y+2],v=g[y+3],E=(1<<31-Math.clz32(v)+1)-1,I=x+b-w,C=x+w,S=x-b-w,M=v&E>>1;M=M<<1|M&1;let Q=p/E;g[y+0]=Math.round(I*Q),g[y+1]=Math.round(C*Q),g[y+2]=Math.round(S*Q),g[y+3]=Math.round(M*Q)}}};function Ut(e,o){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=o}Go.decodeIndexBuffer=(e,o,n,t)=>{Po(t[0]===225),Po(o%3===0),Po(n===2||n===4);let a;n===2?a=new Uint16Array(e.buffer):a=new Uint32Array(e.buffer);let r=o/3,i=1,A=i+r,d=t.length-16;function u(){let g=0;for(let B=0;;B+=7){let y=t[A++];if(g|=(y&127)<<B,y<128)return g}}let m=0,f=0,s=new Uint32Array(32),h=new Uint32Array(16);function c(g){return f+=p0(g)}let p=0;for(let g=0;g<r;g++){let B=t[i++],y=B>>>4,x=B&15;if(y<15){let b=s[(y<<1)+0],w=s[(y<<1)+1],v=-1;if(x===0)v=m++,Ut(h,v);else if(x<13)v=h[x];else if(x===13)v=--f,Ut(h,v);else if(x===14)v=++f,Ut(h,v);else if(x===15){let l=u();v=c(l),Ut(h,v)}Ut(s,w),Ut(s,v),Ut(s,v),Ut(s,b),a[p++]=b,a[p++]=w,a[p++]=v}else{let b=-1,w=-1,v=-1;if(x<14){let l=t[d+x],E=l>>>4,I=l&15;b=m++,E===0?w=m++:w=h[E-1],I===0?v=m++:v=h[I-1],Ut(h,b),E===0&&Ut(h,w),I===0&&Ut(h,v)}else{let l=t[A++];l===0&&(m=0);let E=l>>>4,I=l&15;x===14?b=m++:b=c(u()),E===0?w=m++:E===15?w=c(u()):w=h[E-1],I===0?v=m++:I===15?v=c(u()):v=h[I-1],Ut(h,b),(E===0||E===15)&&Ut(h,w),(I===0||I===15)&&Ut(h,v)}Ut(s,b),Ut(s,w),Ut(s,w),Ut(s,v),Ut(s,v),Ut(s,b),a[p++]=b,a[p++]=w,a[p++]=v}}};Go.decodeIndexSequence=(e,o,n,t)=>{Po(t[0]===209),Po(n===2||n===4);let a;n===2?a=new Uint16Array(e.buffer):a=new Uint32Array(e.buffer);let r=1;function i(){let d=0;for(let u=0;;u+=7){let m=t[r++];if(d|=(m&127)<<u,m<128)return d}}let A=new Uint32Array(2);for(let d=0;d<o;d++){let u=i(),m=u&1,f=p0(u>>>1);a[d]=A[m]+=f}};Go.decodeGltfBuffer=(e,o,n,t,a,r)=>{let i={ATTRIBUTES:Go.decodeVertexBuffer,TRIANGLES:Go.decodeIndexBuffer,INDICES:Go.decodeIndexSequence};Po(i[a]!==void 0),i[a](e,o,n,t,r)};Go.decodeGltfBufferAsync=(e,o,n,t,a)=>{let r=new Uint8Array(e*o);return Go.decodeGltfBuffer(r,e,o,n,t,a),Promise.resolve(r)};function Ru(e){let o=e?.polygon;if(!Array.isArray(o)||o.length<3||o.length>32||!o.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!x3(e.center,o)||o.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function x3(e,o){return o.every((n,t)=>{let a=o[(t+1)%o.length];return(a[0]-n[0])*(e[1]-n[1])-(a[1]-n[1])*(e[0]-n[0])>=-1e-7})}var ku=`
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
`;var Xn=.02,Ga=9.8,Tu=new Z(.84,.24,.485).normalize(),y3=`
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
  }`,w3=`
  uniform sampler2D uMap; uniform vec3 uSun; uniform float uSea, uWet;
  varying vec3 vW, vN; varying vec2 vUv, vFlank;
  void main() {
    if (vW.y < uSea - .004) discard;
    vec3 N = normalize(vN) * (gl_FrontFacing ? 1. : -1.), V = normalize(cameraPosition - vW);
    vec3 albedo = texture2D(uMap, vUv).rgb;


    float belly=1.-smoothstep(-.065,.045,vFlank.y);
    float flank=(1.-smoothstep(.31,.45,abs(vFlank.x)))*(1.-smoothstep(.008,.059,abs(vFlank.y)));
    albedo*=mix(vec3(.77,.96,1.08),vec3(1.11,1.06,.94),belly);
    vec2 scales=vFlank*vec2(42.,64.);
    float visibleScale=1.-smoothstep(.19,.48,max(fwidth(scales.x),fwidth(scales.y)));
    float arc=cos(6.28318*scales.x+1.4*sin(scales.y*6.28318));
    albedo+=vec3(.055,.082,.096)*flank*(1.+.44*visibleScale*arc);
    vec3 sky = vec3(.55, .66, .82), sea = vec3(.34, .42, .46), sun = vec3(1., .91, .76) * 1.3;
    float d = max(dot(N, uSun), 0.);
    vec3 c = albedo * (mix(sea, sky, N.y * .5 + .5) * 1.05 + sun * d);
    float lum = dot(albedo, vec3(.3, .55, .15));
    float spec = pow(max(dot(N, normalize(uSun + V)), 0.), 60.) * (.5 + 1.5 * lum) * uWet;
    float fres = pow(1. - max(dot(N, V), 0.), 4.);
    c += sun * spec + sky * fres * .36 * uWet;
    c += flank * uWet * vec3(.28,.235,.15) * smoothstep(.54,.94,dot(reflect(-V,N),uSun));
    gl_FragColor = vec4(c, 1.);
    #include <colorspace_fragment>
  }`,Du=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,E3=`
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
  }`,b3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${Du}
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
  }`,B3=`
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
  }`,I3=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,C3=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,S3=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,M3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${Du}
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
  }`;function zu({scene:e,camera:o,rand:n=Math.random}){let t=(J,K)=>J+(K-J)*n(),a=0,r=[0,1,2].map(()=>{let J={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:Tu},uSea:{value:Xn},uWet:{value:1}},K=new Re(new et,new Tt({uniforms:J,vertexShader:y3,fragmentShader:w3,side:nt,fog:!1}));return K.visible=!1,K.frustumCulled=!1,e.add(K),{mesh:K,u:J,leap:null}}),i=r[0].mesh,A=!1;function d(J){J.material.map&&(J.material.map.colorSpace=ko);for(let K of r)K.mesh.geometry=J.geometry,K.u.uMap.value=J.material.map;A=!0}let u=new _s(1,1,1,48,8,!0),m=Array.from({length:6},()=>{let J={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:Tu},uC:{value:new Z}},K=new Re(u,new Tt({uniforms:J,vertexShader:E3,fragmentShader:b3,transparent:!0,depthWrite:!1,side:nt,fog:!1}));return K.visible=!1,K.frustumCulled=!1,e.add(K),{mesh:K,u:J,t0:-1e9,life:1}}),f=new Yi(.5,40).rotateX(-Math.PI/2),s=Array.from({length:6},()=>{let J={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new Z}},K=new Re(f,new Tt({uniforms:J,vertexShader:S3,fragmentShader:M3,transparent:!0,depthWrite:!1,fog:!1}));return K.visible=!1,K.frustumCulled=!1,K.renderOrder=-1,e.add(K),{mesh:K,u:J,t0:-1e9,life:1,r:.5}}),h=new Sn(1,1),c=Array.from({length:8},()=>{let J={uAge:{value:0},uOpacity:{value:.2}},K=new Re(h,new Tt({uniforms:J,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:C3,transparent:!0,depthWrite:!1,fog:!1}));return K.visible=!1,K.frustumCulled=!1,e.add(K),{mesh:K,u:J,t0:-1e9,life:1.3,p:new Z,size:.4}}),p=160,g=new et,B=new Float32Array(p*12),y=[];for(let J=0;J<p;J++){B.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],J*12);let K=J*4;y.push(K,K+1,K+2,K,K+2,K+3)}g.setAttribute("position",new Ie(B,3)),g.setIndex(y),g.userData.dynamic=!0;let x=new Ie(new Float32Array(p*12),3),b=new Ie(new Float32Array(p*12),3),w=new Ie(new Float32Array(p*4).fill(-1e9),1),v=new Ie(new Float32Array(p*4),1);g.setAttribute("aP0",x),g.setAttribute("aV0",b),g.setAttribute("aT0",w),g.setAttribute("aSize",v);let l={uT:{value:0},uPx:{value:.001},uSea:{value:Xn}},E=new Re(g,new Tt({uniforms:l,vertexShader:B3,fragmentShader:I3,transparent:!0,depthWrite:!1,side:nt,fog:!1}));E.frustumCulled=!1,E.visible=!1,e.add(E);let I=0,C=-1;function S(J,K,Y,se=a){let ie=I;I=(I+1)%p;for(let re=ie*4;re<ie*4+4;re++)x.setXYZ(re,J.x,J.y,J.z),b.setXYZ(re,K.x,K.y,K.z),w.setX(re,se),v.setX(re,Y);x.needsUpdate=b.needsUpdate=w.needsUpdate=v.needsUpdate=!0,C=Math.max(C,se+1.7)}let M=null,Q=0,z=[-1e9,-1e9,-1e9,-1e9];function T(J){M=J}let R=J=>J.reduce((K,Y)=>a-Y.t0>Y.life?Y:a-K.t0>a-Y.t0?K:Y,J[0]),D=new Z,k=new Z;function _(J,K,Y,se,ie=0){let re=Y?1+.6*ie:.45,fe=Y?.8:.4,Ae=R(m);Ae.t0=a,Ae.life=fe,Ae.mesh.position.set(J,Xn-.01,K),Ae.mesh.visible=!0,Ae.u.uR0.value=Y?.08:.04,Ae.u.uR1.value=Y?.15*re:.08,Ae.u.uH.value=Y?t(.4,.52)*re:t(.22,.3),Ae.u.uSeed.value=n(),Ae.u.uC.value.set(J,Xn,K);let we=R(s);we.t0=a,we.life=Y?3.2:2,we.r=Y?.55*re:.3,we.mesh.position.set(J,Xn+.004,K),we.mesh.visible=!0,we.u.uSeed.value=n(),we.u.uC.value.set(J,Xn,K);let Ee=Math.round(Y?t(22,34)*Math.min(re,1.4):t(8,12)),ve=Ae.u.uR1.value;for(let Qe=0;Qe<Ee;Qe++){let be=t(0,Math.PI*2),ce=t(55,80)*Math.PI/180,le=Y?t(1.5,3):t(1.1,2.2);D.set(J+Math.cos(be)*ve*.8,Xn+t(.02,.12),K+Math.sin(be)*ve*.8),k.set(Math.cos(be)*Math.cos(ce)*le+se.x*.15,Math.sin(ce)*le,Math.sin(be)*Math.cos(ce)*le+se.z*.15),S(D,k,t(.015,.03),a+(Y?.06:0)+t(0,.05))}if(Y)for(let Qe=0;Qe<3;Qe++){let be=R(c);be.t0=a+.05*Qe,be.life=t(1,1.5),be.size=t(.35,.6)*re,be.p.set(J+t(-.15,.15),Xn+t(.1,.25),K+t(-.15,.15)),be.u.uOpacity.value=t(.05,.1)}if(M){let Qe=Q;Q=(Q+1)%4,M[Qe].set(J,K,0,Y?1:.6),z[Qe]=a}}let G=new Xt,H=new Xt,F=new je,P=new Z(0,1,0),L=new Z(0,0,1),O=new Z,U=new Z,V=new Z;function ee(J,K,Y=t(0,Math.PI*2)){let se=A&&r.find(xe=>!xe.leap);if(!se)return!1;let ie=t(.5,.66),re=t(.4,.75),fe=.55*ie,Ae=re+fe,we=Math.sqrt(2*Ae/Ga),Ee=2*we,ve=Ga*we,Qe=t(1.7,2.6),be=Qe/Ee,ce=(ve-Math.sqrt(ve*ve-2*Ga*fe))/Ga,le=n()<.55?t(.6,1):t(0,.3);return se.leap={t0:a,L:ie,dur:Ee,vy:ve,vh:be,dir:new Z(Math.cos(Y),0,Math.sin(Y)),x0:J,z0:K,depth:fe,tOut:ce,tIn:Ee-ce,roll:(n()<.5?-1:1)*(.15+.75*le),slap:le,kick:n()<.5?-1:1,phase:t(0,6.28),crossed:0},se.mesh.scale.setScalar(ie),se.mesh.visible=!0,!0}let q=[];function N(J){if(!A)return!1;let K=a,Y=t(0,Math.PI*2),se=null;for(let ie of J){let re=ie===se;se=ie,re||(Y=t(0,Math.PI*2)),q.push({at:K,x:ie.x+(re?t(-1.6,1.6):0),z:ie.z+(re?t(-1.6,1.6):0),a:Y+t(-.5,.5)}),K+=re?t(.25,1.1):t(.4,2.2)}return!0}function W(J,K,Y){return Y.set(J.x0+J.dir.x*J.vh*K,Xn-J.depth+J.vy*K-.5*Ga*K*K,J.z0+J.dir.z*J.vh*K)}function oe(J,K){let Y=J.leap,se=a-Y.t0,ie=J.u;if(se>Y.dur+.25){J.leap=null,J.mesh.visible=!1;return}W(Y,se,J.mesh.position);let re=Math.max(0,se-.05);U.set(Y.dir.x*Y.vh,Y.vy-Ga*re,Y.dir.z*Y.vh),F.lookAt(U,O,P),G.setFromRotationMatrix(F);let fe=Math.min(1,Math.max(0,(se-Y.tOut)/Math.max(Y.tIn-Y.tOut,.01)));G.multiply(H.setFromAxisAngle(L,Y.roll*(fe*fe*(3-2*fe)))),J.mesh.quaternion.copy(G);let Ae=se-Y.tOut,we=se<Y.tOut?1:Math.exp(-Math.max(0,Ae)/.12);Y.phase+=K*(se<Y.tOut?8:5)*6.2832,ie.uPhase.value=Y.phase,ie.uAmp.value=.1*we+.012,ie.uFlex.value=Y.kick*.5*(.15*ne(.55,.95,fe)-.1*Math.exp(-Math.max(0,Ae)/.1)*(se>Y.tOut?1:0)),Ae>0&&Ae<.22&&n()<Math.min(1,K*50)&&(J.mesh.localToWorld(V.set(0,0,-.42)),S(V,U.clone().multiplyScalar(.5).add(k.set(t(-.4,.4),t(-.2,.5),t(-.4,.4))),t(.025,.045))),Y.crossed===0&&se>=Y.tOut&&(Y.crossed=1,W(Y,Y.tOut,D),_(D.x,D.z,!1,U)),Y.crossed===1&&se>=Y.tIn&&(Y.crossed=2,W(Y,Y.tIn,D),_(D.x,D.z,!0,U,Y.slap))}function ne(J,K,Y){let se=Math.min(1,Math.max(0,(Y-J)/(K-J)));return se*se*(3-2*se)}function te(J){a+=J;for(let K=q.length-1;K>=0;K--)if(a>=q[K].at){let Y=q.splice(K,1)[0];ee(Y.x,Y.z,Y.a)}for(let K of r)K.leap&&oe(K,J);for(let K of m){let Y=(a-K.t0)/K.life;K.mesh.visible=Y>=0&&Y<=1,K.mesh.visible&&(K.u.uAge.value=Y)}for(let K of s){let Y=(a-K.t0)/K.life;K.mesh.visible=Y>=0&&Y<=1,K.mesh.visible&&(K.u.uAge.value=Y,K.mesh.scale.setScalar(2*K.r*(.45+.55*(1-Math.pow(1-Math.min(1,Y*3),2)))))}for(let K of c){let Y=(a-K.t0)/K.life;K.mesh.visible=Y>=0&&Y<=1,K.mesh.visible&&(K.u.uAge.value=Y,K.mesh.position.copy(K.p).y+=.12*Y*K.life,K.mesh.quaternion.copy(o.quaternion),K.mesh.scale.setScalar(K.size*(.7+.6*Y)))}if(E.visible=a<C,l.uT.value=a,E.visible&&(l.uPx.value=2*Math.tan(o.fov*Math.PI/360)/(globalThis.innerHeight||720)),M)for(let K=0;K<4;K++){let Y=a-z[K];Y>4.5?M[K].w=0:M[K].z=Y}}return{fish:i,fishes:r.map(J=>J.mesh),setModel:d,setRipples:T,start:ee,school:N,update:te,splash:_,parts:{crowns:m,foams:s,mists:c,drops:E},get active(){return q.length>0||r.some(J=>J.leap)},get ready(){return A}}}var{sin:Oa,cos:Gs,PI:Wa,min:Xr,max:$r,hypot:Q3,abs:Fu}=Math,ll=2*Wa,R3=(e,o,n)=>e+(o-e)*n;var To=6,Ua=7,_u=[.9,1.02,1.08,1.04,.92,.66],k3=.088,Lu={full:[0,3,1,4,0,2,5,To,To,To,To,To,Ua,Ua],light:[0,3,1,4,2,To,To,To,Ua,Ua]},T3=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],D3=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],z3=(e,o)=>{let n=e.length-1,t=Xr(n-1e-6,$r(0,o*n)),a=Math.floor(t),r=t-a,i=A=>e[$r(0,Xr(n,A))];return[0,1].map(A=>{let d=i(a-1)[A],u=i(a)[A],m=i(a+1)[A],f=i(a+2)[A];return .5*(2*u+(m-d)*r+(2*d-5*u+4*m-f)*r*r+(3*u-d-3*m+f)*r*r*r)})};function _3(e,o,n){let t=z3(o?D3:T3,n),a=(A,d)=>$r(0,1-Fu(n-A)/d),r=$r(0,Xr(1,(t[0]-.35)/.3)),i=1;return e===1&&(i+=o?.13*a(.5,.09):.1*a(.34,.07)-.05*a(.46,.12)),e>=2&&e<=4&&(i+=r*(o?.022*Gs(n*ll*11)+(e===2?0:.1*a(.5,.06)):.016*Gs(n*ll*14)+.055*a(.41,.05)-.045*a(.56,.1))),e===5&&(i-=o?.05:.03*a(.4,.2)),[t[0]*i,t[1]*i]}function L3(e){let o={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},t=(i,A,d,u,m)=>(i.pos.push(...A),i.nor.push(...d),i.part.push(...u),i.ink.push(...m),i.pos.length/3-1);e.forEach((i,A)=>{let d=A*7%10/10,u=(f,s)=>f.forEach(([h,c,p,g,B],y)=>{let x=f[$r(0,y-1)],b=f[Xr(f.length-1,y+1)],w=-(b[1]-x[1])/(Fu(b[0]-x[0])+1e-6);for(let v=0;v<s;v++){let l=v/s*ll,E=Q3(1,w),I=t(o,[c*Gs(l),g+p*Oa(l),h],[Gs(l)/E,Oa(l)/E,w/E],[A,0,d,i],B);if(y){let C=I-s,S=I-v+(v+1)%s;o.index.push(C,S-s,I,S-s,S,I)}}}),m=(f,s,h)=>f.forEach((c,p)=>{let g=t(o,[c[0]-s,c[1],c[2]],[0,1,0],[A,0,d,i],h);t(o,[c[0]+s,c[1]+s,c[2]],[0,1,0],[A,0,d,i],h),p&&o.index.push(g-2,g-1,g,g-1,g+1,g)});if(i<6){let f=k3*_u[i],s=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][i],h=s.map(p=>p*.42),c=_u[i];u([[-.03,3e-4,3e-4,0,h],[-.0285,.0026,.0024,0,h],[-.024,.0033,.003,0,h],[-.0205,.0024,.0024,0,h],[-.016,.0044,.0044,4e-4,s],[-.008,.0054,.0052,6e-4,s],[-.001,.004,.004,0,s],[.004,.0032,.0031,0,h],[.014,.0036,.0034,-4e-4,h],[.026,.0026,.0025,-.0012,h],[.035,4e-4,4e-4,-.002,h]].map(([p,g,B,y,x])=>[p*c,g*c,B*c,y*c,x]),8);for(let p of[-1,1]){m([[p*.0014,.002,-.0275],[p*.007,.006,-.0385],[p*.012,.0085,-.048]].map(g=>g.map(B=>B*c)),42e-5*c,[.1,.075,.055]),m([[p*.0118,.0084,-.0476],[p*.013,.009,-.05]].map(g=>g.map(B=>B*c)),.0011*c,[.16,.1,.05]);for(let g of[-.016,-.009,-.003])m([[p*.003,-.003,g],[p*.009,-.004,g-.003],[p*.012,-.013,g-.001]].map(B=>B.map(y=>y*c)),4e-4*c,[.08,.06,.045])}for(let p of[-1,1])for(let g of[1,0]){let y=[.34,.72,1],x=g?5e-4:-.0085,b=t(o,[p*.0028*c,.0016,x*c],[0,1,0],[A,p*(1+g),0,i],[0,0,0]),w=y.map(v=>Array.from({length:27},(l,E)=>{let[I,C]=_3(i,g,E/26).map(M=>M*v),S=.055*Oa(Xr(1,I)*Wa)+(g?0:.01);return t(o,[p*(.0028*c+I*f),.0016+S*f,x*c-C*f],[-p*.16*Gs(Xr(1,I)*Wa),1,0],[A,p*(1+g),v,i],[I,C,E/26])}));for(let v=0;v<26;v++){o.index.push(b,w[0][v],w[0][v+1]);for(let l of[0,1])o.index.push(w[l][v],w[l+1][v],w[l][v+1],w[l][v+1],w[l+1][v],w[l+1][v+1])}}}else if(i===To){let f=[.016,.014,.013],s=[.62,.37,.03],h=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,f],[-.0172,.0034,.0032,-.001,f],[-.0135,.0043,.0042,-6e-4,f],[-.0112,.004,.004,0,s],[-.0085,.0068,.0066,8e-4,s],[-.0062,.0077,.0075,.001,f],[-.001,.0076,.0074,8e-4,f],[.0015,.0066,.0064,4e-4,s],[.004,.008,.0076,2e-4,s],[.0058,.0085,.0081,0,f],[.011,.0084,.0079,-8e-4,f],[.0128,.0078,.0074,-.0012,h],[.0168,.0052,.005,-.0024,h],[.019,4e-4,4e-4,-.0032,h]],10);for(let c of[-1,1]){m([[c*.0012,.0016,-.0168],[c*.0036,.0052,-.0205],[c*.0052,.0034,-.0238]],45e-5,f),[-.008,-.004,.001].forEach((p,g)=>m([[c*.0045,-.004,p],[c*.0085,-.0075,p+.001+.002*g],[c*.0075,-.0125,p+.003+.003*g]],g===2?.0013:7e-4,g===2?[.42,.22,.02]:f));for(let p of[0,1])a(A,c,p,p?.0125:.0185,p?.0052:.0068,[c*.0052,.0062,p?-.001:-.004],i,.28)}}else{let f=[.1,.3,.06],s=[.02,.2,.52],h=[.012,.022,.03],c=[.03,.16,.12],p=[[-.033,4e-4,4e-4,0,c],[-.032,.0048,.0036,0,c],[-.0285,.0062,.0046,0,c],[-.025,.005,.004,0,c],[-.0238,.0022,.0022,0,h],[-.0215,.0046,.0048,2e-4,f],[-.014,.0062,.0068,8e-4,f],[-.007,.0052,.0056,4e-4,f],[-.003,.0034,.0034,0,h]];for(let g=0;g<=18;g++){let B=g/18;p.push([B*.078,R3(.0032,.0021,B**.6)*(1+.22*$r(0,B-.8)*5),.0024,-.0016*Oa(B*Wa*.9)-.004*B*B,g%2?s:g%4?[.016,.11,.3]:h])}p.push([.08,3e-4,3e-4,-.004,h]),u(p,8);for(let g of[-1,1]){m([[g*.001,-.004,.078],[g*.0026,-.0042,.0865]],9e-4,h);for(let B of[0,1])a(A,g,B,.064,B?.0185:.015,[g*.003,.0062,B?-.005:-.015],i,B?-.1:.1)}}});function a(i,A,d,u,m,f,s,h){let c=s===To?7:12,p=-1;for(let g=0;g<=c;g++){let B=g/c,y=m*(s===To?Oa(Wa*(.08+.88*B))**.7:Xr(1,.22+3.2*B)**.7*(1-$r(0,(B-.72)/.28)**2.2)**.5*(d?1-.25*B:.78+.22*B)),x=-h*u*B,b=[.38,-.62].map(w=>t(n,[f[0]+A*B*u,f[1]+.04*u*Oa(B*Wa),f[2]+x-w*y],[0,1,0],[i,A*(1+d),B,s],[B*u,w*y,w>0?0:1]));p>=0&&n.index.push(p,p+1,b[0],p+1,b[1],b[0]),p=b[0]}}let r=i=>{let A=new et;for(let[d,u,m]of[["position",3,i.pos],["normal",3,i.nor],["part",4,i.part],["ink",3,i.ink]])A.setAttribute(d,new Ye(m,u));return A.setIndex(i.index),A.boundingSphere=new $t(new Z,1e4),A};return{solid:r(o),clear:r(n)}}var F3=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Hu=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,H3=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,N3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Hu}
${H3}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),P3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Hu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Nu({scene:e,phone:o=!1}){let n=o?Lu.light:Lu.full,t=n.length,a=Array.from({length:t},()=>new Bt),r=Array.from({length:t},()=>new Bt),i={value:0},{solid:A,clear:d}=L3(n),u={flyAt:{value:a},flyHow:{value:r},flyClock:i},m=(p,g,B)=>{let y=new Re(p,new Tt({uniforms:u,vertexShader:F3(t),fragmentShader:g,side:nt,fog:!1,...B}));return y.frustumCulled=!1,y.visible=!1,y.matrixAutoUpdate=!1,e.add(y),y},f=m(A,N3,{}),s=m(d,P3,{transparent:!0,depthWrite:!1});f.name="insects",s.name="insect_wings",s.renderOrder=3;let h=p=>n.flatMap((g,B)=>(p==="butterfly"?g<6:g===p)?[B]:[]);function c(p,g,B,y,x,b,w,v,l=1){a[p].set(g,B,y,x),r[p].set(b,w,v,l)}return{mesh:f,wings:s,roll:n,of:h,pose:c,at:a,how:r,clock:i,held:!1,away:p=>{r[p].w=0},show(){f.visible=r.some(p=>p.w>0),s.visible=n.some((p,g)=>p>=To&&r[g].w>0)}}}var G3=e=>Math.min(1,Math.max(0,e));function Jo(e){let o=G3(e);return o*o*(3-2*o)}function Pu(e,o,n,t,a=.02){let r=n-a;if(!e||r<-.05||r>.055)return n;let i=(o-e.x0)/e.cw-.5,A=(t-e.z0)/e.ch-.5,d=Math.floor(i),u=Math.floor(A),m=e.N;if(d<2||d>=m-3||u<2||u>=m-3)return n;let f=i-d,s=A-u,h=0;for(let p=0,g=d-2+m*(u-2);p<6;p++,g+=m){let B=p===0?1-s:p===1?4-3*s:p===2?6-2*s:p===3?4+2*s:p===4?1+3*s:s,y=e.h;h+=B*((1-f)*y[g]+(4-3*f)*y[g+1]+(6-2*f)*y[g+2]+(4+2*f)*y[g+3]+(1+3*f)*y[g+4]+f*y[g+5])}let c=h/256-n;return n+Math.max(-.011,Math.min(.011,c))*Jo((.054-r)/.035)*Jo((r+.05)/.031)*Jo((.036-Math.abs(c))/.02)}function g0(e,o){let n=Math.sqrt(Math.min((e-10.75)**2+(o-15.08)**2,(e+8.9)**2+(o+18.1)**2)),t=.57*Math.sin(.63*e+.42*o)+.43*Math.sin(1.37*o-.89*e+1.6);return 1-Jo((n-1.16)/1.81)*(1-.68*Jo((t-.22)/.69))}function Gu(e,o){let n=Jo((o-13.55)/1.67),t=10.6-.29*Jo((o-11.45)/2.75)+.06*n;return Math.abs(e-t)-(.27+.13*n)}function Ou(e,o){return Math.max(11.85-o,o-15.66,Gu(e,o))}function O3(e,o){let n=e<10.45?1.7:4.4,t=Jo((o-12.2)/.9);return Gu(e,o)+t*(.085*Math.sin(2.7*o+n)+.045*Math.sin(6.1*o+2.3*n))-.4*Jo((o-14.05)/1.05)}function Wu(e,o){return Jo((o-11.65)/1.3)*Jo((15.7-o)/.45)*(1-Jo(O3(e,o)/.31))}function Uu(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var mt={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},fl=`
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
`,qu=`float sandCove(vec2 q){
  float radius=min(length(q-vec2(10.75,15.08)),length(q+vec2(8.9,18.1)));
  float bare=.57*sin(.63*q.x+.42*q.y)+.43*sin(1.37*q.y-.89*q.x+1.6);
  return 1.-smoothstep(1.16,2.97,radius)*(1.-.68*smoothstep(.22,.91,bare));
}
`,v0=`${qu}float turfRim(vec2 q,float y,float some){
  float h=y-.02; if(h>.115)return 1.;
  float d=max(0.,(.5-groundMask(coastPoint(q)).a)*16.); if(d>1.64&&h>.025)return 1.;
  float inset=mix(d,max(h*24.,0.),.36), lip=smoothstep(-.27,.27,inset-.10-.43*sandCove(q))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5);
  return smoothstep(.46,.60,lip+.10*(some-.5));
}
`,Vu=`
${Al}
uniform float uSea, uBankTime;
${qu}vec3 paintBank(vec3 c,vec3 p,float px){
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
`;var{sin:Oo,cos:Qr,PI:dl,min:W3,max:U3,abs:hl,hypot:Ku,sqrt:ju}=Math,qa=2*dl,q3=(e,o,n)=>e+(o-e)*n,x0=[36,52],kn=.02,ml=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],V3=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],K3=(e,o)=>{let n=e-mt.centre[0],t=o-mt.centre[1];return hl(n*mt.axis[0]+t*mt.axis[1])<5.5&&hl(t*mt.axis[0]-n*mt.axis[1])<2.4},Yu=[-.72,-.17];function Ju(e){let o=5190,n=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,t=[];for(let a of ml){let r=[];for(let i=0;i<9e3&&r.length<a.pads;i++){let A=n()*qa,d=a.r*ju(n()),u=a.at[0]+Qr(A)*d*1.25,m=a.at[1]+Oo(A)*d,f=n()*qa,s=n(),h=e(u,m);if(h==null||h<Yu[0]||h>Yu[1]||V3.some(([p,g,B])=>Ku(u-p,m-g)<B)||K3(u,m))continue;let c=.085+.085*s**1.3;r.some(p=>Ku(p[0]-u,p[2]-m)<.98*(p[3]+c))||r.push([u,h,m,c,f,s])}t.push(...r)}return{pads:t}}function Xu(e,{level:o,time:n},t=!1){let a=Ju(e).pads,r=[],i=[],A=[],d=[],u=t?16:22,m=(p,g,B)=>(r.push(...p),i.push(g[0],g[1]),A.push(...B),r.length/3-1);for(let[p,,g,B,y,x]of a){let b=x>.82?.02:.004,w=[0,.5,.86,1],v=r.length/3;w.forEach((l,E)=>{for(let I=0;I<=u;I++){let C=y+.2+(qa-.4)*I/u,S=1+.03*Oo(C*5+x*30)+.02*Oo(C*9),M=B*l*(E?S:0),Q=E?1:0;m([p+Qr(C)*M*Q,kn+.007+b*l**4*(1+.5*Oo(C*3+x*9))+.0025*l*l*Oo(C*4+x*20),g+Oo(C)*M*Q],[p,g],[x*.9,(C-y)/qa,l])}});for(let l=0;l<w.length-1;l++)for(let E=0;E<u;E++){let I=v+l*(u+1)+E;l&&d.push(I,I+1,I+u+1),d.push(I+1,I+u+2,I+u+1)}}let f=a.filter((p,g)=>g%4===1&&p[5]<.8);f.forEach(([p,,g,B,y,x],b)=>{let w=y+3,v=p+Qr(w)*B*1.05,l=g+Oo(w)*B*1.05,E=.07+.02*(x*7.3%1),I=b%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([S,M,Q,z,T],R)=>{for(let D=0;D<S;D++){let k=y+(D+R*.37)/S*qa,_=E*M,G=q3(1.35,Q,I),H=Qr(k),F=Oo(k),P=r.length/3;for(let L=0;L<=3;L++)for(let O=-1;O<=1;O++){let U=L/3,V=z/.024*.3*E*Oo(dl*W3(1,.12+U*.8))**.8*(L===3?.1:1)*O,ee=_*Oo(G)*U+_*.22*U*U-_*.16*(1-hl(O))*Oo(dl*U);m([v+H*(_*Qr(G)*U+.006)-F*V,kn+.012+.004*R+ee,l+F*(_*Qr(G)*U+.006)+H*V],[p,g],[T+x*.9,O,U])}for(let L=0;L<3;L++)for(let O=0;O<2;O++){let U=P+L*3+O;d.push(U,U+1,U+3,U+1,U+4,U+3)}}}),I===1)for(let S=0;S<14;S++){let M=S*2.4,Q=.004+.016*ju(S/14),z=Qr(M),T=Oo(M),R=kn+.03+.014*(1-S/20),D=r.length/3;m([v+z*Q*.5-T*.002,kn+.018,l+T*Q*.5+z*.002],[p,g],[3,0,0]),m([v+z*Q*.5+T*.002,kn+.018,l+T*Q*.5-z*.002],[p,g],[3,0,0]),m([v+z*Q*1.3,R,l+T*Q*1.3],[p,g],[3,0,1]),d.push(D,D+1,D+2)}});let s=new et;s.setAttribute("position",new Ye(r,3)),s.setAttribute("floats",new Ye(i,2)),s.setAttribute("made",new Ye(A,3)),s.setIndex(d),s.computeVertexNormals();{let p=s.attributes.normal;for(let g=0;g<p.count;g++)p.getY(g)<0&&p.setXYZ(g,-p.getX(g),-p.getY(g),-p.getZ(g))}let h=new Ft({side:nt});h.name="water_lilies",h.customProgramCacheKey=()=>"water-lilies",h.onBeforeCompile=p=>{Object.assign(p.uniforms,{lilyLevel:o,lilyTime:n}),p.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+p.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${kn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(kn-.05).toFixed(3)}, floats.y), smoothstep(${x0[0].toFixed(1)}, ${x0[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),p.fragmentShader=`varying vec3 vLily;
`+p.fragmentShader.replace("#include <color_fragment>",Y3)};let c=new Re(s,h);return c.name="water_lilies",c.userData.pads=a.length,c.userData.flowers=f.length,s.computeBoundingSphere(),c}var ul={toward:[-.866,-.5],run:1.02};function $u(e,{level:o},n=!1){let t=n?9:14,a=[],r=[],i=[];for(let[m,,f,s,h]of Ju(e).pads){let c=U3(.03,kn-e(m,f)),p=c*ul.run;for(let[g,B,y,x,b,w]of[[-.012,-.008,1.02,1.2,0,.34],[ul.toward[0]*p,ul.toward[1]*p,.84,1.1+.35*c,c/1.33,.52*Math.exp(-c*.9)]]){let v=a.length/3,l=m+g,E=f+B,I=(C,S,M)=>{a.push(l+Qr(S)*s*C,kn+.0035,E+Oo(S)*s*C),r.push(b,M)};I(0,0,w);for(let[C,S]of[[y*.82,w],[y*x,0]])for(let M=0;M<t;M++)I(C,h+M/t*qa,S);for(let C=0;C<t;C++){let S=v+1+C,M=v+1+(C+1)%t;i.push(v,M,S,S,M,S+t,M,M+t,S+t)}}}let A=new et;A.setAttribute("position",new Ye(a,3)),A.setAttribute("shade",new Ye(r,2)),A.setIndex(i),A.computeBoundingSphere();let d=new Tt({uniforms:{lilyLevel:o},transparent:!0,depthWrite:!1,fog:!1,side:nt,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${kn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(x0[0]*.7).toFixed(1)}, ${x0[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Re(A,d);return u.name="lily_shade",u.renderOrder=2,u}var Y3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Os=.02,pl=new Z(14,0,0),Va={c:new Z(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Zu(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let n=o;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Ka=(e,o,n)=>{let t=Math.min(1,Math.max(0,(n-e)/(o-e)));return t*t*(3-2*t)};function j3(e,o={},{side:n=nt,blending:t=k1}={}){return new Tt({uniforms:{uColor:{value:new tt},uColor2:{value:new tt},uAlpha:{value:1},uT:{value:0},...o},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:t,fog:!1})}function ed({scene:e,camera:o,groundY:n,still:t=!1,lightTier:a=!1,wind:r=null,seed:i=Math.random()*1e9|0}){let A=Zu(i),d=(j,$)=>j+($-j)*A(),u=0,m=new Z,f=new Z;function s(j,$,ae=.7){o.getWorldDirection(m),m.y=0,m.lengthSq()<1e-6&&m.set(0,0,-1),m.normalize();let he=Math.atan2(m.x,m.z)+(A()-.5)*ae,ue=d(j,$);return new Z(o.position.x+Math.sin(he)*ue,0,o.position.z+Math.cos(he)*ue)}let h=Nu({scene:e,phone:a}),c=h.of("butterfly").map(j=>({id:j,ph:A()*10,pos:new Z,vel:new Z,goal:null,rest:0,h:.85,yaw:A()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),p=[],g={x0:-14,x1:38,z0:-20,z1:18},B=()=>!1;function y(j,$,ae){for(let he=0;he<30;he++){let ue=j?new Z(j.x+d(-ae,ae),0,j.z+d(-ae,ae)):new Z(d(g.x0,g.x1),0,d(g.z0,g.z1));if(!(j&&Math.hypot(ue.x-j.x,ue.z-j.z)<$)&&n(ue.x,ue.z)>.25&&!B(ue.x,ue.z))return ue}return null}let x=!1,b=!1,w=d(15,35);function v(j){let $=c[0],ae=j?new Z(j.x,0,j.z):y(s(5,8,.3),0,1.5);return ae?($.pos.set(ae.x,n(ae.x,ae.z)+$.h,ae.z),$.goal=y(ae,1,3),b=!0,!0):!1}let l=(j,$)=>(j[0]-$[0])**2+(j[1]-$[1])**2+(j[2]-$[2])**2;function E(j,$){let ae=p.filter(he=>he[3]>1&&!c.some(ue=>ue!==j&&ue.perch&&l(ue.perch,he)<.06));return ae.length?(j.perch=$||ae[Math.floor(A()*ae.length)],j.sat=0,j.stay=d(9,26),!0):!1}function I(j,$,ae,he){let ue=j.perch,Me=f.set(ue[0]-j.pos.x,0,ue[2]-j.pos.z),Se=Me.length(),We=ue[1]+.012;if(j.sat){j.sat+=$,j.pos.lerp(f.set(ue[0],We,ue[2]),Math.min(1,$*5));let st=.16+1.3*Ka(-.1,.75,Math.sin(ae*.55)+.35*Math.sin(ae*1.9));j.open+=(st-j.open)*Math.min(1,$*3.2),(j.sat>j.stay||o.position.distanceToSquared(j.pos)<.12)&&(j.perch=null,j.rest=0,j.goal=y(j.pos,2,6)||y()||j.goal,j.vel.set(0,0,.6))}else{let st=Math.min(1.1,.25+Se*.9),Et=Math.atan2(Me.z,Me.x)+Math.min(1,Se)*(.8*Math.sin(ae*.9)+.5*Math.sin(ae*2.3));j.vel.lerp(f.set(Math.cos(Et)*st,0,Math.sin(Et)*st),Math.min(1,$*4)),Se<.25?(j.pos.x+=(ue[0]-j.pos.x)*Math.min(1,$*3.5),j.pos.z+=(ue[2]-j.pos.z)*Math.min(1,$*3.5)):j.pos.addScaledVector(j.vel,$);let at=We+Math.min(.7,Se*.6)+.06*Math.sin(ae*3.1)*Math.min(1,Se);j.pos.y+=(at-j.pos.y)*Math.min(1,$*3),j.vel.lengthSq()>1e-4&&Se>.12&&(j.yaw=Math.atan2(-j.vel.x,-j.vel.z)),j.open=.22+1.02*(.5+.5*Math.sin(ae*24)),Se<.02&&Math.abs(We-j.pos.y)<.02&&(j.sat=.001)}h.pose(j.id,j.pos.x,j.pos.y,j.pos.z,j.yaw,.03*Math.sin(ae*1.3),j.sat?.22:.1,j.open,he)}let C=h.of(To).map(j=>({id:j,from:null,to:null,t0:0,fly:1,hold:1,ph:A()*9,yaw:0}));function S(j){let $=j.to||p[Math.floor(A()*p.length)],ae=null;for(let he=0;he<14;he++){let ue=p[Math.floor(A()*p.length)],Me=l(ue,$);Me>.004&&!C.some(Se=>Se.to===ue)&&(!ae||Me<l(ae,$)&&A()<.85)&&(ae=ue)}j.from=$,j.to=ae||$,j.t0=u,j.fly=.7+Math.sqrt(l(j.from,j.to))/.85,j.hold=d(1.2,5)}function M(){if(!p.length||t&&!Q){C.forEach(j=>h.away(j.id));return}for(let j of C){(!j.to||u-j.t0>j.fly+j.hold)&&S(j);let $=Math.min(1,(u-j.t0)/j.fly),ae=Ka(0,1,$),he=Math.sin($*Math.PI),ue=u*1.7+j.ph,Me=[0,1,2].map(st=>j.to[st]-j.from[st]),Se=$>=1,We=Se?.9*Math.sin(ue*.8):0;if($<.85&&Me[0]*Me[0]+Me[2]*Me[2]>1e-4){let st=Math.atan2(-Me[0],-Me[2]);j.yaw+=Math.atan2(Math.sin(st-j.yaw),Math.cos(st-j.yaw))*.12}h.pose(j.id,j.from[0]+Me[0]*ae+.05*he*Math.sin(ue*3.1),j.from[1]+Me[1]*ae+.012+he*(.07+.05*Math.sin(ue*2.3)),j.from[2]+Me[2]*ae+.05*he*Math.cos(ue*2.7),j.yaw+We,.1*he*Math.sin(ue*3.1),Se?.35+.08*Math.sin(ue*4):-.12,Se?0:1)}}let Q=!1;function z(j){if(x||(x=!0,c.forEach($=>{let ae=y();ae&&($.pos.set(ae.x,n(ae.x,ae.z)+.85,ae.z),$.goal=y(ae,2,8))})),t&&!b){c.forEach($=>h.away($.id));return}if(!t&&u>=w){let $=c[Math.floor(A()*c.length)],ae=y(s(4,9,.5),0,1.5);ae&&($.goal=ae),w=u+d(30,70)}c.forEach(($,ae)=>{if(!$.goal)return;let he=u+$.ph,ue=!t||$===c[0]||$.stay>1e5?1:0;if($.perch){I($,j,he,ue);return}let Me=f.set($.goal.x-$.pos.x,0,$.goal.z-$.pos.z),Se=Me.length();if(Se<.6&&($.rest+=j,$.rest>d(.5,3))){if(p.length&&A()<.3&&E($))return;$.goal=A()<.75?y($.pos,2,7)||$.goal:y()||$.goal,$.rest=0}let We=Math.atan2(Me.z,Me.x)+1.1*Math.sin(he*.9)+.6*Math.sin(he*2.3+ae),st=(Se<.6?.35:1.1)*(.75+.35*Math.sin(he*3.1));if($.vel.lerp(new Z(Math.cos(We)*st,0,Math.sin(We)*st),Math.min(1,j*3)),B($.pos.x,$.pos.z)){let Wt=y();Wt&&($.pos.set(Wt.x,n(Wt.x,Wt.z)+$.h,Wt.z),$.goal=y(Wt,2,8)||Wt)}else B($.pos.x+$.vel.x*j,$.pos.z+$.vel.z*j)?($.vel.multiplyScalar(-.6),$.goal=y($.pos,2,7)||y()||$.goal):$.pos.addScaledVector($.vel,j);B($.goal.x,$.goal.z)&&($.goal=y($.pos,2,7)||y()||$.goal);let Et=Math.sin(he*24)*(Math.sin(he*.7+ae)>-.55?1:.12),at=n($.pos.x,$.pos.z);!(at>.1)&&$.goal&&($.goal=y($.pos,0,4)||y()),$.pos.y+=(Math.max(at,.02)+$.h+.3*Math.sin(he*.8+ae)+.08*Et-$.pos.y)*Math.min(1,j*4),$.vel.lengthSq()>1e-6&&($.yaw=Math.atan2(-$.vel.x,-$.vel.z)),$.open=.22+1.02*(.5+.5*Et),h.pose($.id,$.pos.x,$.pos.y,$.pos.z,$.yaw,.15*Math.sin(he*1.7),.12,$.open,ue)})}let T=h.of(Ua).map(j=>({id:j,pos:new Z,yaw:0,from:new Z,to:new Z,t0:0,hold:0})),R=null,D=d(8,18);function k(){o.getWorldDirection(m);let j=ml.filter(({at:[$,ae]})=>{let he=$-o.position.x,ue=ae-o.position.z,Me=Math.hypot(he,ue);return Me>2&&Me<24&&(he*m.x+ue*m.z)/Me>.3});if(j.length){let{at:[$,ae]}=j[Math.floor(A()*j.length)];return new Z($,Os,ae)}for(let $=0;$<24;$++){let ae=s(3,16,1.1),he=n(ae.x,ae.z);if(he>-.25&&he<.18)return ae.y=Math.max(he,Os),ae}return null}function _(j){let $=j||k();if(!$)return!1;let ae=A()<.6?1:2;return R={t0:u,dur:d(26,48),c:$,n:ae},T.forEach((he,ue)=>{he.from.set($.x+d(-1,1),$.y+d(.9,1.4),$.z+d(-1,1)),he.to.copy(he.from),he.t0=u,he.hold=d(.6,2),he.pos.copy(he.from),ue>=ae&&h.away(he.id)}),!0}function G(){if(!R){!t&&u>=D&&!_()&&(D=u+10);return}let j=u-R.t0;if(j>R.dur){R=null,T.forEach($=>h.away($.id)),D=u+d(14,40);return}T.forEach(($,ae)=>{if(ae>=R.n)return;let he=(u-$.t0)/.45;if(he>=1&&u-$.t0>.45+$.hold){$.from.copy($.pos);let We=R.c;$.to.set(We.x+d(-2.2,2.2),0,We.z+d(-2.2,2.2)),$.to.y=Math.max(n($.to.x,$.to.z),Os)+d(.85,1.5),j>R.dur-2&&($.to.y+=6),$.t0=u,$.hold=d(.5,2.2)}let ue=Ka(0,1,Math.min(1,he));$.pos.lerpVectors($.from,$.to,ue),$.pos.y+=.02*Math.sin(u*7+ae);let Me=$.to.clone().sub($.from);if(Me.lengthSq()>1e-6){let We=Math.atan2(-Me.x,-Me.z);$.yaw+=Math.atan2(Math.sin(We-$.yaw),Math.cos(We-$.yaw))*.2}let Se=he>0&&he<1?Math.sin(he*Math.PI):0;h.pose($.id,$.pos.x,$.pos.y,$.pos.z,$.yaw,.12*Math.sin(u*2.1+ae)*(1-Se),-.3*Se,1,Math.max(0,Math.min(1,j/.8,(R.dur-j)/.8)))})}let H=zu({scene:e,camera:o,rand:A}),F=d(4,7),P=new co,L=new je,O=new Z(10,Os+.4,0),U=(j,$)=>{let ae=n(j,$);return ae===0||ae<-.2},V=[0,1,2,3,4,5,6,7].map(j=>[7*Math.cos(j*Math.PI/4),7*Math.sin(j*Math.PI/4)]),ee=[10.75,15.08],q=j=>U(j.x,j.z)&&Math.hypot(j.x-ee[0],j.z-ee[1])>20&&V.every(([$,ae])=>n(j.x+$,j.z+ae)<.05),N=j=>[0,1,2,3,4,5,6,7].some($=>{let ae=$*Math.PI/4;return[11,16,21].some(he=>n(j.x+Math.cos(ae)*he,j.z+Math.sin(ae)*he)>.05)});function W(){for(let j=0;j<80;j++){let $=new Z(d(-40,62),Os+.4,d(-38,48)),ae=$.distanceTo(o.position);if(P.containsPoint($)&&ae>8&&ae<O.distanceTo(o.position)+4&&q($)&&N($))return $}for(let j=0;j<24;j++){let $=s(12,40,.8);if(q($))return $}return null}function oe(j){o.updateMatrixWorld(),L.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),P.setFromProjectionMatrix(L);let $=j||W();if(!$)return!1;let ae=A()<.35?1:A()<.55?2:3,he=[$];for(let ue=1;ue<ae;ue++)he.push(A()<.45?he[ue-1]:W()||he[ue-1]);return H.school(he)}let ne=!1;function te(j){if(ne=j,j)for(let $ of[...H.fishes,...Object.values(H.parts).flat().map(ae=>ae.mesh)])$&&($.visible=!1)}function J(j){ne||(H.update(j),!H.active&&!t&&u>=F&&(F=u+(oe()?d(12,22):2)))}let K=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,Y=Array.from({length:5},()=>{let j=j3(K),$=new Re(new Sn(.13,.21),j);return $.visible=!1,e.add($),{l:$,m:j,st:null}}),se=d(4,10);function ie(j){let $=Y.find(Me=>!Me.st);if(!$)return;let ae=d(0,Math.PI*2),he=Va.r*Math.sqrt(A()),ue=j||new Z(Va.c.x+Math.cos(ae)*he,d(Va.y0,Va.y1),Va.c.z+Math.sin(ae)*he);$.st={t0:u,p0:ue.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),spin:d(2,5),drift:new Te(d(.15,.45),d(-.15,.15)),landed:-1},$.m.uniforms.uColor.value.set(A()<.6?"#7d9a3c":A()<.5?"#b7a640":"#a7863a"),$.l.visible=!0,$.l.position.copy(ue)}function re(){!t&&u>=se&&(o.position.distanceTo(Va.c)<70&&ie(),se=u+d(6,16)),Y.forEach(j=>{let $=j.st;if(!$)return;let ae=u-$.t0;if($.landed<0){let he=$.p0.y-$.fall*ae,ue=$.p0.x+$.drift.x*ae+$.sway*Math.sin(ae*6.283/$.per+$.ph),Me=$.p0.z+$.drift.y*ae+$.sway*.6*Math.cos(ae*6.283/$.per+$.ph),Se=n(ue,Me)+.03;j.l.position.set(ue,Math.max(he,Se),Me),j.l.rotation.set(ae*$.spin,ae*$.spin*.7+$.ph,.9*Math.sin(ae*6.283/$.per+$.ph)),he<=Se&&($.landed=u,j.l.rotation.set(-Math.PI/2+d(-.3,.3),0,d(0,6)))}else{let he=(u-$.landed)/6;j.m.uniforms.uAlpha.value=1-Ka(.5,1,he),he>1&&(j.st=null,j.l.visible=!1,j.m.uniforms.uAlpha.value=1)}})}let fe=1.45;function Ae(){let j=[],$=[],ae=[],he=[],ue=[],Me=$e=>new tt($e),Se=Me("#f3f4f2"),We=Me("#a4adb5"),st=Me("#e9bd3c"),Et=Me("#1c1c1c");function at($e,Mt,io,Gt){return j.push($e[0],$e[1],$e[2]),$.push(Mt.r,Mt.g,Mt.b),ae.push(io),he.push(Gt[0],Gt[1],Gt[2]),j.length/3-1}function an($e,Mt,io,Gt,Nt,bn,Fo=12,Bn=10,ba=0){let Pi=j.length/3;for(let In=0;In<=Bn;In++){let ct=In/Bn*Math.PI,yo=Math.cos(ct),Er=Math.sin(ct);for(let Ba=0;Ba<=Fo;Ba++){let ks=Ba/Fo*Math.PI*2,Ia=Er*Math.cos(ks),cn=Er*Math.sin(ks),Wg=typeof bn=="function"?bn(Ia,cn,yo):bn,S1=1-ba*Math.max(0,-yo);at([Ia*Gt*S1,Mt+cn*Nt*S1,$e+yo*io],Wg,-9,[Ia/Gt,cn/Nt,yo/io].map((Ug,Ny,qg)=>Ug/Math.hypot(...qg)))}}for(let In=0;In<Bn;In++)for(let ct=0;ct<Fo;ct++){let yo=Pi+In*(Fo+1)+ct,Er=yo+Fo+1;ue.push(yo,Er,yo+1,yo+1,Er,Er+1)}}an(0,0,.26,.062,.06,($e,Mt)=>Mt>.35&&Math.abs($e)<.85?We:Se,12,10,.45),an(.265,.04,.06,.042,.045,($e,Mt,io)=>io>.2&&Mt>.25&&Math.abs($e)>.55&&Math.abs($e)<.85?Et:Se,8,6),an(.345,.03,.05,.012,.016,st,6,5);{let $e=j.length/3,Mt=[0,1,0];at([0,.012,-.18],Se,-9,Mt),at([-.065,.006,-.33],Se,-9,Mt),at([.065,.006,-.33],Se,-9,Mt),at([0,.006,-.315],Se,-9,Mt),ue.push($e,$e+1,$e+3,$e,$e+3,$e+2)}let Wt=fe/2,Ro=.36,Rs=$e=>$e<Ro?.06+.04*$e/Ro:.1-.62*($e-Ro),Ni=$e=>$e<Ro?-.12+.005*$e/Ro:-.115-.3*($e-Ro);for(let $e of[1,-1]){let Mt=j.length/3,io=14;for(let Gt=0;Gt<=io;Gt++){let Nt=.05+(Wt-.05)*Gt/io,bn=Rs(Nt),Fo=Ni(Nt),Bn=Math.max(0,(Nt-(Wt-.16))/.16),ba=Fo+(bn-Fo)*Math.pow(Bn,1.5)*.92;at([$e*Nt,.03,bn],Se,$e*Nt,[0,1,0]),at([$e*Nt,.03,ba],Se,$e*Nt,[0,1,0])}for(let Gt=0;Gt<io;Gt++){let Nt=Mt+2*Gt;ue.push(Nt,Nt+1,Nt+2,Nt+1,Nt+3,Nt+2)}}for(let $e=0;$e<ue.length;$e+=3){let[Mt,io,Gt]=[ue[$e],ue[$e+1],ue[$e+2]];if(ae[Mt]===-9)continue;let Nt=j[io*3]-j[Mt*3],bn=j[io*3+2]-j[Mt*3+2],Fo=j[Gt*3]-j[Mt*3],Bn=j[Gt*3+2]-j[Mt*3+2];bn*Fo-Nt*Bn<0&&(ue[$e+1]=Gt,ue[$e+2]=io)}let sn=new et;return sn.setAttribute("position",new Ye(j,3)),sn.setAttribute("color",new Ye($,3)),sn.setAttribute("span",new Ye(ae,1)),sn.setAttribute("normal",new Ye(he,3)),sn.setIndex(ue),sn.boundingSphere=new $t(new Z,1),sn}let we=`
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
    }`,Ee=`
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
    }`,ve=Ae(),Qe=5,be=new Tt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new Z(.84,.24,.485).normalize()}},vertexShader:we,fragmentShader:Ee,side:nt,fog:!1}),ce=new Vt;ce.visible=!1,e.add(ce);let le=Array.from({length:Qe},()=>{let j=be.clone(),$=new Re(ve,j);return $.frustumCulled=!1,ce.add($),{g:$,m:j,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:A()*6.28}}),xe=null,ze=d(6,12),Le=new Z,Ge=new Z,ye=new Z,qe=new Z,Ce=new Z,Fe=new Z,X=new je,ge=new Z(0,1,0),Be=new Xt,Oe=new Z(0,0,1);function ke(){o.getWorldDirection(m),m.y=0,m.lengthSq()<1e-6&&m.set(0,0,-1),m.normalize();let j=pl.clone().sub(o.position).setY(0);j.lengthSq()<1&&j.copy(m),j.normalize();let $=new Z(-j.z,0,j.x),ae=pl.clone().addScaledVector(j,d(80,110)).addScaledVector($,d(-5,15)).setY(0),he=A()<.35,ue=pl.clone().addScaledVector($,he?d(2,16):d(24,34)).addScaledVector(j,d(-8,8)).setY(0),Me=2+Math.floor(A()*(Qe-2)),Se=ae.distanceTo(ue),We=$.clone().multiplyScalar(.12).addScaledVector(j,-1).normalize(),st=d(3.4,4.4),Et=d(5,9);xe={t0:u,n:Me,from:ae,mid:ue,L1:Se,on:We,speed:st,hold:Et,h0:d(12,16),h1:d(9,13),dur:Et+3+(Se+60)/st},le.forEach((at,an)=>{at.g.visible=an<Me,at.r=d(5,10),at.w=(A()<.75?1:-1)*d(6.5,8.5)/at.r,at.ph=d(0,6.28),at.y=d(-2,2),at.bout=u+d(0,6),at.boutLen=d(1.6,3.2),at.off=[d(-6,6),d(-6,6)]}),ce.visible=!0}function dt(j,$,ae){let he=$-xe.hold,ue=.3*$+(he<=0?0:he<6?xe.speed*he*he/12:xe.speed*(he-3)),Me=ue<xe.L1?xe.from.clone().lerp(xe.mid,ue/xe.L1):xe.mid.clone().addScaledVector(xe.on,ue-xe.L1),Se=Math.min(1,ue/xe.L1),We=xe.h0+(xe.h1-xe.h0)*Se*Se*(3-2*Se),st=j.ph+j.w*$;return ae.set(Me.x+j.off[0]+j.r*Math.cos(st),We+j.y+.8*Math.sin($*.4+j.ph),Me.z+j.off[1]+j.r*Math.sin(st))}function rt(){if(!xe)if(!t&&u>=ze)ke();else return;let j=u-xe.t0;if(j>xe.dur){xe=null,ce.visible=!1,ze=u+d(25,50);return}for(let $=0;$<xe.n;$++){let ae=le[$];dt(ae,j,ae.g.position),dt(ae,j-.1,Le),dt(ae,j+.1,Ge),Fe.subVectors(Ge,Le).multiplyScalar(5),ye.copy(Ge).add(Le).addScaledVector(ae.g.position,-2).multiplyScalar(100),X.lookAt(Fe,Ce,ge),ae.g.quaternion.setFromRotationMatrix(X),qe.setFromMatrixColumn(X,0),ae.g.quaternion.multiply(Be.setFromAxisAngle(Oe,-Math.atan2(ye.dot(qe),9.8))),ae.g.scale.setScalar(Math.min(1.5,Math.max(1,ae.g.position.distanceTo(o.position)/90))),u>ae.bout+ae.boutLen&&(ae.bout=u+d(3,9),ae.boutLen=d(1.4,3));let he=Ka(ae.bout,ae.bout+.3,u)*(1-Ka(ae.bout+ae.boutLen-.3,ae.bout+ae.boutLen,u)),ue=(u-ae.bout)*2.6*6.283+ae.flapPh,Me=Math.sin(ue);ae.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+$)+he*.48*Me,ae.m.uniforms.uHand.value=-.22+he*(.3*Math.sin(ue-.7)-.05)}}for(let j of[h.mesh,h.wings])j.userData.soon=!0;function Ct(j){H.setRipples(j)}let ht=null,it=!1;function St(){let j=o.position,$=(!t||it)&&!ne&&j.x>6&&j.x<39&&j.y<9&&Math.abs(j.z)<18;if(!ht&&$){let ae=Zu(361),he=[];for(let Me=0;Me<(a?44:92);Me++){let Se=12+17*ae(),We=15*ae()-8,st=n(Se,We);st>.2&&he.push(Se,st+.33,We)}if(!he.length)return;let ue=new et;ue.setAttribute("position",new Ye(he,3)),ue.computeBoundingSphere(),ue.boundingSphere.radius+=2.5,ht=new cA(ue,new Tt({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),ht.name="meadow_seeds",e.add(ht)}ht&&(ht.visible=$,ht.material.uniforms.seconds.value=u)}function Pt(j){h.held||(h.clock.value=u%512,z(j),M(),G(),h.show())}function so(j){t||(u+=j),St(),Pt(j),J(t?0:j),re(),rt()}function de(j,$){j==="seeds"?(it=!0,St()):j==="butterflies"?v($&&new Z(...$)):j==="bees"?Q=!0:j==="settle"?c.forEach((ae,he)=>{let ue=p.filter(Me=>Me[3]>1)[he*9+3];ue&&(b=!0,ae.goal=new Z(...ue),ae.pos.set(ue[0],ue[1]+.012,ue[2]),ae.yaw=he*2.1,E(ae,ue),ae.sat=.001,ae.stay=1e6,ae.pos.y=ue[1])}):j==="dragonflies"?_($&&new Z(...$)):j==="fish"?oe($&&new Z(...$)):j==="leaf"?ie($&&new Z(...$)):j==="flock"&&ke()}function Ze(j){u+=j,St(),Pt(j),J(j),re(),rt()}return{update:so,show:de,step:Ze,setRipples:Ct,setQuiet:te,setKeepOut(j){B=j},setPerches(j){p=j},insects:h,get t(){return u},leap:H,parts:{flies:c,darters:T,bees:C,fish:H.fish,leaves:Y,flock:ce}}}function gl(e,o){if(!o)return!1;let{x:n,y:t,z:a}=e.position,r=o(n,a);return r>.04&&t-r>.8&&t-r<4.4}var Ws=new Z;function J3(e,o,n){let{x:t,y:a,z:r}=e;if(a<Math.max(.04,n(t,r))+.68)return!1;if(!o)return!0;let i=o.trunk;if(i&&Math.hypot(t-i.x,r-i.z)<(a>i.top-3?6.8:i.r+.35))return!1;for(let A of o.lines){let d=A.bx-A.ax,u=A.bz-A.az,m=kt.clamp(((t-A.ax)*d+(r-A.az)*u)/(d*d+u*u||1),0,1);if(Math.hypot(t-A.ax-d*m,r-A.az-u*m)<A.r+.35)return!1}for(let{inv:A,bb:d}of o.boxes)if(Ws.copy(e).applyMatrix4(A),Ws.x>d.min.x&&Ws.x<d.max.x&&Ws.z>d.min.z&&Ws.z<d.max.z)return!1;return!0}function td(e,o,n,t,a){if(!gl(e,o))return null;let r=e.position,i=e.getWorldDirection(new Z);if(Math.abs(i.y)>.78)return null;let A=kt.clamp(i.y*2.6,-.66,.52);i.setY(0).normalize();let d=new Z(-i.z,0,i.x),u=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],m=[[-8,.5,2.1],[-5,3.4,.85],...u.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],f=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let s of[u,m,f])for(let h of[t,-t]){let c=s.map(([b,w,v])=>r.clone().addScaledVector(i,w*a).addScaledVector(d,b*h*a).setY(r.y+A+v)),p=new AA(c),g=p.getLength(),B=Math.ceil(g/.22),y=!0,x=new Z;for(let b=0;b<=B;b++)if(p.getPointAt(b/B,x),x.distanceTo(r)<2.25||!J3(x,n,o)){y=!1;break}if(y)return{curve:p,length:g,kind:s===f?"skim":"orbit"}}return null}function od(e,o){let n=[],t=[],a=new Z,r=s=>.6436*(s.x+1.75)-.7654*(s.z+4.387),i=-1/0;if(e.traverse(s=>{if(!s.isMesh||!s.geometry.attributes.position?.array)return;let h=s.material?.name||"";if(h===o.materials.roofPaint1||h===o.materials.roofPaint2){s.updateWorldMatrix(!0,!1);let c=s.geometry.attributes.position,p=s.matrixWorld,g=p.elements,B=g[1]===0&&g[9]===0;if(n.push({p:c,world:p,upright:B}),B)for(let y=0;y<c.count;y++)i=Math.max(i,c.getY(y)*g[5]+g[13]);else for(let y=0;y<c.count;y++)i=Math.max(i,a.fromBufferAttribute(c,y).applyMatrix4(p).y)}else h.startsWith(o.prefixes.houseChimney)&&(s.updateWorldMatrix(!0,!1),t.push(r(new lt().setFromObject(s).getCenter(a))))}),!Number.isFinite(i))return null;let A=[],d=[],u=i-.08,m=1/0,f=-1/0;for(let{p:s,world:h,upright:c}of n){let p=h.elements;for(let g=0;g<s.count;g++){if(c&&s.getY(g)*p[5]+p[13]<=u||(a.fromBufferAttribute(s,g).applyMatrix4(h),a.y<=u))continue;let B=r(a);A.push({x:a.x,y:a.y,z:a.z,a:B}),m=Math.min(m,B),f=Math.max(f,B)}}for(let s=m+.8;s<=f-.8;s+=.3){if(t.some(g=>Math.abs(g-s)<1))continue;let h=new Z,c=0,p=-1/0;for(let g of A)Math.abs(g.a-s)>=.06||(h.add(g),p=Math.max(p,g.y),c++);c&&d.push(h.divideScalar(c).setY(p))}return{spots:d,yaw:Math.atan2(.7654,.6436)}}var X3=new Z(.84,.24,.485).normalize(),Zr=1.9,Tn=(e,o,n)=>e+(o-e)*n,It=(e,o,n)=>{let t=Math.min(1,Math.max(0,(n-e)/(o-e)));return t*t*(3-2*t)},$3=`varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){ vL = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Z3=`uniform vec3 uKey, uCol, uCol2; uniform int uMode; uniform float uBlink; varying vec3 vN, vL, vW; varying vec2 vUv;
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
  }`;function $n(e,o=0,n=e){return new Tt({uniforms:{uKey:{value:X3},uCol:{value:new tt(e)},uCol2:{value:new tt(n)},uMode:{value:o},uBlink:{value:0}},vertexShader:$3,fragmentShader:Z3,side:nt})}function ev(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],o=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],t=[],a=[],r=o.length;for(let A=0;A<e.length-1;A++){let d=e[A],u=e[A+1],m=u[2]-d[2],f=u[3]-d[3],s=Math.hypot(m,f);for(let h of[0,.21,.54,.82,1]){let c=d[0]+h*(u[0]-d[0]),p=d[1]+h*(u[1]-d[1]),g=Math.sin(h*Math.PI),B=It(6,14,A),y=(1-g)*(.75+3.5*B),x=d[2]+h*m+y*f/s,b=d[3]+h*f-y*m/s,w=Math.min(1,(A+h)/2,(16-A-h)/1.5);for(let v=0;v<r;v++){let l=o[v],E=v<=r/2,I=Math.sin(Math.PI*l),C=(E?1:-1)*5.2*Math.sqrt(I)*(1-l)**2,S=4.4*I+C+g*(.58+B*.41)*l,M=3.2*Math.sin(c*.042)-.034*c,Q=It(.82,1,l)*(.5-h)*(.04+.21*B),z=n.length/3;if(n.push((c+(x-c)*l+m*Q)*.001,(M+w*S)*.001,(p+(b-p)*l+f*Q)*.001),t.push(A+h,l),h>0){let T=v===r-1?z-v:z+1;a.push(z-r,T-r,z,z,T-r,T)}}}}let i=new et;return i.setAttribute("position",new Ye(n,3)),i.setAttribute("uv",new Ye(t,2)),i.setIndex(a),i.computeVertexNormals(),i.boundingSphere=new $t(new Z,.16),i}var tv=`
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
  }`;function ov(){let e=new Sn(1,1,16,5),o=e.attributes.position,n=e.attributes.uv;for(let t=0;t<o.count;t++){let a=2*n.getX(t)-1,r=n.getY(t),i=.051+.009*Math.abs(a)-.002*Math.cos(8*Math.PI*a);o.setXYZ(t,a*(.011+.011*r),.004*a*a-.003*r*(1-r),r*i)}return e.computeVertexNormals(),e}function nv(){let e=[],o=[],n=[];for(let a of[-1,1])for(let r=0;r<=20;r++){let i=r/20,A=Math.sqrt(1-(2*i-1)**2)*(1.22-.71*i);for(let d=0;d<=10;d++){let u=d/5-1,m=-.032+.105*i,f=u*A*.68+.21-.24*i,s=Math.max(.035*Math.sqrt(Math.max(0,1-(m/.062)**2)),.028-.021*i*i)+.0048*A*(1-u*u);e.push(a*s*Math.cos(f),s*Math.sin(f),m),o.push(i,d/10);let h=o.length/2-1;r&&d&&n.push(h-12,h-1,h,h-12,h,h-11)}}let t=new et;return t.setAttribute("position",new Ye(e,3)),t.setAttribute("uv",new Ye(o,2)),t.setIndex(n),t.computeVertexNormals(),t}function nd({scene:e,camera:o,groundY:n,obstacles:t,visitsAllowed:a=()=>!0,still:r=!1,seed:i=Math.random()*1e9|0}){let A=i>>>0,d=()=>{A=A+1831565813>>>0;let ce=A;return ce=Math.imul(ce^ce>>>15,ce|1),ce^=ce+Math.imul(ce^ce>>>7,ce|61),((ce^ce>>>14)>>>0)/4294967296},u=(ce,le)=>ce+(le-ce)*d(),m="#f4b410",f="#ffe39b",s=new Vt,h=new Vt,c=new Vt,p=new Vt;s.add(h);let g=new Re(new ji(1,28,20),$n(m,1,f));g.scale.set(.034,.034,.062),h.add(g),h.position.set(0,.05,0),c.position.set(0,.028,-.048),h.add(c);let B=new Re(new ji(1,24,18),$n(m,2));B.scale.set(.028,.027,.03),c.add(B);let y=new Re(new Kc(.0095,.02,16),$n("#e9ab88",6));y.rotation.x=-Math.PI/2,y.position.set(0,-.003,-.036),c.add(y);let x=[];for(let ce of[-1,1]){let le=new Re(new ji(.0063,18,14),$n("#0b0908",5));le.position.set(ce*.0205,.004,-.0148),c.add(le),x.push(le)}let b=new Re(nv(),$n(m,7));h.add(b);let w=ev(),v=$n(m,3),l=new Bt;v.uniforms.uPose={value:l},v.vertexShader=tv;let E=[-1,1].map(ce=>{let le=new Re(w,v);return le.position.set(ce*.016,.011,-.015),le.scale.x=ce,h.add(le),le});p.position.set(0,.008,.05),h.add(p),p.add(new Re(ov(),$n("#111",4)));let I=$n("#a98478"),C=new _s(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),S=$n("#2a2220"),M=[-1,1].map(ce=>{let le=new Re(new _s(.0024,.0028,.032,6),I);le.position.set(ce*.012,.016,.002),s.add(le);for(let[xe,ze]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let Le=new Re(C,I);Le.scale.set(1,1,ze),Le.position.set(0,-.0145,0),Le.rotation.set(0,xe+ce*.08,0,"YXZ");let Ge=new Re(new Kc(.0011,.004,5).rotateX(-Math.PI/2-.35),S);Ge.position.set(0,-2e-4,-1),Ge.scale.set(1,1,1/ze),Le.add(Ge),le.add(Le)}return le});s.scale.setScalar(Zr),s.visible=!1,e.add(s);function Q(ce,le,xe=0){let ze=le*ce,Le=It(-.28,.92,xe)*ce;l.set(ce,ze,(-.13-.46*xe-.17*le)*ce,Le);for(let Ge of E)Ge.visible=ce>.002;b.scale.x=1-.32*It(.04,.61,ce),b.visible=ce<.65}let z=null,T=[],R=0;function D(ce){z={...ce,p:ce.c.clone()}}function k(ce,le){T=ce.map(xe=>xe.clone().setY(xe.y+_)),R=le}let _=(.0022-.0015)*Zr+3e-4;function G(ce){let le=z.bins.reduce((ze,Le)=>Math.abs(Le.a-ce)<Math.abs(ze.a-ce)?Le:ze,z.bins[0]),xe=Math.max(...z.bins.filter(ze=>Math.abs(ze.a-le.a)<=.07).map(ze=>ze.y));return z.c.clone().addScaledVector(z.along,le.a).addScaledVector(z.front,le.f).setY(xe+_)}let H=()=>{let ce=z.bins.map(le=>le.a);return[Math.min(...ce)+.15,Math.max(...ce)-.15]},F=0,P="away",L={},O=u(18,35),U=!1,V=new Z,ee=new Z,q=(ce,le,xe,ze,Le)=>Le.set(0,0,0).addScaledVector(ce,(1-ze)*(1-ze)).addScaledVector(le,2*ze*(1-ze)).addScaledVector(xe,ze*ze),N=()=>Math.atan2(-z.front.x,-z.front.z);function W(ce,le,xe,ze,Le){let Ge=le.clone().lerp(ce,.45);Ge.y=Math.max(le.y,ce.y)+1,P="in",L={t0:F,fromYaw:L.yaw,look:L.look,tilt:L.tilt,dur:Le,from:ce.clone(),ctrl:Ge,spot:le,yaw:xe,where:ze,crouch:ze==="roof"?.22:0},s.visible=!0}function oe(){if(!z)return!1;let[ce,le]=H(),xe=G(u(ce,le)),ze=z.front.clone().applyAxisAngle(new Z(0,1,0),u(-1.2,1.2)),Le=xe.clone().addScaledVector(ze,u(14,20));return Le.y+=u(3,6),W(Le,xe,N()+u(-.6,.6),"bench",u(2.6,3.4)),!0}function ne(ce,le,xe){P="perch",L={t0:F,dur:xe==="roof"?u(120,240):u(9,16),spot:ce.clone(),yaw:le,where:xe,hop:null,nextAct:F+u(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function te(){let ce=T[Math.floor(d()*T.length)].clone();W(L.spot,ce,R+(d()<.5?0:Math.PI)+u(-.4,.4),"roof",u(2.4,3))}function J(){let ce=L.spot.clone().sub(o.position).setY(0).normalize().applyAxisAngle(new Z(0,1,0),u(-.8,.8)),le=L.spot.clone().addScaledVector(ce,u(24,32));le.y+=u(5,9);let xe=L.spot.clone().lerp(le,.35);xe.y=L.spot.y+.6,P="out",L={t0:F,fromYaw:L.yaw,look:L.look,tilt:L.tilt,dur:u(2.8,3.6),from:L.spot.clone(),ctrl:xe,to:le,crouch:.22}}function K(ce){let le=ce/L.crouch;h.rotation.z=0;let ze=Math.atan2(L.from.x-L.ctrl.x,L.from.z-L.ctrl.z)-L.fromYaw;s.rotation.y=L.fromYaw+Math.atan2(Math.sin(ze),Math.cos(ze))*It(0,1,le),s.position.copy(L.from);for(let Le of M)Le.visible=!0;s.position.y-=.02*Math.sin(le*Math.PI),h.rotation.set(.42-.35*le,0,0),c.rotation.set(-.38*(1-le),L.look*(1-le),L.tilt*(1-le)),p.rotation.set(-.05+.1*le,0,0),Q(.55*le,.65*le)}function Y(ce,le,xe,ze){let Le=(ce+.12)%.62,Ge=ce*Math.PI*2*5/.62+.82,ye=It(0,.12,Le)*(1-It(.414,.55,Le)),qe=L.crouch?1-It(0,.065,ce):0,Ce=ze?It(.825,.91,le):0,Fe=ze?It(.94,1,le):0,X=(ce-.825*L.dur)*30,ge=Tn(Tn(Math.sin(Ge),.65,qe),.56+.43*Math.sin(X),Ce),Be=Tn(Math.cos(Ge),.43*Math.cos(X),Ce)*(1-qe),Oe=Tn(Tn(ye,.55,qe),1,Ce)*(1-Fe),ke=P==="visit"?It(.18,.235,le)*(1-It(.28,.335,le)):0;Q(Tn(Oe,.94,ke),Tn(ge,.21,ke),Be*(1-ke));let dt=.05*Math.sin(2*Math.PI*Le/.62-.78);if(s.position.y+=dt*(1-Ce)*It(0,.1,ce),xe.lengthSq()>1e-10&&(s.rotation.y=Math.atan2(-xe.x,-xe.z)),Ce){let Ct=L.yaw-s.rotation.y;s.rotation.y+=Math.atan2(Math.sin(Ct),Math.cos(Ct))*It(.845,.984,le)}let rt=Tn(.05-.13*(1-ye),.86-.44*Fe,Ce);h.rotation.set(rt,0,0),p.rotation.set(Tn(.05,.33-.38*Fe,Ce),0,0),p.scale.x=1+.43*Ce*(1-Fe);for(let Ct of M)Ct.visible=ze&&le>.902;c.rotation.set((-.65+.27*Fe)*Ce,0,0)}let se=7,ie=0,re=new Z,fe=new Z,Ae=new Z;function we(){let ce=td(o,n,t,d()<.5?1:-1,u(.93,1.13));return ce?(P="visit",L={...ce,t0:F,dur:ce.length/u(4.7,5.7),dodge:0},s.visible=!0,!0):!1}function Ee(ce,le){let xe=Math.min(1,ce/L.dur),ze=L.curve,Le=xe+.034*Math.sin(4*Math.PI*xe);ze.getPointAt(Le,s.position),ze.getPointAt(Math.max(0,Le-.018),re),ze.getPointAt(Math.min(1,Le+.018),fe),ee.subVectors(fe,re).normalize(),re.subVectors(s.position,re).normalize(),fe.sub(s.position).normalize();let Ge=kt.clamp(2.3*(re.z*fe.x-re.x*fe.z),-.8,.8),ye=Math.hypot(o.position.x-s.position.x,o.position.z-s.position.z),qe=(1-It(.9,2.3,ye))*Math.max(0,o.position.y+1.7-s.position.y);L.dodge+=(Math.min(2.6,qe)-L.dodge)*(1-Math.exp(-le*9)),s.position.y+=L.dodge,Y(ce,xe,ee,!1);let Ce=Ge*It(0,.08,xe)*(1-It(.88,1,xe));h.rotation.z=Ce,h.rotation.x+=Math.asin(kt.clamp(ee.y,-.65,.65))*.81,p.rotation.y=.27*Ce,p.scale.x=1+.42*Math.abs(Ce);let Fe=(1-It(3,6,ye))*It(0,.7,ce);Ae.subVectors(o.position,s.position).normalize(),c.rotation.y=.76*Fe*(ee.z*Ae.x-ee.x*Ae.z),c.rotation.z=-Ce*.71,c.rotation.x=-.22*ee.y+Fe*.33*Ae.y,s.scale.setScalar(Zr*It(0,.075,xe)*(1-It(.9,1,xe))),xe>=1&&(s.visible=!1,s.scale.setScalar(Zr),P="away",O=F+u(8,17),se=F+u(50,90))}function ve(ce){if(r||(F+=ce),r&&!U){s.visible=!1;return}if(P==="away"){if(!r&&z&&F>=se&&F>=ie&&a()&&(ie=F+3,we())){Ee(0,0);return}!r&&F>=O&&!oe()&&(O=F+10);return}let le=F-L.t0,xe=(le+.13*Math.sin(.83*le))%4.7,ze=P==="perch"?It(2.33,2.4,xe)*(1-It(2.4,2.51,xe)):0;B.material.uniforms.uBlink.value=ze;for(let Le of x)Le.scale.y=1-.85*ze;if(P==="visit"){Ee(le,ce);return}if(P==="in"){if(le<L.crouch){K(le);return}let Le=Math.min(1,(le-L.crouch)/L.dur),Ge=1-Math.pow(1-Le,1.6);q(L.from,L.ctrl,L.spot,Ge,V),q(L.from,L.ctrl,L.spot,Math.min(1,Ge+.02),ee),ee.sub(V),s.position.copy(V),Y(le-L.crouch,Le,ee,!0),Le>=1&&ne(L.spot,L.yaw,L.where);return}if(P==="perch"){if(p.scale.x=1,M.forEach(Ce=>{Ce.visible=!0}),F>=L.nextAct){let Ce=d();if(Ce<.45)L.lookTo=u(-1,1);else if(Ce<.62)L.tiltTo=u(-.45,.45);else if(Ce<.85&&!L.hop)if(L.where==="bench"){let Fe=L.spot.clone().sub(z.c).dot(z.along)+u(.1,.22)*(d()<.5?-1:1),[X,ge]=H();Fe>X&&Fe<ge&&(L.hop={t0:F,from:L.spot.clone(),to:G(Fe),turn:d()<.3?Math.PI*(d()<.5?1:-1)*.5:0})}else L.hop={t0:F,from:L.spot.clone(),to:L.spot.clone(),turn:Math.PI*(d()<.5?1:-1)*u(.3,1)};else L.tailK=1;L.nextAct=F+u(.35,1.4)}L.look+=(L.lookTo-L.look)*Math.min(1,ce*14),L.tilt+=(L.tiltTo-L.tilt)*Math.min(1,ce*10),L.tailK=Math.max(0,L.tailK-ce*5);let Le=0,Ge=0;if(L.hop){let Ce=(F-L.hop.t0)/.24;Ce>=1?(L.spot.copy(L.hop.to),L.yaw+=L.hop.turn,L.hop=null):(s.position.lerpVectors(L.hop.from,L.hop.to,Ce),Le=.05*Math.sin(Ce*Math.PI),Ge=.35*Math.sin(Ce*Math.PI),s.rotation.y=L.yaw+L.hop.turn*Ce)}if(L.hop||(s.position.copy(L.spot),s.rotation.y=L.yaw),s.position.y+=Le,h.position.y=.05+.003*Math.sin(F*2.2),Q(Ge,.3*Ge),h.rotation.set(.42+.03*Math.sin(F*2.2),0,0),c.rotation.set(-.38+.05*Math.sin(F*1.3),L.look,L.tilt),p.rotation.set(-.05-.45*Math.sin(L.tailK*Math.PI),0,0),!L.hop){let Ce=le%8.4,Fe=(dt,rt)=>1-It(0,rt,Math.abs(Ce-dt)),X=Fe(1.28,.19)+.81*Fe(1.69,.16),ge=It(1.9,2.24,Ce)*(1-It(3.23,3.61,Ce)),Be=Fe(5.28,.45),Oe=ge*(1-It(3,14,o.position.distanceTo(L.spot)));Ae.subVectors(o.position,s.position).normalize();let ke=Math.atan2(-Ae.x,-Ae.z)-L.yaw;h.rotation.x-=.91*X,h.position.y-=.01*X,c.rotation.x-=.36*X,c.rotation.y=Tn(c.rotation.y,kt.clamp(Math.atan2(Math.sin(ke),Math.cos(ke)),-1,1),Oe),c.rotation.z+=.32*ge,p.rotation.x-=.31*X,h.rotation.z=.095*Be*Math.sin(Ce*41),Be&&Q(Be*(.27+.095*Math.sin(Ce*38)),.44)}let ye=o.position.distanceTo(L.spot)<(L.where==="roof"?9:3.2),qe=L.where==="roof"&&le>14&&F>se&&a()&&gl(o,n);!r&&!L.hop&&(le>L.dur||ye||qe)&&(L.where==="bench"&&T.length?te():J());return}if(P==="out"){if(le<L.crouch){K(le);return}let Le=Math.min(1,(le-L.crouch)/L.dur),Ge=Math.pow(Le,1.3);q(L.from,L.ctrl,L.to,Ge,V),q(L.from,L.ctrl,L.to,Math.min(1,Ge+.02),ee),ee.sub(V),s.position.copy(V),Y(le-L.crouch,Le,ee,!1),s.scale.setScalar(Zr*Math.min(1,(1-Le)*6)),Le>=1&&(P="away",s.visible=!1,s.scale.setScalar(Zr),O=F+u(45,110),ie=F+5)}}function Qe(ce="perch",le=0){if(U=!0,s.visible=!0,s.scale.setScalar(Zr),ce==="visit")return we()?(L.t0=F-le*L.dur,ve(0),!0):(s.visible=!1,P="away",!1);z&&(ce==="in"?(oe(),L.t0=F-le*L.dur):ce==="roof"&&T.length?(ne(T[Math.floor(T.length/2)],R,"roof"),L.dur=1e9):ce==="toroof"?(ne(G(0),N()-.5,"bench"),te(),L.t0=F-le*(L.dur+L.crouch)):(ne(G(0),N()-.5,"bench"),L.dur=1e9),ve(0))}function be(ce){F+=ce,ve(0)}return{update:ve,show:Qe,step:be,setPerch:D,setRoof:k,root:s,get state(){return P},get where(){return P==="away"?void 0:L.where||L.kind},get roofSpots(){return T}}}var rd=`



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
`;function y0(e,o){let[n,t]=o.transition,a=Math.max(0,Math.min(1,(e-n)/(t-n)));return e*(1-o.reduction*a*a*(3-2*a))}function rv(e,o,n){let t=n.originalGround,a=Math.max(0,Math.min(t.N-1,(e-t.x0)/t.cw-.5)),r=Math.max(0,Math.min(t.N-1,(o-t.z0)/t.ch-.5)),i=Math.min(t.N-2,Math.floor(a)),A=Math.min(t.N-2,Math.floor(r)),d=a-i,u=r-A,m=t.h[A*t.N+i],f=t.h[A*t.N+i+1],s=t.h[(A+1)*t.N+i],h=t.h[(A+1)*t.N+i+1];return(m+(f-m)*d)*(1-u)+(s+(h-s)*d)*u}function ad(e,o,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[r,i]of Object.entries(n.offsets)){let A=e.getObjectByName(r);if(!A)throw Error("Missing grounded landmark: "+r);let d=new o.Vector3(0,i,0);if(A.parent){let u=A.parent.matrixWorld.clone().invert();d.applyMatrix3(new o.Matrix3().setFromMatrix4(u))}A.position.add(d)}e.updateMatrixWorld(!0);let t=e.getObjectByName("WEB_island");if(!t)throw Error("Missing island");let a=new o.Vector3;t.traverse(r=>{if(!r.isMesh)return;let i=r.material.name==="WEB_island_mat",A=r.matrixWorld.clone().invert(),d=r.geometry.attributes.position;for(let u=0;u<d.count;u++){if(a.fromBufferAttribute(d,u).applyMatrix4(r.matrixWorld),i)a.y=y0(a.y,n);else{let m=rv(a.x,a.z,n);a.y+=y0(m,n)-m}a.applyMatrix4(A),d.setXYZ(u,a.x,a.y,a.z)}d.needsUpdate=!0,i&&r.geometry.computeVertexNormals(),r.geometry.computeBoundingBox(),r.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function sd(){let e=document.createElement("canvas");e.width=e.height=1152;let o=e.getContext("2d");o.scale(1.5,1.5);let n=366,t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function a(A,d,u,m,f,s){o.beginPath(),o.moveTo(A,d),o.lineTo(u,m),o.lineWidth=f,o.strokeStyle=s,o.stroke()}function r(A,d,u,m,f){let s=Math.hypot(u-A,m-d),h=(t()-.5)*f*.79;o.save(),o.translate(A,d),o.rotate(Math.atan2(m-d,u-A));let c=g=>h*4*g*(1-g),p=47+t()*24;for(let g of[-1,1]){let B=g<0?1.21:.85,y=f*(.84+.26*t()),x=v=>y*Math.pow(Math.sin(Math.PI*v),.69)*(1.19-.46*v);o.beginPath(),o.moveTo(0,0);for(let v=1;v<=20;v++){let l=v/20;o.lineTo(l*s,c(l)+g*x(l)*(v%2?.91+t()*.075:1))}o.quadraticCurveTo(s*.5,h*2,-1,0);let b=o.createLinearGradient(0,0,s,0),w=(v,l,E)=>"rgb("+p*B*v+","+p*B*l+","+p*B*E+")";b.addColorStop(0,w(1.34,1.96,1.05)),b.addColorStop(.56,w(1.9,2.36,1.09)),b.addColorStop(1,w(2.55,2.78,1.23)),o.fillStyle=b,o.fill(),o.save(),o.clip();for(let v=0;v<17;v++){let l=t()*.8,E=g*f*t()*.8;a(l*s,c(l)+E,(l+.25)*s,c(l+.25)+E+g*f*.4,.8+t()*5,v%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let v=1;v<5;v++){let l=v*.15;o.beginPath(),o.moveTo(l*s,c(l)),o.quadraticCurveTo((l+.073)*s,c(l)+g*x(l)*.65,(l+.26)*s,c(l+.26)+g*x(l+.26)),o.lineWidth=.93,o.strokeStyle=g>0?"#9cb85699":"#e1df8899",o.stroke()}o.restore()}o.beginPath(),o.moveTo(-1,0),o.quadraticCurveTo(s*.5,h*2,s*.88,c(.88)),o.strokeStyle="#c6ca6b",o.lineWidth=1.65,o.stroke(),o.restore()}for(let A=0;A<16;A++){o.save(),o.translate(A%4*192,Math.floor(A/4)*192);let d=(t()-.5)*29,u=A%3===0?2:3,m=f=>96+d*Math.sin((186-f)*.018);for(let f=186;f>83;f-=4)a(m(f),f,m(f-4),f-4,2.9,"#826533");for(let f=0;f<u;f++)for(let s of[-1,1]){let h=163-65*f/(u-1)-t()*16;r(m(h),h,96+s*(70+t()*14-10*f),h-18-t()*30-10*f,15+t()*8)}r(m(87),87,67+t()*58,7+t()*9,18+t()*8),o.restore()}let i=new Ki(e);return i.anisotropy=2,i.flipY=!1,i.colorSpace=ko,i.userData.bled=!0,i}var bo=512,av={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},sv=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],id=e=>e-bo*Math.round(e/bo);function iv(e,o){let{ground:n,tones:t,knots:a,cracks:r,worn:i=0,bare:A}=av[o],d=756,u=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,m=(h,c)=>h+(c-h)*u(),f=(h,c)=>{let p=c;for(let[g,B,y]of a){let x=id(h-g)/(y*3.4),b=id(c-B);p+=Math.sign(b||1)*y*1.05*Math.exp(-x*x)*Math.exp(-Math.abs(b)/(y*1.7))}return p},s=(h,c,p)=>{for(let g of[-bo,0,bo])for(let B of[-bo,0,bo])if(!(h.every(([y,x])=>y+g<-20||x+B<-20)||h.every(([y])=>y+g>bo+20)||h.every(([,y])=>y+B>bo+20))){e.beginPath(),h.forEach(([y,x],b)=>e.lineTo(y+g,x+B-c(b)/2));for(let y=h.length-1;y>=0;y--)e.lineTo(h[y][0]+g,h[y][1]+B+c(y)/2*p);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,bo,bo);for(let[h,c,p,g,B,y]of sv)for(let x=0;x<h;x++){let b=u()*bo,w=u()*bo,v=m(c,p),l=m(g,B),E=(u()-.5)*5,I=9;e.fillStyle=`rgba(${t[Math.floor(u()*t.length)]},${(y*m(.55,1)).toFixed(2)})`,s(Array.from({length:I+1},(C,S)=>{let M=b+(S/I-.5)*v;return[M,f(M,w+E*(S/I-.5))]}),C=>l*Math.sin(Math.PI*(.06+.88*C/I))**.6,1)}for(let h=0;h<i;h++){let c=u()*bo,p=u()*bo,g=m(40,120),B=m(3,14);for(let y=0;y<26;y++){let x=u()+u()-1,b=u()+u()-1,w=m(10,62)*(1-.5*Math.abs(b)),v=m(.5,1.7),l=c+x*g,E=p+b*B;e.fillStyle=`rgba(${A[Math.floor(u()*A.length)]},${m(.35,.8).toFixed(2)})`,s(Array.from({length:6},(I,C)=>[l+(C/5-.5)*w,E+(u()-.5)*.7]),I=>v*Math.sin(Math.PI*(.08+.84*I/5)),1)}}for(let[h,c,p]of a)for(let g=5;g>0;g--)e.fillStyle=g>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(h+g*.4,c,p*g*.22,p*g*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[h,c,p]of r){let g=0,B=26,y=Array.from({length:B+1},(b,w)=>{let v=h+(w/B-.5)*p;return u()<.34&&(g+=(u()-.5)*3.4),[v,f(v,c+g+(w/B-.5)*9)]}),x=y.map((b,w)=>Math.max(.35,Math.sin(Math.PI*w/B)*m(.8,2.5)));s(y,b=>x[b],1)}}var vl={};function cd(e){if(vl[e])return vl[e];let o=document.createElement("canvas");o.width=o.height=bo,iv(o.getContext("2d"),e);let n=vl[e]=new Ki(o);return n.name="painted "+e,n.wrapS=n.wrapT=L1,n.colorSpace=ko,n}var ld=`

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
`;var xl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},yl=new Map,Us=(e,o)=>!!(e.attributes[o]||e.userData.treeRows&&o in xl);function fd(e,o){let n=e.attributes[o],t=e.userData.treeRows;if(n)return n;if(!t||!(o in xl))return null;let a=xl[o],{rows:r,ids:i}=t,A=(d,u)=>r[i.getX(d)*20+a+u];return{count:i.count,getX:d=>A(d,0),getY:d=>A(d,1),getZ:d=>A(d,2)}}function Ad(e,o,n){if(yl.get(o)?.rows!==n){let a=Math.ceil(n.length/4/1024),r=new Float32Array(1024*a*4);r.set(n);let i=new jo(r,1024,a,No,Vr);i.magFilter=i.minFilter=qn,i.needsUpdate=!0,yl.set(o,{rows:n,uniforms:{uTreeTab:{value:i},uTreeTabW:{value:1024}}})}e.userData.treeTable=o,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var wl=e=>e.userData.treeRows?yl.get(e.userData.treeTable).uniforms:null;var Zn=[29.507,1.114,-3.097],ud=6.75,El=[.96,.94,.87],bl=e=>{let o=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*o*o*(3-2*o)},cv=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function dd(e,o){let n=new DataView(o).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(o,4,n))),a=([f,s])=>new Uint8Array(o,4+n+f,s),r={count:t.count,levels:[]};cv.forEach(([f,s,,h],c)=>{let p=new Uint8Array(t.count*h);e.decodeVertexBuffer(p,t.count,h,a(t.streams[c])),r[f]=new s(p.buffer)});for(let f of t.levels){let s=new Uint8Array(f[2]*2);e.decodeIndexBuffer(s,f[2],2,a(f)),r.levels.push({index:new Uint16Array(s.buffer),error:f[3]})}let[i,A]=t.box,d=r.position,u=new Float32Array(t.count*3),m=new Float32Array(t.count);for(let f=0;f<t.count;f++){for(let s=0;s<3;s++)u[f*3+s]=i[s]+d[f*4+s]/65535*A[s];m[f]=d[f*4+3]/65535}return{...r,position:u,sky:m}}function hd(e,o,n){let t=new et,a=new Float32Array(o.count*2),r=new Uint8Array(o.count*4);for(let m=0;m<o.count;m++){let[f,s,h]=[o.position[m*3],o.position[m*3+1],o.position[m*3+2]],c=.095*(s-1.1)+.85*Math.max(0,s-5);a[m*2]=.62*(f-c)-.74*(h-.12*Math.max(0,s-5)),a[m*2+1]=.16*s;for(let p=0;p<3;p++)r[m*4+p]=Math.min(255,Math.round(El[p]*bl(s)*(.42+.62*o.sky[m])*255));r[m*4+3]=255}t.setAttribute("position",new Ie(o.position,3)),t.setAttribute("normal",new Ie(o.normal,4,!0)),t.setAttribute("uv",new Ie(a,2)),t.setAttribute("color",new Ie(r,4,!0)),t.setAttribute("_tree_id",new Ie(new Float32Array(o.count),1));let[i,A,d]=o.levels.map(m=>new Ie(m.index,1));t.setIndex(n?A:i),t.computeBoundingSphere(),t.boundingSphere.radius+=1;let u=new Re(t,e.material);return u.name="The foot of the tree",u.customDepthMaterial=e.customDepthMaterial,u.castShadow=u.receiveShadow=!0,Object.assign(u.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?A:i,far:d,on:"near"},castIndex:n?d:A}),u}var{sin:qs,cos:b0,min:I0,max:B0,abs:Sl,hypot:Ml,PI:md,exp:lv,log:Gw,floor:w0,round:vd}=Math,Ql=(e,o=0,n=1)=>I0(n,B0(o,e)),Ya=(e,o,n)=>e+(o-e)*n,Bl=1/2048,Il=[8,12],pd=[.4,.6],fv=e=>()=>{e=e+1831565813|0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296},Vs=(e,o)=>[e[1]*o[2]-e[2]*o[1],e[2]*o[0]-e[0]*o[2],e[0]*o[1]-e[1]*o[0]],Cl=(e,o)=>e[0]*o[0]+e[1]*o[1]+e[2]*o[2],er=e=>{let o=Ml(e[0],e[1],e[2])||1;return[e[0]/o,e[1]/o,e[2]/o]};function xd(e,o){let n=new DataView(o).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(o,4,n))),a=new Uint8Array(t.points*8),r=new Uint8Array(t.chains*8);e.decodeVertexBuffer(a,t.points,8,new Uint8Array(o,4+n,t.a)),e.decodeVertexBuffer(r,t.chains,8,new Uint8Array(o,4+n+t.a,t.b));let i=new Int16Array(a.buffer),A=new Uint16Array(r.buffer),d=[],u=0;for(let m=0;m<t.chains;m++){let f=[];for(let s=0;s<A[m*4];s++,u++)f.push([i[u*4]*Bl+Zn[0]+1.5,i[u*4+1]*Bl+Zn[1]+9,i[u*4+2]*Bl+Zn[2],.001*lv(i[u*4+3]/4096)]);d.push({P:f,row:A[m*4+1],leafy:A[m*4+2]===1,lobe:A[m*4+3]})}return{lobes:t.lobes,rows:t.rows,chains:d}}var E0=er([.84,.242,.485]);function Av(e,o,n,t){let a=fv(n*7919+17),r=e.P,i=r.length,A=r[i-1],d=Il[0]+w0(a()*(Il[1]-Il[0]+1)),u=er([(A[0]-o[0])/o[3]**2,(A[1]-o[1])/o[4]**2,(A[2]-o[2])/o[5]**2]),m=a()*6.28;for(let f=0;f<d;f++){let s=f===d-1,h=s?1:Ya(.3,1,(f+.3+.5*a())/d),c=I0(h*(i-1),i-1.001),p=w0(c),g=r[p],B=r[p+1],y=[0,1,2].map(M=>Ya(g[M],B[M],c-p)),x=er([B[0]-g[0],B[1]-g[1],B[2]-g[2]]),b=er(Vs(x,Sl(x[1])<.9?[0,1,0]:[1,0,0])),w=Vs(b,x),v=m+f*2.39996,l=s?.15:Ya(1.15,.7,h),E=er([0,1,2].map(M=>x[M]*.9+(b[M]*b0(v)+w[M]*qs(v))*l+u[M]*.55+(M===1?-.22:0)+(a()-.5)*.25)),I=[0,1,2].map(M=>u[M]*.62+E0[M]*.3+(M===1?.62:0)+(a()-.5)*.85),C=Cl(I,E),S=er(I.map((M,Q)=>M-E[Q]*C));t({at:y,axis:E,normal:S,long:Ya(pd[0],pd[1],a())*(s?1.08:1),cell:w0(a()*16),seed:a(),bend:Ya(.1,.42,a()),fold:Ya(.1,.34,a()),out:u})}}var uv=.58,gd=er([E0[0],E0[1]+.75,E0[2]]),dv=(e,o)=>{let n=9;for(let t of o)n=I0(n,Ml((e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]));return Ql((.9-n)/.34)},hv=(e,o,n)=>{let t=[(e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]],a=n?[0,1,2].map(r=>(e[r]-n[r])/uv):[0,0,0];return Ql(Cl(t,gd)*.52+Cl(a,gd)*.86,-1,1)},mv=[[0,14,13],[2,1,12],[4,3,11],[6,5,10],[7,8,9]],pv=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0];function gv({chains:e,lobes:o,rows:n},t=1){let a=[];e.forEach((h,c)=>{h.leafy&&Av(h,o[h.lobe],c,p=>{p.seed<=t&&a.push({...p,row:h.row,lobe:o[h.lobe]})})});let r=new Map;for(let h of a){let c=r.get(h.row)||[0,0,0,0];for(let p=0;p<3;p++)c[p]+=h.at[p];c[3]++,r.set(h.row,c)}for(let h of r.values())for(let c=0;c<3;c++)h[c]/=h[3];let i=a.length,A=new Float32Array(i*45),d=new Int8Array(i*60),u=new Uint16Array(i*30),m=new Uint16Array(i*15),f=new Uint32Array(i*48),s=new Float32Array((n.length+i)*20);return n.forEach((h,c)=>s.set(h,c*20)),a.forEach((h,c)=>{let{at:p,axis:g,normal:B,long:y,cell:x,bend:b,fold:w}=h,v=Vs(g,B),l=n.length+c,E=l*20;s.set(n[h.row],E),s.set(p,E+12),s.set(g,E+15),s[E+18]=h.seed,s[E+19]=B0(-1,hv(p,h.lobe,r.get(h.row))-.95*dv(p,o));let I=y*.46,C=x%4/4,S=w0(x/4)/4;for(let M=0;M<5;M++){let Q=M/4,z=b*Q,T=b0(z),R=qs(z),D=I*(1-.12*Q);for(let k=0;k<3;k++){let _=c*15+mv[M][k],G=k-1,H=Sl(G)*w;for(let F=0;F<3;F++)A[_*3+F]=p[F]+y*Q*(g[F]*T-B[F]*R*.55)+v[F]*G*D*b0(w)+B[F]*H*D*.8,d[_*4+F]=vd(Ql((B[F]*T+g[F]*R)*.92-v[F]*G*w,-1,1)*127);u[_*2]=(C+.004+.121*k)*65535,u[_*2+1]=(S+.246-.242*Q)*65535,m[_]=l}}for(let M=0;M<48;M++)f[c*48+M]=c*15+pv[M]}),{n:i,position:A,normal:d,uv:u,id:m,index:f,table:s}}function vv({chains:e},o=!1){let n=[],t=[],a=[],r=[],i=[],A=[],d=[],u=[],m=0;for(let f of e){let s=f.P[0][3],h=o?s>.1?9:s>.045?6:s>.016?4:3:s>.1?14:s>.045?9:s>.016?6:3,c=o&&f.leafy?[f.P[0],f.P.at(-1)]:f.P,p=c.length,g=null,B=0;for(let y=0;y<p;y++){let x=c[B0(0,y-1)],b=c[I0(p-1,y+1)],w=er([b[0]-x[0],b[1]-x[1],b[2]-x[2]]);g||(g=Sl(w[1])<.9?[0,1,0]:[1,0,0]);let v=er(Vs(w,g)),l=Vs(v,w);g=l,y&&(B+=Ml(c[y][0]-c[y-1][0],c[y][1]-c[y-1][1],c[y][2]-c[y-1][2]));for(let E=0;E<=h;E++){let I=E/h*2*md,C=b0(I),S=qs(I),M=c[y][3]*(s>.045?1+.07*qs(3*I+B*1.7)+.05*qs(5*I-B*2.3):1);for(let Q=0;Q<3;Q++){let z=v[Q]*C+l[Q]*S;n.push(c[y][Q]+z*M),t.push(vd(z*127))}t.push(0),a.push(E/h*2*md*B0(.05,s)*.97,B*.16),r.push(f.row),i.push(c[y][3]),A.push(36+C*s,9.6+B*1.05+f.row*1.3,S*s)}if(y)for(let E=0;E<h;E++){let I=m+(y-1)*(h+1)+E,C=I+h+1,S=[I,I+1,C,C,I+1,C+1];d.push(...S),s>.02&&u.push(...S)}}m+=p*(h+1)}return{position:Float32Array.from(n),normal:Int8Array.from(t),uv:Float32Array.from(a),id:Uint16Array.from(r),girth:Float32Array.from(i),grain:Float32Array.from(A),near:Uint32Array.from(d),far:Uint32Array.from(u)}}function yd(e,{keep:o,phone:n}){let t=gv(e,o),a=vv(e,n),r=new et,i=new et,A=(d,u,m,f,s=!1)=>d.setAttribute(u,new Ie(m,f,s));A(r,"position",a.position,3),A(r,"normal",a.normal,4,!0),A(r,"uv",a.uv,2),A(r,"_tree_id",a.id,1),A(r,"_girth",a.girth,1),A(r,"color",Uint8Array.from({length:a.girth.length*4},(d,u)=>u%4===3?255:El[u%4]*255*bl(a.position[(u>>2)*3+1])),4,!0),A(r,"_grain",a.grain,3),r.setIndex(new Ie(a.near,1)),A(i,"position",t.position,3),A(i,"normal",t.normal,4,!0),A(i,"uv",t.uv,2,!0),A(i,"_tree_id",t.id,1),i.setIndex(new Ie(t.index,1));for(let d of[r,i])Ad(d,"crown",t.table),d.computeBoundingBox(),d.computeBoundingSphere();return{wood:r,leaf:i,far:new Ie(a.far,1),box:new lt(new Z(...Zn)).union(r.boundingBox).union(i.boundingBox),sprays:t.n}}var Kt={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},Bo={creel:{f:-.05,r:-(Kt.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},Rl=(e,o,n)=>Math.max(o,Math.min(n,e));function wd(e,o,n,t,a,r,i=.09){let A=Math.cos(t),d=Math.sin(t),u=[];for(let[p,g]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let B=p*r/2,y=g*a/2;u.push({lf:B,lr:y,g:e(o+B*A-y*d,n+B*d+y*A)})}let m=(u[1].g+u[2].g-(u[0].g+u[3].g))/(2*r),f=(u[2].g+u[3].g-(u[0].g+u[1].g))/(2*a),s=Rl(Math.atan(m),-i,i),h=Rl(Math.atan(f),-i,i),c=-1/0;for(let p of u)c=Math.max(c,p.g-(p.lf*Math.tan(s)+p.lr*Math.tan(h)));return{f:o,r:n,y:c,yaw:t,tiltF:s,tiltR:h}}function Ed(e,o=.02){let n=Kt.log,t={},a=(f,s)=>{let h=-1/0;for(let c=0;c<=8;c++){let p=f+(s-f)*c/8;h=Math.max(h,e(0,p))}return h},r=a(-n.len/2,0),i=a(0,n.len/2),A=r+n.axisUp-n.sink,d=i+n.axisUp-n.sink,u=Math.atan2(d-A,n.len/2),m=(A+d)/2;t.log={f:0,r:0,y:m-n.axisUp,pitch:u,axisY:m},t.seat={f:0,r:0,y:m+n.r},t.creel=wd(e,Bo.creel.f,Bo.creel.r,Bo.creel.yaw,Kt.creel.w,Kt.creel.d),t.kit=wd(e,Bo.kit.f,Bo.kit.r,Bo.kit.yaw,Kt.kit.w,Kt.kit.d);{let f=Kt.net,s=-(n.len/2-f.hoop/2+.13),h=n.r+f.handleR,c=f.rests,p=Math.hypot(c,h),g=c,B=e(-g,s),y=m-B;for(let v=0;v<6;v++)g=Math.sqrt(Math.max(.01,p*p-y*y)),B=e(-g,s),y=m-B;let x=Math.atan2(y,g),b=Math.asin(Rl(h/p,-1,1)),w=x+b;t.net={butt:{f:-g,r:s,y:B},up:w,toward:1,hoop:f.hoop,handle:f.handle,reach:c,contact:{f:-g+c*Math.cos(w),y:B+c*Math.sin(w)}}}{let f=Kt.rod,s=.62,h={f:.35,r:s},c={f:1.4,r:s+.28},p=e(h.f,h.r),g=e(c.f,c.r),B={f:h.f-.05,r:h.r-.01,y:p+f.butt},y={f:c.f,r:c.r,y:g+f.rest},x=Math.hypot(y.f-B.f,y.r-B.r),b=y.y-B.y,w=Math.atan2(b,x),v=Math.atan2(y.r-B.r,y.f-B.f),l=Math.hypot(x,b)/f.len,E=C=>{let S=C*f.len,M=Math.max(0,C-l),Q=.06*M*M/(1-l)**2;return{f:B.f+Math.cos(w)*Math.cos(v)*S,r:B.r+Math.cos(w)*Math.sin(v)*S,y:B.y+Math.sin(w)*S-Q}};t.rod={butt:B,pitch:w,az:v,atRest:l,len:f.len,at:E,tip:E(1)},t.rests=[h,c].map((C,S)=>{let M=Math.hypot(C.f-B.f,C.r-B.r)/Math.cos(w)/f.len,Q=E(M),z=S?g:p;return{f:Q.f,r:Q.r,g:z,u:M,h:Q.y-z-(S?.0105:.0155)}});let I=t.rod.tip;t.float={f:I.f,r:I.r,y:I.y-f.hang},t.line={pts:[I,{f:I.f,r:I.r,y:t.float.y+.14}]}}return t}var{sin:Dt,cos:zn,PI:js,min:Js,max:M0,abs:xv,exp:Q0,hypot:yv}=Math,ea=js*2,kl=(e,o,n)=>e+(o-e)*n,S0=(e,o,n)=>{let t=Js(1,M0(0,(n-e)/(o-e)));return t*t*(3-2*t)},Tl=e=>e-ea*Math.round(e/ea),bd=0,Bd=1,C0=2,Ks=8,Ys=9,Dl=10,$o=Kt.log.len/2,wv=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],ja={x:-.21,long:.22,wide:.56},Xo={x:-.43,a:.98,r:.044,out:.036},Ev=(e,o)=>Q0(-(((e-ja.x)/ja.long)**4)-(o/ja.wide)**4);function Dn(e,o){o=Tl(o);let n=M0(0,e),t=Js($o-e,$o+e),a=M0(0,-zn(o)),r=Ev(e,o),i=Kt.log.r+.01*n+.055*n*n+.026*a*a-.01*S0(-.35,-.72,e);for(let[d,u,m]of wv)i+=u*S0(.2,.76,e)**1.35*Q0(-((Tl(o-d)/m)**2));i+=.011*zn(o-.8)*(1-2.1*(e/$o)**2),i+=(1-r)*(.0048*Dt(3*o+1.3+e*2.1)+.0036*Dt(5*o-e*3.4)+.0042*Dt(11*o+1.8*Dt(e*5.1+o)+e*2.3)*(.55+.45*Dt(e*6.3+o*3)))-.0065*r;let A=yv((e-Xo.x)*.9,Tl(o-Xo.a)*Kt.log.r)/.1;return i+=.03*Q0(-A*A),i-.009*S0(.022,0,t)}var bv=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function Id(e,o,n){let t=n?38:8,a=n?64:16;e.id=0,e.net(t,a,(r,i)=>{let A=2*i-1,d=$o*(n?Math.sign(A)*(1-(1-xv(A))**1.25):A),u=js-r*ea;e.put(o(d,u,Dn(d,u)),d,u,bd)});for(let r of[-1,1])e.id=r<0?0:1,e.net(n?3:1,n?64:16,(i,A)=>{let d=i*ea*r-js,u=Dn(r*$o,d)*A;e.put(o(r*($o+.003*(1-A*A)),d,u),A,d,Bd)});{let r=n?16:6,i=Dn(Xo.x,Xo.a)-.04,A=new Z(...o(Xo.x,Xo.a,i)),d=new Z(...o(Xo.x-.03,Xo.a-.1,i+.1)).sub(A).normalize(),u=.04+Xo.out;e.id=2,e.turned(A.toArray(),d.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[u-.005,Xo.r],[u,Xo.r-.004]],bd,r,s=>1+.05*Dt(3*s+1)+.03*Dt(5*s)),e.id=3;let[m,f]=Bv(d);e.net(n?2:1,r,(s,h)=>{let c=s*ea,p=(Xo.r-.004)*h*(1+.05*Dt(3*c+1)+.03*Dt(5*c)),g=A.clone().addScaledVector(d,u+.002*(1-h)).addScaledVector(m,zn(c)*p).addScaledVector(f,Dt(c)*p);e.put(g.toArray(),h,c,Bd+.5)})}n&&bv.forEach(([r,i,A,d,u],m)=>{e.id=m;let f=5,s=20,h=g=>1+.13*Dt(3*g+m*2.1)+.09*Dt(5*g+m)+.05*Dt(8*g+m*1.7),c=(g,B)=>{let y=B*h(g),x=M0(-$o+.004,Js($o-.004,r+A*y*zn(g))),b=i+d*y*Dt(g),w=u*(1-B**2.4)*(.8+.12*Dt(x*61+m)+.12*Dt(b*15+x*23))-.004*B**4;return[x,b,w]};e.net(f,s,(g,B)=>{let[y,x,b]=c(-g*ea,B);e.put(o(y,x,Dn(y,x)+b),1-B,ho(m*7.7+g*s),C0)});let p=Math.round(20+200*A);for(let g=0;g<p;g++){let B=(g+.6*ho(g+m*31))/p*ea,y=.72+.26*ho(g*3.1+m),[x,b,w]=c(B,y),v=Dn(x,b)+w,l=.013+.014*ho(g*5.3+m*3),E=.0034+.0022*ho(g*9.1),I=new Z(...o(x,b,v-.002)),C=new Z(...o(x,b,v+.01)).sub(I).normalize(),S=new Z(...o(x+.012*zn(B),b+.05*Dt(B),v)).sub(I).normalize(),M=C.clone().cross(S).normalize(),Q=I.clone().addScaledVector(S,l*.78).addScaledVector(C,l*.55);Q.y-=l*.3;let z=e.count;e.put(I.clone().addScaledVector(M,E).toArray(),.3,ho(g),C0+.5),e.put(I.clone().addScaledVector(M,-E).toArray(),.3,ho(g),C0+.5),e.put(Q.toArray(),.95,ho(g),C0+.5),e.index.push(z,z+1,z+2)}})}var Bv=e=>{let o=new Z(0,0,1).addScaledVector(e,-e.z).normalize();return[o,new Z().crossVectors(e,o)]};function Cd(e,o,n){for(let a=0;a<7;a++){let r=-.55+2.7*(a/6)+.2*(ho(a)-.5),i=.13+.08*ho(a*3+1),A=.15+.07*ho(a*5+2),d=[zn(r),Dt(r)],u=10,m=s=>{let h=o[0]+d[0]*i*s,c=o[1]+d[1]*i*s;return new Z(h,n(o[0],o[1])-.01+A*(1.62*s-1.02*s*s),c)};e.id=a;let f=new Z(-d[1],0,d[0]);for(let s of[-1,1])for(let h=1;h<=u;h++){let c=.1+.88*h/u,p=m(c),g=m(Js(1,c+.085)).sub(p),B=.056*Dt(js*Js(1,.18+.82*c))**.7+.004,y=e.count,x=p.clone().addScaledVector(f,s*B).addScaledVector(g,.9);x.y-=B*.3;let b=.5+.5*ho(h+a*11);e.put(p.toArray(),c,b*.55,Ys),e.put(p.clone().add(g).toArray(),c,b*.7,Ys),e.put(x.toArray(),c,b,Ys),s<0?e.index.push(y,y+1,y+2):e.index.push(y+1,y,y+2)}}}function Sd(e,o,n){o.forEach(([t,a,r,i,A,d],u)=>{for(let m=0;m<d;m++){let f=v=>ho(u*17.3+m*5.9+v),s=t+.05*(f(1)-.5),h=a+.05*(f(2)-.5),c=Math.atan2(i,r)+2.3*(f(3)-.5),p=A*1.3*(.5+.62*f(4)),g=p*(.22+.55*f(5)),B=.0044+.0034*f(6),y=c+1.57+.8*(f(7)-.5),x=n(s,h)-.008,b=e.count,w=(v,l,E,I)=>e.put([s+zn(c)*g*v+zn(y)*B*E*I,x+p*l,h+Dt(c)*g*v+Dt(y)*B*E*I],l,f(8),Dl);e.id=u+m;for(let[v,l,E]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let I of[-1,1])w(v,l,E,I);w(1,1-.12*f(9),0,1),e.index.push(b,b+1,b+2,b+1,b+3,b+2,b+2,b+3,b+4,b+3,b+5,b+4,b+4,b+5,b+6)}})}function Md(e,o,n){let t=new Z(-Dt(o.rod.az),0,zn(o.rod.az)),a=n?8:4;o.rests.forEach((r,i)=>{let A=new Z(r.f,r.g+r.h,r.r),d=i?[-.055,.035]:[-.02,.03],u=r.h+.1,m=i?1:1.25,f=n?i?9:5:2,s=Array.from({length:f+1},(c,p)=>{let g=p/f,B=1-g,y=Dt(js*g)*u*.03;return[A.x+d[0]*B+y*Dt(g*6+i*2),A.y-.01-u*B,A.z+d[1]*B+y*zn(g*5+i)]}),h=c=>1+(n?.16*Q0(-(((c-.46)/.05)**2))+.22*S0(.86,1,c):0);e.id=10+i,e.cord(s,c=>kl(.0148,.0112,c)*h(c),Ks,a);for(let[c,p,g]of[[-1,i?.105:.058,1],[1,i?.072:.074,1.12]]){let B=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*p],[.03+.012*p*8,p]].map(([b,w])=>{let v=A.clone().addScaledVector(t,c*b*g*m);return v.y+=w,v.toArray()});e.id=12+i*2+(c>0?1:0),e.cord(n?B:[B[0],B[2],B[4]],b=>kl(.0104,.0064,b),Ks,a);let y=new Z(...B[4]),x=y.clone().sub(new Z(...B[3])).normalize();n&&e.turned(y.toArray(),x.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],Ks+.5,a)}if(i&&n){let p=new Z(...s[5]);e.id=17,e.cord([p.toArray(),[p.x-.012,p.y+.013,p.z-.016],[p.x-.02,p.y+.03,p.z-.025]],g=>kl(.0075,.005,g),Ks,6),e.turned([p.x-.02,p.y+.03,p.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],Ks+.5,6)}})}var Qd=`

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
      float ragged = cwNoise(q * vec2(16., 40.) + 5.), dx = (x - (${ja.x.toFixed(3)})) / ${ja.long.toFixed(3)}, da = a / ${ja.wide.toFixed(3)};

      float damp = smoothstep(.25, -.75, n.x) * smoothstep(-.75, .25, n.y) + .55 * smoothstep(.62, .74, abs(x)); c = mix(c, vec3(.150, .178, .048), .50 * damp * smoothstep(.40, .72, cwNoise(q * vec2(7., 13.) + 11.) + .16 * (ragged - .5)));

      float rub = 1. - smoothstep(.12, 1.25, pow(dx * dx + da * da, 1.5) + .75 * (ragged - .5) + .35 * (cwBark(q) - .8)), grain = cwNoise(q * vec2(4., 88.)); vec3 wood = mix(vec3(.330, .208, .116), vec3(.560, .395, .228), .25 + .45 * grain + .35 * smoothstep(.55, 1., n.y)); c = mix(c, wood, rub * .86);

      float beside = min(abs(x + .100), abs(x - .522)); c *= 1. - .34 * (1. - smoothstep(0., .030, beside)) * smoothstep(-.75, -.35, n.y);
      c *= 1. - .35 * smoothstep(${($o-.012).toFixed(3)}, ${$o.toFixed(3)}, abs(x));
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
`;var{sin:Rr,cos:zl,tan:Iv,max:Fl,min:_l,abs:Ll,hypot:Cv,atan2:Sv}=Math,Mv=(e,o,n)=>{let t=_l(1,Fl(0,(n-e)/(o-e)));return t*t*(3-2*t)},mo={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},Rd=(e,o)=>{let n=0;for(let t of[-.034,0,.034])for(let a of[-.15,0,.15])n=Fl(n,Dn(e+t,o+a)-.1*Ll(t)-.012*Ll(a));return n};function Hl(e,o,n){let t=(n-.5)*2*mo.half+.03*zl(o*9),a=Ll(t),r=Math.sign(t),i=mo.from+mo.wide*o+.012*Rr(n*5.2+o*3)*(1-.4*o),A=_l(o,1-o)<.004||_l(n,1-n)<.004?-.0055:0,d=o*6.2832,u=r>0?1.1:3.4,m=Mv(.75,1.95,a),f=(.0022+.0165*m)*(.62*Rr(d*3.35+u+.7*Rr(d*1.3+u))+.38*Rr(d*6.2+u*2+1.1*n)),s=.0046*Rr(d*1.6+t*2.1)*Rr(d*.9-t*1.7+1),h=.0105+.0125*m+f+s+A,c,p;if(a<=mo.turn){let g=Rd(i,t)+h;c=g*Rr(t),p=g*zl(t)}else{let g=Rd(i,r*mo.turn),B=(a-mo.turn)*mo.down;c=r*g*Rr(mo.turn)+r*h*(1+.5*m)+r*.05*B*B,p=g*zl(mo.turn)-B;let y=Sv(c,p),x=Dn(i,y)+.005+Fl(0,h*.5),b=Cv(c,p);b<x&&(c*=x/b,p>0&&(p*=x/b))}return pe(c,p+e.axisY+i*Iv(e.pitch),i)}var Qv=pe(.8,.55,.24).normalize(),kd=e=>{let o=e.dot(Qv)*.5+.5;return .56+.78*o*o*(3-2*o)},{sin:Io,cos:Wo,PI:Td}=Math,Nl=24,Rv=5.5/Nl;function kv({net:e,log:o}){let n=pe(Wo(e.up),Io(e.up),0),t=pe(0,Io(o.pitch),Wo(o.pitch));t.addScaledVector(n,-t.dot(n)).normalize();let a=pe(e.butt.f,e.butt.y,e.butt.r),r=A=>a.clone().addScaledVector(n,A),i=e.hoop*.5;return{axis:n,across:t,normal:n.clone().cross(t),on:r,r:i,center:r(e.handle+i)}}var Tv=.33;function Xs({axis:e,across:o,center:n,r:t},a,r){r=Math.max(0,r);let i=pe(e.x,0,e.z).normalize(),A=Math.min(1,r*1.25),d=e.clone().lerp(i,A*A*(3-2*A)),u=t*(1-.1*r)*Math.sqrt(1-.972*r**3.2),m=n.clone().addScaledVector(d,u*Wo(a)).addScaledVector(o,u*Io(a));return m.y-=Tv*r**.92+.01*Io(3*a+1)*r,m}function Dd(e,o){let n=kv(o),{axis:t,across:a,normal:r,on:i,r:A,center:d}=n,{handle:u}=o.net,m=[.31,.56,.83],f=p=>.0065*Io(Td*p)*Io(3.1*p+.6),s=p=>{let g=Io(p*127.1)*43758.5453;return g-Math.floor(g)};e.grid(10,21,(p,g)=>{let B=At*p,y=Math.round(p*10)%10,x=m.reduce((E,I,C)=>E+.0032*Math.exp(-(((g-I)/.03)**2))*(.45+.55*Wo(B-C*2.2)),0),b=.0162-.0038*g+x,w=i((u+.02)*g).addScaledVector(a,b*Wo(B)+f(g)).addScaledVector(r,b*Io(B)),v=.5*s(y*7.3)+.3*s(y*3.1+Math.floor(g*5+y*.37))+.2*s(y+Math.floor(g*13)*1.7),l=m.reduce((E,I,C)=>E+Math.exp(-(((g-I)/.022)**2))*Math.max(0,Wo(B-C*2.2))**3,0);e.point(w,11039807,(.74+.46*v)*(1-.52*Math.min(1,l))*(.86+.16*Math.min(1,Math.abs(g-.42)*3))*kd(a.clone().multiplyScalar(Wo(B)).addScaledVector(r,Io(B))))}),e.tube(i(-.004),i(.225),.0205,.019,6241831,12),e.tube(i(-.01),i(.004),.017,.0215,12159566,12);for(let p=0;p<5;p++)e.tube(i(.226+p*.0052),i(.2312+p*.0052),.0198,.0198,p%2?13214052:14333564,10,!1);for(let p of[-1,1])e.tube(i(u-.125).addScaledVector(a,p*.012),i(u+.012).addScaledVector(a,p*.026),.0085,.0115,11040069,8);for(let p=0;p<9;p++)e.tube(i(u-.108+p*.006),i(u-.1022+p*.006),.0225,.0228,p%2?13214052:14663044,10,!1);e.grid(48,8,(p,g)=>{let B=At*g,y=-At*p,x=A+.0125*Wo(y),b=d.clone().addScaledVector(t,x*Wo(B)).addScaledVector(a,x*Io(B)).addScaledVector(r,.0125*Io(y)),w=.5+.5*Io(y*2+.7),v=s(Math.round(p*8)*5.1+Math.floor(g*9+p*3));e.point(b,11369029,(.76+.22*w+.2*v)*kd(t.clone().multiplyScalar(Wo(y)*Wo(B)).addScaledVector(a,Wo(y)*Io(B)).addScaledVector(r,Io(y))))});let h=12;for(let p of[-1,1])for(let g=0;g<Nl;g++)e.grid(h,1,(B,y,x,b)=>{let w=At*(g/Nl+p*Rv*y),v=Xs(n,w,y),l=Xs(n,w+p*.04,Math.min(1,y+.02)).sub(Xs(n,w,y-.02)).normalize(),E=pe(v.x-d.x,.15,v.z-d.z).normalize(),I=l.clone().cross(E).normalize();v.addScaledVector(I,(B-.5)*.0044).addScaledVector(E,p*.001),b===0&&v.lerp(d.clone().addScaledVector(t,A*Wo(w)).addScaledVector(a,A*Io(w)),.8),e.point(v,p>0?13216626:11242071,1-.34*y)},g%2?!1:[1,5]);let c=Xs(n,0,1).add(Xs(n,Td,1)).multiplyScalar(.5);e.blob(c.x,c.y+.004,c.z,.046,.008,.046,11769184,0,8)}var{sin:Do,cos:An}=Math,$s=-.23,zd=11102266,ta=13933150,Dv=6109732,tr=14265176,zv=7027234;function _d(e,o,n,t){let a=o.yaw+.27,r=o.f+.012,i=o.r-.095,A=n(r,i),d=(c,p,g)=>{let B=c*An(a)-g*Do(a),y=c*Do(a)+g*An(a);return pe(r+B,A+p+B*Math.tan(o.tiltF)+y*Math.tan(o.tiltR),i+y)},u=(c,p)=>{let g=e.mark().vertex;p();for(let B=g;B<e.mark().vertex;B++)t[B]=[-1,c]},m=0;function f(c,p,g,B,y,x,b,{tilt:w=0,coat:v=null,far:l=!0}={}){let E=[],I=[B,y,x],C=I.indexOf(Math.max(B,y,x));v===null&&m++;for(let S of[-.5,.5])for(let M of[-.5,.5])for(let Q of[-.5,.5])E.push(d(c+S*B*An(w)-M*y*Do(w),p+M*y*An(w)+S*B*Do(w),g+Q*x));for(let[S,M,Q,z,T]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[S,M,Q,z].map(R=>{let D=e.point(E[R],b,T),k=[R&4?.5:-.5,R&2?.5:-.5,R&1?.5:-.5].map((_,G)=>_*I[G]);return t[D]=v===null?[k[C]-20-m*.37%5,k[0]+k[1]+k[2]-k[C]+m*.119]:[-1,v],D}),l)}let s=(c,p)=>[.176-Do($s)*c+An($s)*p,.216+An($s)*c+Do($s)*p],h=(c,p,g,B,y,x,b,w)=>f(...s(c,p),g,y,B,x,b,{tilt:$s,...w});f(0,.012,0,.3,.02,.508,Dv),f(0,.15,0,.284,.01,.49,8015665);for(let c of[-1,1]){for(let p=0;p<2;p++)f(.151*c,.054+p*.1075,0,.02,.1055,.506,[10247989,zd][p]);f(0,.1075,.256*c,.29,.213,.02,10641976),f(.151*c,.2195,0,.027,.011,.536,ta),f(0,.2195,.2565*c,.276,.011,.024,ta);for(let p of[-1,1])for(let g=0;g<6;g++){let B=.0205+g*.0352;g%2?f(.1555*p,B,.2565*c,.0125,.0335,.0205,8145963,{far:!1}):f(.151*p,B,.261*c,.0208,.0335,.0125,8868911,{far:!1})}for(let p of[-1,1])u(2,()=>{f(.147*p,.0195,.2675*c,.034,.037,.003,tr,{coat:2,far:!1}),f(.1625*p,.0195,.252*c,.003,.037,.034,tr,{coat:2,far:!1})});f(.1625,.196,.165*c,.003,.036,.052,tr,{coat:2,far:!1}),u(2,()=>e.tube(d(.1665,.2205,.165*c-.028),d(.1665,.2205,.165*c+.028),.0062,.0062,tr,8))}h(.15,0,0,.262,.014,.492,zd);for(let c of[-1,1]){h(.15,0,.2555*c,.3,.03,.025,ta);for(let p of[.014,.286])h(p,.0165,.2505*c,.034,.003,.039,tr,{coat:2,far:!1})}h(.0115,0,0,.023,.03,.488,ta),h(.2885,0,0,.023,.03,.488,ta),u(3,()=>e.grid(12,6,(c,p)=>{let g=-c*At,B=(p-.5)*.172,y=.0105+.03*Do(Math.PI*p)**.55,x=.0062+.003*Do(Math.PI*p)**2,[b,w]=s(.158+1.5*x*An(g),y+x*Do(g));e.point(d(b,w,B),zv,.92+.22*Do(g))}));for(let c of[-1,1])h(.158,.01,.086*c,.03,.006,.024,tr,{coat:2,far:!1});f(-.163,.186,0,.004,.046,.04,tr,{coat:2}),u(2,()=>{e.tube(d(-.166,.176,0),d(-.173,.176,0),.0072,.006,tr,8)}),h(.3,-.006,0,.026,.004,.034,tr,{coat:2,far:!1}),f(-.012,.186,.018,.276,.062,.01,ta),f(-.02,.18,.136,.01,.05,.226,ta);for(let[c,p,g,B]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let y=e.mark().vertex;e.grid(9,14,(x,b,w,v)=>{let[l,E]=[[1e-4,.156],[.054,.156],[.055,.164],[.046,.172],[.044,.214],[.046,.236],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][v],I=-x*At;e.point(d(c+l*An(I),E,p+l*Do(I)),v===3||v===4||v===5?g:v===9?3810327:B,.94+.1*An(I))}),e.tube(d(c+.046,.18,p),d(c+.066,.16,p+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([c,p],g)=>{let B=g===2?.03:.034,y=g===2?1.12:.92,x=[[.0012,0,9398850],[.004,.002,9398850],[.0045,.05,9398850],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.098,16181448],[.0238,.101,p],[.0205,.12,p],[.011,.134,p],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],b=e.mark().vertex;e.grid(x.length-1,10,(w,v,l,E)=>{let[I,C,S]=x[E],M=-w*At;e.point(d(c+y*I*An(M),.158+.0238*y+y*I*Do(M),B+y*C+.012),S,.96+.06*Do(M))});for(let w=b;w<e.mark().vertex;w++)t[w]=[-1,3]}),h(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([c,p,g,B],y)=>{let x=(b,w,v)=>{let[l,E]=s(p+b,-.0112-w);return d(l,E,c+v)};e.tube(x(-.017,.004,0),x(.016,.006,.002),.0032,.006,g,5,!1);for(let b=0;b<5;b++){let w=-.9+b*.45,v=e.point(x(.01,.004,0),B,.82);e.point(x(.012-.036*An(w),.013+.005*(b%2),.038*Do(w)),B,1.12),e.point(x(.002,.006,.012*(b<2?-1:1)),B,.95),e.face(v,v+1,v+2,void 0,!1)}})}var _v=`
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
`,bt={f:-1.21,r:-.865,halfF:.568,halfR:.824},Lv={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},Fv=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],Pl=.235,oa=.0135;function Fd(e,o,n,t){let a=Ls({lod:!0}),{sin:r,cos:i,hypot:A,min:d,max:u,exp:m,PI:f}=Math,s=[],h=(te,J,K,Y)=>{let se=a.grid(te,J,K,Y);return s.push([se,te,J]),se},c=(te,J)=>o(e.x+te,e.z+J),{hat:p,mug:g,kettle:B,book:y}=Lv,x=(te,J,K)=>{let Y=d(1,u(0,(K-te)/(J-te)));return Y*Y*(3-2*Y)},b=[n.kit.f+.012,n.kit.r-.095],w=n.kit.yaw+.27,v=(te,J)=>{let K=0;for(let[fe,Ae,we]of[p,g,B,y])K=u(K,1-x(we,we+.1,A(te-fe,J-Ae)));let Y=te-b[0],se=J-b[1],ie=Y*i(w)+se*r(w),re=se*i(w)-Y*r(w);return u(K,1-x(0,.09,A(u(0,Math.abs(ie)-.165),u(0,Math.abs(re)-.27))))},l=(te,J)=>{let K=1-v(te,J),Y=d(bt.halfF-Math.abs(te-bt.f),bt.halfR-Math.abs(J-bt.r)),se=.0205+.0022*r(11*te+7*J)+.0016*r(17*J-9*te);for(let[ie,re,fe,Ae,we,Ee]of Fv){let ve=fe-ie,Qe=Ae-re,be=A(ve,Qe),ce=((te-ie)*ve+(J-re)*Qe)/(be*be),le=((te-ie)*Qe-(J-re)*ve)/be+.018*r(ce*5+ie*9);ce>-.15&&ce<1.15&&(se+=K*we*m(-le*le/(Ee*Ee*(le>0?.6:1.5)))*r(f*d(1,u(0,(ce+.15)/1.3)))**.8)}return c(te,J)+se-.0095*(1-x(0,.055,Y))};function E(te,J){let K=bt.f+bt.halfF*(2*J-1)+.03*(2*te-1)+.014*r(te*13+J*4),Y=bt.r+bt.halfR*(2*te-1)-.03*(2*J-1)+.012*r(17*J+te*3),se=0,ie=(Pl-2*bt.halfF*(1-J)-2*bt.halfR*(1-te))/Math.SQRT2;if(ie>0){let re=d(f,ie/oa),fe=oa*r(re)-u(0,ie-f*oa),Ae=ie-fe;se=oa*(1-i(re))+.006*x(f*oa,.11,ie),K-=Ae/Math.SQRT2,Y-=Ae/Math.SQRT2}return pe(K,l(K,Y)+se,Y)}let I=[],C=(te,J)=>{let K=a.mark().vertex;J();for(let Y=K;Y<a.mark().vertex;Y++)I[Y]=[-1,te]};a.grid(28,40,(te,J)=>{I[a.point(E(te,J),16048049,.97+.03*r(9*te+J*7))]=[te,J]});for(let te of[0,1])for(let J=0;J<49;J++){let K=(J+.5)/49,Y=.026+.007*r(J*17);a.grid(2,1,(se,ie)=>{let re=E(K+(se-.5)*.0085*(1-.45*ie)+.004*r(J*5)*ie,te+(2*te-1)*Y*ie);re.y-=.007*ie,a.point(re,J%3?14796439:12878945,1-.23*ie)})}let S=[0,.012],M=[0,.007];for(let te=1;te<30;te++)S.push(.012+.976*te/30);S.push(.988,1);for(let te=1;te<28;te++)M.push(.007+.986*te/28);M.push(.993,1),a.grid(M.length-1,S.length-1,(te,J,K,Y)=>{let se=Hl(n.log,S[K],M[Y]);I[a.point(se,16777215,1)]=[S[K]-3,M[Y]]});for(let te of[0,1])for(let J=0;J<31;J++){let K=Hl(n.log,.012+.976*(J+.5)/31,te),Y=te?1:-1;a.grid(1,2,(se,ie)=>{let re=K.clone(),fe=se*At;re.x+=Y*(.003+.006*ie*r(J*7))+.0062*(1-.25*ie)*i(fe),re.y+=.004-ie*(.05+.008*r(J*5)),re.z+=.0072*(1-.25*ie)*r(fe)+.008*r(J*3)*ie,a.point(re,J%4?15521448:6263440,1.04-.2*ie)})}let[Q,z]=p,T=l(Q,z),R=(c(Q+.18,z)-c(Q-.18,z))/.36,D=(c(Q,z+.18)-c(Q,z-.18))/.36;function k(te,J,K){let Y=J*i(te),se=J*1.065*r(te);return pe(Q+Y,T+K+Y*R+se*D,z+se)}h(16,40,(te,J,K,Y)=>{let se=At*te,ie=.233*J*(1+.029*r(3*se)+.016*i(5*se)),re=.01+J*J*(.022+.019*r(2*se+.6)+.017*r(se*3));a.point(k(se,ie,re),Y===16?13080658:15779444,(Y%2?.92:1)*(.88+.06*r(11*se)+.13*J)*(1-.24*x(.8,.52,J)*x(.44,.52,J))),I[a.mark().vertex-1]=[.233*J-9,1.2*te]});let _=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],G=0;h(_.length-1,36,(te,J,K,Y)=>{let[se,ie]=_[Y],re=-At*te;!K&&Y&&(G+=A(se-_[Y-1][0],ie-_[Y-1][1]));let fe=a.point(k(re,se*(1+.027*r(3*re)),ie+.003*i(2*re)),Y===1||Y===2?9913399:15251816,.89+.085*r(re*19)+.08*i(re*5)+.1*J);Y>2&&(I[fe]=[G-8.7,1.2*te])});for(let te of[-1,1])a.grid(7,2,(J,K)=>{let Y=2.53+te*K*.42;a.point(k(Y,.117+.021*(J-.5)+.062*K,.061-.017*K+.009*r(5*K)),11227201,.9+.17*r(K*4))});let[H,F]=g,P=l(H,F)-.002,L=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];C(1,()=>{h(L.length-1,28,(te,J,K,Y)=>{let[se,ie]=L[Y],re=-At*te;a.point(pe(H+se*i(re),P+ie,F+se*r(re)),Y>=11?9061660:Y>=5&&Y<=8?3431268:16773072,Y<9?.96+.08*i(re)+.04*r(re):Y<11?.7:.78+.16*i(re))}),h(12,8,(te,J)=>{let K=J*3.5-.18,Y=-te*At,se=.034+.0075*i(Y);a.point(pe(H+.0075*1.45*r(Y),P+.058+se*i(K),F+.054+se*r(K)),16771013,.94+.08*i(Y))})}),Nv(a,y,l,I),Dd(a,n),_d(a,n.kit,l,I),C(1,()=>Pv(a,h,B[0],l(B[0],B[1])-.002,B[1]));let O=a.finish("Tea on the fishing bank"),U=O.geometry.attributes.normal,V=new Z,ee=new Z;for(let[te,J,K]of s)for(let Y=0;Y<=J;Y++){let se=te+Y*(K+1),ie=se+K;V.fromBufferAttribute(U,se).add(ee.fromBufferAttribute(U,ie)).normalize(),U.setXYZ(se,V.x,V.y,V.z),U.setXYZ(ie,V.x,V.y,V.z)}O.position.set(e.x,0,e.z),O.castShadow=!0;let q=new Float32Array(O.geometry.attributes.position.count*2).fill(-1);I.forEach((te,J)=>q.set(te,2*J)),O.geometry.setAttribute("blanket",new Ie(q,2));let N=O.material;t(N);let W=N.onBeforeCompile,oe=N.customProgramCacheKey.bind(N),ne=(te,J,K)=>`near_=max(near_,1.-smoothstep(0.,${K.toFixed(3)},length(vBankAt-vec2(${te[0].toFixed(3)},${te[1].toFixed(3)}))-${J.toFixed(3)}));`;return N.onBeforeCompile=(te,J)=>{W.call(N,te,J),te.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+te.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),te.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+_v+Hv+te.fragmentShader.replace("#include <color_fragment>",`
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
        float lining=smoothstep(${(oa*1.6*Math.SQRT2).toFixed(4)},${(oa*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(Pl-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${ne(p,.205,.085)} ${ne(g,.05,.05)} ${ne(B,.1,.085)}
        { vec2 q=vBankAt-vec2(${b.map(K=>K.toFixed(3)).join(",")}); q=vec2((${i(w).toFixed(4)})*q.x+(${r(w).toFixed(4)})*q.y,(${i(w).toFixed(4)})*q.y-(${r(w).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${y[0].toFixed(3)},${y[1].toFixed(3)}); q=vec2((${i(Ja).toFixed(4)})*q.x+(${r(Ja).toFixed(4)})*q.y,(${i(Ja).toFixed(4)})*q.y-(${r(Ja).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},N.customProgramCacheKey=()=>oe()+"-blanket",O}var Ld=(2*mo.half-2*mo.turn)*mo.down+2*mo.turn*.262,Hv=`

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));
  vec3 c=base*(1.+.52*broad+.30*dab+.26*hair); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${mo.wide.toFixed(2)},${Ld.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${Ld.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${mo.wide.toFixed(2)}-m.x);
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
`,Ja=.62;function Nv(e,[o,n],t,a){let{sin:r,cos:i}=Math,A=i(Ja),d=r(Ja),u=(s,h,c)=>{let p=o+s*A-c*d,g=n+s*d+c*A;return pe(p,t(o,n)+h,g)},m=(s,h)=>{let c=Math.abs(s);return[.08*s*(1-.03*c),h+.034*(1-c**1.7)-.004*c]},f=e.mark().vertex;e.grid(1,12,(s,h)=>{let[c,p]=m(2*s-1,.01);e.point(u(c,p,(h-.5)*.205),Math.abs(s-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*s-1)))});for(let s of[-1,1])e.grid(1,12,(h,c)=>{let[p,g]=m(s*(2*h-1),.01-.0032*c);e.point(u(p,g,s*.1025),5003312,.85)}),e.grid(1,12,(h,c)=>{let[p,g]=m(.94*s*(2*h-1),.0068-.0062*c);e.point(u(p,Math.max(8e-4,g-.012*c*(1-(2*h-1)**2)),s*.0985),15917757,1-.22*c)}),e.grid(1,1,(h,c)=>{let p=s*(.36+.3*h),[g,B]=m(p,.0106);e.point(u(g,B,s*(c-.5)*.12),14267754,1)});for(let s=f;s<e.mark().vertex;s++)a[s]=[-1,0];e.grid(5,1,(s,h)=>e.point(u(.01+(s-.5)*.007+.02*h*h,.014*(1-h)+.002,.1+.055*h),11026479,1.05-.2*h))}function Pv(e,o,n,t,a){let{sin:r,cos:i}=Math,A=15785138,d=3693920,u=7619623,m=[[1e-4,.002,d],[.09,0,d],[.112,.006,d],[.117,.011,d],[.1235,.018,A],[.133,.04,A],[.139,.074,A],[.139,.107,A],[.1345,.142,A],[.124,.172,A],[.108,.191,A],[.099,.1965,A],[.1025,.2,d],[.1035,.205,d],[.1005,.21,d],[.09,.217,A],[.062,.229,A],[.03,.2345,A],[0,.235,A]];o(m.length-1,32,(f,s,h,c)=>{let[p,g,B]=m[c],y=-f*At;e.point(pe(n+p*i(y),t+g,a+p*r(y)),B,.97+.06*i(y)+.03*r(2*y))}),e.tube(pe(n,t+.228,a),pe(n,t+.256,a),.015,.019,u),e.blob(n,t+.261,a,.035,.015,.035,u),o(12,12,(f,s)=>{let h=f*At,c=.052-.032*s+.006*s**12;e.point(pe(n-.091-.144*s+.69*c*r(h),t+.073+.13*s-.021*r(At*s)+.73*c*r(h),a+c*i(h)),s>.95?d:A,.98+.04*r(h))}),e.tube(pe(n-.235,t+.203,a),pe(n-.237,t+.205,a),.019,.019,3944484),o(28,8,(f,s)=>{let h=Math.PI*s,c=-At*f,p=s>.33&&s<.67,g=p?.0155:.0055;e.point(pe(n+i(c)*g,t+.15+(.209+g*r(c))*r(h),a+(.132+g*r(c))*i(h)),p?u:d,.95+.12*r(c))});for(let f of[-1,1])e.tube(pe(n,t+.15,a+f*.131),pe(n,t+.15,a+f*.143),.0115,.0095,d,8,!1)}var{sin:Yt,cos:po,PI:Zo,min:k0,max:Ul,abs:Gl}=Math,_n=Zo*2,kr=(e,o,n)=>new Z(e,o,n),T0=(e,o,n)=>e+(o-e)*n,R0=3,Ol=4,Gv=5,Hd=6,Wl=7,ql={r:.24,rim:.375,lid:.05,stakes:28,rows:29},Tr=e=>{let o=e/ql.rim;return T0(.176,.214,o)+.064*Yt(Zo*k0(1,o**.8))**.9-.006};function Ov(e){let o=[],n=(d,u)=>{let m=0;for(let f=1.2;f<2.2;f+=.1)m=Ul(m,Dn(d,u*f)*Yt(f));return u*m};for(let[d,u,m,f]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])o.push([n(d,u),d,u,.5*(ho(d*9)-.5),m,f]);for(let[d,u]of[[-.15,.13],[.02,.09],[.15,.12]])o.push([d,$o+.03,.2,1,u,6]);let{f:t,r:a,halfF:r,halfR:i}=bt,A=.022;for(let[d,u,m]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])o.push(u===0?[t-r-A,a+d*i,1,.2,m,7]:u===1?[t+d*r,a-i-A,.2,1,m,7]:[t+d*r,a+i+A,.1,-1,m,6]);for(let[d,u]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])o.push([e.creel.f+.205*po(d),e.creel.r+.205*Yt(d),po(d),Yt(d),u,7]);return o}function Wv(e,o=()=>e.creel.y){let n=$i(),t=e.log.pitch,a=kr(0,Yt(t),po(t)),r=kr(0,po(t),-Yt(t)),i=kr(0,e.log.axisY,0),A=(v,l,E)=>{let I=i.clone().addScaledVector(a,v).addScaledVector(r,E*po(l));return I.x+=E*Yt(l),[I.x,I.y,I.z]},d=e.creel,u=kr(po(d.yaw),Math.tan(d.tiltF),Yt(d.yaw)).normalize(),m=kr(-Yt(d.yaw),Math.tan(d.tiltR),po(d.yaw)).normalize(),f=m.clone().cross(u).normalize(),s=u.clone().cross(f).normalize(),h=s.clone().cross(f),c=(v,l,E)=>{let I=kr(d.f,d.y,d.r).addScaledVector(s,l*po(v)).addScaledVector(f,E).addScaledVector(h,l*Yt(v));return[I.x,I.y,I.z]},p=Math.atan2(-h.x*.85-h.z*-.3,-s.x*.85-s.z*-.3),g=v=>{Id(n,A,v),v&&(Cd(n,[.265,-.61],o),Sd(n,Ov(e),o)),Md(n,e,v);let{rim:l,stakes:E,rows:I}=ql;n.id=0,n.net(v?6:3,v?28:12,(S,M)=>{let Q=T0(.004,l,M);n.put(c(-S*_n,Tr(Q)-.0085,Q),S,M,v?Gv:R0+.5)});let C=S=>l+.01+ql.lid*(1-(S/.222)**2);if(!v)n.net(3,12,(S,M)=>{let Q=.226*(1-M);n.put(c(-S*_n,Q,C(Q)),S,M,R0+.5)});else{let S=(l-.016)/I,M=2,Q=2,z=(D,k,_,G,H,F)=>{n.id=D,n.net(M,G,(P,L)=>{let O=P*_n,U=po(Zo*(E*P+D)),V=(L-.5)*Zo,[ee,q,N,W]=_,oe=F*U;n.put(c(-O,ee(q)+(N?oe+.0052*po(V):H*Yt(V)*.5),q+(N?Yt(V)*H*.56:0)+(N?0:oe+.005*po(V))),P*ee(q)*_n,L,R0+.49*(.5+.5*U))})};for(let D=0;D<I;D++)z(D,0,[Tr,.01+S*(D+.5),1,0],E*Q,S,.0042);for(let D=0;D<E;D++){let k=-D/E*_n;n.id=D,n.cord(Array.from({length:6},(_,G)=>{let H=.004+(l-.004)*G/5;return c(k,Tr(H),H)}),.004,Ol,4)}for(let[D,k,_,G]of[[Tr(l)-.001,l+.001,.0068,15],[.224,l+.014,.0056,14]])for(let H=0;H<3;H++)n.id=40+H,n.cord(Array.from({length:57},(F,P)=>{let L=P/56*_n,O=L*G+H*_n/3;return c(-L,D+_*.72*po(O),k+_*.72*Yt(O))}),_*.78,Ol,3);for(let D=0;D<12;D++){let k=.216-D*.0172;n.id=60+D,n.net(2,E*Q,(_,G)=>{let H=_*_n,F=po(Zo*(E*_+D)),P=(G-.5)*Zo,L=Ul(.002,k+Yt(P)*.0098);n.put(c(H,L,C(k)+.0034*F*k0(1,k/.06)+.0046*po(P)+(k-L)*.3),_*k*_n,G,R0+.49*(.5+.5*F))})}for(let D=0;D<2;D++)n.id=80+D,n.cord(Array.from({length:33},(k,_)=>{let G=_/32,H=.01+.056*Yt(Zo*G)**.62,F=(G-.5)*.17,P=G*26+D*Zo,L=p+Zo/2,O=.0052*po(P),U=C(Gl(F))-.008+H+.0052*Yt(P);return c(L+Math.atan2(O,F),Math.hypot(F,O),U)}),.0052,Ol,5);let T=(D,k,_,G)=>{n.id=G;let H=D.length-1,F=0,P=D.map(L=>kr(...L));n.net(H,5,(L,O,U,V)=>{let ee=P[k0(H,V+1)].clone().sub(P[Ul(0,V-1)]).normalize(),q=kr(d.f,d.y+.2,d.r),N=P[V].clone().sub(q);N.addScaledVector(ee,-N.dot(ee)).normalize();let W=ee.clone().cross(N);!U&&V&&(F+=P[V].distanceTo(P[V-1]));let[oe,ne]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][U],te=P[V].clone().addScaledVector(W,oe*k).addScaledVector(N,ne);n.put([te.x,te.y,te.z],F,oe,_)})},R=[];for(let D=0;D<=26;D++){let k=T0(-.222,.222,D/26);R.push(c(k<0?p+Zo:p,Gl(k),C(Gl(k))+.0105))}for(let D of[-.017,0,.02,.045,.073,.099,.121]){let k=l-D;R.push(c(p,Tr(k0(k,l))+(D<.005?.015:.0118)+(D>.11?.003:0),k))}T(R,.0135,Hd,0);{let D=l-.063,k=Tr(D)+.015,_=.0205/k,G=[[-_,-.0125],[_,-.0125],[_,.0125],[-_,.0125],[-_,-.0125]];n.id=0,n.cord(G.map(([H,F])=>c(p+H,k,D+F)),.0021,Wl,6),n.cord([[-_*.1,.0125],[0,0],[_*.05,-.014]].map(([H,F])=>c(p+H,k+.0022,D+F)),.0014,Wl,5)}T(Array.from({length:41},(D,k)=>{let _=k/40,G=p+T0(-1.62,1.5,_),H=l-.017-.225*Yt(Zo*_)**.75-.018*_;return c(G,Tr(H)+.011+.006*Yt(Zo*_),H)}),.0125,Hd,1);for(let[D,k]of[[p-1.62,l-.017],[p+1.5,l-.035]])n.id=1,n.cord(Array.from({length:17},(_,G)=>{let H=G/16*_n;return c(D+po(H)*.0165/.22,Tr(k)+.0125,k+Yt(H)*.0165)}),.0023,Wl,6)}};g(!0);let B=n.index.length;g(!1);let y=n.mesh("","",null,"","").geometry,x=y.attributes.made,b=y.attributes.normal;for(let v=0;v<x.count;v++)x.getZ(v)>=Ys&&b.setXYZ(v,.46,.8,.39);let w=y.index.array;return{geometry:y,near:new Ie(w.slice(0,B),1),far:new Ie(w.slice(B),1)}}var Uv=` if (made.z > ${Dl-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function Nd(e,o,n,t,a={value:0}){let{geometry:r,near:i,far:A}=Wv(o,t),d=new Ft({side:nt,fog:!0});r.setIndex(i),d.name="log-and-creel",n(d);let u=d.onBeforeCompile,m=d.customProgramCacheKey.bind(d);d.onBeforeCompile=(s,h)=>{u.call(d,s,h),s.uniforms.uTuftTime=a,s.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Uv+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),s.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+qv+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},d.customProgramCacheKey=()=>m()+"|log-and-creel";let f=new Re(r,d);return f.name="The log and the creel",f.position.set(e.x,0,e.z),f.castShadow=!0,f.receiveShadow=!1,f.userData.lod={near:i,far:A,on:"near"},f}var qv=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${Qd}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var Vv=e=>.8*Math.min(1,5/Math.max(e,.1)),ft={x:42.45,z:-12.6},Ln={x0:ft.x-4.5,x1:ft.x+9.5,z0:ft.z-12,z1:ft.z+12},D0=Kt.log.len/2,lo={f:.42,r:.32,w:.28},Xa={f:2.6,r:.15,w:.45},Zs=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,Kv=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${ft.x.toFixed(3)}, ${ft.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-D0).toFixed(3)}), vec2(0.0, ${D0.toFixed(3)})) - ${(Kt.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Zs(Bo.creel)}), dKit = length(q - ${Zs(Bo.kit)});
  float dPath = stationSeg(q, vec2(${lo.f}, 0.0), vec2(${Xa.f}, ${Xa.r})) - ${Xa.w};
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
`,na=(e,o,n,t,a,r)=>{let i=a-n,A=r-t,d=Math.max(0,Math.min(1,((e-n)*i+(o-t)*A)/(i*i+A*A)));return Math.hypot(e-n-i*d,o-t-A*d)};function z0(e,o){let n=e-ft.x,t=o-ft.z,a=na(n,t,0,-D0,0,D0)-Kt.log.r-.04,r=Math.hypot(n-Bo.creel.f,t-Bo.creel.r),i=Math.hypot(n-Bo.kit.f,t-Bo.kit.r),A=Math.max(Math.abs(n-bt.f)-bt.halfF,Math.abs(t-bt.r)-bt.halfR),d=na(n,t,lo.f,-lo.r,lo.f,lo.r)-lo.w;return{things:Math.min(a,r-Kt.creel.w/2-.02,A),feet:d,edge:Math.min(a-.75,na(n,t,lo.f,0,Xa.f,Xa.r)-Xa.w,r-.6,i-.8,A-.28,na(n,t,-2.55,.32,-.08,.58)-.24)}}function Yv(e,o){let n=na(e,o,lo.f,-lo.r,lo.f,lo.r)-lo.w,t=na(e,o,-.21,.55,2.3,-.09)-.18,a=na(e,o,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,t,a)+.08)/.5)))}var jv="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",Pd="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",Gd="// STATION_ROOT_SCALE";function Od({scene:e,light:o,water:n=.02,time:t={value:0}}){let a=(b,w,v)=>new Z(ft.x+b,w,ft.z+v),r=[],A=Math.ceil((Ln.x1-Ln.x0)/.5),d=Math.ceil((Ln.z1-Ln.z0)/.5),u=Array.from({length:A*d},()=>[]),m=(b,w)=>[Math.floor((b-Ln.x0)/.5),Math.floor((w-Ln.z0)/.5)];function f(b){let w=b.geometry.attributes.position,v=b.geometry.index;if(!w)return;b.updateWorldMatrix(!0,!1);let l=[new Z,new Z,new Z],E=v?v.count:w.count;for(let I=0;I<E;I+=3){for(let _=0;_<3;_++)l[_].fromBufferAttribute(w,v?v.getX(I+_):I+_).applyMatrix4(b.matrixWorld);let C=Math.min(l[0].x,l[1].x,l[2].x),S=Math.max(l[0].x,l[1].x,l[2].x),M=Math.min(l[0].z,l[1].z,l[2].z),Q=Math.max(l[0].z,l[1].z,l[2].z);if(S<Ln.x0||C>Ln.x1||Q<Ln.z0||M>Ln.z1)continue;let z=r.length;r.push(l.map(_=>[_.x,_.y,_.z]));let[T,R]=m(C,M),[D,k]=m(S,Q);for(let _=Math.max(0,T);_<=Math.min(A-1,D);_++)for(let G=Math.max(0,R);G<=Math.min(d-1,k);G++)u[G*A+_].push(z)}}function s(b,w,v=!1){let[l,E]=m(b,w);if(l<0||E<0||l>=A||E>=d)return v?n:null;let I=-1/0,C=1/0,S=n;for(let M of u[E*A+l]){let[Q,z,T]=r[M],R=(z[2]-T[2])*(Q[0]-T[0])+(T[0]-z[0])*(Q[2]-T[2]);if(Math.abs(R)>1e-12){let D=((z[2]-T[2])*(b-T[0])+(T[0]-z[0])*(w-T[2]))/R,k=((T[2]-Q[2])*(b-T[0])+(Q[0]-T[0])*(w-T[2]))/R,_=1-D-k;D>=-1e-6&&k>=-1e-6&&_>=-1e-6&&(I=Math.max(I,D*Q[1]+k*z[1]+_*T[1]))}if(v)for(let D of r[M]){let k=(D[0]-b)**2+(D[2]-w)**2;k<C&&(C=k,S=D[1])}}return I>-1/0?I:v?S:null}let h=(b,w)=>s(b,w,!0),c=(b,w=16777215)=>{let v=new Ft({map:b,color:w,side:nt,fog:!0});return o(v),v},p=(b,w)=>{let v=[],l=[],E=[],I=[],C=new Z,S=new Ma;for(let T of w)T.updateMatrixWorld(!0),T.traverse(R=>{if(!R.isMesh)return;let{position:D,normal:k,color:_}=R.geometry.attributes,G=v.length/3,H=R.material.color;S.getNormalMatrix(R.matrixWorld);for(let F=0;F<D.count;F++)v.push(...C.fromBufferAttribute(D,F).applyMatrix4(R.matrixWorld)),l.push(...C.fromBufferAttribute(k,F).applyMatrix3(S).normalize()),E.push(H.r*(_?_.getX(F):1),H.g*(_?_.getY(F):1),H.b*(_?_.getZ(F):1));for(let F of R.geometry.index.array)I.push(G+F);R.geometry.dispose()});let M=new et;M.setIndex(I),M.setAttribute("position",new Ye(v,3)),M.setAttribute("normal",new Ye(l,3)),M.setAttribute("color",new Ye(E,3));let Q=c(null);Q.vertexColors=!0;let z=new Re(M,Q);return z.name=b,z},g=new Vt;g.name="fishing_station";async function B(){if(!r.length)return console.warn("station: no turf sampled round the seat"),null;let b=Ed((R,D)=>h(ft.x+R,ft.z+D),n);g.add(x.seat=Nd(ft,b,o,(R,D)=>h(ft.x+R,ft.z+D),t));let w=RA({material:R=>new Ft({...R,fog:!0}),light:o});w.draw((R,D)=>{let k=b.rod.at(R);return D.set(ft.x+k.f,k.y,ft.z+k.r)});let v=[[.1,.03],...MA.map(R=>[R,QA(R)+.004])].map(([R,D])=>{let k=b.rod.at(R);return a(k.f,k.y-D,k.r)}),l=new iA(new et().setFromPoints([...v,...b.line.pts.map(R=>a(R.f,R.y,R.r))]),new sA({color:15920868,transparent:!0,opacity:.8,fog:!0})),E=a(b.line.pts[0].f,b.line.pts[0].y,b.line.pts[0].r),I=new Z;l.onBeforeRender=(R,D,k)=>{l.material.opacity=Vv(I.setFromMatrixPosition(k.matrixWorld).distanceTo(E))};let C=new Re(SA(12),new Ft({color:16777215})),S=b.line.pts[1];C.scale.setScalar(Xc),C.position.copy(a(S.f,S.y-CA*Xc,S.r));let M=w.group.children[0];w.group.remove(M);let Q=p("rod_fittings",[w.group,C]);for(let R of[M,Q])R.castShadow=!0;M.frustumCulled=!0,g.add(M,Q,l),x.resting=[M,Q,l];let z=[],T=[];for(let R of r){let D=R.map(k=>Yv(k[0]-ft.x,k[2]-ft.z));if(!(Math.max(...D)<.01&&!R.some(k=>Math.abs(k[0]-ft.x)<2.2&&Math.abs(k[2]-ft.z)<2.1)))for(let k=0;k<3;k++)z.push(R[k][0],R[k][1]+.012,R[k][2]),T.push(D[k])}if(z.length){let R=new et;R.setAttribute("position",new Ye(z,3)),R.setAttribute("aWorn",new Ye(T,1)),R.computeVertexNormals();let D=new Ft({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});o(D);let k=D.onBeforeCompile,_=D.customProgramCacheKey.bind(D);D.onBeforeCompile=(H,F)=>{k.call(D,H,F),H.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),H.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+H.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},D.customProgramCacheKey=()=>_()+"|worn";let G=new Re(R,D);G.renderOrder=1,g.add(G)}return x.picnic=Fd(ft,h,b,o),g.add(x.picnic),e.add(g),x.picnic.updateWorldMatrix(!0,!1),x.layout=b,console.info(`station: seat ${b.seat.y.toFixed(2)} m (${(b.seat.y-h(ft.x,ft.z)).toFixed(2)} over the turf), log pitched ${(b.log.pitch*57.3).toFixed(1)} deg, net at ${(b.net.up*57.3).toFixed(0)} deg, rod ${(b.rod.pitch*57.3).toFixed(0)} deg, ${r.length} turf triangles`),b}function y(b,w=()=>null){let v=0,l=(I,C)=>{if(!I||I.userData.station)return;I.userData.station=!0;let S=I.onBeforeCompile,M=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(Q,z)=>{S.call(I,Q,z);for(let[T,R]of C){if(!Q.vertexShader.includes(T)){console.warn("station: meadow anchor missing in",I.name||I.type,T);continue}Q.vertexShader=Q.vertexShader.replace(T,T+R)}Q.vertexShader=Kv+Q.vertexShader,C[0][0]===Gd&&Q.fragmentShader?.includes("vEntryRest")&&(Q.fragmentShader=Q.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${ft.x}, ${ft.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},I.customProgramCacheKey=()=>M()+"|station",I.needsUpdate=!0,v++},E=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return b.traverse(I=>{if(!I.isMesh)return;let C=I.material?.name||"";if(/blade/i.test(C))for(let S of[I.material,w(I.material)])l(S,[[Gd,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[jv," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(C)&&(l(I.material,[[Pd,E]]),l(I.customDepthMaterial,[[Pd,E]]))}),v}let x={sampleGround:f,build:B,clearMeadow:y,ground:h,turfAt:s,group:g,layout:null,resting:[],SEAT:ft,footprint:{...ft,rug:bt,creel:Bo.creel}};return x}var Wd=`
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
`;var{sin:Ud,cos:Vl,tan:Jv,abs:Xv,min:_0,max:$v}=Math,zt=(e,o,n)=>new Z(e,o,n),$a=.3176,L0=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,o])=>({y:-.1575,z:e,w:o,t:.0605,l:1.0776})),qd=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,o)=>({...e,l:1.063-.004*o})),or={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Dr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},jt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},nr={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Zv=90,e5=Cr;function Vd(e=zt(1,1,1),o=!1,n=()=>jt.foot){let{piece:t,bolt:a,mesh:r}=ka(e,o,Zv),i=zt(1,0,0),A=zt(0,Vl($a),-Ud($a));L0.forEach((f,s)=>t(1+s,zt(-f.l+.004*s,f.y,f.z),zt(f.l-.003*s,f.y,f.z),zt(0,0,1),f.w,f.t,{r:.014,rows:26,dark:(h,c,p,g)=>{let B=g>.3?s<2:g<-.3?s>0:!1,y=(c+f.t)/(2*f.t);return(B?1-.72*_0(1,y*1.8):1)*(c>0?.72:1)}})),qd.forEach((f,s)=>t(4+s,zt(-f.l,f.y,f.z),zt(f.l,f.y,f.z),A,f.w,f.t,{r:.014,rows:s?26:46,dark:(h,c,p,g)=>g<-.3&&s<2?.62:g>.3&&s>0?.8:1}));for(let f of[-1,1]){let s=Jv($a),h=c=>zt(f*or.x,c,or.z0-s*1.013*c);t(f>0?7:8,h(or.y[0]),h(or.y[1]),i,or.w,or.t,{rows:14,r:.013,dark:(c,p,g,B,y)=>((or.y[0]+or.y[1])/2+g*Vl($a)<-.1?.72:1)*(y<-.3||y>.3?1:.94)}),t(f>0?9:10,zt(f*Dr.x,Dr.y,Dr.z[0]),zt(f*Dr.x,Dr.y,Dr.z[1]),i,Dr.w,Dr.t,{rows:8,dark:()=>.62}),jt.z.forEach(([c,p],g)=>{let B=w=>zt(f*jt.x,w,c+p*(jt.from-w)),y=()=>{let w=jt.foot;for(let v=0;v<4;v++)w=$v(jt.foot-.6,_0(jt.foot,n(f*jt.x,c+p*(jt.from-w))-.05));return w},x=y(),b=B(jt.top).distanceTo(B(x))/2;t(11+g*2+(f>0?0:1),B(jt.top),B(x),i,jt.w,jt.t,{rows:8,r:.013,dark:(w,v,l)=>.66+.34*_0(1,(l+b)/.1)})}),t(f>0?15:16,zt(f*nr.x,nr.y,nr.z[0]),zt(f*nr.x,nr.y,nr.z[1]),i,nr.w,nr.t,{rows:7,r:.01,caps:[0,0],dark:(c,p,g)=>.7+.3*_0(1,(.2875-Xv(g)-.055)/.05)})}let d=0,u=zt(0,Ud($a),Vl($a));for(let f of[-1,1]){for(let[s,h]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let c of h)a(zt(f*(.872+.006*e5(d)),L0[s].y+L0[s].t-4e-4,L0[s].z+c),zt(0,1,0),d++);qd.forEach((s,h)=>{for(let c of h<2?[-.055,.055]:[0])a(zt(f*or.x,s.y,s.z).addScaledVector(A,c).addScaledVector(u,s.t-4e-4),u,d++)});for(let s of[-.288])for(let[h,c]of jt.z)a(zt(f*(jt.x+jt.w-4e-4),s,h+c*(jt.from-s)),zt(f,0,0),d++);for(let s of[-.119,.426])a(zt(f*(jt.x+jt.w-4e-4),nr.y,s),zt(f,0,0),d++)}let m=r();return m.computeBoundingSphere(),m.boundingBox=new lt(zt(-1.081,-.841,-.567),zt(1.08,.839,.564)).applyMatrix4(new je().makeScale(1/e.x,1/e.y,1/e.z)),m}var Kd=Ta+`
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
`;function Yd(e,o,n,t,a){e.onBeforeCompile=r=>{Object.assign(r.uniforms,{uBenchSun:o,uBenchLive:a,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),r.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),r.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Kd+t+r.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v759"}function F0(e,o,n){let{x:t,z:a,plate:r,arm:i,hood:A,glass:d,cage:u,foot:m,end:f}=o;e.userData.lantern=o;let s=e.onBeforeCompile,h=e.customProgramCacheKey.bind(e),c="-lantern-v647-"+JSON.stringify(o),p=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>h()+c,e.onBeforeCompile=(g,B)=>{s(g,B),g.uniforms.uGardenBrush=wo(),g.vertexShader=`varying vec4 vLantern;
`+g.vertexShader.replace("#include <project_vertex>",`
      vLantern=vec4(0.);
      if(gl_VertexID>=${r} && gl_VertexID<${f}){
        float part=gl_VertexID<${i}?1.:gl_VertexID<${A}?2.:gl_VertexID<${d}?3.:
                   gl_VertexID<${u}?4.:gl_VertexID<${m}?5.:6.;
        vec3 eye=cameraPosition-${n?"vSceneWorld":"gardenWorld"};
        vLantern=vec4(eye*mat3(modelMatrix),part);
        ${n?"vMill=position;":""}
      }
      #include <project_vertex>`),g.fragmentShader=`varying vec4 vLantern;
`+g.fragmentShader.replace("#include <opaque_fragment>",`
      if(vLantern.w>.5){
        vec3 p=${n?"vMill":"vPlank"}-vec3(${t.toFixed(5)},${n?"1.335":"1.645"},${a.toFixed(5)});
        const float height=${n?".215":".245"};
        float sun=${n?"sceneFacing(vSceneNormal,sceneKey)*sceneVisibility":"facing*visibility"};
        vec3 eye=normalize(vLantern.xyz);


        vec3 facet=cross(dFdx(p),dFdy(p));
        vec3 n=facet*inversesqrt(max(1e-25,dot(facet,facet))), ray=reflect(-eye,n);
        vec2 axis=n.xz*inversesqrt(max(dot(n.xz,n.xz),1e-6));
        float across=dot(p.xz,vec2(-axis.y,axis.x));

        float halfWidth=abs(dot(axis,p.xz))*${p};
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
      #include <opaque_fragment>`)}}var t5=[2.377,1.745,-8.098],o5=e=>e.toFixed(3),Za=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${t5.map(o5).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{abs:ra,sin:es,cos:jd,pow:Jd,max:ei}=Math;function Xd(e){let o=0;for(let n=0;n<e.count;n++){if(ra(e.getY(n))>.002)continue;let t=e.getX(n),a=e.getZ(n),r=vt.x[t<0?0:1],i=vt.z[a<0?0:1];ra(t-r)>.17||ra(a-i)>.13||(e.setX(n,r+(t<0?.082:-.082)),e.setZ(n,i+(a<0?.082:-.082)),o++)}return o&&(e.needsUpdate=!0),o}function $d(e,o,n){let i=[],A=[],d=[];function u(c,p,g,B,y){let x=c*e*.5,b=p*n*.5,w=ra(x),v=ra(b),l=.082,E=ei(0,w-e*.5+l),I=ei(0,v-n*.5+l),C=1-l/ei(l,Math.sqrt(E*E+I*I)),S=Math.exp(-10*(x-.034)*(x-.034)),M=Jd(ei(0,p),6),Q=(F,P)=>ei(0,1-ra(x-F)/P),z=M*(.023*Q(-.49,.094)+.012*Q(-.254,.042)+.027*Q(.49,.061)+.009*Q(.394,.092)),T=.0029*es(17*x+7*b)+.002*es(4*x-22*b+.7),R=Jd(ra(c),6),D=o*.5-B+T-.007*S-.003*M-z*y,k=.0023*jd(32*x+3*b)+.003*es(12*x+7*b),_=x-c*(g+E*C)-c*R*(.006+.008*jd(14*b)+.002*es(19*b+D*74)),G=b-p*(g+I*C)-M*(.006+.01*S+k+z*y*.69);i.push(_,D,G);let H=(.94+.027*es(16*x+3*p)+.034*es(3*x-8*b)+S*.106)*(1-.27*z/.024)*(1+.092*y);return A.push(.52*H,.437*H,.32*H),i.length/3-1}for(let c=0;c<=16;c++)for(let p=0;p<=36;p++){let g=u(2*p/36-1,2*c/16-1,.034,0,0);!p||!c||(p===1&&c===1||p===36&&c===16?d.push(g-37-1,g-1,g,g-37-1,g,g-37):d.push(g-37-1,g-1,g-37,g-37,g-1,g))}let m=[];for(let c=0;c<36;c++)m.push(c);for(let c=0;c<16;c++)m.push(c*37+36);for(let c=36;c>0;c--)m.push(592+c);for(let c=16;c>0;c--)m.push(c*37);let f=m;for(let[c,p,g]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,o,0]]){let B=m.map(y=>u(2*(y%37)/36-1,2*Math.floor(y/37)/16-1,c,p,g));for(let y=0;y<B.length;y++){let x=(y+1)%B.length;d.push(f[y],f[x],B[y],f[x],B[x],B[y])}f=B}let s=u(0,0,0,o,0);for(let c=0;c<f.length;c++)d.push(f[c],f[(c+1)%f.length],s);let h=new et;return h.setAttribute("position",new Ye(i,3)),h.setAttribute("color",new Ye(A,3)),h.setIndex(d),h.computeVertexNormals(),h}function Zd(e){let o=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=t=>{o(t),t.uniforms.uGardenBrush=wo(),t.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var eh=`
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
}`;var n5=`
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
}`,r5=`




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
}`;function H0(e,o,n,t,a,r=null,i=!1){let A=i&&e.userData?.lantern;e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uGardenSun:o,uGardenLive:a,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),i&&(d.uniforms.uTimber=Mn(),d.vertexShader=`varying vec3 vPlank;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),d.fragmentShader=`uniform mat4 modelMatrix;
`+Za+Qn+eh+r5+n5+`varying vec3 vPlank;
`+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26${A?" && vLantern.w<.5":""}){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),i&&(d.uniforms.uGardenBrush=wo()),r&&(d.uniforms.uSillFlowerDetail={value:r},d.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),d.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+d.fragmentShader),d.vertexShader=d.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),d.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+d.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),d.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+t+d.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uGardenSun,uGardenLive));
      float facing=sceneFacing(vGardenNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uGardenLive);
      outgoingLight=diffuseColor.rgb*(.72+.60*facing*visibility)*sceneShadowContrast(facing*visibility);
      ${i?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${r?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!r+"-"+i,A&&F0(e,A,!1)}var a5=`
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
`;function th(e,o,n,t){let a=e.onBeforeCompile,r=e.customProgramCacheKey.bind(e);e.onBeforeCompile=i=>{a(i),e.isMeshDepthMaterial||cu(i),Object.assign(i.uniforms,{uSillField:o.uTex,uSillFieldMin:o.uMin,uSillFieldSize:o.uSize,uSillTime:n,uSillWorldToLocal:{value:t}}),i.vertexShader=a5+i.vertexShader,i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),i.vertexShader=i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>r()+"-sill-wind-v369g"}var s5=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],i5=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),go=new Set(s5.filter(e=>!i5.has(e))),oh=[...go].map(e=>{let o="LOOK_"+e.toUpperCase();return`#ifndef ${o}
#define ${o}
#endif
`}).join("");var sa=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,aa=16,un={rect:{value:Array.from({length:aa},()=>new Bt(0,0,-1,-1))},no:{value:new Float32Array(aa)},span:{value:Array.from({length:4},()=>new Te(0,0))},kind:{value:new Float32Array(aa)},n:0},ti=[];function nh(e,o=!1,n=-3.52,t=1.47){if(un.n>=aa)return;let a=e.max.x-e.min.x,r=e.max.z-e.min.z,i={rect:null,wall:0,kind:o?1:0,no:un.n++};r<a?(i.rect=[e.min.x,e.min.y,e.max.x,e.max.y],i.wall=e.min.z>n?0:1):(i.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],i.wall=e.min.x<t?2:3),ti.push(i),ti.sort((A,d)=>A.wall-d.wall||A.no-d.no),ti.forEach((A,d)=>{un.rect.value[d].fromArray(A.rect),un.kind.value[d]=A.kind,un.no.value[d]=A.no}),un.span.value.forEach((A,d)=>A.set(ti.filter(u=>u.wall<d).length,ti.filter(u=>u.wall<=d).length))}var rh=`uniform vec4 uHwOpen[${aa}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${aa}], uHwOpenKind[${aa}];
`,ah=`{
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
}`,sh=`{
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
}`,ih=`{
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
}`,ch=`{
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
}`,c5=`
vec3 oiledPlank(vec3 c,float mean,vec2 p,float id,float fine){
  float art=clamp(dot(c,vec3(.2126,.7152,.0722))/mean,.30,1.45), shift=17.*id;
  float sway=.010*sin(p.y*2.3+id*1.9)+.006*hwNoise(vec2(p.y*3.1,id*5.));
  float figure=hwNoise(vec2((p.x+sway)*46.+shift,p.y*.9+id*3.)), pores=hwNoise(vec2((p.x+sway)*620.+shift,p.y*9.)), wash=hwNoise(vec2(p.x*9.+shift,p.y*1.7+id));
  vec3 oak=mix(vec3(.300,.098,.022),vec3(.640,.270,.072),clamp(.62+.30*(figure-.5)+.26*(wash-.5)+.26*(hwNoise(vec2(id*7.3,2.1))-.5),0.,1.));
  oak*=1.-.12*fine*smoothstep(.62,.92,pores);
  return oak*1.4*mix(1.,art,.34);
}
`,l5=`{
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
}`;function lh(e,o){let n=new Te(o.x[1]-o.x[0],o.side*(o.y[1]-o.y[0])),t=`
  if(vDoorEye.z*uDoorSize.y>0.)diffuseColor.rgb*=1.+3.4*porchLight(vec3(${o.x[0].toFixed(3)}+vMapUv.x*uDoorSize.x,${o.y[1].toFixed(3)}-vMapUv.y*abs(uDoorSize.y),-7.700),vec3(0.,0.,-1.),1./gl_FragCoord.w);`;e.onBeforeCompile=a=>{a.uniforms.uTimber=Mn(),a.uniforms.uDoorSize={value:n},a.vertexShader=`varying vec3 vDoorEye;
`+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),a.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+(o.side<0?Za:"")+Qn+sa+c5+a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+l5+(o.side<0?t:""))},e.customProgramCacheKey=()=>"door-light-v647-"+o.side}var fh=go.has("house");function Ah(e,o,n,t,a,r,i=!1){let A=d=>new o.Color(...d.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uChimneySun:n,uChimneyLive:r,uChimneyLit:{value:A(i?[103,106,98]:fh?[152,120,92]:[169,155,128])},uChimneyShade:{value:A(i?[43,47,43]:fh?[54,41,26]:[49,54,45])},uChimneyMedian:{value:A(i?[147,151,149]:[197,177,151])},uShMatrix:t.matrix,uShMap:t.map,uShSize:t.size,uShOn:t.on,uShLite:t.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+sa+a+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${i?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${i?"":ch}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+i}var uh=`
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
`;var Uo=.05,rr=800,ts=720,os=-12,oi=-20,{smoothstep:dh}=kt;function N0(e,o){return(o===2?.1:.16)*Math.sin(.38*e+o*2.1)+.05*Math.sin(e*1.05+.7)}function ns(e,o){return o===1?.34+.07*Math.sin(e*.5+1):o===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function hh(e){let o=367,n=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,t=new Float32Array(rr*ts*2);function a(u,m,f,s,h){let c=(u-os)/Uo-.5,p=(m-oi)/Uo-.5;for(let g=Math.max(0,Math.ceil(p-11));g<=Math.min(ts-1,p+11);g++)for(let B=Math.max(0,Math.ceil(c-11));B<=Math.min(rr-1,c+11);B++){let y=(B-c)*Uo,x=(g-p)*Uo,b=y*f+x*s,w=x*f-y*s,v=1-b*b*20-w*w*64,l=1-b*b*3.45-w*w*5.4,E=2*(g*rr+B);v>0&&(t[E]+=h*v*v),l>0&&(t[E+1]+=h*l*l)}}for(let[u,m]of e.entries()){let f=0,s=m.slice(1).map(([p,g],B)=>{let[y,x]=m[B],b=p-y,w=g-x,v=Math.hypot(b,w);return f+=v,{x:y,z:x,u:b/v,v:w/v,start:f-v,end:f}}),h=[132,48,138][u],c=[4.3,3.1,1.35][u];for(let p=0;p<h;p++){let g=p%9===0,B=(n()+n()+n()-1.5)*.78+(g?(p%2?1:-1)*1.13:0),y=6.283*n(),x=.51+.21*n(),b=p%2?1:-1,w=0,v=f-n()**2*c;for(let l=n()*x;l<v;l+=x+.11*(n()-.5)){for(;l>s[w].end;)w++;let E=s[w],I=l-E.start,C=u===1?0:1-dh(l,.15,2.2),S=ns(l,u)+.3*C,M=B+.19*Math.sin(y+l*1.12)+.13*(n()-.5),Q=N0(l,u)+S*M+b*(.068+.042*n()),z=E.x+I*E.u-Q*E.v,T=E.z+I*E.v+Q*E.u;a(z,T,E.u,E.v,(g?.72:1)*(1-dh(l,v-.85,v))),b=-b}}}let r=new Uint8Array(t.length);for(let u=0;u<t.length;u+=2)t[u+1]&&(r[u]=Math.round(255*(1-Math.exp(-.154*t[u]))),r[u+1]=Math.round(255*(1-Math.exp(-.027*t[u+1]))));for(let u=Math.floor((11-oi)/Uo);u<ts;u++){let m=oi+(u+.5)*Uo;for(let f=Math.floor((9-os)/Uo);f<(12-os)/Uo;f++){let s=os+(f+.5)*Uo,h=Wu(s,m);if(!h)continue;let c=2*(u*rr+f);r[c]=Math.max(r[c],Math.round(255*.73*h)),r[c+1]=Math.max(r[c+1],Math.round(255*.84*Math.sqrt(h)))}}t=null;let i=new jo(r,rr,ts,Cn);i.minFilter=i.magFilter=Ao,i.needsUpdate=!0;let A=new Bt(os,oi,Uo*rr,Uo*ts);function d(u,m,f=0){let s=(u-os)/Uo-.5,h=(m-oi)/Uo-.5,c=Math.floor(s),p=Math.floor(h);if(c<0||p<0||c>=rr-1||p>=ts-1)return 0;let g=(p*rr+c)*2+f,B=g+2*rr;return((r[g]*(1-s+c)+r[g+2]*(s-c))*(1-h+p)+(r[B]*(1-s+c)+r[B+2]*(s-c))*(h-p))/255}return{texture:i,frame:A,sample:d}}var mh=go.has("ground"),ph=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],gh=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],vh=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function f5(e,{N:o,x0:n,z0:t,cw:a,ch:r}){let A=7.839999999999999;for(let d of[ph,vh,gh])for(let u=1;u<d.length;u++){let[m,f]=d[u-1],[s,h]=d[u],c=s-m,p=h-f,g=c*c+p*p,B=Math.max(0,Math.floor((Math.min(m,s)-2.8-n)/a)),y=Math.min(o-1,Math.ceil((Math.max(m,s)+2.8-n)/a)),x=Math.max(0,Math.floor((Math.min(f,h)-2.8-t)/r)),b=Math.min(o-1,Math.ceil((Math.max(f,h)+2.8-t)/r));for(let w=x;w<=b;w++){let v=t+w*r-f;for(let l=B;l<=y;l++){let E=n+l*a-m,I=Math.max(0,Math.min(1,(E*c+v*p)/g)),C=E-I*c,S=v-I*p,M=C*C+S*S;if(M>=A)continue;let Q=(w*o+l)*4;e[Q]=Math.max(e[Q],Math.round(255*(1-rs(1.6,2.8,Math.sqrt(M)))))}}}}var rs=(e,o,n)=>{let t=Math.min(Math.max((n-e)/(o-e),0),1);return t*t*(3-2*t)};function A5(e,o){let n=Math.sin(e*127.1+o*311.7)*43758.5453;return n-Math.floor(n)}function Kl(e,o,n,t=0,a=0){let{N:r,x0:i,z0:A,cw:d,ch:u}=e;function m(c,p,g,B){let y=new Int32Array(r),x=new Float64Array(r),b=Math.floor(c*g+B);for(let w=0;w<r;w++){let v=(c+w*p)*g+B,l=Math.floor(v),E=v-l;y[w]=l-b,x[w]=E*E*(3-2*E)}return{first:b,index:y,weight:x,n:y[r-1]+2}}let f=m(i,d,o,t),s=m(A,u,n,a),h=new Float64Array(f.n*s.n);for(let c=0;c<s.n;c++)for(let p=0;p<f.n;p++)h[p+c*f.n]=A5(f.first+p,s.first+c);return(c,p)=>{let g=f.index[c]+s.index[p]*f.n,B=f.weight[c],y=s.weight[p],x=h[g]*(1-B)+h[g+1]*B,b=h[g+f.n]*(1-B)+h[g+f.n+1]*B;return x*(1-y)+b*y}}function u5({N:e,cw:o,ch:n,h:t},a,r,i){let A=(o+n)*.25,d=Math.max(o,n);for(let u=0,m=0;u<e;u++)for(let f=0;f<e;f++,m++){let s=i[m]-r[m],h=Math.abs(s),c=s-Math.sign(s)*Math.min(A,h*.5);if(h<2*d&&f>0&&f<e-1&&u>0&&u<e-1){let p=(t[m+1]-t[m-1])/(2*o),g=(t[m+e]-t[m-e])/(2*n),B=Math.sqrt(p*p+g*g);if(B>.001){let y=Math.max(-h,Math.min(h,(a-t[m])/B));c+=(y-c)*(1-rs(d,2*d,h))}}i[m]=Math.max(-8,Math.min(8,c))}return i}function xh(e,o=.02,n={}){let{N:t,x0:a,z0:r,cw:i,ch:A,h:d}=e,u=Math.hypot(i,A),m=w=>{let v=new Float32Array(t*t);for(let l=0;l<t*t;l++)v[l]=w(l)?1e9:0;for(let l=0;l<t;l++)for(let E=0;E<t;E++){let I=l*t+E;if(!v[I])continue;let C=v[I];E>0&&(C=Math.min(C,v[I-1]+i)),l>0&&(C=Math.min(C,v[I-t]+A),E>0&&(C=Math.min(C,v[I-t-1]+u)),E<t-1&&(C=Math.min(C,v[I-t+1]+u))),v[I]=C}for(let l=t-1;l>=0;l--)for(let E=t-1;E>=0;E--){let I=l*t+E;if(!v[I])continue;let C=v[I];E<t-1&&(C=Math.min(C,v[I+1]+i)),l<t-1&&(C=Math.min(C,v[I+t]+A),E<t-1&&(C=Math.min(C,v[I+t+1]+u)),E>0&&(C=Math.min(C,v[I+t-1]+u))),v[I]=C}return v},f=m(w=>d[w]>o),s=m(w=>!(d[w]>o)),h=u5(e,o,f,s),c=new Uint8Array(t*t*4);f5(c,e);let p=Kl(e,.075,.15,1.3,2.1),g=Kl(e,.17,.3,5,9),B=go.has("band")?Kl(e,.3,.3):null;for(let w=0;w<t;w++)for(let v=0;v<t;v++){let l=w*t+v,E=a+v*i,I=r+w*A,C=Math.max(v-1,0),S=Math.min(v+1,t-1),M=Math.max(w-1,0),Q=Math.min(w+1,t-1),z=(d[w*t+S]-d[w*t+C])/((S-C)*i),T=(d[Q*t+v]-d[M*t+v])/((Q-M)*A),R=Math.sqrt(z*z+1+T*T),D=(-z*.84+.242-T*.485)/R,k=Math.min(Math.max(1+.85*(D/.242-1),.75),1.3),_=.62*(p(v,w)-.5)+.38*(g(v,w)-.5);if(_=Math.tanh(4*_)*.5,k*=1+.3*_,B){let V=Math.hypot(15.3,5.4),ee=((E-11.5)*15.3+(I- -7.7)*5.4)/(V*V),q=-5.4/V,N=15.3/V,W=(E-11.5)*q+(I- -7.7)*N+2.5*(B(v,w)-.5),oe=rs(-1,1.5,W)*(1-rs(4,14,W))*rs(-.1,.1,ee)*(1-rs(.92,1.12,ee));k*=1-.52*oe}let G=Math.min(1,Math.max(0,.5+(k-1)/.84));c[l*4+1]=Math.round(Math.min(f[l]/6,1)*255),c[l*4+2]=Math.round(G*255),c[l*4+3]=Math.round((.5+h[l]/16)*255)}let y=new jo(c,t,t,No,uo);y.magFilter=Ao,y.minFilter=Ao,y.generateMipmaps=!1,y.wrapS=y.wrapT=Gi,y.flipY=!1,y.needsUpdate=!0;let x=new Bt(a-.5*i,r-.5*A,t*i,t*A),b=hh([as,ss,is]);return{tex:y,wear:b,uniforms:{uTurf:{value:null},uBedTile:Ir.bed,uTread:{value:b.texture},uTreadFrame:{value:b.frame},uTreeFoot:{value:new Te(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new Bt},uStoneHalf:{value:new Te},uHomeFrame:{value:new Bt},uHomeHalf:{value:new Te},uGround:{value:y},uGroundBox:{value:x}}}}function Yl(e){let o=[];for(let n=0;n+1<e.length;n++){let t=e[Math.max(n-1,0)],a=e[n],r=e[n+1],i=e[Math.min(n+2,e.length-1)],A=Math.max(1,Math.ceil(Math.hypot(r[0]-a[0],r[1]-a[1])/.8));for(let d=0;d<A;d++){let u=d/A,m=u*u,f=m*u;o.push([0,1].map(s=>.5*(2*a[s]+(-t[s]+r[s])*u+(2*t[s]-5*a[s]+4*r[s]-i[s])*m+(-t[s]+3*a[s]-3*r[s]+i[s])*f)))}}return o.push(e[e.length-1]),o}var jl=e=>e.slice(1).reduce((o,n,t)=>o+Math.hypot(n[0]-e[t][0],n[1]-e[t][1]),0),as=Yl(ph),ss=Yl(vh),is=Yl(gh),JE=jl(as),XE=jl(ss),$E=jl(is),zr=oh,ar=Br+`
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
`;var qo={half:55,near:200,far:700},yh={tan:.012,max:.5},P0=e=>e.toFixed(4),ni="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Eh=`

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
 float shK=4096./uShSize.x,texM=${P0(2*qo.half)}/uShSize.x,rFar=${P0(yh.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${P0(qo.far-qo.near)}*${P0(yh.tan)}/texM;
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
`,Co=zr+Br+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Eh}vec3 sceneShadeTint(float lit){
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
`,d5=`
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
`,h5=`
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
`,wh="vec3(.97815,0.,.20791)",ri=`
#ifdef SHADE_AT_POINTS
${zr}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Eh}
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
`;function en(e,o,n,t,{wind:a=!1,turf:r=!1,glass:i=!1,roof:A=!1,bark:d=!1,soft:u=!1,stiff:m=!1,skim:f=!1,trim:s=!1,leafy:h=!1,low:c=!1,houseCentre:p=null,bank:g=null,ground:B=null}={}){let y=!!e.userData.glints,x=e.onBeforeCompile,b=e.customProgramCacheKey.bind(e);e.onBeforeCompile=w=>{x(w),(r||d||s)&&(w.uniforms.uGardenBrush=wo()),A&&(w.uniforms.uLimeTile=Ir.lime),w.vertexShader=w.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(w.uniforms,{uSceneSun:o,uSceneLive:t,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s&&(w.uniforms.uHouseCentre={value:p},w.uniforms.uTimber=Mn()),r&&B&&Object.assign(w.uniforms,B.uniforms),r&&B&&g&&Object.assign(w.uniforms,{uSea:g.level,uBankTime:g.time});let v=f&&g;v&&Object.assign(w.uniforms,{uSkimSea:g.level,uSkimTime:g.time});let l=r&&B&&!a;w.vertexShader=(l?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+ni+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(A?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(a?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+w.vertexShader.replace("#include <project_vertex>",`${A?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${a?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${A?".012":f?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${m?"+uSceneSun*.9":""},1.);`}
   ${l?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(m||f)&&(w.vertexShader=`uniform vec3 uSceneSun;
`+w.vertexShader),d&&(w.vertexShader=`varying vec3 vWoodRest;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),w.fragmentShader=`varying vec3 vWoodRest;
`+d5+h5+w.fragmentShader);let E=r&&B?`uniform mat4 uShMatrix;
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
   ${d?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${r||d||h||y?"":`shFaces=${A?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${A?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${r&&B?"apronShadow(vSceneGround)":f?"timberShadow()":d||m?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${r?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${r&&B?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${r&&B&&g?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${d?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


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
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:u?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive);

      vec3 look=vSceneWorld-cameraPosition; float away=length(look); look/=away; vec3 toEye=vSceneNormal/max(length(vSceneNormal),1e-4);
      if(dot(toEye,look)>0.)toEye=-toEye;

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${wh})*sign(dot(sceneKey,${wh}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*(1.-smoothstep(16.,40.,away))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:h?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${c?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${c?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${r?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${r?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${r&&B?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${s?`{ vec3 tn=normalize(vSceneNormal);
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
    ${go.has("house")?sh:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${ih}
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
  `,S=i?"vec2 q = vGlassUv;":"#include <opaque_fragment>";w.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(s?Qn+" uniform vec3 uHouseCentre;":"")+(A?" varying vec3 vRoofLocal, vSlopeNormal;"+t0+sa+Zi+yA:"")+`
`+Co+(r&&B?ar:"")+(r&&B&&g?Vu:"")+(v?uh:"")+E+I+w.fragmentShader.replace(S,C+S)},e.customProgramCacheKey=()=>b()+"-scene-light-v713-"+(A?"hw-":"")+(m?"stiff-":"")+(f?"skim-":"")+(h?"leafy-":"")+(c?"low-":"")+(y?"glints-":"")+[a,r,i,A,d,u,s,!!B,!!(r&&B&&g)].join("-"),e.needsUpdate=!0}function bh(e,o=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(o)||/^WEB_Illustrated(Bark|Leaf)/.test(o)||/^WEB_petal_/.test(o)}var Bh=Co.slice(Co.indexOf("vec3 sceneTurfTint("),Co.indexOf("float sceneFacing("));var{sin:cs,cos:ls,PI:Jl,abs:Ih,max:ai,sqrt:Ch}=Math,m5=2*Jl,p5=(e,o=.04)=>.5*(e+Ch(e*e+o));function Sh({lobes:e,deep:o,lean:n=0,off:t,big:a}){let r=a?[0,1,2,3].map(i=>{let A=e[0]+i*1.62+.5*cs(e[1]+i*2),d=i?.16+.34*Ih(cs(e[2]+i*1.7)):.93,u=Ch(1-d*d);return[u*ls(A),d,u*cs(A),(i?.84:.93)+.08*cs(e[1]*3+i*2.3)]}):[];return(i,A)=>{let d=ls(A),u=cs(A),m=a?.86:.92,f=ai(0,d)**m,s=1+o[0]*.7*ls(2*i+e[0])+.5*o[1]*ls(3*i+e[1]+u)+(a?o[2]*.5*ls(5*i+e[2]+2*u):0),h=f*ls(i)*s+t[0]*.6*ai(0,u)*(1-ai(0,u)**3),c=Math.sign(u)*Ih(u)**m,p=f*cs(i)*s+t[1]*.6*ai(0,u)*(1-ai(0,u)**3);for(let[g,B,y,x]of r){let b=p5(h*g+c*B+p*y-x)*.8;h-=g*b,c-=B*b,p-=y*b}return[h,c*(1+n*h*.55),p]}}function Mh(e,o,n,t,a,r,i=1){let A=(m,f,s)=>a(...e(m,f),s);for(let m=0;m<n;m++)for(let f=0;f<o;f++)A((f+m%2*.5)/o*m5,-.34+(Jl/2+.34)*(m/n)**i,m);A(0,Jl/2,n);for(let m=0;m+1<n;m++)for(let f=0;f<o;f++){let s=(f+1)%o,h=t+m*o;m%2?r.push(h+f,h+o+f,h+o+s,h+f,h+o+s,h+s):r.push(h+f,h+o+f,h+s,h+s,h+o+f,h+o+s)}let d=t+(n-1)*o,u=t+n*o;for(let m=0;m<o;m++)r.push(d+m,u,d+(m+1)%o)}var G0=`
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
`;var{abs:fs,min:eo,max:ia,sqrt:Qh}=Math,Fn={x:2.229,z:1.014,w:1.4,d:.62},O0=Fn;function zo(e,o,n,t){let a=ia(fs(e)-n,0),r=ia(fs(o)-t,0);return Qh(a*a+r*r)}function g5(e,o){let{x:[n,t],z:[a,r]}=vt,i=zo(e-(n+t)*.5,o-(a+r)*.5,(t-n)*.5,(r-a)*.5),A=zo(e-O0.x,o-O0.z,O0.w*.5+.045,O0.d*.5+.048),d=zo(e-1.466,o+8.19,.94,.54),u=.048+zo(e-1.466,o+8.708,1.036,.298),m=eo(fs(e+1.921),fs(e-5.838)),f=.074+zo(m,o-.927,.524,.208);return eo(i,A,d,u,f)}function As(e,o,n,t){if(!t||e<-9||e>-2||n<-11||n>-5)return 0;let a=t[0]*e+t[8]*n+t[12]-1.466,r=t[2]*e+t[10]*n+t[14]+8.38,i=eo(1,zo(a,r,1.04,.485)/.53);return eo(0,.026-(o+t[13]))*(1-i*i*(3-2*i))}function Rh(e,o,n,t,a,r,i,A){if(o>=.6)return As(e,o,n,t);let d=a(e,n);if(d>=.25)return 0;let u=d-o,m=eo(1,(.25-d)/.1),f=m*m*(3-2*m);if(r){let s=1-.54*f;for(let h=i;h<i+2;h++){let c=r.getX(h),p=r.getZ(h),g=r.getY(h);(c*A.x)**2+(p*A.z)**2>.11**2||r.setXYZ(h,c*s,g+eo(0,-.016/A.y-g)*f,p*s)}}return(u-ia(.012,eo(.023,u)))*f}function ca(e,o,n,t){let a=1/0;if(n&&e>-16&&e<14&&o>-19&&o<14&&(a=g5(n[0]*e+n[8]*o+n[12],n[2]*e+n[10]*o+n[14])),o>6&&o<22&&e>4&&e<17&&(a=eo(a,.96*ia(0,Ou(e,o)))),o<-10&&e<0&&e>-17){let r=e+7.86,i=o+19.78;a=eo(a,zo(.849*r+.529*i,.529*r-.849*i,.622,2.778))}if(e>18&&e<35&&o>-10&&o<6){let r=e-26.71,i=o+2.185,A=fs(.788*r+.6157*i),d=fs(.6157*r-.788*i);a=eo(a,zo(A-.882,d-.338,.112,.111),.249+zo(A,d,.954,.37))}if(e>2&&e<21&&o>-15&&o<0&&(a=eo(a,zo(e-8.956,o+8.255,.109,.105),zo(e-14.102,o+7.162,.109,.105))),t&&e>34){let r=e-t.x,i=o-t.z;a=eo(a,zo(r,i,.27,.75),zo(r-t.rug.f,i-t.rug.r,t.rug.halfF+.03,t.rug.halfR+.03),zo(r-t.creel.f,i-t.creel.r,.34,.34))}return a}function Xl(e,o){return .5+.31*Math.sin(2.32*e+2.83*o+.41*Math.sin(1.1*o-.3*e))+.19*Math.sin(4.17*e-5.16*o)}function kh(e,o,n,t,a){let r=e.attributes.position,i=e.attributes._height??e.attributes._height4,A=t?.tex?.image,d=t?.uniforms.uGroundBox.value,u=A?.data,m=A?.width,f=A?.height,s=o.x,h=o.z;return(c,p,g,B,y,x=0)=>{let b=ca(c,g,n,a),w=1/0;if(u&&p<.6){let Q=(c-d.x)*m/d.z-1,z=(g-d.y)*f/d.w-1,T=Math.floor(Q),R=Math.floor(z),D=Q-T,k=z-R;if(T>=0&&T<m-1&&R>=0&&R<f-1){let _=4*(T+R*m)+3,G=_+4*m,H=u[_]+(u[_+4]-u[_])*D,F=u[G]+(u[G+4]-u[G])*D,P=8-(H+(F-H)*k)*(16/255);if(P<2.3){if(P<.044)return 0;let L=g0(c,g),O=Xl(c,g),U=.075+.403*L-(.6-.36*L)*O,V=P-U;if(V<.133)return 0;b=eo(b,V*(.85+.15*eo(1,V/.75))),w=.22+.205*O+.54*P}else b=eo(b,P)}}if(b<.035)return 0;if(b>5.84||(b-.39)*x>.68)return 32767;let v=0,l=0;for(let Q=B;Q<B+y;Q++){let z=r.getX(Q)*s,T=r.getZ(Q)*h;v=ia(v,z*z+T*T),l=ia(l,i.getX(Q))}let E=Qh(v),I=.367*l,C=b-.022,S=E+I,M=C<S?C/S:(C-I)/ia(1e-4,E);return w<1/0&&(l>w&&(M=eo(M,w/l)),l*eo(1,M)<.115)||M<.081?0:eo(32767,Math.floor(M*(32767/8)))}}var{smoothstep:la}=kt,$l=[];for(let[e,o]of[as,ss,is].entries()){let n=0;for(let t=1;t<o.length;t++){let[a,r]=o[t-1],i=o[t][0]-a,A=o[t][1]-r,d=Math.hypot(i,A);$l.push({x:a,z:r,along:n,route:e,len:d,u:i/d,v:A/d}),n+=d}}function Dh(e,o){let n=o===1?1:la(e,1.14,2.4),t=o===0?la(e,13,16):o===1?la(e,14,16):la(e,10,12);return n*(1-t)}function v5(e,o){let n=2,t,a,r;for(let f of $l){let s=e-f.x,h=o-f.z;if(Math.abs(s)>2||Math.abs(h)>2)continue;let c=s*f.u+h*f.v,p=h*f.u-s*f.v,g=Math.max(0,Math.min(c,f.len)),B=(c-g)**2+p*p;B>=n||(n=B,t=f,a=g,r=p)}if(!t)return 0;let i=t.route,A=t.along+a,d=Math.abs((r<0?-1:1)*Math.sqrt(n)-N0(A,i))/ns(A,i),u=1-la(d,.22,1.13),m=la(d,.75,1.16)*(1-la(d,1.16,1.86));return Dh(A,i)*(-.072*u+m*(.023+.012*Math.sin(A*4.3)))}function x5(e,o,n,t){e.updateWorldMatrix(!0,!1);let a=e.geometry,r=a.attributes.position,i=a.index.array,A=e.matrixWorld,d=new Z(0,1,0).transformDirection(A),u=new Z().setFromMatrixScale(A);if(d.y<.999)throw Error("Expected upright island");let m=new Float32Array(r.count*3),f=new Uint8Array(r.count),s=new Z,h=new Map;for(let c=0;c<r.count;c++){if(s.fromBufferAttribute(r,c).applyMatrix4(A),s.y<.09&&s.y>-.04){let p=Pu(n,s.x,s.y,s.z,t);p!==s.y&&(r.setY(c,r.getY(c)+(p-s.y)/u.y),s.y=p)}if(s.x>-12&&s.x<28&&s.z>-19&&s.z<16&&s.y>.14){let p=v5(s.x,s.z)+As(s.x,s.y,s.z,o);p!==0&&(r.setY(c,r.getY(c)+p/u.y),s.y+=p,f[c]=1)}n&&s.y<.17&&s.y>-.058&&(s.z>13&&s.z<18&&s.x>8&&s.x<14||s.z<-16&&s.z>-21&&s.x>-11&&s.x<-6)&&(f[c]=1),s.toArray(m,c*3)}r.needsUpdate=!0;for(let c=0;c<i.length;c+=3){if(!(f[i[c]]||f[i[c+1]]||f[i[c+2]]))continue;let p=3*i[c],g=3*i[c+1],B=3*i[c+2],y=m[p],x=m[p+2],b=m[g]-y,w=m[g+2]-x,v=m[B]-y,l=m[B+2]-x,E=b*l-w*v;if(Math.abs(E)<1e-7)continue;let I={i:p,j:g,l:B,x:y,z:x,u:b,v:w,a:v,b:l,det:E};for(let C=Math.floor(y+Math.min(0,b,v));C<=y+Math.max(0,b,v);C++)for(let S=Math.floor(x+Math.min(0,w,l));S<=x+Math.max(0,w,l);S++){let M=128*C+S;h.has(M)||h.set(M,[]),h.get(M).push(I)}}return(c,p)=>{for(let g of h.get(Math.floor(c)*128+Math.floor(p))||[]){let B=c-g.x,y=p-g.z,x=(B*g.b-y*g.a)/g.det,b=(y*g.u-B*g.v)/g.det;if(x>=-1e-5&&b>=-1e-5&&x+b<=1.00001){let w=m[g.i+1],v=m[g.j+1]-w,l=m[g.l+1]-w;return{y:w+x*v+b*l,sx:(v*g.b-l*g.v)/g.det,sz:(l*g.u-v*g.a)/g.det}}}}}function Th([e,o,n],t){let a=Math.atan2(n,e),r=1+.075*Math.cos(3*a+t)+.035*Math.cos(5*a+2.3*t);return[e*r,o>0?o**.34*(1+.1*Math.sin(2.1*e+t)*Math.cos(1.7*n-t)):o,n*r]}function y5(e,o=.022){let n=0;for(let t of[.12,.35,.7])for(let a=0;a<16;a++)n=Math.max(n,e(a/16*2*Math.PI,t)+.007);return Math.min(o,n)}function zh(e,o,n,t){let a=x5(e,o,n,t),r=1366,i=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,A=[],d=[],u=[],m=[],f=[],s=new tt,h=0;function c(x,b,w,v,l,E,I,C=!1){let S=a(x,b);if(!S||Math.abs(S.sx)+Math.abs(S.sz)>.65)return;s.set(I);let M=Math.cos(l),Q=Math.sin(l);for(let P=0,L=1+5*(w>.12?9:6);P<L;P++)i();let z=Math.imul(Math.round(x*991),73856093)^Math.imul(Math.round(b*991),19349663)|1,T=()=>(z=Math.imul(z,1664525)+1013904223>>>0)/4294967296,R=w>.12,D=R?22:w>=.049?13:7,k=R?6:w>=.049?4:2,_=A.length/3,G=++h*.618034%1,H=Sh({lobes:[T()*6.28,T()*6.28,T()*6.28],deep:[.05+.09*T(),.03+.05*T(),.04*T()],lean:(T()-.5)*.5,off:[(T()-.5)*.3,(T()-.5)*.3],big:R}),F=6.28*G;C&&(S.y+=y5((P,L)=>{let[O,U,V]=Th(H(P,L),F),ee=M*w*O-Q*v*V,q=Q*w*O+M*v*V,N=a(x+ee,b+q);return N?N.y-(S.y+S.sx*ee+S.sz*q+E*U):-1})),Mh(C?(P,L)=>Th(H(P,L),F):H,D,k,_,(P,L,O,U)=>{let V=M*w*P-Q*v*O,ee=Q*w*P+M*v*O,q=S.y+S.sx*V+S.sz*ee,N=U===0?a(x+V,b+ee):null;A.push(x+V,N?Math.min(N.y,q)-.012-.05*w:q+E*L,b+ee),d.push(s.r,s.g,s.b),m.push(C?-w:w),f.push(G,C?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(U/k)**.62)):L)},u,C?.62:1)}let p=[11310198,12493958,12034437,9865077,14401427,11702640];for(let x of $l){let b=i()*x.len,w=x.along+b,v=x.route;if(Dh(w,v)<.78||i()<.25)continue;let l=i()<.5?-1:1,E=N0(w,v)+l*ns(w,v)*(.62+i()*.51),I=x.x+x.u*b-x.v*E,C=x.z+x.v*b+x.u*E,S=Math.atan2(x.v,x.u),M=i()<.39?.122+i()*.1:.052+i()*.05;c(I,C,M*1.12,M*(.8+.26*i()),S+i()*2-1,.009+.055*M,p[Math.floor(i()*5)],!0)}let g=new et;g.setAttribute("position",new Ye(A,3)),g.setAttribute("color",new Ye(d,3)),g.setAttribute("girth",new Ye(m,1)),g.setAttribute("worn",new Ye(f,2)),g.setIndex(u),g.computeVertexNormals();let B=new Re(g,new Ft({vertexColors:!0,side:nt}));B.name="path_shale";let y=B.material;return y.customProgramCacheKey=()=>"worn-path-v761",y.onBeforeCompile=x=>{x.uniforms.uGardenBrush=wo(),x.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),x.fragmentShader=Br+`varying vec3 vWorn,vWornAt,vWornN;
`+G0+x.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},B}function _h(e,o,n,t,a){let r=[],i=[],A=[],d=[],u=[-1,1],m=2477,f=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296;function s(h,c){let p=g0(h,c),g=Xl(h,c);if(p>.46||f()+.92*p>1.13*g-.28||ca(h,c,n,t)<.63)return;let B=e(h-.18,c)-e(h+.18,c),y=e(h,c-.18)-e(h,c+.18),x=Math.atan2(y,B),b=x+.8*(f()-.5),w=Math.cos(x),v=Math.sin(x),l=.62+.25*g+.36*f(),E=new tt(6260064),I=new tt(13752944).lerp(new tt(10009956),f());for(let C=0;C<4;C++){let S=b+(C-1.5)*.69+.46*(f()-.5),M=Math.cos(S),Q=Math.sin(S),z=(f()-.5)*.11,T=.039+.043*(C%2),R=h-w*T-v*z,D=c-v*T+w*z,k=e(R,D)-.017,_=l*(.094+.097*f()),G=l*(.154+.184*f()),H=l*(.009+.007*f()),F=(.95+.2*f())*_,P=Math.min(.57,Math.sqrt(2.2*F)),L=I.clone().multiplyScalar(.85+.32*f()),O=E.clone().lerp(L,.26),U=E.clone().lerp(L,.61),V=r.length/3,ee=C%2?.6:-.6,q=(N,W,oe,ne,te)=>{let J=oe+ee*N*(1-te)*.28;r.push(R+M*N-Q*J,k+W+ee*oe,D+Q*N+M*J);let K=oe<0?.89:1.06;i.push(ne.r*K,ne.g*K,ne.b),A.push(R,k,D,te*P)};for(let N of u)q(0,0,N*H*.12,E,0);for(let N of u)q(.23*G,.41*_,N*H*.89,O,.33);for(let N of u)q(.56*G,.755*_,N*H*.53,U,.66);q(G,F,0,L,1);for(let N=V;N<V+4;N+=2)d.push(N,N+2,N+1,N+1,N+2,N+3);d.push(V+4,V+6,V+5)}}if(a){let{N:h,x0:c,z0:p,cw:g,ch:B,h:y}=a,x=.0225;for(let b=0;b<h-1;b++)for(let w=0;w<h-1;w++){let v=w+h*b,l=y[v],E=y[v+1],I=y[v+h],C=c+(w+.5)*g,S=p+(b+.5)*B;l<x!=E<x&&s(C+g*(x-l)/(E-l),S),l<x!=I<x&&s(C,S+B*(x-l)/(I-l))}}return si(r,i,A,d,o,"path_grass")}function si(e,o,n,t,a,r,i=null){let A=new et;A.setAttribute("position",new Ye(e,3)),A.setAttribute("color",new Ye(o,3)),A.setAttribute("baseAndT",new Ye(n,4)),A.setIndex(t);let d=new Float32Array(e.length);for(let f=1;f<d.length;f+=3)d[f]=1;A.setAttribute("normal",new Ie(d,3));let u=new Ft({side:nt,vertexColors:!0});u.customProgramCacheKey=()=>i?"verge-near":"verge",u.onBeforeCompile=f=>{f.fragmentShader&&(f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(f.uniforms,{field:a.uTex,fieldMin:a.uMin,fieldSize:a.uSize,lean:a.uLean}),f.vertexShader=`attribute vec4 baseAndT;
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
${i?`      transformed=mix(transformed,base,smoothstep(${i[0].toFixed(1)},${i[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let m=new Re(A,u);return m.name=r,m}var{sin:sr,cos:fa,PI:Lh,hypot:w5,sqrt:E5}=Math,Zl=2*Lh,b5=[20,27],B5=[[0,.16,1,.06,.26],[0,.4,1,.02,.34],[0,.43,1,.1,.2],[0,.6,-1,.04,.32],[0,.73,1,.04,.28],[1,.16,-1,.04,.26],[1,.36,1,.04,.32],[1,.4,1,.12,.18],[1,.62,-1,.04,.3],[1,.8,1,.06,.26]];function I5([e,o,n,t]){let a=e?ss:as,r=Math.min(a.length-2,Math.floor(o*(a.length-1))),i=a[r],A=a[r+1],d=w5(A[0]-i[0],A[1]-i[1])||1,u=n*(ns(o*18,e)*.92+.2+t);return[i[0]-(A[1]-i[1])/d*u,i[1]+(A[0]-i[0])/d*u]}var ef=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function Fh(e,o,n=()=>!1,t=!1){let a=764,r=()=>{a=a+1831565813|0;let c=Math.imul(a^a>>>15,1|a);return c=c+Math.imul(c^c>>>7,61|c)^c,((c^c>>>14)>>>0)/4294967296},i=[],A=[],d=[],u=[],m=(c,p,g,B,y,x)=>(i.push(c,p,g),A.push(...B),d.push(...y,x),i.length/3-1),f=0,s=0;for(let c of B5){let[p,g]=I5(c),B=c[4],y=Math.round(B*B*(t?520:1050));for(let x=0;x<y;x++){let b=E5((x+.5)/y),w=x*2.39996+.5*r(),v=1+.22*sr(3*w+p)+.12*sr(5*w+g),l=p+B*b*v*fa(w)*1.2,E=g+B*b*v*sr(w),I=e(l,E);if(I==null||I<.1||n(l,E,.06))continue;let C=b<.8&&r()<.035,S=(C?.17:.026+.105*(1-b*b))*(.8+.4*r()),M=[l,I,E],Q=r()*Zl,z=.86+.28*r(),T=r()<.1?1:0,R=.035*fa(Q),D=.035*sr(Q),k=l+R,_=I+S,G=E+D,H=m(l-.0022*sr(Q),I-.01,E+.0022*fa(Q),[.05,.11,.035],M,0),F=m(l+.0022*sr(Q),I-.01,E-.0022*fa(Q),[.05,.11,.035],M,0),P=m(k,_,G,[.17,.3,.09],M,.5);if(u.push(H,F,P),C){s++;let q=.0125,N=3,W=7,oe=i.length/3;for(let ne=0;ne<=N;ne++)for(let te=0;te<W;te++){let J=ne/N*Lh*.92,K=te/W*Zl+ne*.45,Y=q*sr(J+.06)*(1+.2*((te+ne)%2)),se=ne/N;m(k+Y*fa(K),_+q*(1-fa(J))-.004,G+Y*sr(K),[.52+.28*se,.42+.32*se,.36+.26*se],M,.5)}for(let ne=0;ne<N;ne++)for(let te=0;te<W;te++){let J=oe+ne*W+te,K=oe+ne*W+(te+1)%W;u.push(J,K,J+W,K,K+W,J+W)}continue}f++;let L=(.036+.017*r())*(1-.18*b),O=.1+.22*r(),U=[.115*z,.285*z,.08*z],V=[(.205+.07*T)*z,.425*z,(.11-.02*T)*z],ee=[.4*z,.56*z,.25*z];for(let q=0;q<3;q++){let N=Q+q/3*Zl+.12*(r()-.5),W=fa(N),oe=sr(N),ne=(K,Y,se,ie)=>m(k+L*(W*Y-oe*K),_+L*se,G+L*(oe*Y+W*K),ie,M,.5),te=i.length/3,J=ne(0,.52,O*.52-.1,ee);for(let[K,Y]of ef)ne(K,Y,O*Y+.22*Math.abs(K)-.16*Y*Y,Y<.05?U:V);for(let K=0;K<ef.length;K++)u.push(J,te+1+K,te+1+(K+1)%ef.length)}}}let h=si(i,A,d,u,o,"path_clover",b5);return h.userData.leaves=f,h.userData.heads=s,h}var _r={x:-7.86,z:-19.78,half:[.622,2.778]};function C5(e,o){let n=e-_r.x,t=o-_r.z;return Math.hypot(W0(0,Lr(.849*n+.529*t)-_r.half[0]),W0(0,Lr(.529*n-.849*t)-_r.half[1]))}function S5(e,o,n){let t=C5(e,o),a=Aa(1,W0(0,(n-.036)/.014));if(t<.01||t>.72||!a)return 0;for(let[r,i]of is)if((e-r)**2+(o-i)**2<.52**2)return 0;return a*(.8+.2*Aa(1,t/.45))}var{min:Aa,max:W0,abs:Lr,sin:ii,cos:ci,sqrt:tf,PI:of}=Math,M5=.62;function Hh(e,o){return Lr(e-Fn.x)<Fn.w/2+.2&&o>0||Lr(e-1.466)<1.16&&o<-7?0:o>0&&Aa(Lr(e+1.921),Lr(e-5.838))<.62?.55:1}var nf=[new tt(6063680),new tt(10011234)],Nh=[new tt(7310652),new tt(11979872)],Q5=[new tt(6457918),new tt(9942611)],R5=[new tt(9075524),new tt(15519882)];function rf(e,o){let n=[],t=[],a=[],r=[],i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function A(u,m,f,s,h,c,p,g,[B,y],x){let b=n.length/3,w=-h,v=s,l=.86+.28*i(),E=(S,M)=>{let Q=g*S*S,z=p*M*(S<.01?.45:1),T=B.clone().lerp(y,S**1.2);n.push(u+s*Q+w*z,m+c*S*(1-.13*S*g/c),f+h*Q+v*z);let R=l*(M<0?.9:1.05)*(.78+.22*Aa(1,S*2.4));t.push(T.r*R,T.g*R,T.b*R),a.push(u,m,f,S*x)},I=o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[S,M]of I)E(S,-M),E(S,M);E(1,0);let C=b+I.length*2-2;for(let S=b;S<C;S+=2)r.push(S,S+2,S+1,S+1,S+2,S+3);r.push(C,C+2,C+1)}return{rand:i,blade:A,sown:(u,m)=>{let f=si(n,t,a,r,u,m),s=f.geometry.index;return f.userData.lod={near:s,far:new Ie(new s.array.constructor(0),1),on:"near"},f}}}function Ph(e,o,n,t=!1,a=!1){let r=new je().fromArray(n).invert(),i=new Z,A=new Z,{rand:d,blade:u,sown:m}=rf(4127,t),{x:[f,s],z:[h,c]}=vt;for(let[p,g,B,y,x,b,w]of[[f,c,1,0,0,1,s-f],[f,h,1,0,0,-1,s-f],[f,h,0,1,-1,0,c-h],[s,h,0,1,1,0,c-h]])for(let v=-.04;v<w+.04;v+=.06+.085*d()){let l=.5+.5*ii(v*2.1+p*3+g)*ci(v*.83+g*2+1),E=.015+.1*d()*d(),I=p+B*v+x*E,C=g+y*v+b*E,S=Hh(I,C),M=d()>.34+.8*l,Q=d()<.13,z=d()<.1,T=d();if(!S)continue;i.set(I,0,C).applyMatrix4(r);let R=e(i.x,i.z)+As(i.x,e(i.x,i.z),i.z,n)-.03,D=M?.1+.07*d():S*(.17+.28*l*(.45+.55*d())),k=t||M?3:Q?4:5;for(let _=0;_<k;_++){let G=((_+.5)/k-.5)*of*.92+(d()-.5)*.35,H=x*ci(G)+B*ii(G),F=b*ci(G)+y*ii(G);A.set(H,0,F).transformDirection(r);let P=z&&_===1,L=D*(P?1.45:.62+.55*d())*(Q?.62:1),O=P?.0045:Q?.03+.014*d():.014+.013*d();u(i.x+(d()-.5)*.05*A.z,R,i.z-(d()-.5)*.05*A.x,A.x,A.z,L,O*(t?Q?.8:1.25:1),L*(P?.22:Q?.95:.34+.5*d()),P?R5:T+.3*d()>.58?Nh:nf,Aa(.42,tf(W0(.02,L))*.62))}}for(let[p,g,B,y,x,b,w]of[[f,c,1,0,0,1,s-f],[f,h,1,0,0,-1,s-f],[f,h,0,1,-1,0,c-h],[s,h,0,1,1,0,c-h]]){let v=Math.round(w*(t?30:34));for(let l=0;l<v;l++){let E=-.5+(w+1)*d(),I=.1+M5*d(),C=p+B*E+x*I,S=g+y*E+b*I,M=2*of*d(),Q=d(),z=d(),T=d();if(!Hh(C,S)||b>0&&Lr(C-Fn.x)<Fn.w/2+.4+.5*I||b<0&&Lr(C-1.466)<1.3)continue;i.set(C,0,S).applyMatrix4(r);let R=e(i.x,i.z),D=R+As(i.x,R,i.z,n)-.03,k=(.13+.17*z)*(.7+.55*I);A.set(ci(M),0,ii(M)),u(i.x,D,i.z,A.x,A.z,k,(.015+.014*z)*(t?1.4:1),k*(.25+.45*T),Q>.55?Nh:nf,Aa(.42,tf(k)*.62))}}if(a)for(let p=0,g=t?2600:4200;p<g;p++){let B=(2*d()-1)*(_r.half[0]+.8),y=(2*d()-1)*(_r.half[1]+.8),x=_r.x+.849*B+.529*y,b=_r.z+.529*B-.849*y,w=2*of*d(),v=d(),l=d(),E=d(),I=e(x,b),C=S5(x,b,I);if(!C)continue;let S=C*(.12+.15*l);u(x,I-.012,b,ci(w),ii(w),S,(.0075+.0075*l)*(t?1.5:1),S*(.25+.5*E),v>.5?Q5:nf,Aa(.42,tf(S)*.62))}return m(o,"wall_grass")}var Oh=e=>[[8826192,13886588],[8102990,11850088]].map(([o,n])=>[new tt(o).multiplyScalar(1+.5*e),new tt(n).multiplyScalar(1+.7*e)]),k5=Oh(1),T5=Oh(.12),{min:Gh,max:af,sin:D5,cos:z5,sqrt:_5,PI:L5}=Math,us={f:[-3.1,3.2],r:[-3.2,2.6]};function F5(e,o,n){let{things:t,feet:a,edge:r}=z0(e,o),i=Gh(1,af(0,(n-.07)/.1));return t<.015||r>.16||!i?0:i*(.66+.34*Gh(1,af(0,(r+.3)/.55)))*(a<0?.55:1)}function Wh(e,o,n=!1){let{rand:t,blade:a,sown:r}=rf(7841,!0),i=n?12500:24e3;for(let A=0;A<i;A++){let d=ft.x+us.f[0]+(us.f[1]-us.f[0])*t(),u=ft.z+us.r[0]+(us.r[1]-us.r[0])*t(),m=2*L5*t(),f=t(),s=t(),h=t(),c=t(),p=e(d,u),g=p==null?0:F5(d,u,p);if(!g||c>1.1-4*af(0,z0(d,u).edge))continue;let B=g*(.065+.065*s);a(d,p-.006,u,z5(m),D5(m),B,(.004+.0036*s)*(n?1.6:1),B*(.22+.55*h),(z0(d,u).edge<-.24+.16*c?k5:T5)[f>.45?0:1],.3*_5(B))}return r(o,"camp_grass")}var Uh=`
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
`;var H5=go.has("house"),qh={front:4.24,rear:4.28};function Vh(e,o,n,t,a,r,i){let A=u=>new o.Color(...u.map(m=>m/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new o.Vector3(...n.center)},uPlasterLit:{value:A(n.lit_srgb)},uFrontLit:{value:A(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:A(n.shade_srgb)},uRearShade:{value:A(n.rear_shade_srgb)},uPlasterMedian:{value:A(n.source_median_srgb)},uWearBounds:{value:new o.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:A([127,128,110])},uPlasterSun:t,uPlasterLive:i,uLimeTile:Ir.lime,uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite,uHwOpen:un.rect,uHwOpenSpan:un.span,uHwOpenNo:un.no,uHwOpenKind:un.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,d),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),u.fragmentShader=u.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis)*(1.-smoothstep(22.,42.,1./gl_FragCoord.w)));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),u.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint; uniform vec3 uGableMedian; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+t0+Zi+sa+rh+Za+Uh+r.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${ah}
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
      ${H5?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${qh.rear},${qh.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var N5={z:.958,top:4.55},P5={z:.99,top:4.538};function Kh({v:e,tri:o,rod:n,grain:t,mark:a}){let r=Kn[0],i=(r.x[0]+r.x[1])/2,A=9794382,d=7096885,u=5850422,m=12161886,f=(g,B,y,x,b)=>{o(g,B,y,b),o(g,y,x,b)};function s(g,B,y,x,b,w,v,l,E,I,C=!1){let S=z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([T,R])=>{let D=T*b/2,k=R*w/2,_=g(B+D,y+k,x+z);return _.uv=C?[k+y,D+B+z,.8]:[D+B,k+y+z,.8],_}),M=S(0),Q=S(v);t(z=>z.uv),f(...Q,l),f(...M.slice().reverse(),E);for(let z=0;z<4;z++){let T=(z+1)%4;f(M[z],M[T],Q[T],Q[z],z===2?I:E)}t(null)}function h(g,B){let y=-6.91+.558*B,x=4.218,b=.683*B,w=(M,Q=0)=>{let z=.043-Q;return[g(y-z,x+Q,M),g(y+z,x+Q,M),g(y+z,x+.144,M),g(y-z,x+.144,M)]},v=w(.01),l=w(.244),E=w(.25,.005);for(let M of[0,1,3]){let Q=(M+1)%4;t(z=>[z.z+b,(M?z.y:z.x)+.59*b,.8]),f(v[M],v[Q],l[Q],l[M],d),f(l[M],l[Q],E[Q],E[M],A)}let I=.33*Math.sin(B*2.64);t(M=>{let Q=M.x-i-y,z=Q/.038+I;return[b+1.6*Q,.37*b+.87*(M.y-x)-.016*z*z,.9]});let C=E[0],S=E[3];for(let M=1;M<=4;M++){let Q=E[0].clone().lerp(E[1],M/4),z=E[3].clone().lerp(E[2],M/4);f(C,Q,z,S,A),C=Q,S=z}t(null)}function c(){let g=(v,l,E)=>e(i+v,l,r.hinge[1]+E),y={x:i+-1.11,z:r.hinge[1]+.235,plate:a()};s(g,-1.11,1.58,.031,.094,.224,.052,u,4470061,m),y.arm=a(),n(g(-1.11,1.65,.054),g(-1.11,1.7,.235),.015,u),n(g(-1.11,1.7,.235),g(-1.11,1.636,.235),.012,m);let x=(v,l,E)=>g(-1.11+E*Math.cos(v*Math.PI/3),l,.235+E*Math.sin(v*Math.PI/3)),b=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function w(v,l){for(let E=v;E<l;E++){let[I,C]=b[E],[S,M]=b[E+1];for(let Q=0;Q<6;Q++)f(x(Q,I,C),x(Q,S,M),x(Q+1,S,M),x(Q+1,I,C),[u,m,Q%2?16764800:16770722,u,7823428,m][E])}}y.hood=a(),w(3,6),y.glass=a(),w(2,3),y.cage=a();for(let v=0;v<6;v++)n(x(v,1.33,.095),x(v,1.556,.122),.007,u);y.foot=a(),w(0,2),y.end=a();for(let v=0;v<23;v++)h(g,v);return p(e,N5),y}function p(g,{z:B,top:y}){let x=-5.355,b=0;for(;x<8.285;){let w=Math.min(.36+.13*(.5+.5*Math.sin(b*2.39)),8.285-x),v=y+.006*Math.sin(b*1.73),l=.004*Math.sin(b*3.1+.6);s(g,x+w/2,(v+y-.08)/2,B-.03+l,w+.001,v-y+.08,.03,[10324588,10982517,9732452][b%3],8219731,11574396),x+=w,b++}s(g,1.465,y-.041,B-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:c,rear:()=>p((g,B,y)=>e(2.93-g,B,-7.025-y),P5)}}function Yh(e){for(let o=0;o<e.count;o++){let n=e.getZ(o),t=e.getY(o),a=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;t>a&&t>4.3&&e.setY(o,a)}}var ir={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},ds={v:.508,height:.056,run:.42};function jh(e){let{position:o,uv:n}=e.attributes,t=e.index,a=new Set,r=new Set;for(let A=0;A<t.count;A+=3){let d=[t.getX(A),t.getX(A+1),t.getX(A+2)],u=d.every(m=>(o.getX(m)<-4.95||o.getX(m)>7.87)&&o.getY(m)>4.3&&n.getY(m)>.74&&n.getY(m)<.775);d.forEach(m=>(u?a:r).add(m))}let i=0;for(let A of a)if(!r.has(A)){let d=o.getX(A),u=o.getY(A),m=o.getZ(A),f=u+.8167*Math.abs(m+3.5125)-8.057,s=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);n.setXY(A,m*ds.run,ds.v+ds.height*Math.min(1,Math.max(0,s>.9?.5+f*3.2:s*.5))),i++}return{count:i,shared:a.size-i}}function Jh(e){let{position:o,uv:n}=e.attributes,t=e.index,a=s=>{let h=o.getX(s),c=o.getY(s),p=o.getZ(s);return(h<ir.x[0]||h>ir.x[1])&&c>ir.y[0]&&c<ir.y[1]&&p>ir.z[0]&&p<ir.z[1]},r=s=>o.getX(s)>7.89&&o.getY(s)>.004&&o.getY(s)<.09&&o.getZ(s)>-5.85&&o.getZ(s)<-4.57,i=s=>o.getX(s)>7.88&&o.getX(s)<7.915&&o.getZ(s)>.705&&o.getZ(s)<.74&&o.getY(s)>3.9&&o.getY(s)<4.74,A=new Set,d=new Set,u=0,m=0;for(let s=0;s<t.count;s+=3){let h=[t.getX(s),t.getX(s+1),t.getX(s+2)];if(h.every(r)){for(let p=1;p<3;p++)t.setX(s+p,h[0]);u++}if(h.every(i)){for(let p=1;p<3;p++)t.setX(s+p,h[0]);m++}let c=h.every(a)?A:d;h.forEach(p=>c.add(p))}let f=0;for(let s of A)if(!d.has(s)){let h=o.getX(s),c=o.getY(s),p=o.getZ(s);n.setXY(s,(h+p)*ds.run,ds.v+ds.height*(c-ir.y[0])/(ir.y[1]-ir.y[0])),f++}return{count:f,shared:A.size-f,planks:u,ribbons:m}}function Xh(e,o,n,t,a,r=[]){let i=(v,l,E)=>new e.Vector3(v,l,E),A=[],d=[],u=[],m=[],f=null,s,h=null;function c(v,l,E,I){let C=new e.Color(I),S=A.length/3;h?.all&&h.push(S,S+1,S+2);for(let M of[v,l,E]){M.formNormal&&m.push([A.length/3,M.formNormal]),A.push(M.x,M.y,M.z);let Q=M.formTint||C;d.push(Q.r,Q.g,Q.b),f?u.push(...f(M)):u.push(0,0,0)}}function p(v,l,E,I){let C=l.clone().sub(v).normalize(),S=C.clone().cross(Math.abs(C.z)<.9?i(0,0,1):i(0,1,0)).normalize(),M=C.clone().cross(S),Q=z=>S.clone().multiplyScalar(E*Math.cos(z*Math.PI/3)).addScaledVector(M,E*Math.sin(z*Math.PI/3));for(let z=0;z<6;z++){let T=Q(z),R=Q(z+1),D=v.clone().add(T),k=l.clone().add(T),_=v.clone().add(R),G=l.clone().add(R);c(D,_,k,I),c(_,G,k,I),c(l,k,G,I)}}function g(v,l){let E=new e.BufferGeometry;E.setAttribute("position",new e.Float32BufferAttribute(A,3)),E.setAttribute("color",new e.Float32BufferAttribute(d,3)),E.computeVertexNormals(),E.computeBoundingBox(),E.computeBoundingSphere();for(let[S,M]of m)E.attributes.normal.setXYZ(S,M.x,M.y,M.z);m.length=0;let I=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(v===a&&(E.setAttribute("mill",new e.Float32BufferAttribute(u,3)),I.customProgramCacheKey=()=>"painted-sills",I.onBeforeCompile=S=>{S.uniforms.uTimber=Mn(),S.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),S.fragmentShader=Qn+`varying vec3 vMill;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${s?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),v!==a&&(I.userData.glints=!0),n(I),v===a&&s&&F0(I,s,!0),v!==a){let S=I.onBeforeCompile,M=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(Q,z)=>{S(Q,z),Q.fragmentShader=Q.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},I.customProgramCacheKey=()=>M()+"-lever-catch"}let C=new e.Mesh(E,I);return C.name=l,C.userData.doorHardware=v!==a,C.userData.houseWarp=!0,C.userData.keepPainted=!0,C.receiveShadow=!0,v.add(C),h&&(C.userData.broad=h),h=null,A.length=d.length=u.length=0,C}for(let[v,l]of[t,o].entries()){if(!l)continue;let E=Kn[v],I=E.x[1]-E.x[0],C=E.y[1]-E.y[0];h=[];let S=(M,Q,z)=>i(E.x[0]+I*M,E.y[1]-C*Q,z);for(let M of[!1,!0]){let G=function(P,L){let O,U=[];P.forEach(([ee,q,N,W,oe],ne)=>{let te=P[Math.max(0,ne-1)],J=P[Math.min(P.length-1,ne+1)],K=Math.atan2(te[0]-J[0],J[2]-te[2]),Y=i(J[0]-te[0],J[1]-te[1],Q*(J[2]-te[2])),se=(J[3]-te[3])/Math.max(1e-4,Y.length());Y.normalize();let ie=[],re=M?12947025:12883546;function fe(Ae){let we=Math.max(0,Math.cos(Ae-1.07));return new e.Color(re).multiplyScalar(oe*(.6+.31*Math.sin(Ae)+.66*we**16+.26*Math.cos(3*Ae+.5)**8))}for(let Ae=0;Ae<L;Ae++){let we=Ae*2*Math.PI/L,Ee=W*Math.cos(we),ve=W*Math.sin(we),Qe=i(k.x+ee+Ee*Math.cos(K),k.y+q+ve,z+Q*(N+Ee*Math.sin(K)));if(ne>=9){let be=i(Math.cos(we)*Math.cos(K),Math.sin(we),Q*Math.cos(we)*Math.sin(K));Qe.formNormal=be.addScaledVector(Y,-be.dot(Y)-se).normalize(),Qe.formTint=fe(we)}ie.push(Qe)}if(U.push([]),O)for(let Ae=0;Ae<L;Ae++){let we=A.length/3;ne===1&&(U[0][Ae]=we),U[ne][Ae]=we+1;let Ee=(Ae+1)%L,ve=ne>9?re:fe((Ae+.5)*2*Math.PI/L);W>0&&c(O[Ae],ie[Ae],ie[Ee],ve),c(O[Ae],ie[Ee],O[Ee],ve)}O=ie});let V=[1,9,13,15,17,20,P.length-1];for(let ee=1;ee<V.length;ee++)for(let q=0;q<L;q+=6){let N=U[V[ee-1]],W=U[V[ee]],oe=(q+6)%L;h.push(N[q],W[q],W[oe],N[q],W[oe],N[oe])}},Q=M?-E.side:E.side,z=M?E.inner:E.hinge[1],T=(P,L,O)=>S(P,L,z+Q*O),R=M?9856308:10975296,D=M?4599331:6899249,k=T(.823,.454,0),_=(P,L,O)=>{let[U,V]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][P%8];return i(k.x+U*(.023-L),k.y+V*(.074-L)-.009,z+Q*O)};h.all=!0;for(let P=0;P<8;P++){let L=_(P,0,.001),O=_(P+1,0,.001),U=_(P,.003,.005),V=_(P+1,.003,.005);c(L,O,U,R),c(U,O,V,P<3?D:R),c(U,V,T(.823,.454,.005),D)}h.all=!1,G([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let P of[.454-.052/C,.454+.069/C])p(T(.823,P,0),T(.823,P,.008),.005,R),p(T(.82,P-6e-4,.0082),T(.826,P+6e-4,.0082),72e-5,D);let H=.454+.044/C;p(T(.823,H,.005),T(.823,H,.006),.0058,2431252),c(T(.823,H,.006),T(.818,H+.007,.006),T(.828,H+.007,.006),2431252),h.all=!0;let F=[T(.5,.151,.009),T(.555,.198,.009),T(.5,.245,.009),T(.445,.198,.009)];for(let P=0;P<4;P++)p(F[P],F[(P+1)%4],.008,P<2?D:R);h.all=!1}h.all=!0;for(let M of[.17,.83]){let Q=(T,R,D)=>S(T,M+R/C,E.hinge[1]+E.side*D),z=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let T=0;T<z.length;T++){let R=z[T],D=z[(T+1)%z.length];c(Q(.063,0,.017),Q(...R,.014),Q(...D,.014),T<4?6047028:5455405),c(Q(...R,0),Q(...D,0),Q(...D,.014),3155234),c(Q(...R,0),Q(...D,.014),Q(...R,.014),T<4?9729101:3155234)}h.all=!1;for(let T of[.061,.137,.25]){p(Q(T,0,.014),Q(T,0,.019),.011,5322530),p(Q(T,0,.019),Q(T,0,.023),.009,11700563),p(Q(T,0,.023),Q(T,0,.024),.0068,14858102);let R=.0028*Math.sin(38*T);p(Q(T-.004,-R,.0241),Q(T+.004,R,.0241),96e-5,5255716)}h.all=!0,p(Q(.018,-.059,.016),Q(.018,.059,.016),.015,4469796)}g(l,E.id+"_lever")}let B=v=>{let l=v.geometry.boundingBox;return l.max.x-l.min.x<l.max.z-l.min.z?"gable":l.min.z>-3.52?"front":"rear"},y=0;function x(v,l,E,{door:I,pair:C,wall:S,underEave:M,sunk:Q=0}){let z=l/2,T=E/2,R=I?.092:.066,D=[4601385,11045210,7760717,11835493,5589042];function k(F,P,L,O,U,V,ee,q=D){let N=U/2,W=Math.min(.011,N*.42),oe=[[-N,V],[-N,ee-W],[-N+W,ee],[N-W,ee],[N,ee-W],[N,V]],ne=++y*.381;function te(Y){return oe.map(([se,ie])=>{let re=F?v(P+se,L+Y,ie):v(P+Y,L+se,ie);return re.boardUV=[Y+ne,se+ie*.46+ne*.37,1],re})}let J=te((F?-1:1)*O/2),K=te((F?1:-1)*O/2);f=Y=>Y.boardUV;for(let Y=0;Y<5;Y++)c(J[Y],J[Y+1],K[Y],q[Y]),c(K[Y],J[Y+1],K[Y+1],q[Y]),Y>0&&Y<5&&(c(J[0],J[Y],J[Y+1],6047541),c(K[0],K[Y],K[Y+1],7559744));f=null}let _=[3615524,7821113,5325358,8874305,4272676],G=z+(I?.006:-.025),H=2*(G+R);for(let F of[-1,1]){let P=F*(G+R/2);k(!0,P,0,E,R,-.028,.053-Q),k(!0,F*(G+.008),0,E,.016,.049,.067,_);for(let L of[T-.072,.082-T])p(v(P,L,.05),v(P,L,.058),.007,5193004)}if(M)S==="front"?(k(!1,0,T+.028,H,.056,-.026,.065),y+=2,k(!1,0,T+.064,H+.056,.022,.008,.094,_)):(y+=3,k(!1,0,T+.069,H+.104,.022,.008,.118,_));else{if(k(!1,0,T+.031,H,.062,-.026,.064),k(!1,0,T+.069,H+.044,.018,-.019,.077,_),k(!1,0,T+.095,H+.106,.034,-.025,I?.16:.108),C&&k(!0,0,0,E,.082,-.012,.063),I||C)return;k(!1,0,T+.117,H+.119,.013,.008,.116,_)}for(let F of[-T*.685,T*.67]){let P=G-.011;p(v(P,F-.042,.071),v(P,F+.042,.071),.012,5784622),p(v(P,F+.028,.071),v(P,F+.043,.071),.013,12095838)}if(S==="front"){k(!1,0,-T-.026,H,.055,-.026,.053);return}k(!1,0,-T-.063,H-.071,.072,-.032,.054,_),k(!1,0,-T-.015,H+.102,.049,-.036,.157),k(!1,0,-T-.047,H+.067,.017,.021,.135,_);for(let F of[-1,1]){let P=F*(z-.053),L=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],O=ee=>L.map(([q,N])=>v(P+ee*.025,q-T,N)),U=O(-1),V=O(1);for(let ee=1;ee<U.length;ee++)c(U[ee-1],V[ee-1],U[ee],5323305),c(V[ee],V[ee-1],U[ee],6769974),ee>1&&(c(U[0],U[ee-1],U[ee],5654063),c(V[0],V[ee-1],V[ee],8480330))}}let b=Kh({v:i,tri:c,rod:p,grain:v=>{f=v},mark:()=>A.length/3}),w={};for(let v of[...r].sort((l,E)=>B(l).localeCompare(B(E)))){let D=function(_,G,H,F,P){let L=H*.5,O=[[-F,-.003],[-F,P-.005],[-F*.65,P],[F*.65,P],[F,P-.005],[F,-.003]],U=O.map(([q,N])=>_?R(G+q,-L,N):R(-L,G+q,N)),V=O.map(([q,N])=>_?R(G+q,L,N):R(L,G+q,N)),ee=_?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let q=0;q<5;q++)c(U[q],U[q+1],V[q],ee[q]),c(V[q],U[q+1],V[q+1],ee[q])},l=B(v),E=w[l]??={start:A.length/3,count:0};if(!E.count&&(l==="front"&&t||l==="rear"&&o)){l==="front"?s=b.porch():b.rear();let _=Kn[l==="front"?0:1];x((G,H,F)=>i((_.x[0]+_.x[1])/2+_.side*G,(_.y[0]+_.y[1])/2+H,_.hinge[1]+_.side*F),_.x[1]-_.x[0],_.y[1]-_.y[0],{door:!0,sunk:l==="rear"?.035:0})}let I=v.geometry.boundingBox,C=I.getCenter(i()),S=I.getSize(i()),M=S.z>S.x,Q=M?i(Math.sign(C.x-1.47),0,0):i(0,0,Math.sign(C.z+3.52)),z=i(0,1,0).cross(Q),T=Math.max(S.x,S.z),R=(_,G,H)=>C.clone().addScaledVector(z,_).addScaledVector(Q,H).setY(C.y+G);p(R(-.038,.005,.036),R(.022,.005,.036),.009,6705206),p(R(.018,.005,.036),R(.03,.028,.04),.01,11962696),D(!0,0,.94*S.y,.016*T,.026),D(!1,0,.91*T,.009*S.y,.02);for(let _ of[-1,1])D(!0,_*.452*T,.94*S.y,.012*T,.022),D(!1,_*.462*S.y,.92*T,.008*S.y,.023);l==="rear"&&C.y<2.4&&C.x>3?C.x<4.666&&x((_,G,H)=>R(_-T*.5,G,H),2*T,S.y,{pair:!0}):x(R,T,S.y,{wall:l,underEave:!M&&C.y>2.4}),E.count=A.length/3-E.start}A.length&&(g(a,"window_beads").userData.sashRanges=w)}var{sin:li,cos:U0,PI:sf,max:$h,sqrt:G5}=Math,q0=2*sf;function em(e){let o=[],n=e()*q0,t=(r,i,A)=>{let d=G5(1-i*i);o.push([d*U0(r),i,d*li(r),A])};t(n,.9+.08*e(),.66+.16*e());let a=5+(e()<.5?1:0);for(let r=0;r<a;r++)t(n+(r+.55*(e()-.5))/a*q0,-.06+.3*e(),.74+.24*e());for(let r=0;r<3;r++)t(n+.6+(r+.7*(e()-.5))/3*q0,.48+.24*e(),.78+.15*e());return o}function O5(e,o,n,t,a=12){let r=0,i=0,A=0;for(let[d,u,m,f]of e){let s=$h(0,(d*o+u*n+m*t)/f);r+=s**a,s>i?(A=i,i=s):s>A&&(A=s)}return[r**(-1/a),$h(0,1-(i-A)/i/.16)]}var Zh=-.42;function tm(e,o,n,t,a,r){let i=(u,m,f)=>{let s=U0(m)*U0(u),h=li(m),c=U0(m)*li(u),[p,g]=O5(e,s,h,c),B=1+.018*li(9*s+5*h+e[0][3]*40)*li(7*c-8*h+e[1][3]*50);a(s*p*B,h*p*B,c*p*B,g,f)};for(let u=0;u<n;u++)for(let m=0;m<o;m++)i((m+u%2*.5)/o*q0,Zh+(sf/2-Zh)*u/n,u);i(0,sf/2,n);for(let u=0;u+1<n;u++)for(let m=0;m<o;m++){let f=(m+1)%o,s=t+u*o;u%2?r.push(s+m,s+o+m,s+o+f,s+m,s+o+f,s+f):r.push(s+m,s+o+m,s+f,s+f,s+o+m,s+o+f)}let A=t+(n-1)*o,d=t+n*o;for(let u=0;u<o;u++)r.push(A+u,d,A+(u+1)%o)}var om=`
vec3 cragPaint(vec3 p, vec3 n, vec3 m, float dry, float foot) {
  float id = m.x * 91., px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.006, .022, px), close = 1. - smoothstep(.0014, .0045, px); vec3 q = p + id;
  float cloud = wsNoise(q * vec3(3.1, 4.3, 3.1)), dab = wsNoise(q * vec3(11., 17., 11.) + 3.), fine = near > 0. ? wsNoise(q * 43.) : .5, grit = close > 0. ? wsNoise(q * 170.) : .5;

  vec3 c = mix(vec3(.345, .340, .330), vec3(.520, .485, .415), smoothstep(.30, .70, cloud * .7 + .3 * dab));
  c *= mix(.86, 1.10, smoothstep(.38, .62, dab + .25 * (fine - .5))) * (1. + near * .16 * (fine - .5) + close * .16 * (grit - .5)) * (.90 + .22 * fract(m.x * 5.3));

  vec3 lie = normalize(vec3(.34 * sin(id), 1., .34 * cos(id * 1.7))); float bed = dot(q, lie) * 8.5 + .9 * cloud + .35 * dab, line = abs(fract(bed) - .5), has = step(.52, wsHash(vec3(floor(bed), 3., 9.))), runs = smoothstep(.40, .60, wsNoise(vec3(q.xz * 2.7, floor(bed) * 7.)));
  float open_ = has * runs * (1. - smoothstep(.018, .055 + px * 9., line)) * (1. - smoothstep(.10, .5, px * 9.)); c = mix(c, vec3(.115, .110, .125), .78 * open_); c *= 1. + .16 * has * runs * smoothstep(.05, .08, line) * (1. - smoothstep(.10, .20, line));

  float worn_ = smoothstep(.45, .95, m.z + .5 * (dab - .5)) * smoothstep(-.35, .35, n.y); c = mix(c, vec3(.690, .640, .545), .58 * worn_ * (1. - open_));

  float spot = smoothstep(.70, .76 + px * 6., .62 * wsNoise(q * 15. + 40.) + .42 * wsNoise(q * 47. + 11.)) * smoothstep(.10, .25, dry); c = mix(c, vec3(.560, .575, .455), .55 * spot);

  float grows = n.y * 1.05 + .50 * (cloud - .5) + .42 * (dab - .5) + .16 * (fine - .5) + .10 * open_ - .20 * (1. - smoothstep(.10, .30, dry)), moss = smoothstep(.74, .80, grows) * smoothstep(.05, .13, dry) * smoothstep(.10, .20, m.y);
  c *= 1. - .34 * smoothstep(.62, .74, grows) * (1. - moss) * smoothstep(.10, .20, m.y) * smoothstep(.05, .13, dry);
  vec3 green = mix(vec3(.120, .165, .035), vec3(.330, .365, .070), smoothstep(.76, 1.06, grows + .22 * (fine - .5))); green *= 1. + .5 * near * (fine - .5) + .4 * close * (grit - .5);
  c = mix(c, green, moss);

  c = mix(c, vec3(.150, .165, .060), .50 * (1. - smoothstep(.02, .15 + .10 * dab, foot)) * smoothstep(.02, .10, dry));
  float wet = 1. - smoothstep(.012, .040 + .03 * (dab - .5), dry); c = mix(c, c * vec3(.46, .48, .52), wet);

  float sun = dot(n, vec3(.840, .242, .485)); c *= mix(vec3(.74, .77, .83), vec3(1.22, 1.12, .96), smoothstep(-.30, .62, sun + .22 * n.y)); c *= mix(.52, 1., smoothstep(-.01, .11, foot));
  return c;
}
`;var{sin:cf,cos:lf,PI:W5,hypot:ff,abs:Af}=Math,V0=2*W5,Fr=[10,-1],hs={near:320,far:520,last:46,big:92},U5=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],nm=9;function q5(e,o){if(U5.some(([a,r,i])=>ff(e-a,o-r)<i))return 0;let n=e-mt.centre[0],t=o-mt.centre[1];return Af(n*mt.axis[0]+t*mt.axis[1])<3.4&&Af(t*mt.axis[0]-n*mt.axis[1])<.95?0:1}function rm(e,o,n=()=>!1,t=!1,a=null){let r=7610,i=()=>{r=r+1831565813|0;let v=Math.imul(r^r>>>15,1|r);return v=v+Math.imul(v^v>>>7,61|v)^v,((v^v>>>14)>>>0)/4294967296},A=[],d=[],u=[],m=[],f=[],s=[],h=(v,l)=>{let E=e(v,l);return E??null},c=0,p=0;function g(v,l,E,I,C=.72,S=!1){let M=h(v,l),Q=i()*.24,z=.66+.22*i(),T=.62+.3*i(),R=(c*.618034+.21)%1,D=em(i);if(M===null||M<o-.34||M>o+.3||n(v,l,E)||!q5(v,l)||s.some(([L,O,U])=>ff(v-L,l-O)<C*(E+U)))return!1;if(s.push([v,l,E]),S)return c++,!0;let k=E>.16,_=k?t?22:36:t?10:14,G=k?t?9:14:t?4:6,H=lf(I),F=cf(I),P=A.length/3;return tm(D,_,G,P,(L,O,U,V)=>{let ee=E*L,q=E*z*U,N=v+H*ee-F*q,W=l+F*ee+H*q,oe=M-.1*E+E*T*(O+Q*L*.5);A.push(N,oe,W),d.push(E),u.push(R,V),m.push(oe-(h(N,W)??M))},f),c++,k&&p++,!0}let B=v=>{let l=lf(v),E=cf(v),I=12,C=12;for(;C<60;){let S=h(Fr[0]+l*C,Fr[1]+E*C);if(S===null||S<o)break;I=C,C+=.4}if(C>=60)return null;for(let S=0;S<9;S++){let M=(I+C)/2,Q=h(Fr[0]+l*M,Fr[1]+E*M);Q!==null&&Q>=o?I=M:C=M}return[Fr[0]+l*I,Fr[1]+E*I]},y=a?[-1,1].map(v=>Math.atan2(a.z+v*3.1-Fr[1],a.x+1.4-Fr[0])):[],x=v=>y.slice(0,2).some(l=>Af(Math.atan2(cf(v-l),lf(v-l)))<.26);for(let v=0;v<nm;v++){let l=(v+.5+.62*(i()-.5))/nm*V0;(!a||!x(l))&&y.push(l)}for(let v of y){let l=B(v),E=B(v+.015);if(!l||!E)continue;let I=ff(E[0]-l[0],E[1]-l[1])||1,C=[(E[0]-l[0])/I,(E[1]-l[1])/I],S=[C[1],-C[0]],M=Math.atan2(C[1],C[0]),Q=(R,D)=>[l[0]+C[0]*R+S[0]*D,l[1]+C[1]*R+S[1]*D],z=.46+.34*i(),T=i()<.5?-1:1;if(g(...Q(0,.1+.16*i()),z,M+.7*(i()-.5))){g(...Q(T*z*(1.12+.2*i()),.02+.3*i()),z*(.5+.16*i()),M+1.2*(i()-.5)),i()<.7&&g(...Q(-T*z*(1.18+.25*i()),.28+.25*i()),z*(.3+.16*i()),i()*V0),i()<.55&&g(...Q(T*z*(1.9+.3*i()),.3+.35*i()),z*(.24+.12*i()),i()*V0);for(let R=0;R<4;R++)g(...Q((i()-.5)*z*3.4,.3+z*(.5+.7*i())),.045+.07*i(),i()*V0,.95,t&&R>1)}}let b=new et;for(let[v,l,E]of[["position",A,3],["girth",d,1],["worn",u,2],["foot",m,1]])b.setAttribute(v,new Ye(l,E));b.setIndex(f),b.computeVertexNormals();let w=new Re(b,new Ft);return w.name="shore_stones",w.userData.stones=c,w.userData.boulders=p,w.userData.lain=s,V5(w.material,o),w}function V5(e,o){e.customProgramCacheKey=()=>"crag-v761",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(hs.far/hs.last).toFixed(2)}, ${(hs.far/hs.big).toFixed(2)}, smoothstep(.16, .30, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${hs.near}., ${hs.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+G0+om+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(vCragN), vCrag.xyz, vCragAt.y - (${o.toFixed(4)}), vCrag.w);`)}}function am(e,o){let n=e.index,t=e.attributes.position;if(!n)return 0;let a=new Map,r=[],i=new Int32Array(t.count);for(let x=0;x<t.count;x++){let b=[t.getX(x),t.getY(x),t.getZ(x)],w=b.map(v=>Math.round(v*1e4)).join();a.has(w)||(a.set(w,r.length),r.push(b)),i[x]=a.get(w)}let A=r.length,d=(x,b)=>x<b?x*A+b:b*A+x,u=new Map;for(let x=0;x<n.count;x+=3)for(let b=0;b<3;b++){let w=i[n.getX(x+b)],v=i[n.getX(x+(b+1)%3)];w!==v&&u.set(d(w,v),(u.get(d(w,v))||0)+1)}let m=[...u].filter(([,x])=>x===1).map(([x])=>[Math.floor(x/A),x%A]),f=[...new Set(m.flat())],s=new Map;for(let[x,b]of m){let w=r[x],v=r[b].map((I,C)=>I-w[C]),l=Math.hypot(...v);if(l<2*.004)continue;let E=[];for(let I of f){let C=[r[I][0]-w[0],r[I][1]-w[1],r[I][2]-w[2]],S=(C[0]*v[0]+C[1]*v[1]+C[2]*v[2])/l/l;S*l<.004||(1-S)*l<.004||Math.hypot(C[0]-S*v[0],C[1]-S*v[1],C[2]-S*v[2])<.001&&E.push(I)}E.length&&s.set(d(x,b),E)}if(!s.size)return 0;let h=[],c=[...i],p=[],g=x=>r[c[x]],B=x=>{for(let b=0;b<3;b++){let w=x[b],v=x[(b+1)%3],l=x[(b+2)%3],E=g(w),I=g(v),C=s.get(d(c[w],c[v]))||s.get(x.cut?.[b]);if(!C)continue;let S=I.map((H,F)=>H-E[F]),M=S[0]**2+S[1]**2+S[2]**2,Q=H=>((r[H][0]-E[0])*S[0]+(r[H][1]-E[1])*S[1]+(r[H][2]-E[2])*S[2])/M,z=C.map(H=>[Q(H),H]).filter(([H])=>H>1e-4&&H<1-1e-4).sort((H,F)=>H[0]-F[0]);if(!z.length)continue;let[T,R]=z[z.length>>1],D=t.count+h.length,k=x.cut?.[b]??d(c[w],c[v]);h.push([w,v,T]),c.push(R);let _=[w,D,l],G=[D,v,l];_.cut=[k,void 0,x.cut?.[(b+2)%3]],G.cut=[k,x.cut?.[(b+1)%3],void 0],B(_),B(G);return}p.push(x[0],x[1],x[2])};for(let x=0;x<n.count;x+=3)B([n.getX(x),n.getX(x+1),n.getX(x+2)]);let y=t.count+h.length;for(let[x,b]of Object.entries(e.attributes)){let w=b.itemSize,v=new o(new b.array.constructor(y*w),w,b.normalized);for(let l=0;l<t.count;l++)for(let E=0;E<w;E++)v.setComponent(l,E,b.getComponent(l,E));h.forEach(([l,E,I],C)=>{let S=t.count+C;for(let M=0;M<w;M++)v.setComponent(S,M,x==="position"?r[c[S]][M]:v.getComponent(l,M)*(1-I)+v.getComponent(E,M)*I)}),e.setAttribute(x,v)}return e.setIndex(new o(new(y>65535?Uint32Array:Uint16Array)(p),1)),h.length}function sm(e){let o=e.index,n=e.attributes.position;if(!o)return 0;let t=new Map,a=Int32Array.from({length:n.count},(m,f)=>f),r=m=>{for(;a[m]!==m;)m=a[m]=a[a[m]];return m};for(let m=0;m<n.count;m++){let f=[n.getX(m),n.getY(m),n.getZ(m)].map(s=>Math.round(s*1e3)).join();t.has(f)?a[r(m)]=r(t.get(f)):t.set(f,m)}for(let m=0;m<o.count;m+=3){let f=r(o.getX(m));a[r(o.getX(m+1))]=f,a[r(o.getX(m+2))]=f}let i=new Map;for(let m=0;m<o.count;m+=3){let f=r(o.getX(m)),s=i.get(f)||i.set(f,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(f);s.n++;for(let h=0;h<3;h++){let c=o.getX(m+h);[n.getX(c),n.getY(c),n.getZ(c)].forEach((p,g)=>{s.lo[g]=Math.min(s.lo[g],p),s.hi[g]=Math.max(s.hi[g],p)})}}let A=m=>{let f=i.get(m),[s,h,c]=f.hi.map((p,g)=>p-f.lo[g]);return f.n<=24&&s<.4&&c<.4&&s>.1&&c>.1&&h>4},d=[];for(let m=0;m<o.count;m+=3)A(r(o.getX(m)))||d.push(o.getX(m),o.getX(m+1),o.getX(m+2));let u=(o.count-d.length)/3;return u&&e.setIndex(new o.constructor(new o.array.constructor(d),1)),u}var im={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var uf={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var K0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Hr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var me={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var Y0=new URLSearchParams(location.search).has("embed")&&window.parent!==window,cm=[],lm=e=>{cm.push(e)},to=e=>{for(let o of cm)o(e);Y0&&window.parent.postMessage({isola:"v1",...e},location.origin)},$5={opening:!1};function fm(e,o,n){return new Promise(t=>{let a=null,r=!1,i=()=>{clearTimeout(A),removeEventListener("message",d),t(a)},A=setTimeout(()=>{r||i()},2500);function d(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(r=!0,$5.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(a=u.data.world),i()))}addEventListener("message",d),to({type:"hello",glb:e,build:o,bytes:n})})}function Am(e){let o=e.geometry,{position:n,uv:t}=o.attributes;if(t?.count!==288||n.count!==t.count)return null;let a=Array.from({length:32},()=>new Z),r=new Uint8Array(32),i=new Z,A=new Ie(new Float32Array(t.count*3),3);for(let c=0;c<t.count;c++){let p=Math.round(31*t.getX(c));if(p<0||p>31)return null;t.getY(c)<.99&&(a[p].add(i.fromBufferAttribute(n,c).applyMatrix4(e.matrixWorld)),r[p]++)}if(r.some(c=>c!==8))return null;let d=new Z(.006,0,.06),u=new Float32Array(32),m=new Z,f=0,s=0,h=0;for(let c=0;c<a.length;c++){let p=Math.max(0,(c-2)/29),g=4*p*(1-p);a[c].multiplyScalar(1/r[c]).addScaledVector(d,kt.smoothstep(p,.9,1)),c&&(i.subVectors(a[c],a[c-1]),u[c]=u[c-1]+i.length(),i.normalize(),m.addScaledVector(i,p-s),f+=i.y*(g-h)),s=p,h=g}if(Math.abs(f)<.01)return null;for(let c=0;c<t.count;c++){let p=Math.round(31*t.getX(c));A.setXYZ(c,Math.max(0,(p-2)/29),u[p],t.getY(c))}return o.setAttribute("cord",A),{eye:a[2],sag:m.divideScalar(f),tie:d}}var um=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,dm=`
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
`;var{sin:ms,cos:j0,PI:fi,abs:tn,min:oo,max:Ht,hypot:Ai,floor:hf,sign:Z5}=Math,xt=(e,o,n)=>new Z(e,o,n),hm={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},ex=1,tx=2,mm=3,ox=4,pm=5,nx=6,gm=7,vm=8,xm=9,ym=10,rx=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],ax={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},ps=e=>e<=0?0:e>=12?13:e+.5,sx=[-1,...Array.from({length:11},(e,o)=>(o-5)*.19),1],wm=(e,o,n,t,a)=>o+.5*a*(n-e+a*(2*e-5*o+4*n-t+a*(3*(o-n)+t-e))),di=(e,o)=>{if(e<0){let t=di(0,o),a=di(1,o);return t.map((r,i)=>2*r-a[i])}if(e>12){let t=di(12,o),a=di(11,o);return t.map((r,i)=>2*r-a[i])}if(e===0||e===12){let t=ax[e?1:-1][o];return[t[0],.0175,t[1]]}let n=rx[tn(e-6)][o];return[sx[e],n[0],n[1]]},ix=Array.from({length:7},(e,o)=>Array.from({length:15},(n,t)=>di(t-1,o))),dn=(e,o)=>{let n=oo(12.99999,Ht(0,o*13)),t=oo(11,Ht(0,n<1.5?0:hf(n-.5))),a=ps(t),r=ps(t+1),i=r-a,A=(n-a)/i,d=ix[e],u=(m,f)=>{let s=m?ps(m)-ps(m-1):1.5,h=m<12?ps(m+1)-ps(m):1.5,c=(d[m+1][f]-d[m][f])/s,p=(d[m+2][f]-d[m+1][f])/h;return(c*h+p*s)/(s+h)};return[0,1,2].map(m=>{let f=d[t+1][m],s=d[t+2][m],h=u(t,m)*i,c=u(t+1,m)*i,p=A*A,g=p*A;return(2*g-3*p+1)*f+(g-2*p+A)*h+(3*p-2*g)*s+(g-p)*c})},cx=(e,o)=>e<0?dn(0,o).map((n,t)=>2*n-dn(1,o)[t]):e>6?dn(6,o).map((n,t)=>2*n-dn(5,o)[t]):dn(e,o),cr=(e,o)=>{let n=oo(5,hf(o)),t=o-n,a=[-1,0,1,2].map(r=>cx(n+r,e));return[0,1,2].map(r=>wm(a[0][r],a[1][r],a[2][r],a[3][r],t))},hi=(e,o)=>{let t=cr(Ht(0,e-.004),o),a=cr(oo(1,e+.004),o),r=cr(e,Ht(0,o-.05)),i=cr(e,oo(6,o+.05)),A=xt(a[0]-t[0],a[2]-t[2],a[1]-t[1]);return xt(i[0]-r[0],i[2]-r[2],i[1]-r[1]).cross(A).normalize().multiplyScalar(-1)},df=e=>{let o=0,n=1;for(let t=0;t<24;t++){let a=(o+n)/2;dn(4,a)[0]<e?o=a:n=a}return(o+n)/2},ua=.027,J0=(e,o,n=ua)=>{let t=cr(e,o),a=hi(e,o);return xt(t[0]-a.x*n,t[2]-a.y*n,Ht(.004,t[1]-a.z*n))},ui=e=>{let o=0,n=1;for(let t=0;t<24;t++){let a=(o+n)/2;dn(6,a)[0]<e?o=a:n=a}return dn(6,(o+n)/2)},_o={x:.48,w:.05,y:.058,t:.0175};function Em(e=!1){let{put:o,index:n,mesh:t}=ka(xt(1,1,1),e,900),[a,r]=hm.c,[i,A]=hm.axis,d=(y,x)=>x?xt(y.x*i-y.z*A,y.y,y.x*A+y.z*i):xt(a+y.x*i-y.z*A,.02+y.y,r+y.x*A+y.z*i),u=(y,x,b,w,v)=>v?n.push(y,b,x,y,w,b):n.push(y,x,b,y,b,w),m=(y,x)=>y*20+x,f=(y,x,b=0)=>{let w=Ht(0,oo(1,(ui(Ht(-1.2,oo(1.2,y)))[2]-x)/.2)),v=x<_o.y-.01?.3*Ht(0,1-Ht(0,tn(tn(y)-_o.x)-_o.w)/.07):0,l=.26*Ht(0,oo(1,(tn(y)-.8)/.25));return Ht(.25,1-.38*w-v-l*(.4+.6*w))},s=e?26:46,h=.0062;for(let y of[1,-1])for(let x=0;x<6;x++)for(let b of[0,1]){let w=e?[0,.5,1]:[0,.33,.67,1],v=[],l=b?[...w.map(E=>[E,-ua-h*.8*(1-E),0]),[1,-ua-h*.8,1]]:[[0,-.001,1],[0,h-.0014,1],...w.map(E=>[E+(E?0:.02),h*(1-E),0])];for(let[E,I,C]of l){let S=[];for(let M=0;M<=s;M++){let Q=M/s,z=Q,T=oo(6,x+E),R=cr(z,T),D=hi(z,T),k=oo(1,oo(z,1-z)*14),_=b?I:I*k,G=xt(R[0]+D.x*_,R[2]+D.y*_,Ht(b?.003:0,R[1]+D.z*_)),H=xt(0,1,0).addScaledVector(D,-D.y).normalize(),F=b?C?H.clone():D.clone().multiplyScalar(-1):C?H.clone().multiplyScalar(-1).addScaledVector(D,.35):D.clone();F.normalize(),G.z*=y,F.z*=y;let P=R[0],L=(E-.5)*2,O=Ai(...dn(x+1,z).map((U,V)=>U-dn(x,z)[V]))/2;S.push(o(d(G),d(F,1),[P,L*O,C?1:0,m(b?tx:ex,x+(y<0?6:0))],[O,1,1.2,b?f(P,R[2])*(C?.62:1):C?.5:1]))}v.push(S)}for(let E=0;E+1<v.length;E++){if(!b&&E===1)continue;let I=b&&E===v.length-2?y>0:y>0!=!!b;for(let C=0;C<s;C++)u(v[E][C],v[E+1][C],v[E+1][C+1],v[E][C+1],I)}}function c(y,x,b,w,v,{r:l=.004,caps:E=[1,1],shade:I=()=>1,h:C=null}={}){let S=e?1:2,M=4*(S+1),Q=[],z=[];for(let G=0;G<=x;G++)z.push(b(G/x));let T=0,R=z.map(([G,H],F)=>{let P=z[Ht(0,F-1)][0],L=z[oo(x,F+1)][0],O=L.clone().sub(P).normalize(),U=H.clone().addScaledVector(O,-H.dot(O)).normalize();return[G,O,U,O.clone().cross(U)]}),D=z.reduce((G,H,F)=>G+(F?H[0].distanceTo(z[F-1][0]):0),0),k=(G,H)=>{let[F,P,L,O]=R[G],[U,V]=C?C(G/x):[w,v],ee=[],q=oo(l,U*.8,V*.8),N=H?q*.45:0;for(let W=0;W<4;W++)for(let oe=0;oe<=S;oe++){let ne=(W+oe/S)*fi/2,te=[1,-1,-1,1][W],J=[1,1,-1,-1][W],K=j0(ne),Y=ms(ne),se=te*(U-q-N)+K*q,ie=J*(V-q-N)+Y*q,re=F.clone().addScaledVector(L,se).addScaledVector(O,ie),fe=L.clone().multiplyScalar(K).addScaledVector(O,Y).addScaledVector(P,H*.8).normalize();ee.push(o(d(re),d(fe,1),[T-D/2,se,ie,y],[U,V,D/2,I(re,fe)]))}return ee},_=oo(.0035,D/x*.3);for(let G=0;G<=x;G++)if(G&&(T+=z[G][0].distanceTo(z[G-1][0])),G===0&&E[0])Q.push(k(0,-1)),R[0][0]=R[0][0].clone().addScaledVector(R[0][1],_),Q.push(k(0,0));else if(G===x&&E[1]){let H=R[x][0].clone();R[x][0]=H.clone().addScaledVector(R[x][1],-_),Q.push(k(x,0)),R[x][0]=H,Q.push(k(x,1))}else Q.push(k(G,0));for(let G=0;G+1<Q.length;G++)for(let H=0;H<M;H++)u(Q[G][H],Q[G][(H+1)%M],Q[G+1][(H+1)%M],Q[G+1][H]);for(let G of[0,1])if(E[G]){let H=Q[G?Q.length-1:0],[F,P]=R[G?x:0],L=P.clone().multiplyScalar(G?1:-1),O=o(d(F),d(L,1),[(G?1:-1)*D/2,0,0,y],[w,v,D/2,I(F,L)]);for(let U=0;U<M;U++)G?n.push(O,H[U],H[(U+1)%M]):n.push(O,H[(U+1)%M],H[U])}}let p=xt(0,0,1),g=xt(0,1,0);{let y=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],x=y.length-1,b=l=>{let E=oo(x-1e-6,l*x),I=hf(E),C=E-I,S=Q=>y[Ht(0,oo(x,Q))];return[0,1].map(Q=>wm(S(I-1)[Q],S(I)[Q],S(I+1)[Q],S(I+2)[Q],C))},w=l=>.026+.012*Ht(0,oo(1,(tn(l)-.8)/.3)),v=l=>{let E=b(Ht(0,l-.01)),I=b(oo(1,l+.01)),C=Ai(I[0]-E[0],I[1]-E[1]);return[-(I[1]-E[1])/C,(I[0]-E[0])/C]};c(m(gm,0),e?40:70,l=>{let E=b(l),I=v(l),C=w(E[0]);return[xt(E[0]+I[0]*C,E[1]+I[1]*C,0),p]},.0175,.03,{r:.006,h:l=>[.0175+.002*Ht(0,tn(l-.5)*2-.93)/.07,w(b(l)[0])]});for(let l of[1,-1])c(m(gm,l>0?1:2),9,E=>{let I=l>0?1:0,C=E*5.9+.05,S=cr(I,C);return[xt(S[0]-l*(.04-.006*E),S[2]+.012*(1-E),0),p]},.023,.016,{r:.004,shade:E=>f(E.x,E.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((y,x)=>{let b=df(y);c(m(mm,x),e?18:30,w=>{let v=w*2-1,l=tn(v)*5.88,E=J0(b,l,ua+.0085);if(l<.9){let I=J0(b,.9,ua+.0085);E.y=Ht(E.y,I.y)}return E.z*=Z5(v)||1,tn(v)<.02&&(E.z=0),[E,xt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:w=>f(w.x,w.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([y,x],b)=>{let w=v=>-.0585+.078*v*v+.002*ms(b*2.1);c(m(ox,b),e?6:12,v=>{let l=(v*2-1)*x;return[xt(l+.008*ms(b*3),w(l),y*(1-.1*(l/x)**2)),p]},.048,.0065,{r:.0035,shade:(v,l)=>f(v.x,v.y+.03)*(l.y<-.3?.5:1)*(1-.22*Ht(0,(tn(v.z)-.2)/.06))})});for(let y of[1,-1])c(m(mm,y>0?10:11),e?10:18,x=>{let b=(x*2-1)*.74,w=df(b),v=3,l=6;for(let I=0;I<18;I++){let C=(v+l)/2;cr(w,C)[2]<.029?v=C:l=C}let E=J0(w,v,ua+.021);return E.y=.029,E.z*=y,[E,g]},.0125,.0065,{r:.003,shade:x=>f(x.x,x.y)});for(let y of[1,-1]){let x=df(y*_o.x),b=4,w=6;for(let l=0;l<18;l++){let E=(b+w)/2;cr(x,E)[2]<_o.y?b=E:w=E}let v=J0(x,b,ua+.004).z;c(m(vm,y>0?1:0),12,l=>[xt(y*_o.x,_o.y+.003*j0((l-.5)*fi),(l*2-1)*v),xt(1,0,0)],_o.w,_o.t,{r:.006,shade:(l,E)=>(E.y<-.3?.42:1)*(1-.34*Ht(0,(tn(l.z)-.28)/.13))});for(let l of[1,-1]){let E=ui(y*_o.x);c(m(vm,2+(y>0?2:0)+(l>0?1:0)),6,I=>{let C=I*fi/2,S=E[2]-_o.y-.012;return[xt(y*_o.x,_o.y+_o.t+.004+S*(1-j0(C))*.92,l*(v-.004-.07*(1-ms(C))+.01*I)),xt(1,0,0)]},.0095,.009,{r:.003,h:I=>[.0095,.007+.009*ms(I*fi)],shade:()=>.86})}}for(let y of[1,-1]){let x=(b,w,v)=>{let l=b,E=dn(6,l),I=hi(l,5.9),C=Ai(I.x,I.z)||1,S=xt(I.x/C,0,I.z/C);return xt(E[0]+S.x*w,E[2]+v,Ht(.012,E[1]+S.z*w)*y)};c(m(pm,y>0?0:1),e?30:54,b=>{let w=hi(b,5.9),v=Ai(w.x,w.z)||1;return[x(b,-.0145,.0275),xt(w.x/v,.12,y*w.z/v)]},.0295,.0265,{r:.007,shade:(b,w)=>{let v=w.z*y<-.3;return w.y<-.4?.5:v?.74:1}}),c(m(nx,y>0?0:1),e?30:54,b=>{let w=hi(b,5.8),v=Ai(w.x,w.z)||1;return[x(b,.0065,-.0165),xt(0,1,0).addScaledVector(xt(w.x/v,0,y*w.z/v),-.12)]},.0125,.0085,{r:.006,shade:(b,w)=>w.y<-.4?.72:1})}for(let[y,x,b]of[[1,.945,1.225],[-1,.93,1.262]]){let w=e?5:9,v=e?4:8,l=C=>Ht(.003,ui(y*C)[1]-.03),E=(C,S)=>ui(y*C)[2]+.03+.008*(1-S*S),I=[];for(let C=0;C<=w;C++){let S=x+(b-x)*C/w,M=[];for(let Q=0;Q<=v;Q++){let z=Q/v*2-1,T=C===0?.035*(1-z*z):.035*(1-z*z)*(1-C/w)**2;M.push(o(d(xt(y*(S+T),E(S,z),z*l(S))),d(xt(0,1,.06*z).normalize(),1),[y*(S+T),z*l(S),0,m(xm,y>0?0:1)],[l(S),1,1.3,1-.3*Ht(0,tn(z)-.72)/.28]))}I.push(M)}for(let C=0;C<w;C++)for(let S=0;S<v;S++)u(I[C][S],I[C][S+1],I[C+1][S+1],I[C+1][S],y<0);c(m(xm,y>0?2:3),e?6:12,C=>{let S=C*2-1;return[xt(y*(x+.035*(1-S*S)),E(x,S)-.01,S*(l(x)+.006)),g]},.0125,.007,{r:.004,shade:(C,S)=>S.y<-.3?.5:.95})}for(let y of[1,-1]){let b=ui(.15),w=b[2]+.054,v=y*(b[1]-.016);c(m(pm,y>0?2:3),4,E=>[xt(.15+(E-.5)*.17,w+.0045,v),p],.023,.0085,{r:.005});let l=E=>{let I=(E-.5)*1.36*fi;return xt(.15+.024*ms(I)*(1+.1*tn(E-.5)*2),w+.052-.03*j0(I),v)};c(m(ym,0),e?9:16,E=>[l(E),p],.0052,.0046,{r:.0044}),c(m(ym,1),2,E=>[xt(.15,w+.008+.016*E,v),p],.0064,.0064,{r:.006})}return t()}var bm=`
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
`;var yt={c:{value:new Z(0,.02,0)},axis:{value:new Te(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Bm(e,o={value:.02}){yt.level=o,e.then(n=>{yt.c.value.set(n.center[0],.02,n.center[1]);let t=0,a=[1,0];for(let r of n.polygon)for(let i of n.polygon){let A=i[0]-r[0],d=i[1]-r[1],u=A*A+d*d;u>t&&(t=u,a=[A,d])}yt.axis.value.set(a[0],a[1]).normalize(),yt.ready=!0}).catch(()=>{})}var gs=e=>2*Math.PI/e;function Im(e,o=yt.level.value){yt.heave.value=o-.02+.02*Math.sin(e*gs(4.3))+.008*Math.sin(e*gs(3.1)+1.3),yt.roll.value=.021*Math.sin(e*gs(4.7)+.7)+.009*Math.sin(e*gs(3.3)),yt.pitch.value=.012*Math.sin(e*gs(3.9)+2)+.005*Math.sin(e*gs(5)+.4)}function Cm(e,o,n){o.updateWorldMatrix(!0,!1);let t=n&&Am(o),a={value:o.matrixWorld.clone().invert()},r=e.onBeforeCompile;e.onBeforeCompile=i=>{r&&r.call(e,i),Object.assign(i.uniforms,{uBoatC:yt.c,uBoatAxis:yt.axis,uBoatHeave:yt.heave,uBoatRoll:yt.roll,uBoatPitch:yt.pitch,uBoatInv:a}),t&&Object.assign(i.uniforms,{uEye:{value:t.eye},uSag:{value:t.sag},uTie:{value:t.tie}}),n||(i.uniforms.uBoatSea=yt.level);let A=t?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";i.vertexShader=A+(t?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${t?um:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),i.fragmentShader=A+(n?"":Ta+bm)+i.fragmentShader.replace("#include <opaque_fragment>",(t?dm:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(t?"mooring":n?"rope":"hull-v482")}var{sin:lr,cos:X0,PI:lx,abs:mi,min:Sm,max:Mm}=Math,Hn=(e,o,n)=>new Z(e,o,n),mf=lx*2,Ar={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Nn={t:.335,w:.083,y:[.118,.283]},fr={t:.372,w:.078,y:[.34,.418]},Nr={r:.086,top:.876,foot:-1.25},da={r:.097,top:.868,tie:.735},pf={s:.092,t:.052,foot:-1.15},Vo={s:.128,w:.04,y:[.04,.116],t:.7},Qm=200,gf=150,vf=100,fx=()=>{let e=[],[o,n]=Ar.s,t=29,a=o,r=Array.from({length:t},(d,u)=>.15+.062*Cr(u+3)),i=Array.from({length:t-1},(d,u)=>.007+.01*Cr(u+71)),A=(n-o-i.reduce((d,u)=>d+u,0))/r.reduce((d,u)=>d+u,0);return r.forEach((d,u)=>{e.push({s:a+d*A/2,w:d*A/2,k:u}),a+=d*A+(i[u]||0)}),e};function Rm(e=!1){let{piece:o,bolt:n,put:t,index:a,mesh:r}=ka(Hn(1,1,1),e,Qm),[i,A]=mt.centre,[d,u]=mt.axis,m=Hn(d,0,u),f=Hn(-u,0,d),s=Hn(0,1,0),h=(x,b,w)=>Hn(i+d*x-u*b,w,A+u*x+d*b),c=1;for(let x of[-1,1])o(c++,h(Ar.s[0]+.035,x*Nn.t,(Nn.y[0]+Nn.y[1])/2),h(Ar.s[1]-.04,x*Nn.t,(Nn.y[0]+Nn.y[1])/2),s,(Nn.y[1]-Nn.y[0])/2,Nn.w,{rows:14,r:.012,dark:(b,w)=>b>.02?.62:w*x>0?.8:.92});c=10;for(let{s:x,w:b,k:w}of fx()){let v=I=>Cr(w*7+I)-.5,l=Ar.top-Ar.thick/2+.004*v(1),E=Ar.t;o(c++,h(x+.006*v(2),-E+.02*v(3),l+.003*v(4)),h(x-.006*v(2),E+.02*v(5),l-.003*v(4)),m,b,Ar.thick/2,{rows:9,r:.009,dark:(I,C,S,M)=>mi(S)>E-.014?.5:(mi(M)>.5?.5:1)*(C>0?.55:1)*(1-.3*Mm(0,Sm(1,(mi(S)-.25)/.05)))})}c=50;for(let x of[-1,1]){let b=x<0?.42:-.36,w=(fr.y[0]+fr.y[1])/2;for(let[v,l]of[[Ar.s[0]-.012,b-.004],[b+.004,Ar.s[1]+.012]]){let E=Cr(c*3)-.5;o(c++,h(v,x*fr.t+.006*E,w),h(l,x*fr.t-.006*E,w+.003*E),f,fr.w,(fr.y[1]-fr.y[0])/2,{rows:16,r:.013,dark:(C,S)=>S>.01?.66:1});let I=Math.round((l-v)/.85);for(let C=0;C<I;C++)n(h(v+(l-v)*(C+.5)/I+.05*(Cr(c*5+C)-.5),x*fr.t,fr.y[1]-6e-4),s,c*9+C-450)}}c=60;for(let x of[-1,1])for(let b of[-1,1])o(c++,h(x*mt.end[0],b*mt.end[1],pf.foot),h(x*mt.end[0],b*mt.end[1],Nn.y[0]+.004),m,pf.s,pf.t,{rows:6,r:.012,dark:(w,v,l)=>l>.52?.62:1});for(let x of[-1,1])o(c++,h(x*Vo.s,-Vo.t-.012*x,(Vo.y[0]+Vo.y[1])/2),h(x*Vo.s,Vo.t-.01*x,(Vo.y[0]+Vo.y[1])/2),m,Vo.w,(Vo.y[1]-Vo.y[0])/2,{rows:9,r:.01,dark:(b,w,v)=>mi(v)<.44?.52:1});let p=60;for(let x of[-1,1])for(let b of[-1,1])n(h(x*(Vo.s+Vo.w-4e-4),b*mt.middle,.078),m.clone().multiplyScalar(x),p++);c=vf;let g=[[.01,-.006],[-.008,.01]];[-1,1].forEach((x,b)=>o(c++,h(0,x*mt.middle,Nr.foot),h(g[b][0],x*mt.middle+g[b][1],Nr.top-.02*b),m,Nr.r,Nr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(w,v,l)=>{let E=(Nr.foot+Nr.top)/2+l;return E<.42&&E>.1&&v*x<0?.74:1}}));let[B,y]=mt.mooring;o(c++,h(B,y,Nr.foot),h(B-.004,y+.006,da.top),m,da.r,da.r,{round:!0,taper:.03,rows:14,r:.016,dark:(x,b,w)=>{let v=(Nr.foot+da.top)/2+w;return mi(v-da.tie+.03)<.075?.66:1}});{let b=e?40:76,w=e?5:8,v=da.r*.985+.0135*.82,l=2.62,E=Math.atan2(.48-y,2.645-B),I=[],C=0,S=null,M=null;for(let T=0;T<=b;T++){let R=T/b,D=E-R*l*mf,k=Hn(B+X0(D)*(v+.004*lr(R*40)),y+lr(D)*(v+.004*lr(R*40)),da.tie-.003-R*l*.0135*1.92+.004*lr(D*2+1));I.push(k)}{let T=I[b],R=E-l*mf,D=Hn(X0(R),lr(R),0),k=Hn(lr(R),-X0(R),0);for(let _=1;_<=10;_++){let G=_/10;I.push(T.clone().addScaledVector(D,.016*lr(G*2.4)).addScaledVector(k,.04*lr(G*1.6)).add(Hn(0,0,-.19*G*(.45+.55*G))))}}let Q=[];I.forEach((T,R)=>{let D=h(T.x,T.y,T.z),k=I[Sm(R+1,I.length-1)],_=I[Mm(R-1,0)],G=h(k.x,k.y,k.z).sub(h(_.x,_.y,_.z)).normalize(),H=Hn(0,0,0);M=(M||s.clone()).addScaledVector(G,-(M||s).dot(G)).normalize(),H.crossVectors(G,M),S&&(C+=D.distanceTo(S)),S=D;let F=R===I.length-1,P=R>I.length-3?1.22:1;for(let L=0;L<w;L++){let O=L/w*mf,U=M.clone().multiplyScalar(X0(O)).addScaledVector(H,lr(O));Q.push(t(D.clone().addScaledVector(U,.0135*(F?.55:P)),U,[C,O,0,gf],[.0135,.0135,1,R<b?.86:1]))}});for(let T=0;T+1<I.length;T++)for(let R=0;R<w;R++){let D=Q[T*w+R],k=Q[T*w+(R+1)%w],_=Q[(T+1)*w+R],G=Q[(T+1)*w+(R+1)%w];a.push(D,k,_,k,G,_)}let z=(I.length-1)*w;for(let T=1;T+1<w;T++)a.push(Q[z],Q[z+T+1],Q[z+T])}return r()}var Ax=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${Qm-.5}){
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
`;function km(e,o){let n=e.onBeforeCompile;e.onBeforeCompile=t=>{n.call(e,t),t.uniforms.uPierSea=o,t.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),t.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+fl+Ta+Ax+t.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v701"}function Tm(e,o){let{geometry:n}=e,{position:t,normal:a}=n.attributes;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements;if(Math.abs(r[1])+Math.abs(r[9])+Math.abs(r[4])+Math.abs(r[6])>.001||r[5]<=0)return;let i=1.538,A=.31,d=i+A,u=0;for(let m=0;m<t.count;m++){let f=t.getY(m)*r[5]+r[13];if(f>d||f<i-.002)continue;let s=t.getX(m)*r[0]+t.getZ(m)*r[8]+r[12],h=t.getX(m)*r[2]+t.getZ(m)*r[10]+r[14],c=i-o(s,h)+.045;if(!(c<=0||c>.61)){if(t.setY(m,t.getY(m)-c*(d-f)/(A*r[5])),a){let p=a.getX(m),g=a.getY(m)/(1+c/A),B=a.getZ(m),y=1/Math.max(1e-4,Math.sqrt(p*p+g*g+B*B));a.setXYZ(m,p*y,g*y,B*y)}u++}}return u&&(t.needsUpdate=!0,a&&(a.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function Dm(e,o,n,t,a,r){let i=e.position,A=e._root3q,d=t.elements,u=i.array,m=A.array;if(!(u instanceof Int16Array&&i.normalized&&m instanceof Int16Array))return()=>null;let f=i.isInterleavedBufferAttribute?i.data.stride:i.itemSize,s=i.offset||0,h=n.x/32767,c=n.y/32767,p=n.z/32767,g=d[0]/32767,B=d[5]/32767,y=d[10]/32767,x=a<=2.04?[2.04]:[1,4,8];function b(w,v,l,E,I,C,S){for(let M=w;M<v;M++){let Q=o[M],z=o[M+1];if(Q===z)continue;let T=m[Q*4+3]*(8/32767);if(!T)continue;let R=d[12]+m[Q*4]*g,D=d[13]+m[Q*4+1]*B,k=d[14]+m[Q*4+2]*y,_=(m[4*Q]+32768>>11)*32+(m[4*Q+2]+32768>>11),G=l[_];if(!G){G=new Float64Array(2+x.length*4);for(let ee=0;ee<G.length;ee+=2)G[ee]=1/0,G[ee+1]=-1/0;l[_]=G,G.number=E.push(G)-1}S[M-w]=G.number,I[0]=Math.min(I[0],R),I[2]=Math.min(I[2],k),C[0]=Math.max(C[0],R),C[2]=Math.max(C[2],k);let H=0,F=0,P=0,L=0,O=0,U=0;for(let ee=Q*f+s,q=z*f+s;ee<q;ee+=f){let N=u[ee],W=u[ee+2];H=Math.min(H,N),F=Math.max(F,N),P=Math.min(P,W),L=Math.max(L,W);let oe=u[ee+1];O=Math.min(O,oe),U=Math.max(U,oe)}let V=c*Math.min(1,T);G[0]=Math.min(G[0],D+O*V),G[1]=Math.max(G[1],D+U*V);for(let ee=0;ee<x.length;ee++){let q=Math.min(T,x[ee]),N=2+ee*4;G[N]=Math.min(G[N],R+H*h*q),G[N+1]=Math.max(G[N+1],R+F*h*q),G[N+2]=Math.min(G[N+2],k+P*p*q),G[N+3]=Math.max(G[N+3],k+L*p*q)}}}return(w,v)=>{let l=[],E=x.map(()=>[]),I=[1/0,0,1/0],C=[-1/0,0,-1/0],S=new Uint16Array(v-w);b(w,v,[],l,I,C,S);for(let M of l)for(let Q=0;Q<x.length;Q++){let z=new lt,T=2+Q*4;z.min.set(M[T]-.39,M[0]-.19,M[T+2]-.39),z.max.set(M[T+1]+.39,M[1]+.02,M[T+3]+.39),E[Q].push(z)}return{min:I,max:C,groups:E,knobs:r,tileOf:S}}}var zm={path_shale:.08,path_grass:.07,rod_fittings:.08},pi=[],xf=new $t;function _m(e){return pi.length=0,e.traverse(o=>{o.isMesh&&zm[o.name]&&pi.push(o)}),pi}function ux(e,o,n){let t=e.geometry;return t.boundingSphere||t.computeBoundingSphere(),xf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),xf.center.distanceTo(o)-xf.radius>zm[e.name]*n}function Lm(e,o,n,t=()=>null,a=()=>[],r=null,i=()=>null,A=()=>null){let d=new je,u=new co,m=[],f=new je,s=new co,h=new Z,c=new Te,p=0,g=[];function B(E,I,C,S){let M=g[p-1]||={at:new je().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return I&&M.look&&M.at.equals(E)&&M.block===C&&M.bank===S&&(!C||C.solid)||(M.n++,M.at.copy(E),M.look=I,M.block=C,M.bank=S),M.n}let y=r0(new je);function x(){for(;m.length;)m.pop().isolaOccluded=!1}function b(E,I=!1){if(r)for(let C of r.bodies)C.mesh.isolaRanges=!I&&E>0&&C.shown?.[E-1]||null;for(let C of o)C.mesh.isolaRanges=E>0&&C.runs?.[E-1]?.live?C.runs[E-1]:null}let w=e.onBeforeRender,v=e.onAfterShadows,l=e.onAfterRender;return e.onBeforeRender=function(E,I,C){w.apply(this,arguments),p++;let S=n.bladeView!==!1&&!n.lodRangeOff&&C.isPerspectiveCamera&&!C.isArrayCamera;S&&u.setFromProjectionMatrix(d.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse));let M=S&&n.houseHides!==!1?t(C):null,Q=S&&n.bankHides!==!1?A(C):null,z=Q?M?{hides:k=>Q.hides(k)||M.hides(k)}:Q:M,T=S&&r?i(C):null,R=B(d,S,M,Q);for(let k of o){let{mesh:_,c:G,width:H}=k;if(!G.cells)continue;let F=(k.runs||=[])[p-1]||={starts:new Int32Array(G.cells.first.length),counts:new Int32Array(G.cells.first.length),count:0,live:!1};if(F.live=!n.lodRangeOff,!F.live||!_.visible||_.isolaOccluded)continue;let P=G.cells.groups[H];(F.sight!==R||F.boxes!==P||F.culled!==_.frustumCulled||!LA(F.pass,k.pass))&&(FA(k,P,S&&_.frustumCulled?u:null,_.frustumCulled?z:null,F),F.sight=R,F.boxes=P,F.culled=_.frustumCulled,F.pass=k.pass),!F.count&&S&&_.frustumCulled&&(_.isolaOccluded=!0,m.push(_))}let D=null;if(r)for(let k of r.bodies){let{mesh:_}=k,G=k.shown||=[];S&&k.frame&&k.frame!==D&&(D=k.frame,s.setFromProjectionMatrix(f.copy(k.frame).invert().premultiply(d)),E?.getDrawingBufferSize&&n.roomLevels!==!1?(h.setFromMatrixPosition(C.matrixWorld).applyMatrix4(k.frame),h.grain=NA.px/(.5*C.projectionMatrix.elements[5]*E.getDrawingBufferSize(c).y)):h.grain=0),S&&_.userData.early&&_.visible&&_.onBeforeRender(E,I,C);let H=S&&n.bodyRuns!==!1&&_.visible&&!_.isolaOccluded?r.pass(k,p-1,k.frame?s:u,k.indoors?T:k.house&&M?.solid?n.houseSelf===!1?null:M.self||null:M,k.frame?h:null,T||M&&!M.solid?0:R):null;G[p-1]=H,H&&!H.count&&(_.isolaOccluded=!0,m.push(_))}if(S&&pi.length&&E?.getDrawingBufferSize&&n.faint!==!1){h.setFromMatrixPosition(C.matrixWorld);let k=.5*Math.abs(C.projectionMatrix.elements[5])*(E.getRenderTarget()?.height||E.getDrawingBufferSize(c).y);for(let _ of pi)_.visible&&!_.isolaOccluded&&ux(_,h,k)&&(_.isolaOccluded=!0,m.push(_))}if(M?.solid)for(let{mesh:k,drift:_}of a())k.visible&&!k.isolaOccluded&&k.geometry.boundingBox&&M.hides(y.local(k,_))&&(k.isolaOccluded=!0,m.push(k));b(p,!0)},e.onAfterShadows=function(){x(),b(p),v&&v.apply(this,arguments)},e.onAfterRender=function(){l&&l.apply(this,arguments),p=Math.max(0,p-1),b(p)},()=>{x(),p=0,b(0)}}function $0(e){let o=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||o.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==n))return e;let t=o.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),a=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),r=a.length-1,i=new(n>65535?Uint32Array:Uint16Array)(n),A=[],d=(u,m)=>{for(let{bytes:f,size:s}of t)for(let h=0,c=u*s,p=m*s;h<s;h++)if(f[c+h]!==f[p+h])return!1;return!0};for(let u=0;u<n;u++){let m=2166136261;for(let{bytes:s,size:h}of t)for(let c=u*h,p=c+h;c<p;c++)m=Math.imul(m^s[c],16777619);let f=(m^m>>>15)&r;for(;a[f]>=0&&!d(u,A[a[f]]);)f=f+1&r;a[f]<0&&(a[f]=A.length,A.push(u)),i[u]=a[f]}if(A.length>n*.9)return e;for(let[u,m]of o){let f=new m.array.constructor(A.length*m.itemSize);A.forEach((s,h)=>f.set(m.array.subarray(s*m.itemSize,(s+1)*m.itemSize),h*m.itemSize)),e.setAttribute(u,new Ie(f,m.itemSize,m.normalized))}return e.setIndex(new Ie(i,1)),e}var gi=-3.52,Fm=.812,Z0=.28,dx=.015,{abs:hx,floor:Hm,max:mx,min:Nm,round:Pm}=Math;function px(e){let o=vt.x[0]+.12,n=vt.x[1]-.12,t=Nm(gi-vt.z[0],vt.z[1]-gi)-.12,a=Pm((n-o)/Z0),r=Pm((t-.06)/Z0),i=new Z,A=[],d=[],u=[0,1].map(()=>new Float32Array((a+1)*(r+1)).fill(1/0));for(let[m,f]of e)for(let s=0;s<m.count;s++){i.fromBufferAttribute(m,s).applyMatrix4(f);let h=hx(i.z-gi),c=Hm((i.x-o)/Z0),p=Hm((h-.06)/Z0),g=i.y+Fm*h,B=u[i.z>gi?1:0];for(let y of[c,c+1])for(let x of[p,p+1])y>=0&&y<=a&&x>=0&&x<=r&&(B[x*(a+1)+y]=Nm(B[x*(a+1)+y],g))}return u.forEach((m,f)=>{let s=A.length/3,h=0;for(let c of m)c<1/0&&(h=mx(h,c));if(h)for(let c=0;c<=r;c++)for(let p=0;p<=a;p++){let g=m[c*(a+1)+p],B=.06+(t-.06)*c/r;if(A.push(o+(n-o)*p/a,(g<1/0?g:h-.25)-Fm*B-dx,gi+(f?B:-B)),p&&c){let y=s+c*(a+1)+p;d.push(y,y-1,y-a-1,y-1,y-a-2,y-a-1)}}}),{pos:A,index:d}}function Gm(e,o,n){let t=new je().copy(n.matrixWorld).invert(),a=[];e.traverse(u=>{let m=u.material?.name,f=u.isMesh&&u.geometry.attributes.position;f&&(m===o.materials.roofPaint1||m===o.materials.roofPaint2)&&(f.array||f.data?.array)&&(u.updateWorldMatrix(!0,!1),a.push([f,t.clone().multiply(u.matrixWorld)]))});let{pos:r,index:i}=px(a);if(!i.length)return null;let A=new et;A.setAttribute("position",new Ye(r,3)),A.setAttribute("normal",new Ye(r.map((u,m)=>m%3===1?1:0),3)),A.setIndex(i);let d=new Re(A,new Ft({color:3809557,side:nt}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,n.add(d),d}var gx=({planes:e},{min:o,max:n})=>!!e&&e.every(({normal:{x:t,y:a,z:r},constant:i})=>t*(t>0?o.x:n.x)+a*(a>0?o.y:n.y)+r*(r>0?o.z:n.z)+i>=1e-6),yf=128,qm=2400,Om=2;function vx(e,o=qm){let n=e.geometry,t=n?.attributes.position,a=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(a)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&t&&!t.isGLBufferAttribute&&(t.isInterleavedBufferAttribute?t.data.array:t.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:t.count)>=o*3)}var xx=new je;function Wm(e,o,n,t=e.geometry.attributes.position,a=null){let r=(a?xx.multiplyMatrices(a,e.matrixWorld):e.matrixWorld).elements,i=o?o.length:t.count,A=t.isInterleavedBufferAttribute?t.data.array:t.array,d=t.isInterleavedBufferAttribute?t.data.stride:t.itemSize,u=t.offset||0,m=t.normalized?A instanceof Int16Array?1/32767:A instanceof Uint16Array?1/65535:A instanceof Int8Array?1/127:1/255:1,f=[];for(let s=0;s<i;s+=yf*3){let h=new lt,{min:c,max:p}=h;for(let g=s,B=Math.min(i,s+yf*3);g<B;g++){let y=(o?o[g]:g)*d+u,x=A[y]*m,b=A[y+1]*m,w=A[y+2]*m,v=r[0]*x+r[4]*b+r[8]*w+r[12],l=r[1]*x+r[5]*b+r[9]*w+r[13],E=r[2]*x+r[6]*b+r[10]*w+r[14];v<c.x&&(c.x=v),v>p.x&&(p.x=v),l<c.y&&(c.y=l),l>p.y&&(p.y=l),E<c.z&&(c.z=E),E>p.z&&(p.z=E)}f.push(h.expandByScalar(n))}return f}function Vm(){let e=[],o=new WeakSet,n=[],t={};function a(f,s=.02,h=!1){if(o.has(f)||!vx(f,h||f.userData.houseWarp?1:qm))return null;o.add(f),f.updateWorldMatrix(!0,!1);let c=f.geometry,p=new Map,g=f.matrixWorld.clone(),B=h?.isMatrix4?n.find(x=>x.equals(h))||n[n.push(h.clone())-1]:null;for(let x of new Set([c.index,f.userData.lod?.near,f.userData.lod?.far,...(f.userData.lod?.fine||[]).map(b=>b.index)])){if(x===void 0||x&&!x.array)continue;let b=Wm(f,x?x.array:null,s,void 0,B),w=new lt;for(let v of b)w.union(v),B&&(v.room=!0,v.slack=Math.max(0,s-.02));p.set(x||t,{boxes:b,all:w,bytes:x?x.array.BYTES_PER_ELEMENT:1,count:x?x.count:c.attributes.position.count})}let y={mesh:f,g:c,at:g,levels:p,runs:[],stray:s,indoors:!!h,frame:B,house:!!f.userData.houseWarp,own:f.onBeforeRender!==Qa.prototype.onBeforeRender&&!f.userData.early,most:Math.max(...[...p.values()].map(x=>x.boxes.length))};return e.push(y),y}function r(f,s=null){let h=e.find(B=>B.mesh===f),c=f.userData.lod,p=f.geometry.attributes.position;if(!h||!c||!h.at.equals(f.matrixWorld))return;let g=s?{array:s,itemSize:3,count:s.length/3}:p;if(g.isInterleavedBufferAttribute?g.data.array:g.array){for(let B of[c.near,c.far,...(c.fine||[]).map(y=>y.index)])if(B?.array&&!h.levels.has(B)){let y=Wm(f,B.array,h.stray,g,h.frame),x=new lt;for(let b of y)x.union(b),h.frame&&(b.room=!0,b.slack=Math.max(0,h.stray-.02));h.levels.set(B,{boxes:y,all:x,bytes:B.array.BYTES_PER_ELEMENT,count:B.count}),y.length>h.most&&(h.most=y.length,h.runs.length=0)}}}function i(f,s,{whole:h,ranges:c,boxes:p,levels:g},B){let y=e.find(w=>w.mesh===f);if(!y||!y.frame||y.own||!y.levels.has(f.geometry.index))return!1;let x=[],b=new lt;for(let w=0;w<p.length;w+=6){let v=new lt;v.min.fromArray(p,w),v.max.fromArray(p,w+3),v.expandByScalar(y.stray),v.room=!0,v.slack=Math.max(0,y.stray-.02),x.push(v),b.union(v)}return y.levels.set(s,{boxes:x,all:b,bytes:s.array.BYTES_PER_ELEMENT,count:h,ranges:c,levels:g,errors:B}),x.length>y.most&&(y.most=x.length,y.runs.length=0),f.geometry.setIndex(s),f.geometry.setDrawRange(0,h),!0}let A={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(f,s,h,c,p=null,g=0){let{mesh:B,g:y,at:x}=f,b=B.geometry===y?f.levels.get(y.index||t):null;if(!b||!B.frustumCulled||!x.equals(B.matrixWorld))return null;let{count:w}=b,v=f.runs[s]||={starts:new Int32Array(f.most),counts:new Int32Array(f.most),count:0,drawn:0},l=Math.max(0,y.drawRange.start),E=Math.min(w,l+y.drawRange.count),I=p?p.grain:0;return g&&v.sight===g&&v.level===b&&v.block===c&&v.grain===I&&v.from===l&&v.upto===E?v.said:(v.sight=g,v.level=b,v.block=c,v.grain=I,v.from=l,v.upto=E,v.said=u(f,b,v,h,c,p,l,E))}function u(f,s,h,c,p,g,B,y){let{boxes:x,bytes:b}=s;if(h.count=h.drawn=0,!c.intersectsBox(s.all))return h;let w=gx(c,s.all);if(p?.apart?.(s.all)&&(p=null),f.own)return x.some(C=>(w||c.intersectsBox(C))&&!(p&&p.hides(C)))?null:A;if(s.ranges){let{ranges:C,levels:S,errors:M}=s,Q=0,z=-1;for(let T=0;T<x.length;T++){let R=x[T];if(!(w||c.intersectsBox(R))||p&&p.hides(R))continue;let D=0;if(g){let G=Math.max(R.min.x-g.x,0,g.x-R.max.x),H=Math.max(R.min.y-g.y,0,g.y-R.max.y),F=Math.max(R.min.z-g.z,0,g.z-R.max.z),P=Math.sqrt(G*G+H*H+F*F)*g.grain;for(;D<M.length&&M[D]<=P;)D++}let k=C[(T*S+D)*2],_=C[(T*S+D)*2+1];_&&(k===z?h.counts[Q-1]+=_:(h.starts[Q]=k*b,h.counts[Q++]=_),z=k+_,h.drawn+=_)}return h.count=Q,h}let v=yf*3,l=0,E=-Om-2,I=0;for(let C=Math.floor(B/v),S=Math.min(x.length,Math.ceil(y/v));C<S;C++){if(!(w||c.intersectsBox(x[C]))||p&&p.hides(x[C]))continue;let M=Math.max(B,C*v),Q=Math.min(y,(C+1)*v);l&&C-E<=Om+1?h.counts[l-1]+=Q-I:(h.starts[l]=M*b,h.counts[l++]=Q-M),E=C,I=Q}h.count=l;for(let C=0;C<l;C++)h.drawn+=h.counts[C];return h}return{add:a,boxesNow:f=>e.find(h=>h.mesh===f&&!h.frame)?.levels.get(f.geometry.index||t)?.boxes||null,has:f=>e.some(s=>s.mesh===f),levelsOf:r,graded:i,pass:d,bodies:e}}var Um={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function vi(e,o){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Um[e.name])return Um[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===o.materials.pier||n==="WEB_island_mat"?.15:0}var{abs:ec,atan2:tc,ceil:Km,cos:wf,floor:xi,max:yi,min:yx,PI:Ef,sin:bf,sqrt:Ym}=Math,oc=(e,o)=>Ym(e*e+o*o),Ko=300,vs=.5,wx=84,Pr=Km(wx/vs),Ex=.06,bx=.1,Bf=.06,Bx=0;function jm(e,o=.02){let{N:n,x0:t,z0:a,cw:r,ch:i,h:A}=e,d=new Float32Array(Ko*Pr),u=new Float32Array(Ko),m=NaN,f=0,s=0,h=0,c=2*Ef/Ko,p=0,g=!0,B=0,y=new Float64Array(n*n).fill(-9);for(let C=0;C<n-1;C++)for(let S=0;S<n-1;S++){let M=C*n+S;y[M]=yx(A[M],A[M+1],A[M+n],A[M+n+1])}let x=new Float64Array(Pr),b=new Float64Array(Pr),w=new Int32Array(Ko);function v(C){w[C]=B;let S=n-1,M=o+Ex,Q=wf(h+C*c),z=bf(h+C*c),T=-1/0,R=g,D=0;for(let k=0,_=C*Pr;k<Pr;k++,_++){let G=x[k],H=xi((m+Q*G-t)/r-.5),F=xi((s+z*G-a)/i-.5),P=H<0||F<0||H>=S||F>=S?-9:y[F*n+H];if(P<M)T=-1/0,R=!1;else{let L=(P-bx-f)/b[k];L>T&&(T=L),R&&(D=b[k])}d[_]=T}u[C]=D}function l(C){if(!(C.y<o-.2))return!1;if(ec(C.x-m)+ec(C.y-f)+ec(C.z-s)<Bf)return!0;m=C.x,f=C.y,s=C.z,B=++Bx;let S=t+n*r,M=a+n*i;if(p=xi(oc(yi(t-m,0,m-S),yi(a-s,0,s-M))/vs)*vs,g=p<4,h=-Ef,c=2*Ef/Ko,!g){let Q=tc((a+M)/2-s,(t+S)/2-m),z=wf(Q),T=bf(Q),R=0;for(let D of[t-m,S-m])for(let k of[a-s,M-s])R=yi(R,ec(tc(z*k-T*D,z*D+T*k)));h=Q-R,c=2*R/(Ko-1)}for(let Q=0;Q<Pr;Q++)x[Q]=p+(Q+.5)*vs,b[Q]=p+(Q+1)*vs;return!0}function E(C){return C.bank>>1!==B&&(C.bank=B*2+(I(C)?1:0)),(C.bank&1)===1}function I({min:C,max:S}){let M=yi(C.x-m,0,m-S.x),Q=yi(C.z-s,0,s-S.z),z=oc(M,Q)-Bf,T=xi((z-p)/vs)-2;if(T<0||T>=Pr)return!1;let R=(C.x+S.x)/2-m,D=(C.z+S.z)/2-s,k=tc(D,R),_=oc(S.x-C.x,S.z-C.z)/2,G=oc(R,D);if(G<2*_)return!1;let H=_/Ym(G*G-_*_),F=G+_,P=(S.y-f+Bf)/z,L=g?k-h:tc(bf(k-h-c*Ko/2),wf(k-h-c*Ko/2))+c*Ko/2,O=xi((L-H)/c)-1,U=Km((L+H)/c)+1;if(!g&&(O<0||U>=Ko))return!1;for(let V=O;V<=U;V++){let ee=(V%Ko+Ko)%Ko;if(w[ee]!==B&&v(ee),!(d[ee*Pr+T]>P)||u[ee]&&F>u[ee]-1)return!1}return!0}return{from:l,hides:E}}var Jm=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],Ix=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],Cx=[7,4,9,9,4,11,4,0,11,11,0,13],nc=[Jm,Ix,Cx];function Xm(e,o){let n=0,t=e.length*16;for(;n<t;){let a=n+t>>1;e[a>>4]>o?t=a:n=a+1}return n*3}function $m(e,o,n){let t=e.index.array,a=t.length/48;if(!a||a>65536||!Number.isInteger(a))return null;let r=new Uint32Array(a),i=new Float32Array(a);for(let s=0;s<a;s++){let h=s*48,c=t[h];for(let g=1;g<48;g++)if(t[h+g]!==c+Jm[g])return null;let p=Math.min(4095,Math.max(0,o(c)*4096|0));r[s]=p<<16|s}r.sort();for(let s=0;s<a;s++)i[s]=o(t[(r[s]&65535)*48]);let A=Xm(i,n),d=A/48,u=[],m=0;for(let s of nc)u.push(m),m+=d*s.length;let f=new t.constructor(m);for(let s=0;s<d;s++){let h=t[(r[s]&65535)*48];nc.forEach((c,p)=>{for(let g=0;g<c.length;g++)f[u[p]+s*c.length+g]=h+c[g]})}return e.setIndex(new e.index.constructor(f,1)),{split:A,seeds:i,at:u}}function If(e,{split:o,seeds:n,at:t},a,r,i){let A=Xm(n,a)/48,d=i?2:Math.min(2,Math.floor(r)),u=nc[d].length,m=d<2&&A*48===o?Math.floor(A*(r-d)):0;e.setDrawRange(t[d]+m*u,(A-m)*u+(m?m*nc[d+1].length:0))}function Zm(e,o){let n=e.index.array,t=n.length/3,a=new Float32Array(t);for(let m=0;m<t;m++)a[m]=o(n[m*3]);let r=4096,i=new Uint32Array(r+1),A=m=>Math.min(r-1,Math.max(0,m*r|0));for(let m=0;m<t;m++)i[A(a[m])+1]++;for(let m=0;m<r;m++)i[m+1]+=i[m];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(t);for(let m=0;m<t;m++){let f=i[A(a[m])]++;d[f*3]=n[m*3],d[f*3+1]=n[m*3+1],d[f*3+2]=n[m*3+2],u[f]=a[m]}return e.setIndex(new Ie(d,1)),u}var ep=(e,o)=>{let n=0,t=e.length;for(;n<t;){let a=n+t>>1;e[a]>o?t=a:n=a+1}return n*3},xs=(e,o,n)=>{let t=Math.min(Math.max((n-e)/(o-e),0),1);return t*t*(3-2*t)};function tp({keep:e=.76,mirrorKeep:o=.76,scale:n=1,mirrorScale:t=1,far:a=null}){let r={uLeafKeep:{value:e},uLeafScale:{value:n}},i=null,A=null,d=e,u=n,m=null,f=0;function s(p,g,B=!1){let y=p.geometry.index.count;if(m=B?$m(p.geometry,g,e):null,A=m?null:Zm(p.geometry,g),i=p,h(d,u),m){let x=null,b=p.geometry;p.onBeforeShadow=()=>{x={...b.drawRange},If(b,m,d,1,!0)},p.onAfterShadow=()=>{x&&b.setDrawRange(x.start,x.count),x=null}}console.info(`leaf cards: ${y/3} triangles sorted by seed; the main pass draws ${(p.geometry.drawRange.count/y*100).toFixed(0)} %`)}function h(p,g,B=!1){r.uLeafKeep.value=p,r.uLeafScale.value=g,m?If(i.geometry,m,p,f,B):i&&i.geometry.setDrawRange(0,ep(A,p))}function c(p,g=0){if(f=a?xs(10,17,p)+xs(18,30,p):xs(Math.max(10,.017*g),Math.max(18,.034*g),p)+xs(Math.max(28,.049*g),Math.max(52,.096*g),p),a){let B=xs(a.from,a.to,p);d=e+(a.keep-e)*B,u=Math.min(Math.sqrt(.76/d),n)}return d}return{uniforms:r,attach:s,update:c,main:()=>h(d,u),mirror:()=>h(Math.min(o,d*(o/e)),a?u:t,!0),keep:e}}function op({near:e=1,far:o=.3,from:n=40,to:t=90}){let a=[];function r(A,d){let u=Zm(A.geometry,d);A.geometry.computeBoundingSphere(),a.push({o:A,seeds:u})}function i(A){for(let{o:d,seeds:u}of a){let m=d.geometry.boundingSphere.center.clone().applyMatrix4(d.matrixWorld),f=Math.hypot(A.position.x-m.x,A.position.z-m.z)-d.geometry.boundingSphere.radius*d.getWorldScale(new Z).x;d.geometry.setDrawRange(0,ep(u,e+(o-e)*xs(n,t,f)))}}return{attach:r,update:i}}var np=!1;function ur(e){np||(np=!0,to({type:"error",message:e}));let o=document.getElementById("loading");o||(o=document.createElement("div"),o.id="loading",document.body.appendChild(o)),o.style.opacity=1,o.classList.add("failed"),o.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),o.appendChild(n)}function rp(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function ap(e){addEventListener("error",()=>{rp()&&ur("The island could not load.")}),addEventListener("unhandledrejection",()=>{rp()&&ur("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),ur("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function sp(e,o=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},o)}var _t={uniform:{value:new Z(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1,whole:!1},Sx=_t.step.toFixed(2),Mx=10,rc=8,on=36,hn=12,lp=e=>e!==0&&(e&1)===0,fp=(e,o)=>e?o?Math.max(2,e&-2):e|1:0,Ap=(e,o,n)=>(e===4||e===6)&&o.length===(e-2)*3&&n.startsWith(o.join()+",");function up(e,o,n,t,a,r){if(e.getY(o+n-1)===e.getY(o)&&e.getX(o+n-1)===e.getX(o))return 0;let i=t+Math.min(e.getY(o),e.getY(o+1))*r.y-a;if(!(i>.05&&i<.8))return 0;for(let A=o;A<o+2;A++)e.setY(A,e.getY(A)-(i+.02)/r.y);return i}function dp(e,o,n){let t=a=>Math.max(-32767,Math.min(32767,Math.round(a)));for(let a=0;a<o.length;a++){let r=3*(o[a]+n[a]-2),i=r+3,A=r-6,d=r-3,u=0,m=0;for(let s=0;s<3;s++){let h=e[r+s]+e[i+s]-e[A+s]-e[d+s],c=e[i+s]-e[r+s];u+=h*h/4,m+=c*c}let f=Math.min(.8,.9*Math.sqrt(m)/Math.max(1,Math.sqrt(u)));for(let s=0;s<3;s++){let h=(e[r+s]+e[i+s])/2,c=h+f*(h-(e[A+s]+e[d+s])/2),p=.03*(e[i+s]-e[r+s]);e[r+s]=t(c-p),e[i+s]=t(c+p)}}}var Qx=.27,Rx=.23,Cf=.22;function hp(e,o,n,t){let a=0,r=[0,0,0,0];for(let i=n;i<t;){if(!lp(o[i*4+3])){i++;continue}let A=i*3;i+=rc;let d=0,u=0,m=!1,f=0,s=0,h=0,c=0,p=0,g=0;for(let w=0;w<4;w++){let v=A+w*6,l=e[v+3]-e[v],E=e[v+4]-e[v+1],I=e[v+5]-e[v+2],C=(e[v]+e[v+3])/2,S=(e[v+1]+e[v+4])/2,M=(e[v+2]+e[v+5])/2;r[w]=Math.sqrt(l*l+E*E+I*I),r[w]>u&&(u=r[w]),w&&(d+=Math.sqrt((C-c)**2+(S-p)**2+(M-g)**2),l*f+E*s+I*h<0&&(m=!0)),f=l,s=E,h=I,c=C,p=S,g=M}if(!d||!m&&u<=Qx*d&&r[3]<=Cf*1.6*u)continue;a++;let B=Math.min(1,Rx*d/u),y=0,x=0,b=0;for(let w=0;w<4;w++){let v=A+w*6,l=(e[v+3]-e[v])*y+(e[v+4]-e[v+1])*x+(e[v+5]-e[v+2])*b<0?-1:1,E=l*.5*B*(w===3&&r[3]>Cf*u?Cf*u/r[3]:1);for(let I=0;I<3;I++){let C=(e[v+I]+e[v+I+3])/2,S=E*(e[v+I+3]-e[v+I]);e[v+I]=Math.round(C-S),e[v+I+3]=Math.round(C+S)}y=e[v+3]-e[v],x=e[v+4]-e[v+1],b=e[v+5]-e[v+2]}}return a}function kx(e,o,n,t){let a=n.length/4,r=0,i=f=>{for(let s=0;s<a;)lp(n[s*4+3])?((e[(s+6)*3+1]||e[(s+7)*3+1])&&f(s),s+=rc):s++};i(()=>r++);let A=new Int16Array(r*on),d=new Uint8Array(r*hn),u=new Float32Array(r),m=0;return i(f=>{let s=m*on,h=m*hn;for(let c=f;c<f+rc;c++)A[s++]=e[c*3],A[s++]=e[c*3+1],A[s++]=e[c*3+2],A[s++]=c-f&1?c-f===1?t[f]-32768:0:Math.round(o[c*4+3]*32767/255);for(let c=0;c<4;c++)A[s++]=n[f*4+c];for(let c=f;c<f+rc;c+=2)for(let p=0;p<3;p++)d[h++]=o[c*4+p]+o[c*4+4+p]+1>>1;u[m++]=t[f]/65535}),{count:r,shape:A,tint:d,own:u}}var mp="swA swB swC swD swE swF swG swH".split(" "),pp=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${mp.join(", ")}, swT0, swT1, swT2;
  vec3 swPos, swTint; vec4 _height4; float _phase;
  #define position swPos


  void swardPoint() {
    float t = float(gl_VertexID >> 1) / float(SWARD), u = 1. - t, at = 3. * t, off = distance(cameraPosition.xz, uRootC.xz + uRootH.xz * _root3q.xz), far = sqrt(max(uSward.z, .01)) - ${Sx}, away = smoothstep(.66 * far, far, off);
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
`,gp=`
  #ifdef BLADE_NEAR
  { vec2 off = _root - uSward.xy; bool here = dot(off, off) < uSward.z && mod(floor(_root3q.w * 32767. + .5), 2.) < .5 && uMirror < .5;
    #ifdef SWARD
    here = !here;
    #endif
    if (here) transformed.xyz = vec3(0., -1.0e4, 0.); }
  #endif
`;function Tx(e,o,n,t){let a=s=>{let h=Math.sin(n*917.3+s*78.2)*43758.5;return h-Math.floor(h)},r=1.5*(a(1)-.5),i=Math.cos(r)*(.78+.18*a(2)),A=Math.sin(r)*(.78+.18*a(2)),d=6.2832*a(3),u=.08+.11*a(4),m=.74+.24*a(5);for(let s=o;s<o+32;s+=4){let h=e[s],c=e[s+2];e[s]=i*h+A*c,e[s+1]*=m,e[s+2]=i*c-A*h}e[o+15]=32767;let f=(s,h)=>{e[o+s]=Math.max(-32767,Math.min(32767,e[o+s]+h/t[s-32]))};f(32,u*Math.cos(d)),f(33,-.012),f(34,u*Math.sin(d))}function Dx(e,o,n){let t=.8+.09*(n*13.7%1);for(let a=o;a<o+hn;a++)e[a]=Math.round(e[a]*(a%3===(o+2)%3?Math.min(1,t+.07):t))}var wi=3,mn=12,Yo=1.2,zx=.9,_x=(e,o)=>e*e+o*o<Yo*Yo?0:1+Math.min(mn-1,Math.floor((Math.atan2(o,e)/Math.PI+1)*mn/2)),dr=[2,3],Lx=e=>e<dr[0]?0:e<dr[1]?1:2,ip=(e,o)=>e<0?0:e===0?Yo:e>dr.length?o:dr[e-1],Fx=(e,o,n=Yo)=>[e,e+1].flatMap(t=>{let a=(t*2/mn-1)*Math.PI;return[n*Math.cos(Math.PI/mn),o/Math.cos(Math.PI/mn)].map(r=>[r*Math.cos(a),r*Math.sin(a)])}),Hx=[[-Yo,-Yo],[-Yo,Yo],[Yo,-Yo],[Yo,Yo]],Nx=[],Px=(e,o,n)=>{let t=Nx[e]||=[],a=t.find(i=>i.reach===o&&i.from===n);if(a)return a.at;let r=Fx(e,o,n);return t.push({reach:o,from:n,at:r}),r};function Gx(e,o,n,t,a,r,i,A=Yo){let d=o<0?Hx:Px(o,a,A);for(let u=0;u<e.length;u++){let{normal:m,constant:f}=e[u],s=Math.max(m.y*r,m.y*i)+f+zx,h=!1;for(let c=0;c<4&&!h;c++)h=m.x*(n+d[c][0])+m.z*(t+d[c][1])+s>0;if(!h)return!1}return!0}var cp=(e,o,n,t,a)=>{for(let r=0;r<a;r++)e[o+r]=n[t+r]};function vp(e,o,{pairs:n=10,reach:t=_t.reach,thick:a=!1,points:r=!1,sync:i=!1}={}){_t.reach=t,_t.sync=i;let A=e.getContext(),d=new je,u=new co,m=new Map,f=new Te(1e6,1e6),s=null,h=null,c=0,p=[],g=[],B=[],y,x,b=!0,w=0,v=0,l=[];function E(z){let T=[],R=new Ie(new Float32Array(n*6),3);c=z;for(let k=2;k<n*2;k+=2)T.push(k-2,k-1,k,k-1,k+1,k);y=new Yc(new Int16Array(z*on),on),x=new Yc(new Uint8Array(z*hn),hn);for(let k of[y,x])k.setUsage(Sa);let D=new Z1(T,1);return Array.from({length:mn+1},()=>Array.from({length:dr.length+1},()=>{let k=new Xi;return k.setIndex(D),k.setAttribute("position",R),k.boundingSphere=new $t,I(k,0,0),k}))}function I(z,T,R){let D=T*on,k=T*hn;z.instanceCount=R,z.userData.from=T,z.userData.filled=v,mp.forEach((_,G)=>z.setAttribute(_,new Vn(y,4,D+G*4,!0))),z.setAttribute("_root3q",new Vn(y,4,D+32,!0));for(let _=0;_<3;_++)z.setAttribute("swT"+_,new Vn(x,4,k+_*4,!0))}function C(z){return h||(h=z.clone(),h.onBeforeCompile=z.onBeforeCompile,Object.hasOwn(z,"customProgramCacheKey")&&(h.customProgramCacheKey=z.customProgramCacheKey),h.defines={...z.defines,SWARD:n-1,...r?{SHADE_AT_POINTS:1}:{}},h.name=(z.name||"blade")+" sward",h)}function S(z){let T=z.mesh.geometry,R=T.attributes,D=R.position.count,k=[R.position,R.color,R._root3q,R._phase].map(L=>e.isolaAttributes.get(L)?.buffer);if(k.some(L=>!L))return null;let _=[D*6,D*4,D*8,D*2],G=_.reduce((L,O)=>L+O),H=A.createBuffer(),F=0;A.bindBuffer(A.COPY_WRITE_BUFFER,H),A.bufferData(A.COPY_WRITE_BUFFER,G,A.STREAM_READ),k.forEach((L,O)=>{A.bindBuffer(A.COPY_READ_BUFFER,L),A.copyBufferSubData(A.COPY_READ_BUFFER,A.COPY_WRITE_BUFFER,0,F,_[O]),F+=_[O]}),A.bindBuffer(A.COPY_READ_BUFFER,null),A.bindBuffer(A.COPY_WRITE_BUFFER,null);let P=_t.sync?null:A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),{buffer:H,wait:P,n:D,total:G,seen:w,blades:null}}function M(z){if(z.blades)return!0;if(z.wait){let D=A.clientWaitSync(z.wait,0,0);if(D!==A.ALREADY_SIGNALED&&D!==A.CONDITION_SATISFIED)return!1;A.deleteSync(z.wait)}let T=new ArrayBuffer(z.total),R=z.n;return A.bindBuffer(A.COPY_READ_BUFFER,z.buffer),A.getBufferSubData(A.COPY_READ_BUFFER,0,new Uint8Array(T)),A.bindBuffer(A.COPY_READ_BUFFER,null),A.deleteBuffer(z.buffer),z.buffer=z.wait=null,z.blades=kx(new Int16Array(T,0,R*3),new Uint8Array(T,R*6,R*4),new Int16Array(T,R*10,R*4),new Uint16Array(T,R*18,R)),b=!0,!0}function Q(z,T,R){let D=o.c.value,k=o.h.value,_=[k.x/32767,k.y/32767,k.z/32767],G=_t.reach*_t.reach,H=Math.ceil(_t.reach*3),F=Array.from({length:(mn+1)*H},()=>[]),P=0,L=0;if(R.forEach(({blades:U},V)=>{for(let ee=0;ee<U.count;ee++){let q=ee*on+32,N=D.x+_[0]*U.shape[q]-z,W=D.z+_[2]*U.shape[q+2]-T,oe=N*N+W*W;if(oe>=G)continue;let ne=Math.sqrt(oe);U.own[ee]<=Math.max(n0(Math.max(0,ne-1)),n0(ne),n0(ne+1))+1e-4&&(F[_x(N,W)*H+Math.floor(ne*3)].push(V*65536+ee),P+=a?2:1)}}),P>c){for(let U of l.flat())U.dispose();l=E(Math.ceil(P*1.35)),s.children.forEach((U,V)=>{U.geometry=l[V][0]})}let O=dr.length+1;v++,B=Array((mn+1)*O+1).fill(0),p=Array((mn+1)*O).fill(1e9),g=Array((mn+1)*O).fill(-1e9);for(let U=0;U<F.length;U++){let V=U%H,ee=Math.floor(U/H)*O+Lx((V+.5)/3);(V===0||V===dr[0]*3||V===dr[1]*3)&&(B[ee]=L);for(let q of F[U]){let N=R[q>>>16].blades,W=q&65535,oe=D.y+_[1]*N.shape[W*on+33];oe<p[ee]&&(p[ee]=oe),oe>g[ee]&&(g[ee]=oe);for(let ne=0;ne<=+a;ne++)cp(y.array,L*on,N.shape,W*on,on),cp(x.array,L*hn,N.tint,W*hn,hn),ne&&(Tx(y.array,L*on,N.own[W],_),Dx(x.array,L*hn,N.own[W])),L++}}for(let[U,V]of[[y,on],[x,hn]])U.clearUpdateRanges(),U.addUpdateRange(0,P*V),U.needsUpdate=!0;B[(mn+1)*O]=P,f.set(z,T),b=!1}return{get mesh(){return s},held:m,state:_t,material:C,update(z){let T=_t.uniform.value,R=ln[0];if(!R?.near||!R.mesh.parent)return;if(!s){s=new Vt,s.name="near_sward",s.matrixAutoUpdate=!1,s.matrix.copy(R.mesh.matrix),R.mesh.parent.add(s),l=E(1024);for(let[U]of l){let V=new Re(U,C(R.near));V.name="near_sward",V.renderOrder=-1,V.castShadow=V.frustumCulled=V.matrixAutoUpdate=!1,V.raycast=()=>{},V.layers.set(wi),s.add(V)}s.updateMatrixWorld(!0)}h.clippingPlanes!==R.near.clippingPlanes&&(h.clippingPlanes=R.near.clippingPlanes,h.clipIntersection=R.near.clipIntersection,h.needsUpdate=!0),w++;let{x:D,y:k,z:_}=z.position,G=_t.reach+_t.step,H=[],F=_t.on,P=!1;if(_t.on)for(let U of ln){let{min:V,max:ee}=U.c,q=Math.max(V[0]-D,0,D-ee[0]),N=Math.max(V[1]-k,0,k-ee[1]),W=Math.max(V[2]-_,0,_-ee[2]);if(q*q+N*N+W*W>G*G)continue;P=!0;let oe=m.get(U);if(!oe){if(oe=S(U),!oe){F=!1;continue}m.set(U,oe)}oe.seen=w,M(oe)?H.push(oe):F=!1}let L=Math.hypot(D-f.x,_-f.y);if(F&&P&&(b||L>_t.step)){Q(D,_,H);for(let[U,V]of m)m.size>Mx&&V.seen!==w&&V.blades&&m.delete(U)}let O=_t.on&&P&&Math.hypot(D-f.x,_-f.y)<1.2&&B.at(-1)>0;if(T.set(f.x,f.y,O?_t.reach*_t.reach:-1),s.visible=O,O){z.layers.enable(wi),z.updateMatrixWorld(),u.setFromProjectionMatrix(d.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse));let U=dr.length+1;s.children.forEach((V,ee)=>{let q=-1,N=0;for(let te=0,J=ee*U;te<U;te++,J++)B[J+1]>B[J]&&(_t.whole||Gx(u.planes,ee-1,f.x,f.y,ip(te+1,_t.reach),p[J]-.05,g[J],ip(te,_t.reach)))&&(q<0&&(q=te),N=te);if(V.visible=q>=0,!V.visible)return;let W=l[ee][q],oe=B[ee*U+q],ne=B[ee*U+N+1]-oe;(W.userData.from!==oe||W.userData.filled!==v)&&I(W,oe,ne),W.instanceCount=ne,V.geometry=W})}}}}var ac=8;function xp({groundY:e,every:o=.2,radius:n=.7,fade:t=1.5}){let a=Array.from({length:ac},()=>new Bt(0,0,-1e4,0)),r={uPart:{value:a},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new Bt(1,1,-1,-1)}},i=-1e9,A=NaN,d=NaN,u=()=>{for(let f of a)f.set(0,0,-1e4,0);i=-1e9};function m(f,s){if(r.uPartNow.value=s,Math.hypot(f.x-A,f.z-d)>2.5&&u(),A=f.x,d=f.z,f.y-e(f.x,f.z)>2.6)a[0].w=0;else{if(s-i>o&&a[0].w>0&&Math.hypot(f.x-a[1].x,f.z-a[1].y)>.05){for(let c=ac-1;c>1;c--)a[c].copy(a[c-1]);a[1].set(f.x,f.z,s,1),i=s}a[0].set(f.x,f.z,s,1)}let h=r.uPartBox.value;h.set(1e9,1e9,-1e9,-1e9);for(let c of a)c.w>0&&s-c.z<t&&(h.x=Math.min(h.x,c.x-n),h.y=Math.min(h.y,c.y-n),h.z=Math.max(h.z,c.x+n),h.w=Math.max(h.w,c.y+n))}return{uniforms:r,update:m,clear:u,on:r.uPartOn}}var sc=(e=.7,o=1.5)=>`
uniform vec4 uPart[${ac}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${ac-1}; i++) {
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
`;var Ot=1,cc=2.2,Ox=e=>Math.pow(cc/Math.max(e,cc),1.45),Wx={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[2.4,4],[3.6,4],[5.2,3],[7.5,3],[10.5,2],[15,2]]},yp={desk:1800,phone:1e3},Ux=e=>Wx[e].map(([o,n],t,a)=>{let r=t?a[t-1][0]:0;return{to:o,pairs:n,from:r,blades:Math.ceil(yp[e]*Ox(r))}});function wp(e,o,n,t=320){let a=new Uint16Array(t*t*2),r=Ds.toHalfFloat;for(let A=0,d=0;A<t;A++)for(let u=0;u<t;u++){let m=e.x+(u+.5)/t*e.z,f=e.y+(A+.5)/t*e.w,s=o(m,f);a[d++]=r(s),a[d++]=r(s>-.06?Math.max(-.5,Math.min(1,n(m,f))):-.5)}let i=new jo(a,t,t,Cn,Ho);return i.magFilter=i.minFilter=Ao,i.generateMipmaps=!1,i.needsUpdate=!0,i.name="turf-map",i}var qx=`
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
`,Vx=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Kx=[],ic=[],Yx=(e,o)=>e.d-o.d;function jx(e,o,n,t,a){for(let r=0;r<e.length;r++){let{normal:i,constant:A}=e[r];if(!(i.x*(o+(i.x>0?Ot+.2:-.2))+i.y*(i.y>0?a+.35:t)+i.z*(n+(i.z>0?Ot+.2:-.2))+A>0))return!1}return!0}function Jx(e,o,n,t,a,r){let i=n.at(-1).to,A=Math.floor((e.x-i)/Ot),d=Math.floor((e.x+i)/Ot),u=Math.floor((e.z-i)/Ot),m=Math.floor((e.z+i)/Ot),f=0;for(let s=A;s<=d;s++)for(let h=u;h<=m;h++){let c=s*Ot,p=h*Ot,g=Math.max(c-e.x,0,e.x-c-Ot),B=Math.max(p-e.z,0,e.z-p-Ot);if(g*g+B*B>i*i*1.0001)continue;let y=t(c,p),x=a(c,p);if(x<y)continue;let b=Math.max(y-e.y,0,e.y-x),w=Math.sqrt(g*g+b*b+B*B);if(w>=i||o&&!jx(o,c,p,y,x))continue;let v=Kx[f]||={x:.5,z:.5,d:.5,level:0},l=0;for(;l<n.length&&!(w<n[l].to);)l++;v.x=c,v.z=p,v.d=w,v.level=l,ic[f++]=v}ic.length=f,ic.sort(Yx);for(let s=0;s<f;s++)r(ic[s]);return f}function Ep(e,o,n,t){o.uTurf.value=n;let a=Ux(e),r=new Vt,i=new je,A=new co,d=new Te;r.name="fine_turf";let u=new Tt({side:nt,defines:{SHADE_AT_POINTS:1},vertexShader:zr+ar+v0+sc()+ri+Bh+qx,fragmentShader:Vx,uniforms:{...o,uMost:{value:yp[e]},uReach:{value:a.at(-1).to},uPx:{value:.001}}});u.name="fine turf";let m=n.image.width,f=Ds.fromHalfFloat,s=new Map,h=(v,l)=>Math.round(v/Ot)*4096+Math.round(l/Ot);{let v=n.image.data;for(let l=0;l<m;l++)for(let E=0;E<m;E++){let I=(l*m+E)*2,C=f(v[I]);if(f(v[I+1])<=0||C<.05)continue;let S=t.x+(E+.5)/m*t.z,M=t.y+(l+.5)/m*t.w,Q=h(Math.floor(S/Ot)*Ot,Math.floor(M/Ot)*Ot),z=s.get(Q);z?(z[0]=Math.min(z[0],C),z[1]=Math.max(z[1],C)):s.set(Q,[C,C])}}let c=(v,l)=>s.get(h(v,l))?.[0]??1,p=(v,l)=>s.get(h(v,l))?.[1]??0,g=a.map(v=>{let l=new Xi,E=[],I=[],C=Math.ceil(Math.PI*((v.to/Ot+1.5)**2-Math.max(0,v.from/Ot-1)**2));for(let Q=0;Q<v.pairs;Q++){let z=Q/(v.pairs-1);E.push(z,-1,0,z,1,0),Q&&(I.push(Q*2-2,Q*2-1,Q*2),Q<v.pairs-1&&I.push(Q*2-1,Q*2+1,Q*2))}l.setAttribute("position",new Ye(E,3)),l.setIndex(I);let S=new aA(new Float32Array(C*4),4,!1,v.blades);S.setUsage(Sa),l.setAttribute("aSquare",S),l.instanceCount=0;let M=new Re(l,u);return M.name="fine_turf",M.frustumCulled=M.castShadow=M.matrixAutoUpdate=!1,M.raycast=()=>{},M.renderOrder=-1,M.layers.set(wi),r.add(M),{m:M,g:l,squares:S,most:C,count:0,blades:v.blades}}),B=()=>{for(let v of g)v.m.visible=v.count>0,v.g.instanceCount=v.count*v.blades,v.count&&(v.squares.clearUpdateRanges(),v.squares.addUpdateRange(0,v.count*4),v.squares.needsUpdate=!0)},y=({x:v,z:l,level:E})=>{let I=g[E];if(I.count>=I.most)return;let C=Math.sin(v*12.9898+l*78.233)*43758.5453,S=I.squares.array,M=I.count++*4;S[M]=v,S[M+1]=l,S[M+2]=C-Math.floor(C),S[M+3]=I.blades},x=new Map,b=(v,l)=>{let E=h(v,l),I=x.get(E);return I||x.set(E,I=new lt(new Z(v-.15,c(v,l)-.05,l-.15),new Z(v+Ot+.15,p(v,l)+.5,l+Ot+.15))),I},w={group:r,levels:a,material:u,on:!0,squares:0,update(v,l){if(r.visible=w.on&&v.position.y<24,!!r.visible){v.layers.enable(wi),v.updateMatrixWorld(),A.setFromProjectionMatrix(i.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse)),l.getDrawingBufferSize(d),u.uniforms.uPx.value=2/(v.projectionMatrix.elements[5]*d.y);for(let E of g)E.count=0;w.squares=Jx(v.position,A.planes,a,c,p,y),B()}},cut(v){if(!(!v||!r.visible)){w.squares=0;for(let l of g){let E=l.squares.array,I=0;for(let C=0;C<l.count;C++){let S=C*4;v.hides(b(E[S],E[S+1]))||(I!==C&&E.copyWithin(I*4,S,S+4),I++)}l.count=I,w.squares+=I}B()}}};return w}var Xx=2.823529411764706,$x=2,Zx=130,Sf=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function bp(e,o,n=0,t=65536){let{nb:a,cnt:r,pat:i,root:A,phase:d,pos:u,hf:m,col:f}=e,s=new Uint32Array(a+1),h=new Map,c=new Map;for(let w=0;w<a;w++)s[w+1]=s[w]+r[w];let p=w=>i[w]*16+r[w],g=(w,v)=>(w+512)*1024+v+512,B=w=>[A[w*3]*1,A[w*3+2]*.68];for(let w=0;w<a;w++)if(d[w]<o){let[v,l]=B(w),E=g(Math.floor(v/256),Math.floor(l/256)),I=h.get(E);I||h.set(E,I=[]),I.push(w),I=c.get(p(w)),I||c.set(p(w),I=[]),I.push(w)}let y=new Float32Array(a);for(let w=0;w<a;w++)if(d[w]<o){let v=255;for(let l=s[w];l<s[w+1];l++)v=Math.min(v,m[l*4]);y[w]=v*Xx}let x=(w,v,l)=>{let E=A[w*3+1]*.033,I=Math.floor(v/256),C=Math.floor(l/256),S=0,M=0;for(let Q=I-1;Q<=I+1;Q++)for(let z=C-1;z<=C+1;z++)for(let T of h.get(g(Q,z))||[]){if(y[T]>600)continue;let R=A[T*3]*1-v,D=A[T*3+2]*.68-l,k=1/(R*R+D*D+900);S+=k*(A[T*3+1]*.033-y[T]),M+=k}return M?E-S/M:0},b=0;for(let w=0;w<a;w++){if(d[w]<o||d[w]>=t)continue;let[v,l]=B(w),E=Sf(n+w),I=Sf(n+w+1540483477),C=E*6.283185307179586,S=380+380*I,M=v+S*Math.cos(C),Q=l+S*Math.sin(C),z=p(w),T=-1,R=1/0,D=Math.floor(M/256),k=Math.floor(Q/256),_=x(w,v,l);if(_>Zx)continue;for(let U=0;U<=3&&(U-1)*256<R;U++)for(let V=D-U;V<=D+U;V++)for(let ee=k-U;ee<=k+U;ee++)if(Math.max(Math.abs(V-D),Math.abs(ee-k))===U)for(let q of h.get(g(V,ee))||[]){if(p(q)!==z)continue;let N=Math.hypot(A[q*3]*1-M,A[q*3+2]*.68-Q)+$x*Math.abs(y[q]-_);N<R&&(R=N,T=q)}if(T<0){let U=c.get(z);if(!U)continue;T=U[Math.floor(I*U.length)]}let G=(Sf(n+w+461845907)-.5)*.9,H=Math.cos(G),F=Math.sin(G),P=s[w]*4,L=s[T]*4,O=r[w]*4;for(let U=0;U<O;U+=4){let V=u[L+U],ee=u[L+U+2];u[P+U]=Math.round(H*V+F*ee),u[P+U+1]=u[L+U+1],u[P+U+2]=Math.round(H*ee-F*V),m[P+U]=m[L+U],f[P+U]=f[L+U],f[P+U+1]=f[L+U+1],f[P+U+2]=f[L+U+2]}b++}return b}var kf="ISOLA_meadow_codec",e4=843271497,Qf=11,lc=1<<Qf,Bp=1<<23,fc=64,Rf=fc+88,t4=0,o4=1,n4=11,r4=12,a4=13,s4=14,i4=24,Mp=32,Qp=Mp+128,Rp=Qp+64,kp=Rp+48,Ip=kp+8;var Cp=e=>e>>>1^-(e&1),c4=255/720,Tp=8192,Tf=32768,l4=e=>{let o=Math.imul(e^e>>>16^1013904242,73244475);return o=Math.imul(o^o>>>15,739982445),o^=o>>>14,(o>>>8)%65535};function Ac(e,o,n){e[o]=n-.5,e[o+1]=n+.5}function dc(e,o,n,t){return Math.round((n-(e[o]+e[o+1])*.5)*t)}function uc(e,o,n,t,a){let r=dc(e,o,n,a),i=n-.5-r*t,A=n+.5-r*t,d=i>e[o]?i:e[o],u=A<e[o+1]?A:e[o+1];return d<u?(e[o]=d,e[o+1]=u,!0):(e[o]=i,e[o+1]=A,!1)}var f4=(e,o)=>e>>o&1&&e>>o+1===0;function Mf(e,o,n,t,a,r,i){let A=new Float64Array(2),d=!1;for(let u=0;u<n;u++){if(f4(i,u))continue;if(!d){Ac(A,0,e[(o+u)*4+t]),d=!0;continue}let m=e[(o+u)*4+t],f=dc(A,0,m,r),s=Math.round(f*a+A[0]),h=Math.round(f*a+A[1]);if(m!==s&&(m!==h||h===s)||!uc(A,0,m,a,r))return 0}return 1}function A4(e,o,n){let t=255;for(let r=0;r<n;r++)e[(o+r)*4]<t&&(t=e[(o+r)*4]);let a=0;for(let r=0;r<n;r++)e[(o+r)*4]===t&&(a|=1<<r);return a}function u4(e,o,n,t){let{nb:a,cnt:r,pat:i,root:A}=n,d=0,u=0,m=0;for(let s=0;s<a;s++){let h=r[s]=e.res(t4,8,r[s]);i[s]=e.res(o4+(h<9?h:9),0,i[s]),d=A[s*3]=e.res(n4,d,A[s*3]),u=A[s*3+1]=e.res(r4,u,A[s*3+1]),m=A[s*3+2]=e.res(a4,m,A[s*3+2])}let f=new Uint32Array(a+1);for(let s=0;s<a;s++)f[s+1]=f[s]+r[s];Sp(e,n,t,f,!0),o&&Sp(o,n,t,f,!1)}function Sp(e,o,n,t,a){let{nb:r,cnt:i,pat:A,phase:d,pos:u,hf:m,col:f}=o,s=e.enc,h=n.w,c=n.cw,p=n.cs,g=[n.step[0],n.step[2],n.step[1]],B=g.map(C=>1/C),y=new Float64Array(24),x=new Float64Array(32),b=new Float64Array(6),w=new Float64Array(3),v=[];for(let C of Object.keys(h)){let S=new Float64Array(256);h[C].forEach((M,Q)=>{M&&M.forEach((z,T)=>z.forEach((R,D)=>{S[(Q*4+T)*8+D]=R}))}),v[C]=S}let l=128,E=128,I=128;for(let C=0;C<r;C++){if(d[C]<Tp!==a)continue;let S=t[C],M=i[C],Q=A[C],z=Q===0&&M===8?0:1,T=v[Q],R=c[Q],D=e.res(s4+(M<9?M:9),3,s?A4(m,S,M):0),k=e.res(i4+z,5,s?Mf(u,S,M,0,g[0],B[0],D)|Mf(u,S,M,1,g[1],B[1],D)<<1|Mf(u,S,M,2,g[2],B[2],D)<<2:0),_=0,G=0,H=0,F=!1;for(let O=0;O<M;O++){let U=(S+O)*4,V=D>>O&1,ee=V&&D>>O+1===0,q=Mp+(z*8+(O<7?O:7))*8;if(ee)u[U]=e.res(q+6,-_,u[U]),u[U+2]=e.res(q+6,-H,u[U+2]),u[U+1]=e.res(q+6,-G,u[U+1]);else{if(O===0)w[0]=0,w[1]=0,w[2]=0;else if(T){let ne=y[0],te=y[1],J=y[2],K=O*32;for(let Y=1;Y<O;Y++){let se=x[Y*4],ie=x[Y*4+1],re=x[Y*4+2],fe=T[K+Y-1],Ae=T[K+8+Y-1];ne+=fe*se-Ae*re,J+=fe*re+Ae*se,te+=T[K+16+Y-1]*ie+T[K+24+Y-1]*x[Y*4+3]}w[0]=ne,w[1]=te,w[2]=J}else w[0]=y[(O-1)*3],w[1]=y[(O-1)*3+1],w[2]=y[(O-1)*3+2];for(let ne=0;ne<3;ne++){let te=U+ne;if(F&&k>>ne&1){let J=g[ne],K=e.res(q+3+ne,dc(b,ne*2,w[ne],B[ne]),s?dc(b,ne*2,u[te],B[ne]):0),Y=K*J+b[ne*2],se=K*J+b[ne*2+1],ie=Math.round(Y),re=Math.round(se);if(ie===re)u[te]=ie;else{let fe=(ie+.5-Y)/(se-Y),Ae=fe<0?0:fe>=1?7:Math.floor(fe*8);u[te]=ie+e.res(kp+Ae,0,u[te]-ie)}}else u[te]=e.res(q+ne,Math.round(w[ne]),u[te])}}let N=u[U],W=u[U+1],oe=u[U+2];if(y[O*3]=N,y[O*3+1]=W,y[O*3+2]=oe,O){let ne=N-y[0],te=oe-y[2];x[O*4]=ne,x[O*4+1]=W-y[1],x[O*4+2]=te,x[O*4+3]=Math.sqrt(ne*ne+te*te)}V&&(_+=N,G+=W,H+=oe),!ee&&(F?(k&1&&uc(b,0,N,g[0],B[0]),k&2&&uc(b,2,W,g[1],B[1]),k&4&&uc(b,4,oe,g[2],B[2])):(Ac(b,0,N),Ac(b,2,W),Ac(b,4,oe),F=!0))}let P=-1;for(let O=0;O<M;O++){let U=(S+O)*4,V=D>>O&1,ee=Qp+(z*8+(O<7?O:7))*4,q;if(V&&P>=0)q=e.res(ee,P,m[U]);else{let N=-1,W=-1;for(let ne=O-1;ne>=0;ne--){let te=m[(S+ne)*4];if(te>0&&te<255){N=ne;break}W<0&&(W=ne)}let oe=N>=0?1:2;if(N<0&&(N=W),N>=0){let ne=Math.round(m[(S+N)*4]+c4*(y[O*3+1]-y[N*3+1]));ne=ne<0?0:ne>255?255:ne,q=e.res(ee+oe,ne,m[U])}else q=e.res(ee+3,0,m[U])}m[U]=q,V&&P<0&&(P=q)}let L=S*4;for(let O=0;O<M;O++){let U=(S+O)*4,V=z*8+(O<7?O:7),ee=Rp+V*3,q=R&&R[O],N,W,oe;if(O===0)N=E,W=l,oe=I;else if(q){let se=f[L],ie=f[L+1],re=f[L+2],fe=q[0],Ae=q[1],we=q[2];W=se+fe[O-1],N=ie+Ae[O-1],oe=re+we[O-1];for(let Ee=1;Ee<O;Ee++){let ve=L+Ee*4;W+=fe[Ee-1]*(f[ve]-se),N+=Ae[Ee-1]*(f[ve+1]-ie),oe+=we[Ee-1]*(f[ve+2]-re)}}else W=f[U-4],N=f[U-3],oe=f[U-2];let ne=e.res(ee+1,Math.round(N),f[U+1]),te=ne-N,J=p[V],K=e.res(ee,Math.round(W+J[0]*te),f[U]),Y=e.res(ee+2,Math.round(oe+J[1]*te),f[U+2]);f[U]=K,f[U+1]=ne,f[U+2]=Y,O===0&&(l=K,E=ne,I=Y)}}}function Dp(e){let o=0,n=()=>{let i=0,A=0,d;do d=e[o++],i+=(d&127)*2**A,A+=7;while(d&128);return i},t=new Uint32Array(Ip*Rf),a=new Uint8Array(Ip*lc),r=n();for(let i=0;i<r;i++){let A=n(),d=n(),u=0,m=0;for(let f=0;f<d;f++){u+=n();let s=n();t[A*Rf+u]=s|m<<16,a.fill(u,A*lc+m,A*lc+m+s),m+=s}}return{fc:t,lut:a}}var hc=class{constructor(o,n,t){this.enc=!1,this.fc=o.fc,this.lut=o.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=t,this.bp=0,this.acc=0,this.nacc=0}raw(o){for(;this.nacc<o;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<o)-1;return this.acc>>>=o,this.nacc-=o,n}res(o,n){let t=this.x,a=t&lc-1,r=this.lut[o<<Qf|a],i=this.fc[o*Rf+r];if(t=(i&65535)*(t>>>Qf)+a-(i>>>16),t<Bp){let u=this.buf;do t=(t<<8|u[this.p++])>>>0;while(t<Bp)}if(this.x=t,r<fc)return n+Cp(r);let A=r-fc,d=A>>2;return n+Cp(((4|A&3)<<d|this.raw(d))+fc-4)}};function zp(e){let o=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(o.buffer,o.byteOffset,o.byteLength);if(n.getUint32(0,!0)!==e4)throw new Error("meadow codec: not a packed meadow (or an older one)");let t=n.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(o.subarray(8,8+t)));return a.body=8+t,a}function d4(e,o){return{nb:e,nv:o,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(o*4),hf:new Uint8Array(o*4),col:new Uint8Array(o*4)}}function _p(e,o,n,t,a,r=!1){let i=d4(n.nb,n.nv);for(let A=0;A<n.nb;A++)i.phase[A]=l4(n.b0+A);return u4(new hc(e,t.rans,t.bits),a?new hc(e,a.rans,a.bits):null,i,o),r&&!a&&bp(i,Tp,n.b0,r===!0?65536:r),h4(i)}var Lp={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function h4(e){let{nb:o}=e,n=new Int16Array(o*4),t=new Uint16Array(o*2),a=new Uint8Array(o*4),r=new Uint8Array(o*4);for(let i=0;i<o;i++)n[i*4]=e.root[i*3],n[i*4+1]=e.root[i*3+1],n[i*4+2]=e.root[i*3+2],t[i*2]=e.phase[i],a[i*4]=e.cnt[i],r[i*4]=e.pat[i];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:t.buffer,count:a.buffer,pattern:r.buffer}}function Df(e,o,n,t){let a=o instanceof Uint8Array?o:new Uint8Array(o),r=e.body+e.tablesLength+t.a,i={rans:a.subarray(r,r+t.aRans),bits:a.subarray(r+t.aRans,r+t.aRans+t.aBits)},A=null;if(n){let d=n instanceof Uint8Array?n:new Uint8Array(n);A={rans:d.subarray(t.b,t.b+t.bRans),bits:d.subarray(t.b+t.bRans,t.b+t.bRans+t.bBits)}}return{a:i,b:A}}function zf(e,o){return(o instanceof Uint8Array?o:new Uint8Array(o)).subarray(e.body,e.body+e.tablesLength)}function m4(e){let o={},n=[];for(let[t,[a,r,i]]of Object.entries(Lp)){let A=a*r,d=i==="b",u=new Uint8Array((d?e.nb:e.nv)*A);n.push({name:t,dst:u,stride:A,blade:d}),o[t]=u.buffer}return{views:o,put(t,a){let r=e.segments[t];for(let{name:i,dst:A,stride:d,blade:u}of n)A.set(new Uint8Array(a[i]),(u?r.b0:r.v0)*d)}}}var Fp=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function p4(e,o,{workerUrl:n,workers:t=4,twins:a=!1}={}){let r=zp(e),i=r.segments,A=Math.min(i.length,t),d=m4(r),u=async()=>{let f=Dp(zf(r,e));for(let[s,h]of i.entries()){await new Promise(g=>setTimeout(g,0));let{a:c,b:p}=Df(r,e,o,h);d.put(s,_p(f,r.params,h,c,p,a))}return{header:r,views:d.views}};if(!n||A<1||typeof Worker>"u")return u();let m=[];try{await new Promise((f,s)=>{let h=0,c=0,p=g=>{if(h>=i.length)return;let B=h++,{a:y,b:x}=Df(r,e,o,i[B]),b={i:B,seg:i[B],params:r.params,twins:a,a:Fp(y),b:Fp(x)};g.tables||(b.tables=zf(r,e).slice(),g.tables=!0),g.postMessage(b,[b.a.rans.buffer,b.a.bits.buffer,...b.b?[b.b.rans.buffer,b.b.bits.buffer]:[],...b.tables?[b.tables.buffer]:[]])};for(let g=0;g<A;g++){let B=new Worker(n,{type:"module"});B.onmessage=({data:y})=>{if(y.error){s(new Error("meadow worker: "+y.error));return}try{d.put(y.i,y.views)}catch(x){s(x);return}++c===i.length?f():p(B)},B.onerror=y=>s(y.error||new Error("meadow worker: "+(y.message||"failed to start"))),m.push(B),p(B)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),u()}finally{for(let f of m)f.terminate()}return{header:r,views:d.views}}var mc=class{constructor(o,n){this.name=kf,this.parser=o,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(o){let n=this.parser.json.bufferViews[o].extensions?.[kf];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(t=>{let a=performance.now();return p4(t,this.opts.rest,this.opts).then(r=>(this.ms=performance.now()-a,r))})),this.decoded.then(t=>t.views[n.stream])):null}};async function Hp(e,o,n,t){let a=new Uint32Array(e.count+1),r=new Uint16Array(e.count),i=0;for(let A=0;A<e.count;A++){A&&!(A&16383)&&await t();let d=e.getX(A);a[A+1]=a[A]+d,r[A]=Math.round(o.getX(A)*65535),(!n||r[A]<32768||r[A]===65535)&&(i+=d)}return{fileStart:a,bph:r,capacity:i}}async function Np(e,o,n,t,a=!1){let r=e.position,i=e.color,A=e._height4;if(Object.keys(e).length!==3||!r?.normalized||!i?.normalized||!A?.normalized||r.itemSize!==3||i.itemSize!==3||A.itemSize!==4||r.data?.stride!==4||i.data?.stride!==4||r.offset||i.offset||A.isInterleavedBufferAttribute||r.count!==i.count||r.count!==A.count||!(r.array instanceof Int16Array&&i.array instanceof Uint8Array&&A.array instanceof Uint8Array))return null;let d=r.array,u=i.array,m=A.array,f=o.length-1,s=o[f],h=a||s===r.count,c=h?d:new Int16Array(3*s),p=h?u:new Uint8Array(4*s);function g(B,y){let x=3*o[B],b=4*o[B];for(let w=B;w<y;w++){let v=4*o[w+1];for(let l=4*n[w];b<v;l+=4)c[x++]=d[l],c[x++]=d[l+1],c[x++]=d[l+2],p[b++]=u[l],p[b++]=u[l+1],p[b++]=u[l+2],p[b++]=m[l]}}for(let B=0;B<f;B+=8192)B&&await t(),g(B,Math.min(B+8192,f));return{position:new Ie(c.subarray(0,3*s),3,!0),paint(B,y,x){let b=new rA(p.subarray(4*y,4*x),4);B.setAttribute("color",new Vn(b,3,0,!0)),B.setAttribute("_height4",new Vn(b,1,3,!0))}}}var g4=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let o=this.workerCreator();o.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=o}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,o){let n=this.workersResolve[e];if(n&&n(o),this.queue.length){let{resolve:t,msg:a,transfer:r}=this.queue.shift();this.workersResolve[e]=t,this.workers[e].postMessage(a,r)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,o){return new Promise(n=>{let t=this._getIdleWorker();t!==-1?(this._initWorker(t),this.workerStatus|=1<<t,this.workersResolve[t]=n,this.workers[t].postMessage(e,o)):this.queue.push({resolve:n,msg:e,transfer:o})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},v4=0,Pp=2,x4=1,Gp=2,y4=0,w4=1,E4=10,b4=0,Up=9,qp=15,Vp=16,Kp=22,Yp=37,jp=43,Jp=76,Xp=83,$p=97,Zp=100,e2=103,t2=109,o2=165,n2=166,B4=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},Ei=class{constructor(e,o,n,t){this._dataView=new DataView(e.buffer,e.byteOffset+o,n),this._littleEndian=t,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,o=0){let n=this._offset,t=0;for(;this._dataView.getUint8(this._offset)!==o&&t<e;)t++,this._offset++;return t<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,t)}},s8=new Uint8Array([0]),So=[171,75,84,88,32,50,48,187,13,10,26,10];function Op(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function I4(e){let o=new Uint8Array(e.buffer,e.byteOffset,So.length);if(o[0]!==So[0]||o[1]!==So[1]||o[2]!==So[2]||o[3]!==So[3]||o[4]!==So[4]||o[5]!==So[5]||o[6]!==So[6]||o[7]!==So[7]||o[8]!==So[8]||o[9]!==So[9]||o[10]!==So[10]||o[11]!==So[11])throw new Error("Missing KTX 2.0 identifier.");let n=new B4,t=17*Uint32Array.BYTES_PER_ELEMENT,a=new Ei(e,So.length,t,!0);n.vkFormat=a._nextUint32(),n.typeSize=a._nextUint32(),n.pixelWidth=a._nextUint32(),n.pixelHeight=a._nextUint32(),n.pixelDepth=a._nextUint32(),n.layerCount=a._nextUint32(),n.faceCount=a._nextUint32();let r=a._nextUint32();n.supercompressionScheme=a._nextUint32();let i=a._nextUint32(),A=a._nextUint32(),d=a._nextUint32(),u=a._nextUint32(),m=a._nextUint64(),f=a._nextUint64(),s=new Ei(e,So.length+t,3*r*8,!0);for(let D=0;D<r;D++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+s._nextUint64(),s._nextUint64()),uncompressedByteLength:s._nextUint64()});let h=new Ei(e,i,A,!0),c={vendorId:h._skip(4)._nextUint16(),descriptorType:h._nextUint16(),versionNumber:h._nextUint16(),descriptorBlockSize:h._nextUint16(),colorModel:h._nextUint8(),colorPrimaries:h._nextUint8(),transferFunction:h._nextUint8(),flags:h._nextUint8(),texelBlockDimension:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],bytesPlane:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],samples:[]},p=(c.descriptorBlockSize/4-6)/4;for(let D=0;D<p;D++){let k={bitOffset:h._nextUint16(),bitLength:h._nextUint8(),channelType:h._nextUint8(),samplePosition:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&k.channelType?(k.sampleLower=h._nextInt32(),k.sampleUpper=h._nextInt32()):(k.sampleLower=h._nextUint32(),k.sampleUpper=h._nextUint32()),c.samples[D]=k}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(c);let g=new Ei(e,d,u,!0);for(;g._offset<u;){let D=g._nextUint32(),k=g._scan(D),_=Op(k),G=g._scan(D-k.byteLength);n.keyValue[_]=_.match(/^ktx/i)?Op(G):G,g._offset%4&&g._skip(4-g._offset%4)}if(f<=0)return n;let B=new Ei(e,m,f,!0),y=B._nextUint16(),x=B._nextUint16(),b=B._nextUint32(),w=B._nextUint32(),v=B._nextUint32(),l=B._nextUint32(),E=[];for(let D=0;D<r;D++)E.push({imageFlags:B._nextUint32(),rgbSliceByteOffset:B._nextUint32(),rgbSliceByteLength:B._nextUint32(),alphaSliceByteOffset:B._nextUint32(),alphaSliceByteLength:B._nextUint32()});let I=m+B._offset,C=I+b,S=C+w,M=S+v,Q=new Uint8Array(e.buffer,e.byteOffset+I,b),z=new Uint8Array(e.buffer,e.byteOffset+C,w),T=new Uint8Array(e.buffer,e.byteOffset+S,v),R=new Uint8Array(e.buffer,e.byteOffset+M,l);return n.globalData={endpointCount:y,selectorCount:x,imageDescs:E,endpointsData:Q,selectorsData:z,tablesData:T,extendedData:R},n}var _f,hr,Of,Lf={env:{emscripten_notify_memory_growth:function(e){Of=new Uint8Array(hr.exports.memory.buffer)}}},C4=class{init(){return _f||(_f=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Wp).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,Lf)).then(this._init):WebAssembly.instantiate(Buffer.from(Wp,"base64"),Lf).then(this._init),_f)}_init(e){hr=e.instance,Lf.env.emscripten_notify_memory_growth(0)}decode(e,o=0){if(!hr)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,t=hr.exports.malloc(n);Of.set(e,t),o=o||Number(hr.exports.ZSTD_findDecompressedSize(t,n));let a=hr.exports.malloc(o),r=hr.exports.ZSTD_decompress(a,o,t,n),i=Of.slice(a,a+r);return hr.exports.free(t),hr.exports.free(a),i}},Wp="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",Ff=new WeakMap,Hf=0,Nf,ha=class bi extends uA{constructor(o){super(o),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new g4,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(o){return this.transcoderPath=o,this}setWorkerLimit(o){return this.workerPool.setWorkerLimit(o),this}async detectSupportAsync(o){return this.workerConfig={astcSupported:await o.hasFeatureAsync("texture-compression-astc"),etc1Supported:await o.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await o.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await o.hasFeatureAsync("texture-compression-bc"),bptcSupported:await o.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await o.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(o){return o.isWebGPURenderer===!0?this.workerConfig={astcSupported:o.hasFeature("texture-compression-astc"),etc1Supported:o.hasFeature("texture-compression-etc1"),etc2Supported:o.hasFeature("texture-compression-etc2"),dxtSupported:o.hasFeature("texture-compression-bc"),bptcSupported:o.hasFeature("texture-compression-bptc"),pvrtcSupported:o.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:o.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:o.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:o.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:o.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:o.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:o.extensions.has("WEBGL_compressed_texture_pvrtc")||o.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let o=new Ji(this.manager);o.setPath(this.transcoderPath),o.setWithCredentials(this.withCredentials);let n=o.loadAsync("basis_transcoder.js"),t=new Ji(this.manager);t.setPath(this.transcoderPath),t.setResponseType("arraybuffer"),t.setWithCredentials(this.withCredentials);let a=t.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,a]).then(([r,i])=>{let A=bi.BasisWorker.toString(),d=["/* constants */","let _EngineFormat = "+JSON.stringify(bi.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(bi.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(bi.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",A.substring(A.indexOf("{")+1,A.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([d])),this.transcoderBinary=i,this.workerPool.setWorkerCreator(()=>{let u=new Worker(this.workerSourceURL),m=this.transcoderBinary.slice(0);return u.postMessage({type:"init",config:this.workerConfig,transcoderBinary:m},[m]),u})}),Hf>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Hf++}return this.transcoderPending}load(o,n,t,a){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new Ji(this.manager);r.setResponseType("arraybuffer"),r.setWithCredentials(this.withCredentials),r.load(o,i=>{if(Ff.has(i))return Ff.get(i).promise.then(n).catch(a);this._createTexture(i).then(A=>n?n(A):null).catch(a)},t,a)}_createTextureFrom(o,n){let{faces:t,width:a,height:r,format:i,type:A,error:d,dfdFlags:u}=o;if(A==="error")return Promise.reject(d);let m;if(n.faceCount===6)m=new fA(t,i,uo);else{let f=t[0].mipmaps;m=n.layerCount>1?new lA(f,a,r,n.layerCount,i,uo):new Vc(f,a,r,i,uo)}return m.minFilter=t[0].mipmaps.length===1?Ao:Oi,m.magFilter=Ao,m.generateMipmaps=!1,m.needsUpdate=!0,m.colorSpace=r2(n),m.premultiplyAlpha=!!(u&x4),m}async _createTexture(o,n={}){let t=I4(new Uint8Array(o));if(t.vkFormat!==b4)return M4(t);let a=n,r=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:o,taskConfig:a},[o])).then(i=>this._createTextureFrom(i.data,t));return Ff.set(o,{promise:r}),r}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Hf--,this}};ha.BasisFormat={ETC1S:0,UASTC_4x4:1};ha.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};ha.EngineFormat={RGBAFormat:No,RGBA_ASTC_4x4_Format:q1,RGBA_BPTC_Format:V1,RGBA_ETC2_EAC_Format:U1,RGBA_PVRTC_4BPPV1_Format:G1,RGBA_S3TC_DXT5_Format:N1,RGB_ETC1_Format:O1,RGB_ETC2_Format:W1,RGB_PVRTC_4BPPV1_Format:P1,RGBA_S3TC_DXT1_Format:H1};ha.BasisWorker=function(){let e,o,n,t=_EngineFormat,a=_TranscoderFormat,r=_BasisFormat;self.addEventListener("message",function(c){let p=c.data;switch(p.type){case"init":e=p.config,i(p.transcoderBinary);break;case"transcode":o.then(()=>{try{let{faces:g,buffers:B,width:y,height:x,hasAlpha:b,format:w,dfdFlags:v}=A(p.buffer);self.postMessage({type:"transcode",id:p.id,faces:g,width:y,height:x,hasAlpha:b,format:w,dfdFlags:v},B)}catch(g){console.error(g),self.postMessage({type:"error",id:p.id,error:g.message})}});break}});function i(c){o=new Promise(p=>{n={wasmBinary:c,onRuntimeInitialized:p},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function A(c){let p=new n.KTX2File(new Uint8Array(c));function g(){p.close(),p.delete()}if(!p.isValid())throw g(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let B=p.isUASTC()?r.UASTC_4x4:r.ETC1S,y=p.getWidth(),x=p.getHeight(),b=p.getLayers()||1,w=p.getLevels(),v=p.getFaces(),l=p.getHasAlpha(),E=p.getDFDFlags(),{transcoderFormat:I,engineFormat:C}=f(B,y,x,l);if(!y||!x||!w)throw g(),new Error("THREE.KTX2Loader:	Invalid texture");if(!p.startTranscoding())throw g(),new Error("THREE.KTX2Loader: .startTranscoding failed");let S=[],M=[];for(let Q=0;Q<v;Q++){let z=[];for(let T=0;T<w;T++){let R=[],D,k;for(let G=0;G<b;G++){let H=p.getImageLevelInfo(T,G,Q);Q===0&&T===0&&G===0&&(H.origWidth%4!==0||H.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),w>1?(D=H.origWidth,k=H.origHeight):(D=H.width,k=H.height);let F=new Uint8Array(p.getImageTranscodedSizeInBytes(T,G,0,I));if(!p.transcodeImage(F,T,G,Q,I,0,-1,-1))throw g(),new Error("THREE.KTX2Loader: .transcodeImage failed.");R.push(F)}let _=h(R);z.push({data:_,width:D,height:k}),M.push(_.buffer)}S.push({mipmaps:z,width:y,height:x,format:C})}return g(),{faces:S,buffers:M,width:y,height:x,hasAlpha:l,format:C,dfdFlags:E}}let d=[{if:"astcSupported",basisFormat:[r.UASTC_4x4],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[t.RGBA_ASTC_4x4_Format,t.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[r.ETC1S,r.UASTC_4x4],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[t.RGBA_BPTC_Format,t.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[r.ETC1S,r.UASTC_4x4],transcoderFormat:[a.BC1,a.BC3],engineFormat:[t.RGBA_S3TC_DXT1_Format,t.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[r.ETC1S,r.UASTC_4x4],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[t.RGB_ETC2_Format,t.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[r.ETC1S,r.UASTC_4x4],transcoderFormat:[a.ETC1],engineFormat:[t.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[r.ETC1S,r.UASTC_4x4],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[t.RGB_PVRTC_4BPPV1_Format,t.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],u=d.sort(function(c,p){return c.priorityETC1S-p.priorityETC1S}),m=d.sort(function(c,p){return c.priorityUASTC-p.priorityUASTC});function f(c,p,g,B){let y,x,b=c===r.ETC1S?u:m;for(let w=0;w<b.length;w++){let v=b[w];if(e[v.if]&&v.basisFormat.includes(c)&&!(B&&v.transcoderFormat.length<2)&&!(v.needsPowerOfTwo&&!(s(p)&&s(g))))return y=v.transcoderFormat[B?1:0],x=v.engineFormat[B?1:0],{transcoderFormat:y,engineFormat:x}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),y=a.RGBA32,x=t.RGBAFormat,{transcoderFormat:y,engineFormat:x}}function s(c){return c<=2?!0:(c&c-1)===0&&c!==0}function h(c){if(c.length===1)return c[0];let p=0;for(let y=0;y<c.length;y++){let x=c[y];p+=x.byteLength}let g=new Uint8Array(p),B=0;for(let y=0;y<c.length;y++){let x=c[y];g.set(x,B),B+=x.byteLength}return g}};var S4=new Set([No,Cn,Ca]),Pf={[t2]:No,[$p]:No,[Yp]:No,[jp]:No,[e2]:Cn,[Xp]:Cn,[Vp]:Cn,[Kp]:Cn,[Zp]:Ca,[Jp]:Ca,[qp]:Ca,[Up]:Ca,[n2]:Wc,[o2]:Wc},Gf={[t2]:Vr,[$p]:Ho,[Yp]:uo,[jp]:uo,[e2]:Vr,[Xp]:Ho,[Vp]:uo,[Kp]:uo,[Zp]:Vr,[Jp]:Ho,[qp]:uo,[Up]:uo,[n2]:uo,[o2]:uo};async function M4(e){let{vkFormat:o}=e;if(Pf[o]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===Pp&&(Nf||(Nf=new Promise(async r=>{let i=new C4;await i.init(),r(i)})),n=await Nf);let t=[];for(let r=0;r<e.levels.length;r++){let i=Math.max(1,e.pixelWidth>>r),A=Math.max(1,e.pixelHeight>>r),d=e.pixelDepth?Math.max(1,e.pixelDepth>>r):0,u=e.levels[r],m;if(e.supercompressionScheme===v4)m=u.levelData;else if(e.supercompressionScheme===Pp)m=n.decode(u.levelData,u.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;Gf[o]===Vr?f=new Float32Array(m.buffer,m.byteOffset,m.byteLength/Float32Array.BYTES_PER_ELEMENT):Gf[o]===Ho?f=new Uint16Array(m.buffer,m.byteOffset,m.byteLength/Uint16Array.BYTES_PER_ELEMENT):f=m,t.push({data:f,width:i,height:A,depth:d})}let a;if(S4.has(Pf[o]))a=e.pixelDepth===0?new jo(t[0].data,e.pixelWidth,e.pixelHeight):new X1(t[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");a=new Vc(t,e.pixelWidth,e.pixelHeight)}return a.mipmaps=t,a.type=Gf[o],a.format=Pf[o],a.colorSpace=r2(e),a.needsUpdate=!0,Promise.resolve(a)}function r2(e){let o=e.dataFormatDescriptor[0];return o.colorPrimaries===w4?o.transferFunction===Gp?ko:K1:o.colorPrimaries===E4?o.transferFunction===Gp?Y1:j1:o.colorPrimaries===y4?Uc:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${o.colorPrimaries}"`),Uc)}var Gr=e=>+(e/1048576).toFixed(1),pc="isola-visit";function a2(e){let o=e.isInterleavedBufferAttribute?e.data:e;return o.array?o.array.BYTES_PER_ELEMENT:o.userData&&o.userData.bpe||(e.normalized?2:4)}function Q4(e){let o=new Set,n=0,t={};return e.traverse(a=>{if(!a.isMesh||!a.geometry)return;let r=a.geometry,i=0;for(let d of Object.values(r.attributes)){let u=d.isInterleavedBufferAttribute?d.data:d;o.has(u)||(o.add(u),i+=(d.isInterleavedBufferAttribute?u.stride*u.count:d.count*d.itemSize)*a2(d))}r.index&&!o.has(r.index)&&(o.add(r.index),i+=r.index.count*a2(r.index)),n+=i;let A=a.name.replace(/_c\d+(_c\d+)?$/,"")||a.material&&a.material.name||"?";t[A]=(t[A]||0)+i}),{bytes:n,by:t}}function R4(e,o=[]){let n=new Set,t=0,a=[],r=i=>{if(!i||!i.isTexture||i.isRenderTargetTexture||n.has(i)||!i.image)return;n.add(i);let A=i.image,d=A.width||0,u=A.height||0;if(!d||!u)return;let m=d*u*(i.isCompressedTexture?1:4)*(i.generateMipmaps||i.isCompressedTexture&&i.mipmaps&&i.mipmaps.length>1?4/3:1);t+=m,a.push({name:i.name||(A.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:u,mb:Gr(m)})};e.traverse(i=>{let A=i.material?[].concat(i.material):[];for(let d of A){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])r(d[u]);if(d.uniforms)for(let u of Object.values(d.uniforms))r(u&&u.value)}});for(let i of o)r(i);return a.sort((i,A)=>A.mb-i.mb),{bytes:t,list:a}}function s2(e){let{renderer:o,scene:n}=e,t=[],a=!1,r=null;try{let m=localStorage.getItem(pc);(m==="loading"||m==="ready")&&(r="died while "+m),localStorage.setItem(pc,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(pc,"left")}catch{}});let i=null,A=-1e9,d=(m=!0)=>{let f=performance.now();(m||!i||f-A>1e4)&&(i={geo:Q4(n),tex:R4(n,e.extraTextures||[])},A=f);let{geo:s,tex:h}=i,c=(e.targets?e.targets():[]).map(v=>({...v,mb:Gr(v.w*v.h*v.bpp)})),p=+c.reduce((v,l)=>v+l.mb,0).toFixed(1),g=t.slice().sort((v,l)=>v-l),B=g.length?{median:+g[g.length>>1].toFixed(1),p90:+g[Math.floor(g.length*.9)].toFixed(1),n:g.length}:null,y=performance.memory?Gr(performance.memory.usedJSHeapSize):null,x=e.load?e.load():{},b=v=>x[v]===void 0?null:Math.round(x[v]-x.t0),w=o.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+o.getPixelRatio().toFixed(2),canvas:[w.width,w.height],css:[innerWidth,innerHeight],geometryMB:Gr(s.bytes),geometryBy:Object.fromEntries(Object.entries(s.by).sort((v,l)=>l[1]-v[1]).slice(0,12).map(([v,l])=>[v,Gr(l)])),texturesMB:Gr(h.bytes),textures:h.list.slice(0,12),targetsMB:p,targets:c,totalMB:+(Gr(s.bytes)+Gr(h.bytes)+p+(y||0)).toFixed(0),heapMB:y,frame:B,programs:(o.info.programs||[]).length,load:{fetched:b("fetched"),parsed:b("parsed"),meadow:b("meadow"),visited:b("visited"),ready:b("ready"),meadowFetched:b("meadowFetched"),meadowReady:b("meadowReady")},ready:a,lastVisit:r}};window.STATS=()=>d(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let m=()=>{let f=d(!1),s=f.tier||{};u.textContent=[`${f.build}  ${s.memory?"phone tier":"desktop tier"}${s.touch?" touch":""}  dpr ${f.dpr}  ${f.canvas[0]}x${f.canvas[1]}`,`gpu  geo ${f.geometryMB} + tex ${f.texturesMB} + targets ${f.targetsMB}${f.heapMB!=null?" + heap "+f.heapMB:""} = ${f.totalMB} MB`,`frame ${f.frame?f.frame.median+" ms (p90 "+f.frame.p90+")":"-"}  programs ${f.programs}${s.applied&&s.applied.length?"  ladder "+JSON.stringify(s.applied):""}`,`load  fetch ${f.load.fetched}  parse ${f.load.parsed}  build ${f.load.visited}  ready ${f.load.ready} ms  meadow ${f.load.meadowReady} ms`,f.lastVisit?`last visit: ${f.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(m,1e3),setTimeout(m,100)}return{frame(m){m>0&&m<500&&(t.push(m),t.length>240&&t.shift())},ready(){a=!0;try{localStorage.setItem(pc,"ready")}catch{}},snapshot:d}}function i2({camera:e,grid:o,eye:n=1.8,pad:t=1.3}){let a={grid:o,boxes:[],lines:[],trunk:null,eye:n,pad:t};function r(h){let p=h.geometry.attributes.position;h.updateWorldMatrix(!0,!1);let g=new Z,B=new lt().setFromObject(h),y={N:112,x0:B.min.x,z0:B.min.z,cw:(B.max.x-B.min.x)/112,ch:(B.max.z-B.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let x=0;x<p.count;x++){g.fromBufferAttribute(p,x).applyMatrix4(h.matrixWorld);let b=Math.min(111,Math.max(0,Math.floor((g.x-y.x0)/y.cw))),v=Math.min(111,Math.max(0,Math.floor((g.z-y.z0)/y.ch)))*112+b;g.y>y.h[v]&&(y.h[v]=g.y)}for(let x=0;x<6;x++){let b=y.h.slice();for(let w=0;w<112;w++)for(let v=0;v<112;v++){let l=w*112+v;if(b[l]>-1e8)continue;let E=-1e9;for(let[I,C]of[[1,0],[-1,0],[0,1],[0,-1]]){let S=v+I,M=w+C;if(S<0||M<0||S>=112||M>=112)continue;let Q=b[M*112+S];Q>E&&(E=Q)}E>-1e8&&(y.h[l]=E)}}for(let x=0;x<12544;x++)y.h[x]<-1e8&&(y.h[x]=0);a.grid=y}function i(h,c){let p=a.grid;if(!p)return 0;let g=(h-p.x0)/p.cw-.5,B=(c-p.z0)/p.ch-.5;if(g<-1||B<-1||g>p.N||B>p.N)return 0;let y=Math.min(p.N-2,Math.max(0,Math.floor(g))),x=Math.min(p.N-2,Math.max(0,Math.floor(B))),b=Math.min(1,Math.max(0,g-y)),w=Math.min(1,Math.max(0,B-x)),v=p.h,l=p.N,E=v[x*l+y]*(1-b)+v[x*l+y+1]*b,I=v[(x+1)*l+y]*(1-b)+v[(x+1)*l+y+1]*b;return E*(1-w)+I*w}let A=new Z,d=new Z;function u(h,c,p){h.updateWorldMatrix(!0,!1),h.geometry.computeBoundingBox();let g=new Z;h.matrixWorld.decompose(new Z,new Xt,g);let B=h.geometry.boundingBox.clone();B.min.x-=c/g.x,B.max.x+=c/g.x,B.min.y-=c/g.y,B.max.y+=c/g.y,B.min.z-=c/g.z,B.max.z+=c/g.z,a.boxes.push({mat:h.matrixWorld.clone(),inv:h.matrixWorld.clone().invert(),bb:B,tag:p})}function m(h,c){h.updateWorldMatrix(!0,!1);let p=h.geometry.attributes.position,g=new Z,B=[],y=0,x=0,b=-1e9;for(let Q=0;Q<p.count;Q+=Math.max(1,Math.floor(p.count/2e3)))g.fromBufferAttribute(p,Q).applyMatrix4(h.matrixWorld),B.push([g.x,g.z]),y+=g.x,x+=g.z,b=Math.max(b,g.y);y/=B.length,x/=B.length;let w=0,v=0,l=0;for(let[Q,z]of B)w+=(Q-y)**2,v+=(Q-y)*(z-x),l+=(z-x)**2;let E=.5*Math.atan2(2*v,w-l),I=Math.cos(E),C=Math.sin(E),S=1e9,M=-1e9;for(let[Q,z]of B){let T=(Q-y)*I+(z-x)*C;S=Math.min(S,T),M=Math.max(M,T)}a.lines.push({ax:y+I*S,az:x+C*S,bx:y+I*M,bz:x+C*M,r:c,top:b+c})}function f(h,c){let p=h.dot(c);p<0&&h.addScaledVector(c,-p)}function s(h){let c=e.position;for(let B of a.boxes){if(A.copy(c).applyMatrix4(B.inv),!B.bb.containsPoint(A))continue;let y=[A.x-B.bb.min.x,B.bb.max.x-A.x,1/0,B.bb.max.y-A.y,A.z-B.bb.min.z,B.bb.max.z-A.z],x=0;for(let b=1;b<6;b++)y[b]<y[x]&&(x=b);x===0?A.x=B.bb.min.x:x===1?A.x=B.bb.max.x:x===3?A.y=B.bb.max.y:x===4?A.z=B.bb.min.z:A.z=B.bb.max.z,c.copy(A.applyMatrix4(B.mat)),h&&(d.set(x===0?-1:x===1?1:0,x===3?1:0,x===4?-1:x===5?1:0).transformDirection(B.mat),f(h,d))}for(let B of a.lines){if(c.y>B.top)continue;let y=B.bx-B.ax,x=B.bz-B.az,b=y*y+x*x||1,w=Math.min(1,Math.max(0,((c.x-B.ax)*y+(c.z-B.az)*x)/b)),v=c.x-(B.ax+w*y),l=c.z-(B.az+w*x),E=Math.hypot(v,l);if(E<B.r){let I=B.r/Math.max(E,1e-4);c.x=B.ax+w*y+v*I,c.z=B.az+w*x+l*I,h&&E>1e-4&&f(h,d.set(v/E,0,l/E))}}let p=a.trunk;if(p&&c.y<p.top){let B=c.x-p.x,y=c.z-p.z,x=Math.hypot(B,y);if(x<p.r){let b=p.r/Math.max(x,1e-4);c.x=p.x+B*b,c.z=p.z+y*b,h&&x>1e-4&&f(h,d.set(B/x,0,y/x))}}let g=Math.max(1.2,i(c.x,c.z)+a.eye);c.y<g&&(c.y=g,h&&h.y<0&&(h.y=0))}return{COLLIDE:a,groundY:i,registerBox:u,registerLine:m,buildGroundGrid:r,collideCamera:s}}function c2({camera:e,controls:o,canvas:n,hud:t,stickEl:a,turnEl:r,collideCamera:i,fov0:A,touchFirst:d,onHeroKey:u,groundY:m=null,locked:f=()=>!1}){let s=t,h=0,c={on:!0,vel:new Z,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:A};function p(){let k=new Z;e.getWorldDirection(k),c.pitch=Math.asin(kt.clamp(k.y,-1,1)),c.yaw=Math.atan2(-k.x,-k.z),c.roll=0,c.vel.set(0,0,0),c.lookX=c.lookY=0}let g={f:0,r:0},B=!1;function y(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),B=!0,s.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let x=k=>{k.pointerId===c.dragId&&(c.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",k=>{if(!(f()||!c.on||k.button>1)&&(k.pointerType==="touch"&&y(),!c.drag)){c.drag=!0,c.dragId=k.pointerId,c.lastX=k.clientX,c.lastY=k.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(k.pointerId)}catch{}}}),addEventListener("pointermove",k=>{if(f()||!c.on||!c.drag||k.pointerId!==c.dragId)return;let _=k.pointerType==="touch"?.003:.0016,G=H=>Math.max(-150,Math.min(150,H));c.lookX-=G(k.clientX-c.lastX)*_,c.lookY-=G(k.clientY-c.lastY)*_,c.lastX=k.clientX,c.lastY=k.clientY}),addEventListener("pointerup",x),addEventListener("pointercancel",x),n.addEventListener("lostpointercapture",x),n.addEventListener("contextmenu",k=>{k.preventDefault(),c.drag&&x({pointerId:c.dragId})});let b=a.querySelector(".knob"),w={id:-1,cx:0,cy:0,R:40};function v(k){let _=k.clientX-w.cx,G=k.clientY-w.cy,H=Math.hypot(_,G),F=Math.min(H/w.R,1),P=H>0?_/H:0,L=H>0?G/H:0,O=F<.12?0:(F-.12)/.88;g.r=P*O,g.f=-L*O,b.style.transform=`translate(${(P*F*w.R).toFixed(1)}px, ${(L*F*w.R).toFixed(1)}px)`}function l(k){k&&k.pointerId!==w.id||(w.id=-1,g.f=g.r=0,a.classList.remove("live"),b.style.transform="")}a.addEventListener("pointerdown",k=>{if(f()||w.id>=0)return;y();let _=a.getBoundingClientRect();w.cx=_.left+_.width/2,w.cy=_.top+_.height/2,w.id=k.pointerId,a.classList.add("live");try{a.setPointerCapture(k.pointerId)}catch{}v(k),k.preventDefault()}),a.addEventListener("pointermove",k=>{k.pointerId===w.id&&v(k)}),a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("lostpointercapture",l),d&&y();function E(k){if(f())return;let G=k>0&&Math.abs(c.lookX)+Math.abs(c.lookY)<1e-7&&!D()?1:1-Math.exp(-k*14),H=c.lookX*G,F=c.lookY*G;c.lookX-=H,c.lookY-=F,c.yaw+=H,c.pitch=kt.clamp(c.pitch+F,-1.25,1.25);let P=c.yaw,L=c.pitch,O=Math.cos(L),U=c.ground&&c.ground.update(e.position,k),V=!!(U&&U.walk),ee=V?Q.set(-Math.sin(P),0,-Math.cos(P)):Q.set(-Math.sin(P)*O,Math.sin(L),-Math.cos(P)*O),q=z.set(Math.cos(P),0,-Math.sin(P)),N=T.set(0,0,0);S.w&&N.add(ee),S.s&&N.sub(ee),S.d&&N.add(q),S.a&&N.sub(q),(g.f||g.r)&&N.addScaledVector(ee,g.f).addScaledVector(q,g.r);let W=N.lengthSq()>0,oe=m?m(e.position.x,e.position.z):0,ne=oe>.15?1-Math.min(1,Math.max(0,(e.position.y-oe-6)/14)):0,te=U?U.speed:18,J=te+(Math.min(te,9)-te)*ne;if(W){let Y=N.length();N.multiplyScalar(J*Math.min(Y,1)/Y)}let K=W?4:6;if(W&&(h+=k,h>=.65&&s.classList.add("used")),c.vel.lerp(N,1-Math.exp(-k*K)),!W&&c.vel.lengthSq()<1e-4&&c.vel.set(0,0,0),e.position.addScaledVector(c.vel,k),V)c.ground.constrain(e.position,c.vel,k);else{e.position.y<1.2&&(e.position.y=1.2,c.vel.y<0&&(c.vel.y=0));let Y=e.position.x-14.5,se=e.position.z,ie=Math.hypot(Y,se);ie>300&&(e.position.x=14.5+Y*300/ie,e.position.z=se*300/ie)}c.roll=0,e.rotation.set(L,P,0,"YXZ"),V||i(c.vel),o.target.copy(e.position).addScaledVector(ee,60)}let I=new Set(["w","a","s","d"]);function C(k){return k instanceof Element&&!!k.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",k=>{if(f()||k.repeat||k.isComposing||k.metaKey||k.ctrlKey||k.altKey||C(k.target))return;let _=k.key.toLowerCase();if(_==="h"){c.ground?.guiding||u();return}I.has(_)&&(S[_]=!0,s.querySelector(`[data-key="${_}"]`).classList.add("held"),k.preventDefault())}),addEventListener("keyup",k=>{let _=k.key.toLowerCase();I.has(_)&&(S[_]=!1,s.querySelector(`[data-key="${_}"]`).classList.remove("held"))});let S={w:!1,a:!1,s:!1,d:!1};function M(){for(let k in S)S[k]=!1;s.querySelectorAll(".held").forEach(k=>k.classList.remove("held")),c.drag=!1,document.body.classList.remove("dragging"),c.lookX=c.lookY=0,c.vel.set(0,0,0),l()}addEventListener("blur",M),addEventListener("focusin",k=>{C(k.target)&&M()}),addEventListener("visibilitychange",()=>{document.hidden&&M()});let Q=new Z,z=new Z,T=new Z;function R(k){if(f()||!(S.w||S.a||S.s||S.d)||(e.getWorldDirection(Q),Q.y=0,Q.lengthSq()<1e-6))return;Q.normalize(),z.set(-Q.z,0,Q.x);let _=Math.max(o.getDistance(),8)*.2*k;T.set(0,0,0),S.w&&T.addScaledVector(Q,_),S.s&&T.addScaledVector(Q,-_),S.d&&T.addScaledVector(z,_),S.a&&T.addScaledVector(z,-_),e.position.add(T),o.target.add(T);let G=o.target.x-14.5,H=o.target.z,F=Math.hypot(G,H);if(F>260){let P=260/F,L=new Z(G*(P-1),0,H*(P-1));o.target.add(L),e.position.add(L)}}function D(){return S.w||S.a||S.s||S.d||!!(g.f||g.r)||c.drag||c.vel.lengthSq()>1e-4||Math.abs(c.lookX)+Math.abs(c.lookY)>1e-4}return{FLY:c,MOVE:g,KEYS:S,syncFromCamera:p,fly:E,walk:R,releaseMovement:M,enableTouch:y,active:D,get touchActive(){return B}}}function l2({renderer:e,q:o,touchFirst:n,dev:t,knobs:a,mirrorTarget:r,onDprChange:i,light:A=!1,hooks:d={}}){let u=n||o.get("tier")==="phone"||A;u&&(a.shadow=2048),t&&o.get("shadow")&&(a.shadow=+o.get("shadow"));let m=T=>Math.min(T,A?1:u?1.5:2),f=m(devicePixelRatio),s=()=>o.get("dpr")?Math.max(.5,Math.min(+o.get("dpr")||f,f)):f,h=s(),c=u?2e6:42e5,p=T=>{let R=innerWidth*innerHeight*T*T;return R>c?T*Math.sqrt(c/R):T},g={on:!o.has("capture")&&o.get("tier")!=="full"&&!o.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},B=1/0;function y(){e.setDrawingBufferSize(innerWidth,innerHeight,p(h)),i()}function x(T){h=T,y()}let b,w=!1;function v(){clearTimeout(b),w=!1,b=setTimeout(()=>{w=innerWidth>0&&innerHeight>0},100)}function l(){return w?(w=!1,y(),!0):!1}function E(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{f=m(devicePixelRatio),h=Math.min(s(),B),v(),E()},{once:!0})}E();function I(T){let R=[];if(T.dpr!==void 0){if(T.dpr>=h)return null;let D=B;B=T.dpr,x(Math.min(h,B)),R.push(()=>{B=D,x(Math.min(s(),B))})}if(T.mirror){let D=r();if(!D)return null;let k=D.width;D.setSize(T.mirror,T.mirror),R.push(()=>D.setSize(k,k))}if(T.shadow){let D=a.shadow;a.shadow=Math.min(a.shadow||4096,T.shadow),R.push(()=>{a.shadow=D})}if(T.mirrorHalf){let D=a.mirrorHalf;a.mirrorHalf=!0,R.push(()=>{a.mirrorHalf=D})}if(T.shadowHold){let D=a.shadowHold;a.shadowHold=!0,R.push(()=>{a.shadowHold=D})}if(T.kuwHalf&&d.kuwHalf){let D=d.kuwHalf(!0);R.push(()=>d.kuwHalf(D))}if(T.samples!==void 0&&d.samples){let D=d.samples(T.samples);R.push(()=>d.samples(D))}if(T.bladeNear!==void 0&&d.bladeNear){let D=d.bladeNear(T.bladeNear);R.push(()=>d.bladeNear(D))}return g.applied.push(T),console.info("tier: "+JSON.stringify(T)+" (late frames)"),()=>{for(let D of R)D();g.applied.splice(g.applied.lastIndexOf(T),1),console.info("tier: back from "+JSON.stringify(T))}}let C=2e3,S=1e4;function M(T){return T.sort((R,D)=>R-D),T[Math.floor(T.length*.1)]}if(g.on&&typeof requestAnimationFrame=="function"){let T=[],R=0,D=performance.now(),k=_=>{let G=_-D;D=_,G>0&&G<200&&(T.push(G),R+=G),R>=C&&T.length>=30&&(g.period=Math.min(g.period,M(T)),T.length=0,R=0),!g.readyAt&&performance.now()-g.t0<6e4&&requestAnimationFrame(k)};requestAnimationFrame(_=>{D=_,requestAnimationFrame(k)})}function Q(T,R,D=20){if(T>=200||(g.dts.push(T),g.span+=T,g.span<C||g.dts.length<30))return;let k=g.dts;g.dts=[],g.span=0,g.period=Math.min(g.period,M(k));let _=Math.max(1.5*g.period,D),G=0;for(let F of k)F>_&&G++;if(g.late=G/k.length,g.late>.2){if(g.calm=0,R-g.lastDown<4e3&&g.lastStepUp<g.lastDown)return;for(;g.step<g.ladder.length;){let F=g.step++,P=I(g.ladder[F]);if(P){g.undo.push({i:F,undo:P}),g.lastDown=R;break}}return}g.calm=g.late<.02?g.calm+C:0;let H=g.undo[g.undo.length-1];g.calm<S||!H||(g.ups[H.i]||0)>=2||(g.undo.pop(),H.undo(),g.step=H.i,g.ups[H.i]=(g.ups[H.i]||0)+1,g.calm=0,g.lastStepUp=R)}return{memory:u,light:A,TIER:g,get dpr(){return h},fitDpr:p,applyDpr:x,tierApply:I,tierStep:Q,wholeLadder:()=>{for(let T of g.ladder)I(T);g.step=g.ladder.length},requestResize:v,resizeForFrame:l,get resizePending(){return w}}}function Wf(e,o){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(o,n)}function f2(e){let n=new Uint8Array(131072),t=30263;function a(f,s){let h=new Float32Array(f*s);for(let c=0;c<h.length;c++)t=Math.imul(t,1664525)+1013904223>>>0,h[c]=t/4294967296-.5;return(c,p)=>{let g=c*f/256,B=p*s/256,y=Math.floor(g),x=Math.floor(B),b=g-y,w=B-x,v=l=>h[l*f+y]*(1-b)+h[l*f+(y+1)%f]*b;return v(x)*(1-w)+v((x+1)%s)*w}}let r=a(256,256),i=a(108,132),A=a(36,95),d=a(21,18),u=f=>Math.min(255,Math.max(0,Math.round(127.5+255*f)));for(let f=0;f<256;f++)for(let s=0;s<256;s++){let h=2*(f*256+s),c=A(s,f);n[h]=u(.54*r(s,f)+.67*i(s,f)+.38*c),n[h+1]=u(1.08*d(s,f)+.46*c)}let m=new e.DataTexture(n,256,256,e.RGFormat);return m.wrapS=m.wrapT=e.RepeatWrapping,m.minFilter=m.magFilter=e.LinearFilter,m.needsUpdate=!0,m}function A2({renderer:e,samples:o,halfKuwahara:n=!1}){let t=new br(2,2,{minFilter:Ao,magFilter:Ao,colorSpace:ko,samples:o});t.depthTexture=new Vi(2,2),t.depthTexture.type=F1;let a=new Ra,r=new tA(-1,1,1,-1,0,1),i=new Tt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:f2(Ve)},tDiffuse:{value:t.texture},tDepth:{value:t.depthTexture},tBox:{value:null},uRes:{value:new Te(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});a.add(new Re(new Sn(2,2),i));let A=n,d,u;function m(){let C=A?Ao:qn,S={type:Ho,minFilter:C,magFilter:C,depthBuffer:!1,generateMipmaps:!1};d?.dispose(),u?.dispose(),d=new br(2,2,{...S,minFilter:qn,magFilter:qn}),u=new br(2,2,S)}m();let f=new Tt({glslVersion:qc,uniforms:{tA:{value:null},uStep:{value:new Te}},vertexShader:`varying vec2 vUv;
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
      }`}),s=new Tt({glslVersion:qc,uniforms:{tA:{value:null},uStep:{value:new Te}},vertexShader:f.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),h=new Ra,c=new Ra;h.add(new Re(new Sn(2,2),f)),c.add(new Re(new Sn(2,2),s));let p=(()=>{let C=e.getContext();return!!(C.getExtension("EXT_color_buffer_float")||C.getExtension("EXT_color_buffer_half_float"))})();p||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function g(){let C=e.getPixelRatio(),S=Math.floor(innerWidth*C),M=Math.floor(innerHeight*C);t.setSize(S,M);let Q=A?.5:1;d.setSize(Math.ceil(S*Q),Math.ceil(M*Q)),u.setSize(d.width,d.height),i.uniforms.tDepth.value=t.depthTexture,i.uniforms.uRes.value.set(S,M)}g();let B=null,y=C=>{B=C};function x(C,S,M){i.uniforms.uNear.value=S.near,i.uniforms.uFar.value=S.far,e.setRenderTarget(t),e.render(C,S);let Q=B?B(t,S):t.texture;i.uniforms.tDiffuse.value=Q;let z=p&&!M.kuwLoop&&i.uniforms.uRadius.value===4&&i.uniforms.uMix.value>.001;if(z){let D=f.uniforms;D.tA.value=Q,D.uStep.value.set(1/t.width,0),e.setRenderTarget(d),e.render(h,r),s.uniforms.tA.value=d.texture,s.uniforms.uStep.value.set(0,1/d.height),e.setRenderTarget(u),e.render(c,r),i.uniforms.tBox.value=u.texture}let T=i.defines,R=i.uniforms.uCel.value>.001?1:0;(T.FAST!==+z||T.CEL!==R)&&(T.FAST=+z,T.CEL=R,i.needsUpdate=!0),e.setRenderTarget(null),e.render(a,r)}async function b(C,S,M=null,Q=[]){let z=e.getRenderTarget(),T=C.fog;try{e.setRenderTarget(t);let R=M?e.compileAsync(w(M),S,C):e.compileAsync(C,S),D=null;try{C.fog=null,D=Q.length&&e.compileAsync(w(Q),S,C)}finally{C.fog=T}let k=p&&Promise.all([h,c].map(G=>e.compileAsync(G,r)));e.setRenderTarget(null),i.defines.FAST=+p;let _=e.compileAsync(a,r);await Promise.all([R,D,k,_])}finally{e.setRenderTarget(z)}}let w=C=>({traverse:S=>C.forEach(S),traverseVisible(){}});function v(C,S,M){let Q=e.getRenderTarget();try{e.setRenderTarget(t),e.compile(w([C]),M,S)}finally{e.setRenderTarget(Q)}}function l(C){t.samples!==C&&(t.samples=C,t.dispose())}function E(C){A!==!!C&&(A=!!C,m(),g())}return{material:i,resize:g,render:x,setDay:y,prepare:b,prepareOne:v,targets:()=>[{name:"painterly "+t.samples+"x",w:t.width,h:t.height,bpp:8*(t.samples+1)},{name:"kuwahara",w:d.width,h:d.height,bpp:16}],setSamples:l,setKuwaharaHalf:E,get kuwaharaHalf(){return A},get samples(){return t.samples},get target(){return t}}}function gc(e,o,n){let t=Math.max(0,Math.min(1,(n-e)/(o-e)));return t*t*(3-2*t)}function u2(e,o){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let t=Math.max(n.x-o.x,0,o.x-n.x-n.z),a=Math.max(n.y-o.z,0,o.z-n.y-n.w),r=Math.hypot(t,a);return r<=8?1:1-gc(8,32,r)*(1-gc(.06,.16,(o.y-.02)/r))}function d2(e,o,n,t){let a=e?.tex?.image,r=e?.uniforms?.uGroundBox?.value;if(!a?.data||!r||o.y>10||o.y<.5)return n;let{width:i,height:A,data:d}=a,u=(o.x-r.x)*i/r.z-1,m=(o.z-r.y)*A/r.w-1;if(!(u>=-.5&&m>=-.5&&u<i-1&&m<A-1))return n;let f=Math.max(0,u),s=Math.max(0,m),h=Math.floor(f),c=Math.floor(s),p=f-h,g=s-c,B=4*(h+c*i)+3,y=B+4*i,x=d[B]+(d[B+4]-d[B])*p,b=d[y]+(d[y+4]-d[y])*p,w=8-(x+(b-x)*g)*(16/255),v=gc(2.9,6.3,w)*(1-gc(5.5,10,o.y));return n+(Math.min(t?.085:.13,n)-n)*v}var Bi=class e extends Re{constructor(o,n={}){super(o),this.isReflector=!0,this.type="Reflector",this.camera=new Ui;let t=this,a=n.color!==void 0?new tt(n.color):new tt(8355711),r=n.textureWidth||512,i=n.textureHeight||512,A=n.clipBias||0,d=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,m=new qi,f=new Z,s=new Z,h=new Z,c=new je,p=new Z(0,0,-1),g=new Bt,B=new Z,y=new Z,x=new Bt,b=new je,w=new je,v=this.camera,l=new br(r,i,{samples:u,type:Ho}),E=new je;this.projectionInverse=E,n.soft&&(l.texture.generateMipmaps=!0,l.texture.minFilter=Oi,l.depthTexture=new Vi(r,i));let I=new Tt({name:d.name!==void 0?d.name:"unspecified",uniforms:eA.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});I.uniforms.tDiffuse.value=l.texture,I.uniforms.color.value=a,I.uniforms.textureMatrix.value=b,this.material=I,this.onBeforeRender=function(C,S,M){if(t.holdAll&&!t.holdDirection||(s.setFromMatrixPosition(t.matrixWorld),h.setFromMatrixPosition(M.matrixWorld),c.extractRotation(t.matrixWorld),f.set(0,0,1),f.applyMatrix4(c),B.subVectors(s,h),B.dot(f)>0))return;if(B.reflect(f).negate(),B.add(s),c.extractRotation(M.matrixWorld),p.set(0,0,-1),p.applyMatrix4(c),p.add(h),y.subVectors(s,p),y.reflect(f).negate(),y.add(s),v.position.copy(B),t.holdAll){v.updateMatrixWorld(),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(w),b.multiply(v.matrixWorldInverse),b.multiply(t.matrixWorld);return}if(v.up.set(0,1,0),v.up.applyMatrix4(c),v.up.reflect(f),v.lookAt(y),v.far=M.far,v.updateMatrixWorld(),v.projectionMatrix.copy(M.projectionMatrix),v.projectionMatrix.elements[8]*=-1,t.margin>1){let k=v.projectionMatrix.elements,_=t.margin;k[0]/=_,k[5]/=_,k[8]/=_,k[9]/=_}{let k=v.projectionMatrix.elements,_=k[14]/(k[10]-1),G=6e4;k[10]=-(G+_)/(G-_),k[14]=-2*G*_/(G-_)}w.copy(v.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(v.projectionMatrix),b.multiply(v.matrixWorldInverse),b.multiply(t.matrixWorld),m.setFromNormalAndCoplanarPoint(f,s),m.applyMatrix4(v.matrixWorldInverse),g.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let Q=v.projectionMatrix;if(x.x=(Math.sign(g.x)+Q.elements[8])/Q.elements[0],x.y=(Math.sign(g.y)+Q.elements[9])/Q.elements[5],x.z=-1,x.w=(1+Q.elements[10])/Q.elements[14],g.multiplyScalar(2/g.dot(x)),Q.elements[2]=g.x,Q.elements[6]=g.y,Q.elements[10]=g.z+1-A,Q.elements[14]=g.w,t.holdTexture)return;E.copy(Q).invert(),t.visible=!1;let z=C.getRenderTarget(),T=C.xr.enabled,R=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(l),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(S,v),C.xr.enabled=T,C.shadowMap.autoUpdate=R,C.setRenderTarget(z);let D=M.viewport;D!==void 0&&C.state.viewport(D),t.visible=!0},this.getRenderTarget=function(){return l},this.dispose=function(){l.dispose(),t.material.dispose()}}};Bi.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function h2(e){let o=null,n=!1,t=!1,a=!1,r=0,i=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(A){return A||(t=a=!1,r=0),o&&!n&&e.getQueryParameter(o,e.QUERY_RESULT_AVAILABLE)&&(a=t&&!e.getQueryParameter(o,e.QUERY_RESULT),e.deleteQuery(o),o=null),a},begin(A){o||A<r||!e.createQuery||e.isContextLost()||(o=e.createQuery(),o&&(t=n=!0,e.beginQuery(i,o),r=A+(a?75:240)))},end(){n&&(e.endQuery(i),n=!1)}}}function m2(e,o,n,t,a=!1){return e&&n>=0&&n<(o?330:a?125:t?63:32)}function p2({renderer:e,camera:o,scene:n,memoryTier:t,time:a,shadow:r,boatWaterline:i,sun:A,dev:d=[],ground:u=null,mirror:{MIRROR:m,MIRROR_KEEP:f,LOD:s,knobs:h,applyBladeLod:c,skip:p=[],leaf:g=null,holdFrame:B=null,lods:y=null}}){let x=new Bi(new Yi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:t&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});x.margin=t?1.12:1;{let R=e.getContext();!R.getExtension("EXT_color_buffer_float")&&!R.getExtension("EXT_color_buffer_half_float")&&(x.getRenderTarget().texture.type=uo)}x.rotation.x=-Math.PI/2,x.position.set(14.5,.02,0);let b=x.material;b.uniforms.uTime=a,Object.assign(b.uniforms,{uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite}),b.uniforms.uBoatPointCount={value:0},b.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new Z)},b.uniforms.uBoatCenter={value:new Te},i.then(R=>{k4(R).forEach((D,k)=>b.uniforms.uBoatPlanes.value[k].set(...D)),b.uniforms.uBoatCenter.value.set(...R.center),b.uniforms.uBoatPointCount.value=R.polygon.length}).catch(R=>console.error(R));let w=x.getRenderTarget(),v=h2(e.getContext()),l=-1/0;Object.assign(b.uniforms,{tMirrorDepth:{value:w.depthTexture},uMirrorProjInv:{value:x.projectionInverse},uMirrorRad:{value:new Te(1,1)},uMirrorSize:{value:new Te(w.width,w.height)},uSoft:{value:new Te(.008,1)}}),b.uniforms.uSun=A;let E=Array.from({length:6},()=>new Bt(0,0,0,0));b.uniforms.uRip={value:E},b.uniforms.uGlitter={value:new Bt(.1,1.05,.14,.78)},Object.assign(b.uniforms,{uBoatAxis:yt.axis,uBoatHeave:yt.heave,uBoatRoll:yt.roll,uBoatPitch:yt.pitch}),b.uniforms.uCamF={value:new Te(0,-1)},b.uniforms.uVfov={value:kt.degToRad(o.fov)},b.uniforms.uCamPitch={value:0},u&&Object.assign(b.uniforms,u.uniforms,{uBedTile:Ir.bed}),t&&(b.defines=Object.assign(b.defines||{},{CHEAP_WATER:""}));for(let R of d)b.defines=Object.assign(b.defines||{},{["WDEV_"+R.toUpperCase()]:""});x.updateMatrixWorld(!0),b.uniforms.uSeaWorldInverse={value:x.matrixWorld.clone().invert()},b.polygonOffset=!1,u&&(b.blending=T1,b.blendSrcAlpha=D1,b.blendDstAlpha=z1),b.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${u?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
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
      ${u?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*qo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,b.fragmentShader=`
    ${Co}
    ${u?`#define WATER_GROUND
`+ar+wA:""}
    ${ku}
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
    }`;{let R=x.onBeforeRender,D=new co,k=new je,_=[];x.drawMirror=function(...H){if(h.noMirror)return;let F=h.mirrorHoldMode!=="texture";x.holdAll=C&&F,x.holdDirection=h.mirrorHoldMode==="direction",x.holdTexture=C&&!F;let P=()=>{R.apply(this,H);let V=x.camera.projectionMatrix.elements;b.uniforms.uMirrorRad.value.set(V[0]/2,V[5]/2),b.uniforms.uMirrorSize.value.set(w.width,w.height)};if(C){(!x.holdAll||x.holdDirection)&&P();return}S.copy(o.matrixWorld),M.copy(o.projectionMatrix),l=performance.now(),y&&y.mirror(),m.value=1;let L=r.lite.value;L&&h.mirrorPlain!==!1&&(r.lite.value=2);let O=f.value;h.mirrorKeep===void 0&&(f.value=d2(u,o.position,O,t));let U=h.mirrorKeep===void 0?u2(u,o.position):0;c(o,f.value,s.value>=.5,h.lodRangeOff,!0,U),g&&g.mirror();for(let V of p)_.push(V.visible),V.visible=!1;try{P()}finally{m.value=0,r.lite.value=L,f.value=O;for(let V=p.length-1;V>=0;V--)p[V].visible=_.pop();g&&g.main(),y&&y.main(),c(o,1,s.value>=.5,h.lodRangeOff)}};let G=n.onAfterShadows;n.onAfterShadows=function(H,F,P){G&&G.apply(this,arguments),!(P!==o||!x.visible)&&(k.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),D.setFromProjectionMatrix(k),(!x.frustumCulled||D.intersectsObject(x))&&x.drawMirror(H,F,P))},x.onBeforeRender=function(H,F,P){P===o&&v.begin(performance.now())},x.onAfterRender=function(H,F,P){P===o&&v.end()}}x.renderOrder=1,n.add(x);let I=new Z,C=!1,S=new je,M=new je,Q=()=>h.mirrorHold!==void 0&&h.mirrorHold!==null?!!h.mirrorHold:(h.mirrorHalf!==void 0?h.mirrorHalf:t)&&!h.mirrorEveryFrame&&!!(B?B():(z++&1)===1),z=0;function T(R,D,k=!1,_=null){let G=_?Math.hypot(R.position.x-_.x,R.position.z-_.z):1/0,H=k?0:kt.smoothstep(G,3.2,6.4);D.value=x.position.y=.02+H*(Uu(b.uniforms.uTime.value)-.02),x.updateMatrixWorld(),b.uniforms.uSeaWorldInverse.value.copy(x.matrixWorld).invert(),R.updateWorldMatrix(!0,!1);let F=S.equals(R.matrixWorld)&&M.equals(R.projectionMatrix),P=v.update(F),L=performance.now()-l;h.mirrorHold!=null||h.mirrorEveryFrame||h.mirrorHalf===!1?C=Q()&&(h.mirrorHold!=null||F):C=m2(F,P,L,t,Q()),!(C&&h.mirrorHoldMode!=="texture")&&(R.getWorldDirection(I),x.material.uniforms.uCamPitch.value=Math.min(Math.max(-I.y,0),1),x.material.uniforms.uVfov.value=kt.degToRad(R.fov),I.y=0,I.lengthSq()>1e-6&&(I.normalize(),x.material.uniforms.uCamF.value.set(I.x,I.z)))}return{mesh:x,updateCamera:T,ripples:E}}function k4({polygon:e,center:o}){return e.map(([n,t],a)=>{let[r,i]=e[(a+1)%e.length],A=Math.hypot(r-n,i-t);if(!A)return[0,0,1];let d=(i-t)/A,u=(n-r)/A;return[d,u,d*(n-o[0])+u*(t-o[1])]})}var vc=.008333333333333333,Uf=e=>{let o=Math.sin(e*127.1+37.7)*43758.5453;return o-Math.floor(o)};function g2(e,o,n,t){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:o,drag:n,stiffening:t}}function x2(){return{remainder:0,trunk:g2(.29,.38,.45,1.8),branches:Array.from({length:6},(e,o)=>g2(.53+.3*Uf(o),.3+.12*Uf(o+9),.95+.35*Uf(o+3),2.2))}}function v2(e,o,n,t){let a=Math.hypot(...o),r=e.drag*a/(1+a*a/36),i=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let A=0;A<2;A++)e.a[A]=r*o[A]-i*e.d[A]-2*e.damping*e.w*e.v[A]-.24*(n?.[A]||0),e.v[A]+=e.a[A]*t,e.d[A]+=e.v[A]*t}function y2(e,o,n,t){if(!(!Number.isFinite(o)||o<=0))for(e.remainder+=Math.min(o,.1);e.remainder+1e-10>=vc;)v2(e.trunk,n,null,vc),e.branches.forEach((a,r)=>v2(a,t[r],e.trunk.a,vc)),e.remainder-=vc}var Ii={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function w2({wind:e,collide:o}){let n={base:3,height:17,cx:24,cz:3,tmp:new Te,bbox:null,dynamics:x2(),uTrunk:{value:new Te},uBranch:{value:Array.from({length:6},()=>new Te)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Te},uWidth:{value:12},init(d){this.bbox?this.bbox.union(d):this.bbox=d.clone(),d=this.bbox,this.base=d.min.y,this.height=d.max.y-d.min.y,this.cx=(d.min.x+d.max.x)/2,this.cz=(d.min.z+d.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(d.max.x-d.min.x,d.max.z-d.min.z),o.trunk&&(o.trunk.top=this.base+.55*this.height)},step(d){let u=e();u.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let m=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let f=Array.from({length:6},(s,h)=>{let c=h*2.39996323;return u.at(this.cx+Math.cos(c)*this.uWidth.value*.3,this.base+this.height*(.42+h*.095),this.cz+Math.sin(c)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});y2(this.dynamics,d,m,f),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((s,h)=>s.fromArray(this.dynamics.branches[h].d))}},t={centers:{value:Ii.centers.map(d=>new Z(d[0],d[1],d[2]))},radii:{value:Ii.radii.map(d=>new Z(...d))},right:{value:new Z(...Ii.right)},depth:{value:new Z(...Ii.depth)}},a=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function r(d){if(d&&d.isCompressedTexture){d.userData.bled=!0;return}if(!d||!d.image||d.userData.bled)return;let u=performance.now(),m=d.image.width,f=d.image.height,s=document.createElement("canvas");s.width=m,s.height=f;let h=s.getContext("2d",{willReadFrequently:!0});h.drawImage(d.image,0,0);let c=h.getImageData(0,0,m,f),p=c.data,g=m*f,B=new Float32Array(g),y=0,x=0,b=0,w=0;for(let C=0;C<g;C++){let S=p[C*4],M=p[C*4+1],Q=p[C*4+2],z=(Math.max(S,M,Q)-Math.min(S,M,Q))/255,T=Math.min(Math.max((z-.05)/.07,0),1),R=T*T*(3-2*T);B[C]=R,R>.95&&(y+=S,x+=M,b+=Q,w++)}let v=y/Math.max(w,1),l=x/Math.max(w,1),E=b/Math.max(w,1),I=228;for(let C=0;C<g;C++){let S=B[C],M=C*4;if(S<.5)p[M]=v,p[M+1]=l,p[M+2]=E;else if(S<1)for(let Q=0;Q<3;Q++)p[M+Q]=Math.min(255,Math.max(0,(p[M+Q]-(1-S)*I)/S));p[M+3]=Math.round(S*255)}h.putImageData(c,0,0),d.image=s,d.needsUpdate=!0,d.userData.bled=!0,console.info(`leaf atlas: ${w} leaf texels of ${g}, backdrop -> (${v|0},${l|0},${E|0}), ${(performance.now()-u).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:t,LEAF_CUTOUT:a,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:r,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function E2({scene:e,oilSun:o,plasterLive:n,visibleSunOn:t,shadow:a,knobs:r}){let i=new Vt,A={base:new Z(-.84,-.242,-.485).normalize(),light:null,t:.5};{let s=new mA("#ffedd2",.55);s.castShadow=!0,s.shadow.mapSize.set(4096,4096);let h=s.shadow.camera;h.left=-qo.half,h.right=qo.half,h.top=qo.half,h.bottom=-qo.half,h.near=qo.near,h.far=qo.far,s.shadow.bias=-8e-5,s.shadow.normalBias=.055;let c=new Qa;c.position.set(8,2,0),i.add(c),s.target=c,i.add(s),i.add(new hA("#f4f2e8","#aeb492",.45)),A.light=s,d(.5)}function d(s){A.t=s;let h=(s-.5)*Math.PI*.85,c=A.base.clone().applyAxisAngle(new Z(0,1,0),h);o.value.copy(c).negate(),A.light.position.copy(c.multiplyScalar(-420)).add(A.light.target.position)}function u(s){n.value=s?1:0,t.value=s?1:0,s?e.add(i):e.remove(i)}function m(){if(!A.light)return;let s=r.shadow||4096;if(s!==A.light.shadow.mapSize.x){A.light.shadow.mapSize.set(s,s),A.light.shadow.map&&(A.light.shadow.map.dispose(),A.light.shadow.map=null);let h=4096/s;A.light.shadow.bias=-8e-5*h,A.light.shadow.normalBias=.055*h}}function f(){A.light&&(A.light.shadow.map&&(a.map.value=A.light.shadow.map.texture,a.matrix.value.copy(A.light.shadow.matrix),a.size.value.copy(A.light.shadow.mapSize)),a.on.value=i.parent===e&&A.light.shadow.map?a.strength??1:0)}return{SUN:A,sunRig:i,placeSun:d,setLiveLight:u,updateShadowMapSize:m,updateShadowUniforms:f}}var xc=e=>e.userData.castIndex||e.geometry.index;function b2({renderer:e,light:o,knobs:n}){let t=e.shadowMap,a=t.render,r=e.getContext(),i=new Vt,A=new WeakSet,d=new WeakMap,u=[],m=[],f=[],s=[],h=[],c=[],p=null,g=!0,B=[],y=new $t,x=new Z,b=new je,w=new Z,v=!0,l=null,E=2,I=.1,C=3;function S(O,U,V,ee,q=!1){let N=O.geometry;if(!N||O.isInstancedMesh||O.isBatchedMesh||O.isSkinnedMesh||O.morphTargetInfluences||(!N.boundingSphere&&N.attributes.position?.array&&N.computeBoundingSphere(),!N.boundingSphere||!isFinite(N.boundingSphere.radius)||!U.camera.isOrthographicCamera))return null;y.copy(N.boundingSphere).applyMatrix4(O.matrixWorld);let W=U.camera,oe=V*W.zoom/(W.right-W.left),ne=ee*W.zoom/(W.top-W.bottom),te=N.attributes._flower_root&&N.attributes.flowerWind?.normalized,J=te||q&&!O.customDepthMaterial?.52:E+I*y.radius,K,Y;if((te||q)&&N.boundingBox&&!N.boundingBox.isEmpty()){b.multiplyMatrices(U.matrix,O.matrixWorld);let Ae=b.elements;N.boundingBox.getCenter(x).applyMatrix4(b),N.boundingBox.getSize(w).multiplyScalar(.5),K=(Math.abs(Ae[0])*w.x+Math.abs(Ae[4])*w.y+Math.abs(Ae[8])*w.z)*V+J*oe,Y=(Math.abs(Ae[1])*w.x+Math.abs(Ae[5])*w.y+Math.abs(Ae[9])*w.z)*ee+J*ne}else x.copy(y.center).applyMatrix4(U.matrix),K=(y.radius+J)*oe,Y=(y.radius+J)*ne;let se=Math.max(0,Math.floor(x.x*V-K)-C),ie=Math.min(V,Math.ceil(x.x*V+K)+C),re=Math.max(0,Math.floor(x.y*ee-Y)-C),fe=Math.min(ee,Math.ceil(x.y*ee+Y)+C);return isFinite(se+re+ie+fe)?ie>se&&fe>re?[se,re,ie,fe]:[0,0,0,0]:null}let M=O=>(O[2]-O[0])*(O[3]-O[1]);function Q(O,U){O[0]=Math.min(O[0],U[0]),O[1]=Math.min(O[1],U[1]),O[2]=Math.max(O[2],U[2]),O[3]=Math.max(O[3],U[3])}function z(O,U){if(!B.length)return 0;if(B.length===1)return M(B[0])/(O*U);let V=B[0].slice(),ee=0;for(let q of B)Q(V,q),ee+=M(q);return B.length>1&&M(V)<=ee&&(B.length=1,B[0]=V,ee=M(V)),ee/(O*U)}let T={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},R=()=>{},D=O=>!!(O.userData.shadowDynamic||O.customDepthMaterial&&!O.userData.shadowStatic||O.isSkinnedMesh||O.morphTargetInfluences||A.has(O));function k(O){u.length=m.length=s.length=h.length=0;let U=o.shadow;h.push(U.mapSize.x,U.mapSize.y);for(let V of U.matrix.elements)h.push(V);O.traverseVisible(V=>{if(!V.castShadow||!(V.isMesh||V.isLine||V.isPoints))return;let ee=d.get(V);if(ee&&!A.has(V)&&!V.matrixWorld.equals(ee.matrix)&&A.add(V),D(V)){s.push(V);return}u.push(V);let q=V.geometry,N=Array.isArray(V.material)?V.material:[V.material];ee&&ee.index!==xc(V)&&m.push(V),h.push(V,q,q.drawRange.start,q.drawRange.count,V.frustumCulled,V.customDepthMaterial);for(let W of N)h.push(W,W.visible,W.side,W.shadowSide,W.alphaTest,W.map,W.alphaMap)}),T.staticCasters=u.length,T.dynamicCasters=s.length}let _=O=>O.isMesh&&!O.isInstancedMesh&&!O.isBatchedMesh&&!Array.isArray(O.material)&&!O.material.displacementMap&&(!O.customDepthMaterial||O.customDepthMaterial.userData.warped);function G(O,U,V){let ee=null;for(let q of m){let N=q.userData.lod,W=d.get(q).index,oe=xc(q);if(!_(q)||!N||!N.far||!(W===N.far&&oe===N.near||W===N.near&&oe===N.far))return null;let ne=S(q,O,U,V,!0);if(!ne||!M(ne))return null;ee?Q(ee,ne):ee=ne}return ee&&M(ee)<.5*U*V?ee:null}let H=()=>{if(h.length!==c.length)return!0;for(let O=0;O<h.length;O++)if(h[O]!==c[O])return!0;return!1},F=(O,U)=>{let V=new br(O,U,{minFilter:qn,magFilter:qn});return V.texture.name="sun.shadowCache",V},P=(O,U)=>{let V=e.info.render,ee=V.triangles,q=V.calls;O(),U.tris=V.triangles-ee,U.calls=V.calls-q};return t.render=function(O,U,V){let ee=n.shadowCache===!1||this.type===Q1;if(ee&&p&&(p.dispose(),p=null,c.length=0),ee||!this.enabled||!this.autoUpdate&&!this.needsUpdate||O.length!==1||O[0]!==o)return a.call(this,O,U,V);let q=o.shadow,N=q.mapSize.x,W=q.mapSize.y,oe=e.getRenderTarget(),ne=e.getActiveCubeFace(),te=e.getActiveMipmapLevel();if(q.map||(q.map=F(N,W),q.map.texture.name=o.name+".shadowMap",q.camera.updateProjectionMatrix()),q.updateMatrices(o),(!p||p.width!==N||p.height!==W)&&(p&&p.dispose(),p=F(N,W),g=!0,T.reason="size"),k(U),H()&&(g=!0,T.reason=T.reason||"casters"),g||m.length){let re=g||n.shadowPartial===!1?null:G(q,N,W);if(re){let[Ae,we,Ee,ve]=re;p.scissor.set(Ae,we,Ee-Ae,ve-we),p.scissorTest=!0;for(let Qe of u){let be=_(Qe)&&S(Qe,q,N,W,!0);be&&(be[0]>=Ee||be[1]>=ve||be[2]<=Ae||be[3]<=we)&&f.push(Qe)}}let fe=q.map;q.map=p;for(let Ae of s)Ae.castShadow=!1;for(let Ae of f)Ae.castShadow=!1;try{this.needsUpdate=!0,P(()=>a.call(this,O,U,V),T.build)}finally{for(let Ae of s)Ae.castShadow=!0;for(let Ae of f)Ae.castShadow=!0;f.length=0,q.map=fe,p.scissorTest=!1}for(let Ae of u){let we=d.get(Ae);we?(we.matrix.copy(Ae.matrixWorld),we.index=xc(Ae)):d.set(Ae,{matrix:Ae.matrixWorld.clone(),index:xc(Ae)})}c.length=0;for(let Ae of h)c.push(Ae);g=!1,T.builds++,T.builtAt=performance.now(),T.lastReason=T.reason||"indices",T.reason="",re?B.push(re):v=!0}let J=v||n.shadowPartial===!1||q.map!==l?1:z(N,W),K=J>.5;l=q.map,T.copied=K?1:J,e.setRenderTarget(q.map);let Y=e.properties,se=e.state;if(se.setScissorTest(!1),se.bindFramebuffer(r.READ_FRAMEBUFFER,Y.get(p).__webglFramebuffer),se.bindFramebuffer(r.DRAW_FRAMEBUFFER,Y.get(q.map).__webglFramebuffer),K)r.blitFramebuffer(0,0,N,W,0,0,N,W,r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT,r.NEAREST);else for(let re of B)r.blitFramebuffer(re[0],re[1],re[2],re[3],re[0],re[1],re[2],re[3],r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT,r.NEAREST);se.bindFramebuffer(r.READ_FRAMEBUFFER,null),se.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),B.length=0,v=!1;for(let re of s){let fe=S(re,q,N,W);if(!fe){v=!0;break}M(fe)&&B.push(fe)}i.children=s;let ie=e.clear;e.clear=R;try{this.needsUpdate=!0,P(()=>a.call(this,O,i,V),T.frame)}finally{e.clear=ie,i.children=[]}e.setRenderTarget(oe,ne,te),this.needsUpdate=!1},{stats:T,invalidate:(O="invalidate")=>{g=!0,T.reason=O},get cache(){return p}}}function B2(e,o,n){if(!n.bbox||o.x<=0||!e.isPerspectiveCamera)return!1;let t=e.projectionMatrix.elements;if(!(t[0]>0&&t[5]>0)||t[1]||t[4])return!1;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements,r=a[0]/t[0],i=a[4]/t[5];if(!(-a[8]+r*t[8]+i*t[9]>Math.abs(r)+Math.abs(i)))return!1;let d=0;for(let m of n.uBranch.value)d=Math.max(d,m.length());let u=5+2*n.uTrunk.value.length()+4*d;return a[12]>n.bbox.max.x+u}var I2={type:"change"},qf={type:"start"},C2={type:"end"},yc=new Wi,S2=new qi,D4=Math.cos(70*kt.DEG2RAD),wc=class extends J1{constructor(o,n){super(),this.object=o,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new Z,this.cursor=new Z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ur.ROTATE,MIDDLE:Ur.DOLLY,RIGHT:Ur.PAN},this.touches={ONE:qr.ROTATE,TWO:qr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return A.phi},this.getAzimuthalAngle=function(){return A.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(X){X.addEventListener("keydown",ce),this._domElementKeyEvents=X},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ce),this._domElementKeyEvents=null},this.saveState=function(){t.target0.copy(t.target),t.position0.copy(t.object.position),t.zoom0=t.object.zoom},this.reset=function(){t.target.copy(t.target0),t.object.position.copy(t.position0),t.object.zoom=t.zoom0,t.object.updateProjectionMatrix(),t.dispatchEvent(I2),t.update(),r=a.NONE},this.update=(function(){let X=new Z,ge=new Xt().setFromUnitVectors(o.up,new Z(0,1,0)),Be=ge.clone().invert(),Oe=new Z,ke=new Xt,dt=new Z,rt=2*Math.PI;return function(ht=null){let it=t.object.position;X.copy(it).sub(t.target),X.applyQuaternion(ge),A.setFromVector3(X),t.autoRotate&&r===a.NONE&&M(C(ht)),t.enableDamping?(A.theta+=d.theta*t.dampingFactor,A.phi+=d.phi*t.dampingFactor):(A.theta+=d.theta,A.phi+=d.phi);let St=t.minAzimuthAngle,Pt=t.maxAzimuthAngle;isFinite(St)&&isFinite(Pt)&&(St<-Math.PI?St+=rt:St>Math.PI&&(St-=rt),Pt<-Math.PI?Pt+=rt:Pt>Math.PI&&(Pt-=rt),St<=Pt?A.theta=Math.max(St,Math.min(Pt,A.theta)):A.theta=A.theta>(St+Pt)/2?Math.max(St,A.theta):Math.min(Pt,A.theta)),A.phi=Math.max(t.minPolarAngle,Math.min(t.maxPolarAngle,A.phi)),A.makeSafe(),t.enableDamping===!0?t.target.addScaledVector(m,t.dampingFactor):t.target.add(m),t.target.sub(t.cursor),t.target.clampLength(t.minTargetRadius,t.maxTargetRadius),t.target.add(t.cursor);let so=!1;if(t.zoomToCursor&&v||t.object.isOrthographicCamera)A.radius=G(A.radius);else{let de=A.radius;A.radius=G(A.radius*u),so=de!=A.radius}if(X.setFromSpherical(A),X.applyQuaternion(Be),it.copy(t.target).add(X),t.object.lookAt(t.target),t.enableDamping===!0?(d.theta*=1-t.dampingFactor,d.phi*=1-t.dampingFactor,m.multiplyScalar(1-t.dampingFactor)):(d.set(0,0,0),m.set(0,0,0)),t.zoomToCursor&&v){let de=null;if(t.object.isPerspectiveCamera){let Ze=X.length();de=G(Ze*u);let j=Ze-de;t.object.position.addScaledVector(b,j),t.object.updateMatrixWorld(),so=!!j}else if(t.object.isOrthographicCamera){let Ze=new Z(w.x,w.y,0);Ze.unproject(t.object);let j=t.object.zoom;t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/u)),t.object.updateProjectionMatrix(),so=j!==t.object.zoom;let $=new Z(w.x,w.y,0);$.unproject(t.object),t.object.position.sub($).add(Ze),t.object.updateMatrixWorld(),de=X.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),t.zoomToCursor=!1;de!==null&&(this.screenSpacePanning?t.target.set(0,0,-1).transformDirection(t.object.matrix).multiplyScalar(de).add(t.object.position):(yc.origin.copy(t.object.position),yc.direction.set(0,0,-1).transformDirection(t.object.matrix),Math.abs(t.object.up.dot(yc.direction))<D4?o.lookAt(t.target):(S2.setFromNormalAndCoplanarPoint(t.object.up,t.target),yc.intersectPlane(S2,t.target))))}else if(t.object.isOrthographicCamera){let de=t.object.zoom;t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/u)),de!==t.object.zoom&&(t.object.updateProjectionMatrix(),so=!0)}return u=1,v=!1,so||Oe.distanceToSquared(t.object.position)>i||8*(1-ke.dot(t.object.quaternion))>i||dt.distanceToSquared(t.target)>i?(t.dispatchEvent(I2),Oe.copy(t.object.position),ke.copy(t.object.quaternion),dt.copy(t.target),!0):!1}})(),this.dispose=function(){t.domElement.removeEventListener("contextmenu",ze),t.domElement.removeEventListener("pointerdown",ie),t.domElement.removeEventListener("pointercancel",fe),t.domElement.removeEventListener("wheel",Ee),t.domElement.removeEventListener("pointermove",re),t.domElement.removeEventListener("pointerup",fe),t.domElement.getRootNode().removeEventListener("keydown",Qe,{capture:!0}),t._domElementKeyEvents!==null&&(t._domElementKeyEvents.removeEventListener("keydown",ce),t._domElementKeyEvents=null)};let t=this,a={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=a.NONE,i=1e-6,A=new jc,d=new jc,u=1,m=new Z,f=new Te,s=new Te,h=new Te,c=new Te,p=new Te,g=new Te,B=new Te,y=new Te,x=new Te,b=new Z,w=new Te,v=!1,l=[],E={},I=!1;function C(X){return X!==null?2*Math.PI/60*t.autoRotateSpeed*X:2*Math.PI/60/60*t.autoRotateSpeed}function S(X){let ge=Math.abs(X*.01);return Math.pow(.95,t.zoomSpeed*ge)}function M(X){d.theta-=X}function Q(X){d.phi-=X}let z=(function(){let X=new Z;return function(Be,Oe){X.setFromMatrixColumn(Oe,0),X.multiplyScalar(-Be),m.add(X)}})(),T=(function(){let X=new Z;return function(Be,Oe){t.screenSpacePanning===!0?X.setFromMatrixColumn(Oe,1):(X.setFromMatrixColumn(Oe,0),X.crossVectors(t.object.up,X)),X.multiplyScalar(Be),m.add(X)}})(),R=(function(){let X=new Z;return function(Be,Oe){let ke=t.domElement;if(t.object.isPerspectiveCamera){let dt=t.object.position;X.copy(dt).sub(t.target);let rt=X.length();rt*=Math.tan(t.object.fov/2*Math.PI/180),z(2*Be*rt/ke.clientHeight,t.object.matrix),T(2*Oe*rt/ke.clientHeight,t.object.matrix)}else t.object.isOrthographicCamera?(z(Be*(t.object.right-t.object.left)/t.object.zoom/ke.clientWidth,t.object.matrix),T(Oe*(t.object.top-t.object.bottom)/t.object.zoom/ke.clientHeight,t.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),t.enablePan=!1)}})();function D(X){t.object.isPerspectiveCamera||t.object.isOrthographicCamera?u/=X:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function k(X){t.object.isPerspectiveCamera||t.object.isOrthographicCamera?u*=X:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function _(X,ge){if(!t.zoomToCursor)return;v=!0;let Be=t.domElement.getBoundingClientRect(),Oe=X-Be.left,ke=ge-Be.top,dt=Be.width,rt=Be.height;w.x=Oe/dt*2-1,w.y=-(ke/rt)*2+1,b.set(w.x,w.y,1).unproject(t.object).sub(t.object.position).normalize()}function G(X){return Math.max(t.minDistance,Math.min(t.maxDistance,X))}function H(X){f.set(X.clientX,X.clientY)}function F(X){_(X.clientX,X.clientX),B.set(X.clientX,X.clientY)}function P(X){c.set(X.clientX,X.clientY)}function L(X){s.set(X.clientX,X.clientY),h.subVectors(s,f).multiplyScalar(t.rotateSpeed);let ge=t.domElement;M(2*Math.PI*h.x/ge.clientHeight),Q(2*Math.PI*h.y/ge.clientHeight),f.copy(s),t.update()}function O(X){y.set(X.clientX,X.clientY),x.subVectors(y,B),x.y>0?D(S(x.y)):x.y<0&&k(S(x.y)),B.copy(y),t.update()}function U(X){p.set(X.clientX,X.clientY),g.subVectors(p,c).multiplyScalar(t.panSpeed),R(g.x,g.y),c.copy(p),t.update()}function V(X){_(X.clientX,X.clientY),X.deltaY<0?k(S(X.deltaY)):X.deltaY>0&&D(S(X.deltaY)),t.update()}function ee(X){let ge=!1;switch(X.code){case t.keys.UP:X.ctrlKey||X.metaKey||X.shiftKey?Q(2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):R(0,t.keyPanSpeed),ge=!0;break;case t.keys.BOTTOM:X.ctrlKey||X.metaKey||X.shiftKey?Q(-2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):R(0,-t.keyPanSpeed),ge=!0;break;case t.keys.LEFT:X.ctrlKey||X.metaKey||X.shiftKey?M(2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):R(t.keyPanSpeed,0),ge=!0;break;case t.keys.RIGHT:X.ctrlKey||X.metaKey||X.shiftKey?M(-2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):R(-t.keyPanSpeed,0),ge=!0;break}ge&&(X.preventDefault(),t.update())}function q(X){if(l.length===1)f.set(X.pageX,X.pageY);else{let ge=Ce(X),Be=.5*(X.pageX+ge.x),Oe=.5*(X.pageY+ge.y);f.set(Be,Oe)}}function N(X){if(l.length===1)c.set(X.pageX,X.pageY);else{let ge=Ce(X),Be=.5*(X.pageX+ge.x),Oe=.5*(X.pageY+ge.y);c.set(Be,Oe)}}function W(X){let ge=Ce(X),Be=X.pageX-ge.x,Oe=X.pageY-ge.y,ke=Math.sqrt(Be*Be+Oe*Oe);B.set(0,ke)}function oe(X){t.enableZoom&&W(X),t.enablePan&&N(X)}function ne(X){t.enableZoom&&W(X),t.enableRotate&&q(X)}function te(X){if(l.length==1)s.set(X.pageX,X.pageY);else{let Be=Ce(X),Oe=.5*(X.pageX+Be.x),ke=.5*(X.pageY+Be.y);s.set(Oe,ke)}h.subVectors(s,f).multiplyScalar(t.rotateSpeed);let ge=t.domElement;M(2*Math.PI*h.x/ge.clientHeight),Q(2*Math.PI*h.y/ge.clientHeight),f.copy(s)}function J(X){if(l.length===1)p.set(X.pageX,X.pageY);else{let ge=Ce(X),Be=.5*(X.pageX+ge.x),Oe=.5*(X.pageY+ge.y);p.set(Be,Oe)}g.subVectors(p,c).multiplyScalar(t.panSpeed),R(g.x,g.y),c.copy(p)}function K(X){let ge=Ce(X),Be=X.pageX-ge.x,Oe=X.pageY-ge.y,ke=Math.sqrt(Be*Be+Oe*Oe);y.set(0,ke),x.set(0,Math.pow(y.y/B.y,t.zoomSpeed)),D(x.y),B.copy(y);let dt=(X.pageX+ge.x)*.5,rt=(X.pageY+ge.y)*.5;_(dt,rt)}function Y(X){t.enableZoom&&K(X),t.enablePan&&J(X)}function se(X){t.enableZoom&&K(X),t.enableRotate&&te(X)}function ie(X){t.enabled!==!1&&(l.length===0&&(t.domElement.setPointerCapture(X.pointerId),t.domElement.addEventListener("pointermove",re),t.domElement.addEventListener("pointerup",fe)),!ye(X)&&(Le(X),X.pointerType==="touch"?le(X):Ae(X)))}function re(X){t.enabled!==!1&&(X.pointerType==="touch"?xe(X):we(X))}function fe(X){switch(Ge(X),l.length){case 0:t.domElement.releasePointerCapture(X.pointerId),t.domElement.removeEventListener("pointermove",re),t.domElement.removeEventListener("pointerup",fe),t.dispatchEvent(C2),r=a.NONE;break;case 1:let ge=l[0],Be=E[ge];le({pointerId:ge,pageX:Be.x,pageY:Be.y});break}}function Ae(X){let ge;switch(X.button){case 0:ge=t.mouseButtons.LEFT;break;case 1:ge=t.mouseButtons.MIDDLE;break;case 2:ge=t.mouseButtons.RIGHT;break;default:ge=-1}switch(ge){case Ur.DOLLY:if(t.enableZoom===!1)return;F(X),r=a.DOLLY;break;case Ur.ROTATE:if(X.ctrlKey||X.metaKey||X.shiftKey){if(t.enablePan===!1)return;P(X),r=a.PAN}else{if(t.enableRotate===!1)return;H(X),r=a.ROTATE}break;case Ur.PAN:if(X.ctrlKey||X.metaKey||X.shiftKey){if(t.enableRotate===!1)return;H(X),r=a.ROTATE}else{if(t.enablePan===!1)return;P(X),r=a.PAN}break;default:r=a.NONE}r!==a.NONE&&t.dispatchEvent(qf)}function we(X){switch(r){case a.ROTATE:if(t.enableRotate===!1)return;L(X);break;case a.DOLLY:if(t.enableZoom===!1)return;O(X);break;case a.PAN:if(t.enablePan===!1)return;U(X);break}}function Ee(X){t.enabled===!1||t.enableZoom===!1||r!==a.NONE||(X.preventDefault(),t.dispatchEvent(qf),V(ve(X)),t.dispatchEvent(C2))}function ve(X){let ge=X.deltaMode,Be={clientX:X.clientX,clientY:X.clientY,deltaY:X.deltaY};switch(ge){case 1:Be.deltaY*=16;break;case 2:Be.deltaY*=100;break}return X.ctrlKey&&!I&&(Be.deltaY*=10),Be}function Qe(X){X.key==="Control"&&(I=!0,t.domElement.getRootNode().addEventListener("keyup",be,{passive:!0,capture:!0}))}function be(X){X.key==="Control"&&(I=!1,t.domElement.getRootNode().removeEventListener("keyup",be,{passive:!0,capture:!0}))}function ce(X){t.enabled===!1||t.enablePan===!1||ee(X)}function le(X){switch(qe(X),l.length){case 1:switch(t.touches.ONE){case qr.ROTATE:if(t.enableRotate===!1)return;q(X),r=a.TOUCH_ROTATE;break;case qr.PAN:if(t.enablePan===!1)return;N(X),r=a.TOUCH_PAN;break;default:r=a.NONE}break;case 2:switch(t.touches.TWO){case qr.DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;oe(X),r=a.TOUCH_DOLLY_PAN;break;case qr.DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;ne(X),r=a.TOUCH_DOLLY_ROTATE;break;default:r=a.NONE}break;default:r=a.NONE}r!==a.NONE&&t.dispatchEvent(qf)}function xe(X){switch(qe(X),r){case a.TOUCH_ROTATE:if(t.enableRotate===!1)return;te(X),t.update();break;case a.TOUCH_PAN:if(t.enablePan===!1)return;J(X),t.update();break;case a.TOUCH_DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;Y(X),t.update();break;case a.TOUCH_DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;se(X),t.update();break;default:r=a.NONE}}function ze(X){t.enabled!==!1&&X.preventDefault()}function Le(X){l.push(X.pointerId)}function Ge(X){delete E[X.pointerId];for(let ge=0;ge<l.length;ge++)if(l[ge]==X.pointerId){l.splice(ge,1);return}}function ye(X){for(let ge=0;ge<l.length;ge++)if(l[ge]==X.pointerId)return!0;return!1}function qe(X){let ge=E[X.pointerId];ge===void 0&&(ge=new Te,E[X.pointerId]=ge),ge.set(X.pageX,X.pageY)}function Ce(X){let ge=X.pointerId===l[0]?l[1]:l[0];return E[ge]}t.domElement.addEventListener("contextmenu",ze),t.domElement.addEventListener("pointerdown",ie),t.domElement.addEventListener("pointercancel",fe),t.domElement.addEventListener("wheel",Ee,{passive:!1}),t.domElement.getRootNode().addEventListener("keydown",Qe,{passive:!0,capture:!0}),this.update()}};var z4=18/36;function Ec(e){return 2*Math.atan(z4/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(Ec(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Vf=-.135;function _4(e){let o=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Vf+o*(-.2068-Vf))*n}var M2=.122,U8={w:3840,h:1600,ax:3840*(.5-Vf),ay:1600*(.5+M2)};function Q2({canvas:e}){let o=new Ui(Ec(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:M2};function t(){o.setViewOffset(innerWidth,innerHeight,_4(innerWidth/innerHeight)*innerWidth,-n.shift*innerHeight,innerWidth,innerHeight)}t();let a=new Z(3,4.45,120),r=new Z(8,4.45,0);o.position.copy(a);let i=new wc(o,e);i.target.copy(r),i.enableDamping=!0,i.dampingFactor=.06,i.minDistance=6,i.maxDistance=320,i.maxPolarAngle=Math.PI*.495;let A=null,d=()=>{};function u(p){A=p.FLY,d=()=>p.syncFromCamera()}function m(p,g,B,y,x,b){return o.position.set(p,g,B),o.lookAt(y,x,b),d(),{eye:o.position.toArray(),yaw:A.yaw,pitch:A.pitch}}function f(p){if(A.on=p==="fly",A.on)i.update(),d(),i.enabled=!1;else{let B=new Z;o.getWorldDirection(B),i.target.copy(o.position).addScaledVector(B,60),o.rotation.z=0,o.fov=A.fov0,t(),i.enabled=!0,i.update()}let g=document.getElementById("c-cam");g&&g.value!==p&&(g.value=p)}function s(){i.enabled=!1,o.position.copy(a),i.target.copy(r),o.up.set(0,1,0),o.lookAt(r),o.rotation.z=0,o.aspect=innerWidth/innerHeight,o.fov=A.fov0=Ec(o.aspect),t(),o.updateProjectionMatrix(),A.on=!0,d();let p=document.getElementById("c-cam");p&&(p.value="fly")}let h=1.33;function c(){s(),o.position.lerpVectors(r,a,h),i.target.copy(r)}return{camera:o,controls:i,heroFov:Ec,HORIZON:n,applyHorizon:t,HERO_POS:a,HERO_TARGET:r,DEFAULT_PULLBACK:h,LOOKAT:m,setCamMode:f,restoreHero:s,restoreDefault:c,bindFly:u}}var Mo=.008333333333333333,L4=Mo*Mo,Kf=Math.exp(-.7*Mo),F4=28,Ci=class{constructor({nx:o,ny:n,positions:t,pins:a}){this.nx=o,this.ny=n,this.rest=Float64Array.from(t),this.x=Float64Array.from(t),this.previous=Float64Array.from(t),this.velocity=new Float64Array(t.length),this.inv=new Float64Array(t.length/3).fill(1);for(let u of a)this.inv[u]=0;this.pins=a;let r=[];this.accumulator=0,this.time=0;let i=(u,m,f)=>{let s=Math.hypot(...[0,1,2].map(h=>t[u*3+h]-t[m*3+h]));r.push({a:u,b:m,length:s,compliance:f})};for(let u=0;u<n;u++)for(let m=0;m<o;m++){let f=u*o+m;m+1<o&&i(f,f+1,1e-8),u+1<n&&i(f,f+o,1e-8),m+1<o&&u+1<n&&(i(f,f+o+1,5e-8),i(f+1,f+o,5e-8)),m+2<o&&i(f,f+2,2e-4),u+2<n&&i(f,f+2*o,2e-4)}let A=r.filter(u=>this.inv[u.a]+this.inv[u.b]>0),d=A.length;this.ends=new Int32Array(d*2),this.length=new Float64Array(d),this.alpha=new Float64Array(d),this.lambda=new Float64Array(d),this.share=new Float64Array(d),this.give=new Float64Array(d*2),A.forEach((u,m)=>{this.give[m*2]=this.inv[u.a],this.give[m*2+1]=this.inv[u.b],this.ends[m*2]=u.a*3,this.ends[m*2+1]=u.b*3,this.length[m]=u.length,this.alpha[m]=u.compliance/L4,this.share[m]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[m])}),this.taut=r.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let m=a[0],f=1/0;for(let s of a){let h=Math.hypot(...[0,1,2].map(c=>t[u*3+c]-t[s*3+c]));h<f&&(f=h,m=s)}this.tetherPin[u]=m*3,this.tetherLength[u]=f*1.015}}step(o,n,t=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(o,.1)),.1);this.accumulator+1e-10>=Mo;)this.substep(n,t),this.accumulator-=Mo}substep(o,n){let{x:t,previous:a,velocity:r,inv:i,rest:A,nx:d,ny:u}=this,m=i.length;a.set(t),this.time+=Mo;let f=this.time*2.6,s=this.time*4.3;for(let v=0,l=0,E=0;v<m;v++,++E===d&&(E=0,l++)){let I=v*3;if(!i[v]){t[I]=A[I],t[I+1]=A[I+1],t[I+2]=A[I+2],r[I]=r[I+1]=r[I+2]=0;continue}let C=E>0?I-3:I,S=E+1<d?I+3:I,M=l>0?I-3*d:I,Q=l+1<u?I+3*d:I,z=a[S]-a[C],T=a[S+1]-a[C+1],R=a[S+2]-a[C+2],D=a[Q]-a[M],k=a[Q+1]-a[M+1],_=a[Q+2]-a[M+2],G=T*_-R*k,H=R*D-z*_,F=z*k-T*D,P=Math.sqrt(G*G+H*H+F*F)||1;G/=P,H/=P,F/=P;let L=o(a[I],a[I+1],a[I+2]),O=L[0],U=L[1],V=O-r[I],ee=-r[I+1],q=U-r[I+2],N=V*G+ee*H+q*F,W=Math.sqrt(O*O+U*U),oe=Math.max(0,Math.min(1,(3.5-W)/1.5)),ne=1+3*oe*oe*(3-2*oe),te=A[I]*.72+A[I+2]*.61,J=oe*Math.min(1.3,W*1.35)*(.72*Math.sin(f+te+A[I+1]*.65)+.28*Math.sin(s+te*1.7-A[I+1]*1.2)),K=N+J,Y=Math.max(-28,Math.min(28,1.05*ne*K*Math.abs(K))),se=(.06+.18*Math.min(10,Math.sqrt(V*V+ee*ee+q*q)))*(1+1.8*oe);r[I]=(r[I]+(Y*G+se*(V-N*G))*Mo)*Kf,r[I+1]=(r[I+1]+(Y*H+se*(ee-N*H)-9.81)*Mo)*Kf,r[I+2]=(r[I+2]+(Y*F+se*(q-N*F))*Mo)*Kf,t[I]+=r[I]*Mo,t[I+1]+=r[I+1]*Mo,t[I+2]+=r[I+2]*Mo}let{ends:h,give:c,length:p,alpha:g,lambda:B,share:y,tetherPin:x,tetherLength:b}=this,w=p.length;B.fill(0);for(let v=0;v<F4;v++){for(let l=0;l<w;l++){let E=h[l*2],I=h[l*2+1],C=t[I]-t[E],S=t[I+1]-t[E+1],M=t[I+2]-t[E+2],Q=Math.sqrt(C*C+S*S+M*M)||1e-9,z=(p[l]-Q-g[l]*B[l])*y[l];B[l]+=z;let T=z/Q,R=c[l*2]*T,D=c[l*2+1]*T;t[E]-=R*C,t[E+1]-=R*S,t[E+2]-=R*M,t[I]+=D*C,t[I+1]+=D*S,t[I+2]+=D*M}for(let l=0;l<m;l++)if(i[l]){let E=l*3,I=x[l],C=b[l],S=t[E]-A[I],M=t[E+1]-A[I+1],Q=t[E+2]-A[I+2],z=S*S+M*M+Q*Q;if(z>C*C){let T=C/Math.sqrt(z);t[E]=A[I]+S*T,t[E+1]=A[I+1]+M*T,t[E+2]=A[I+2]+Q*T}t[E+1]<n&&(t[E+1]=n)}}for(let v=0;v<m;v++)if(i[v]){let l=v*3;r[l]=(t[l]-a[l])/Mo,r[l+1]=(t[l+1]-a[l+1])/Mo,r[l+2]=(t[l+2]-a[l+2])/Mo}}maxStretch(){return Math.max(...this.taut.map(o=>Math.hypot(...[0,1,2].map(n=>this.x[o.a*3+n]-this.x[o.b*3+n]))/o.length))}};function R2(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),H4(e)}function H4(e){return(e.parent?e.parent.matrixWorld.clone().invert():new je).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new lt().setFromObject(e)}function k2(e,o){let n=new Map,t=[],a=new Float64Array(e.length);for(let r=0;r<o.length;r+=3){let[i,A,d]=[o[r]*3,o[r+1]*3,o[r+2]*3],u=(f,s,h)=>e[f+h]-e[s+h],m=[0,1,2].map(f=>{let s=(f+1)%3,h=(f+2)%3;return u(d,A,s)*u(i,A,h)-u(d,A,h)*u(i,A,s)});for(let f of[i,A,d])for(let s=0;s<3;s++)a[f+s]+=m[s]}for(let r=0;r<a.length;r+=3){let i=1/(Math.hypot(a[r],a[r+1],a[r+2])||1);a[r]*=i,a[r+1]*=i,a[r+2]*=i}for(let r=0;r<e.length/3;r++){let i=Math.round(e[r*3]*2e4)+","+Math.round(e[r*3+1]*2e4)+","+Math.round(e[r*3+2]*2e4),A=n.get(i);if(!A){n.set(i,[[r]]);continue}let d=A.find(([u])=>a[u*3]*a[r*3]+a[u*3+1]*a[r*3+1]+a[u*3+2]*a[r*3+2]>.15);d?d.push(r):A.push([r])}for(let r of n.values())for(let i of r)i.length>1&&t.push(i.length,...i);return Int32Array.from(t)}function T2(e,o){for(let n=0;n<o.length;n+=o[n]+1){let t=0,a=0,r=0,i=n+1+o[n];for(let d=n+1;d<i;d++){let u=o[d]*3;t+=e[u],a+=e[u+1],r+=e[u+2]}let A=1/(Math.sqrt(t*t+a*a+r*r)||1);t*=A,a*=A,r*=A;for(let d=n+1;d<i;d++){let u=o[d]*3;e[u]=t,e[u+1]=a,e[u+2]=r}}}function N4(e){return e.garments.map(({patch:o,binding:n})=>{let t=new Int32Array(n.length),a=new Int32Array(4*t.length),r=new Float64Array(a.length),i=new Float64Array(t.length);for(let A=0;A<t.length;A++){let d=n[A];t[A]=d.id,i[A]=d.blend,a.set(d.keys,A*4),r.set(d.weights,A*4)}return{nx:o.nx,ny:o.ny,positions:Array.from(o.rest),pins:Array.from(o.pins),ids:t,keys:a,weights:r,blend:i}})}var P4=1/30;function D2(e,o,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(t){let a=this.bind(t);for(;!a.next().done;);},async prepare(t,a){let r=this.bind(t),i=performance.now();for(;!r.next().done;)performance.now()-i<4||(await a(),i=performance.now())},*bind(t){let a=t.geometry,r=a.attributes.position,i=Float32Array.from(r.array),A=r.count;t.updateWorldMatrix(!0,!1);for(let T=0;T<A;T++)i[T*3+1]=-r.getZ(T),i[T*3+2]=r.getY(T);let d=t.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(d),m=new e.Vector3(u.z,0,-u.x),f=T=>.208+.12*T*T,s=new Uint8Array(A),h=Int32Array.from({length:A},(T,R)=>R),c=T=>{for(;h[T]!==T;)h[T]=h[h[T]],T=h[T];return T},p=(T,R)=>{s[T]&&s[R]&&(h[c(T)]=c(R))},g=new Map;for(let T=0;T<A;T++){T%2048||(yield);let R=i[T*3],D=i[T*3+2];if(s[T]=Math.abs(R)<.858&&D<f(R)-.012,!s[T])continue;let k=R>.704?1:0,_=Math.round(R*1e4),G=Math.round(i[T*3+1]*1e4),H=Math.round(D*1e4),F=Math.abs(_)<5e4&&Math.abs(G)<5e4&&Math.abs(H)<5e4?(((_+5e4)*100001+(G+5e4))*100001+(H+5e4))*2+k:`${_},${G},${H},${k}`;g.has(F)?p(T,g.get(F)):g.set(F,T)}let B=a.index?.array||Uint32Array.from({length:A},(T,R)=>R);for(let T=0;T<B.length;T+=3)for(let R=0;R<3;R++){!R&&!(T%6144)&&(yield);let D=B[T+R],k=B[T+(R+1)%3];i[D*3]>.704==i[k*3]>.704&&p(D,k)}let y=new Map;for(let T=0;T<A;T++){if(T%4096||(yield),!s[T])continue;let R=c(T);y.has(R)||y.set(R,[]),y.get(R).push(T)}let x=[...y.values()].filter(T=>T.length>150),b=.004,w=.003,v=new Map,l=new Uint8Array(A),E=(T,R,D)=>Math.abs(T)<5e4&&Math.abs(R)<5e4&&Math.abs(D)<5e4?((T+5e4)*100001+(R+5e4))*100001+(D+5e4):`${T},${R},${D}`,I=0;for(let T=0;T<x.length;T++)for(let R of x[T]){I++%1024||(yield),l[R]=1;let D=E(Math.floor(i[R*3]/b),Math.floor(i[R*3+1]/b),Math.floor(i[R*3+2]/b));v.has(D)||v.set(D,[]),v.get(D).push({id:R,garment:T})}for(let T=0;T<A;T++)if(s[T]&&!l[T]){I++%384||(yield);let R=i[T*3],D=i[T*3+1],k=i[T*3+2],_=Math.floor(R/b),G=Math.floor(D/b),H=Math.floor(k/b),F=-1,P=w*w;for(let L=-1;L<=1;L++)for(let O=-1;O<=1;O++)for(let U=-1;U<=1;U++)for(let V of v.get(E(_+L,G+O,H+U))||[]){let ee=V.id*3,q=R-i[ee],N=D-i[ee+1],W=k-i[ee+2],oe=q*q+N*N+W*W;oe<P&&(P=oe,F=V.garment)}F>=0&&x[F].push(T)}yield,R2(t),a.computeBoundingSphere(),t.boundingSphere=a.boundingSphere.clone(),t.boundingSphere.radius+=3,t.frustumCulled=!0;let C=new Int8Array(A).fill(-1);x.forEach((T,R)=>{for(let D of T)C[D]=R});let S=this.line=Eu(a,T=>C[T]>=0);a.index&&a.setIndex(S.thin(a.index)),this.position=a.attributes.position,this.normal=a.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let M=[];for(let T of x){let R=1/0,D=-1/0,k=1/0;for(let V of T)R=Math.min(R,i[V*3]),D=Math.max(D,i[V*3]),k=Math.min(k,i[V*3+2]);let _=d.getMaxScaleOnAxis(),G=(D-R)*_,H=Math.max(5,Math.ceil(G/.09)+1),F=Math.max(5,Math.ceil((f((R+D)/2)-k)*_/.09)+1),P=[],L=new e.Vector3;for(let V=0;V<F;V++)for(let ee=0;ee<H;ee++){let q=R+(D-R)*ee/(H-1),N=V/(F-1);L.set(q,0,f(q)+(k-f(q))*N).applyMatrix4(d),P.push(...L.toArray())}let O=new Ci({nx:H,ny:F,positions:P,pins:[0,H-1]}),U=[];for(let V of T){I++%1024||(yield);let ee=i[V*3],q=i[V*3+2],N=Math.max(0,Math.min(H-1.00001,(ee-R)/(D-R)*(H-1))),W=Math.max(0,Math.min(F-1.00001,(f(ee)-q)/(f(ee)-k)*(F-1))),oe=Math.floor(N),ne=Math.floor(W),te=N-oe,J=W-ne,K=[ne*H+oe,ne*H+oe+1,(ne+1)*H+oe,(ne+1)*H+oe+1],Y=[(1-te)*(1-J),te*(1-J),(1-te)*J,te*J],se=(f(ee)-q)*_,ie=Math.min(1,Math.max(0,(se-.03)/.09));U.push({id:V,keys:K,weights:Y,blend:ie})}this.garments.push({patch:O,binding:U,normal:m}),M.push({ids:T,w:(D-R)*_,x:(R+D)/2,at:V=>[(i[V*3]-R)*_,(f(i[V*3])-i[V*3+2])*_]})}yield;let Q=pu(A,M.sort((T,R)=>T.x-R.x),a.index?.array),z=M.map(T=>{let R=Math.ceil(T.w*100)+1,D=new Float64Array(R),k=new Uint16Array(R);for(let _ of T.ids)if(Q[_*4+1]<900){let H=Math.min(R-1,Math.floor(Q[_*4]/100));D[H]+=Q[_*4+2],k[H]++}return _=>{let G=_*100-.5,H=Math.floor(G),F=P=>{for(let L=0;L<9;L++)for(let O of[P-L,P+L])if(O>=0&&O<R&&k[O])return D[O]/k[O];return 0};return F(H)+(F(H+1)-F(H))*(G-H)}});for(let T of S.strays){let R=-1,D=null,k=.1;M.forEach((_,G)=>{let H=_.at(T),F=Math.max(-H[0],H[0]-_.w,0);(F<k||F===k&&R>=0&&_.w<M[R].w)&&(k=F,R=G,D=[Math.min(_.w,Math.max(0,H[0])),Math.max(0,H[1])])}),R>=0&&(Q[T*4]=D[0]*1e4,Q[T*4+1]=D[1]*1e4,Q[T*4+2]=z[R](D[0]),Q[T*4+3]=R+2)}a.setAttribute("aCloth",new e.BufferAttribute(Q,4)),this.mesh=t,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((T,R)=>T+R.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(t){let a;try{a=new Worker(t.url,{type:"module"})}catch(m){console.warn("cloth worker unavailable, solving on the main thread",m);return}let r=this.mesh.geometry,i=r.index?Int32Array.from(r.index.array):Int32Array.from({length:this.position.count},(m,f)=>f);a.onmessage=m=>{let f=m.data;if(f.type==="ready"){this.affected=f.affected,this.normal.array.set(f.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(f.type==="result"){let s=new Float32Array(f.data),h=s.length,c=this.from;if(!this.to)this.from=s.slice();else if(this.alpha===1)this.from=this.to;else{let B=this.from,y=this.to,x=this.alpha;for(let b=0;b<h;b++)B[b]+=(y[b]-B[b])*x;c=y}let p=performance.now(),g=this.lastResultAt?(p-this.lastResultAt)/1e3:0;this.lastResultAt=p,this.to=s,this.alpha=0,this.blendDt=Math.max(f.dt||0,Math.min(g,.25),.001),this.buffer=c?c.buffer:null,this.inFlight=!1,this.lastMaxStretch=f.maxStretch}},a.onerror=m=>{console.warn("cloth worker failed, solving on the main thread",m.message||m),this.worker=null,this.workerReady=!1,this.inFlight=!1};let A=Float32Array.from(this.rest),d=N4(this),u=[i.buffer,A.buffer];for(let m of d)u.push(m.keys.buffer,m.weights.buffer,m.blend.buffer,m.ids.buffer);a.postMessage({type:"init",rest:A,index:i,garments:d,dir:t.dir,top:t.top},u),this.worker=a,this.cfg=t},step(t){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+t,P4);let i=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(i&&this.ran>8)){let[A,d]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:A,adv:d,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+t/this.blendDt),i)return;let A=this.from,d=this.to,u=this.alpha,m=this.position.array,f=this.normal.array,s=this.affected;for(let h=0;h<s.length;h++){let c=s[h]*3,p=h*6;m[c]=A[p]+(d[p]-A[p])*u,m[c+1]=A[p+1]+(d[p+1]-A[p+1])*u,m[c+2]=A[p+2]+(d[p+2]-A[p+2])*u;let g=A[p+3]+(d[p+3]-A[p+3])*u,B=A[p+4]+(d[p+4]-A[p+4])*u,y=A[p+5]+(d[p+5]-A[p+5])*u,x=Math.sqrt(g*g+B*B+y*y)||1;f[c]=g/x,f[c+1]=B/x,f[c+2]=y/x}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let a=this.position.array,r=this.normal.array;for(let{patch:i,binding:A}of this.garments){i.step(t,o);for(let{id:d,keys:u,weights:m,blend:f}of A)for(let s=0;s<3;s++){let h=0;for(let c=0;c<4;c++)h+=(i.x[u[c]*3+s]-i.rest[u[c]*3+s])*m[c];a[d*3+s]=this.rest[d*3+s]+h*f,r[d*3+s]=this.restNormal[d*3+s]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),T2(this.normal.array,this.joined||=k2(this.rest,this.mesh.geometry.index.array))}}}function z2({islandTop:e,clothWorkerUrl:o,syncCloth:n,field:t=[160,80]}){let a={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new Z(.9207,.3903,0)}},r=e;function i(y,x){let b=Math.sin(y*127.1+x*311.7)*43758.5453;return b-Math.floor(b)}let A=new Float64Array(256*6).fill(NaN);function d(y,x,b){A[y]=x,A[y+1]=b,A[y+2]=i(x,b),A[y+3]=i(x+1,b),A[y+4]=i(x,b+1),A[y+5]=i(x+1,b+1)}function u(y,x){let b=((x&15)*16+(y&15))*6;return(A[b]!==y||A[b+1]!==x)&&d(b,y,x),b+2}function m(y,x){let b=Math.floor(y),w=Math.floor(x),v=y-b,l=x-w;v=v*v*(3-2*v),l=l*l*(3-2*l);let E=u(b,w),I=A[E],C=A[E+1],S=A[E+2],M=A[E+3];return(I*(1-v)+C*v)*(1-l)+(S*(1-v)+M*v)*l}let f=Ds.toHalfFloat;function s(){let y=0,x=0;for(;y===0;)y=Math.random();for(;x===0;)x=Math.random();return Math.sqrt(-2*Math.log(y))*Math.cos(2*Math.PI*x)}let h={x:NaN,y:NaN,z:NaN},c={dir:new Te(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(y){let b=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*y+b*Math.sqrt(y)*s(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*y,a.spd.value=this.U,a.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(y,x,b,w){return h.x=y,h.y=x,h.z=b,this.atPoint(h,w)},atPoint({x:y,y:x,z:b},w){let v=this.dir,l=y*v.x+b*v.y-this.adv,E=-y*v.y+b*v.x,I=m(l*.04,E*.1),C=m(l*.17+7.3,E*.24-3.1),S=.45+1*I+.35*(C-.5),M=.55+.45*Math.min(Math.max((x-r+.4)/5,0),1),Q=this.U*S*M,z=(C-.5)*.45,T=Math.cos(z),R=Math.sin(z);return w.x=Q*(v.x*T-v.y*R),w.y=Q*(v.x*R+v.y*T),w}},p={W:t[0],H:t[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Te},uSize:{value:new Te(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(y){this.box=y;let x=this.W*this.H;this.d=new Float32Array(x*2),this.v=new Float32Array(x*2),this.w0=new Float32Array(x);for(let b=0;b<this.H;b++)for(let w=0;w<this.W;w++)this.w0[b*this.W+w]=2*Math.PI*(1.15+.09*(m(w*.11,b*.13)-.5));this.data=new Uint16Array(x*4),this.tex=new jo(this.data,this.W,this.H,No,Ho),this.tex.minFilter=this.tex.magFilter=Ao,this.tex.wrapS=this.tex.wrapT=Gi,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(y.min.x,y.min.z),this.uSize.value.set(y.max.x-y.min.x,y.max.z-y.min.z)},step(y){if(!this.box)return;let{W:x,H:b,d:w,v,w0:l,data:E}=this,I=this.uSize.value.x/x,C=this.uSize.value.y/b,S=this.uMin.value.x,M=this.uMin.value.y,Q=.38,z=.7,T=.16,R=3,D=c.dir.x,k=c.dir.y,_=c.adv,G=c.U,H=.55+.45*Math.min(Math.max((r+.4-r+.4)/5,0),1),F=NaN,P=NaN,L=0,O=0,U=0,V=0,ee=NaN,q=NaN,N=0,W=0,oe=0,ne=0;for(let te=0;te<b;te++){let J=M+(te+.5)*C,K=J*k,Y=J*D;for(let se=0;se<x;se++){let ie=te*x+se,re=ie*2,fe=S+(se+.5)*I,Ae=fe*D+K-_,we=-fe*k+Y,Ee=Ae*.04,ve=we*.1,Qe=Math.floor(Ee),be=Math.floor(ve);if(Ee-=Qe,ve-=be,Ee=Ee*Ee*(3-2*Ee),ve=ve*ve*(3-2*ve),Qe!==F||be!==P){F=Qe,P=be;let it=u(Qe,be);L=A[it],O=A[it+1],U=A[it+2],V=A[it+3]}let ce=(L*(1-Ee)+O*Ee)*(1-ve)+(U*(1-Ee)+V*Ee)*ve;if(Ee=Ae*.17+7.3,ve=we*.24-3.1,Qe=Math.floor(Ee),be=Math.floor(ve),Ee-=Qe,ve-=be,Ee=Ee*Ee*(3-2*Ee),ve=ve*ve*(3-2*ve),Qe!==ee||be!==q){ee=Qe,q=be;let it=u(Qe,be);N=A[it],W=A[it+1],oe=A[it+2],ne=A[it+3]}let le=(N*(1-Ee)+W*Ee)*(1-ve)+(oe*(1-Ee)+ne*Ee)*ve,xe=G*(.45+1*ce+.35*(le-.5))*H,ze=(le-.5)*.45,Le=Math.cos(ze),Ge=Math.sin(ze),ye=xe*(D*Le-k*Ge),qe=xe*(D*Ge+k*Le),Ce=Math.sqrt(ye*ye+qe*qe),Fe=l[ie],X=se>0?re-2:re,ge=se<x-1?re+2:re,Be=te>0?re-2*x:re,Oe=te<b-1?re+2*x:re,ke=w[X]+w[ge]+w[Be]+w[Oe]-4*w[re],dt=w[X+1]+w[ge+1]+w[Be+1]+w[Oe+1]-4*w[re+1],rt=z*Ce*ye-Fe*Fe*w[re]-2*Q*Fe*v[re]+R*ke,Ct=z*Ce*qe-Fe*Fe*w[re+1]-2*Q*Fe*v[re+1]+R*dt;v[re]+=rt*y,v[re+1]+=Ct*y,w[re]+=v[re]*y,w[re+1]+=v[re+1]*y;let ht=Math.sqrt(w[re]*w[re]+w[re+1]*w[re+1]);ht>T&&(w[re]*=T/ht,w[re+1]*=T/ht),E[ie*4]=f(w[re]),E[ie*4+1]=f(w[re+1]),E[ie*4+2]=f(Ce)}}this.tex.needsUpdate=!0}},g=new Te,B=D2(Ve,(y,x,b)=>(c.at(y,x,b,g),[g.x,g.y]),n?null:{url:o,dir:c.dir.toArray(),top:r,state:()=>[c.U,c.adv]});return{WIND:a,Wind:c,Grass:p,Cloth:B}}function _2({onReport:e,onEnd:o}){let n=document.getElementById("loading"),t=n&&n.querySelector(".fill"),a=n&&n.querySelector(".pct"),r=-1,i=0,A=0,d=0,u="loading",m=h=>{if(!Number.isFinite(h))return;i=Math.max(i,Math.min(1,h));let c=i===1?100:Math.min(99,Math.round(i*100));c!==r&&(r=c,n?.report?.(c),t&&(t.style.transform="scaleX("+c/100+")"),a&&(a.textContent=c+"%"),n&&n.setAttribute("aria-valuenow",String(c)))},f=h=>{Number.isFinite(h)&&(A=Math.max(A,h),m(A))},s=h=>{clearInterval(d),d=setInterval(()=>{if(i>=h-5e-4){clearInterval(d);return}m(Math.max(A,i+(h-i)*.08))},120)};return m(.02),e(h=>{if(h.type==="progress"&&h.total)f(.02+.43*Math.min(1,h.loaded/h.total));else if(h.type==="stage"){let c={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[h.stage];c&&typeof h.frac=="number"?(clearInterval(d),f(c[0]+(c[1]-c[0])*Math.min(1,h.frac))):c&&(f(c[0]),s(h.stage==="warming"?.855:c[1]))}else h.type==="ready"&&(clearInterval(d),f(1))}),addEventListener("message",h=>{h.origin!==location.origin||h.source!==window.parent||!h.data||u==="done"||h.data.isola==="progress"&&typeof h.data.f=="number"&&f(Math.min(.99,h.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(d),o())},get state(){return u}}}var G4=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),L2=e=>Math.atan2(Math.sin(e),Math.cos(e)),F2=1.9;function H2({camera:e,canvas:o,FLY:n,moving:t,groundY:a,trunk:r,onChange:i,enabled:A}){let d={eye:.62,yawOff:null,pitch:.035},u=()=>{if(d.yawOff!==null)return d.yawOff;let H=Math.min(1,Math.max(0,(innerWidth/innerHeight-1)/1.4));return-2.65+.3*H*H*(3-2*H)},m=null,f=[],s="free",h=null,c=new pA,p=new Te,g=new Z;function B(H){H.updateWorldMatrix(!0,!1);let F=H.geometry;F.boundingBox||F.computeBoundingBox();let P=F.boundingBox.clone(),L=F.attributes.position,O=-1/0,U=new Z,V=(P.max.x-P.min.x)*.2,ee=(P.min.z+P.max.z)/2;if(L&&L.array)for(let oe=0;oe<L.count;oe++)U.fromBufferAttribute(L,oe),Math.abs(U.x)<V&&U.z>ee&&U.y>O&&(O=U.y);Number.isFinite(O)||(O=P.min.y+(P.max.y-P.min.y)*.4);let q=H.matrixWorld.clone(),N=new Z(0,O,ee+(P.max.z-ee)*.15).applyMatrix4(q),W=new Z().setFromMatrixColumn(q,2);W.y=0,W.normalize(),m={mat:q,inv:q.clone().invert(),bb:P,seat:N,fwd:W}}function y(H,F=0){H.updateWorldMatrix(!0,!1);let P=H.geometry;P.boundingBox||P.computeBoundingBox();let L=P.boundingBox.clone();F&&L.expandByScalar(-F),f.push({inv:H.matrixWorld.clone().invert(),bb:L})}let x=new Z,b=new Z,w=new lt,v=new Wi,l=new Z;function E(H,F,P,L,O){if(x.copy(P.origin).applyMatrix4(H),b.copy(P.direction).transformDirection(H),w.copy(F),L){let U=new Z().setFromMatrixColumn(O,0).length(),V=new Z().setFromMatrixColumn(O,1).length(),ee=new Z().setFromMatrixColumn(O,2).length();w.min.x-=L/U,w.max.x+=L/U,w.min.y-=L/V,w.max.y+=L/V,w.min.z-=L/ee,w.max.z+=L/ee}return v.set(x,b),v.intersectBox(w,l)?l.applyMatrix4(H.clone().invert()).distanceTo(P.origin):1/0}function I(H,F,P){if(!m||!A())return!1;let L=o.getBoundingClientRect();p.set((H-L.left)/L.width*2-1,-((F-L.top)/L.height)*2+1),e.updateMatrixWorld(),c.setFromCamera(p,e);let O=c.ray,U=m.seat.distanceTo(O.origin),V=L.height/2/Math.tan(e.fov*Math.PI/360),ee=Math.max(.05,(P?14:4)*U/V),q=E(m.inv,m.bb,O,ee,m.mat);if(!Number.isFinite(q))return!1;for(let N of f)if(E(N.inv,N.bb,O,0,null)<q-.3)return!1;if(r()){let N=r(),W=O.origin.x-N.x,oe=O.origin.z-N.z,ne=O.direction.x,te=O.direction.z,J=ne*ne+te*te,K=2*(W*ne+oe*te),Y=W*W+oe*oe-.6*.6,se=K*K-4*J*Y;if(J>1e-9&&se>0){let ie=(-K-Math.sqrt(se))/(2*J);if(ie>0&&ie<q-.3&&O.origin.y+O.direction.y*ie<N.top)return!1}}return!0}function C(){return{pos:m.seat.clone().add(g.set(0,d.eye,0)),yaw:L2(Math.atan2(-m.fwd.x,-m.fwd.z)+u()),pitch:d.pitch}}function S(){let H=g.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),F=m.seat.clone().applyMatrix4(m.inv),P=H.clone().transformDirection(m.inv),L=new Z;m.mat.decompose(new Z,new Xt,L);let O=1/0;for(let ee of["x","z"])Math.abs(P[ee])>1e-6&&(O=Math.min(O,((P[ee]>0?m.bb.max[ee]+F2/L[ee]:m.bb.min[ee]-F2/L[ee])-F[ee])/P[ee]));let U=F.addScaledVector(P,O).applyMatrix4(m.mat).addScaledVector(H,.35),V=r();if(V){let ee=U.x-V.x,q=U.z-V.z,N=Math.hypot(ee,q);if(N<V.r+.2){let W=(V.r+.2)/Math.max(N,.001);U.x=V.x+ee*W,U.z=V.z+q*W}}return U.y=Math.max(1.2,a(U.x,U.z)+1.8),{pos:U,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function M(H,F,P){h={from:{pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch},to:H,t:0,T:F,next:P,lift:P==="seated"?Math.min(3,e.position.distanceTo(H.pos)*.06):0}}function Q(H){if(!m||s==="in"||s==="seated")return;let F=C(),P=e.position.distanceTo(F.pos);s="in",i(!0),M(F,H?0:Math.min(4.2,1.5+P/45),"seated"),H&&T(0)}function z(){s!=="seated"&&s!=="in"||(s="out",i(!1),M(S(),1,"free"))}function T(H){if(s!=="free"){if((s==="seated"||s==="in")&&t()&&z(),n.vel.set(0,0,0),h){h.t+=H;let F=h.T>0?G4(h.t/h.T):1,P=h.from,L=h.to;e.position.lerpVectors(P.pos,L.pos,F),e.position.y+=h.lift*Math.sin(Math.PI*F),n.yaw=P.yaw+L2(L.yaw-P.yaw)*F,n.pitch=P.pitch+(L.pitch-P.pitch)*F,n.lookX=n.lookY=0,e.rotation.set(n.pitch,n.yaw,0,"YXZ"),F>=1&&(s=h.next,h=null);return}s==="seated"&&(e.position.copy(C().pos),n.pitch=Math.max(-.2,Math.min(.55,n.pitch)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let R=null,D=0,k=0,_=!1;o.addEventListener("pointerdown",H=>{H.isPrimary&&H.button===0&&(R={id:H.pointerId,x:H.clientX,y:H.clientY,t:performance.now()})}),addEventListener("pointerup",H=>{let F=R;if(R=null,!F||H.pointerId!==F.id)return;let P=H.pointerType!=="mouse",L=P?12:6;Math.hypot(H.clientX-F.x,H.clientY-F.y)>L||performance.now()-F.t>600||s==="free"&&I(H.clientX,H.clientY,P)&&Q(!1)}),o.addEventListener("pointermove",H=>{if(H.pointerType!=="mouse"||H.buttons){_&&G(!1);return}let F=H.clientX,P=H.clientY,L=()=>{D=performance.now(),G(s==="free"&&I(F,P,!1))};clearTimeout(k),performance.now()-D>60?L():k=setTimeout(L,60)}),o.addEventListener("pointerleave",()=>G(!1));function G(H){H!==_&&(_=H,document.body.classList.toggle("over-bench",H))}return{addBench:B,addOccluder:y,tick:T,sit:Q,stand:z,pose:C,holds:()=>s!=="free",release(){s!=="free"&&(s="free",h=null,i(!1))},get state(){return s},get info(){return m&&{seat:m.seat.toArray(),fwd:m.fwd.toArray(),ground:a(m.seat.x,m.seat.z)}},LOOK:d}}function N2(e,o){let n=e.matrixWorld.clone().invert(),t=new je,a=r0(n),r=new co,i=new lt,A=new Z,d=new Z,u=[],m=new WeakMap;function f(g){if(!g.isPerspectiveCamera||g.isArrayCamera||!e.visible)return 0;g.updateWorldMatrix(!0,!1),t.multiplyMatrices(n,g.matrixWorld),A.setFromMatrixPosition(t);let B=A.z>o.z[1]?1:A.z<o.z[0]?-1:0;if(!B||A.y<.2||A.y>3.2)return 0;let y=o.z[B>0?1:0];if(Math.abs(A.z-y)>5)return 0;t.multiply(g.projectionMatrixInverse);for(let x=0;x<4;x++)if(d.set(x&1?1:-1,x&2?1:-1,-1).applyMatrix4(t),(d.z-y)*B<.1||(d.sub(A),d.z*B>=0)||(d.multiplyScalar((y-.4*B-A.z)/d.z).add(A),!(d.x>o.x[0]+.6&&d.x<o.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return B}function s(g){g?.visible&&(g.visible=!1,u.push(g))}function h(g,B){if(!g.visible||g.castShadow||!g.geometry.boundingBox)return;let y=m.get(g);y||(g.updateWorldMatrix(!0,!1),y=g.geometry.boundingBox.clone().applyMatrix4(t.multiplyMatrices(n,g.matrixWorld)),m.set(g,y)),(B>0?y.max.z<o.z[1]-1.5:y.min.z>o.z[0]+1.5)&&s(g)}function c(g,B,y,x,b){let w=f(g);if(w){if(s(B),b){t.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse).multiply(e.matrixWorld),r.setFromProjectionMatrix(t);let v=o.z[w>0?1:0],l=(E,I)=>{!E.visible||!E.geometry.boundingBox||(i.copy(a.local(E,I)),w>0?i.min.z=Math.max(i.min.z,v-.45):i.max.z=Math.min(i.max.z,v+.45),(i.isEmpty()||!r.intersectsBox(i))&&a.omit(E))};for(let{mesh:E,drift:I}of b)l(E,I);for(let E of y)l(E.mesh,1.05);for(let E of x)for(let I of E.meshes)l(I,1.05);return}for(let v of y)h(v.mesh,w);for(let v of x)for(let l of v.meshes)h(l,w)}}function p(){for(a.end();u.length;)u.pop().visible=!0}return{covered:f,begin:c,end:p}}var O4="6.0.21",W4="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function P2(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var q2=typeof window>"u";function U4(e,o){if(!o)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),t=/Version\/(\d+)/.exec(e),a=n?parseInt(n[1],10):void 0,r=t?parseInt(t[1],10):void 0;return a!==void 0&&r!==void 0?a>=7&&r>a?r:a:a??r}var mr=(()=>{if(q2)return;let{userAgent:e,platform:o,maxTouchPoints:n}=window.navigator,t=/(iphone|ipod|ipad)/i.test(e),a=o==="iPad"||o==="MacIntel"&&n>0,r=/android/i.test(e),i=U4(e,t||a);return{isIpad:a,isMobile:r||t||a,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:i}})(),G2=34962;function q4(e,o,n){if(!n)return[o];let t="801621810",a="8016218135",r="80162181161",i=mr?.isIpad?[["a7",r,12],["a8",a,15],["a8x",a,15],["a9",a,15],["a9x",a,15],["a10",a,15],["a10x",a,15],["a12",t,15],["a12x",t,15],["a12z",t,15],["a14",t,15],["a15",t,15],["a16",t,15],["a17 pro",t,15],["m1",t,15],["m2",t,15],["m3",t,15],["m4",t,15],["m5",t,15]]:[["a7",r,12],["a8",a,12],["a9",a,15],["a10",a,15],["a11",t,15],["a12",t,15],["a13",t,15],["a14",t,15],["a15",t,15],["a16",t,15],["a17 pro",t,15],["a18",t,15],["a18 pro",t,15],["a19",t,15],["a19 pro",t,15]];if(!(mr?.iOSVersion!==void 0&&mr.iOSVersion>=14)){let A=j4(e);if(A==="80162181255")i=i.filter(([,,d])=>d>=14);else{let d=i.filter(([,u])=>u===A);d.length&&(i=d)}}return i=Y4(i,mr?.iOSVersion,!!mr?.isIpad),i.map(([A])=>`apple ${A} gpu`)}var V4=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function K4(e,o){let n=V4.findLast(t=>e>=t.minIOS);return n?o?n.ipad:n.iphone:0}function Y4(e,o,n){if(!o)return e;let t=K4(o,n);return t?e.filter(([a])=>{if(a.startsWith("m"))return!0;let r=/^a(\d+)/.exec(a);return r?parseInt(r[1],10)>=t:!0}):e}function j4(e){let o=e.createShader(35633),n=e.createShader(35632),t=e.createProgram();if(!(n&&o&&t))return;e.shaderSource(o,`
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
  `),e.compileShader(o),e.compileShader(n),e.attachShader(t,o),e.attachShader(t,n),e.linkProgram(t),e.detachShader(t,o),e.detachShader(t,n),e.deleteShader(o),e.deleteShader(n),e.useProgram(t);let a=e.createBuffer();e.bindBuffer(G2,a),e.bufferData(G2,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let r=e.getAttribLocation(t,"aPosition");e.vertexAttribPointer(r,3,5126,!1,0,0),e.enableVertexAttribArray(r),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let i=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,i),e.deleteProgram(t),e.deleteBuffer(a),i.join("")}function J4(e,o,n){return o==="apple gpu"?q4(e,o,n):[o]}function Si(e){"@babel/helpers - typeof";return Si=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(o){return typeof o}:function(o){return o&&typeof Symbol=="function"&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},Si(e)}function X4(e,o){if(Si(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var t=n.call(e,o||"default");if(Si(t)!="object")return t;throw TypeError("@@toPrimitive must return a primitive value.")}return(o==="string"?String:Number)(e)}function $4(e){var o=X4(e,"string");return Si(o)=="symbol"?o:o+""}function Z4(e,o,n){return(o=$4(o))in e?Object.defineProperty(e,o,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[o]=n,e}var O2=class extends Error{constructor(...e){super(...e),Z4(this,"name","OutdatedBenchmarksError")}};function ey(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var Yf=[],W2=[];function ty(e,o){if(e===o)return 0;let n=e;e.length>o.length&&(e=o,o=n);let t=e.length,a=o.length;for(;t>0&&e.charCodeAt(t-1)===o.charCodeAt(a-1);)t--,a--;let r=0;for(;r<t&&e.charCodeAt(r)===o.charCodeAt(r);)r++;if(t-=r,a-=r,t===0)return a;let i,A=0,d,u,m=0,f=0;for(;m<t;)W2[m]=e.charCodeAt(r+m),Yf[m]=++m;for(;f<a;)for(i=o.charCodeAt(r+f),d=f++,A=f,m=0;m<t;m++)u=i===W2[m]?d:d+1,d=Yf[m],A=Yf[m]=d>A?u>A?A+1:u:u>d?d+1:u;return A}function oy(e){return e.split(/[.,()[\]/\s]/g).sort().filter((o,n,t)=>n===0||o!==t[n-1]).join(" ")}function ny(e,o=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:o,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function ry(e){return e!=null}var V2=async({mobileTiers:e=[0,15,30,60],desktopTiers:o=[0,15,30,60],override:n={},glContext:t,failIfMajorPerformanceCaveat:a=!1,benchmarksURL:r=`https://unpkg.com/@pmndrs/detect-gpu@${O4}/dist/benchmarks`}={})=>{let i={},A=!1;if(q2)return{tier:0,type:"SSR"};let{isIpad:d=!!mr?.isIpad,isMobile:u=!!mr?.isMobile,screenSize:m=window.screen,loadBenchmarks:f=async v=>{let[l,...E]=await fetch(`${r}/${v}`).then(I=>I.json());if(parseInt(l.split(".")[0],10)<4)throw new O2("Detect GPU benchmark data is out of date. Please update to version 4x");return E}}=n,{renderer:s}=n,h=v=>{let l=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let E of l)if(v.includes(E))return E};async function c(v){let l=h(v);if(!l)return;let E=`${u?"m":"d"}-${l}${d?"-ipad":""}.json`,I=i[E]=i[E]??f(E),C;try{C=await I}catch(P){if(P instanceof O2)throw P;A=!0;return}let S=ey(v),M=C.filter(([,P])=>P===S);M.length||(M=C.filter(([P])=>P.includes(v)));let Q=M.length;if(Q===0)return;let z=oy(v),[T,,,,R]=Q>1?M.map(P=>[P,ty(z,P[2])]).sort(([,P],[,L])=>P-L)[0][0]:M[0],D=Number.MAX_VALUE,k,{devicePixelRatio:_}=window,G=m.width*_*m.height*_;for(let P of R){let[L,O]=P,U=L*O,V=Math.abs(G-U);V<D&&(D=V,k=P)}if(!k)return;let[,,H,F]=k;return[D,H,T,F]}let p=(v,l,E,I,C)=>({device:C,fps:I,gpu:E,isMobile:u,tier:v,type:l}),g,B="";if(s)s=P2(s),g=[s];else{let v=t||ny(mr?.isSafari12,a);if(!v)return p(0,"WEBGL_UNSUPPORTED");let l=mr?.isFirefox?null:v.getExtension("WEBGL_debug_renderer_info");if(s=l?v.getParameter(l.UNMASKED_RENDERER_WEBGL):v.getParameter(v.RENDERER),!s)return p(1,"FALLBACK");B=s,s=P2(s),g=J4(v,s,u)}if(!u&&s==="apple gpu")return p(U2(60,o),"BENCHMARK","apple m-series",60);let y=(await Promise.all(g.map(c))).filter(ry).sort(([v=Number.MAX_VALUE,l],[E=Number.MAX_VALUE,I])=>v===E?l-I:v-E);if(!y.length){let v=s.replace(/,/g,""),l=W4.find(E=>v.includes(E));return l?p(0,"BLOCKLISTED",l):A?p(1,"BENCHMARK_FETCH_FAILED",`${s} (${B})`):p(1,"FALLBACK",`${s} (${B})`)}let[,x,b,w]=y[0];return x===-1?p(0,"BLOCKLISTED",b,x,w):p(U2(x,u?e:o),"BENCHMARK",b,x,w)};function U2(e,o){for(let n=o.length-1;n>=0;n--)if(e>=o[n])return n;return 0}var jf=5e4,K2=e=>e.isInterleavedBufferAttribute?e.data:e,Jf=e=>{let o=e.getWorldScale(new Z);return Math.max(o.x,o.y,o.z)||1};function Y2(e,o){let n=new Set;for(let a of o){for(let r of Object.values(a.geometry.attributes))n.add(K2(r));a.geometry.index&&n.add(a.geometry.index)}let t=[];return e.traverse(a=>{a.isMesh&&a.geometry&&Object.values(a.geometry.attributes).some(r=>n.has(K2(r)))&&t.push(a)}),t}function j2(e,o,{workerUrl:n,ratio:t=.2,error:a=.03,far:r=null,farOnly:i=[],keep:A=new Set}){return new Promise((d,u)=>{let m;try{m=new Worker(n,{type:"module"})}catch(g){u(g);return}let f=[],s=performance.now(),h=0,c=(g,B,y,x)=>{let b=g.geometry,w=b.index,v=b.attributes.position;if(!w||!w.array||!v||b.groups.length)return;let l=v.count,E=new Float32Array(l*3);for(let C=0;C<l;C++)E[C*3]=v.getX(C),E[C*3+1]=v.getY(C),E[C*3+2]=v.getZ(C);let I=new Uint32Array(w.array);f.push({id:h,o:g,level:B,before:I.length/3,n:l}),m.postMessage({id:h++,index:I,positions:E,target:Math.max(3,Math.floor(I.length*y/3)*3),error:x/Jf(g),lock:B==="near"},[I.buffer,E.buffer])};for(let g of e)c(g,"near",g.userData.lightenRatio||t,g.userData.lightenError||a),r&&c(g,"far",r.ratio,r.error);if(r)for(let g of i)c(g,"far",r.ratio,r.error);if(!f.length){m.terminate(),d([]);return}let p=new Map;m.onerror=g=>{m.terminate(),u(g.error||new Error(g.message))},m.onmessage=({data:{id:g,index:B}})=>{if(p.set(g,B),p.size<f.length)return;m.terminate();for(let b of o)b.geometry.dispose();let y=new Map;for(let b of f){let w=p.get(b.id),v=new Ie(b.n<=65536?new Uint16Array(w):w,1),l=b.o.userData.lod||(b.o.userData.lod={near:b.o.geometry.index,far:null,on:"near"});b.level==="near"?(b.o.geometry.setIndex(v),l.near=v):l.far=v;let E=y.get(b.o)||y.set(b.o,[b.o.name,b.before,b.before,b.before]).get(b.o);E[b.level==="near"?2:3]=w.length/3}for(let b of o)A.has(b.geometry)||Da(b,new Set);let x=[...y.values()];x.forEach(b=>b.push(Math.round(performance.now()-s))),d(x)}})}function J2(e){return e.filter(o=>o.geometry.index&&o.geometry.index.array&&o.geometry.attributes.position&&!o.geometry.groups.length).map(o=>{let n=o.geometry.attributes.position,t=n.count,a=new Float32Array(t*3);for(let r=0;r<t;r++)a[r*3]=n.getX(r),a[r*3+1]=n.getY(r),a[r*3+2]=n.getZ(r);return{o,positions:a,index:new Uint32Array(o.geometry.index.array),n:t,scale:Jf(o)}})}function X2(e,{workerUrl:o,ratio:n=.04,error:t=.4,fine:a=null}){return new Promise((r,i)=>{let A;try{A=new Worker(o,{type:"module"})}catch(s){i(s);return}let d=performance.now(),u=new Map,m=[];for(let s of e)if(s.before=s.index.length/3,m.push({j:s,ratio:n,error:t}),a)for(let h of a.errors)m.push({j:s,ratio:0,error:h,fine:!0});let f=m.length;if(!f){A.terminate(),r([]);return}A.onerror=s=>{A.terminate(),i(s.error||new Error(s.message))},A.onmessage=({data:{id:s,index:h}})=>{let{j:c,error:p,fine:g}=m[s],B=new Ie(c.n<=65536?new Uint16Array(h):h,1),y=u.get(c)||u.set(c,[c.o.name,c.before,0]).get(c),x=c.o.userData.lod||(c.o.userData.lod={near:c.o.geometry.index,far:null,on:"near"});if(g?((y.fine||={})[p]=h.length/3,h.length<x.near.count/2&&((x.fine||=[]).push({error:p,index:B}),x.fine.sort((b,w)=>b.error-w.error))):(x.far=B,y[2]=h.length/3),--f===0){if(A.terminate(),a)for(let{o:w}of e){let{near:v,fine:l}=w.userData.lod;l&&sy(w,a.moving.includes(w)?l.at(-1).index:v)}let b=[...u.values()];b.forEach(w=>w.push(Math.round(performance.now()-d))),r(b)}},m.forEach(({j:s,ratio:h,error:c},p)=>{let g=m[p+1]?.j!==s,B=g?s.index:s.index.slice(),y=g?s.positions:s.positions.slice();A.postMessage({id:p,index:B,positions:y,target:Math.max(3,Math.floor(s.before*h)*3),error:c/s.scale,lock:!1},[B.buffer,y.buffer]),g&&(s.index=s.positions=null)})})}var ay=e=>{let o=e.getWorldScale(new Z),n=Math.max(o.x,o.y,o.z);return n/Math.min(o.x,o.y,o.z)<1.01?null:o.toArray().map(t=>t/n)};function Xf(e){return e.filter(o=>(o.userData.lod?.near||o.geometry.index)?.array&&o.geometry.attributes.position&&!o.geometry.groups.length).map(o=>{let n=o.geometry,t=n.attributes.position.count,a=r=>{let i=new Float32Array(t*r.itemSize);for(let A=0,d=0;A<t;A++)for(let u=0;u<r.itemSize;u++)i[d++]=r.getComponent(A,u);return i};return{o,n:t,index:new Uint32Array((o.userData.lod?.near||n.index).array),positions:a(n.attributes.position),scale:Jf(o),stretch:ay(o),attributes:Object.keys(n.attributes).filter(r=>r!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(r)).map(r=>({name:r,size:n.attributes[r].itemSize,array:a(n.attributes[r])}))}})}function $f(e,o=3e3,n=()=>!1){let t=new Map,a=[];return e.traverse(r=>{r.isMesh&&t.set(r.geometry,(t.get(r.geometry)||0)+1)}),e.traverse(r=>{let i=r.geometry;!r.isMesh||!r.frustumCulled||/grass/.test(r.name)||r.isSkinnedMesh||r.isInstancedMesh||r.isBatchedMesh||i.isInstancedBufferGeometry||Array.isArray(r.material)||!i.index||(r.userData.lod?.near||i.index).count<o*3||i.groups.length||i.morphAttributes.position||i.drawRange.start||i.drawRange.count!==1/0||r.onBeforeRender!==Qa.prototype.onBeforeRender||t.get(i)>1||i.userData.dynamic||r.userData.dynamic||r.userData.lod?.fine||Object.values(i.attributes).some(A=>A.isInstancedBufferAttribute||A.usage===Sa)||n(r)||a.push(r)}),a}function $2(e,{workerUrl:o,errors:n=[.003,.006,.01,.02],each:t=()=>{}}){return new Promise((a,r)=>{if(!e.length){a([]);return}let i;try{i=new Worker(o,{type:"module"})}catch(f){r(f);return}let A=[],d=performance.now(),u=0,m=()=>{let{o:f,index:s,positions:h,attributes:c,scale:p,stretch:g}=e[u];i.postMessage({mesh:{index:s,positions:h,attributes:c,scale:p,stretch:g,errors:n,keep:f.userData.keepThin??.5}})};i.onerror=f=>{i.terminate(),r(f.error||new Error(f.message))},i.onmessage=({data:f})=>{let s=e[u],h=s.o.userData.lod||={near:s.o.geometry.index,far:null,on:"near"},c=h.near.count,p=[s.o.name,s.index.length/3,c/3];f.forEach((g,B)=>{g.length>c/1.5||(c=g.length,p.push(c/3),(h.fine||=[]).push({error:n[B],index:new Ie(s.n<=65536?new Uint16Array(g):g,1)}))}),A.push(p),t(s),s.index=s.positions=s.attributes=null,++u<e.length?m():(i.terminate(),A.ms=Math.round(performance.now()-d),a(A))},m()})}function sy(e,o){let n=null;e.userData.castIndex=o,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(o)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function ma({at:e=80,back:o=65}){let n=[],t=new Z,a=new Z;function r(s){s.geometry.boundingSphere||s.geometry.computeBoundingSphere(),n.push(s)}let i=!1;function A(s){i=!1;for(let h of n){let c=h.userData.lod;if(!c||!c.far)continue;t.copy(h.geometry.boundingSphere.center).applyMatrix4(h.matrixWorld),h.getWorldScale(a);let p=t.distanceTo(s.position)-h.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z);c.on==="near"&&p>e?(h.geometry.setIndex(c.far),c.on="far",i=!0):c.on==="far"&&p<o&&(h.geometry.setIndex(c.near),c.on="near",i=!0)}}function d(s){return A(s),i}function u(){for(let s of n){let h=s.userData.lod;h&&h.far&&h.on==="near"&&s.geometry.setIndex(h.far)}}function m(){for(let s of n){let h=s.userData.lod;if(h&&h.far&&h.on==="near"){let c=h.drawn||h.near;s.geometry.index!==c&&s.geometry.setIndex(c)}}}function f(s,h,c=1/3){for(let p of n){let g=p.userData.lod;if(!g.fine)continue;t.copy(p.geometry.boundingSphere.center).applyMatrix4(p.matrixWorld),p.getWorldScale(a);let B=t.distanceTo(s.position)-p.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z),y=g.on==="far"?g.far:g.near;for(let{error:x,index:b}of g.fine)b.count<y.count&&B>(g.drawn===b?.9:1)*x*h/c&&(y=b);g.drawn=y,p.geometry.index!==y&&p.geometry.setIndex(y)}}return{add:r,update:d,meshes:n,mirror:u,main:m,eye:f}}var yr=typeof WebAssembly=="object"&&Jc.supported,gn=yr?Jc:Go;yr||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var rn="v792",d1="v399",ug,iy=new Promise(e=>{ug=e}),ut=new URLSearchParams(location.search).has("dev");ut&&document.body.classList.add("dev");var dg=Promise.resolve(im).then(Ru),Xe=new URLSearchParams(location.search),wr=matchMedia("(hover: none) and (pointer: coarse)").matches,pt={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=pt;pt.slim=TA;var He=(()=>{try{return new oA({powerPreference:wr?"high-performance":"default",antialias:Xe.has("aa"),preserveDrawingBuffer:Xe.has("capture")})}catch(e){throw ur("This browser could not start WebGL 2 for the island."),e}})();He.debug.checkShaderErrors=ut;var{WORLD_URL:hg,GLB_URL:mg,GLB_ABS:n1,GLB_BYTES:tg,MEADOW_URL:cy,MEADOW_ABS:pg,MEADOW_SOURCE:h1,MEADOW_REST_URL:ly,MEADOW_REST_ABS:gg}=eu(Xe,ut,wr&&yr);window.WORLD_URL=hg;wr&&Wf(He,4);xA(He,{size:wr?512:1024});var Pc=_2({onReport:lm,onEnd:()=>{vn.readyAt||(vn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Y0?1800:300)}}),fy=performance.now(),vg=(async()=>{let e=Y0?await fm(n1,rn,tg):null;return s0({url:mg,abs:n1,blob:e,size:tg,cache:!hg&&!ut&&!e?"background":!1},(o,n)=>to({type:"progress",loaded:o,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),ur("The island could not load."),null));ap(He);He.shadowMap.enabled=!0;He.shadowMap.type=M1;var xr=!wr&&!Xe.get("tier")&&!Xe.has("capture")?await V2({glContext:He.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,m1=!!(xr&&xr.type==="BENCHMARK"&&xr.tier<=1),Ay=m1||!yr;yr||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");xr&&console.info(`gpu: ${xr.gpu||"?"} rank ${xr.tier} (${xr.type})${xr.fps?" (~"+xr.fps+" fps in the table)":""}${m1?" - the light tier":""}`);var xg=!1,wn=l2({renderer:He,q:Xe,touchFirst:wr,dev:ut,knobs:pt,mirrorTarget:()=>yn&&yn.getRenderTarget(),onDprChange:()=>{xg&&Lo.resize()},light:Ay,hooks:{samples:e=>{let o=Lo.samples;return Lo.setSamples(e),o},kuwHalf:e=>{let o=Lo.kuwaharaHalf;return Lo.setKuwaharaHalf(e),o},bladeNear:e=>{let o=Hc.value;return Hc.value=e,Zc({near:e,far:E1.value,from:_i.value.x,to:_i.value.y,feet:b1.value}),o}}}),De=wn.memory,vn=wn.TIER;De&&Wf(He,4);window.TIER=vn;window.applyDpr=wn.applyDpr;Object.assign(He.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});He.setDrawingBufferSize(innerWidth,innerHeight,wn.fitDpr(wn.dpr));addEventListener("resize",wn.requestResize);He.toneMapping=_1;He.outputColorSpace=ko;document.getElementById("app").appendChild(He.domElement);var Pe=new Ra;Xe.has("noorder")||WA(Ve,He,Pe);var r1=null,vo=Vm(),yg=e=>{let o=window.HOUSE_WALK;return o?.ajar?o.windows?.glass(e)||null:Ti?.from(e.position)?Ti:null},uy=Lm(Pe,ln,pt,yg,()=>i1,vo,e=>pt.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>r1?.from(e.position)?r1:null);Pe.background=new tt("#8b95ab");Pe.fog=new nA("#98a0b2",900,3400);var wg={value:null},Gc={value:new Z(.84,.242,.485).normalize()},p1={value:1},Ea=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+rn)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);let o=await e.arrayBuffer(),t=new DataView(o).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(o,4,t)).replace(/\0+$/,"")),r=(d,u)=>{let m=new Int16Array(o,u,d.count),f=new Float32Array(d.count);for(let s=0;s<d.count;s++)f[s]=m[s]/a.scale;return{N:d.N,x0:d.x0,z0:d.z0,cw:d.cw,ch:d.ch,h:f}},i=4+t,A=i+a.island.count*2;return{island:r(a.island,i),ground:r(a.ground,A),profile:a.profile}}).catch(e=>{throw ur("The island could not load."),e});r1=jm(Ea.island);var Cs={...Ea.profile,originalGround:Ea.ground},xo=mh?xh(Ea.island,.02,{trunk:Zn}):null,Eg=Cs.offsets[me.nodes.house],Ue={state:"idle",pending:!1,door:null,load:()=>{}},Jt={value:1};for(let e of Object.values(K0.views))for(let o of["eye","target"])e[o][1]+=Eg;var wa=[],Oc={value:new dA().load("./interior-warm.webp?v="+d1)};De&&(Oc.value.userData.halved=!0);wa.push(Oc.value);Oc.value.colorSpace=ko;var Hi=Xe.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,dy=!De&&(!Hi||ut||Xe.has("capture")),Wn=IA({scene:Pe,build:d1,phone:De&&!(ut&&Xe.get("phonesky")==="0"),visibleSun:Gc,visibleSunOn:p1,billow:dy,still:Hi,halve:e=>{De?a0(e,1024):ut&&Xe.get("sky")==="half"&&a0(e,1024)}});wa.push(Wn.panoTex);Wn.billowTex&&wa.push(Wn.billowTex);wg.value=Wn.panoTex;window.SKY=Wn;var bg=Q2({canvas:He.domElement}),{camera:_e,controls:g1,heroFov:Bg,HORIZON:hy,applyHorizon:Ig,LOOKAT:v1,setCamMode:Cg,restoreHero:x1,restoreDefault:Sg}=bg,y1=e=>(...o)=>(Un.release(),e(...o));window.LOOKAT=y1(v1);window.restoreHero=y1(x1);window.restoreDefault=y1(Sg);var{COLLIDE:On,groundY:qt,registerBox:og,registerLine:my,buildGroundGrid:py,collideCamera:Mg}=i2({camera:_e,grid:Ea.island}),Lc=xp({groundY:qt});window.COLLIDE=On;window.groundY=qt;var xn=c2({camera:_e,controls:g1,groundY:qt,locked:()=>Ue.pending,canvas:He.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{Un.holds()||Mg(e)},fov0:Bg(innerWidth/innerHeight),touchFirst:wr,onHeroKey:()=>{Un.release(),x1()}});bg.bindFly(xn);var{FLY:En,MOVE:a1,fly:Qg,walk:Rg}=xn;await new Promise(e=>setTimeout(e,0));var Es=ed({scene:Pe,camera:_e,groundY:qt,still:Hi,lightTier:De,wind:()=>fo.gust.value});window.LIFE=Es;await new Promise(e=>setTimeout(e,0));var Fc=nd({scene:Pe,camera:_e,groundY:qt,obstacles:On,still:Hi,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!ro?.busy&&!Ss?.on&&Pc.state==="done"});window.SONGBIRD=Fc;window.MOVE=a1;var Un=H2({camera:_e,canvas:He.domElement,FLY:En,groundY:qt,trunk:()=>On.trunk,moving:()=>xn.KEYS.w||xn.KEYS.a||xn.KEYS.s||xn.KEYS.d||!!(a1.f||a1.r),enabled:()=>Pc.state==="done"&&En.on&&!Ue.pending,onChange:e=>{document.body.classList.toggle("seated",e),gy(e)}});ut&&(window.OPENING=Pc,window.SEAT=Un);var Ss=null,ng=null;function gy(e){if(Ss)return Ss.sit(e);!e||!Ms||(ng||=import("./hours-SS5C7U36.js").then(({createHours:o})=>{let n=[];return Pe.traverse(t=>{t.material?.name?.startsWith(me.prefixes.houseWindow)&&t.geometry.attributes.position.count===4&&n.push(t)}),o({renderer:He,scene:Pe,camera:_e,sky:Wn,sea:yn,sun:ya,oilSun:Rt,shadow:gt,post:Lo,seat:Un,groundY:qt,panes:n,canvas:He.domElement,phone:De,touch:wr,still:Hi})}).then(o=>{Ss=o,ut&&(window.HOURS=o),o.sit(Un.state==="in"||Un.state==="seated")}).catch(o=>{ng=null,console.warn("the hours did not load",o)}))}var ws=[],ki=[],Qo=[],s1,i1=[],Ti=null,bc=null,Or=ma({at:38,back:32}),Rc=ma({at:54,back:51}),kc=ma(De?{at:45,back:40}:{at:90,back:80}),Pn=De&&yr&&!Xe.has("fulldetail")?[]:null,Mi=De&&yr&&!Xe.has("fulldetail"),va=!De&&yr&&!(ut&&Xe.get("mirrorlod")==="0")?[]:null,vy=[.003,.01],c1=va?ma({at:1/0,back:-1/0}):null,w1=De&&!Xe.has("fullmeadow"),nn=[],yn=null,Ms=null,kg=y0(2.45,Cs),{WIND:fo,Wind:zi,Grass:no,Cloth:wt}=z2({islandTop:kg,clothWorkerUrl:new URL("./cloth-worker.js?v="+rn,import.meta.url).href,syncCloth:Xe.has("syncCloth"),field:De?[96,48]:[160,80]}),{Tree:ao,TREE_VOLUME:Bc,LEAF_CUTOUT:rg,BARK_DECL:xy,BARK_GIRTH:yy,bleedLeafAtlas:wy}=w2({wind:()=>zi,collide:On}),Ey=fetch("./crown.bin?v="+rn).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),by=fetch("./tree-foot.bin?v="+rn).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),By={value:new tt(.269,.1863,.1262)},ag=null,pr=null,Qs=tp(De?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),E1={value:De?.06:.25},_i={value:new Te(De?6:5,De?60:38)},Hc={value:De?.24:1},Tg={value:De?2.04:1e3},b1={value:De?.3:0};Zc({near:Hc.value,far:E1.value,from:_i.value.x,to:_i.value.y,feet:b1.value});var Tc=De?op({near:.6,far:.3,from:40,to:90}):null,gr=De?ma({at:80,back:65}):null,Dc=De?ma({at:1/0,back:-1/0}):null,Qi=null;window.CROWN=pr;var Wr={level:{value:.02}};Bm(dg,Wr.level);var Ic=new lt,Rt=Gc,gt={map:{value:null},matrix:{value:new je},size:{value:new Te(2048,2048)},on:{value:0},lite:{value:De&&!Xe.has("fulldetail")&&!(ut&&Xe.get("shlite")==="0")?1:0}},Dg={value:0},Nc={value:1},B1={value:De?.35:.25},Li={c:{value:new Z},h:{value:new Z(1,1,1)}},I1=vp(He,Li,{pairs:De?7:10,reach:De?4.2:5.4,points:De,sync:Xe.has("capture")});Xe.get("sward")==="0"&&(_t.on=!1);var bs=null;ut&&(window.SWARD_AT=I1);var pn={c:{value:new Bt(0,0,1,0)},half:{value:new Te(0,0)},hc:{value:new Bt(0,0,1,0)},hh:{value:new Te(0,0)}};function Iy(e,o){let n=[.6436,-.7654],t=[-.7654,-.6436],a=e.x+1.75,r=e.z+4.387,i=a*n[0]+r*n[1],A=a*t[0]+r*t[1],d=o.max.y-o.min.y,u=Math.min(1,Math.max(0,(e.y-o.min.y)/d)),m=(x,b,w)=>{let v=Math.min(1,Math.max(0,(w-x)/(b-x)));return v*v*(3-2*v)},f=i/6.87,s=A/4.63,h=x=>Math.min(1.2,Math.max(-1.2,x)),c=-.16*(1-f*f)*m(.45,1,u)+.045*Math.sin(f*5.1+1.3)*m(.4,.62,u),p=.055*u*(.6+.4*Math.sin(f*2.3+.7))*h(s),g=.04*u*(.6+.4*Math.sin(s*2.9+2.1))*h(f),B=t[0]*p+n[0]*g+.018*Math.sin(e.y*1.7+i*.9)*u,y=t[1]*p+n[1]*g+.018*Math.sin(e.y*1.3+A*1.1)*u;return new Z(B,c,y)}var Cy={value:Hr.points.slice(0,-1).map((e,o)=>new Bt(...e,...Hr.points[o+1]))},Sy=`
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
  const float ISLAND_TOP = ${kg.toFixed(2)};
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
`,sg=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,My=`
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
  #endif`,Qy=`
  { float near_=1.-smoothstep(24.,58.,length(cameraPosition.xz-vEntryRest)); vDeep=vec3(1.);
  if(near_>0.){ vec2 q=vEntryRest; float hill=.5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vec3(1.),mix(vec3(.38,.51,.58),mix(vec3(.92,.96,.97),vec3(1.10,1.11,1.03),hill),open_),near_${De?"*mix(.22,1.,smoothstep(8.,22.,length(cameraPosition.xz-vEntryRest)))":""}); } }`,Ry="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function pa(e,o,n=!1,t=[1,1,1],a=!1,r=!1,i=!1,A=null){let[d,u,m]=t.map(f=>f.toFixed(4));e.onBeforeCompile=f=>{(o==="blade"||o==="tree")&&(f.uniforms.uGardenBrush=wo()),f.uniforms.uWt=fo.t,o==="blade"&&(f.uniforms.uWindMean=fo.spd,f.uniforms.uGustDir=fo.gust,f.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+f.vertexShader),o==="tree"&&A&&Object.assign(f.uniforms,A),f.uniforms.uMirror=Dg,f.uniforms.uLod=Nc,f.uniforms.uLodFar=E1,f.uniforms.uLodNear=Hc,f.uniforms.uLodFeet=b1,f.uniforms.uLodRamp=_i,f.uniforms.uWidenMax=Tg,f.uniforms.uMirrorKeep=B1,f.uniforms.uMirrorScale=DA,f.uniforms.uStepC=pn.c,f.uniforms.uStepHalf=pn.half,f.uniforms.uHouseC=pn.hc,f.uniforms.uHouseHalf=pn.hh,xo&&(o==="blade"||o==="petal")&&(Object.assign(f.uniforms,xo.uniforms),f.vertexShader=zr+ar+(o==="blade"?v0:"")+f.vertexShader,f.fragmentShader=zr+ar+f.fragmentShader),o==="tree"&&(f.vertexShader=f.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),o==="tree"&&n&&(f.vertexShader=Wd+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),o==="tree"&&(f.vertexShader=rd+f.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
#include <defaultnormal_vertex>`)),o==="blade"&&n&&(f.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+f.vertexShader),o==="petal"&&n&&(f.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+f.vertexShader),o==="petal"&&r&&(f.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+f.fragmentShader.replace("#include <map_fragment>",""),f.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+f.vertexShader,f.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+f.vertexShader),o==="blade"&&a&&(f.vertexShader=`#define HAS_PHASE
#ifndef SWARD
attribute float _phase;
#endif
`+f.vertexShader),o==="blade"&&r&&i?(f.vertexShader=`#define HAS_ROOT
#define ROOT_REL
#ifndef SWARD
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#endif
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+f.vertexShader,f.uniforms.uRootC=Li.c,f.uniforms.uRootH=Li.h,f.vertexShader=f.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),f.vertexShader=`#define SWARD_SCALE vec3(${d}, ${u}, ${m})
`+pp+f.vertexShader,f.uniforms.uSward=_t.uniform):o==="blade"&&r&&(f.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+f.vertexShader),f.uniforms.uGrassLean=no.uLean,f.uniforms.uGrassFlut=no.uFlut,f.uniforms.uGrassTex=no.uTex,f.uniforms.uGrassMin=no.uMin,f.uniforms.uGrassSize=no.uSize,f.uniforms.uTrunk=ao.uTrunk,f.uniforms.uBranch=ao.uBranch,f.uniforms.uTreeBase=ao.uBase,f.uniforms.uTreeH=ao.uHeight,f.uniforms.uFlutter=ao.uFlutter,f.uniforms.uTreeC=ao.uCentre,f.uniforms.uTreeW=ao.uWidth,f.uniforms.uLeafScale=Qs.uniforms.uLeafScale,f.uniforms.uShMatrix=gt.matrix,f.uniforms.uShMap=gt.map,f.uniforms.uShSize=gt.size,f.uniforms.uShOn=gt.on,f.uniforms.uShLite=gt.lite,(o==="blade"||o==="petal")&&(Object.assign(f.uniforms,Lc.uniforms),f.vertexShader=`#define HAS_PART
`+sc()+f.vertexShader),o==="blade"&&(f.uniforms.uBladeSun=Rt,f.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+sg+ri+f.vertexShader,f.fragmentShader=sg+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+f.fragmentShader),o!=="tree"&&(f.uniforms.uRearEntry=Cy,f.uniforms.uRearEntryBounds={value:new Bt(Math.min(...Hr.points.map(s=>s[0]))-.6,Math.min(...Hr.points.map(s=>s[1]))-.6,Math.max(...Hr.points.map(s=>s[0]))+.6,Math.max(...Hr.points.map(s=>s[1]))+.6)},f.vertexShader=`uniform vec4 uRearEntry[8];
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
         ${My}
         diffuseColor.rgb*=vDeep;
         ${Ry}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${o==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb, length(cameraPosition.xz - vEntryRest));":""} }`)),f.vertexShader=Sy+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${d}, ${u}, ${m}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${u};
        #endif
        transformed += _root3 / vec3(${d}, ${u}, ${m});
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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${d},${u},${m});
                 }
                 dspW+=vec2(cos(seed*6.28),sin(seed*6.28))*.017;


                 float curve = 4.*flex*(1.-flex);
                 dspW *= flex;
                 dspW += vec2(cos(seed*6.28),sin(seed*6.28))*(.009+.013*variation)*curve;
                 #ifdef HAS_FLOWER_ROOT
                 dspW*=flowerWind;
                 #endif
                 #endif
                 transformed.y -= 0.6 * dot(dspW,dspW) / ${u};
                 vec2 dsp = dspW / vec2(${d}, ${m});`:`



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
                 transformed.y-=hf*.72*.78*compressed/${u};
                 hf*=1.-.78*compressed;

                 vec2 homeDelta=wpos.xz-vec2(-1.75014,-4.38657);
                 vec2 homeLocal=vec2(dot(homeDelta,vec2(.6436,-.7654)),dot(homeDelta,vec2(-.7654,-.6436)));
                 vec2 outside=max(abs(homeLocal)-vec2(6.45,4.26),vec2(0.));
                 float foundation=1.-smoothstep(.25,2.4,length(outside));
                 transformed.y-=hf*.72*.43*foundation/${u};
                 hf*=1.-.43*foundation;
                 #endif
                 vBladeH = hf;
                 ${o==="blade"?Qy:""}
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
                 transformed.x += fromRoot.x / ${d};
                 transformed.z += fromRoot.y / ${m};
                 #ifdef ROOT_REL
                 ${gp}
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${u};
                 vec2 dsp = dspW / vec2(${d}, ${m});`}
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
      }`)},(o==="blade"||o==="petal"&&r)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function ky(e,o,n){let t=e.geometry,a=t.attributes._height,r=t.attributes.position;if(a&&!t.userData.bladeRestBaked){let A=e.matrixWorld.elements,d=r.count,u=[];for(let p=0;p<8;p++){let g=o[p],B=o[p+1];u.push(g&&B?[g[0],g[1],B[0],B[1]]:[0,0,0,0])}let m=(p,g,B)=>{let y=Math.min(Math.max((B-p)/(g-p),0),1);return y*y*(3-2*y)},f=1/n.y,s=performance.now(),h=r.array,c=a.array;for(let p=0;p<d;p++){let g=h[p*3],B=h[p*3+1],y=h[p*3+2],x=A[0]*g+A[4]*B+A[8]*y+A[12],b=A[2]*g+A[6]*B+A[10]*y+A[14],w=Math.min(Math.max(c[p],0),1),v=1e3;for(let[R,D,k,_]of u){let G=k-R,H=_-D,F=Math.min(Math.max(((x-R)*G+(b-D)*H)/Math.max(G*G+H*H,1e-5),0),1),P=x-(R+F*G),L=b-(D+F*H);v=Math.min(v,Math.hypot(P,L))}let l=1-m(.3,1.05,v),E=w*.72*.78*l;w*=1-.78*l;let I=x+1.75014,C=b+4.38657,S=I*.6436-C*.7654,M=-I*.7654-C*.6436,Q=Math.max(Math.abs(S)-6.45,0),z=Math.max(Math.abs(M)-4.26,0),T=1-m(.25,2.4,Math.hypot(Q,z));E+=w*.72*.43*T,w*=1-.43*T,h[p*3+1]=B-E*f,c[p]=w}r.needsUpdate=!0,a.needsUpdate=!0,t.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${d} verts in ${(performance.now()-s).toFixed(0)} ms`)}for(let A of["normal","uv","_flower_flex"])t.attributes[A]&&t.deleteAttribute(A);let i=t.attributes.color;if(i&&i.array instanceof Float32Array){let A=new Uint8Array(i.count*i.itemSize);for(let d=0;d<A.length;d++)A[d]=Math.round(Math.min(Math.max(i.array[d],0),1)*255);t.setAttribute("color",new Ie(A,i.itemSize,!0))}}function Ty(e){let o=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!o||o.length<2||!n)return[e];let t=e.geometry,a=t.attributes.position,r=n.array,i=new Z,A=o.map(u=>{let m=new et;for(let[s,h]of Object.entries(t.attributes))m.setAttribute(s,h);m.setIndex(new Ie(r.subarray(u.start,u.start+u.count),1));let f=new lt;if(t.userData.meadowRepack&&u.min&&u.max)f.min.set(...u.min).divide(e.scale),f.max.set(...u.max).divide(e.scale);else for(let s=u.start;s<u.start+u.count;s++)f.expandByPoint(i.fromBufferAttribute(a,r[s]));return m.boundingBox=f,m.boundingSphere=f.getBoundingSphere(new $t),m.userData=t.userData,m});e.geometry=A[0],t.setIndex(null);for(let u of Object.keys(t.attributes))t.deleteAttribute(u);let d=[e];for(let u=1;u<A.length;u++){let m=new Re(A[u],e.material);m.name=e.name+"_c"+u,m.userData=e.userData,m.castShadow=e.castShadow,m.receiveShadow=e.receiveShadow,e.parent.add(m),m.position.copy(e.position),m.quaternion.copy(e.quaternion),m.scale.copy(e.scale),ws.push(m),d.push(m)}return console.info(`blades: split into ${A.length} frustum-culled chunks`),d}var Fi=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));gn.useWorkers?.(Fi);var l1=1,Dy=()=>{l1++===0&&gn.useWorkers?.(Fi);let e=!0;return()=>{e&&--l1===0&&gn.useWorkers?.(0),e=!1}},zg=new MessageChannel,_g=[];zg.port1.onmessage=()=>_g.shift()();var vr=()=>new Promise(e=>{_g.push(e),zg.port2.postMessage(0)}),f1=0,Gn=async e=>{performance.now()-f1<4||(e&&to(e),await vr(),f1=performance.now())},Je={t0:fy};if(ut){let e=(o,n,t)=>{let a=o[n];a&&(o[n]=function(...r){let i=performance.now();Je[t+"First"]||(Je[t+"First"]=i),Je[t+"N"]=(Je[t+"N"]||0)+1;let A=a.apply(this,r);return A&&A.then?A.then(d=>(Je[t+"Last"]=performance.now(),d)):A})};e(gn,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Bs=new e0().setMeshoptDecoder(gn),Di=/island_world_phone/.test(mg)?new ha().setWorkerLimit(Fi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(He):null;Di&&(Bs.setKTX2Loader(Di),Di.init());var Lt=Xe.get("fish")!=="0"?Od({scene:Pe,time:fo.t,light:e=>en(e,Rt,gt,Jt)}):null;Lt&&Qo.push(Lt.group);var A1=[],Zf=[],ro=null,zc=await vg;vg=null;to({type:"stage",stage:"decoding"});Je.fetched=performance.now();var zy=ut&&Xe.has("meadowrest")&&!h1&&!w1,Lg=()=>Promise.all([s0({url:cy,abs:pg,cache:"background"},()=>{}),zy?s0({url:ly,abs:gg,cache:"background"},()=>{}):null]);async function ig([e,o],n){Je.meadowFetched=performance.now();let t={rest:o,twins:o?0:w1?Tf:65536,workerUrl:new URL("./meadow-worker.js?v="+rn,import.meta.url).href,workers:n},a=h1?Bs:new e0().register(r=>t.plugin=new mc(r,t));try{let r=await a.parseAsync(e,"./");return t.plugin&&(Je.meadowDecode=Math.round(t.plugin.ms)),Je.meadowParsed=performance.now(),r}finally{t.rest=null}}var Cc,Is=zc&&Lg();Is&&Is.catch(()=>{});zc&&Bs.parse(zc,"./",async e=>{zc=null,Je.parsed=performance.now(),!h1&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Xe.has("interior")&&!navigator.connection?.saveData&&(Cc=Is.then(l=>ig(l,1)),Cc.catch(()=>{}),Is=null),await iy,to({type:"stage",stage:"building",frac:0}),await vr();let o=e.scene;e=null,ad(o,Ve,Cs);let n=o.getObjectByName(me.nodes.house);n?.updateWorldMatrix(!0,!1);let t=n?.matrixWorld.clone().invert().elements,a={},r=new Map;{let l=[];o.traverse(E=>{E.isMesh&&E.userData.lodOf!==void 0&&l.push(E)});for(let E of l){let I=r.get(E.userData.lodOf)||{};I[E.userData.lodLevel]=E.geometry.index,r.set(E.userData.lodOf,I),E.removeFromParent()}l.length&&console.info(`phone levels: ${r.size} meshes baked in the file - no simplifier`)}let i=l=>{let E=l;for(;E.parent;)E=E.parent;return E},A=async l=>{if(!l.isMesh)return;let E=l.geometry.userData&&l.geometry.userData.quant;if(E&&!l.geometry.userData.dequantized){l.geometry.userData.dequantized=!0;let q=performance.now();for(let[oe,ne]of Object.entries(E)){let te=performance.now(),J=oe==="POSITION"?"position":oe==="TEXCOORD_0"?"uv":oe.startsWith("TEXCOORD_")?"uv"+oe.slice(9):oe.toLowerCase(),K=l.geometry.attributes[J];if(!K)continue;let Y=K.isInterleavedBufferAttribute?K.data.array:K.array;if(!(Y instanceof Int16Array))continue;let se=K.itemSize,ie=K.count,re=new Float32Array(ie*se),fe=K.isInterleavedBufferAttribute?K.data.stride:se,Ae=K.isInterleavedBufferAttribute?K.offset:0,we=ne.c,Ee=ne.h.map(ve=>ve/32767);for(let ve=0;ve<ie;ve+=16384){ve&&await Gn();let Qe=Math.min(ie,ve+16384);for(let be=ve,ce=Ae+ve*fe;be<Qe;be++,ce+=fe)for(let le=0;le<se;le++){let xe=Y[ce+le];re[be*se+le]=we[le]+Ee[le]*(xe<-32767?-32767:xe)}}l.geometry.setAttribute(J,new Ie(re,se)),ut&&(Je.dequantDetail=Je.dequantDetail||[]).push([l.name,oe,+(performance.now()-te).toFixed(1),K.isInterleavedBufferAttribute?"IL":"BA"])}let N=l.material?.name;if(N===me.materials.houseRoofBoards&&Xd(l.geometry.attributes.position),N===me.materials.houseRoofBoards&&(Jh(l.geometry),jh(l.geometry)),(N===me.materials.houseRoofBoards||N===me.materials.houseRoofEdgeTrim||N?.startsWith(me.prefixes.housePlaster))&&Yh(l.geometry.attributes.position),N?.startsWith(me.prefixes.housePlaster)){let oe=sm(l.geometry);ut&&oe&&(Je.posts=oe),am(l.geometry,Ie)}let W=performance.now();l.geometry.boundingBox=null,l.geometry.boundingSphere=null,l.geometry.attributes._tree_id||l.geometry.computeBoundingSphere(),ut&&(Je.dequant=Je.dequant||[]).push([l.name,Math.round(performance.now()-q),"sphere",Math.round(performance.now()-W)])}if(l.material?.name?.endsWith(me.substrings.oil)){if(!pr){l.visible=!1;return}l.geometry=l.material.name.includes(me.substrings.leaf)?pr.leaf:pr.wood;for(let q=l;q&&q!==o;q=q.parent)q.position.set(0,0,0),q.quaternion.identity(),q.scale.set(1,1,1),q.updateMatrix();l.updateWorldMatrix(!0,!1)}if(l.name.includes(me.substrings.clothes)){let q=l.geometry.attributes.normal;if(q&&!(q.array instanceof Float32Array)){let N=new Float32Array(q.count*3);for(let W=0;W<q.count;W++)for(let oe=0;oe<3;oe++)N[W*3+oe]=q.getComponent(W,oe);l.geometry.setAttribute("normal",new Ie(N,3))}}if(l.name.includes(me.substrings.bench)){l.position.set(26.8,l.position.y,-2.3),l.updateWorldMatrix(!0,!1),l.geometry.dispose();let q=l.matrixWorld.elements,N=l.scale;l.geometry=Vd(N,De,(W,oe)=>qt(q[0]*W/N.x+q[8]*oe/N.z+q[12],q[2]*W/N.x+q[10]*oe/N.z+q[14])-q[13])}l.name.includes(me.substrings.clothes)&&Tm(l,qt),l.material?.name===me.materials.pier&&(l.geometry.dispose(),l.geometry=Rm(De)),l.material?.name===me.materials.boat&&(l.geometry.dispose(),l.geometry=Em(De));let I=l.material,C=I&&(I.emissiveMap||I.map)||null;C&&(C.colorSpace=ko,l.userData.uniformPlaster=!!I?.name?.startsWith(me.prefixes.housePlaster),I?.name?.startsWith(me.prefixes.housePart)&&(C.anisotropy=Math.min(8,He.capabilities.getMaxAnisotropy()))),go.has("warp")&&I?.name?.startsWith(me.prefixes.housePart)&&(l.userData.houseWarp=!0,l.updateWorldMatrix(!0,!1),l.geometry.boundingBox||l.geometry.computeBoundingBox(),Ic.union(l.geometry.boundingBox.clone().applyMatrix4(l.matrixWorld))),l.geometry.attributes.color_1&&(l.geometry.setAttribute("color",l.geometry.attributes.color_1),l.geometry.deleteAttribute("color_1"));let S=!!l.geometry.attributes.color,M=!!I?.name?.includes(me.substrings.bark),Q=!!I?.name?.includes(me.substrings.leaf),z=!!I?.name?.endsWith(me.substrings.oil)&&(M||Q);z&&Q&&(C=sd());let T=Object.keys(me.pictures).find(q=>C?.name===me.pictures[q]);T&&(C=cd(T),C.anisotropy=Math.min(8,He.capabilities.getMaxAnisotropy()));let R=Q,D=!R&&I&&I.name&&I.name.includes(me.substrings.petal);if(l.name===me.nodes.water){Ms=p2({renderer:He,camera:_e,scene:Pe,memoryTier:De,time:fo.t,shadow:gt,boatWaterline:dg,sun:Rt,dev:ut&&Xe.get("wdev")?Xe.get("wdev").split(","):[],ground:xo,mirror:{MIRROR:Dg,MIRROR_KEEP:B1,LOD:Nc,knobs:pt,applyBladeLod:el,skip:nn,leaf:Qs,holdFrame:()=>(u1&1)===1,lods:gr||c1}}),yn=Ms.mesh,Es.setRipples(Ms.ripples),l.visible=!1,l.userData.replaced=!0;return}let k=new Ft({map:C,vertexColors:R||M?S:S&&!C,side:nt,fog:!0});k.name=I?.name||"",I?.name===me.materials.pier&&km(k,Wr.level),I?.name===me.materials.housePaintRetint&&k.color.setRGB(.86,.82,.76),I?.userData.tint&&k.color.setRGB(...I.userData.tint),I?.name===me.materials.houseRearDoor&&k.color.setRGB(4.5,2.9,1.9);let _=I?.name===me.materials.housePaintRetint||I?.name===me.materials.houseRearDoor;if((_||I?.name?.startsWith(me.prefixes.houseWindow)&&l.geometry.attributes.position.count===4)&&(l.geometry.boundingBox||l.geometry.computeBoundingBox(),nh(l.geometry.boundingBox,_)),I?.name===me.materials.houseRearDoor){let q=l.geometry.attributes.uv;for(let N=0;N<q.count;N++)q.setX(N,1-q.getX(N));q.needsUpdate=!0}if(_&&lh(k,Kn[I.name===me.materials.houseRearDoor?1:0]),(I?.name===me.materials.boat||I?.name===me.materials.rope)&&Cm(k,l,I.name===me.materials.rope),!C&&!S&&I&&k.color.copy(I.emissive&&I.emissive.getHex()?I.emissive:I.color),(D||R)&&(l.renderOrder=1),R&&(l.userData.treeCards=!0),M&&(l.userData.treeBark=!0),R&&(k.alphaTest=.5,k.transparent=!1,C||console.warn("tree cards: no atlas texture in the GLB")),I?.name?.startsWith(me.prefixes.houseWindow)){l.geometry.boundingBox||l.geometry.computeBoundingBox();let q=Su(l.geometry.boundingBox);l.geometry.attributes.position.count>4&&(k.polygonOffset=!0,k.polygonOffsetFactor=1,k.polygonOffsetUnits=0,l.renderOrder=.5),k.onBeforeCompile=N=>{N.uniforms.uWindowSky=wg,N.uniforms.uSkyShift=Wn.shift,N.uniforms.uSkyNear=Wn.near,N.uniforms.uVisibleSun=Gc,N.uniforms.uVisibleSunOn=p1;let W=K0.materials[I.name]||{reflection:1,blur:1};N.uniforms.uGlazing={value:new Te(W.reflection,W.blur)},N.uniforms.uRoomPaint=Oc,N.uniforms.uDrape={value:q},N.uniforms.uRoomSettings={value:new Te(W.interior||0,W.roomVariation||0)},N.uniforms.uBlindOpening={value:W.blindOpening||0},N.uniforms.uFrontDaylight={value:W.frontDaylight||0},N.uniforms.uRoomSun=Rt,N.uniforms.uFrontGlazing={value:W.frontGlazing||0},N.uniforms.uSideCurtains={value:W.sideCurtains||0},N.uniforms.uGlazingLift={value:W.lift||0},N.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+N.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),N.fragmentShader=EA+bA+BA+Qu+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+N.fragmentShader.replace("#include <opaque_fragment>",`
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
            ${Mu}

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
          #include <opaque_fragment>`)},k.customProgramCacheKey=()=>"painted-window-glass-v368b"}l.userData.uniformPlaster&&Vh(k,Ve,uf,Rt,gt,Co,Jt);let G=!!I?.name?.startsWith(me.prefixes.houseChimney),H=!!I?.name?.startsWith(me.prefixes.houseFlashing);(G||H)&&Ah(k,Ve,Rt,gt,Co,Jt,H);let F=l.name.includes(me.substrings.bench);F&&Yd(k,Rt,gt,Co,Jt);let P=!!I?.name?.startsWith(me.prefixes.houseGarden);if(P&&H0(k,Rt,gt,Co,Jt,null,I.name===me.materials.doorStep),I?.name?.startsWith(me.materials.houseSillFlowers)&&(l.visible=!1,l.userData.replaced=!0),l.material=k,l.userData.basic=k,l.userData.oilTree=z,l.userData.keepPainted=P||F||G||H||l.userData.uniformPlaster||S&&!C||D||!z&&(M||Q),ws.push(l),bh(l.name,I?.name)){if(l.castShadow=!(De&&(M||l.name.includes(me.substrings.clothes))),l.receiveShadow=!0,De&&(M||l.name.includes(me.substrings.clothes))&&nn.push(l),De&&M&&(l.userData.lightenRatio=.1,l.userData.lightenError=.06),De&&l.name.includes(me.substrings.clothes)&&(l.userData.lightenRatio=.3),l.name.includes(me.substrings.house)?(og(l,On.pad,"house"),Un.addOccluder(l)):l.name.includes(me.substrings.bench)&&og(l,1.9),l.name.includes(me.substrings.bench)){let q=new Z(1,0,0).transformDirection(l.matrixWorld),N=new Z(0,0,1).transformDirection(l.matrixWorld),W=l.geometry.boundingBox.getCenter(new Z).applyMatrix4(l.matrixWorld),oe=l.geometry.attributes.position,ne=new Z,te=-1e9;for(let K=0;K<oe.count;K++)te=Math.max(te,ne.fromBufferAttribute(oe,K).applyMatrix4(l.matrixWorld).y);let J=new Map;for(let K=0;K<oe.count;K++){if(ne.fromBufferAttribute(oe,K).applyMatrix4(l.matrixWorld),ne.y<te-.12)continue;let Y=ne.clone().sub(W).dot(q),se=Math.round(Y/.05),ie=J.get(se);(!ie||ne.y>ie.y)&&J.set(se,{a:se*.05,y:ne.y,f:ne.clone().sub(W).dot(N)})}Fc.setPerch({c:W,along:q,front:N,bins:[...J.values()].sort((K,Y)=>K.a-Y.a)})}else l.name.includes(me.substrings.clothes)&&my(l,1.8);l.name.includes(me.substrings.bench)&&Un.addBench(l)}else l.receiveShadow=!0;if(z&&Q&&(l.receiveShadow=!0),l.name===me.nodes.meadow||l.parent?.name===me.nodes.meadow){let it=function(de,Ze){let j=1/0,$=1/0,ae=1/0,he=-1/0,ue=-1/0,Me=-1/0;for(let Se=de*3;Se<Ze*3;Se+=3){let We=X[Se],st=X[Se+1],Et=X[Se+2];j=Math.min(j,We),$=Math.min($,st),ae=Math.min(ae,Et),he=Math.max(he,We),ue=Math.max(ue,st),Me=Math.max(Me,Et)}return{min:[j,$,ae],max:[he,ue,Me]}},q=i(l).getObjectByName(me.nodes.meadowTable),N=q&&(q.geometry||q.children[0]?.geometry);if(!N){console.warn("meadow repack: no WEB_meadow_table");return}let W=l.geometry,oe=W.userData||{};to({type:"stage",stage:"expanding"});let ne=oe.patterns||[],te={root:N.attributes.position,col:N.attributes.color||null,ph:N.attributes._phase,cnt:N.attributes._count,pat:N.attributes._pattern},J=!!W.attributes.color,K=te.root.count,Y=W.attributes.position.count,se=performance.now();q.updateWorldMatrix(!0,!1);let ie=(q.geometry?q:q.children[0]).matrixWorld,re=new Z,fe=Uint16Array.from({length:K},(de,Ze)=>te.pat.getX(Ze)),Ae=ne.map(de=>de.join()===o0),we=ne.map(de=>de.length/3),Ee=ne.map(de=>de.join()===o0?kA:de),ve=kh(W,l.scale,t,xo,Lt?.footprint),Qe=w1,{fileStart:be,bph:ce,capacity:le}=await Hp(te.cnt,te.ph,Qe,Gn),xe=new Int16Array(le*4),ze=J?null:new Uint8Array(le*3),Le=new Uint16Array(le),Ge=0,ye=ne.map(de=>Ap(Math.max(...de)+1,de,o0)),qe=[],Ce=[],Fe=new Uint32Array(K+1),X=new Float32Array(K*3);for(let de=0;de<K;de++){(de&16383)===0&&de&&await Gn({type:"stage",stage:"expanding",frac:.6*de/K});let Ze=Math.round(te.root.getX(de)*32767),j=Math.round(te.root.getY(de)*32767),$=Math.round(te.root.getZ(de)*32767);re.set(Ze,j,$).divideScalar(32767).applyMatrix4(ie),X[de*3]=re.x,X[de*3+1]=re.y,X[de*3+2]=re.z;let ae=be[de+1]-be[de],he=ce[de];if(Fe[de]=Ge,ce[de]=he===65535?0:he,Qe&&ce[de]>=Tf)continue;let ue=ve(re.x,re.y,re.z,be[de],ae,ce[de]/65535),Me=ue?ae:Qe?0:ae&1;if(!Me)continue;let Se=ue?Rh(re.x,re.y,re.z,t,qt,W.attributes.position,be[de],l.scale):0,We=j+Math.round(Se*(32767/ie.elements[5]));ue&&ye[fe[de]]&&(qe.push(Ge),Ce.push(ae),up(W.attributes.position,be[de],ae,re.y,qt(re.x,re.z),l.scale));let st=fp(ue,ae===8&&Ae[fe[de]]);for(let Et=0;Et<Me;Et++){let at=(Ge+Et)*4;xe[at]=Ze,xe[at+1]=We,xe[at+2]=$,xe[at+3]=st,Le[Ge+Et]=he}if(ze){let Et=Math.round(te.col.getX(de)*255),at=Math.round(te.col.getY(de)*255),an=Math.round(te.col.getZ(de)*255);for(let Wt=0;Wt<Me;Wt++)ze[(Ge+Wt)*3]=Et,ze[(Ge+Wt)*3+1]=at,ze[(Ge+Wt)*3+2]=an}Ge+=Me}Fe[K]=Ge,be[K]!==Y&&console.warn("meadow repack: vertex count mismatch",be[K],Y);let ge=de=>Fe[de+1]>Fe[de]&&xe[Fe[de]*4+3]!==0;{let de=new Z,Ze=new Xt,j=new Z;ie.decompose(de,Ze,j),Math.abs(Ze.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),Li.c.value.copy(de),Li.h.value.copy(j)}W.attributes._height&&!W.attributes._height4&&(W.setAttribute("_height4",W.attributes._height),W.deleteAttribute("_height"));let Be={},Oe=de=>{let Ze=de.isInterleavedBufferAttribute?de.data.array:de.array,j=de.itemSize,$=de.isInterleavedBufferAttribute?de.data.stride:j,ae=de.isInterleavedBufferAttribute?de.offset:0,he=new Ze.constructor(Ge*j);for(let ue=0;ue<K;ue++){let Me=Fe[ue+1]-Fe[ue];if(!Me)continue;let Se=Fe[ue]*j,We=be[ue]*$+ae;for(let st=0;st<Me;st++,Se+=j,We+=$)for(let Et=0;Et<j;Et++)he[Se+Et]=Ze[We+Et]}return new Ie(he,j,de.normalized)},ke=await Np(W.attributes,Fe,be,Gn,!Qe);if(ke){Be.position=ke.position,dp(ke.position.array,qe,Ce);for(let de=0;de<K;de+=32768)hp(ke.position.array,xe,Fe[de],Fe[Math.min(K,de+32768)]),await Gn()}else for(let[de,Ze]of Object.entries(W.attributes))Be[de]=Ge<Y?Oe(Ze):Ze;Qe&&await Gn(),Be._root3q=new Ie(xe.subarray(0,Ge*4),4,!0),Be._phase=new Ie(Le.subarray(0,Ge),1,!0),ze&&(Be.color=new Ie(ze.subarray(0,Ge*3),3,!0));let dt=(de,Ze,j)=>de.isInterleavedBufferAttribute?new Vn(de.data,de.itemSize,de.offset+Ze*de.data.stride,de.normalized):new Ie(de.array.subarray(Ze*de.itemSize,j*de.itemSize),de.itemSize,de.normalized),rt=N.userData||{},Ct=Dm(Be,Fe,l.scale,ie,Tg.value,pt),ht=rt.bladeChunks&&rt.bladeChunks.length?rt.bladeChunks:[{bladeStart:0,bladeCount:K}],St=[];for(let de=0;de<ht.length;de++){let Ze=ht[de],j=Ze.bladeStart+Ze.bladeCount,{min:$,max:ae}=it(Ze.bladeStart,j),he=Ze.max?[0,1,2].map(We=>Math.max(Ze.max[We]-ae[We],$[We]-Ze.min[We],0)):[1,1,1],ue=Math.ceil(Ze.bladeCount/4),Me=Qe?Fe:be,Se=Ze.bladeStart;for(;Se<j;){let We=Se,st=0;for(;We<j&&We-Se<ue;){let ct=Me[We+1]-Me[We];if(st+ct>65535)break;st+=ct,We++}We===Se&&(We=Se+1);let Et=1048576,at=Ct(Se,We),{tileOf:an}=at,Wt=new Float64Array(We-Se),Ro=0,Rs=0,Ni=0;for(let ct=Se;ct<We;ct++)ge(ct)&&(Wt[Ro++]=(an[ct-Se]*65536+ce[ct])*Et+(ct-Se),Rs+=we[fe[ct]]||0,Ni+=Ee[fe[ct]]?.length||0);Wt.subarray(0,Ro).sort();let sn=new Uint16Array(Rs*3+Ni),$e=new Float32Array(Ro),Mt=new Uint32Array(Ro),io=new Uint32Array(Ro),Gt=Rs*3,Nt=Fe[Se],bn=Fe[We],Fo=0,Bn=0,ba=Gt;at.first=new Uint32Array(at.groups[0].length+1).fill(Ro),delete at.tileOf;for(let ct=0;ct<Ro;ct++){let yo=Se+Wt[ct]%Et,Er=ce[yo];for(;Bn<=an[yo-Se];)at.first[Bn++]=ct;let Ba=ne[fe[yo]],ks=Fe[yo]-Nt;for(let cn=0;cn<Ba.length;cn++)sn[Fo++]=ks+Ba[cn];$e[ct]=Math.fround(Er/65535),Mt[ct]=Fo;let Ia=Ee[fe[yo]];for(let cn=0;cn<Ia.length;cn++)sn[ba++]=ks+Ia[cn];io[ct]=ba}let{min:Pi,max:In}=it(Se,We);for(let ct=0;ct<3;ct++)Pi[ct]-=he[ct],In[ct]+=he[ct];St.push({vA:Nt,vB:bn,index:sn,min:Pi,max:In,lodR1:$e,lodEnd:Mt,slimEnd:io,whole:Gt,cells:at}),Se=We}await Gn({type:"stage",stage:"expanding",frac:.6+.4*(de+1)/ht.length})}q.removeFromParent(),N.dispose(),Je.meadow=performance.now(),console.info(`meadow repack: ${K} blades, ${Ge+" of "+Y+(Qe?" verts (phone: half the blades)":" verts")}, ${ne.length} patterns, ${St.length} sub-chunks (uint16) expanded in ${(performance.now()-se).toFixed(0)} ms`),l.updateWorldMatrix(!0,!1);let Pt=new Z;l.matrixWorld.decompose(new Z,new Xt,Pt),k.vertexColors=!0,k.needsUpdate=!0,pa(k,"blade",!0,Pt.toArray(),!0,!0,!0);let so=[];St.forEach((de,Ze)=>{let j=new et;for(let[he,ue]of Object.entries(Be))j.setAttribute(he,dt(ue,de.vA,de.vB));ke&&ke.paint(j,de.vA,de.vB),j.setIndex(new Ie(de.index,1)),de.index=null;let $=new lt;$.min.set(...de.min).divide(l.scale),$.max.set(...de.max).divide(l.scale),j.boundingBox=$,j.boundingSphere=$.getBoundingSphere(new $t),j.userData=W.userData;let ae;Ze===0?(ae=l,l.geometry=j):(ae=new Re(j,l.material),ae.name=l.name+"_c"+Ze,ae.userData=l.userData,ae.castShadow=l.castShadow,ae.receiveShadow=l.receiveShadow,l.parent.add(ae),ae.position.copy(l.position),ae.quaternion.copy(l.quaternion),ae.scale.copy(l.scale),ws.push(ae)),so.push(ae),ln.push({mesh:ae,c:de})}),W.dispose(),console.info(`blades: ${so.length} frustum-culled sub-chunks`),l.userData.keepPainted=!0,l.userData.shadowRole={material:I?.name,cast:!1,receive:!0,response:"meadow"};return}if(l.name===me.nodes.meadowTable||l.parent?.name===me.nodes.meadowTable){l.visible=!1;return}let L=(I?.name||"").startsWith(me.prefixes.housePart);if(S&&!C&&!P&&!L){l.updateWorldMatrix(!0,!1);let q=new Z;l.matrixWorld.decompose(new Z,new Xt,q),ky(l,Hr.points,q),pa(k,"blade",!!l.geometry.attributes._height,q.toArray(),!!l.geometry.attributes._phase,!!l.geometry.attributes._root),l.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),Ty(l),l.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(D){l.updateWorldMatrix(!0,!1);let q=new Z;l.matrixWorld.decompose(new Z,new Xt,q);let N=await nu(l,Gn);if(N){if(k.map=null,k.transparent=!1,pa(k,"petal",!0,q.toArray(),!1,!0),Tc){let oe=l.geometry.attributes._flower_root;Tc.attach(l,ne=>{let te=Math.sin(oe.getX(ne)*12.9898+oe.getZ(ne)*78.233)*43758.5453;return te-Math.floor(te)})}l.castShadow=!1;let W=ou(l,N,!!Tc);W&&(ki.push(W),ws.push(...W.meshes)),De&&nn.push(l,...W?.meshes||[])}else k.alphaTest=.5,k.forceSinglePass=!0}else if(l.parent&&l.parent.name===me.nodes.island&&C&&!D){if(xo){let q=zh(l,t,Ea.island,Wr.level.value);en(q.material,Rt,gt,Jt,{leafy:!0,low:!0}),Pe.add(q),Qo.push(q)}Lt&&Lt.sampleGround(l),On.grid||setTimeout(()=>{On.grid||py(l)},1500)}else if(l.name===me.nodes.tree||M){ao.init(pr.box),A1.push(l),On.trunk={x:Zn[0]+.2,z:Zn[2]+.03,r:2.1,top:ao.base+.55*ao.height};let q=wl(l.geometry);pa(k,"tree",!1,[1,1,1],!1,!1,!1,q);let N=new zs({depthPacking:Ts,side:nt});pa(N,"tree",!1,[1,1,1],!1,!1,!1,q),N.customProgramCacheKey=()=>"wood-depth-v755";{let W=k.onBeforeCompile;k.onBeforeCompile=oe=>{W(oe),oe.uniforms.uBarkFlat=By,oe.vertexShader=xy+oe.vertexShader.replace("#include <project_vertex>",yy+"#include <project_vertex>"),oe.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+oe.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}l.customDepthMaterial=N}else if(R){A1.push(l);let q=wl(l.geometry);pa(k,"tree",Us(l.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,q),z&&Q&&wy(C);let N=k.onBeforeCompile;if(k.onBeforeCompile=W=>{if(N&&N(W),z){W.uniforms.uOilSun=Rt,W.uniforms.uOilLive=Jt,W.uniforms.uCanopyC=Bc.centers,W.uniforms.uCanopyR=Bc.radii,W.uniforms.uCanopyRight=Bc.right,W.uniforms.uCanopyDepth=Bc.depth;let oe=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,ne=De?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",te=`uniform vec3 uOilSun; uniform float uOilLive;
`+(ne&&ne+oe+ri),J=Us(l.geometry,"_leaf_seed");W.vertexShader=te+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump;
`+W.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${Us(l.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${J?"_leaf_seed":"0.5"};
             vClump = treeRow(4).w;
             ${ne&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),W.fragmentShader=Co+(ne&&ne+`varying float vShade;
`||oe)+ld+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump;
            `+W.fragmentShader.replace("#include <map_fragment>",rg).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));










              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));

              float plate=smoothstep(30.,75.,length(cameraPosition-vOilPosition));
              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              bool counts=plate<1.||against>0.;
              float facing=clamp(dot(normalize(vOilNormal),leafKey)*.5+.5,0.,1.);








              ${ne?"float shell=vCanopy.x;":"float shell=1.; if(counts)shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float form=smoothstep(-0.55,0.65,vSunSide);
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);

              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition));
              float score=mix(.40,.23,group)*facing+mix(.65,.78,group)*shell+mix(.18,.08,group)*(r1-.5);








              float own=1.; ${ne?"own=vShade;":"if(counts)own=meadowShadowFast();"}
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
                float skin=${ne?"vCanopy.z":"canopySkin(vOilPosition)"}, shaded=1.-smoothstep(.30,.75,value);
                col*=mix(1.,mix(.66,1.10,skin),nearLeaf*shaded);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.014,.030,.019);
                col+=nearLeaf*shaded*(1.-skyFace)*skin*(.2+.9*r2)*vec3(.024,.036,.005);
              }
              { float l=dot(col,vec3(.2126,.7152,.0722)); col=max(vec3(0.),mix(vec3(l),col,1.+.06*nearLeaf*(1.-value)))*mix(vec3(1.),vec3(1.03,1.03,.96),nearLeaf); }
              if(plate>0.)col=mix(col,paintedCrown(vLeafRest,vSunSide,vClump,r2),plate);


              if(against>0.){
                float thin=${ne?"vCanopy.y":"crownThin(vOilPosition,through)"};
                thin=clamp(smoothstep(-.10,1.02,thin)+.30*(spray-.5)+.42*(paint.r-.5)+.30*(r2-.5)+.36*vClump,0.,1.);
                vec3 glow=mix(vec3(.040,.098,.030),vec3(.125,.205,.034),smoothstep(.12,.56,thin)); glow=mix(glow,vec3(.262,.345,.046),smoothstep(.50,.98,thin))*(.58+.36*r1+.50*skyFace);
                col=mix(col,max(col,glow),against*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
              }


              float edge=1.-smoothstep(.48,.91,diffuseColor.a);
              outgoingLight=col*mix(mix(brush,1.,.58*edge),1.,.55*group);
              outgoingLight+=nearLeaf*edge*lit*vec3(.042,.044,.008);
              #include <opaque_fragment>`)}W.fragmentShader=W.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},z){let W=new zs({depthPacking:Ts,map:C,alphaTest:.5,side:nt});pa(W,"tree",Us(l.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,q);let oe=W.onBeforeCompile;W.onBeforeCompile=ne=>{oe(ne),ne.fragmentShader=ne.fragmentShader.replace("#include <map_fragment>",rg)},W.customProgramCacheKey=()=>"leaf-depth-v223-"+l.name,l.customDepthMaterial=W}k.customProgramCacheKey=()=>"treecards-"+l.name,console.log(`tree cards: ${l.geometry.attributes.position.count} verts, tint ${S?"COLOR_0":"none"}, canopy ${ao.height.toFixed(1)} m x ${ao.uWidth.value.toFixed(1)} m`)}else l.name.includes(me.substrings.clothes)&&(l.userData.shadowDynamic=!0,gu(k),wt.pending=l);let O=S&&!C&&!P&&!(I?.name||"").startsWith(me.prefixes.housePart)||D,U=l.userData.uniformPlaster||G||H||F||P||R||O;U||en(k,Rt,gt,Jt,{wind:l.name===me.nodes.tree||M,turf:l.parent?.name===me.nodes.island,glass:!!I?.name?.startsWith(me.prefixes.houseWindow),roof:I?.name===me.materials.roofPaint1||I?.name===me.materials.roofPaint2,bark:M,soft:l.name.includes(me.substrings.clothes),stiff:De&&l.name.includes(me.substrings.clothes),skim:I?.name===me.materials.boat||I?.name===me.materials.pier,trim:I?.name===me.materials.houseRoofEdgeTrim,houseCentre:new Z(...uf.center),ground:l.parent?.name===me.nodes.island?xo:null,bank:{level:Wr.level,time:fo.t}}),l.userData.keepPainted=!0,l.userData.shadowRole={material:I?.name,cast:l.castShadow,receive:l.receiveShadow,response:R?"translucent canopy":O?"meadow":U?"authored sun/fill":"shared sun/fill"};let V=l.geometry.userData.lod&&r.get(l.geometry.userData.lod.id),ee=l.userData.uniformPlaster?"walls":I?.name===me.materials.roofPaint1?"roof":null;if(ee){a[ee]=l;let q=l.geometry.attributes.position;for(let N of new Set([l.geometry.index,V?.near,V?.far]))N?.array&&GA(N.array,W=>q.getZ(W)+3.52)}PA(a.roof,a.walls),I?.name===me.materials.ground&&k.side===nt&&(k.side=R1,k.shadowSide=nt,OA(l,k,Ve)),V&&gr?V.near?l.userData.lodPending={near:V.near,far:V.far||null}:V.far&&(l.userData.lod={near:l.geometry.index,far:V.far,on:"near"},gr.add(l)):Pn&&!V&&!O&&!R&&!D&&l.geometry.index&&l.geometry.index.count>=jf*3&&Pn.push(l),va&&!O&&!R&&!D&&l.geometry.index&&l.geometry.index.count>=jf*3&&va.push(l)},d=await Ey;d&&await gn.ready,pr=d&&yd(xd(gn,d),{keep:De?Qs.keep:1,phone:De});let u=[];o.traverse(l=>{l.isMesh&&u.push(l)});let m=[],f=performance.now();for(let l=0;l<u.length;l++){let E=u[l];performance.now()-f>4&&(to({type:"stage",stage:"building",frac:l/u.length}),await vr(),f=performance.now()),f1=performance.now();let I=performance.now();await A(E),ut&&m.push([E.name,Math.round(performance.now()-I)])}ut&&(Je.visits=m.sort((l,E)=>E[1]-l[1]).slice(0,8)),Je.visited=performance.now(),Pe.add(o),Qo.push(o),Ue.doors=(()=>{let l=o.getObjectByName(me.nodes.house);return l?Kn.map(E=>l.localToWorld(new Z(...E.at))):[]})(),n&&(Ue.view=N2(n,vt)),Ue.door=Ue.doors[0]||null;{let l=o.getObjectByName(me.nodes.house);if(l){l.updateWorldMatrix(!0,!1);let E=l.matrixWorld.clone().invert(),I=new Z;Es.setKeepOut((C,S)=>(I.set(C,l.matrixWorld.elements[13],S).applyMatrix4(E),I.x>-5.3&&I.x<8.32&&I.z>-8.18&&I.z<1.16))}}let s,h=!1;Ue.prefetch=()=>{if(h||Xe.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;h=!0;let l=ZA(Mi);s=caches.open("isola-world").then(async E=>{if(await E.match(l))return null;let I=await fetch(l,{priority:"low"});if(!I.ok)return null;let C=0,S=Mi?2344076:2281352,Q=await(I.body&&typeof TransformStream=="function"?new Response(I.body.pipeThrough(new TransformStream({transform(z,T){C+=z.byteLength,Ue.state==="loading"&&(Ue.progress=Math.max(Ue.progress||0,.55*Math.min(C/S,1))),T.enqueue(z)}}))):I).blob();return Q.size!==(Mi?2344076:2281352)?null:(E.put(l,new Response(Q)).catch(()=>{}),Q)}).catch(()=>null),s.then(()=>setTimeout(()=>{s=null},15e3))},Ue.load=async()=>{if(Ue.state!=="idle"||Xe.has("nohouse"))return;Ue.state="loading",Ue.t0=performance.now();let l=Ue.T={};Ue.progress=0;let E=s;s=null;let I,C=Bs;try{if(I=Dy(),Mi){let M=new ha().setWorkerLimit(Fi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(He);C=new e0().setMeshoptDecoder(gn).setKTX2Loader(M)}let{loadInterior:S}=await import("./interior-VTVBPMCM.js");await S({approaching:E,yieldTask:vr,THREE:Ve,scene:Pe,loader:C,phone:Mi,still:vo,levelsWorker:Xe.has("nolevels")?null:new URL("./simplify-worker.js?v="+rn,import.meta.url).href,onProgress:M=>{Ue.T===l&&Ue.state==="loading"&&(Ue.progress=Math.max(Ue.progress,M))},root:o,collide:On,memoryTier:De,marks:l,lookat:v1,pose:Xe.get("interior"),renderer:He,camera:_e,fly:En,clipAlso:[me.nodes.meadow,me.nodes.island],roof:{box:Ic,names:me}}),Ue.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Ue.t0)} ms`),Ue.pending&&(Kr().show("100%",null),window.HOUSE_WALK.enter())}catch(S){Ue.state="failed",Kr().hide(),console.error("the house failed to load",S)}finally{Ue.pending&&(Ue.pending=!1,xn.releaseMovement()),I?.(),C!==Bs&&C.ktx2Loader.dispose()}},(Xe.has("interior")||ut&&Xe.has("scroll"))&&Ue.load();let c=()=>{--l1===0&&gn.useWorkers?.(0),Di&&Di.dispose()},p=async()=>{let l=I=>to({type:"stage",stage:"warming",frac:I}),E;for(let I=0;I<2;I++)try{l(.035),E=await(Cc||(Is||Lg()).then(C=>ig(C,Fi)));break}catch(C){console.warn("meadow load",C),await Promise.allSettled([i0(pg),i0(gg)])}finally{Cc=Is=null}if(c(),!E){sp("The meadow could not load.");return}{l(.09);let I=E.scene;E=null,I.userData.terrainProfile!==Cs.version&&console.warn("meadow: terrain profile "+I.userData.terrainProfile+" vs the core's "+Cs.version);let C=[];I.traverse(S=>{S.isMesh&&C.push(S)});for(let S of C)await Gn(),await A(S);if(l(.19),Lt&&Lt.clearMeadow(I,zA),Da(I,new Set),ln.length&&!Xe.has("capture")){I.updateMatrixWorld(!0);let S=ln[0].mesh,M=[..._A(),I1.material(S.material)].filter(Q=>Q!==S.material).map(Q=>UA(S,Q));await tl(Ve,He,Pe,I,M,"meadow",null,Q=>l(.19+.19*Q)).catch(Q=>console.warn("meadow staging",Q))}Pe.add(I),Qo.push(I),Je.meadowReady=performance.now(),tu().then(S=>{S&&console.info(`cache: ${S} old world file${S>1?"s":""} removed`)})}};{let l=null,E=null;if(o.traverse(C=>{C.isMesh&&C.userData.treeBark&&(l=C),C.isMesh&&C.userData.treeCards&&(E=C)}),E&&pr){let C=fd(E.geometry,"_leaf_seed");Qs.attach(E,S=>C.getX(S),!0)}l&&pr&&(l.userData.lod={near:l.geometry.index,far:pr.far,on:"near"},Or.add(l));let I=l&&await by;if(I&&(await gn.ready,ag=hd(l,dd(gn,I),De)),l&&!l.castShadow){let C=Bu(l.geometry.attributes.position,[31.38,ud+.5,-3.01],10.5);C&&(Pe.add(C),nn.push(C))}}Je.twigs=performance.now(),await vr();let g=od(o,me);if(g){if(go.has("warp"))for(let l of g.spots)l.add(Iy(l,Ic));Fc.setRoof(g.spots,g.yaw)}o.traverse(l=>{l.isMesh&&l.material?.name===me.materials.chimneyFlue&&l.material.color.setHex(1971729)});{let l=o.getObjectByName(me.nodes.house),E=null;if(o.traverse(I=>{I.isMesh&&I.material?.name===me.materials.doorStep&&(E=I)}),l){l.updateWorldMatrix(!0,!1);let I,C,S=[];l.traverse(F=>{F.material?.name?.startsWith(me.prefixes.houseWindow)&&F.geometry.attributes.position.count===4&&S.push(F),F.material?.name===me.materials.houseRearDoor&&(I=F),F.material?.name===me.materials.housePaintRetint&&(C=F)}),Gm(o,me,l);let M=Au(),Q=bc=uu(),z=new Ma().setFromMatrix4(l.matrixWorld).invert();for(let F of[M,Q])H0(F.material,Rt,gt,Co,Jt,null,F===Q),F.userData.houseWarp=!0,F.castShadow=!0,F.userData.keepPainted=!0,l.add(F),Or.add(F);M.geometry.boundingSphere.radius+=.09,M.customDepthMaterial=new zs({depthPacking:Ts,side:nt});for(let F of[M.material,M.customDepthMaterial])th(F,no,fo.t,z);Xh(Ve,I,F=>en(F,Rt,gt,Jt),C,l,S),l.traverse(F=>{if(F.userData.doorHardware===void 0)return;$0(F.geometry);let{broad:P}=F.userData,L=F.geometry.index?.array;delete F.userData.broad,P&&L&&Dc&&(F.userData.lod={near:F.geometry.index,far:null,on:"near",fine:[{error:.004,index:new Ie(Uint16Array.from(P,O=>L[O]),1)}]},Dc.add(F))});let{w:T,d:R}=Fn,D=l.localToWorld(new Z(Fn.x,0,Fn.z)),k=new Z(1,0,0).transformDirection(l.matrixWorld),_=new Z(0,0,1).transformDirection(l.matrixWorld),G=new Te(k.x,k.z).normalize();pn.c.value.set(D.x,D.z,G.x,G.y),pn.half.value.set(T/2+.06,R/2+.06),xo&&(xo.uniforms.uStoneFrame.value.copy(pn.c.value),xo.uniforms.uStoneHalf.value.set(T/2,R/2));let H=l.localToWorld(new Z((vt.x[0]+vt.x[1])/2,0,(vt.z[0]+vt.z[1])/2));if(pn.hc.value.set(H.x,H.z,G.x,G.y),pn.hh.value.set((vt.x[1]-vt.x[0])/2-.42,(vt.z[1]-vt.z[0])/2-.42),xo&&(xo.uniforms.uHomeFrame.value.copy(pn.hc.value),xo.uniforms.uHomeHalf.value.copy(pn.hh.value)),E){E.updateWorldMatrix(!0,!1);let F=E.geometry.index?E.geometry.toNonIndexed():E.geometry.clone(),P=l.matrixWorld.clone().invert().multiply(E.matrixWorld),L=F.attributes.position,O=new Z,U=new Z,V=[],ee=-1e9,q=1e9;for(let W=0;W<L.count;W+=3){if([0,1,2].every(J=>(O.fromBufferAttribute(L,W+J).applyMatrix4(P),al.old(O.x,O.y,O.z))))continue;let oe=0,ne=0;for(let J=0;J<3;J++)O.fromBufferAttribute(L,W+J).applyMatrix4(P),oe+=O.x/3,ne+=O.z/3;if(!(oe>1.3&&oe<3.16&&ne>.62&&ne<1.56)){V.push(W);continue}for(let J=0;J<3;J++)U.fromBufferAttribute(L,W+J).applyMatrix4(E.matrixWorld),ee=Math.max(ee,U.y),q=Math.min(q,U.y)}if(ee>-1e8){let W=new et;for(let[K,Y]of Object.entries(F.attributes)){let se=new Y.array.constructor(V.length*3*Y.itemSize);V.forEach((ie,re)=>se.set(Y.array.subarray(ie*Y.itemSize,(ie+3)*Y.itemSize),re*3*Y.itemSize)),W.setAttribute(K,new Ie(se,Y.itemSize,Y.normalized))}E.geometry.dispose(),E.geometry=W,q-=.23;let oe=ee-q,ne=$d(T,oe,R);ne.applyMatrix4(new je().makeBasis(k,new Z(0,1,0),_).setPosition(D.x,q+oe/2,D.z)),ne.applyMatrix4(E.matrixWorld.clone().invert());let te=E.material.clone();H0(te,Rt,gt,Co,Jt),Zd(te);let J=new Re(ne,te);J.name="IQ_door_step_stone",J.castShadow=E.castShadow,J.receiveShadow=E.receiveShadow,J.userData={...E.userData},J.position.copy(E.position),J.quaternion.copy(E.quaternion),J.scale.copy(E.scale),E.parent.add(J)}let N=Kn.find(W=>W.tint&&W.frame===me.materials.doorStep);if(N){let W=E.geometry.index?E.geometry.toNonIndexed():E.geometry,oe=W.attributes.position,ne=l.matrixWorld.clone().invert().multiply(E.matrixWorld),te=new Z,J=[],K=[];for(let Y=0;Y<oe.count;Y+=3){let se=0,ie=0,re=0,fe=1e9;for(let we=0;we<3;we++)te.fromBufferAttribute(oe,Y+we).applyMatrix4(ne),se+=te.x/3,ie+=te.y/3,re+=te.z/3,fe=Math.min(fe,te.y);(se>N.x[0]-.08&&se<N.x[1]+.08&&re>N.hinge[1]-.105&&re<N.hinge[1]+.035&&fe>N.y[0]-.025&&ie>N.y[0]+.01?K:J).push(Y)}if(K.length){let Y=Ae=>{let we=new et;for(let[Ee,ve]of Object.entries(W.attributes)){let Qe=new ve.array.constructor(Ae.length*3*ve.itemSize);Ae.forEach((be,ce)=>Qe.set(ve.array.subarray(be*ve.itemSize,(be+3)*ve.itemSize),ce*3*ve.itemSize)),we.setAttribute(Ee,new Ie(Qe,ve.itemSize,ve.normalized))}return we},se=Y(J),ie=Y(K);for(let Ae of[se,ie])Ae.computeBoundingSphere(),Ae.computeBoundingBox();W!==E.geometry&&W.dispose(),E.geometry.dispose(),E.geometry=se;let re=E.material.clone();re.onBeforeCompile=E.material.onBeforeCompile,re.customProgramCacheKey=E.material.customProgramCacheKey,re.color.multiply(new tt(...N.tint)),re.name=E.material.name+"_frame";let fe=new Re(ie,re);fe.name="IQ_rear_door_frame",fe.castShadow=E.castShadow,fe.receiveShadow=E.receiveShadow,fe.userData={...E.userData},fe.position.copy(E.position),fe.quaternion.copy(E.quaternion),fe.scale.copy(E.scale),E.parent.add(fe),$0(ie)}}$0(E.geometry)}}}console.info("shadow-audit-v166 "+JSON.stringify(ws.map(l=>({name:l.name,...l.userData.shadowRole,movingDepth:!!l.customDepthMaterial}))));{let l=o.getObjectByName(me.nodes.island),E=new lt().setFromObject(l||o);no.init(E)}if(window.S=Pe,window.RENDERER=He,window.CAM=_e,window.CTRL=g1,window.PHYS={Wind:zi,Grass:no,Tree:ao,Cloth:wt,Part:Lc},Pg(!0),Je.halve0=performance.now(),De){let l=[];ol(Pe,E=>l.push(E),wa);for(let E of l)a0(E,1024)&&await Gn()}Je.halve=performance.now();let B=Pn&&Pn.length?Y2(Pe,Pn):[],y=va&&va.length?J2(va):null,x=l=>!!l.material?.name?.includes(me.substrings.bark),b=l=>!!l.userData.sashRanges||(l.name===me.nodes.island||l.parent?.name===me.nodes.island)&&!l.userData.lod?.far||!!l.geometry.attributes._leaf_pivot||!!l.geometry.attributes._root3q||l===wt.mesh||l===wt.pending;if(gr&&yr&&!Xe.has("fulldetail")){Qi=Xf($f(Pe,1500,b));for(let{o:l}of Qi)(x(l)||l.name===me.nodes.island||l.parent?.name===me.nodes.island)&&(l.userData.keepThin=0)}s1=HA(ws,me),i1=[...s1,...ki.flatMap(l=>l.meshes).map(l=>({mesh:l,drift:.95}))],bc&&(bc.geometry.computeBoundingBox(),i1.push({mesh:bc,drift:.35}));{let l=o.getObjectByName(me.nodes.house);l&&(l.updateWorldMatrix(!0,!1),Ti=Ns(l.matrixWorld))}Pe.traverse(l=>{let E=vi(l,me);E&&vo.add(l,E)});let w=Da(Pe,new Set([(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry,...B.map(l=>l.geometry)]));if(console.info(`memory: ${(w/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Je.release=performance.now(),go.has("warp")){let l=Ic,E={uHB0:{value:l.min.clone()},uHB1:{value:l.max.clone()}},I=S=>{Object.assign(S.uniforms,E);let M=/uniform mat4 uShMatrix/.test(S.vertexShader)&&/vShCoord\s*=/.test(S.vertexShader);S.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},C=S=>{if(S.userData.warped)return;S.userData.warped=!0;let M=S.onBeforeCompile,Q=S.customProgramCacheKey.bind(S);S.onBeforeCompile=(z,T)=>{M&&M(z,T),I(z)},S.customProgramCacheKey=()=>Q()+"-warp",S.needsUpdate=!0};Pe.traverse(S=>{if(!(!S.isMesh||!S.userData.houseWarp)){for(let M of Array.isArray(S.material)?S.material:[S.material])C(M);S.castShadow&&(S.customDepthMaterial?C(S.customDepthMaterial):(S.customDepthMaterial=new zs({depthPacking:Ts}),C(S.customDepthMaterial),S.userData.shadowStatic=!0))}})}let v=ag;if(v&&(Pe.add(v),Qo.push(v),vo.add(v,1),Or.add(v)),xo&&go.has("grass")){let l=_h(qt,no,t,Lt?.footprint,Ea.island);en(l.material,Rt,gt,Jt,{leafy:!0}),Pe.add(l),Qo.push(l),vo.add(l,vi(l,me));{let C=Fh(qt,no,(S,M,Q)=>ca(S,M,t,Lt?.footprint)<Q,De);en(C.material,Rt,gt,Jt,{turf:!0}),Pe.add(C),Qo.push(C),vo.add(C,.2),nn.push(C)}if(Xe.get("turf")!=="0"){let C=xo.uniforms.uGroundBox.value;bs=Ep(De?"phone":"desk",{...xo.uniforms,...Lc.uniforms,uGardenBrush:wo(),uTurfSun:Rt,uWt:fo.t,uWindMean:fo.spd,uGustDir:fo.gust,uGrassLean:no.uLean,uGrassFlut:no.uFlut,uGrassTex:no.uTex,uGrassMin:no.uMin,uGrassSize:no.uSize,uShMatrix:gt.matrix,uShMap:gt.map,uShSize:gt.size,uShOn:gt.on,uShLite:gt.lite},wp(C,qt,(S,M)=>ca(S,M,t,Lt?.footprint)),C),Pe.add(bs.group),Qo.push(bs.group),ut&&(window.TURF=bs)}let E=t&&Ph(qt,no,t,De,!0);E&&(en(E.material,Rt,gt,Jt,{turf:!0}),Pe.add(E),Qo.push(E),kc.add(E),vo.add(E,vi(E,me)));let I=Lt&&Wh((C,S)=>Lt?.ground(C,S)??qt(C,S),no,De);I&&(en(I.material,Rt,gt,Jt,{turf:!0}),Pe.add(I),Qo.push(I),kc.add(I),vo.add(I,vi(I,me)),De&&nn.push(I));{let C=rm(qt,Wr.level.value,(S,M,Q)=>ca(S,M,t,Lt?.footprint)<Q,De,Lt?.SEAT);en(C.material,Rt,gt,Jt),Pe.add(C),Qo.push(C),vo.add(C,.05),De&&nn.push(C)}{let C=Xu(qt,{level:Wr.level,time:fo.t},De);en(C.material,Rt,gt,Jt,{leafy:!0}),Pe.add(C),Qo.push(C),C.userData.lod={near:C.geometry.index,far:new Ie(new C.geometry.index.array.constructor(0),1),on:"near"},Rc.add(C),nn.push(C);let S=$u(qt,{level:Wr.level},De);S.userData.lod={near:S.geometry.index,far:C.userData.lod.far,on:"near"},Pe.add(S),Qo.push(S),Rc.add(S),nn.push(S)}}(async()=>{to({type:"stage",stage:"warming"});let l=Promise.resolve(null);Lt&&(l=Lt.build().catch(R=>(console.error("station failed",R),null)));try{await p()}catch(R){console.error("meadow",R),ur("The meadow could not load.");return}let E=await l;Lt&&E&&(Or.add(Lt.picnic),Or.add(Lt.seat)),await vr(),Or.update(_e),kc.update(_e),Rc.update(_e);let I=YA(Ve,Pe,_e,{hides:Ti?.from(_e.position)?(R,D)=>!D.userData.houseWarp&&Ti.hides(R):null,boxes:R=>vo.boxesNow(R)});try{await Lo.prepare(Pe,_e,I.now,jA(He,Pe,ya.light))}catch(R){console.warn("compileAsync",R)}Je.compiled=performance.now();let C=[];if(ol(Pe,R=>{!R.isDataTexture&&!R.isVideoTexture&&!R.isCubeTexture&&R.version&&R.image?.width&&R.image?.height&&R.image.complete!==!1&&C.push(R)}),await VA(He,C,R=>to({type:"stage",stage:"warming",frac:.415+.15*R})),Je.uploaded=performance.now(),Je.programs=await XA(He,vr),Je.bindings=performance.now(),!Xe.has("capture")){let R=u.filter(D=>D.visible&&!D.isSkinnedMesh&&!D.geometry.userData.dynamic&&!Array.isArray(D.material)&&D.geometry.attributes.position?.count>=16e3);if(R.length){let D=k=>to({type:"stage",stage:"warming",frac:.565+.185*k});await tl(Ve,He,Pe,new Vt,R,"island",null,D).catch(k=>console.warn("island staging",k))}}Je.staged=performance.now(),to({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(R=>requestAnimationFrame(R));let S=performance.now();C1(),Je.warm=[Math.round(performance.now()-S)],to({type:"stage",stage:"warming",frac:.94});let M=KA(He.getContext());if(wt.pending){let R=wt.pending;await wt.prepare(R,vr),wt.pending=null;let D=bu(_=>en(_,Rt,gt,Jt));if(await Lo.prepare(Pe,_e,[D]),Pe.add(D),Qo.push(D),Or.add(D),De&&(D.castShadow=!1,nn.push(D)),!R.castShadow){let _=Iu(wt);_&&(Pe.add(_),nn.push(_))}let k=R.userData.lodPending;if(k&&gr){R.userData.lodPending=null;for(let _ of["near","far"])k[_]&&(k[_]=wt.line.thin(k[_]));R.userData.lod={near:k.near,far:k.far,on:"near"},R.geometry.setIndex(k.near),gr.add(R)}}await M,to({type:"stage",stage:"warming",frac:1}),await vr(),Je.warmed=performance.now(),nl(Pe,He,wa),setTimeout(()=>nl(Pe,He,wa),15e3),Je.ready=performance.now(),setTimeout(()=>JA(He,I.later,R=>Lo.prepareOne(R,Pe,_e)).then(R=>{Je.allPrograms=[R,performance.now()]},R=>console.warn("later shaders",R)),250),!Xe.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let R=document.querySelector("meta[name=rooms]")?.getAttribute("content");R&&!Xe.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:R,fetchPriority:"low"}))},4e3),Lt&&E&&import("./host-ER3QXIZD.js").then(({createSeat:R})=>{ro=R({renderer:He,camera:_e,scene:Pe,station:Lt,sea:yn,pano:Wn.panoTex,onChange:D=>{Es.setQuiet(D),D||(_e.fov=En.fov0,_e.updateProjectionMatrix(),xn.releaseMovement(),xn.syncFromCamera())}}),ut&&(window.FISHSEAT=ro),ro&&Xe.get("fish")==="seat"&&ro.sit()}).catch(R=>console.warn("the fishing seat did not load",R)),Lt&&ut&&(window.STATION=Lt);let Q=(R,D)=>Math.round(Je[D]-Je[R]);console.info(`load: fetch ${Q("t0","fetched")} ms, parse ${Q("fetched","parsed")} ms, build ${Q("parsed","visited")} ms, finish ${Q("visited","ready")} ms (warm-up included)`),window.T_LOAD=Je;let z=document.getElementById("loading");if(z.style.opacity=0,setTimeout(()=>z.remove(),700),to({type:"ready"}),Hg.ready(),gr&&!Xe.has("fulldetail")&&_m(Pe),Pc.ready(),ut&&Xe.get("off")){let R=new Set(Xe.get("off").split(","));if(R.has("post")&&Ng(!1),R.has("mirror")&&(pt.noMirror=!0),R.has("shadow")&&(He.shadowMap.enabled=!1),R.has("meadow"))for(let{mesh:D}of ln)D.visible=!1;R.has("tree")&&Pe.traverse(D=>{D.isMesh&&D.geometry.attributes._tree_id&&(D.visible=!1)}),R.has("water")&&yn&&(yn.visible=!1),console.info("off: "+[...R].join(", "))}if(Bs.loadAsync("./fish.glb?v="+d1).then(R=>{let D=null;R.scene.traverse(k=>{k.isMesh&&!D&&(D=k)}),D&&Es.leap.setModel(D)}).catch(R=>console.warn("fish.glb did not load; no fish leaps",R)),y){for(let R of y)vo.has(R.o)&&(R.corners=R.positions.slice());Je.lightenPending=!0,X2(y,{workerUrl:new URL("./simplify-worker.js?v="+rn,import.meta.url).href,ratio:.04,error:.4,fine:{errors:vy,moving:va.filter(R=>R.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||R===wt.mesh||R===wt.pending)}}).then(R=>{Je.mirrorFar=R;for(let D of y)D.o.userData.lod&&c1.add(D.o),D.corners&&(vo.levelsOf(D.o,D.corners),D.corners=null);console.info("mirror levels (desktop): "+R.map(D=>`${D[0]} ${D[1]} -> ${D[2]}`).join("; ")+` in ${R[0]?R[0][3]:0} ms`)},R=>console.warn("mirror levels failed; the mirror keeps every triangle",R)).finally(()=>{Je.lightenPending=!1})}let T=()=>{if(!Qi)return;let R=$f(Pe,1500,k=>b(k)||Qi.some(_=>_.o===k)).filter(k=>k.geometry.attributes.position.array),D=wt.mesh?.userData.lod?[wt.mesh]:[];$2([...Qi,...Xf([...R,...D])],{workerUrl:new URL("./simplify-worker.js?v="+rn,import.meta.url).href,each:k=>{k.o.userData.lod.fine&&Dc.add(k.o),vo.has(k.o)&&vo.levelsOf(k.o,k.positions)}}).then(k=>{Je.eyeLevels=k,console.info("eye levels (phone): "+k.map(_=>_.join(" ")).join("; ")+` in ${k.ms} ms`)},k=>console.warn("no eye levels; the near ones stay",k))};if(Pn?.length||T(),Pn&&Pn.length){Je.lightenPending=!0;let R=(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry;j2(Pn,B,{workerUrl:new URL("./simplify-worker.js?v="+rn,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([R])}).then(D=>{Je.lightened=D;for(let k of Pn)k.userData.lod&&(gr.add(k),vo.levelsOf(k));console.info("lightened (phone): "+D.map(k=>`${k[0]} ${k[1]} -> ${k[2]} near / ${k[3]} far tris`).join("; ")+` in ${D[0]?D[0][4]:0} ms`)},D=>{console.warn("lightening failed; the phone keeps every triangle",D),Da(Pe,new Set([(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry]))}).finally(()=>{Je.lightenPending=!1,Je.lighten=performance.now(),T()})}if(vn.readyAt||(vn.readyAt=performance.now()),De){let R=new co,D=new je,k=new $t;wt.seen=()=>{let _=wt.mesh;return!_||_.castShadow||!_.visible?!!_&&_.castShadow:(_.geometry.boundingSphere||_.geometry.computeBoundingSphere(),k.copy(_.geometry.boundingSphere).applyMatrix4(_.matrixWorld),k.radius+=1,D.multiplyMatrices(_e.projectionMatrix,_e.matrixWorldInverse),R.setFromProjectionMatrix(D),R.intersectsSphere(k))}}Xe.get("tier")==="phone"&&wn.wholeLadder()})()},e=>{i0(n1),console.error("island_world.glb failed to parse",e),ur("The island could not load.")});var Fg=!0,Lo=A2({renderer:He,samples:ut&&+Xe.get("msaa")||(De&&!m1?4:2),halfKuwahara:!1});xg=!0;qA(Lo.target);ut&&(window.POST=Lo);var Hg=s2({renderer:He,scene:Pe,extraTextures:wa,build:rn,overlay:Xe.has("stats"),tier:()=>({memory:De,touch:document.body.classList.contains("touch"),applied:vn.applied,ladderOn:vn.on}),load:()=>Je,targets:()=>{let e=He.domElement,o=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(o.push(...Lo.targets()),yn){let n=yn.getRenderTarget();o.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return ya.light&&ya.light.shadow.map&&o.push({name:"shadow",w:ya.light.shadow.mapSize.x,h:ya.light.shadow.mapSize.y,bpp:8}),_c.cache&&o.push({name:"shadow cache",w:_c.cache.width,h:_c.cache.height,bpp:8}),o}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(fo.on=!1);Sg();function Ng(e){Fg=e}var{SUN:ya,placeSun:_y,setLiveLight:Pg,updateShadowMapSize:Ly,updateShadowUniforms:Fy}=E2({scene:Pe,oilSun:Rt,plasterLive:Jt,visibleSunOn:p1,shadow:gt,knobs:pt}),_c=b2({renderer:He,light:ya.light,knobs:pt});ut&&(window.SHADOW_CACHE=_c);{let e=He.shadowMap,o=e.render,n=ao,t=new Te,a=n.uBranch.value.map(()=>new Te);e.render=function(...r){if(!(De&&pt.shadowHold&&pt.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return o.apply(this,r);let i=n.uFlutter.value,A=[yt.heave.value,yt.roll.value,yt.pitch.value];t.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((d,u)=>{a[u].copy(d),d.set(0,0)}),n.uFlutter.value=0,yt.heave.value=yt.roll.value=yt.pitch.value=0;try{return o.apply(this,r)}finally{n.uTrunk.value.copy(t),n.uBranch.value.forEach((d,u)=>d.copy(a[u])),n.uFlutter.value=i,[yt.heave.value,yt.roll.value,yt.pitch.value]=A}}}if(ut){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:Z,MathUtils:kt,camera:_e,FLY:En,setCamMode:Cg,restoreHero:x1,LOOKAT:v1,HOME_DROP:Eg,postMat:Lo.material,Wind:zi,WIND:fo,placeSun:_y,HORIZON:hy,applyHorizon:Ig,COLLIDE:On,groundY:qt,windowVariants:K0,TERRAIN_PROFILE:Cs,setPainterly:Ng,setLiveLight:Pg,VISIBLE_SUN:Gc,BUILD:rn})}var Hy=document.getElementById("fps"),e1=0,t1=performance.now(),xa=performance.now(),ga=0,Ri=0,ys=wr;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{xa=performance.now()},{passive:!0});var cg=0,Sc=performance.now(),o1=new Z;function Gg(){if(!Ue.door||Ue.state==="ready"||Ue.pending||Xe.has("nohouse"))return;_e.getWorldDirection(o1);let e=!1;for(let o of Ue.doors){let n=o.x-_e.position.x,t=o.z-_e.position.z,a=Math.hypot(n,t);a>30||Math.abs(_e.position.y-o.y)>3||(Ue.state==="idle"&&a<20&&Ue.prefetch(),a<4.5&&n*o1.x+t*o1.z>.35*a&&(e=!0))}Ue.byDoor=e,e?Kr().show(Ue.state==="failed"?"try again":gA.in,()=>{En.on||Cg("fly"),xn.releaseMovement(),Ue.pending=!0,Kr().show("0%",null),Ue.state==="failed"&&(Ue.state="idle"),Ue.load()}):Kr().hide()}var Mc=$A(He.getContext()),lg={position:new Z,rotation:new Xt,projection:new je,w:0,h:0,remember(){this.position.copy(_e.position),this.rotation.copy(_e.quaternion),this.projection.copy(_e.projectionMatrix),this.w=He.domElement.width,this.h=He.domElement.height},unchanged(){return this.w===He.domElement.width&&this.h===He.domElement.height&&this.position.distanceToSquared(_e.position)<1e-8&&1-Math.abs(this.rotation.dot(_e.quaternion))<1e-10&&this.projection.equals(_e.projectionMatrix)}};He.setAnimationLoop(e=>{if(!Je.ready)return;let o=window.SCROLL;if(o?.busy&&(xa=performance.now(),o.inside)){Ri=ga=0,Sc=xa,o.frame(e);return}let n=Mc.ready(),t=performance.now(),a=Ue.pending&&Ue.state==="loading";if(a&&(Kr().show(Math.min(99,Math.round(100*Ue.progress))+"%",null),(!n||!wn.resizePending)&&lg.unchanged()&&(Mc.slow||Ue.view?.covered(_e)))){Ri=ga=0,Sc=t;return}(xn.active()||Ss?.busy)&&(xa=t);let r=!(ro&&ro.busy)&&t-xa>(ys?2e4:2e3),i=pt.dragFps!==!1&&t-xa<400,d=r&&window.HOUSE_WALK?.cat?.inAction()?ys?1e3/30:1e3/60:ys?1e3/20:1e3/30,u=a?1e3/12:r?d:ys&&!i?1e3/30:0;if(ut&&(window.__rest={idle:r,minInterval:u,sinceInput:Math.round(t-xa),touch:ys}),e>0||(e=t),u||(ga=0),u){if(e<ga-4)return;ga=e-ga>u?e+u:ga+u}let m=performance.now(),f=Ri?e-Ri:m-Sc;Ri=e;let s=f/1e3,h=Math.min(s,r?1/15:1/30),c=Math.min(s,.1);vn.on&&vn.readyAt&&m-vn.readyAt>3e3&&!r&&!a&&wn.tierStep(f,m,ys?40:20),vn.readyAt&&Hg.frame(f),Sc=m,fo.on&&(cg+=h,zi.step(h),no.step(h),ao.step(h),wt.step(h)),fo.t.value=cg,Wn.update(c),Es.update(c),Fc.update(c),n&&Og(),ro&&ro.busy?ro.tick(c):(En.on?Qg(c):Rg(c),Gg(),Un.tick(c)),Ss?.tick(c),Lc.update(_e.position,m/1e3),m-t1>=500&&(Hy.textContent=`${Math.round(e1*1e3/(m-t1))} fps \xB7 wind ${zi.U.toFixed(1)} m/s`,e1=0,t1=m),!En.on&&!(ro&&ro.busy)&&(g1.update(),Mg(null)),ro&&ro.near(_e.position),n&&(e1++,C1(e),o?.busy&&o.after(h),Ue.state==="loading"||Ue.state==="idle"&&Ue.byDoor?(lg.remember(),Mc.submitted()):Mc.clear())});var Qc=!0,fg=-1,Ag=0,u1=0;function Og(){wn.resizeForFrame()&&(_e.aspect=innerWidth/innerHeight,En.fov0=Bg(_e.aspect),ro?.busy||(_e.fov=En.fov0),Ig())}function C1(e=performance.now()){wn.resizePending&&Og(),window.HOUSE_WALK?.cat?.advance(e),u1++;let o=.5*He.domElement.height*Math.abs(_e.projectionMatrix.elements[5]),n=Qs.update(Math.hypot(_e.position.x-ao.cx,_e.position.z-ao.cz),o);if(Qs.main(),De){Tc.update(_e);let A=gr.update(_e),d=performance.now();(pt.shadowHold&&pt.shadowEveryFrame!==!0?A||Math.abs(n-fg)>.05||d-Ag>4e3:pt.shadowEveryFrame!==!1||(u1&1)===1)&&(Qc=!0,fg=n,Ag=d),He.shadowMap.autoUpdate=!1,He.shadowMap.needsUpdate=Qc,Qc=!1}Or.update(_e)&&(Qc=!0),pt.eyeLevel!==!1&&(c1||Dc)?.eye(_e,o,pt.eyePx),kc.update(_e),Rc.update(_e);for(let A of ki)A.update(_e);Ms&&Ms.updateCamera(_e,Wr.level,ro?.busy,ro&&Lt.SEAT),Ly(),Fy(),Im(fo.t.value),Nc.value=pt.lodOff?0:1,pt.mirrorKeep!==void 0&&(B1.value=pt.mirrorKeep),el(_e,1,Nc.value>=.5,pt.lodRangeOff),I1.update(_e),bs?.update(_e,He);let t=window.HOUSE_WALK,a=(t?t.byClosedWall:Ue.byDoor)&&pt.doorView!==!1&&Ue.view,r=pt.roomView!==!1&&t?.windows,i=ro?.seated&&!De&&He.shadowMap.autoUpdate&&pt.bankShadows!==!1&&B2(_e,Rt.value,ao);try{if(i)for(let d of A1)d.castShadow&&(Zf.push(d),d.castShadow=!1);let A=pt.sightLines===!1?null:s1;a&&a.begin(_e,yn,ln,ki,A),r&&r.begin(_e,t.doors,He.shadowMap,Qo,yn,ln,ki,pt.roomInMirror?null:nn,pt.roomRanges!==!1,A,Ue.view,pt.storeys!==!1?t.storeys:null),pt.turfCut!==!1&&bs?.cut(yg(_e)),Fg?Lo.render(Pe,_e,pt):He.render(Pe,_e)}finally{for(;Zf.length;)Zf.pop().castShadow=!0;uy(),r&&r.end(),a&&a.end()}}window.RENDER_ONCE=C1;ut&&(window.BODIES=vo);window.STEP=e=>{En.on?Qg(e):Rg(e),Gg()};window.HOUSE=Ue;ug();
