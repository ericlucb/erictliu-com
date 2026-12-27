import{a as ms,b as Vf,c as gc,d as ps,e as Kf,f as Yf,g as jf,h as Jf,k as Xf}from"./chunk-K36UW3AO.js";import{a as kf,c as Df,d as qf,e as A1,f as Dn,g as xc,h as f1,i as va,j as u1,k as d1,m as h1}from"./chunk-PFSTCU7D.js";import{b as Gf,d as Pf,e as bt,f as Of,g as Wf,h as Mi,i as Uf,j as Do,l as r1,m as a1,q as s1,r as i1,s as c1,t as l1,u as ir,v as kn}from"./chunk-VAKYY37K.js";import{a as _f,b as Ff,c as Nf,e as Hf,f as ga,g as yc,h as m1,i as p1}from"./chunk-SOGUY2RJ.js";import{B as R1,D as k1,F as D1,H as bc,I as T1,J as z1,K as L1,L as _1,M as F1,N as N1,O as H1,Q as xa,R as Cc,S as Di,T as Sc,U as G1,V as P1,W as Ti,X as O1,Y as zi,a as Qi,b as cr,c as wc,d as g1,e as Ec,f as Bc,g as Ri,h as v1,i as x1,j as y1,k as w1,l as E1,m as Ic,n as B1,o as I1,p as b1,q as ki,t as C1,x as S1,y as M1,z as Q1}from"./chunk-Q6HO4CWK.js";import{a as he,b as lt,c as hs,d as Rf,f as rr,h as ar,i as sr,j as ma,k as pa}from"./chunk-G22YY3GO.js";import{a as mc,b as nr,c as wt,d as Qf,e as Qn,h as nn,i as bi}from"./chunk-EVWLQNS2.js";import{a as ao,d as ua}from"./chunk-OJGBSJQO.js";import{a as da,b as ha,c as Tf,d as Ci,e as zf,f as Lf}from"./chunk-3MMXD7BS.js";import{a as Si,b as pc,c as $f,d as vc,e as Zf,f as rn,g as Rn,h as e1,i as t1,j as o1,k as n1}from"./chunk-JVPKPBVD.js";import{$ as af,A as pi,Aa as Af,B as Bo,Ba as $e,C as YA,Ca as et,D as ls,Da as _e,Db as Bf,E as Ro,Eb as Ii,F as on,Fa as ff,Fb as If,G as sa,Ga as Lt,Gb as bf,H as ia,Ha as xi,I as jA,Ia as yi,J as JA,Ja as Ao,Jb as Cf,K as XA,Ka as or,L as $A,Lb as Sf,M as ZA,Ma as uf,N as ef,Na as wi,O as tf,Oa as us,Ob as Mf,P as of,Pa as Po,Pb as hc,Q as Ac,Qa as df,Qb as qe,R as nf,Ra as hf,Sa as Aa,Ta as mf,Ua as ds,X as As,Y as fc,Ya as fa,Z as Io,_ as rf,_a as pf,a as Cr,aa as sf,ab as gf,b as Sr,bb as vf,c as NA,ca as gi,d as HA,da as uc,e as GA,ea as cf,fa as ko,fb as xf,g as rt,ga as Qe,ha as ca,hb as dc,i as PA,ib as yf,jb as wf,k as OA,ka as zt,kb as Ei,la as tr,ma as lf,na as Yt,nb as Bi,o as WA,oa as X,ob as Ef,pa as ht,q as UA,qa as bo,r as qA,ra as vi,s as VA,sa as We,t as KA,ua as la,v as Mr,va as at,xa as Qt,y as tn,ya as fs,za as Se}from"./chunk-5WR7HPKS.js";import"./chunk-WOT6VMZA.js";var ya=[7,17];function W1(e,o,n=!0){let t=e.geometry,r=t.attributes._flower_root,a=t.index;if(!r||!a)return null;let c=[],s=[],h=new Map,A=t.attributes.position,m=new X;for(let b=0;b<a.count;b+=3){let w=a.getX(b),x=Math.floor(r.getX(w)/12)*128+Math.floor(r.getZ(w)/12),B=h.get(x);B||(B={box:new ht,indices:[],ordinal:[],far:[],starts:[]},h.set(x,B));let y=o?.get(w);if(y){for(let v=0;v<y.length;v+=3)s.push(b),B.starts.push(b);B.far.push(...y),c.push(...y)}B.ordinal.push(b);for(let v=b;v<b+3;v++){let i=a.getX(v);B.box.expandByPoint(m.fromBufferAttribute(A,i)),B.indices.push(i)}}if(h.size<2)return null;let f=c.length?Uint32Array.from(s):null;f&&t.setIndex(new Se(new a.array.constructor(c),1));let d=e.matrixWorld.getMaxScaleOnAxis(),u=[];for(let[b,w]of h){let x=new et;for(let[C,I]of Object.entries(t.attributes))x.setAttribute(C,I);let B=w.indices.length,y=new a.array.constructor(B+w.far.length);y.set(w.indices),y.set(w.far,B),x.setIndex(new Se(y,1)),x.setDrawRange(0,B),x.boundingBox=w.box,x.boundingSphere=w.box.getBoundingSphere(new bo);let v=w.box.clone().applyMatrix4(e.matrixWorld).getSize(m);x.boundingSphere.radius=(v.length()*.5+.52)/d;let i=new _e(x,e.material);i.name=e.name+"_field_"+b,i.position.copy(e.position),i.quaternion.copy(e.quaternion),i.scale.copy(e.scale),i.updateMatrix(),i.matrixAutoUpdate=!1,i.customDepthMaterial=e.customDepthMaterial,i.castShadow=e.castShadow,i.receiveShadow=e.receiveShadow,i.renderOrder=e.renderOrder,i.userData=e.userData,e.parent.add(i);let E=w.box.clone().applyMatrix4(e.matrixWorld);u.push({mesh:i,ordinal:Uint32Array.from(w.ordinal),offset:B,region:E,far:w.starts.length?Uint32Array.from(w.starts):null,small:!1})}t.boundingSphere||t.computeBoundingSphere();let l=t.boundingSphere.clone().applyMatrix4(e.matrixWorld);function g(b,w){let x=0,B=b.length;for(;x<B;){let y=x+B>>>1;b[y]<w?x=y+1:B=y}return x*3}function p(b){let w=n?t.drawRange.count:1/0,x=b.position.distanceTo(l.center)>l.radius+21;e.visible=x,x&&f&&t.setDrawRange(0,g(f,w));for(let B of u){let{mesh:y,ordinal:v,offset:i,region:E,far:C}=B;if(x){B.small=!!C,y.visible=!1;continue}let I=C?E.distanceToPoint(b.position):0;if(n&&C&&I>ya[0]&&I<ya[1]){let R=C[Math.min(C.length-1,Math.floor(C.length*(I-ya[0])/(ya[1]-ya[0])))],T=g(v,R),z=g(C,R);B.small=!1,y.geometry.setDrawRange(T,i-T+z),y.visible=!0;continue}B.small=C&&I>(n?ya[1]-.01:B.small?15:19);let S=g(B.small?C:v,w);y.geometry.setDrawRange(B.small?i:0,S),y.visible=S!==0}}return{meshes:u.map(b=>b.mesh),update:p}}var gs=2*Math.PI,{sin:an,cos:wa}=Math,Qr=e=>e-Math.floor(e),Ea=e=>Math.min(1,Math.max(0,e));function rg(e){let o=atob(e),n=new Uint8Array(o.length);for(let a=0;a<o.length;a++)n[a]=o.charCodeAt(a);let t=new Float32Array(n.buffer),r=[];for(let a=0;a<t.length;a+=8)r.push({x:t[a],y:t[a+1],z:t[a+2],n:t[a+3],dx:t[a+4],h:t[a+5],dz:t[a+6],yellow:t[a+7]<0?void 0:t[a+7]>0});return r}async function U1(e,o){let n=e.geometry;if(!n.userData.plants)return!1;let t=new Map,r=rg(n.userData.plants),a=new X,c=e.matrixWorld.clone().invert(),s=r.length*86,h=new Float32Array(s*3),A=new Float32Array(s*3),m=new Uint16Array(s*2),f=new Uint16Array(s),d=new Uint8Array(s),u=new Uint8Array(s),l=new Uint8Array(s),g=new Uint32Array(r.length*3*80),p=0,b=0,w=0;function x(y,v,i){g[b++]=y,g[b++]=v,g[b++]=i}for(let y of r){let G=function(Ee,Ke,Je,Ye,j,me,Ie,Fe){let De=p++;return a.set(Ee,Ke,Je).applyMatrix4(c),h[De*3]=a.x,h[De*3+1]=a.y,h[De*3+2]=a.z,A[De*3]=v,A[De*3+1]=i,A[De*3+2]=E,m[2*De]=Math.round(65535*Ea(me)),m[2*De+1]=Math.round(65535*Ea(Ie)),f[De]=Math.round(65535*Ea(Ye)),d[De]=j,l[De]=re,u[De]=Math.round(255*Ea(Fe/1.5)),De},U=function(Ee,Ke,Je,Ye,j){let me=G(Ee,Ke,Je,Ye,0,0,j,.74);G(Ee,Ke,Je,Ye,0,1,j,1.08),_>=0&&(x(_,_+1,me),x(me,_+1,me+1)),(j===0||j===.61||j===.95||j===1)&&F.push(me),_=me},ce=function(Ee,Ke,Je,Ye,j,me,Ie,Fe){let De=wa(Ee),yt=an(Ee),ct=Ke*De-Je*yt,Ft=Ke*yt+Je*De,At=ct*se+Ye*te;return G(ee+J*(T*At-z*Ft),O+J*(Ye*se-ct*te),Y+J*(z*At+T*Ft),1,j,me,Ie,Fe)};w&&!(w%32)&&await o(),w++;let{x:v,y:i,z:E}=y,C=Qr(an(21.92*v+43.17*E)*31415.926),I=Qr(C*23.47),S=Qr(C*137.16),R=Qr(C*317.13)*gs,T=wa(R),z=an(R),k=an(1.13*v+.62*E)*an(.84*E-.45*v),Q=C<.1+.15*Math.max(0,k)?3:C>.96+.1*Math.min(0,k)?4:y.yellow??I>.5?2:1,D=Q===4,M=Q===2,L=Q===3,N=y.n&&y.h/y.n>.13&&y.h/y.n<.65,$=.62*(N?y.h/y.n:.32+.1*I)*(.96+.28*(S-.42)+.068*k+(D?.19:M?-.04:L?-.08:0)),J=(.046+.018*I)*Ea($*3.8+.14)*(D?.66:L?.77:M?.87:1),re=Math.round(255*Ea($*2.45)),q=N?Math.min(.76,.57*$/Math.max(.001,Math.hypot(y.dx,y.dz)/y.n)):0,Z=N?y.dx*q/y.n:.07*T,oe=N?y.dz*q/y.n:.07*z,ie=(D?.07:.022)+.012*I,ee=v+Z+T*ie,O=i+$,Y=E+oe+z*ie,V=p,P=[],F=[];t.set(V,P);let _=-1;for(let Ee of[0,.32,.61,.82]){let Ke=Ee*Ee,Je=Ee*(1.16-.16*Ee),Ye=D?.028*Ke:ie*Ke,j=v+Z*Je+T*Ye,me=i+Ee*$,Ie=E+oe*Je+z*Ye;if(U(j,me,Ie,Ke,Ee),Ee===0||Ee>.7)continue;let Fe=R+(Ee<.5?2.56:-.42)+S*.8,De=wa(Fe),yt=an(Fe),ct=(Ee<.5?.096:.072)*(.71+.49*I),Ft=(fe,Ue,H,K)=>G(j+(De*fe-yt*Ue)*ct,me+H*ct,Ie+(yt*fe+De*Ue)*ct,Ke,6,.5+Ue*1.98,fe,K),At=Ft(0,0,0,.67),ot=Ft(.51,-.24,.37,.87),Bt=Ft(.52,0,.31,1.18),Nt=Ft(.55,.22,.4,.74),eo=Ft(1,0,.73+S*.19,1.21);P.push(At,ot,eo,At,eo,Nt),x(At,ot,Bt),x(At,Bt,Nt),x(ot,eo,Bt),x(Bt,eo,Nt)}D&&(U(ee-.073*T,O+.002,Y-.073*z,.86,.91),U(ee-.046*T,O+.026,Y-.046*z,.96,.95),U(ee-.022*T,O+.014,Y-.022*z,.995,.98)),U(ee,O,Y,1,1);for(let Ee=1;Ee<F.length;Ee++){let Ke=F[Ee-1],Je=F[Ee];P.push(Ke,Ke+1,Je,Je,Ke+1,Je+1)}let ne=D?1.85+.28*I:.108+.5*Qr(C*52.1),se=wa(ne),te=an(ne),le=ce(0,0,0,-.145,7,.5,0,.68),pe=p;for(let Ee=0;Ee<5;Ee++)ce(Ee*gs/5,.306,0,.066,7,Ee/4,1,.89+.19*an(Ee*3+R));for(let Ee=0;Ee<5;Ee++)x(le,pe+Ee,pe+(Ee+1)%5);let ge=D||M||L?5:8,ve=D?1.25:M?.71:L?.28:.31+.12*S,we=ce(0,0,0,0,Q,.5,0,.73),xe=[];for(let Ee=0;Ee<ge;Ee++){let Ke=C*gs+gs*Ee/ge,Je=.91+.167*Qr(C*27+9.13*Ee),Ye=(L?.335:D?.548:M?.5:.271)*Je,j=ve*(.77+.47*Qr(Ee*4.31+17*C)),me=.99+.161*wa(Ke+R-.45)+.103*an(Ee*71.3+C),Ie=(ot,Bt,Nt,eo)=>ce(Ke,ot*Je,Bt*Ye,Nt,Q,.5+.5*Bt,ot,eo*me),Fe=Ie(.43,-.89,.39*j,.85),De=Ie(.45,.91,.42*j,.98),yt=Ie(.748,-1,.8*j+.09,1.12),ct=Ie(.787,.98,.82*j+.073,.96),Ft=Ie(.96,-.491,j+.032,1.18),At=Ie(1,.4,.906*j,1.02);if(xe.push(yt,At),M||D){let ot=Ie(.591,0,.34*j,.81);x(we,Fe,ot),x(we,ot,De),x(Fe,yt,ot),x(yt,Ft,ot),x(ot,Ft,At),x(ot,At,ct),x(ot,ct,De)}else x(we,Fe,De),x(Fe,yt,Ft),x(Fe,Ft,De),x(De,Ft,At),x(De,At,ct)}for(let Ee=0;Ee<xe.length;Ee++)P.push(we,xe[Ee],xe[(Ee+1)%xe.length]);let Pe=ce(0,0,0,0,5,.5,.5,.48),Ve=ce(0,0,0,D?.53:M?.302:.244,5,.5,.5,1.19),Le=p,Dt=D?5:M?6:8,co=D?.107:M?.163:.193+.022*I,Et=D?.344:M?.192:.122;for(let Ee=0;Ee<Dt;Ee++){let Ke=gs*Ee/Dt;ce(Ke,co,0,Et+.025*(Ee%2),5,.5+.5*wa(Ke),.5+.5*an(Ke),.89+.137*an(Ke))}for(let Ee=0;Ee<Dt;Ee++){let Ke=Le+Ee,Je=Le+(Ee+1)%Dt;x(Ve,Ke,Je),x(Pe,Je,Ke)}}if(p>s||b>g.length)throw Error("Flower field exceeded its bounds");let B=(y,v,i,E=!1)=>n.setAttribute(y,new Se(v.subarray(0,p*i),i,E));return B("position",h,3),B("_flower_root",A,3),B("uv",m,2,!0),B("_flower_flex",f,1,!0),B("flowerForm",d,1),B("flowerWind",l,1,!0),B("flowerTone",u,1,!0),n.deleteAttribute("normal"),n.setIndex(new Se(p<=65535?Uint16Array.from(g.subarray(0,b)):g.subarray(0,b),1)),n.computeBoundingBox(),n.computeBoundingSphere(),t}var q1=`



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
`;var ag=.35,sg=.7,vs={top:7.75,fall:.812,ridge:-3.52};function ig(e=0){let o=ag+e,[n,t]=wt.x,[r,a]=wt.z,c=Math.SQRT1_2,s=Math.hypot(1,vs.fall),h=[[1,0,0,t-o],[-1,0,0,-n-o],[0,0,1,a-o],[0,0,-1,-r-o],[0,-1,0,-.05]];for(let A of[1,-1])for(let m of[1,-1]){let f=A>0?t-o:n+o,d=m>0?a-o:r+o;h.push([A*c,0,m*c,c*(A*f+m*d-sg)])}for(let A of[1,-1])h.push([0,1/s,A*vs.fall/s,(vs.top-1.3*e+A*vs.fall*vs.ridge)/s]);return h}var cg=.55;function xs(e,o=0){let n=o?null:xs(e,cg),t=new ca().setFromMatrix4(e),r=new X().setFromMatrixPosition(e),a=new X,c=ig(o).map(([w,x,B,y])=>(a.set(w,x,B).applyMatrix3(t),[a.x,a.y,a.z,y+a.dot(r)])),s=c.length,h=new Float64Array(s),A=Float64Array.from(c.flat()),m=e.clone().invert(),f=0,d=0,u=0;function l(w){if(a.copy(w).applyMatrix4(m),a.x>wt.x[0]-.1&&a.x<wt.x[1]+.1&&a.z>wt.z[0]-.1&&a.z<wt.z[1]+.1)return!1;n?.from(w),f=w.x,d=w.y,u=w.z;for(let x=0;x<s;x++)h[x]=c[x][0]*f+c[x][1]*d+c[x][2]*u-c[x][3];return!0}function g(w,x,B){let y=0,v=1;for(let i=0,E=0;i<s;i++,E+=4){let C=h[i],I=A[E]*w+A[E+1]*x+A[E+2]*B-A[E+3];if(C>0){if(I>=0)return!1;let S=C/(C-I);S>y&&(y=S)}else if(I>0){let S=C/(C-I);S<v&&(v=S)}if(y>=v)return!1}return!0}function p({min:w,max:x}){if(!g((w.x+x.x)/2,(w.y+x.y)/2,(w.z+x.z)/2))return!1;for(let B=0;B<8;B++)if(!g(B&1?x.x:w.x,B&2?x.y:w.y,B&4?x.z:w.z))return!1;return!0}function b({min:w,max:x}){for(let B=0,y=0;B<s;B++,y+=4)if(h[B]>0&&A[y]*(A[y]>0?w.x:x.x)+A[y+1]*(A[y+1]>0?w.y:x.y)+A[y+2]*(A[y+2]>0?w.z:x.z)-A[y+3]>=0)return!0;return!1}return{from:l,hides:p,apart:b,through:g,solid:!0,self:n}}var{cos:Li,sin:Ba,abs:V1,PI:lg}=Math,Tn=-1.921;function K1(e,o,n){function s(m,f,d,u,l,g,p=.004){let b=he(...m),w=he(...f).sub(b),x=w.length();w.normalize();let B=(V1(w.y)>.92?he(0,0,1):he(0,1,0)).cross(w).normalize(),y=w.clone().cross(B),v=d/2,i=u/2,E=p,C=[[-v,-i+E],[-v+E,-i],[v-E,-i],[v,-i+E],[v,i-E],[v-E,i],[-v+E,i],[-v,i-E]],I=Ba(8*g)*.246,S=Li(7*g)*.726,R=(z,k)=>{let[Q,D]=C[k%8],M=b.clone().addScaledVector(w,x*z).addScaledVector(B,Q).addScaledVector(y,D),L=M.z<.798?.63:1,N=.53+.29*(1+D/i)+.18*V1(Q)/v+.06*Li(g);return o(M,l,L*N,x*(z-.5)+I,S+.73*D+.64*Q,-42,g)},T=e.mark().vertex;for(let z=0;z<8;z++)R(0,z),R(1,z);for(let z=0;z<8;z++){let k=T+z*2,Q=T+(z+1)%8*2;e.face(k,Q,k+1,Q+1,!1),z>0&&z<7&&(e.face(T,Q,k,void 0,!1),e.face(T+1,k+1,Q+1,void 0,!1))}for(let z=0;z<16;z+=4){let k=T+z,Q=T+(z+4)%16;e.farFace(k,Q,k+1,Q+1)}e.farFace(T,T+12,T+4,T+8),e.farFace(T+1,T+5,T+13,T+9)}function h(m,f,d,u){e.grid(3,8,(l,g)=>{let p=lt*l,b=u*(1-.93*g*g*g),w=he(m+b*Li(p),f+b*Ba(p),d+u*(1.71*g-1.56*g*g)-.001);o(w,g===1?5650464:g>0?13215074:5390387,.95+.31*Ba(p))},!1)}let A=Tn;for(let m of[-1,1]){let f=A+m*.322;s([f,.239,.746],[f,.436,.746],.049,.093,6571570,2),s([f,.386,.738],[f,.386,1.062],.062,.034,7557691,5),s([f,.267,.77],[f,.379,.997],.041,.036,7557691,6),h(f,.252,.793,.007)}s([A-.482,.413,.888],[A+.482,.413,.888],.328,.028,7557691,4),s([A-.478,.504,.769],[A+.478,.504,.769],.031,.153,6571570,1);for(let m of[-1,1]){let f=A+m*.474;s([f,.497,.747],[f,.497,1.023],.036,.177,8476727,m+4),s([f,.59,.74],[f,.59,1.028],.058,.03,9727815,m+7)}s([A-.492,.459,1.038],[A+.492,.459,1.038],.038,.084,8476727,3),s([A-.492,.544,1.038],[A+.492,.544,1.038],.038,.084,8476727,6),s([A-.5,.421,1.042],[A+.5,.421,1.042],.049,.021,6767919,8),s([A-.512,.59,1.043],[A+.512,.59,1.043],.058,.03,9727815,7);for(let m of[-1,1])for(let f of[.461,.536])h(A+m*.466,f,1.057,.006);e.grid(5,21,(m,f)=>{let d=.562+.008*Ba(lg*f)+.004*Ba(27*m+4*f)+.003*Li(28*f+m),u=he(A+(m-.5)*.932,d,1.026-.247*f);o(u,n(4732704,6309936,f),.64+.18*Ba(13*m+6*f),2*m-1,f,-85,0)},[3,2])}var{cos:je,sin:ke,abs:_i,PI:fo}=Math,Ag=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],Mc=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],fg=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function Ia(e,o,n,t){return r=>{let a=1-r;return e.clone().multiplyScalar(a*a*a).addScaledVector(o,3*a*a*r).addScaledVector(n,3*a*r*r).addScaledVector(t,r*r*r)}}function Y1(e,o=[]){let n=[],t=new at,r=new at,a=[{vertex:0,near:0,far:0}],c=(x,B,y)=>t.set(x).lerp(r.set(B),y),s=he(0,0,0),h=0,A=0;function m(x,B,y=1,v=0,i=0,E=0,C=0){let I=e.point(s.set(x.x+h,x.y-A,x.z),B,y);return n.push(Math.round(127*v),Math.round(127*i),E,Math.round(125*ke(C*19.3))),I}function f(x,B,y,v,i){let E,C,I;e.grid(v,4,(S,R,T)=>{if(!T){E=x(R);let D=x(R+.001).sub(x(R-.001)).normalize();C=D.clone().cross(he(1,0,.47)).normalize(),I=D.cross(C)}let z=lt*S,k=B+(y-B)*R,Q=E.clone().addScaledVector(C,k*je(z)).addScaledVector(I,k*ke(z));m(Q,c(4608817,9349972,R),.86+.26*je(z+.5),2*S-1,R,0,i)},[1,v>7?4:3])}function d(x,B,y,v,i,E,C=!1){let I=je(B),S=ke(B),R=.59*ke(E*7),T=ke(E*3.4)>.26,z=C?T?5276754:9675598:T?7379288:10990417,k=C?4:y>.105?7:5,Q=C?2:4;e.grid(k,Q,(D,M)=>{let L=2*D-1,N=_i(L),W=ke(fo*(.005+.99*M)),$=.96+.046*ke(M*27+E)+.043*ke(M*35+L),J=C?1+.13*ke(11*M+E)+.086*je(7*M):1,re=v*J*W**(C?.62:.86)*(.54+.97*M)*L*$,q=M*y,Z=.218*y*ke(E*4)*M*M,oe=R+.53*ke(E*6+.7)*M+.128*ke(7*M+E),ie=re*je(oe)+Z,ee=i*M+y*(.26*ke(M*fo*.97)-.095*M*M)+re*ke(oe)+v*W*(.163*N+.132*ke(M*8+E)*L),O=x.clone().add(he(I*q-S*ie,ee,S*q+I*ie));O.z=Math.max(.818,O.z);let Y=T?1129520:1327920,G=(.192+.73*M)*(.93+.15*ke(E)),V=.61+.28*M+.23*je(B),P=(C?.98:1.06)*V*(1-.22*L+.14*N+.09*ke(M*7+E))*(.58+.51*Math.min(1,Math.max(0,(O.y-.54)*6.9)));m(O,c(Y,z,G),P,L,M,42,E)},[Q,Math.ceil(k/2)])}function u(x,B,y){let[v,i,E,C,I,S,R,T,z,k]=x,Q=k>1,D=he(Tn+v,i,E),M=he(C,I,S).normalize(),L=he(0,1,0).cross(M).normalize(),N=M.clone().cross(L),W=O=>L.clone().multiplyScalar(je(O)).addScaledVector(N,ke(O)),$=(O,Y,G)=>D.clone().addScaledVector(M,R*Y).addScaledVector(W(O),R*G),J=y*3.81,re=B.clone().lerp(D,.43).add(he(.03*ke(y),.024,-.019*je(y*4))),q=Ia(B,re,$(0,-1.06,0),D);f(q,.0039,.0027,8,y);let Z=Math.atan2(E-B.z,Tn+v-B.x);for(let O=0;O<(Q?1:3);O++){let Y=.229+O*.176+.026*ke(y),G=.096+.021*je(y*7+O)-.017*O,V=Z+(O%2?1:-1)*(1.14+.45*je(y+O));d(q(Y),V,G,G*(.298-.022*O),.034-.005*O+.022*je(y*6+O),y+2.16*O)}for(let O=0;O<5;O++){let Y=J+O*lt/5,G=W(Y-fo/2);e.grid(4,2,(V,P)=>{let F=2*V-1,_=-.195+.255*P+(Q?.56*P*P:-.082*P*P),U=.036+(Q?.388:.516)*ke(P*1.78),ne=$(Y,_,U).addScaledVector(G,R*.15*F*(.04+ke(P*fo)));m(ne,c(3167288,9083457,P),V===.5?1.14:.81,F,P,0,Y)},!1)}let[oe,ie,ee]=Ag[T];for(let O=0;O<z;O++){let Y=J+2.49*O,G=J+O*lt/z+.078*je(Y*6),V=W(G-fo/2),P=W(G),F=.973+.064*je(Y*3),_=(Q?.317:ke(fo/z)*.99)*(.94+.14*ke(Y*7)),U=k+.11*ke(Y*4)+.103*(O%2),ne=.129*je(Y*5);e.grid(Q?4:8,Q?4:8,(se,te)=>{let ce=2*se-1,le=_i(ce),pe=ce*ce,ge=_*(.049+ke(fo*(.009+.958*te))**.59)*(.61+.798*te),ve=te*te*te,we=.045*(1-le)**3,xe=.021*je(ce*6+Y)+.011*ke(ce*14+Y*4)-we,Pe=.038+F*te+ve*(xe-.044*pe),Ve=.012+te*(.14+U*te)+ve*(ne+.063*ke(ce*6+Y)-.19)+pe*ge*(.33+.14*je(Y))+.119*ge*ce*(ke(Y*8)+.61)+.011*te*ke(9*ce+Y*3);Q&&(Pe=.032+.38*ke(2.55*te),Ve=.012+te*1.04-.079*ve*pe);let Le=D.clone().addScaledVector(P,R*Pe).addScaledVector(V,R*ge*ce).addScaledVector(M,R*Ve),Dt=te<.5?c(oe,ie,Math.min(1,2.3*te)):c(ie,ee,2*te-1),co=(.86+.052*te+.081*je(G))*(.96+.129*ce+.087*je(2*fo*ce+Y)*te-.172*le**4);m(Le,Dt,co,ce,te,85,Y)},Q?[2,2]:[4,3])}if(Q){e.grid(3,8,(O,Y)=>{let G=$(O*lt,.788+.279*Y,.245*je(fo*.5*Y));m(G,c(oe,ie,Y),.69+.26*Y)},[2,3]);return}e.grid(4,12,(O,Y)=>{let G=O*lt,V=$(G,.026+.172*ke(fo*.5*Y),.186*je(fo*.5*Y));m(V,c(9782044,T===0?16761134:16230950,Y),.76+.42*Y+.12*ke(G),2*O-1,Y,127,J)},[3,2]);for(let O=0;O<15;O++){let Y=J+O*lt/15+.066*ke(O*7),G=.029+.008*je(Y*8),V=$(Y,.145+.044*ke(Y*7),.234+.035*je(Y*7+J)),P=$(Y,.032,.14),F=W(Y-fo/2),_=V.clone().addScaledVector(M,R*.034),U=V.clone().addScaledVector(M,-R*.034),ne=m(P.clone().addScaledVector(F,-R*.013),11883814),se=m(P.clone().addScaledVector(F,R*.013),11883814),te=m(V.clone().addScaledVector(F,-R*.013),16766055),ce=m(V.clone().addScaledVector(F,R*.013),16766055);e.face(ne,se,te,ce,!1);let le=m(_,16772225,1.34),pe=m(U,12938258),ge=O%3===1?16759848:16765510;for(let ve=0;ve<4;ve++)m(V.clone().addScaledVector(W(Y+ve*fo/2),G*R),ge,.98+.14*ke(Y+ve));for(let ve=0;ve<4;ve++){let we=pe+1+ve,xe=pe+1+(ve+1)%4;e.face(we,xe,le,void 0,!1),e.face(xe,we,pe,void 0,!1)}}}function l(x,B,y){let[v,i,E]=B,C=Math.atan2(E,v),I=he(x.x+v,i,x.z+E),S=Ia(x,x.clone().add(he(.065*v,.104,.017)),I.clone().add(he(-.36*v,.027,-.26*E)),I);f(S,.004,.0021,5,y);for(let R=0;R<6;R++){let T=R*2.4+y,z=R>>1,k=.387+.227*z+.037*(R%2),Q=.113+.023*je(T)-.009*z,D=.052-.011*z+.038*ke(4*T),M=C+(R%2?1:-1)*(.765+.481*je(T)+.26*z)+.298*ke(y);d(S(k),M,Q,Q*(.287+.059*je(3*T)),D,T)}d(I,C+.132*ke(y),.097+.028*ke(y*8),.03,.016+.027*je(y),y)}function g(x){for(let{x:y,z:v,seed:i,shoots:E,heads:C,buds:I}of x){a.push(e.mark());let S=he(Tn+y,.541,v),R=Ia(S,he(S.x,.584,v+.011),he(S.x-.025*ke(i),.617,v),he(S.x+.025*je(i),.655,v+.026));f(R,.0061,.0042,5,i);for(let T=0;T<E.length;T++){let z=i+T*.896,k=S.clone().add(he(.043*je(z*3),0,.048*ke(z)));l(k,E[T],z)}for(let T=0;T<I.length;T++)u([...I[T],5,1.18],R(.46+T*.16),i+2.35+T);for(let T=0;T<C.length;T++)u(C[T],R(.52+.148*T),i+.91*T)}for(let y=0;y<8;y++){let v=y*2.48+(x===Mc?.9:1.8),i=he(Tn-.397+.112*y,.548,.969+.019*ke(v)),E=i.clone().add(he(.026*je(v),.097+.025*ke(v*23),.051)),C=Ia(i,i.clone().add(he(0,.059,.01)),E.clone().add(he(.021,0,-.03)),E);f(C,.0029,.0023,4,v);for(let I=0;I<5;I++){let S=v+I*2.379;d(C(.641+.089*I),1.57+2.49*je(S),.096+.022*ke(S),.032,.017+.013*je(S*3),S,!0)}}a.push(e.mark());let B=x===Mc?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[y,v,i,E]of B){let C=he(Tn+y,.548,.951),I=he(C.x+.332*i,.623,1.094),S=Ia(C,C.clone().add(he(.014,.151,.061)),I.clone().add(he(-.005,.046,0)),I),R=he(C.x+i,v,1.104+.021*je(E)),T=Ia(I,I.clone().add(he(.017,.48*(v-.623),.021)),R.clone().add(he(.035*ke(E),.031,.013)),R);f(S,.003,.0026,6,E),f(T,.0026,.0013,6,E);for(let k=0;k<3;k++){let Q=E+2.4*k;d(S(.31+.189*k),1.57+ke(Q),.094+.019*ke(Q),.033,.006+.026*je(Q),Q)}let z=Math.ceil((.66-v)*29);for(let k=0;k<=z;k++){let Q=k/z,D=T(Q),M=E+3.71*k,L=(.054+.014*je(M))*(1-.32*Q),N=k===z?.21*ke(M):(k%2?1:-1)*(.794+.35*ke(M)),W=-.143+.63*je(M*3);e.grid(5,4,($,J)=>{let re=2*$-1,q=re*.413*L*ke(fo*(.005+.99*J))**.66*(1.36-.767*J),Z=L*J-.29*_i(q),oe=he(D.x+ke(N)*Z+je(N)*q,D.y-je(N)*Z+ke(N)*q,D.z+.28*L*ke(fo*J)+.24*_i(q)+W*q+.25*Z),ee=k>=z-2?10795347:je(M)>.49?7442767:6133577;m(oe,c(1654311,ee,.36+.63*J),.834-.197*re+.127*ke(M*7),re,J,42,M)},[4,3])}}K1(e,m,c)}g(Mc),h=5.838-Tn,A=.043,g(fg);let p=e.finish("Kitchen wildflowers"),b=p.geometry,w=new Int8Array(4*b.attributes.position.count);w.set(n,a[1].vertex*4);for(let x=0;x<o.length;x+=5)w.set([Math.round(127*o[x+1]),Math.round(127*Math.min(1,o[x+2])),o[x+3],Math.round(125*ke(o[x+4]*19.3))],o[x]*4);return b.setAttribute("floret",new Af(w,4,!0)),ug(p,a,e.mark()),p}function ug(e,o,n){let t=e.geometry,r=t.attributes.position,a=he(0,0,0),c=new We,s=new Ao;for(let y=0;y<o.length;y++){let v=o[y],i=(o[y+1]??n).vertex;v.box=new ht;for(let E=v.vertex;E<i;E++)v.box.expandByPoint(a.fromBufferAttribute(r,E));v.box.expandByScalar(.195),v.wide=v.box.clone().expandByScalar(.15)}let h=null;e.onBeforeShadow=()=>{let y=e.userData.lod;y.near===t.index&&!t.drawRange.start&&t.drawRange.count===1/0&&(h=t.index,t.setIndex(y.far))},e.onAfterShadow=()=>{h&&t.setIndex(h),h=null};let{near:A,far:m}=e.userData.lod,f=o[1].near-o[1].far,d=new Se(new A.array.constructor(m.count+f),1);d.array.set(A.array.subarray(0,o[1].near)),d.array.set(m.array.subarray(o[1].far),o[1].near);for(let y of[...o,n])y.mixed=y.far?y.far+f:0;let u=he(Tn,.705,.924),l=he(5.838,.662,.924),g=he(0,0,0),p=!1,b=!1,w=null,x=he(4.666,1.216,-8.097),B=(y,v)=>a.copy(y).applyMatrix4(e.matrixWorld).distanceToSquared(g)>v*v;e.onBeforeRender=(y,v,i)=>{if(t.drawRange.start||t.drawRange.count!==1/0||i.isArrayCamera||t.index!==A&&t.index!==m)return;let E=t.index===A?"near":"far";g.setFromMatrixPosition(i.matrixWorld),E==="near"&&B(u,6)&&B(l,6)&&(E=B(x,6)?"far":"mixed",t.setIndex(E==="far"?m:d),b=!0),c.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(c);let C=0,I=o.length;w||=xs(new We);let S=!e.userData.seenThrough?.()&&w.from(a.copy(g).applyMatrix4(c.copy(e.matrixWorld).invert())),R=z=>!s.intersectsBox(z.box)||S&&w.self.hides(z.wide);for(;C<I&&R(o[C]);)C++;for(;I>C+1&&R(o[I-1]);)I--;if(!C&&I===o.length)return;let T=(o[C]??n)[E];t.setDrawRange(T,(o[I]??n)[E]-T),p=!0},e.onAfterRender=()=>{b&&t.setIndex(A),b=!1,p&&t.setDrawRange(0,1/0),p=!1}}function j1(e){e.uniforms.uGardenBrush=nn(),e.uniforms.uTimber=rr(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=bi+ar+`varying vec4 vFloret;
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
    }`)}var{sin:Ne,cos:Rt,abs:dg,PI:Rr}=Math,ys={x:1.466,y:2.511,z:-8.026,pitch:.36},hg=[.12,.42,.68,.88,.99,1,.86,.4],mg=[.1,.42,.74,.93,.97,.78,.46,.02];function X1(e,o,n,t,r,a,c,s,h,A=!1){let m=A?hg:mg,f=m.length-1;e.grid(f,4,(d,u,l,g)=>{let p=2*d-1,b=Math.abs(p),w=A?0:.05*Ne(u*23+h)+.04*Ne(u*37+p*2),x=m[g]*(1+w*b),B=u*u*u,y=A?u+B*(.05*b-.075*(1-b)**2+.02*Ne(p*7+h)):u-.03*b*u,v=A?(.52*p*p*x+u*u)*.64+B*(.1*Ne(p*4+h)-.16*b*b)+.06*Ne(h*3)*p:(.3*b*x+u*u)*.64+.1*b*Ne(u*15+h+p*2)*x,i=n.clone().addScaledVector(t,y).addScaledVector(r,p*x).addScaledVector(a,v);o(e.point(i,Fi(c,s,u),(A?.98+.05*p:1.04-.09*p-.05*b)*(.78+.3*u)),p,u,A?85:42,h)},[4,A?5:4])}var pg=new at,gg=new at,Fi=(e,o,n)=>pg.set(e).lerp(gg.set(o),Math.min(1,n*1.55)),J1=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function vg(e,o,n,t,r,a,c,s,h,A){e.grid(J1.length-1,2,(m,f,d,u)=>{let[l,g]=J1[u],p=2*m-1,b=d===1?Math.max(0,l):l,w=.2*Ne(Rr*Math.max(0,l))-.17*l*l,x=n.clone().addScaledVector(r,c*b).addScaledVector(t,c*g*p).addScaledVector(a,c*(w-.24*g*Math.abs(p)));o(e.point(x,Fi(s,h,.18+.62*g*Math.abs(p)+.3*Math.max(0,l)),(d===1?1.26:.88+.14*p)*(.86+.12*Rt(A*5))),p,Math.max(0,l),42,A)},[2,3])}function xg(e,o,n,t,r,a,c,s=5){let h=t.clone().normalize(),A=he(0,1,0).cross(h).normalize(),m=h.clone().cross(A);for(let d=0;d<s;d++){let u=lt*d/s+c,l=r*(s===5?.54:.31),g=A.clone().multiplyScalar(Rt(u)).addScaledVector(m,Ne(u)).multiplyScalar(r*(1+.13*Ne(d*13+c))),p=m.clone().multiplyScalar(Rt(u)*l).addScaledVector(A,-Ne(u)*l);X1(e,o,n,g,p,h.clone().multiplyScalar(r*(.39+.26*Rt(5*d+c))),...a,c+d*2.4,!0)}let f=(d,u,l)=>n.clone().addScaledVector(h,r*u).addScaledVector(A,r*l*Rt(d)).addScaledVector(m,r*l*Ne(d));e.grid(3,8,(d,u)=>{let l=d*lt;o(e.point(f(l,.02+.17*Ne(Rr*.5*u),.19*Rt(Rr*.5*u)),Fi(10115614,15905340,u),.78+.36*u+.1*Ne(l)),2*d-1,u,127,c)},[2,3]);for(let d=0;d<11;d++){let u=d*lt/11+c,l=.17+.05*Ne(d*7),g=.27+.04*Rt(d*5+c),p=e.point(f(u,l-.03,g-.045),14257954,.9),b=e.point(f(u-.13,l+.02,g),16764764,1),w=e.point(f(u+.13,l+.02,g),15773754,1),x=e.point(f(u,l+.05,g+.045),16770442,1.1);e.face(p,b,w,x,!1)}}function $1(){let e=hs({lod:!0}),o=[],n=(c,s,h,A,m)=>o.push(c,s,h,A,m),t=[14268539,16773589],r=[12546915,15314325],a=1.09;e.grid(3,24,(c,s)=>{n(e.point(he(3.71+1.91*c,a+.007*Ne(Rr*s)+.0035*Ne(41*c+4*s)+.003*Rt(29*s+23*c),-8.178+.332*s),Fi(4140828,5915949,s),.62+.17*Ne(31*c+6*s)),2*c-1,s,-85,0)},[3,3]);for(let[c,s,h,A,m]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let f=he(c,1.137,-8.051+.034*Ne(A)),d=he(c,a-.004,f.z);for(let u=0;u<18;u++){let l=A+u*2.4,g=.095+.07*(.5+.5*Ne(u*4+A)),p=he(g*Ne(l)+h*.5,s*(.48+.48*Rt(u*3.7))+.055,g*Rt(l)-.042),b=f.clone().addScaledVector(p,.31);e.tube(d,b,.0038,.0024,6844732,4,!1);let w=.029+.012*(.5+.5*Ne(u*2.3+A));X1(e,n,b,p,he(w*Rt(l),.012*Ne(u),-w*Ne(l)),he(.002,-.105,-.029),u%3?4807993:4875079,u%3?9281112:9218677,l)}for(let u of m){let l=f.clone().add(he(h*.36+.055*Rt(u),.141,-.06+.033*Ne(u))),g=l.clone().add(he(.073*Ne(u)+h,s+.053*Rt(4*u),-.084+.063*Rt(u)));e.tube(d,l,.004,.003,7963731,5,!1),e.tube(l,g,.003,.002,9543773,5,!1),Rf(e,l,u,.017,.054,.083,5598023,10200425,.019);let p=A===3||A===5||A===7||A===15;xg(e,n,g,he(.72*Ne(u),.61+.44*Ne(3*u),-.87),.037+.011*Rt(7*u),p?r:t,u,p?5:8)}}for(let[c,s,h,A]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let m=d=>he(c+h*d+.024*Ne(d*6+c*4),1.205+.035*Ne(Rr*Math.min(1,d*5))-s*d,-8.185-.095*Math.min(1,d*5)-.012*Ne(d*7+c*9)),f=m(0);e.tube(he(c-.01,a-.004,-8.115),f,.0036,.0034,7039551,4,!1);for(let d=1;d<=A;d++){let u=d/A,l=m(u),g=d*2.4+c*31,p=d%2?1:-1;e.tube(f,l,.0034-.0016*u,.0032-.0018*u,7039551,4,!1);let b=(.066-.026*u)*(1+.16*Ne(g)),w=p*(.62+.34*Ne(g*1.7))*(1-.45*(d===A)),x=he(Rt(w),-Ne(w),.16*Ne(g*2.3)).normalize(),B=he(.25*p*Rt(g),.34+.16*Ne(g*3),-1).normalize(),y=B.clone().cross(x).normalize();y.y>0&&y.negate();let v=l.clone().addScaledVector(x,p*(.026-.012*u)).add(he(0,.006,-.012-.006*Ne(g)));vg(e,n,v,x,y,B,b,u>.8?6586943:d%2?2902581:4088640,u>.8?11846760:d%2?6061385:9415004,g),f=l}}return Y1(e,o)}var Qc={x:[3.966,5.366],old:(e,o,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&o>.64&&o<.87&&n>-8.09&&n<-7.8};function Z1(){let e=hs({lod:!0}),o=5260085,n=8743241;function t(c,s,h,A,m,f,d,u=0){let l=[];for(let p of[-1,1])for(let b of[-1,1])for(let w of[-1,1]){let x=b*m*.5,B=w*f*.5;l.push(he(c+p*A*.5,s+x*Rt(u)-B*Ne(u),h+B*Rt(u)+x*Ne(u)))}function g(p,b,w,x,B){let y=e.point(l[p],d,B),v=e.point(l[b],d,B);e.face(y,v,e.point(l[w],d,B),e.point(l[x],d,B))}g(0,2,4,6,1),g(1,5,3,7,.68),g(0,1,2,3,.61),g(4,6,5,7,.84),g(2,3,6,7,1.23),g(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let c of[4.6655,-1.6345])for(let s of[-1,1]){let h=c+s*.857,A=2.815+.011*Ne(6*h);for(let m=0;m<5;m++){let f=m*13+h,d=h+(m-2)*.099,u=A+.009*Rt(f*4),l=1.277+.012*Ne(f*7);t(d,u+l*.5,-7.854,.097,l,.061,r[(m+(s===1?2:0))%5]);for(let g=0;g<7;g++){let p=d+.043*Ne(7*g+f),b=u+(g%2?1.276:0),w=(g%2?-1:1)*(.062+.057*Ne(3*g+f)),x=-7.8856,B=e.point(he(p-.008,b,x),11442037),y=e.point(he(p+.006,b,x),11836280);e.face(B,y,e.point(he(p+.003,b+w,x),9011560))}}for(let m of[.19,1.071]){let f=A+m;t(h,f,-7.901,.5,.079,.039,7633766),t(h,f+.038,-7.926,.5,.009,.009,10921346),t(h-s*.117,f,-7.926,.31,.028,.011,o),e.tube(he(h-s*.267,f-.038,-7.92),he(h-s*.267,f+.038,-7.92),.014,.014,o,7);for(let d of[0,.19])e.blob(h-s*d,f,-7.935,.01,.01,.005,10059869,0,4)}}let a=ys.x;for(let c of[-1,1]){let s=a+.643*c;t(s,2.33,-7.837,.063,.394,.081,6902584),t(s,2.449,-8.046,.058,.062,.47,8020550,-ys.pitch),t(s,2.321,-8.036,.064,.063,.428,n,.56)}for(let c=0;c<10;c++){let s=a+(c-4.5)*.165,h=.011*Rt(c*1.35)-.016*Ne(c*Rr/9);t(s,ys.y+h*.4,ys.z,.163,.044,.598+.016*Ne(c*3),[8744275,9599835,9008734][c%3],-ys.pitch)}t(a,2.373,-8.289,1.683,.079,.054,7757896),t(a,2.417,-8.302,1.695,.019,.058,10127725);for(let c of Qc.x){t(c,.706,-7.806,.062,.3,.052,6046258),t(c,.836,-7.964,.056,.04,.3,6703670);let s=7,h=.021,A=[];for(let m=0;m<=s;m++){let f=m/s*Rr/2,d=.232,u=.594+d*Ne(f),l=-7.826-.25*(1-Rt(f)),g=he(0,.25*Ne(f),d*Rt(f)).normalize(),p=.019+.007*dg(2*m/s-1);A.push([-1,1].map(b=>[-1,1].map(w=>he(c+w*h,u+b*p*g.y,l+b*p*g.z))))}for(let m=0;m<s;m++){let[f,d]=[A[m],A[m+1]],u=6440757,l=.62+.4*m/s,g=(p,b,w,x,B)=>e.face(e.point(p,u,B),e.point(b,u,B),e.point(w,u,B),e.point(x,u,B));g(f[0][0],f[0][1],d[0][0],d[0][1],1.25-l*.5),g(f[1][1],f[1][0],d[1][1],d[1][0],l),g(f[0][1],f[1][1],d[0][1],d[1][1],.88),g(f[1][0],f[0][0],d[1][0],d[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Ni=1e-4,zn=48;function eu(e,o,n=[]){let t=new Int16Array(e*4);for(let c=0;c<e;c++)t[c*4+3]=1;let r=new Int8Array(e).fill(-1),a=new Uint32Array(e);return o.forEach(({ids:c},s)=>c.forEach((h,A)=>{r[h]=s,a[h]=A})),o.forEach(({ids:c,at:s},h)=>{let A=c.map(s),m=0,f=0;for(let[v,i]of A)m=Math.max(m,v),f=Math.max(f,i);let d=new Float32Array(zn).fill(-1),u=new Float32Array(zn).fill(9),l=new Float32Array(zn).fill(-9),g=(v,i)=>Math.min(zn-1,Math.max(0,Math.floor(v/i*zn))),p=(v,i)=>{let E=g(v,m),C=g(i,f);d[E]=Math.max(d[E],i),u[C]=Math.min(u[C],v),l[C]=Math.max(l[C],v)};for(let[v,i]of A)p(v,i);for(let v=0;v<n.length;v++){let i=n[v],E=n[v%3===2?v-2:v+1];if(i>E||r[i]!==h||r[E]!==h)continue;let[C,I]=A[a[i]],[S,R]=A[a[E]],T=Math.ceil(2*zn*Math.max(Math.abs(S-C)/m,Math.abs(R-I)/f));for(let z=1;z<T;z++)p(C+(S-C)*z/T,I+(R-I)*z/T)}let b=v=>v.map((i,E)=>{let C=[v[E-1],i,v[E+1]].filter(I=>I!==void 0&&Math.abs(I-i)<.03);return C.reduce((I,S)=>I+S,0)/C.length}),w=b(d),x=b(u),B=b(l),y=(v,i,E)=>{let C=Math.min(zn-1,Math.max(0,i/E*zn-.5)),I=Math.floor(C),S=Math.min(zn-1,I+1);return Math.abs(v[I]-v[S])>.05?v[g(i,E)]:v[I]+(v[S]-v[I])*(C-I)};A.forEach(([v,i],E)=>{let C=Math.max(0,Math.min(y(w,v,m)-i,v-y(x,i,f),y(B,i,f)-v)),I=c[E]*4;t[I]=v/Ni,t[I+1]=i/Ni,t[I+2]=C/Ni,t[I+3]=h+2})}),t}var yg=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${Df}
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
`;function tu(e){let o=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(t,r)=>{o?.call(e,t,r),t.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Ni}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),t.fragmentShader=`varying highp vec4 vCloth;
`+yg+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:kr,cos:ba,PI:au,min:Dr,max:Sa,abs:Ca,hypot:ou,asin:wg,floor:Eg}=Math,Rc=au*2,kc=(e,o,n)=>{let t=Dr(1,Sa(0,(n-e)/(o-e)));return t*t*(3-2*t)},jt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},Bg=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Hi=e=>{let o=Dr(21.9999,Sa(0,(e+2.75)/.25)),n=Eg(o),t=o-n,r=A=>Bg[Dr(22,Sa(0,A))],[a,c,s,h]=[r(n-1),r(n),r(n+1),r(n+2)];return c+.5*t*(s-a+t*(2*a-5*c+4*s-h+t*(3*(c-s)+h-a)))},Dc=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],Ln={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},Ig=(e,o,n)=>{let t=e-jt.mid[0],r=n-jt.mid[1],a=t*jt.along[0]+r*jt.along[1];return[a,t*jt.across[0]+r*jt.across[1]-jt.off,o-Hi(a)]},Gi=(e,o,n)=>[jt.mid[0]+e*jt.along[0]+(o+jt.off)*jt.across[0],n+Hi(e),jt.mid[1]+e*jt.along[1]+(o+jt.off)*jt.across[1]];function su(e,o){let n=e.attributes.position,t=n.count,r=new Uint8Array(t),a=[];for(let c=0;c<t;c++){let[s,h,A]=Ig(n.getX(c),n.getY(c),n.getZ(c));if(Ca(s)>2.6||A<-.2||A>.075||Ca(h)>.11)continue;let m=Dc[0];for(let p of Dc)Ca(p[0]-s)<Ca(m[0]-s)&&(m=p);let f=Ca(s-m[0]),d=o(c),u=s>2.262||s<-2.475,l=(!d||u)&&ou(h,A)<(u?.024:.0175),g=!d&&f<.034&&A>.004;if(l||g){r[c]=1;let p=Dr(1,.0028/Sa(1e-4,ou(h,A))),b=f<(u?.3:.17)?m[0]+Math.sign(s-m[0])*Dr(f,.016):s;n.setXYZ(c,...Gi(b,h*p,A*p))}else{let p=(1-kc(.013,.062,f))*(1-kc(-.08,-.165,A));if(p>0){let b=Sa(-Ln.nip,Dr(Ln.nip,h*.16));n.setXYZ(c,...Gi(s,h+(b-h)*p,A))}}!d&&f<(Ca(s)>2.45?.07:.3)&&a.push(c)}return n.needsUpdate=!0,{strays:a,gone:r,thin:c=>{let s=c.array,h=[];for(let A=0;A<s.length;A+=3)r[s[A]]&&r[s[A+1]]&&r[s[A+2]]||h.push(s[A],s[A+1],s[A+2]);return new Se(new s.constructor(h),1)}}}var nu=0,ru=1,bg=2,Cg=3;function Sg(){let e=ua(),o=Ln.r,n=c=>{let s=c?14:6;Dc.forEach(([m,f,d],u)=>{e.id=u;let l=1+.05*kr(u*5.1),g=ba(f),p=kr(f),b=ba(d),w=kr(d);e.shift=([y,v,i])=>{let E=y*g-i*p,C=y*p+i*g;return Gi(m+E,v*b-C*w,v*w+C*b+Hi(m)-Hi(m+E))};let x=Ln.head*l,B=c?[[x,1e-4],[x-6e-4,.004],[x-.0024,.0073],[x-.0054,.0094],[x-.0086,.0098],[x-.0118,.0088],[x-.0142,.007],[x-.0162,.0064],[x-.0184,.0067],[x-.022,.008],[.019,o],[.015,o],[Ln.crotch,o]]:[[x,1e-4],[x-.004,.0088],[x-.01,.0096],[x-.016,.0064],[Ln.crotch,o]];e.net(B.length-1,s,(y,v,i,E)=>{let[C,I]=B[E],S=y*Rc;e.put([I*ba(S),I*kr(S),C],y,C,nu)}),c&&e.net(3,s,(y,v,i,E)=>{let C=y*Rc,I=o+[2e-4,.001,.001,2e-4][E];e.put([I*ba(C),I*kr(C),[.0108,.011,.0182,.0184][E]],y,E/3,bg)});for(let y of[-1,1]){let v=c?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],i=(E,C)=>{let I=Ln.crotch+(Ln.foot*l-Ln.crotch)*E,S=o*(1-.1*E)*(E>.9?Math.sqrt(Sa(.1,1-((E-.9)/.108)**2)):1),R=.004+.003*kc(.55,1,E),T=wg(Dr(.94,.003/S)),z=T+(au-2*T)*C;return[S*ba(z),y*(R+S*kr(z)-.003),I]};e.net(v.length-1,c?10:4,(E,C,I,S)=>e.put(i(v[S],E),.5+y*(.05+.4*E),i(v[S],E)[2],nu)),e.net(v.length-1,1,(E,C,I,S)=>e.put(i(v[S],E),E,i(v[S],E)[2],ru)),c&&e.net(1,10,(E,C)=>{let I=i(1,E),S=i(1,.5);e.put(C?[0,(I[1]+S[1])/2,I[2]-8e-4]:I,E,C,ru)})}}),e.shift=m=>m,e.id=20;let h=c?150:40,A=c?9:4;e.net(h,A,(m,f)=>{let d=jt.end*(2*f-1),u=m*Rc;e.put(Gi(d,jt.r*ba(u),jt.r*kr(u)),m,d,Cg)})};n(!0);let t=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,a=r.index.array;return{geometry:r,near:new Se(a.slice(0,t),1),far:new Se(a.slice(t),1)}}var Mg=`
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
`;function iu(e){let{geometry:o,near:n,far:t}=Sg(),r=new Qt({side:rt,fog:!0});o.setIndex(n),o.computeBoundingSphere(),r.name="line-pegs",e(r);let a=r.onBeforeCompile,c=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(h,A)=>{a.call(r,h,A),h.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),h.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+Mg+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>c()+"|line-pegs";let s=new _e(o,r);return s.name="The line and its pegs",s.castShadow=!0,s.receiveShadow=!1,s.userData.keepPainted=!0,s.userData.lod={near:n,far:t,on:"near"},s}var Pi=.5,lr=8;function Qg(e,o,n){let[t,r,a]=o,c=Array.from({length:Math.ceil((n-r)/Pi)},()=>[]);for(let f=0;f<e.count;f++){let d=e.getY(f);if(d<=r||d>=n)continue;let u=e.getX(f),l=e.getZ(f);Math.hypot(u-t,l-a)<4&&c[Math.floor((d-r)/Pi)]?.push(u,l)}let s=[],h=t,A=a,m=1;return c.forEach((f,d)=>{for(let u=0;u<4;u++){let l=[];for(let b=0;b<f.length;b+=2)Math.hypot(f[b]-h,f[b+1]-A)<m*1.45+.08&&l.push(f[b],f[b+1]);if(l.length<16)return;let g=b=>{let w=l.filter((x,B)=>B%2===b).sort((x,B)=>x-B);return(w[Math.floor(w.length*.03)]+w[Math.floor(w.length*.97)])/2};h=g(0),A=g(1);let p=[];for(let b=0;b<l.length;b+=2)p.push(Math.hypot(l[b]-h,l[b+1]-A));m=p.sort((b,w)=>b-w)[p.length>>1]}s.push([h,r+(d+.5)*Pi,A,m])}),s}function cu(e,o,n){let t=Qg(e,o,n);if(t.length<4)return null;let[r,a]=[t[0],t[t.length-1]];t.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),t.push([a[0],a[1]+Pi,a[2],a[3]*.8]);let c=[],s=[];return t.forEach(([h,A,m,f],d)=>{for(let u=0;u<lr;u++){let l=u/lr*Math.PI*2;if(c.push(h+f*Math.cos(l),A,m+f*Math.sin(l)),!d)continue;let g=(d-1)*lr+u,p=(d-1)*lr+(u+1)%lr;s.push(g,g+lr,p,p,g+lr,p+lr)}}),Au("Trunk shade",c,s)}function lu({garments:e,rest:o}){if(!e.length)return null;let n=[],t=[],r=new Set;for(let{patch:A,binding:m}of e){let{nx:f,ny:d}=A,u=n.length/3,l=new Set;for(let{id:g,keys:p,blend:b}of m)r.add(g),b>.3&&l.add(p[0]);n.push(...A.rest);for(let g=0;g<d-1;g++)for(let p=0;p<f-1;p++){let b=g*f+p;l.has(b)&&t.push(u+b,u+b+f,u+b+1,u+b+1,u+b+f,u+b+f+1)}}let a=o.length/3,c=[[],[]],s=1/0,h=-1/0;for(let A=0;A<a;A++)s=Math.min(s,o[A*3]),h=Math.max(h,o[A*3]);for(let A=0;A<a;A++){let m=o[A*3];!r.has(A)&&(m-s<.16||h-m<.16)&&c[m-s<.16?0:1].push(A)}for(let A of c){if(A.length<8)continue;let m=w=>{let x=A.map(B=>o[B*3+w]).sort((B,y)=>B-y);return[x[Math.floor(x.length*.05)],x[Math.floor(x.length*.95)],x[0],x[x.length-1]]},[f,d]=m(0),[,,u,l]=m(1),[g,p]=m(2),b=n.length/3;for(let w of[u,l])n.push(f,w,g,d,w,g,d,w,p,f,w,p);for(let w=0;w<4;w++){let x=(w+1)%4;t.push(b+w,b+w+4,b+x,b+x,b+w+4,b+x+4)}t.push(b+4,b+7,b+5,b+5,b+7,b+6)}return Au("Laundry shade",n,t)}function Au(e,o,n){let t=new et;t.setAttribute("position",new $e(o,3)),t.setIndex(n);let r=new _e(t,new Qt({colorWrite:!1,depthWrite:!1,side:rt}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function fu(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var uu=`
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
`;var du=`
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
`;var ws={tile:{value:null},on:{value:0}},Rg=`
const vec2 N = vec2(12., 4.), SIZE = vec2(1.05, 2.1);

vec2 ropes(vec2 uv, vec2 n, float seed) {
  vec2 q = uv * n, c = floor(q), S = n / SIZE, near = vec2(0.), at = vec2(0.); float d = 9., m = 9., all = 9.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 o = c + vec2(float(i), float(j)); vec4 h = h4(mod(o, n) + seed); vec2 r = o + .5 + (h.xy - .5) * vec2(.72, .95) - q; float l = dot(r, r); if (l < d) { d = l; near = r; at = mod(o, n); } }
  for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) { vec2 o = c + vec2(float(i), float(j)); vec4 h = h4(mod(o, n) + seed); vec2 r = o + .5 + (h.xy - .5) * vec2(.72, .95) - q, a = r - near; if (dot(a, a) < .0001) continue; vec2 g = a * S; float l = length(g), e = dot(.5 * (r + near), a) / l; all = min(all, e); m = min(m, e + .07 * (1. - smoothstep(.62, .94, abs(g.x) / l))); }
  return vec2(m, (h4(at + seed + 7.).x - .5) * smoothstep(.0, .030, all));
}
vec2 bark(vec2 uv) {
  #define R(p, a, b, s) (n1((p) * vec2(a, b), vec2(a, b), s) - .5)

  vec2 w = uv + vec2(.115, .0) * R(uv, 2., 3., 301.) + vec2(.052, .012) * R(uv, 5., 8., 307.) + vec2(.0100, .0) * R(uv, 17., 22., 311.);
  float hair = R(w, 96., 6., 331.), stroke = R(w, 34., 3., 333.), broad = .64 * R(w, 19., 4., 335.) + .36 * R(w, 37., 9., 337.);
  vec2 big = ropes(w, N, 341.), small = ropes(w + vec2(.003, .0) * hair, vec2(29., 7.), 353.);

  float open = smoothstep(-.34, .06, R(uv, 7., 7., 317.)), part = smoothstep(.02, .22, R(uv, 9., 6., 321.));
  float body = 1. - exp(-max(big.x + .0035 * stroke, 0.) / mix(.012, .040, open * smoothstep(-.3, .3, R(uv, 4., 5., 325.)))), strand = 1. - exp(-max(small.x + .0020 * hair, 0.) / .0130);

  vec2 M = vec2(17., 26.), q = w * M + vec2(.0, .8 * broad), c = floor(q); float mark = 0.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 o = c + vec2(float(i), float(j)); vec4 g = h4(mod(o, M) + 371.); if (g.x > .07) continue; vec2 r = q - o - .5 - .5 * (g.yz - .5); r.y += (g.w - .5) * .8 * r.x;
    mark = max(mark, (1. - smoothstep(.10, .62, abs(r.x))) * (1. - smoothstep(.02, .15, abs(r.y)))); }
  mark *= smoothstep(.45, .8, body);
  float h = (.82 - .34 * smoothstep(.02, -.16, broad)) * body + .17 * (strand - .9) * part * smoothstep(.2, .7, body) + .10 * stroke * body + .02 * hair * body - .12 * mark;
  return vec2(h + .05, clamp(.5 + .34 * big.y + .26 * small.y * part + .26 * stroke + 1.30 * broad + .05 * hair - .10 * mark, 0., 1.));
}

vec4 paint(vec2 uv) { vec2 h = bark(uv); float q = clamp(h.x, 0., 1.) * 255.; return vec4(floor(q) / 255., fract(q), h.y, 1.); }
`,kg=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return a.r + a.g / 255.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(1, 0); vec2 m = 2. * vec2(1.05, 2.1) / vec2(textureSize(uFrom, 0));
  vec2 slope = .020 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m;
  return vec4(clamp(.5 + .25 * slope, 0., 1.), up(p), at(p).b);
}
`;async function hu(e,o){let n=ha(e,Rg,o,"bark-height");await e.compileAsync(n.scene,n.camera);let t=n.paint(!1),r=ha(e,kg,o,"bark",t.texture);await e.compileAsync(r.scene,r.camera),ws.tile.value=r.paint(!0,o<1024?1:8).texture,t.dispose(),ws.on.value=1}var mu=`
uniform sampler2D uBarkTile; uniform float uBarkOn; float barkRise = 1.;
vec4 barkSkin(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 sun, float lit, float own, float away) {
  float bend = max(p.y - 4.55, 0.); bend = bend * bend / (bend + .55); vec2 d = p.xz - (own > .5 ? vec2(36., 0.) : vec2(29.366 + .1173 * p.y + .5557 * bend, -3.074 - .0151 * p.y + .1805 * bend));
  float r = max(length(d), .02), low = own > .5 ? 0. : 1. - smoothstep(1.5, 2.5, p.y), turns = own > .5 ? 1. : 2.; vec2 R = d / r, T = vec2(-R.y, R.x), scale = vec2(turns / (6.2831853 * r), 1. / 2.1);
  vec2 at = vec2(turns * atan(d.y, d.x) / 6.2831853 + .035 * p.y, (p.y - low * (r - .36)) / 2.1), gx = scale * vec2(dot(T, px.xz), px.y - low * dot(R, px.xz)), gy = scale * vec2(dot(T, py.xz), py.y - low * dot(R, py.xz));
  vec3 t3 = vec3(T.x, 0., T.y), up = normalize(cross(t3, n) + vec3(0., .0001, 0.));

  if (uShLite < .5) { vec2 slant = clamp(vec2(dot(look, t3), dot(look, up)) / max(-dot(look, n), .35), -1.6, 1.6) * .016 * smoothstep(.06, .40, -dot(look, n)); at += scale * slant * (.62 - textureLod(uBarkTile, at, max(3.2, log2(1024. * max(length(gx), length(gy))) + 1.5)).b); }
  bool lite = uShLite > .5; float out_ = low * (lite ? smoothstep(.49, .55, r) : smoothstep(.50, .57, r));
  vec4 s = out_ < 1. ? textureGrad(uBarkTile, at, gx, gy) : vec4(.5); vec2 rise = (s.rg - .5) * 4.; vec3 G = t3 * rise.x + up * rise.y;
  if (out_ > 0.) {
    float flank = lite ? smoothstep(.54, .60, abs(dot(n, t3))) * smoothstep(.74, .80, r) : smoothstep(.42, .72, abs(dot(n, t3))) * smoothstep(.62, .92, r);
    vec4 a = flank < 1. ? textureGrad(uBarkTile, at * vec2(3., .7) + vec2(.37, .11), gx * vec2(3., .7), gy * vec2(3., .7)) : vec4(.5); vec3 g = t3 * (a.r - .5) * 4. + up * (a.g - .5) * 4.;
    if (flank > 0.) { vec4 b = textureGrad(uBarkTile, vec2(p.y / 1.05, -r / 2.1) + .53, vec2(px.y / 1.05, -dot(R, px.xz) / 2.1), vec2(py.y / 1.05, -dot(R, py.xz) / 2.1)); vec3 k = vec3(0., 1., 0.) * (b.r - .5) * 4. - vec3(R.x, 0., R.y) * (b.g - .5) * 4.; a = mix(a, b, flank); g = mix(g, k, flank); }
    s = mix(s, a, out_); G = mix(G, g, out_);
  }

  float near = 1. - .38 * smoothstep(2.4, 6., away), h = s.b, deep = (1. - smoothstep(.14, .52, h)) * near, sway = lite ? .5 + .20 * sin(5.1 * p.x + 1.7 * p.y) + .20 * sin(4.3 * p.z - 1.3 * p.y) : mossNoise(p * vec3(2.1, .7, 2.1) + 3.);
  float rake = -dot(G, mix(vec3(.12, .30, .10) + .35 * t3, sun * 1.1 + vec3(0., .08, 0.), lit)) * near, warm = smoothstep(.06, .22, rake + .22 * (s.a - .5)), cool = smoothstep(.06, .30, -rake - .22 * (s.a - .5));
  vec3 c = mix(vec3(.238, .158, .104), vec3(.376, .256, .152), smoothstep(.46, .56, s.a + .16 * (sway - .5))); c = mix(c, vec3(.118, .074, .056), .80 * (1. - smoothstep(.29, .40, s.a + .16 * (sway - .5)))); c *= mix(vec3(.94, .97, 1.07), vec3(1.07, 1.01, .92), smoothstep(.3, .7, sway));
  c *= mix(vec3(1.), mix(vec3(1.14, 1.12, 1.10), vec3(1.38, 1.25, 1.03), lit), warm); c *= mix(vec3(1.), mix(vec3(.66, .63, .70), vec3(.56, .48, .48), lit), cool);
  c = mix(c, vec3(.080, .050, .048), .92 * deep) * (1. - .40 * near * (1. - smoothstep(.04, .26, h))); barkRise = (1. + .20 * warm - .22 * cool) * (1. - .40 * deep);
  c += vec3(.016, .030, .005) * (1. - smoothstep(1.2, 3.1, p.y)) * (1. - own) * (1. - .55 * lit) * (1. - .6 * deep);
  return vec4(c, deep);
}
`;var Es={tile:{value:null},on:{value:0}},Dg=`
const vec2 N = vec2(7., 9.);
vec4 coat(vec2 uv) {
  vec2 at = uv + .030 * (vec2(n1(uv * 9., vec2(9.), 445.), n1(uv * 9., vec2(9.), 447.)) - .5) + .0045 * (vec2(n1(uv * 41., vec2(41.), 455.), n1(uv * 41., vec2(41.), 457.)) - .5), q = at * N, c = floor(q);
  float h = 1. + 1.4 * n1(uv * vec2(3., 4.), vec2(3., 4.), 401.), tone = .5, warm = .5;
  for (int k = 0; k < 4; k++) for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 g = h4(mod(o, N) + 411.); if (int(g.x * 4.) != k) continue; vec4 r = h4(mod(o, N) + 431.);
    vec2 d = (q - o - .5 - .6 * (g.yz - .5)) * 3. / N; float a = .22 + (g.w - .5) * .80, s = sin(a), t = cos(a); d = vec2(d.x * t + d.y * s, d.y * t - d.x * s); float drag = .6 * n1(vec2(d.x * 1.6 + 9. * r.x, d.y * 17. + 31. * r.y), vec2(997.), 463.) + .4 * n1(vec2(d.x * 3.1 + 7. * r.z, d.y * 61. + 17. * r.x), vec2(997.), 465.) - .5; d /= vec2(.25 + .11 * r.x, .16 + .07 * r.y);
    float l = pow(pow(abs(d.x), 4.) + pow(abs(d.y), 4.), .25), soft = mix(.62, .13, smoothstep(-.5, .7, d.y * (r.z > .3 ? 1. : -1.))), in_ = 1. - smoothstep(1. - soft, 1.03, l + (.12 + .42 * smoothstep(.3, .9, abs(d.x))) * drag);
    if (in_ <= 0.) continue;
    h = mix(h, 1. + .28 * float(k) + .3 * r.w + .5 * d.y, in_); tone = mix(tone, .5 + .80 * (sqrt(r.y) - .66) + .14 * d.y + .46 * drag, in_ * .74); warm = mix(warm, .5 + .95 * (r.w - .5) + .16 * drag, in_ * .85);
  }
  float tooth = .5 * n1(at * vec2(181., 211.), vec2(181., 211.), 441.) + .5 * n1(at * vec2(71., 97.), vec2(71., 97.), 443.) - .5; return vec4(h + .07 * tooth, clamp(tone + .30 * tooth, 0., 1.), clamp(warm, 0., 1.), 1.);
}
vec4 paint(vec2 uv) { vec4 a = coat(uv); float h = clamp(a.x / 5., 0., 1.) * 255.; return vec4(floor(h) / 255., fract(h), a.y, a.z); }
`,Tg=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function pu(e,o){let n=ha(e,Dg,o,"coat-height");await e.compileAsync(n.scene,n.camera);let t=n.paint(!1),r=ha(e,Tg,o,"trowel",t.texture);await e.compileAsync(r.scene,r.camera),Es.tile.value=r.paint().texture,t.dispose(),Es.on.value=1}function gu(e,o,n=0){let t=new Int32Array(o*o),r=t.length,a=0,c=0,s=0;for(;s<r;){for(;c<24;)a|=(e[n++]|0)<<24-c,c+=8;let h=a>>>28,A=s+16<r?s+16:r;for(a<<=4,c-=4;s<A;s++){let m=0,f;for(;c<24;)a|=(e[n++]|0)<<24-c,c+=8;for(;(f=Math.clz32(~a))>=c;)for(m+=c,a=c=0;c<24;)a|=(e[n++]|0)<<24-c,c+=8;for(m+=f,a=a<<f<<1,c-=f+1;c<24;)a|=(e[n++]|0)<<24-c,c+=8;let d=h?m<<h|a>>>32-h:m;a<<=h,c-=h;let u=s%o;t[s]=(d&1?-(d+1>>1):d>>1)+(s<o?u?t[s-1]:0:u?t[s-1]+t[s-o]-t[s-o-1]:t[s-o])}}return t}function vu(e){let o=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,o)).trimEnd()),t=new Uint8Array(e,4+o),r=gu(t,n.island.N),a=gu(t,n.ground.N,n.island.bytes),c=({N:s,x0:h,z0:A,cw:m,ch:f},d)=>{let u=new Float32Array(r.length);for(let l=0;l<u.length;l++)u[l]=(r[l]+(d?d[l]:0))/n.scale;return{N:s,x0:h,z0:A,cw:m,ch:f,h:u}};return{island:c(n.island),ground:c(n.ground,a),profile:n.profile}}var zo={};zo.supported=!0;zo.ready=Promise.resolve();function To(e){if(!e)throw new Error("Assertion failed")}function Oi(e){return(e&1)!==0?~(e>>>1):e>>>1}zo.decodeVertexBuffer=(e,o,n,t,r)=>{To(t[0]===160||t[0]===161);let a=t[0]&15,c=Math.min(8192/n&-16,256),s=new Uint8Array(c*n),h=a===0?n:n+n/4,A=t.length-h,m=t.slice(A,A+n),f=a===0?null:t.slice(A+n,A+h),d=1,u=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let g=0;g<o;g+=c){let p=Math.min(o-g,c),b=(p+15&-16)>>>4,w=(b+3&-4)>>>2,x=d;d+=a===0?0:n/4,s.fill(0);for(let B=0;B<n;B++){let y=B*p,v=a===0?0:t[x+(B>>>2)]>>>((B&3)<<1)&3;if(v===2)continue;if(v===3){s.set(t.subarray(d,d+p),y),d+=p;continue}let i=d;d+=w;for(let E=0;E<b;E++){let C=t[i+(E>>>2)]>>>((E&3)<<1)&3,I=u[a===0?0:v+1][C],S=y+(E<<4);if(I!==0)if(I===1){let R=d;d+=2;for(let T=0;T<16;T++){let z=T&7,k=t[R+(T>>>3)]>>>z&1;k===1&&(k=t[d++]),s[S+T]=k}}else if(I===2){let R=d;d+=4;for(let T=0;T<16;T++){let z=6-((T&3)<<1),k=t[R+(T>>>2)]>>>z&3;k===3&&(k=t[d++]),s[S+T]=k}}else if(I===4){let R=d;d+=8;for(let T=0;T<16;T++){let z=4-((T&1)<<2),k=t[R+(T>>>1)]>>>z&15;k===15&&(k=t[d++]),s[S+T]=k}}else s.set(t.subarray(d,d+16),S),d+=16}}for(let B=0;B<p;B++){let y=g+B;for(let v=0;v<n;v+=4){let i=a===0?0:f[v>>>2]&3;if(To(i!==3),i===0)for(let E=v;E<v+4;E++){let C=Oi(s[E*p+B]),I=m[E]+C&255,S=y*n+E;e[S]=m[E]=I}else if(i===1)for(let E=v;E<v+4;E+=2){let C=Oi(s[E*p+B]+(s[(E+1)*p+B]<<8)),I=m[E]+(m[E+1]<<8);I=I+C&65535;let S=y*n+E;e[S]=m[E]=I&255,e[S+1]=m[E+1]=I>>>8}else if(i===2){let E=v,C=s[E*p+B]+(s[(E+1)*p+B]<<8)+(s[(E+2)*p+B]<<16)+(s[(E+3)*p+B]<<24),I=m[E]+(m[E+1]<<8)+(m[E+2]<<16)+(m[E+3]<<24),S=f[v>>>2]>>>4;I=I^(C>>>S|C<<32-S);let R=y*n+E;e[R]=m[E]=I&255,e[R+1]=m[E+1]=I>>>8&255,e[R+2]=m[E+2]=I>>>16&255,e[R+3]=m[E+3]=I>>>24}}}}let l=Math.max(h,a===0?32:24);if(To(d==t.length-l),r==="OCTAHEDRAL"){To(n===4||n===8);let g=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),p=n===4?127:32767;for(let b=0;b<4*o;b+=4){let w=g[b+0],x=g[b+1],B=g[b+2];w/=B,x/=B;let y=1-Math.abs(w)-Math.abs(x),v=Math.max(-y,0);w-=w>=0?v:-v,x-=x>=0?v:-v;let i=p/Math.hypot(w,x,y);g[b+0]=Math.round(w*i),g[b+1]=Math.round(x*i),g[b+2]=Math.round(y*i)}}else if(r==="QUATERNION"){To(n===8);let g=new Int16Array(e.buffer);for(let p=0;p<4*o;p+=4){let b=g[p+3],w=b&3,x=Math.SQRT1_2/(b|3),B=g[p+0]*x,y=g[p+1]*x,v=g[p+2]*x,i=Math.sqrt(Math.max(0,1-B**2-y**2-v**2));g[p+(w+1)%4]=Math.round(B*32767),g[p+(w+2)%4]=Math.round(y*32767),g[p+(w+3)%4]=Math.round(v*32767),g[p+(w+0)%4]=Math.round(i*32767)}}else if(r==="EXPONENTIAL"){To((n&3)===0);let g=new Int32Array(e.buffer),p=new Float32Array(e.buffer);for(let b=0;b<n*o/4;b++){let w=g[b],x=w>>24,B=w<<8>>8;p[b]=2**x*B}}else if(r==="COLOR"){To(n===4||n===8);let g=(1<<n*2)-1,p=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,o*4),b=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,o*4);for(let w=0;w<o*4;w+=4){let x=p[w+0],B=b[w+1],y=b[w+2],v=p[w+3],E=(1<<31-Math.clz32(v)+1)-1,C=x+B-y,I=x+y,S=x-B-y,R=v&E>>1;R=R<<1|R&1;let T=g/E;p[w+0]=Math.round(C*T),p[w+1]=Math.round(I*T),p[w+2]=Math.round(S*T),p[w+3]=Math.round(R*T)}}};function Ot(e,o){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=o}zo.decodeIndexBuffer=(e,o,n,t)=>{To(t[0]===225),To(o%3===0),To(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let a=o/3,c=1,s=c+a,h=t.length-16;function A(){let p=0;for(let b=0;;b+=7){let w=t[s++];if(p|=(w&127)<<b,w<128)return p}}let m=0,f=0,d=new Uint32Array(32),u=new Uint32Array(16);function l(p){return f+=Oi(p)}let g=0;for(let p=0;p<a;p++){let b=t[c++],w=b>>>4,x=b&15;if(w<15){let B=d[(w<<1)+0],y=d[(w<<1)+1],v=-1;if(x===0)v=m++,Ot(u,v);else if(x<13)v=u[x];else if(x===13)v=--f,Ot(u,v);else if(x===14)v=++f,Ot(u,v);else if(x===15){let i=A();v=l(i),Ot(u,v)}Ot(d,y),Ot(d,v),Ot(d,v),Ot(d,B),r[g++]=B,r[g++]=y,r[g++]=v}else{let B=-1,y=-1,v=-1;if(x<14){let i=t[h+x],E=i>>>4,C=i&15;B=m++,E===0?y=m++:y=u[E-1],C===0?v=m++:v=u[C-1],Ot(u,B),E===0&&Ot(u,y),C===0&&Ot(u,v)}else{let i=t[s++];i===0&&(m=0);let E=i>>>4,C=i&15;x===14?B=m++:B=l(A()),E===0?y=m++:E===15?y=l(A()):y=u[E-1],C===0?v=m++:C===15?v=l(A()):v=u[C-1],Ot(u,B),(E===0||E===15)&&Ot(u,y),(C===0||C===15)&&Ot(u,v)}Ot(d,B),Ot(d,y),Ot(d,y),Ot(d,v),Ot(d,v),Ot(d,B),r[g++]=B,r[g++]=y,r[g++]=v}}};zo.decodeIndexSequence=(e,o,n,t)=>{To(t[0]===209),To(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let a=1;function c(){let h=0;for(let A=0;;A+=7){let m=t[a++];if(h|=(m&127)<<A,m<128)return h}}let s=new Uint32Array(2);for(let h=0;h<o;h++){let A=c(),m=A&1,f=Oi(A>>>1);r[h]=s[m]+=f}};zo.decodeGltfBuffer=(e,o,n,t,r,a)=>{let c={ATTRIBUTES:zo.decodeVertexBuffer,TRIANGLES:zo.decodeIndexBuffer,INDICES:zo.decodeIndexSequence};To(c[r]!==void 0),c[r](e,o,n,t,a)};zo.decodeGltfBufferAsync=(e,o,n,t,r)=>{let a=new Uint8Array(e*o);return zo.decodeGltfBuffer(a,e,o,n,t,r),Promise.resolve(a)};function xu(e){let o=e?.polygon;if(!Array.isArray(o)||o.length<3||o.length>32||!o.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!zg(e.center,o)||o.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function zg(e,o){return o.every((n,t)=>{let r=o[(t+1)%o.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var yu=`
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
`;var _n=.02,Ma=9.8,wu=new X(.84,.24,.485).normalize(),Lg=`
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
  }`,_g=`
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
  }`,Eu=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,Fg=`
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
  }`,Ng=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${Eu}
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
  }`,Hg=`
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
  }`,Gg=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,Pg=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,Og=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Wg=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${Eu}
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
  }`;function Bu({scene:e,camera:o,rand:n=Math.random}){let t=(F,_)=>F+(_-F)*n(),r=0,a=[0,1,2].map(()=>{let F={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:wu},uSea:{value:_n},uWet:{value:1}},_=new _e(new et,new Lt({uniforms:F,vertexShader:Lg,fragmentShader:_g,side:rt,fog:!1}));return _.visible=!1,_.frustumCulled=!1,e.add(_),{mesh:_,u:F,leap:null}}),c=a[0].mesh,s=!1;function h(F){F.material.map&&(F.material.map.colorSpace=Io);for(let _ of a)_.mesh.geometry=F.geometry,_.u.uMap.value=F.material.map;s=!0}let A=new Ef(1,1,1,48,8,!0),m=Array.from({length:6},()=>{let F={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:wu},uC:{value:new X}},_=new _e(A,new Lt({uniforms:F,vertexShader:Fg,fragmentShader:Ng,transparent:!0,depthWrite:!1,side:rt,fog:!1}));return _.visible=!1,_.frustumCulled=!1,e.add(_),{mesh:_,u:F,t0:-1e9,life:1}}),f=new Bi(.5,40).rotateX(-Math.PI/2),d=Array.from({length:6},()=>{let F={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new X}},_=new _e(f,new Lt({uniforms:F,vertexShader:Og,fragmentShader:Wg,transparent:!0,depthWrite:!1,fog:!1}));return _.visible=!1,_.frustumCulled=!1,_.renderOrder=-1,e.add(_),{mesh:_,u:F,t0:-1e9,life:1,r:.5}}),u=new or(1,1),l=Array.from({length:8},()=>{let F={uAge:{value:0},uOpacity:{value:.2}},_=new _e(u,new Lt({uniforms:F,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Pg,transparent:!0,depthWrite:!1,fog:!1}));return _.visible=!1,_.frustumCulled=!1,e.add(_),{mesh:_,u:F,t0:-1e9,life:1.3,p:new X,size:.4}}),g=160,p=new et,b=new Float32Array(g*12),w=[];for(let F=0;F<g;F++){b.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],F*12);let _=F*4;w.push(_,_+1,_+2,_,_+2,_+3)}p.setAttribute("position",new Se(b,3)),p.setIndex(w),p.userData.dynamic=!0;let x=new Se(new Float32Array(g*12),3),B=new Se(new Float32Array(g*12),3),y=new Se(new Float32Array(g*4).fill(-1e9),1),v=new Se(new Float32Array(g*4),1);p.setAttribute("aP0",x),p.setAttribute("aV0",B),p.setAttribute("aT0",y),p.setAttribute("aSize",v);let i={uT:{value:0},uPx:{value:.001},uSea:{value:_n}},E=new _e(p,new Lt({uniforms:i,vertexShader:Hg,fragmentShader:Gg,transparent:!0,depthWrite:!1,side:rt,fog:!1}));E.frustumCulled=!1,E.visible=!1,e.add(E);let C=0,I=-1;function S(F,_,U,ne=r){let se=C;C=(C+1)%g;for(let te=se*4;te<se*4+4;te++)x.setXYZ(te,F.x,F.y,F.z),B.setXYZ(te,_.x,_.y,_.z),y.setX(te,ne),v.setX(te,U);x.needsUpdate=B.needsUpdate=y.needsUpdate=v.needsUpdate=!0,I=Math.max(I,ne+1.7)}let R=null,T=0,z=[-1e9,-1e9,-1e9,-1e9];function k(F){R=F}let Q=F=>F.reduce((_,U)=>r-U.t0>U.life?U:r-_.t0>r-U.t0?_:U,F[0]),D=new X,M=new X;function L(F,_,U,ne,se=0){let te=U?1+.6*se:.45,ce=U?.8:.4,le=Q(m);le.t0=r,le.life=ce,le.mesh.position.set(F,_n-.01,_),le.mesh.visible=!0,le.u.uR0.value=U?.08:.04,le.u.uR1.value=U?.15*te:.08,le.u.uH.value=U?t(.4,.52)*te:t(.22,.3),le.u.uSeed.value=n(),le.u.uC.value.set(F,_n,_);let pe=Q(d);pe.t0=r,pe.life=U?3.2:2,pe.r=U?.55*te:.3,pe.mesh.position.set(F,_n+.004,_),pe.mesh.visible=!0,pe.u.uSeed.value=n(),pe.u.uC.value.set(F,_n,_);let ge=Math.round(U?t(22,34)*Math.min(te,1.4):t(8,12)),ve=le.u.uR1.value;for(let we=0;we<ge;we++){let xe=t(0,Math.PI*2),Pe=t(55,80)*Math.PI/180,Ve=U?t(1.5,3):t(1.1,2.2);D.set(F+Math.cos(xe)*ve*.8,_n+t(.02,.12),_+Math.sin(xe)*ve*.8),M.set(Math.cos(xe)*Math.cos(Pe)*Ve+ne.x*.15,Math.sin(Pe)*Ve,Math.sin(xe)*Math.cos(Pe)*Ve+ne.z*.15),S(D,M,t(.015,.03),r+(U?.06:0)+t(0,.05))}if(U)for(let we=0;we<3;we++){let xe=Q(l);xe.t0=r+.05*we,xe.life=t(1,1.5),xe.size=t(.35,.6)*te,xe.p.set(F+t(-.15,.15),_n+t(.1,.25),_+t(-.15,.15)),xe.u.uOpacity.value=t(.05,.1)}if(R){let we=T;T=(T+1)%4,R[we].set(F,_,0,U?1:.6),z[we]=r}}let N=new Yt,W=new Yt,$=new We,J=new X(0,1,0),re=new X(0,0,1),q=new X,Z=new X,oe=new X;function ie(F,_,U=t(0,Math.PI*2)){let ne=s&&a.find(Le=>!Le.leap);if(!ne)return!1;let se=t(.5,.66),te=t(.4,.75),ce=.55*se,le=te+ce,pe=Math.sqrt(2*le/Ma),ge=2*pe,ve=Ma*pe,we=t(1.7,2.6),xe=we/ge,Pe=(ve-Math.sqrt(ve*ve-2*Ma*ce))/Ma,Ve=n()<.55?t(.6,1):t(0,.3);return ne.leap={t0:r,L:se,dur:ge,vy:ve,vh:xe,dir:new X(Math.cos(U),0,Math.sin(U)),x0:F,z0:_,depth:ce,tOut:Pe,tIn:ge-Pe,roll:(n()<.5?-1:1)*(.15+.75*Ve),slap:Ve,kick:n()<.5?-1:1,phase:t(0,6.28),crossed:0},ne.mesh.scale.setScalar(se),ne.mesh.visible=!0,!0}let ee=[];function O(F){if(!s)return!1;let _=r,U=t(0,Math.PI*2),ne=null;for(let se of F){let te=se===ne;ne=se,te||(U=t(0,Math.PI*2)),ee.push({at:_,x:se.x+(te?t(-1.6,1.6):0),z:se.z+(te?t(-1.6,1.6):0),a:U+t(-.5,.5)}),_+=te?t(.25,1.1):t(.4,2.2)}return!0}function Y(F,_,U){return U.set(F.x0+F.dir.x*F.vh*_,_n-F.depth+F.vy*_-.5*Ma*_*_,F.z0+F.dir.z*F.vh*_)}function G(F,_){let U=F.leap,ne=r-U.t0,se=F.u;if(ne>U.dur+.25){F.leap=null,F.mesh.visible=!1;return}Y(U,ne,F.mesh.position);let te=Math.max(0,ne-.05);Z.set(U.dir.x*U.vh,U.vy-Ma*te,U.dir.z*U.vh),$.lookAt(Z,q,J),N.setFromRotationMatrix($);let ce=Math.min(1,Math.max(0,(ne-U.tOut)/Math.max(U.tIn-U.tOut,.01)));N.multiply(W.setFromAxisAngle(re,U.roll*(ce*ce*(3-2*ce)))),F.mesh.quaternion.copy(N);let le=ne-U.tOut,pe=ne<U.tOut?1:Math.exp(-Math.max(0,le)/.12);U.phase+=_*(ne<U.tOut?8:5)*6.2832,se.uPhase.value=U.phase,se.uAmp.value=.1*pe+.012,se.uFlex.value=U.kick*.5*(.15*V(.55,.95,ce)-.1*Math.exp(-Math.max(0,le)/.1)*(ne>U.tOut?1:0)),le>0&&le<.22&&n()<Math.min(1,_*50)&&(F.mesh.localToWorld(oe.set(0,0,-.42)),S(oe,Z.clone().multiplyScalar(.5).add(M.set(t(-.4,.4),t(-.2,.5),t(-.4,.4))),t(.025,.045))),U.crossed===0&&ne>=U.tOut&&(U.crossed=1,Y(U,U.tOut,D),L(D.x,D.z,!1,Z)),U.crossed===1&&ne>=U.tIn&&(U.crossed=2,Y(U,U.tIn,D),L(D.x,D.z,!0,Z,U.slap))}function V(F,_,U){let ne=Math.min(1,Math.max(0,(U-F)/(_-F)));return ne*ne*(3-2*ne)}function P(F){r+=F;for(let _=ee.length-1;_>=0;_--)if(r>=ee[_].at){let U=ee.splice(_,1)[0];ie(U.x,U.z,U.a)}for(let _ of a)_.leap&&G(_,F);for(let _ of m){let U=(r-_.t0)/_.life;_.mesh.visible=U>=0&&U<=1,_.mesh.visible&&(_.u.uAge.value=U)}for(let _ of d){let U=(r-_.t0)/_.life;_.mesh.visible=U>=0&&U<=1,_.mesh.visible&&(_.u.uAge.value=U,_.mesh.scale.setScalar(2*_.r*(.45+.55*(1-Math.pow(1-Math.min(1,U*3),2)))))}for(let _ of l){let U=(r-_.t0)/_.life;_.mesh.visible=U>=0&&U<=1,_.mesh.visible&&(_.u.uAge.value=U,_.mesh.position.copy(_.p).y+=.12*U*_.life,_.mesh.quaternion.copy(o.quaternion),_.mesh.scale.setScalar(_.size*(.7+.6*U)))}if(E.visible=r<I,i.uT.value=r,E.visible&&(i.uPx.value=2*Math.tan(o.fov*Math.PI/360)/(globalThis.innerHeight||720)),R)for(let _=0;_<4;_++){let U=r-z[_];U>4.5?R[_].w=0:R[_].z=U}}return{fish:c,fishes:a.map(F=>F.mesh),setModel:h,setRipples:k,start:ie,school:O,update:P,splash:L,parts:{crowns:m,foams:d,mists:l,drops:E},get active(){return ee.length>0||a.some(F=>F.leap)},get ready(){return s}}}var{sin:Qa,cos:Bs,PI:Ra,min:Tr,max:zr,hypot:Ug,abs:Cu}=Math,Tc=2*Ra,qg=(e,o,n)=>e+(o-e)*n;var Co=6,ka=7,Iu=[.9,1.02,1.08,1.04,.92,.66],Vg=.088,bu={full:[0,3,1,4,0,2,5,Co,Co,Co,Co,Co,ka,ka],light:[0,3,1,4,2,Co,Co,Co,ka,ka]},Kg=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Yg=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],jg=(e,o)=>{let n=e.length-1,t=Tr(n-1e-6,zr(0,o*n)),r=Math.floor(t),a=t-r,c=s=>e[zr(0,Tr(n,s))];return[0,1].map(s=>{let h=c(r-1)[s],A=c(r)[s],m=c(r+1)[s],f=c(r+2)[s];return .5*(2*A+(m-h)*a+(2*h-5*A+4*m-f)*a*a+(3*A-h-3*m+f)*a*a*a)})};function Jg(e,o,n){let t=jg(o?Yg:Kg,n),r=(s,h)=>zr(0,1-Cu(n-s)/h),a=zr(0,Tr(1,(t[0]-.35)/.3)),c=1;return e===1&&(c+=o?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(c+=a*(o?.022*Bs(n*Tc*11)+(e===2?0:.1*r(.5,.06)):.016*Bs(n*Tc*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(c-=o?.05:.03*r(.4,.2)),[t[0]*c,t[1]*c]}function Xg(e){let o={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},t=(c,s,h,A,m)=>(c.pos.push(...s),c.nor.push(...h),c.part.push(...A),c.ink.push(...m),c.pos.length/3-1);e.forEach((c,s)=>{let h=s*7%10/10,A=(f,d)=>f.forEach(([u,l,g,p,b],w)=>{let x=f[zr(0,w-1)],B=f[Tr(f.length-1,w+1)],y=-(B[1]-x[1])/(Cu(B[0]-x[0])+1e-6);for(let v=0;v<d;v++){let i=v/d*Tc,E=Ug(1,y),C=t(o,[l*Bs(i),p+g*Qa(i),u],[Bs(i)/E,Qa(i)/E,y/E],[s,0,h,c],b);if(w){let I=C-d,S=C-v+(v+1)%d;o.index.push(I,S-d,C,S-d,S,C)}}}),m=(f,d,u)=>f.forEach((l,g)=>{let p=t(o,[l[0]-d,l[1],l[2]],[0,1,0],[s,0,h,c],u);t(o,[l[0]+d,l[1]+d,l[2]],[0,1,0],[s,0,h,c],u),g&&o.index.push(p-2,p-1,p,p-1,p+1,p)});if(c<6){let f=Vg*Iu[c],d=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][c],u=d.map(g=>g*.42),l=Iu[c];A([[-.03,3e-4,3e-4,0,u],[-.0285,.0026,.0024,0,u],[-.024,.0033,.003,0,u],[-.0205,.0024,.0024,0,u],[-.016,.0044,.0044,4e-4,d],[-.008,.0054,.0052,6e-4,d],[-.001,.004,.004,0,d],[.004,.0032,.0031,0,u],[.014,.0036,.0034,-4e-4,u],[.026,.0026,.0025,-.0012,u],[.035,4e-4,4e-4,-.002,u]].map(([g,p,b,w,x])=>[g*l,p*l,b*l,w*l,x]),8);for(let g of[-1,1]){m([[g*.0014,.002,-.0275],[g*.007,.006,-.0385],[g*.012,.0085,-.048]].map(p=>p.map(b=>b*l)),42e-5*l,[.1,.075,.055]),m([[g*.0118,.0084,-.0476],[g*.013,.009,-.05]].map(p=>p.map(b=>b*l)),.0011*l,[.16,.1,.05]);for(let p of[-.016,-.009,-.003])m([[g*.003,-.003,p],[g*.009,-.004,p-.003],[g*.012,-.013,p-.001]].map(b=>b.map(w=>w*l)),4e-4*l,[.08,.06,.045])}for(let g of[-1,1])for(let p of[1,0]){let w=[.34,.72,1],x=p?5e-4:-.0085,B=t(o,[g*.0028*l,.0016,x*l],[0,1,0],[s,g*(1+p),0,c],[0,0,0]),y=w.map(v=>Array.from({length:27},(i,E)=>{let[C,I]=Jg(c,p,E/26).map(R=>R*v),S=.055*Qa(Tr(1,C)*Ra)+(p?0:.01);return t(o,[g*(.0028*l+C*f),.0016+S*f,x*l-I*f],[-g*.16*Bs(Tr(1,C)*Ra),1,0],[s,g*(1+p),v,c],[C,I,E/26])}));for(let v=0;v<26;v++){o.index.push(B,y[0][v],y[0][v+1]);for(let i of[0,1])o.index.push(y[i][v],y[i+1][v],y[i][v+1],y[i][v+1],y[i+1][v],y[i+1][v+1])}}}else if(c===Co){let f=[.016,.014,.013],d=[.62,.37,.03],u=[.72,.68,.58];A([[-.018,3e-4,3e-4,-.001,f],[-.0172,.0034,.0032,-.001,f],[-.0135,.0043,.0042,-6e-4,f],[-.0112,.004,.004,0,d],[-.0085,.0068,.0066,8e-4,d],[-.0062,.0077,.0075,.001,f],[-.001,.0076,.0074,8e-4,f],[.0015,.0066,.0064,4e-4,d],[.004,.008,.0076,2e-4,d],[.0058,.0085,.0081,0,f],[.011,.0084,.0079,-8e-4,f],[.0128,.0078,.0074,-.0012,u],[.0168,.0052,.005,-.0024,u],[.019,4e-4,4e-4,-.0032,u]],10);for(let l of[-1,1]){m([[l*.0012,.0016,-.0168],[l*.0036,.0052,-.0205],[l*.0052,.0034,-.0238]],45e-5,f),[-.008,-.004,.001].forEach((g,p)=>m([[l*.0045,-.004,g],[l*.0085,-.0075,g+.001+.002*p],[l*.0075,-.0125,g+.003+.003*p]],p===2?.0013:7e-4,p===2?[.42,.22,.02]:f));for(let g of[0,1])r(s,l,g,g?.0125:.0185,g?.0052:.0068,[l*.0052,.0062,g?-.001:-.004],c,.28)}}else{let f=[.1,.3,.06],d=[.02,.2,.52],u=[.012,.022,.03],l=[.03,.16,.12],g=[[-.033,4e-4,4e-4,0,l],[-.032,.0048,.0036,0,l],[-.0285,.0062,.0046,0,l],[-.025,.005,.004,0,l],[-.0238,.0022,.0022,0,u],[-.0215,.0046,.0048,2e-4,f],[-.014,.0062,.0068,8e-4,f],[-.007,.0052,.0056,4e-4,f],[-.003,.0034,.0034,0,u]];for(let p=0;p<=18;p++){let b=p/18;g.push([b*.078,qg(.0032,.0021,b**.6)*(1+.22*zr(0,b-.8)*5),.0024,-.0016*Qa(b*Ra*.9)-.004*b*b,p%2?d:p%4?[.016,.11,.3]:u])}g.push([.08,3e-4,3e-4,-.004,u]),A(g,8);for(let p of[-1,1]){m([[p*.001,-.004,.078],[p*.0026,-.0042,.0865]],9e-4,u);for(let b of[0,1])r(s,p,b,.064,b?.0185:.015,[p*.003,.0062,b?-.005:-.015],c,b?-.1:.1)}}});function r(c,s,h,A,m,f,d,u){let l=d===Co?7:12,g=-1;for(let p=0;p<=l;p++){let b=p/l,w=m*(d===Co?Qa(Ra*(.08+.88*b))**.7:Tr(1,.22+3.2*b)**.7*(1-zr(0,(b-.72)/.28)**2.2)**.5*(h?1-.25*b:.78+.22*b)),x=-u*A*b,B=[.38,-.62].map(y=>t(n,[f[0]+s*b*A,f[1]+.04*A*Qa(b*Ra),f[2]+x-y*w],[0,1,0],[c,s*(1+h),b,d],[b*A,y*w,y>0?0:1]));g>=0&&n.index.push(g,g+1,B[0],g+1,B[1],B[0]),g=B[0]}}let a=c=>{let s=new et;for(let[h,A,m]of[["position",3,c.pos],["normal",3,c.nor],["part",4,c.part],["ink",3,c.ink]])s.setAttribute(h,new $e(m,A));return s.setIndex(c.index),s.boundingSphere=new bo(new X,1e4),s};return{solid:a(o),clear:a(n)}}var $g=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Su=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,Zg=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,e3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Su}
${Zg}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),t3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Su}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Mu({scene:e,phone:o=!1}){let n=o?bu.light:bu.full,t=n.length,r=Array.from({length:t},()=>new zt),a=Array.from({length:t},()=>new zt),c={value:0},s={value:1},{solid:h,clear:A}=Xg(n),m={flyAt:{value:r},flyHow:{value:a},flyClock:c,flyAll:s},f=(p,b,w)=>{let x=new _e(p,new Lt({uniforms:m,vertexShader:$g(t),fragmentShader:b,side:rt,fog:!1,...w}));return x.frustumCulled=!1,x.visible=!1,x.matrixAutoUpdate=!1,e.add(x),x},d=f(h,e3,{}),u=f(A,t3,{transparent:!0,depthWrite:!1});d.name="insects",u.name="insect_wings",u.renderOrder=3;let l=p=>n.flatMap((b,w)=>(p==="butterfly"?b<6:b===p)?[w]:[]);function g(p,b,w,x,B,y,v,i,E=1){r[p].set(b,w,x,B),a[p].set(y,v,i,E)}return{mesh:d,wings:u,roll:n,of:l,pose:g,at:r,how:a,clock:c,all:s,held:!1,away:p=>{a[p].w=0},show(){d.visible=a.some(p=>p.w>0),u.visible=n.some((p,b)=>p>=Co&&a[b].w>0)}}}var{sin:Lo,cos:Ar,PI:Lc,min:o3,max:n3,abs:_c,hypot:Qu,sqrt:ku}=Math,Da=2*Lc,r3=(e,o,n)=>e+(o-e)*n,Wi=[36,52],vn=.02,Fc=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],a3=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],s3=(e,o)=>{let n=e-bt.centre[0],t=o-bt.centre[1];return _c(n*bt.axis[0]+t*bt.axis[1])<5.5&&_c(t*bt.axis[0]-n*bt.axis[1])<2.4},Ru=[-.72,-.17];function Du(e){let o=5190,n=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,t=[];for(let r of Fc){let a=[];for(let c=0;c<9e3&&a.length<r.pads;c++){let s=n()*Da,h=r.r*ku(n()),A=r.at[0]+Ar(s)*h*1.25,m=r.at[1]+Lo(s)*h,f=n()*Da,d=n(),u=e(A,m);if(u==null||u<Ru[0]||u>Ru[1]||a3.some(([g,p,b])=>Qu(A-g,m-p)<b)||s3(A,m))continue;let l=.085+.085*d**1.3;a.some(g=>Qu(g[0]-A,g[2]-m)<.98*(g[3]+l))||a.push([A,u,m,l,f,d])}t.push(...a)}return{pads:t}}function Tu(e,{level:o,time:n},t=!1){let r=Du(e).pads,a=[],c=[],s=[],h=[],A=t?16:22,m=(g,p,b)=>(a.push(...g),c.push(p[0],p[1]),s.push(...b),a.length/3-1);for(let[g,,p,b,w,x]of r){let B=x>.82?.02:.004,y=[0,.5,.86,1],v=a.length/3;y.forEach((i,E)=>{for(let C=0;C<=A;C++){let I=w+.2+(Da-.4)*C/A,S=1+.03*Lo(I*5+x*30)+.02*Lo(I*9),R=b*i*(E?S:0),T=E?1:0;m([g+Ar(I)*R*T,vn+.007+B*i**4*(1+.5*Lo(I*3+x*9))+.0025*i*i*Lo(I*4+x*20),p+Lo(I)*R*T],[g,p],[x*.9,(I-w)/Da,i])}});for(let i=0;i<y.length-1;i++)for(let E=0;E<A;E++){let C=v+i*(A+1)+E;i&&h.push(C,C+1,C+A+1),h.push(C+1,C+A+2,C+A+1)}}let f=r.filter((g,p)=>p%4===1&&g[5]<.8);f.forEach(([g,,p,b,w,x],B)=>{let y=w+3,v=g+Ar(y)*b*1.05,i=p+Lo(y)*b*1.05,E=.07+.02*(x*7.3%1),C=B%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([S,R,T,z,k],Q)=>{for(let D=0;D<S;D++){let M=w+(D+Q*.37)/S*Da,L=E*R,N=r3(1.35,T,C),W=Ar(M),$=Lo(M),J=a.length/3;for(let re=0;re<=3;re++)for(let q=-1;q<=1;q++){let Z=re/3,oe=z/.024*.3*E*Lo(Lc*o3(1,.12+Z*.8))**.8*(re===3?.1:1)*q,ie=L*Lo(N)*Z+L*.22*Z*Z-L*.16*(1-_c(q))*Lo(Lc*Z);m([v+W*(L*Ar(N)*Z+.006)-$*oe,vn+.012+.004*Q+ie,i+$*(L*Ar(N)*Z+.006)+W*oe],[g,p],[k+x*.9,q,Z])}for(let re=0;re<3;re++)for(let q=0;q<2;q++){let Z=J+re*3+q;h.push(Z,Z+1,Z+3,Z+1,Z+4,Z+3)}}}),C===1)for(let S=0;S<14;S++){let R=S*2.4,T=.004+.016*ku(S/14),z=Ar(R),k=Lo(R),Q=vn+.03+.014*(1-S/20),D=a.length/3;m([v+z*T*.5-k*.002,vn+.018,i+k*T*.5+z*.002],[g,p],[3,0,0]),m([v+z*T*.5+k*.002,vn+.018,i+k*T*.5-z*.002],[g,p],[3,0,0]),m([v+z*T*1.3,Q,i+k*T*1.3],[g,p],[3,0,1]),h.push(D,D+1,D+2)}});let d=new et;d.setAttribute("position",new $e(a,3)),d.setAttribute("floats",new $e(c,2)),d.setAttribute("made",new $e(s,3)),d.setIndex(h),d.computeVertexNormals();{let g=d.attributes.normal;for(let p=0;p<g.count;p++)g.getY(p)<0&&g.setXYZ(p,-g.getX(p),-g.getY(p),-g.getZ(p))}let u=new Qt({side:rt});u.name="water_lilies",u.customProgramCacheKey=()=>"water-lilies",u.onBeforeCompile=g=>{Object.assign(g.uniforms,{lilyLevel:o,lilyTime:n}),g.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+g.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${vn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(vn-.05).toFixed(3)}, floats.y), smoothstep(${Wi[0].toFixed(1)}, ${Wi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),g.fragmentShader=`varying vec3 vLily;
`+g.fragmentShader.replace("#include <color_fragment>",i3)};let l=new _e(d,u);return l.name="water_lilies",l.userData.pads=r.length,l.userData.flowers=f.length,d.computeBoundingSphere(),l}var zc={toward:[-.866,-.5],run:1.02};function zu(e,{level:o},n=!1){let t=n?9:14,r=[],a=[],c=[];for(let[m,,f,d,u]of Du(e).pads){let l=n3(.03,vn-e(m,f)),g=l*zc.run;for(let[p,b,w,x,B,y]of[[-.012,-.008,1.02,1.2,0,.34],[zc.toward[0]*g,zc.toward[1]*g,.84,1.1+.35*l,l/1.33,.52*Math.exp(-l*.9)]]){let v=r.length/3,i=m+p,E=f+b,C=(I,S,R)=>{r.push(i+Ar(S)*d*I,vn+.0035,E+Lo(S)*d*I),a.push(B,R)};C(0,0,y);for(let[I,S]of[[w*.82,y],[w*x,0]])for(let R=0;R<t;R++)C(I,u+R/t*Da,S);for(let I=0;I<t;I++){let S=v+1+I,R=v+1+(I+1)%t;c.push(v,R,S,S,R,S+t,R,R+t,S+t)}}}let s=new et;s.setAttribute("position",new $e(r,3)),s.setAttribute("shade",new $e(a,2)),s.setIndex(c),s.computeBoundingSphere();let h=new Lt({uniforms:{lilyLevel:o},transparent:!0,depthWrite:!1,fog:!1,side:rt,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${vn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Wi[0]*.7).toFixed(1)}, ${Wi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),A=new _e(s,h);return A.name="lily_shade",A.renderOrder=2,A}var i3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Is=.02,Nc=new X(14,0,0),Ta={c:new X(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Lu(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let n=o;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var za=(e,o,n)=>{let t=Math.min(1,Math.max(0,(n-e)/(o-e)));return t*t*(3-2*t)};function c3(e,o={},{side:n=rt,blending:t=PA}={}){return new Lt({uniforms:{uColor:{value:new at},uColor2:{value:new at},uAlpha:{value:1},uT:{value:0},...o},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:t,fog:!1})}function _u({scene:e,camera:o,groundY:n,still:t=!1,lightTier:r=!1,wind:a=null,seed:c=Math.random()*1e9|0}){let s=Lu(c),h=(H,K)=>H+(K-H)*s(),A=0,m=new X,f=new X;function d(H,K,ae=.7){o.getWorldDirection(m),m.y=0,m.lengthSq()<1e-6&&m.set(0,0,-1),m.normalize();let ue=Math.atan2(m.x,m.z)+(s()-.5)*ae,Ae=h(H,K);return new X(o.position.x+Math.sin(ue)*Ae,0,o.position.z+Math.cos(ue)*Ae)}let u=Mu({scene:e,phone:r}),l=u.of("butterfly").map(H=>({id:H,ph:s()*10,pos:new X,vel:new X,goal:null,rest:0,h:.85,yaw:s()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),g=[],p={x0:-14,x1:38,z0:-20,z1:18},b=()=>!1;function w(H,K,ae){for(let ue=0;ue<30;ue++){let Ae=H?new X(H.x+h(-ae,ae),0,H.z+h(-ae,ae)):new X(h(p.x0,p.x1),0,h(p.z0,p.z1));if(!(H&&Math.hypot(Ae.x-H.x,Ae.z-H.z)<K)&&n(Ae.x,Ae.z)>.25&&!b(Ae.x,Ae.z))return Ae}return null}let x=!1,B=!1,y=h(15,35);function v(H){let K=l[0],ae=H?new X(H.x,0,H.z):w(d(5,8,.3),0,1.5);return ae?(K.pos.set(ae.x,n(ae.x,ae.z)+K.h,ae.z),K.goal=w(ae,1,3),B=!0,!0):!1}let i=(H,K)=>(H[0]-K[0])**2+(H[1]-K[1])**2+(H[2]-K[2])**2;function E(H,K){let ae=g.filter(ue=>ue[3]>1&&!l.some(Ae=>Ae!==H&&Ae.perch&&i(Ae.perch,ue)<.06));return ae.length?(H.perch=K||ae[Math.floor(s()*ae.length)],H.sat=0,H.stay=h(9,26),!0):!1}function C(H,K,ae,ue){let Ae=H.perch,Be=f.set(Ae[0]-H.pos.x,0,Ae[2]-H.pos.z),ye=Be.length(),Te=Ae[1]+.012;if(H.sat){H.sat+=K,H.pos.lerp(f.set(Ae[0],Te,Ae[2]),Math.min(1,K*5));let Ze=.16+1.3*za(-.1,.75,Math.sin(ae*.55)+.35*Math.sin(ae*1.9));H.open+=(Ze-H.open)*Math.min(1,K*3.2),(H.sat>H.stay||o.position.distanceToSquared(H.pos)<.12)&&(H.perch=null,H.rest=0,H.goal=w(H.pos,2,6)||w()||H.goal,H.vel.set(0,0,.6))}else{let Ze=Math.min(1.1,.25+ye*.9),gt=Math.atan2(Be.z,Be.x)+Math.min(1,ye)*(.8*Math.sin(ae*.9)+.5*Math.sin(ae*2.3));H.vel.lerp(f.set(Math.cos(gt)*Ze,0,Math.sin(gt)*Ze),Math.min(1,K*4)),ye<.25?(H.pos.x+=(Ae[0]-H.pos.x)*Math.min(1,K*3.5),H.pos.z+=(Ae[2]-H.pos.z)*Math.min(1,K*3.5)):H.pos.addScaledVector(H.vel,K);let Xe=Te+Math.min(.7,ye*.6)+.06*Math.sin(ae*3.1)*Math.min(1,ye);H.pos.y+=(Xe-H.pos.y)*Math.min(1,K*3),H.vel.lengthSq()>1e-4&&ye>.12&&(H.yaw=Math.atan2(-H.vel.x,-H.vel.z)),H.open=.22+1.02*(.5+.5*Math.sin(ae*24)),ye<.02&&Math.abs(Te-H.pos.y)<.02&&(H.sat=.001)}u.pose(H.id,H.pos.x,H.pos.y,H.pos.z,H.yaw,.03*Math.sin(ae*1.3),H.sat?.22:.1,H.open,ue)}let I=u.of(Co).map(H=>({id:H,from:null,to:null,t0:0,fly:1,hold:1,ph:s()*9,yaw:0}));function S(H){let K=H.to||g[Math.floor(s()*g.length)],ae=null;for(let ue=0;ue<14;ue++){let Ae=g[Math.floor(s()*g.length)],Be=i(Ae,K);Be>.004&&!I.some(ye=>ye.to===Ae)&&(!ae||Be<i(ae,K)&&s()<.85)&&(ae=Ae)}H.from=K,H.to=ae||K,H.t0=A,H.fly=.7+Math.sqrt(i(H.from,H.to))/.85,H.hold=h(1.2,5)}function R(){if(!g.length||t&&!T){I.forEach(H=>u.away(H.id));return}for(let H of I){(!H.to||A-H.t0>H.fly+H.hold)&&S(H);let K=Math.min(1,(A-H.t0)/H.fly),ae=za(0,1,K),ue=Math.sin(K*Math.PI),Ae=A*1.7+H.ph,Be=[0,1,2].map(Ze=>H.to[Ze]-H.from[Ze]),ye=K>=1,Te=ye?.9*Math.sin(Ae*.8):0;if(K<.85&&Be[0]*Be[0]+Be[2]*Be[2]>1e-4){let Ze=Math.atan2(-Be[0],-Be[2]);H.yaw+=Math.atan2(Math.sin(Ze-H.yaw),Math.cos(Ze-H.yaw))*.12}u.pose(H.id,H.from[0]+Be[0]*ae+.05*ue*Math.sin(Ae*3.1),H.from[1]+Be[1]*ae+.012+ue*(.07+.05*Math.sin(Ae*2.3)),H.from[2]+Be[2]*ae+.05*ue*Math.cos(Ae*2.7),H.yaw+Te,.1*ue*Math.sin(Ae*3.1),ye?.35+.08*Math.sin(Ae*4):-.12,ye?0:1)}}let T=!1;function z(H){if(x||(x=!0,l.forEach(K=>{let ae=w();ae&&(K.pos.set(ae.x,n(ae.x,ae.z)+.85,ae.z),K.goal=w(ae,2,8))})),t&&!B){l.forEach(K=>u.away(K.id));return}if(!t&&A>=y){let K=l[Math.floor(s()*l.length)],ae=w(d(4,9,.5),0,1.5);ae&&(K.goal=ae),y=A+h(30,70)}l.forEach((K,ae)=>{if(!K.goal)return;let ue=A+K.ph,Ae=!t||K===l[0]||K.stay>1e5?1:0;if(K.perch){C(K,H,ue,Ae);return}let Be=f.set(K.goal.x-K.pos.x,0,K.goal.z-K.pos.z),ye=Be.length();if(ye<.6&&(K.rest+=H,K.rest>h(.5,3))){if(g.length&&s()<.3&&E(K))return;K.goal=s()<.75?w(K.pos,2,7)||K.goal:w()||K.goal,K.rest=0}let Te=Math.atan2(Be.z,Be.x)+1.1*Math.sin(ue*.9)+.6*Math.sin(ue*2.3+ae),Ze=(ye<.6?.35:1.1)*(.75+.35*Math.sin(ue*3.1));if(K.vel.lerp(new X(Math.cos(Te)*Ze,0,Math.sin(Te)*Ze),Math.min(1,H*3)),b(K.pos.x,K.pos.z)){let Pt=w();Pt&&(K.pos.set(Pt.x,n(Pt.x,Pt.z)+K.h,Pt.z),K.goal=w(Pt,2,8)||Pt)}else b(K.pos.x+K.vel.x*H,K.pos.z+K.vel.z*H)?(K.vel.multiplyScalar(-.6),K.goal=w(K.pos,2,7)||w()||K.goal):K.pos.addScaledVector(K.vel,H);b(K.goal.x,K.goal.z)&&(K.goal=w(K.pos,2,7)||w()||K.goal);let gt=Math.sin(ue*24)*(Math.sin(ue*.7+ae)>-.55?1:.12),Xe=n(K.pos.x,K.pos.z);!(Xe>.1)&&K.goal&&(K.goal=w(K.pos,0,4)||w()),K.pos.y+=(Math.max(Xe,.02)+K.h+.3*Math.sin(ue*.8+ae)+.08*gt-K.pos.y)*Math.min(1,H*4),K.vel.lengthSq()>1e-6&&(K.yaw=Math.atan2(-K.vel.x,-K.vel.z)),K.open=.22+1.02*(.5+.5*gt),u.pose(K.id,K.pos.x,K.pos.y,K.pos.z,K.yaw,.15*Math.sin(ue*1.7),.12,K.open,Ae)})}let k=u.of(ka).map(H=>({id:H,pos:new X,yaw:0,from:new X,to:new X,t0:0,hold:0})),Q=null,D=h(8,18);function M(){o.getWorldDirection(m);let H=Fc.filter(({at:[K,ae]})=>{let ue=K-o.position.x,Ae=ae-o.position.z,Be=Math.hypot(ue,Ae);return Be>2&&Be<24&&(ue*m.x+Ae*m.z)/Be>.3});if(H.length){let{at:[K,ae]}=H[Math.floor(s()*H.length)];return new X(K,Is,ae)}for(let K=0;K<24;K++){let ae=d(3,16,1.1),ue=n(ae.x,ae.z);if(ue>-.25&&ue<.18)return ae.y=Math.max(ue,Is),ae}return null}function L(H){let K=H||M();if(!K)return!1;let ae=s()<.6?1:2;return Q={t0:A,dur:h(26,48),c:K,n:ae},k.forEach((ue,Ae)=>{ue.from.set(K.x+h(-1,1),K.y+h(.9,1.4),K.z+h(-1,1)),ue.to.copy(ue.from),ue.t0=A,ue.hold=h(.6,2),ue.pos.copy(ue.from),Ae>=ae&&u.away(ue.id)}),!0}function N(){if(!Q){!t&&A>=D&&!L()&&(D=A+10);return}let H=A-Q.t0;if(H>Q.dur){Q=null,k.forEach(K=>u.away(K.id)),D=A+h(14,40);return}k.forEach((K,ae)=>{if(ae>=Q.n)return;let ue=(A-K.t0)/.45;if(ue>=1&&A-K.t0>.45+K.hold){K.from.copy(K.pos);let Te=Q.c;K.to.set(Te.x+h(-2.2,2.2),0,Te.z+h(-2.2,2.2)),K.to.y=Math.max(n(K.to.x,K.to.z),Is)+h(.85,1.5),H>Q.dur-2&&(K.to.y+=6),K.t0=A,K.hold=h(.5,2.2)}let Ae=za(0,1,Math.min(1,ue));K.pos.lerpVectors(K.from,K.to,Ae),K.pos.y+=.02*Math.sin(A*7+ae);let Be=K.to.clone().sub(K.from);if(Be.lengthSq()>1e-6){let Te=Math.atan2(-Be.x,-Be.z);K.yaw+=Math.atan2(Math.sin(Te-K.yaw),Math.cos(Te-K.yaw))*.2}let ye=ue>0&&ue<1?Math.sin(ue*Math.PI):0;u.pose(K.id,K.pos.x,K.pos.y,K.pos.z,K.yaw,.12*Math.sin(A*2.1+ae)*(1-ye),-.3*ye,1,Math.max(0,Math.min(1,H/.8,(Q.dur-H)/.8)))})}let W=Bu({scene:e,camera:o,rand:s}),$=h(4,7),J=new Ao,re=new We,q=new X(10,Is+.4,0),Z=(H,K)=>{let ae=n(H,K);return ae===0||ae<-.2},oe=[0,1,2,3,4,5,6,7].map(H=>[7*Math.cos(H*Math.PI/4),7*Math.sin(H*Math.PI/4)]),ie=[10.75,15.08],ee=H=>Z(H.x,H.z)&&Math.hypot(H.x-ie[0],H.z-ie[1])>20&&oe.every(([K,ae])=>n(H.x+K,H.z+ae)<.05),O=H=>[0,1,2,3,4,5,6,7].some(K=>{let ae=K*Math.PI/4;return[11,16,21].some(ue=>n(H.x+Math.cos(ae)*ue,H.z+Math.sin(ae)*ue)>.05)});function Y(){for(let H=0;H<80;H++){let K=new X(h(-40,62),Is+.4,h(-38,48)),ae=K.distanceTo(o.position);if(J.containsPoint(K)&&ae>8&&ae<q.distanceTo(o.position)+4&&ee(K)&&O(K))return K}for(let H=0;H<24;H++){let K=d(12,40,.8);if(ee(K))return K}return null}function G(H){o.updateMatrixWorld(),re.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),J.setFromProjectionMatrix(re);let K=H||Y();if(!K)return!1;let ae=s()<.35?1:s()<.55?2:3,ue=[K];for(let Ae=1;Ae<ae;Ae++)ue.push(s()<.45?ue[Ae-1]:Y()||ue[Ae-1]);return W.school(ue)}let V=!1;function P(H){if(V=H,H)for(let K of[...W.fishes,...Object.values(W.parts).flat().map(ae=>ae.mesh)])K&&(K.visible=!1)}function F(H){V||(W.update(H),!W.active&&!t&&A>=$&&($=A+(G()?h(12,22):2)))}let _=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,U=Array.from({length:5},()=>{let H=c3(_),K=new _e(new or(.13,.21),H);return K.visible=!1,e.add(K),{l:K,m:H,st:null}}),ne=h(4,10);function se(H){let K=U.find(Be=>!Be.st);if(!K)return;let ae=h(0,Math.PI*2),ue=Ta.r*Math.sqrt(s()),Ae=H||new X(Ta.c.x+Math.cos(ae)*ue,h(Ta.y0,Ta.y1),Ta.c.z+Math.sin(ae)*ue);K.st={t0:A,p0:Ae.clone(),fall:h(.55,.85),sway:h(.25,.5),per:h(1.3,2.2),ph:h(0,6),spin:h(2,5),drift:new Qe(h(.15,.45),h(-.15,.15)),landed:-1},K.m.uniforms.uColor.value.set(s()<.6?"#7d9a3c":s()<.5?"#b7a640":"#a7863a"),K.l.visible=!0,K.l.position.copy(Ae)}function te(){!t&&A>=ne&&(o.position.distanceTo(Ta.c)<70&&se(),ne=A+h(6,16)),U.forEach(H=>{let K=H.st;if(!K)return;let ae=A-K.t0;if(K.landed<0){let ue=K.p0.y-K.fall*ae,Ae=K.p0.x+K.drift.x*ae+K.sway*Math.sin(ae*6.283/K.per+K.ph),Be=K.p0.z+K.drift.y*ae+K.sway*.6*Math.cos(ae*6.283/K.per+K.ph),ye=n(Ae,Be)+.03;H.l.position.set(Ae,Math.max(ue,ye),Be),H.l.rotation.set(ae*K.spin,ae*K.spin*.7+K.ph,.9*Math.sin(ae*6.283/K.per+K.ph)),ue<=ye&&(K.landed=A,H.l.rotation.set(-Math.PI/2+h(-.3,.3),0,h(0,6)))}else{let ue=(A-K.landed)/6;H.m.uniforms.uAlpha.value=1-za(.5,1,ue),ue>1&&(H.st=null,H.l.visible=!1,H.m.uniforms.uAlpha.value=1)}})}let ce=1.45;function le(){let H=[],K=[],ae=[],ue=[],Ae=[],Be=Oe=>new at(Oe),ye=Be("#f3f4f2"),Te=Be("#a4adb5"),Ze=Be("#e9bd3c"),gt=Be("#1c1c1c");function Xe(Oe,It,to,Ht){return H.push(Oe[0],Oe[1],Oe[2]),K.push(It.r,It.g,It.b),ae.push(to),ue.push(Ht[0],Ht[1],Ht[2]),H.length/3-1}function $o(Oe,It,to,Ht,Tt,mn,Qo=12,pn=10,na=0){let mi=H.length/3;for(let gn=0;gn<=pn;gn++){let nt=gn/pn*Math.PI,lo=Math.cos(nt),er=Math.sin(nt);for(let ra=0;ra<=Qo;ra++){let cs=ra/Qo*Math.PI*2,aa=er*Math.cos(cs),en=er*Math.sin(cs),tg=typeof mn=="function"?mn(aa,en,lo):mn,FA=1-na*Math.max(0,-lo);Xe([aa*Ht*FA,It+en*Tt*FA,Oe+lo*to],tg,-9,[aa/Ht,en/Tt,lo/to].map((og,vy,ng)=>og/Math.hypot(...ng)))}}for(let gn=0;gn<pn;gn++)for(let nt=0;nt<Qo;nt++){let lo=mi+gn*(Qo+1)+nt,er=lo+Qo+1;Ae.push(lo,er,lo+1,lo+1,er,er+1)}}$o(0,0,.26,.062,.06,(Oe,It)=>It>.35&&Math.abs(Oe)<.85?Te:ye,12,10,.45),$o(.265,.04,.06,.042,.045,(Oe,It,to)=>to>.2&&It>.25&&Math.abs(Oe)>.55&&Math.abs(Oe)<.85?gt:ye,8,6),$o(.345,.03,.05,.012,.016,Ze,6,5);{let Oe=H.length/3,It=[0,1,0];Xe([0,.012,-.18],ye,-9,It),Xe([-.065,.006,-.33],ye,-9,It),Xe([.065,.006,-.33],ye,-9,It),Xe([0,.006,-.315],ye,-9,It),Ae.push(Oe,Oe+1,Oe+3,Oe,Oe+3,Oe+2)}let Pt=ce/2,Eo=.36,is=Oe=>Oe<Eo?.06+.04*Oe/Eo:.1-.62*(Oe-Eo),hi=Oe=>Oe<Eo?-.12+.005*Oe/Eo:-.115-.3*(Oe-Eo);for(let Oe of[1,-1]){let It=H.length/3,to=14;for(let Ht=0;Ht<=to;Ht++){let Tt=.05+(Pt-.05)*Ht/to,mn=is(Tt),Qo=hi(Tt),pn=Math.max(0,(Tt-(Pt-.16))/.16),na=Qo+(mn-Qo)*Math.pow(pn,1.5)*.92;Xe([Oe*Tt,.03,mn],ye,Oe*Tt,[0,1,0]),Xe([Oe*Tt,.03,na],ye,Oe*Tt,[0,1,0])}for(let Ht=0;Ht<to;Ht++){let Tt=It+2*Ht;Ae.push(Tt,Tt+1,Tt+2,Tt+1,Tt+3,Tt+2)}}for(let Oe=0;Oe<Ae.length;Oe+=3){let[It,to,Ht]=[Ae[Oe],Ae[Oe+1],Ae[Oe+2]];if(ae[It]===-9)continue;let Tt=H[to*3]-H[It*3],mn=H[to*3+2]-H[It*3+2],Qo=H[Ht*3]-H[It*3],pn=H[Ht*3+2]-H[It*3+2];mn*Qo-Tt*pn<0&&(Ae[Oe+1]=Ht,Ae[Oe+2]=to)}let Zo=new et;return Zo.setAttribute("position",new $e(H,3)),Zo.setAttribute("color",new $e(K,3)),Zo.setAttribute("span",new $e(ae,1)),Zo.setAttribute("normal",new $e(ue,3)),Zo.setIndex(Ae),Zo.boundingSphere=new bo(new X,1),Zo}let pe=`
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
        vWing = 1.; vSpan = s / ${(ce/2).toFixed(3)};
        float zl = s < WRIST ? 0.06 + 0.04 * s / WRIST : 0.10 - 0.62 * (s - WRIST);
        float zt = s < WRIST ? -0.12 + 0.005 * s / WRIST : -0.115 - 0.30 * (s - WRIST);
        vChord = clamp((zl - p.z) / max(zl - zt, 0.01), 0., 1.);
      }
      vN = normalize(mat3(modelMatrix) * n);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`,ge=`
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
    }`,ve=le(),we=5,xe=new Lt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new X(.84,.24,.485).normalize()}},vertexShader:pe,fragmentShader:ge,side:rt,fog:!1}),Pe=new Po;Pe.visible=!1,e.add(Pe);let Ve=Array.from({length:we},()=>{let H=xe.clone(),K=new _e(ve,H);return K.frustumCulled=!1,Pe.add(K),{g:K,m:H,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:s()*6.28}}),Le=null,Dt=h(6,12),co=new X,Et=new X,Ee=new X,Ke=new X,Je=new X,Ye=new X,j=new We,me=new X(0,1,0),Ie=new Yt,Fe=new X(0,0,1);function De(){o.getWorldDirection(m),m.y=0,m.lengthSq()<1e-6&&m.set(0,0,-1),m.normalize();let H=Nc.clone().sub(o.position).setY(0);H.lengthSq()<1&&H.copy(m),H.normalize();let K=new X(-H.z,0,H.x),ae=Nc.clone().addScaledVector(H,h(80,110)).addScaledVector(K,h(-5,15)).setY(0),ue=s()<.35,Ae=Nc.clone().addScaledVector(K,ue?h(2,16):h(24,34)).addScaledVector(H,h(-8,8)).setY(0),Be=2+Math.floor(s()*(we-2)),ye=ae.distanceTo(Ae),Te=K.clone().multiplyScalar(.12).addScaledVector(H,-1).normalize(),Ze=h(3.4,4.4),gt=h(5,9);Le={t0:A,n:Be,from:ae,mid:Ae,L1:ye,on:Te,speed:Ze,hold:gt,h0:h(12,16),h1:h(9,13),dur:gt+3+(ye+60)/Ze},Ve.forEach((Xe,$o)=>{Xe.g.visible=$o<Be,Xe.r=h(5,10),Xe.w=(s()<.75?1:-1)*h(6.5,8.5)/Xe.r,Xe.ph=h(0,6.28),Xe.y=h(-2,2),Xe.bout=A+h(0,6),Xe.boutLen=h(1.6,3.2),Xe.off=[h(-6,6),h(-6,6)]}),Pe.visible=!0}function yt(H,K,ae){let ue=K-Le.hold,Ae=.3*K+(ue<=0?0:ue<6?Le.speed*ue*ue/12:Le.speed*(ue-3)),Be=Ae<Le.L1?Le.from.clone().lerp(Le.mid,Ae/Le.L1):Le.mid.clone().addScaledVector(Le.on,Ae-Le.L1),ye=Math.min(1,Ae/Le.L1),Te=Le.h0+(Le.h1-Le.h0)*ye*ye*(3-2*ye),Ze=H.ph+H.w*K;return ae.set(Be.x+H.off[0]+H.r*Math.cos(Ze),Te+H.y+.8*Math.sin(K*.4+H.ph),Be.z+H.off[1]+H.r*Math.sin(Ze))}function ct(){if(!Le)if(!t&&A>=Dt)De();else return;let H=A-Le.t0;if(H>Le.dur){Le=null,Pe.visible=!1,Dt=A+h(25,50);return}for(let K=0;K<Le.n;K++){let ae=Ve[K];yt(ae,H,ae.g.position),yt(ae,H-.1,co),yt(ae,H+.1,Et),Ye.subVectors(Et,co).multiplyScalar(5),Ee.copy(Et).add(co).addScaledVector(ae.g.position,-2).multiplyScalar(100),j.lookAt(Ye,Je,me),ae.g.quaternion.setFromRotationMatrix(j),Ke.setFromMatrixColumn(j,0),ae.g.quaternion.multiply(Ie.setFromAxisAngle(Fe,-Math.atan2(Ee.dot(Ke),9.8))),ae.g.scale.setScalar(Math.min(1.5,Math.max(1,ae.g.position.distanceTo(o.position)/90))),A>ae.bout+ae.boutLen&&(ae.bout=A+h(3,9),ae.boutLen=h(1.4,3));let ue=za(ae.bout,ae.bout+.3,A)*(1-za(ae.bout+ae.boutLen-.3,ae.bout+ae.boutLen,A)),Ae=(A-ae.bout)*2.6*6.283+ae.flapPh,Be=Math.sin(Ae);ae.m.uniforms.uArm.value=.13+.03*Math.sin(A*.7+K)+ue*.48*Be,ae.m.uniforms.uHand.value=-.22+ue*(.3*Math.sin(Ae-.7)-.05)}}for(let H of[u.mesh,u.wings])H.userData.soon=!0;function Ft(H){W.setRipples(H)}let At=null,ot=!1;function Bt(){let H=o.position,K=(!t||ot)&&!V&&H.x>6&&H.x<39&&H.y<9&&Math.abs(H.z)<18;if(!At&&K){let ae=Lu(361),ue=[];for(let Be=0;Be<(r?44:92);Be++){let ye=12+17*ae(),Te=15*ae()-8,Ze=n(ye,Te);Ze>.2&&ue.push(ye,Ze+.33,Te)}if(!ue.length)return;let Ae=new et;Ae.setAttribute("position",new $e(ue,3)),Ae.computeBoundingSphere(),Ae.boundingSphere.radius+=2.5,At=new xf(Ae,new Lt({uniforms:{seconds:{value:A}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),At.name="meadow_seeds",e.add(At)}At&&(At.visible=K,At.material.uniforms.seconds.value=A)}function Nt(H){u.held||(u.clock.value=A%512,z(H),R(),N(),u.show())}function eo(H){t||(A+=H),Bt(),Nt(H),F(t?0:H),te(),ct()}function fe(H,K){H==="seeds"?(ot=!0,Bt()):H==="butterflies"?v(K&&new X(...K)):H==="bees"?T=!0:H==="settle"?l.forEach((ae,ue)=>{let Ae=g.filter(Be=>Be[3]>1)[ue*9+3];Ae&&(B=!0,ae.goal=new X(...Ae),ae.pos.set(Ae[0],Ae[1]+.012,Ae[2]),ae.yaw=ue*2.1,E(ae,Ae),ae.sat=.001,ae.stay=1e6,ae.pos.y=Ae[1])}):H==="dragonflies"?L(K&&new X(...K)):H==="fish"?G(K&&new X(...K)):H==="leaf"?se(K&&new X(...K)):H==="flock"&&De()}function Ue(H){A+=H,Bt(),Nt(H),F(H),te(),ct()}return{update:eo,show:fe,step:Ue,setRipples:Ft,setQuiet:P,setKeepOut(H){b=H},setPerches(H){g=H},insects:u,get t(){return A},leap:W,parts:{flies:l,darters:k,bees:I,fish:W.fish,leaves:U,flock:Pe}}}var Fu=`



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


uniform vec3 uGustDir;
float treeGust(vec3 at,float late) {
 float along=dot(at.xz,uGustDir.xy), over=dot(at.xz,vec2(-uGustDir.y,uGustDir.x)), run=along-uGustDir.z-.22*(at.y-uTreeBase-7.)+late;
 float crest=.5+.5*sin(.571*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
 return crest*crest*(1.5-.5*crest)*smoothstep(.25,1.3,uFlutter);
}

mat3 boughRotation() {
 float g=treeGust(_broot,2.6)-.30*treeGust(_broot,5.2);
 return windRotation(uGustDir.xy,.085*g*_bmeta.y*_bmeta.z)*branchRotation(_bmeta,.55);
}
mat3 shootRotation() {
 float own=6.2832*fract(dot(_sroot,vec3(3.7,1.9,5.3))), g=treeGust(_sroot,1.1)*(1.+.24*sin(uWt*3.1+own))-.34*treeGust(_sroot,3.6);
 return windRotation(uGustDir.xy,.17*g*_smeta.y*_smeta.z)*branchRotation(_smeta,.85);
}
vec3 moveBranch(vec3 point) {
 point=_sroot+shootRotation()*(point-_sroot);
 return _broot+boughRotation()*(point-_broot);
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
`;function Ui(e,o){let[n,t]=o.transition,r=Math.max(0,Math.min(1,(e-n)/(t-n)));return e*(1-o.reduction*r*r*(3-2*r))}function l3(e,o,n){let t=n.originalGround,r=Math.max(0,Math.min(t.N-1,(e-t.x0)/t.cw-.5)),a=Math.max(0,Math.min(t.N-1,(o-t.z0)/t.ch-.5)),c=Math.min(t.N-2,Math.floor(r)),s=Math.min(t.N-2,Math.floor(a)),h=r-c,A=a-s,m=t.h[s*t.N+c],f=t.h[s*t.N+c+1],d=t.h[(s+1)*t.N+c],u=t.h[(s+1)*t.N+c+1];return(m+(f-m)*h)*(1-A)+(d+(u-d)*h)*A}function Nu(e,o,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[a,c]of Object.entries(n.offsets)){let s=e.getObjectByName(a);if(!s)throw Error("Missing grounded landmark: "+a);let h=new o.Vector3(0,c,0);if(s.parent){let A=s.parent.matrixWorld.clone().invert();h.applyMatrix3(new o.Matrix3().setFromMatrix4(A))}s.position.add(h)}e.updateMatrixWorld(!0);let t=e.getObjectByName("WEB_island");if(!t)throw Error("Missing island");let r=new o.Vector3;t.traverse(a=>{if(!a.isMesh)return;let c=a.material.name==="WEB_island_mat",s=a.matrixWorld.clone().invert(),h=a.geometry.attributes.position;for(let A=0;A<h.count;A++){if(r.fromBufferAttribute(h,A).applyMatrix4(a.matrixWorld),c)r.y=Ui(r.y,n);else{let m=l3(r.x,r.z,n);r.y+=Ui(m,n)-m}r.applyMatrix4(s),h.setXYZ(A,r.x,r.y,r.z)}h.needsUpdate=!0,c&&a.geometry.computeVertexNormals(),a.geometry.computeBoundingBox(),a.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function Hu(){let e=document.createElement("canvas");e.width=e.height=1152;let o=e.getContext("2d");o.scale(1.5,1.5);let n=366,t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(s,h,A,m,f,d){o.beginPath(),o.moveTo(s,h),o.lineTo(A,m),o.lineWidth=f,o.strokeStyle=d,o.stroke()}function a(s,h,A,m,f){let d=Math.hypot(A-s,m-h),u=(t()-.5)*f*.79;o.save(),o.translate(s,h),o.rotate(Math.atan2(m-h,A-s));let l=p=>u*4*p*(1-p),g=47+t()*24;for(let p of[-1,1]){let b=p<0?1.21:.85,w=f*(.84+.26*t()),x=v=>w*Math.pow(Math.sin(Math.PI*Math.pow(v,.86)),.74)*(1.14-.28*v);o.beginPath(),o.moveTo(0,0);for(let v=1;v<=20;v++){let i=v/20;o.lineTo(i*d,l(i)+p*x(i)*(v%2?.95+t()*.05:1))}o.quadraticCurveTo(d*.5,u*2,-1,0);let B=o.createLinearGradient(0,0,d,0),y=(v,i,E)=>"rgb("+g*b*v+","+g*b*i+","+g*b*E+")";B.addColorStop(0,y(1.34,1.96,1.05)),B.addColorStop(.56,y(1.9,2.36,1.09)),B.addColorStop(1,y(2.55,2.78,1.23)),o.fillStyle=B,o.fill(),o.save(),o.clip();for(let v=0;v<17;v++){let i=t()*.8,E=p*f*t()*.8;r(i*d,l(i)+E,(i+.25)*d,l(i+.25)+E+p*f*.4,.8+t()*5,v%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let v=1;v<5;v++){let i=v*.15;o.beginPath(),o.moveTo(i*d,l(i)),o.quadraticCurveTo((i+.073)*d,l(i)+p*x(i)*.65,(i+.26)*d,l(i+.26)+p*x(i+.26)),o.lineWidth=.93,o.strokeStyle=p>0?"#9cb85699":"#e1df8899",o.stroke()}o.restore()}o.beginPath(),o.moveTo(-1,0),o.quadraticCurveTo(d*.5,u*2,d*.88,l(.88)),o.strokeStyle="#c6ca6b",o.lineWidth=1.65,o.stroke(),o.restore()}for(let s=0;s<16;s++){o.save(),o.translate(s%4*192,Math.floor(s/4)*192);let h=(t()-.5)*29,A=s%3===0?2:3,m=f=>96+h*Math.sin((186-f)*.018);for(let f=186;f>83;f-=4)r(m(f),f,m(f-4),f-4,2.9,"#826533");for(let f=0;f<A;f++)for(let d of f%2?[1,-1]:[-1,1]){let u=f/(A-1),l=166-66*u-t()*12,g=(1-.24*u)*(.86+.22*t());a(m(l),l,96+d*84*g,l-(18+26*t()+24*u)*g,(17+7*t())*(1-.16*u))}a(m(88),88,70+t()*52,6+t()*12,17+t()*7),o.restore()}let c=new Ei(e);return c.anisotropy=2,c.flipY=!1,c.colorSpace=Io,c.userData.bled=!0,c}var uo=512,A3={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},f3=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Gu=e=>e-uo*Math.round(e/uo);function u3(e,o){let{ground:n,tones:t,knots:r,cracks:a,worn:c=0,bare:s}=A3[o],h=756,A=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,m=(u,l)=>u+(l-u)*A(),f=(u,l)=>{let g=l;for(let[p,b,w]of r){let x=Gu(u-p)/(w*3.4),B=Gu(l-b);g+=Math.sign(B||1)*w*1.05*Math.exp(-x*x)*Math.exp(-Math.abs(B)/(w*1.7))}return g},d=(u,l,g)=>{for(let p of[-uo,0,uo])for(let b of[-uo,0,uo])if(!(u.every(([w,x])=>w+p<-20||x+b<-20)||u.every(([w])=>w+p>uo+20)||u.every(([,w])=>w+b>uo+20))){e.beginPath(),u.forEach(([w,x],B)=>e.lineTo(w+p,x+b-l(B)/2));for(let w=u.length-1;w>=0;w--)e.lineTo(u[w][0]+p,u[w][1]+b+l(w)/2*g);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,uo,uo);for(let[u,l,g,p,b,w]of f3)for(let x=0;x<u;x++){let B=A()*uo,y=A()*uo,v=m(l,g),i=m(p,b),E=(A()-.5)*5,C=9;e.fillStyle=`rgba(${t[Math.floor(A()*t.length)]},${(w*m(.55,1)).toFixed(2)})`,d(Array.from({length:C+1},(I,S)=>{let R=B+(S/C-.5)*v;return[R,f(R,y+E*(S/C-.5))]}),I=>i*Math.sin(Math.PI*(.06+.88*I/C))**.6,1)}for(let u=0;u<c;u++){let l=A()*uo,g=A()*uo,p=m(40,120),b=m(3,14);for(let w=0;w<26;w++){let x=A()+A()-1,B=A()+A()-1,y=m(10,62)*(1-.5*Math.abs(B)),v=m(.5,1.7),i=l+x*p,E=g+B*b;e.fillStyle=`rgba(${s[Math.floor(A()*s.length)]},${m(.35,.8).toFixed(2)})`,d(Array.from({length:6},(C,I)=>[i+(I/5-.5)*y,E+(A()-.5)*.7]),C=>v*Math.sin(Math.PI*(.08+.84*C/5)),1)}}for(let[u,l,g]of r)for(let p=5;p>0;p--)e.fillStyle=p>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(u+p*.4,l,g*p*.22,g*p*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[u,l,g]of a){let p=0,b=26,w=Array.from({length:b+1},(B,y)=>{let v=u+(y/b-.5)*g;return A()<.34&&(p+=(A()-.5)*3.4),[v,f(v,l+p+(y/b-.5)*9)]}),x=w.map((B,y)=>Math.max(.35,Math.sin(Math.PI*y/b)*m(.8,2.5)));d(w,B=>x[B],1)}}var Hc={};function Pu(e){if(Hc[e])return Hc[e];let o=document.createElement("canvas");o.width=o.height=uo,u3(o.getContext("2d"),e);let n=Hc[e]=new Ei(o);return n.name="painted "+e,n.wrapS=n.wrapT=VA,n.colorSpace=Io,n}var Gc={full:-.095,phone:-.14},Ou=`

float crownWhole(vec3 p){
  float tower=smoothstep(11.7,12.9,p.y);
  return clamp(mix(.17*(p.x-30.7)+.06*(p.y-10.4),.24*(p.x-32.7)+.15*(p.y-13.7),tower)-.34*(1.-smoothstep(6.8,8.2,p.y)),-.70,.50);
}
vec3 paintedCrown(vec3 p,float side,float clump,float r,float fine){
  vec2 xy=vec2(p.x+.4*p.z,p.y);
  vec4 stroke=texture2D(uGardenBrush,vec2(dot(xy,vec2(.83,-.55))*.085,dot(xy,vec2(.55,.83))*.36));
  float lit=.66*clump+.18*side+crownWhole(p)-.01+.66*(stroke.r-.5)+.16*(r-.5);
  lit+=fine*(fine>0.?mix(.35,1.,smoothstep(-.62,-.12,lit)):1.);

  vec4 dab=texture2D(uGardenBrush,vec2(dot(xy,vec2(.94,.34))*.21+.37*clump,dot(xy,vec2(-.34,.94))*.33));
  float turned=smoothstep(.42,.72,dab.g+.14*(r-.5)+.10*clump),cool=(1.-smoothstep(27.2,30.4,p.x+.35*max(p.y-11.,0.)))*(1.-smoothstep(-.2,.6,side));
  vec3 belly=mix(vec3(.0125,.0165,.0065),mix(vec3(.046,.058,.022),vec3(.040,.076,.062),cool),turned);
  vec3 c=mix(belly,vec3(.092,.107,.028),smoothstep(-.52,-.08,lit));
  c=mix(c,vec3(.285,.295,.052),smoothstep(-.06,.26,lit));
  return mix(c,vec3(.505,.462,.068),smoothstep(.28,.78,lit));
}
`;var{sin:St,cos:yn,PI:Ss,min:Ms,max:Ki,abs:d3,exp:Yi,hypot:h3}=Math,Lr=Ss*2,Pc=(e,o,n)=>e+(o-e)*n,Vi=(e,o,n)=>{let t=Ms(1,Ki(0,(n-e)/(o-e)));return t*t*(3-2*t)},Oc=e=>e-Lr*Math.round(e/Lr),Wu=0,Uu=1,qi=2,bs=8,Cs=9,Wc=10,Wo=rn.log.len/2,m3=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],La={x:-.21,long:.22,wide:.56},Oo={x:-.43,a:.98,r:.044,out:.036},p3=(e,o)=>Yi(-(((e-La.x)/La.long)**4)-(o/La.wide)**4);function xn(e,o){o=Oc(o);let n=Ki(0,e),t=Ms(Wo-e,Wo+e),r=Ki(0,-yn(o)),a=p3(e,o),c=rn.log.r+.01*n+.055*n*n+.026*r*r-.01*Vi(-.35,-.72,e);for(let[h,A,m]of m3)c+=A*Vi(.2,.76,e)**1.35*Yi(-((Oc(o-h)/m)**2));c+=.011*yn(o-.8)*(1-2.1*(e/Wo)**2),c+=(1-a)*(.0048*St(3*o+1.3+e*2.1)+.0036*St(5*o-e*3.4)+.0042*St(11*o+1.8*St(e*5.1+o)+e*2.3)*(.55+.45*St(e*6.3+o*3)))-.0065*a;let s=h3((e-Oo.x)*.9,Oc(o-Oo.a)*rn.log.r)/.1;return c+=.03*Yi(-s*s),c-.009*Vi(.022,0,t)}var g3=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function qu(e,o,n){let t=n?38:8,r=n?64:16;e.id=0,e.net(t,r,(a,c)=>{let s=2*c-1,h=Wo*(n?Math.sign(s)*(1-(1-d3(s))**1.25):s),A=Ss-a*Lr;e.put(o(h,A,xn(h,A)),h,A,Wu)});for(let a of[-1,1])e.id=a<0?0:1,e.net(n?3:1,n?64:16,(c,s)=>{let h=c*Lr*a-Ss,A=xn(a*Wo,h)*s;e.put(o(a*(Wo+.003*(1-s*s)),h,A),s,h,Uu)});{let a=n?16:6,c=xn(Oo.x,Oo.a)-.04,s=new X(...o(Oo.x,Oo.a,c)),h=new X(...o(Oo.x-.03,Oo.a-.1,c+.1)).sub(s).normalize(),A=.04+Oo.out;e.id=2,e.turned(s.toArray(),h.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[A-.005,Oo.r],[A,Oo.r-.004]],Wu,a,d=>1+.05*St(3*d+1)+.03*St(5*d)),e.id=3;let[m,f]=v3(h);e.net(n?2:1,a,(d,u)=>{let l=d*Lr,g=(Oo.r-.004)*u*(1+.05*St(3*l+1)+.03*St(5*l)),p=s.clone().addScaledVector(h,A+.002*(1-u)).addScaledVector(m,yn(l)*g).addScaledVector(f,St(l)*g);e.put(p.toArray(),u,l,Uu+.5)})}n&&g3.forEach(([a,c,s,h,A],m)=>{e.id=m;let f=5,d=20,u=p=>1+.13*St(3*p+m*2.1)+.09*St(5*p+m)+.05*St(8*p+m*1.7),l=(p,b)=>{let w=b*u(p),x=Ki(-Wo+.004,Ms(Wo-.004,a+s*w*yn(p))),B=c+h*w*St(p),y=A*(1-b**2.4)*(.8+.12*St(x*61+m)+.12*St(B*15+x*23))-.004*b**4;return[x,B,y]};e.net(f,d,(p,b)=>{let[w,x,B]=l(-p*Lr,b);e.put(o(w,x,xn(w,x)+B),1-b,ao(m*7.7+p*d),qi)});let g=Math.round(20+200*s);for(let p=0;p<g;p++){let b=(p+.6*ao(p+m*31))/g*Lr,w=.72+.26*ao(p*3.1+m),[x,B,y]=l(b,w),v=xn(x,B)+y,i=.013+.014*ao(p*5.3+m*3),E=.0034+.0022*ao(p*9.1),C=new X(...o(x,B,v-.002)),I=new X(...o(x,B,v+.01)).sub(C).normalize(),S=new X(...o(x+.012*yn(b),B+.05*St(b),v)).sub(C).normalize(),R=I.clone().cross(S).normalize(),T=C.clone().addScaledVector(S,i*.78).addScaledVector(I,i*.55);T.y-=i*.3;let z=e.count;e.put(C.clone().addScaledVector(R,E).toArray(),.3,ao(p),qi+.5),e.put(C.clone().addScaledVector(R,-E).toArray(),.3,ao(p),qi+.5),e.put(T.toArray(),.95,ao(p),qi+.5),e.index.push(z,z+1,z+2)}})}var v3=e=>{let o=new X(0,0,1).addScaledVector(e,-e.z).normalize();return[o,new X().crossVectors(e,o)]};function Vu(e,o,n){for(let r=0;r<7;r++){let a=-.55+2.7*(r/6)+.2*(ao(r)-.5),c=.13+.08*ao(r*3+1),s=.15+.07*ao(r*5+2),h=[yn(a),St(a)],A=10,m=d=>{let u=o[0]+h[0]*c*d,l=o[1]+h[1]*c*d;return new X(u,n(o[0],o[1])-.01+s*(1.62*d-1.02*d*d),l)};e.id=r;let f=new X(-h[1],0,h[0]);for(let d of[-1,1])for(let u=1;u<=A;u++){let l=.1+.88*u/A,g=m(l),p=m(Ms(1,l+.085)).sub(g),b=.056*St(Ss*Ms(1,.18+.82*l))**.7+.004,w=e.count,x=g.clone().addScaledVector(f,d*b).addScaledVector(p,.9);x.y-=b*.3;let B=.5+.5*ao(u+r*11);e.put(g.toArray(),l,B*.55,Cs),e.put(g.clone().add(p).toArray(),l,B*.7,Cs),e.put(x.toArray(),l,B,Cs),d<0?e.index.push(w,w+1,w+2):e.index.push(w+1,w,w+2)}}}function Ku(e,o,n){o.forEach(([t,r,a,c,s,h],A)=>{for(let m=0;m<h;m++){let f=v=>ao(A*17.3+m*5.9+v),d=t+.05*(f(1)-.5),u=r+.05*(f(2)-.5),l=Math.atan2(c,a)+2.3*(f(3)-.5),g=s*1.3*(.5+.62*f(4)),p=g*(.22+.55*f(5)),b=.0044+.0034*f(6),w=l+1.57+.8*(f(7)-.5),x=n(d,u)-.008,B=e.count,y=(v,i,E,C)=>e.put([d+yn(l)*p*v+yn(w)*b*E*C,x+g*i,u+St(l)*p*v+St(w)*b*E*C],i,f(8),Wc);e.id=A+m;for(let[v,i,E]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let C of[-1,1])y(v,i,E,C);y(1,1-.12*f(9),0,1),e.index.push(B,B+1,B+2,B+1,B+3,B+2,B+2,B+3,B+4,B+3,B+5,B+4,B+4,B+5,B+6)}})}function Yu(e,o,n){let t=new X(-St(o.rod.az),0,yn(o.rod.az)),r=n?8:4;o.rests.forEach((a,c)=>{let s=new X(a.f,a.g+a.h,a.r),h=c?[-.055,.035]:[-.02,.03],A=a.h+.1,m=c?1:1.25,f=n?c?9:5:2,d=Array.from({length:f+1},(l,g)=>{let p=g/f,b=1-p,w=St(Ss*p)*A*.03;return[s.x+h[0]*b+w*St(p*6+c*2),s.y-.01-A*b,s.z+h[1]*b+w*yn(p*5+c)]}),u=l=>1+(n?.16*Yi(-(((l-.46)/.05)**2))+.22*Vi(.86,1,l):0);e.id=10+c,e.cord(d,l=>Pc(.0148,.0112,l)*u(l),bs,r);for(let[l,g,p]of[[-1,c?.105:.058,1],[1,c?.072:.074,1.12]]){let b=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*g],[.03+.012*g*8,g]].map(([B,y])=>{let v=s.clone().addScaledVector(t,l*B*p*m);return v.y+=y,v.toArray()});e.id=12+c*2+(l>0?1:0),e.cord(n?b:[b[0],b[2],b[4]],B=>Pc(.0104,.0064,B),bs,r);let w=new X(...b[4]),x=w.clone().sub(new X(...b[3])).normalize();n&&e.turned(w.toArray(),x.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],bs+.5,r)}if(c&&n){let g=new X(...d[5]);e.id=17,e.cord([g.toArray(),[g.x-.012,g.y+.013,g.z-.016],[g.x-.02,g.y+.03,g.z-.025]],p=>Pc(.0075,.005,p),bs,6),e.turned([g.x-.02,g.y+.03,g.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],bs+.5,6)}})}var ju=`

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
      float ragged = cwNoise(q * vec2(16., 40.) + 5.), dx = (x - (${La.x.toFixed(3)})) / ${La.long.toFixed(3)}, da = a / ${La.wide.toFixed(3)};

      float damp = smoothstep(.25, -.75, n.x) * smoothstep(-.75, .25, n.y) + .55 * smoothstep(.62, .74, abs(x)); c = mix(c, vec3(.150, .178, .048), .50 * damp * smoothstep(.40, .72, cwNoise(q * vec2(7., 13.) + 11.) + .16 * (ragged - .5)));

      float rub = 1. - smoothstep(.12, 1.25, pow(dx * dx + da * da, 1.5) + .75 * (ragged - .5) + .35 * (cwBark(q) - .8)), grain = cwNoise(q * vec2(4., 88.)); vec3 wood = mix(vec3(.330, .208, .116), vec3(.560, .395, .228), .25 + .45 * grain + .35 * smoothstep(.55, 1., n.y)); c = mix(c, wood, rub * .86);

      float beside = min(abs(x + .100), abs(x - .522)); c *= 1. - .34 * (1. - smoothstep(0., .030, beside)) * smoothstep(-.75, -.35, n.y);
      c *= 1. - .35 * smoothstep(${(Wo-.012).toFixed(3)}, ${Wo.toFixed(3)}, abs(x));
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
`;var{sin:fr,cos:Uc,tan:x3,max:Kc,min:qc,abs:Vc,hypot:y3,atan2:w3}=Math,E3=(e,o,n)=>{let t=qc(1,Kc(0,(n-e)/(o-e)));return t*t*(3-2*t)},so={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},Ju=(e,o)=>{let n=0;for(let t of[-.034,0,.034])for(let r of[-.15,0,.15])n=Kc(n,xn(e+t,o+r)-.1*Vc(t)-.012*Vc(r));return n};function Yc(e,o,n){let t=(n-.5)*2*so.half+.03*Uc(o*9),r=Vc(t),a=Math.sign(t),c=so.from+so.wide*o+.012*fr(n*5.2+o*3)*(1-.4*o),s=qc(o,1-o)<.004||qc(n,1-n)<.004?-.0055:0,h=o*6.2832,A=a>0?1.1:3.4,m=E3(.75,1.95,r),f=(.0022+.0165*m)*(.62*fr(h*3.35+A+.7*fr(h*1.3+A))+.38*fr(h*6.2+A*2+1.1*n)),d=.0046*fr(h*1.6+t*2.1)*fr(h*.9-t*1.7+1),u=.0105+.0125*m+f+d+s,l,g;if(r<=so.turn){let p=Ju(c,t)+u;l=p*fr(t),g=p*Uc(t)}else{let p=Ju(c,a*so.turn),b=(r-so.turn)*so.down;l=a*p*fr(so.turn)+a*u*(1+.5*m)+a*.05*b*b,g=p*Uc(so.turn)-b;let w=w3(l,g),x=xn(c,w)+.005+Kc(0,u*.5),B=y3(l,g);B<x&&(l*=x/B,g>0&&(g*=x/B))}return he(l,g+e.axisY+c*x3(e.pitch),c)}var B3=he(.8,.55,.24).normalize(),Xu=e=>{let o=e.dot(B3)*.5+.5;return .56+.78*o*o*(3-2*o)},{sin:ho,cos:_o,PI:$u}=Math,jc=24,I3=5.5/jc;function b3({net:e,log:o}){let n=he(_o(e.up),ho(e.up),0),t=he(0,ho(o.pitch),_o(o.pitch));t.addScaledVector(n,-t.dot(n)).normalize();let r=he(e.butt.f,e.butt.y,e.butt.r),a=s=>r.clone().addScaledVector(n,s),c=e.hoop*.5;return{axis:n,across:t,normal:n.clone().cross(t),on:a,r:c,center:a(e.handle+c)}}var C3=.33;function Qs({axis:e,across:o,center:n,r:t},r,a){a=Math.max(0,a);let c=he(e.x,0,e.z).normalize(),s=Math.min(1,a*1.25),h=e.clone().lerp(c,s*s*(3-2*s)),A=t*(1-.1*a)*Math.sqrt(1-.972*a**3.2),m=n.clone().addScaledVector(h,A*_o(r)).addScaledVector(o,A*ho(r));return m.y-=C3*a**.92+.01*ho(3*r+1)*a,m}function Zu(e,o){let n=b3(o),{axis:t,across:r,normal:a,on:c,r:s,center:h}=n,{handle:A}=o.net,m=[.31,.56,.83],f=g=>.0065*ho($u*g)*ho(3.1*g+.6),d=g=>{let p=ho(g*127.1)*43758.5453;return p-Math.floor(p)};e.grid(10,21,(g,p)=>{let b=lt*g,w=Math.round(g*10)%10,x=m.reduce((E,C,I)=>E+.0032*Math.exp(-(((p-C)/.03)**2))*(.45+.55*_o(b-I*2.2)),0),B=.0162-.0038*p+x,y=c((A+.02)*p).addScaledVector(r,B*_o(b)+f(p)).addScaledVector(a,B*ho(b)),v=.5*d(w*7.3)+.3*d(w*3.1+Math.floor(p*5+w*.37))+.2*d(w+Math.floor(p*13)*1.7),i=m.reduce((E,C,I)=>E+Math.exp(-(((p-C)/.022)**2))*Math.max(0,_o(b-I*2.2))**3,0);e.point(y,11039807,(.74+.46*v)*(1-.52*Math.min(1,i))*(.86+.16*Math.min(1,Math.abs(p-.42)*3))*Xu(r.clone().multiplyScalar(_o(b)).addScaledVector(a,ho(b))))}),e.tube(c(-.004),c(.225),.0205,.019,6241831,12),e.tube(c(-.01),c(.004),.017,.0215,12159566,12);for(let g=0;g<5;g++)e.tube(c(.226+g*.0052),c(.2312+g*.0052),.0198,.0198,g%2?13214052:14333564,10,!1);for(let g of[-1,1])e.tube(c(A-.125).addScaledVector(r,g*.012),c(A+.012).addScaledVector(r,g*.026),.0085,.0115,11040069,8);for(let g=0;g<9;g++)e.tube(c(A-.108+g*.006),c(A-.1022+g*.006),.0225,.0228,g%2?13214052:14663044,10,!1);e.grid(48,8,(g,p)=>{let b=lt*p,w=-lt*g,x=s+.0125*_o(w),B=h.clone().addScaledVector(t,x*_o(b)).addScaledVector(r,x*ho(b)).addScaledVector(a,.0125*ho(w)),y=.5+.5*ho(w*2+.7),v=d(Math.round(g*8)*5.1+Math.floor(p*9+g*3));e.point(B,11369029,(.76+.22*y+.2*v)*Xu(t.clone().multiplyScalar(_o(w)*_o(b)).addScaledVector(r,_o(w)*ho(b)).addScaledVector(a,ho(w))))});let u=12;for(let g of[-1,1])for(let p=0;p<jc;p++)e.grid(u,1,(b,w,x,B)=>{let y=lt*(p/jc+g*I3*w),v=Qs(n,y,w),i=Qs(n,y+g*.04,Math.min(1,w+.02)).sub(Qs(n,y,w-.02)).normalize(),E=he(v.x-h.x,.15,v.z-h.z).normalize(),C=i.clone().cross(E).normalize();v.addScaledVector(C,(b-.5)*.0044).addScaledVector(E,g*.001),B===0&&v.lerp(h.clone().addScaledVector(t,s*_o(y)).addScaledVector(r,s*ho(y)),.8),e.point(v,g>0?13216626:11242071,1-.34*w)},p%2?!1:[1,5]);let l=Qs(n,0,1).add(Qs(n,$u,1)).multiplyScalar(.5);e.blob(l.x,l.y+.004,l.z,.046,.008,.046,11769184,0,8)}var{sin:So,cos:sn}=Math,Rs=-.23,ed=11102266,_r=13933150,S3=6109732,Fn=14265176,M3=7027234;function td(e,o,n,t){let r=o.yaw+.27,a=o.f+.012,c=o.r-.095,s=n(a,c),h=(l,g,p)=>{let b=l*sn(r)-p*So(r),w=l*So(r)+p*sn(r);return he(a+b,s+g+b*Math.tan(o.tiltF)+w*Math.tan(o.tiltR),c+w)},A=(l,g)=>{let p=e.mark().vertex;g();for(let b=p;b<e.mark().vertex;b++)t[b]=[-1,l]},m=0;function f(l,g,p,b,w,x,B,{tilt:y=0,coat:v=null,far:i=!0}={}){let E=[],C=[b,w,x],I=C.indexOf(Math.max(b,w,x));v===null&&m++;for(let S of[-.5,.5])for(let R of[-.5,.5])for(let T of[-.5,.5])E.push(h(l+S*b*sn(y)-R*w*So(y),g+R*w*sn(y)+S*b*So(y),p+T*x));for(let[S,R,T,z,k]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[S,R,T,z].map(Q=>{let D=e.point(E[Q],B,k),M=[Q&4?.5:-.5,Q&2?.5:-.5,Q&1?.5:-.5].map((L,N)=>L*C[N]);return t[D]=v===null?[M[I]-20-m*.37%5,M[0]+M[1]+M[2]-M[I]+m*.119]:[-1,v],D}),i)}let d=(l,g)=>[.176-So(Rs)*l+sn(Rs)*g,.216+sn(Rs)*l+So(Rs)*g],u=(l,g,p,b,w,x,B,y)=>f(...d(l,g),p,w,b,x,B,{tilt:Rs,...y});f(0,.012,0,.3,.02,.508,S3),f(0,.15,0,.284,.01,.49,8015665);for(let l of[-1,1]){for(let g=0;g<2;g++)f(.151*l,.054+g*.1075,0,.02,.1055,.506,[10247989,ed][g]);f(0,.1075,.256*l,.29,.213,.02,10641976),f(.151*l,.2195,0,.027,.011,.536,_r),f(0,.2195,.2565*l,.276,.011,.024,_r);for(let g of[-1,1])for(let p=0;p<6;p++){let b=.0205+p*.0352;p%2?f(.1555*g,b,.2565*l,.0125,.0335,.0205,8145963,{far:!1}):f(.151*g,b,.261*l,.0208,.0335,.0125,8868911,{far:!1})}for(let g of[-1,1])A(2,()=>{f(.147*g,.0195,.2675*l,.034,.037,.003,Fn,{coat:2,far:!1}),f(.1625*g,.0195,.252*l,.003,.037,.034,Fn,{coat:2,far:!1})});f(.1625,.196,.165*l,.003,.036,.052,Fn,{coat:2,far:!1}),A(2,()=>e.tube(h(.1665,.2205,.165*l-.028),h(.1665,.2205,.165*l+.028),.0062,.0062,Fn,8))}u(.15,0,0,.262,.014,.492,ed);for(let l of[-1,1]){u(.15,0,.2555*l,.3,.03,.025,_r);for(let g of[.014,.286])u(g,.0165,.2505*l,.034,.003,.039,Fn,{coat:2,far:!1})}u(.0115,0,0,.023,.03,.488,_r),u(.2885,0,0,.023,.03,.488,_r),A(3,()=>e.grid(12,6,(l,g)=>{let p=-l*lt,b=(g-.5)*.172,w=.0105+.03*So(Math.PI*g)**.55,x=.0062+.003*So(Math.PI*g)**2,[B,y]=d(.158+1.5*x*sn(p),w+x*So(p));e.point(h(B,y,b),M3,.92+.22*So(p))}));for(let l of[-1,1])u(.158,.01,.086*l,.03,.006,.024,Fn,{coat:2,far:!1});f(-.163,.186,0,.004,.046,.04,Fn,{coat:2}),A(2,()=>{e.tube(h(-.166,.176,0),h(-.173,.176,0),.0072,.006,Fn,8)}),u(.3,-.006,0,.026,.004,.034,Fn,{coat:2,far:!1}),f(-.012,.186,.018,.276,.062,.01,_r),f(-.02,.18,.136,.01,.05,.226,_r);for(let[l,g,p,b]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let w=e.mark().vertex;e.grid(9,14,(x,B,y,v)=>{let[i,E]=[[1e-4,.156],[.054,.156],[.055,.164],[.046,.172],[.044,.214],[.046,.236],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][v],C=-x*lt;e.point(h(l+i*sn(C),E,g+i*So(C)),v===3||v===4||v===5?p:v===9?3810327:b,.94+.1*sn(C))}),e.tube(h(l+.046,.18,g),h(l+.066,.16,g+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([l,g],p)=>{let b=p===2?.03:.034,w=p===2?1.12:.92,x=[[.0012,0,9398850],[.004,.002,9398850],[.0045,.05,9398850],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.098,16181448],[.0238,.101,g],[.0205,.12,g],[.011,.134,g],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],B=e.mark().vertex;e.grid(x.length-1,10,(y,v,i,E)=>{let[C,I,S]=x[E],R=-y*lt;e.point(h(l+w*C*sn(R),.158+.0238*w+w*C*So(R),b+w*I+.012),S,.96+.06*So(R))});for(let y=B;y<e.mark().vertex;y++)t[y]=[-1,3]}),u(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([l,g,p,b],w)=>{let x=(B,y,v)=>{let[i,E]=d(g+B,-.0112-y);return h(i,E,l+v)};e.tube(x(-.017,.004,0),x(.016,.006,.002),.0032,.006,p,5,!1);for(let B=0;B<5;B++){let y=-.9+B*.45,v=e.point(x(.01,.004,0),b,.82);e.point(x(.012-.036*sn(y),.013+.005*(B%2),.038*So(y)),b,1.12),e.point(x(.002,.006,.012*(B<2?-1:1)),b,.95),e.face(v,v+1,v+2,void 0,!1)}})}var Q3=`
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
`,vt={f:-1.21,r:-.865,halfF:.568,halfR:.824},R3={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},k3=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],Jc=.235,Fr=.0135;function nd(e,o,n,t){let r=hs({lod:!0}),{sin:a,cos:c,hypot:s,min:h,max:A,exp:m,PI:f}=Math,d=[],u=(P,F,_,U)=>{let ne=r.grid(P,F,_,U);return d.push([ne,P,F]),ne},l=(P,F)=>o(e.x+P,e.z+F),{hat:g,mug:p,kettle:b,book:w}=R3,x=(P,F,_)=>{let U=h(1,A(0,(_-P)/(F-P)));return U*U*(3-2*U)},B=[n.kit.f+.012,n.kit.r-.095],y=n.kit.yaw+.27,v=(P,F)=>{let _=0;for(let[ce,le,pe]of[g,p,b,w])_=A(_,1-x(pe,pe+.1,s(P-ce,F-le)));let U=P-B[0],ne=F-B[1],se=U*c(y)+ne*a(y),te=ne*c(y)-U*a(y);return A(_,1-x(0,.09,s(A(0,Math.abs(se)-.165),A(0,Math.abs(te)-.27))))},i=(P,F)=>{let _=1-v(P,F),U=h(vt.halfF-Math.abs(P-vt.f),vt.halfR-Math.abs(F-vt.r)),ne=.0205+.0022*a(11*P+7*F)+.0016*a(17*F-9*P);for(let[se,te,ce,le,pe,ge]of k3){let ve=ce-se,we=le-te,xe=s(ve,we),Pe=((P-se)*ve+(F-te)*we)/(xe*xe),Ve=((P-se)*we-(F-te)*ve)/xe+.018*a(Pe*5+se*9);Pe>-.15&&Pe<1.15&&(ne+=_*pe*m(-Ve*Ve/(ge*ge*(Ve>0?.6:1.5)))*a(f*h(1,A(0,(Pe+.15)/1.3)))**.8)}return l(P,F)+ne-.0095*(1-x(0,.055,U))};function E(P,F){let _=vt.f+vt.halfF*(2*F-1)+.03*(2*P-1)+.014*a(P*13+F*4),U=vt.r+vt.halfR*(2*P-1)-.03*(2*F-1)+.012*a(17*F+P*3),ne=0,se=(Jc-2*vt.halfF*(1-F)-2*vt.halfR*(1-P))/Math.SQRT2;if(se>0){let te=h(f,se/Fr),ce=Fr*a(te)-A(0,se-f*Fr),le=se-ce;ne=Fr*(1-c(te))+.006*x(f*Fr,.11,se),_-=le/Math.SQRT2,U-=le/Math.SQRT2}return he(_,i(_,U)+ne,U)}let C=[],I=(P,F)=>{let _=r.mark().vertex;F();for(let U=_;U<r.mark().vertex;U++)C[U]=[-1,P]};r.grid(28,40,(P,F)=>{C[r.point(E(P,F),16048049,.97+.03*a(9*P+F*7))]=[P,F]});for(let P of[0,1])for(let F=0;F<49;F++){let _=(F+.5)/49,U=.026+.007*a(F*17);r.grid(2,1,(ne,se)=>{let te=E(_+(ne-.5)*.0085*(1-.45*se)+.004*a(F*5)*se,P+(2*P-1)*U*se);te.y-=.007*se,r.point(te,F%3?14796439:12878945,1-.23*se)})}let S=[0,.012],R=[0,.007];for(let P=1;P<30;P++)S.push(.012+.976*P/30);S.push(.988,1);for(let P=1;P<28;P++)R.push(.007+.986*P/28);R.push(.993,1),r.grid(R.length-1,S.length-1,(P,F,_,U)=>{let ne=Yc(n.log,S[_],R[U]);C[r.point(ne,16777215,1)]=[S[_]-3,R[U]]});for(let P of[0,1])for(let F=0;F<31;F++){let _=Yc(n.log,.012+.976*(F+.5)/31,P),U=P?1:-1;r.grid(1,2,(ne,se)=>{let te=_.clone(),ce=ne*lt;te.x+=U*(.003+.006*se*a(F*7))+.0062*(1-.25*se)*c(ce),te.y+=.004-se*(.05+.008*a(F*5)),te.z+=.0072*(1-.25*se)*a(ce)+.008*a(F*3)*se,r.point(te,F%4?15521448:6263440,1.04-.2*se)})}let[T,z]=g,k=i(T,z),Q=(l(T+.18,z)-l(T-.18,z))/.36,D=(l(T,z+.18)-l(T,z-.18))/.36;function M(P,F,_){let U=F*c(P),ne=F*1.065*a(P);return he(T+U,k+_+U*Q+ne*D,z+ne)}u(16,40,(P,F,_,U)=>{let ne=lt*P,se=.233*F*(1+.029*a(3*ne)+.016*c(5*ne)),te=.01+F*F*(.022+.019*a(2*ne+.6)+.017*a(ne*3));r.point(M(ne,se,te),U===16?13080658:15779444,(U%2?.92:1)*(.88+.06*a(11*ne)+.13*F)*(1-.24*x(.8,.52,F)*x(.44,.52,F))),C[r.mark().vertex-1]=[.233*F-9,1.2*P]});let L=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],N=0;u(L.length-1,36,(P,F,_,U)=>{let[ne,se]=L[U],te=-lt*P;!_&&U&&(N+=s(ne-L[U-1][0],se-L[U-1][1]));let ce=r.point(M(te,ne*(1+.027*a(3*te)),se+.003*c(2*te)),U===1||U===2?9913399:15251816,.89+.085*a(te*19)+.08*c(te*5)+.1*F);U>2&&(C[ce]=[N-8.7,1.2*P])});for(let P of[-1,1])r.grid(7,2,(F,_)=>{let U=2.53+P*_*.42;r.point(M(U,.117+.021*(F-.5)+.062*_,.061-.017*_+.009*a(5*_)),11227201,.9+.17*a(_*4))});let[W,$]=p,J=i(W,$)-.002,re=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];I(1,()=>{u(re.length-1,28,(P,F,_,U)=>{let[ne,se]=re[U],te=-lt*P;r.point(he(W+ne*c(te),J+se,$+ne*a(te)),U>=11?9061660:U>=5&&U<=8?3431268:16773072,U<9?.96+.08*c(te)+.04*a(te):U<11?.7:.78+.16*c(te))}),u(12,8,(P,F)=>{let _=F*3.5-.18,U=-P*lt,ne=.034+.0075*c(U);r.point(he(W+.0075*1.45*a(U),J+.058+ne*c(_),$+.054+ne*a(_)),16771013,.94+.08*c(U))})}),T3(r,w,i,C),Zu(r,n),td(r,n.kit,i,C),I(1,()=>z3(r,u,b[0],i(b[0],b[1])-.002,b[1]));let q=r.finish("Tea on the fishing bank"),Z=q.geometry.attributes.normal,oe=new X,ie=new X;for(let[P,F,_]of d)for(let U=0;U<=F;U++){let ne=P+U*(_+1),se=ne+_;oe.fromBufferAttribute(Z,ne).add(ie.fromBufferAttribute(Z,se)).normalize(),Z.setXYZ(ne,oe.x,oe.y,oe.z),Z.setXYZ(se,oe.x,oe.y,oe.z)}q.position.set(e.x,0,e.z),q.castShadow=!0;let ee=new Float32Array(q.geometry.attributes.position.count*2).fill(-1);C.forEach((P,F)=>ee.set(P,2*F)),q.geometry.setAttribute("blanket",new Se(ee,2));let O=q.material;t(O);let Y=O.onBeforeCompile,G=O.customProgramCacheKey.bind(O),V=(P,F,_)=>`near_=max(near_,1.-smoothstep(0.,${_.toFixed(3)},length(vBankAt-vec2(${P[0].toFixed(3)},${P[1].toFixed(3)}))-${F.toFixed(3)}));`;return O.onBeforeCompile=(P,F)=>{Y.call(O,P,F),P.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+P.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),P.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+Q3+D3+P.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 thread=vBlanket*vec2(8.,5.5);
      float blur=max(.016,length(fwidth(thread))*.37);
      if(vBlanket.x>=0.){
        vec2 k=abs(fract(thread)-.5), in_=min(vBlanket,1.-vBlanket)*vec2(${(2*vt.halfR).toFixed(3)},${(2*vt.halfF).toFixed(3)});
        vec2 band=1.-smoothstep(.155-blur,.155+blur,k);
        vec2 pin=1.-smoothstep(.014,.014+blur,abs(k-.253));
        vec3 dye=vec3(.85,.324,.248);
        vec3 weave=mix(vec3(1.),dye,.87*band.x)*mix(vec3(1.),dye,.87*band.y);
        weave*=1.-.43*max(pin.x,pin.y);
        diffuseColor.rgb*=mix(weave,vec3(.85,.60,.54),smoothstep(.09,.42,blur));

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*vt.halfF).toFixed(3)},${(2*vt.halfR).toFixed(3)}); float crease=${Jc.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(Fr*1.6*Math.SQRT2).toFixed(4)},${(Fr*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(Jc-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${V(g,.205,.085)} ${V(p,.05,.05)} ${V(b,.1,.085)}
        { vec2 q=vBankAt-vec2(${B.map(_=>_.toFixed(3)).join(",")}); q=vec2((${c(y).toFixed(4)})*q.x+(${a(y).toFixed(4)})*q.y,(${c(y).toFixed(4)})*q.y-(${a(y).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${w[0].toFixed(3)},${w[1].toFixed(3)}); q=vec2((${c(_a).toFixed(4)})*q.x+(${a(_a).toFixed(4)})*q.y,(${c(_a).toFixed(4)})*q.y-(${a(_a).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},O.customProgramCacheKey=()=>G()+"-blanket",q}var od=(2*so.half-2*so.turn)*so.down+2*so.turn*.262,D3=`

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));
  vec3 c=base*(1.+.52*broad+.30*dab+.26*hair); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${so.wide.toFixed(2)},${od.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${od.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${so.wide.toFixed(2)}-m.x);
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
`,_a=.62;function T3(e,[o,n],t,r){let{sin:a,cos:c}=Math,s=c(_a),h=a(_a),A=(d,u,l)=>{let g=o+d*s-l*h,p=n+d*h+l*s;return he(g,t(o,n)+u,p)},m=(d,u)=>{let l=Math.abs(d);return[.08*d*(1-.03*l),u+.034*(1-l**1.7)-.004*l]},f=e.mark().vertex;e.grid(1,12,(d,u)=>{let[l,g]=m(2*d-1,.01);e.point(A(l,g,(u-.5)*.205),Math.abs(d-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*d-1)))});for(let d of[-1,1])e.grid(1,12,(u,l)=>{let[g,p]=m(d*(2*u-1),.01-.0032*l);e.point(A(g,p,d*.1025),5003312,.85)}),e.grid(1,12,(u,l)=>{let[g,p]=m(.94*d*(2*u-1),.0068-.0062*l);e.point(A(g,Math.max(8e-4,p-.012*l*(1-(2*u-1)**2)),d*.0985),15917757,1-.22*l)}),e.grid(1,1,(u,l)=>{let g=d*(.36+.3*u),[p,b]=m(g,.0106);e.point(A(p,b,d*(l-.5)*.12),14267754,1)});for(let d=f;d<e.mark().vertex;d++)r[d]=[-1,0];e.grid(5,1,(d,u)=>e.point(A(.01+(d-.5)*.007+.02*u*u,.014*(1-u)+.002,.1+.055*u),11026479,1.05-.2*u))}function z3(e,o,n,t,r){let{sin:a,cos:c}=Math,s=15785138,h=3693920,A=7619623,m=[[1e-4,.002,h],[.09,0,h],[.112,.006,h],[.117,.011,h],[.1235,.018,s],[.133,.04,s],[.139,.074,s],[.139,.107,s],[.1345,.142,s],[.124,.172,s],[.108,.191,s],[.099,.1965,s],[.1025,.2,h],[.1035,.205,h],[.1005,.21,h],[.09,.217,s],[.062,.229,s],[.03,.2345,s],[0,.235,s]];o(m.length-1,32,(f,d,u,l)=>{let[g,p,b]=m[l],w=-f*lt;e.point(he(n+g*c(w),t+p,r+g*a(w)),b,.97+.06*c(w)+.03*a(2*w))}),e.tube(he(n,t+.228,r),he(n,t+.256,r),.015,.019,A),e.blob(n,t+.261,r,.035,.015,.035,A),o(12,12,(f,d)=>{let u=f*lt,l=.052-.032*d+.006*d**12;e.point(he(n-.091-.144*d+.69*l*a(u),t+.073+.13*d-.021*a(lt*d)+.73*l*a(u),r+l*c(u)),d>.95?h:s,.98+.04*a(u))}),e.tube(he(n-.235,t+.203,r),he(n-.237,t+.205,r),.019,.019,3944484),o(28,8,(f,d)=>{let u=Math.PI*d,l=-lt*f,g=d>.33&&d<.67,p=g?.0155:.0055;e.point(he(n+c(l)*p,t+.15+(.209+p*a(l))*a(u),r+(.132+p*a(l))*c(u)),g?A:h,.95+.12*a(l))});for(let f of[-1,1])e.tube(he(n,t+.15,r+f*.131),he(n,t+.15,r+f*.143),.0115,.0095,h,8,!1)}var{sin:Ut,cos:io,PI:Uo,min:Ji,max:el,abs:Xc}=Math,wn=Uo*2,ur=(e,o,n)=>new X(e,o,n),Xi=(e,o,n)=>e+(o-e)*n,ji=3,$c=4,L3=5,rd=6,Zc=7,tl={r:.24,rim:.375,lid:.05,stakes:28,rows:29},dr=e=>{let o=e/tl.rim;return Xi(.176,.214,o)+.064*Ut(Uo*Ji(1,o**.8))**.9-.006};function _3(e){let o=[],n=(h,A)=>{let m=0;for(let f=1.2;f<2.2;f+=.1)m=el(m,xn(h,A*f)*Ut(f));return A*m};for(let[h,A,m,f]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])o.push([n(h,A),h,A,.5*(ao(h*9)-.5),m,f]);for(let[h,A]of[[-.15,.13],[.02,.09],[.15,.12]])o.push([h,Wo+.03,.2,1,A,6]);let{f:t,r,halfF:a,halfR:c}=vt,s=.022;for(let[h,A,m]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])o.push(A===0?[t-a-s,r+h*c,1,.2,m,7]:A===1?[t+h*a,r-c-s,.2,1,m,7]:[t+h*a,r+c+s,.1,-1,m,6]);for(let[h,A]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])o.push([e.creel.f+.205*io(h),e.creel.r+.205*Ut(h),io(h),Ut(h),A,7]);return o}function F3(e,o=()=>e.creel.y){let n=ua(),t=e.log.pitch,r=ur(0,Ut(t),io(t)),a=ur(0,io(t),-Ut(t)),c=ur(0,e.log.axisY,0),s=(v,i,E)=>{let C=c.clone().addScaledVector(r,v).addScaledVector(a,E*io(i));return C.x+=E*Ut(i),[C.x,C.y,C.z]},h=e.creel,A=ur(io(h.yaw),Math.tan(h.tiltF),Ut(h.yaw)).normalize(),m=ur(-Ut(h.yaw),Math.tan(h.tiltR),io(h.yaw)).normalize(),f=m.clone().cross(A).normalize(),d=A.clone().cross(f).normalize(),u=d.clone().cross(f),l=(v,i,E)=>{let C=ur(h.f,h.y,h.r).addScaledVector(d,i*io(v)).addScaledVector(f,E).addScaledVector(u,i*Ut(v));return[C.x,C.y,C.z]},g=Math.atan2(-u.x*.85-u.z*-.3,-d.x*.85-d.z*-.3),p=v=>{qu(n,s,v),v&&(Vu(n,[.265,-.61],o),Ku(n,_3(e),o)),Yu(n,e,v);let{rim:i,stakes:E,rows:C}=tl;n.id=0,n.net(v?6:3,v?28:12,(S,R)=>{let T=Xi(.004,i,R);n.put(l(-S*wn,dr(T)-.0085,T),S,R,v?L3:ji+.5)});let I=S=>i+.01+tl.lid*(1-(S/.222)**2);if(!v)n.net(3,12,(S,R)=>{let T=.226*(1-R);n.put(l(-S*wn,T,I(T)),S,R,ji+.5)});else{let S=(i-.016)/C,R=2,T=2,z=(D,M,L,N,W,$)=>{n.id=D,n.net(R,N,(J,re)=>{let q=J*wn,Z=io(Uo*(E*J+D)),oe=(re-.5)*Uo,[ie,ee,O,Y]=L,G=$*Z;n.put(l(-q,ie(ee)+(O?G+.0052*io(oe):W*Ut(oe)*.5),ee+(O?Ut(oe)*W*.56:0)+(O?0:G+.005*io(oe))),J*ie(ee)*wn,re,ji+.49*(.5+.5*Z))})};for(let D=0;D<C;D++)z(D,0,[dr,.01+S*(D+.5),1,0],E*T,S,.0042);for(let D=0;D<E;D++){let M=-D/E*wn;n.id=D,n.cord(Array.from({length:6},(L,N)=>{let W=.004+(i-.004)*N/5;return l(M,dr(W),W)}),.004,$c,4)}for(let[D,M,L,N]of[[dr(i)-.001,i+.001,.0068,15],[.224,i+.014,.0056,14]])for(let W=0;W<3;W++)n.id=40+W,n.cord(Array.from({length:57},($,J)=>{let re=J/56*wn,q=re*N+W*wn/3;return l(-re,D+L*.72*io(q),M+L*.72*Ut(q))}),L*.78,$c,3);for(let D=0;D<12;D++){let M=.216-D*.0172;n.id=60+D,n.net(2,E*T,(L,N)=>{let W=L*wn,$=io(Uo*(E*L+D)),J=(N-.5)*Uo,re=el(.002,M+Ut(J)*.0098);n.put(l(W,re,I(M)+.0034*$*Ji(1,M/.06)+.0046*io(J)+(M-re)*.3),L*M*wn,N,ji+.49*(.5+.5*$))})}for(let D=0;D<2;D++)n.id=80+D,n.cord(Array.from({length:33},(M,L)=>{let N=L/32,W=.01+.056*Ut(Uo*N)**.62,$=(N-.5)*.17,J=N*26+D*Uo,re=g+Uo/2,q=.0052*io(J),Z=I(Xc($))-.008+W+.0052*Ut(J);return l(re+Math.atan2(q,$),Math.hypot($,q),Z)}),.0052,$c,5);let k=(D,M,L,N)=>{n.id=N;let W=D.length-1,$=0,J=D.map(re=>ur(...re));n.net(W,5,(re,q,Z,oe)=>{let ie=J[Ji(W,oe+1)].clone().sub(J[el(0,oe-1)]).normalize(),ee=ur(h.f,h.y+.2,h.r),O=J[oe].clone().sub(ee);O.addScaledVector(ie,-O.dot(ie)).normalize();let Y=ie.clone().cross(O);!Z&&oe&&($+=J[oe].distanceTo(J[oe-1]));let[G,V]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][Z],P=J[oe].clone().addScaledVector(Y,G*M).addScaledVector(O,V);n.put([P.x,P.y,P.z],$,G,L)})},Q=[];for(let D=0;D<=26;D++){let M=Xi(-.222,.222,D/26);Q.push(l(M<0?g+Uo:g,Xc(M),I(Xc(M))+.0105))}for(let D of[-.017,0,.02,.045,.073,.099,.121]){let M=i-D;Q.push(l(g,dr(Ji(M,i))+(D<.005?.015:.0118)+(D>.11?.003:0),M))}k(Q,.0135,rd,0);{let D=i-.063,M=dr(D)+.015,L=.0205/M,N=[[-L,-.0125],[L,-.0125],[L,.0125],[-L,.0125],[-L,-.0125]];n.id=0,n.cord(N.map(([W,$])=>l(g+W,M,D+$)),.0021,Zc,6),n.cord([[-L*.1,.0125],[0,0],[L*.05,-.014]].map(([W,$])=>l(g+W,M+.0022,D+$)),.0014,Zc,5)}k(Array.from({length:41},(D,M)=>{let L=M/40,N=g+Xi(-1.62,1.5,L),W=i-.017-.225*Ut(Uo*L)**.75-.018*L;return l(N,dr(W)+.011+.006*Ut(Uo*L),W)}),.0125,rd,1);for(let[D,M]of[[g-1.62,i-.017],[g+1.5,i-.035]])n.id=1,n.cord(Array.from({length:17},(L,N)=>{let W=N/16*wn;return l(D+io(W)*.0165/.22,dr(M)+.0125,M+Ut(W)*.0165)}),.0023,Zc,6)}};p(!0);let b=n.index.length;p(!1);let w=n.mesh("","",null,"","").geometry,x=w.attributes.made,B=w.attributes.normal;for(let v=0;v<x.count;v++)x.getZ(v)>=Cs&&B.setXYZ(v,.46,.8,.39);let y=w.index.array;return{geometry:w,near:new Se(y.slice(0,b),1),far:new Se(y.slice(b),1)}}var N3=` if (made.z > ${Wc-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function ad(e,o,n,t,r={value:0}){let{geometry:a,near:c,far:s}=F3(o,t),h=new Qt({side:rt,fog:!0});a.setIndex(c),h.name="log-and-creel",n(h);let A=h.onBeforeCompile,m=h.customProgramCacheKey.bind(h);h.onBeforeCompile=(d,u)=>{A.call(h,d,u),d.uniforms.uTuftTime=r,d.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+N3+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),d.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+H3+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},h.customProgramCacheKey=()=>m()+"|log-and-creel";let f=new _e(a,h);return f.name="The log and the creel",f.position.set(e.x,0,e.z),f.castShadow=!0,f.receiveShadow=!1,f.userData.lod={near:c,far:s,on:"near"},f}var H3=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${ju}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var G3=e=>.8*Math.min(1,5/Math.max(e,.1)),st={x:42.45,z:-12.6},En={x0:st.x-4.5,x1:st.x+9.5,z0:st.z-12,z1:st.z+12},$i=rn.log.len/2,oo={f:.42,r:.32,w:.28},Fa={f:2.6,r:.15,w:.45},ks=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,P3=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${st.x.toFixed(3)}, ${st.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-$i).toFixed(3)}), vec2(0.0, ${$i.toFixed(3)})) - ${(rn.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${ks(Rn.creel)}), dKit = length(q - ${ks(Rn.kit)});
  float dPath = stationSeg(q, vec2(${oo.f}, 0.0), vec2(${Fa.f}, ${Fa.r})) - ${Fa.w};
  vec2 rug = abs(q - ${ks(vt)}) - vec2(${vt.halfF}, ${vt.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${oo.f}, ${-oo.r}), vec2(${oo.f}, ${oo.r})) - ${oo.w},
              min(dRug,min(dCreel - ${(rn.creel.w/2+.02).toFixed(3)}, dKit - ${(rn.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,Nr=(e,o,n,t,r,a)=>{let c=r-n,s=a-t,h=Math.max(0,Math.min(1,((e-n)*c+(o-t)*s)/(c*c+s*s)));return Math.hypot(e-n-c*h,o-t-s*h)};function Zi(e,o){let n=e-st.x,t=o-st.z,r=Nr(n,t,0,-$i,0,$i)-rn.log.r-.04,a=Math.hypot(n-Rn.creel.f,t-Rn.creel.r),c=Math.hypot(n-Rn.kit.f,t-Rn.kit.r),s=Math.max(Math.abs(n-vt.f)-vt.halfF,Math.abs(t-vt.r)-vt.halfR),h=Nr(n,t,oo.f,-oo.r,oo.f,oo.r)-oo.w;return{things:Math.min(r,a-rn.creel.w/2-.02,s),feet:h,edge:Math.min(r-.75,Nr(n,t,oo.f,0,Fa.f,Fa.r)-Fa.w,a-.6,c-.8,s-.28,Nr(n,t,-2.55,.32,-.08,.58)-.24)}}function O3(e,o){let n=Nr(e,o,oo.f,-oo.r,oo.f,oo.r)-oo.w,t=Nr(e,o,-.21,.55,2.3,-.09)-.18,r=Nr(e,o,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,t,r)+.08)/.5)))}var W3="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",sd="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",id="// STATION_ROOT_SCALE";function cd({scene:e,light:o,water:n=.02,time:t={value:0}}){let r=(y,v,i)=>new X(st.x+y,v,st.z+i),a=[],s=Math.ceil((En.x1-En.x0)/.5),h=Math.ceil((En.z1-En.z0)/.5),A=Array.from({length:s*h},()=>[]),m=(y,v)=>[Math.floor((y-En.x0)/.5),Math.floor((v-En.z0)/.5)];function f(y){let v=y.geometry.attributes.position,i=y.geometry.index;if(!v)return;y.updateWorldMatrix(!0,!1);let E=[new X,new X,new X],C=i?i.count:v.count;for(let I=0;I<C;I+=3){for(let N=0;N<3;N++)E[N].fromBufferAttribute(v,i?i.getX(I+N):I+N).applyMatrix4(y.matrixWorld);let S=Math.min(E[0].x,E[1].x,E[2].x),R=Math.max(E[0].x,E[1].x,E[2].x),T=Math.min(E[0].z,E[1].z,E[2].z),z=Math.max(E[0].z,E[1].z,E[2].z);if(R<En.x0||S>En.x1||z<En.z0||T>En.z1)continue;let k=a.length;a.push(E.map(N=>[N.x,N.y,N.z]));let[Q,D]=m(S,T),[M,L]=m(R,z);for(let N=Math.max(0,Q);N<=Math.min(s-1,M);N++)for(let W=Math.max(0,D);W<=Math.min(h-1,L);W++)A[W*s+N].push(k)}}function d(y,v,i=!1){let[E,C]=m(y,v);if(E<0||C<0||E>=s||C>=h)return i?n:null;let I=-1/0,S=1/0,R=n;for(let T of A[C*s+E]){let[z,k,Q]=a[T],D=(k[2]-Q[2])*(z[0]-Q[0])+(Q[0]-k[0])*(z[2]-Q[2]);if(Math.abs(D)>1e-12){let M=((k[2]-Q[2])*(y-Q[0])+(Q[0]-k[0])*(v-Q[2]))/D,L=((Q[2]-z[2])*(y-Q[0])+(z[0]-Q[0])*(v-Q[2]))/D,N=1-M-L;M>=-1e-6&&L>=-1e-6&&N>=-1e-6&&(I=Math.max(I,M*z[1]+L*k[1]+N*Q[1]))}if(i)for(let M of a[T]){let L=(M[0]-y)**2+(M[2]-v)**2;L<S&&(S=L,R=M[1])}}return I>-1/0?I:i?R:null}let u=(y,v)=>d(y,v,!0),l=(y,v=16777215)=>{let i=new Qt({map:y,color:v,side:rt,fog:!0});return o(i),i},g=(y,v)=>{let i=[],E=[],C=[],I=[],S=new X,R=new ca;for(let Q of v)Q.updateMatrixWorld(!0),Q.traverse(D=>{if(!D.isMesh)return;let{position:M,normal:L,color:N}=D.geometry.attributes,W=i.length/3,$=D.material.color;R.getNormalMatrix(D.matrixWorld);for(let J=0;J<M.count;J++)i.push(...S.fromBufferAttribute(M,J).applyMatrix4(D.matrixWorld)),E.push(...S.fromBufferAttribute(L,J).applyMatrix3(R).normalize()),C.push($.r*(N?N.getX(J):1),$.g*(N?N.getY(J):1),$.b*(N?N.getZ(J):1));for(let J of D.geometry.index.array)I.push(W+J);D.geometry.dispose()});let T=new et;T.setIndex(I),T.setAttribute("position",new $e(i,3)),T.setAttribute("normal",new $e(E,3)),T.setAttribute("color",new $e(C,3));let z=l(null);z.vertexColors=!0;let k=new _e(T,z);return k.name=y,k},p=new Po;p.name="fishing_station";async function b(){if(!a.length)return console.warn("station: no turf sampled round the seat"),null;let y=e1((D,M)=>u(st.x+D,st.z+M),n);p.add(B.seat=ad(st,y,o,(D,M)=>u(st.x+D,st.z+M),t));let v=n1(B.finish);v.draw((D,M)=>{let L=y.rod.at(D);return M.set(st.x+L.f,L.y,st.z+L.r)});let i=[[.1,.03],...t1.map(D=>[D,o1(D)+.004])].map(([D,M])=>{let L=y.rod.at(D);return r(L.f,L.y-M,L.r)}),E=new vf(new et().setFromPoints([...i,...y.line.pts.map(D=>r(D.f,D.y,D.r))]),new gf({color:15920868,transparent:!0,opacity:.8,fog:!0})),C=r(y.line.pts[0].f,y.line.pts[0].y,y.line.pts[0].r),I=new X;E.onBeforeRender=(D,M,L)=>{E.material.opacity=G3(I.setFromMatrixPosition(L.matrixWorld).distanceTo(C))};let S=new _e(Zf(12),new Qt({color:16777215})),R=y.line.pts[1];S.scale.setScalar(vc),S.position.copy(r(R.f,R.y-$f*vc,R.r));let T=v.group.children[0];v.group.remove(T);let z=g("rod_fittings",[v.group,S]);for(let D of[T,z])D.castShadow=!0;T.frustumCulled=!0,p.add(T,z,E),B.resting=[T,z,E];let k=[],Q=[];for(let D of a){let M=D.map(L=>O3(L[0]-st.x,L[2]-st.z));if(!(Math.max(...M)<.01&&!D.some(L=>Math.abs(L[0]-st.x)<2.2&&Math.abs(L[2]-st.z)<2.1)))for(let L=0;L<3;L++)k.push(D[L][0],D[L][1]+.012,D[L][2]),Q.push(M[L])}if(k.length){let D=new et;D.setAttribute("position",new $e(k,3)),D.setAttribute("aWorn",new $e(Q,1)),D.computeVertexNormals();let M=new Qt({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});o(M);let L=M.onBeforeCompile,N=M.customProgramCacheKey.bind(M);M.onBeforeCompile=($,J)=>{L.call(M,$,J),$.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+$.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),$.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+$.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${st.x},${st.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${ks(vt)}) - vec2(${vt.halfF},${vt.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${ks(Rn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},M.customProgramCacheKey=()=>N()+"|worn";let W=new _e(D,M);W.renderOrder=1,p.add(W)}return B.picnic=nd(st,u,y,o),p.add(B.picnic),e.add(p),B.picnic.updateWorldMatrix(!0,!1),B.layout=y,console.info(`station: seat ${y.seat.y.toFixed(2)} m (${(y.seat.y-u(st.x,st.z)).toFixed(2)} over the turf), log pitched ${(y.log.pitch*57.3).toFixed(1)} deg, net at ${(y.net.up*57.3).toFixed(0)} deg, rod ${(y.rod.pitch*57.3).toFixed(0)} deg, ${a.length} turf triangles`),y}function w(y,v=()=>null){let i=0,E=(I,S)=>{if(!I||I.userData.station)return;I.userData.station=!0;let R=I.onBeforeCompile,T=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(z,k)=>{R.call(I,z,k);for(let[Q,D]of S){if(!z.vertexShader.includes(Q)){console.warn("station: meadow anchor missing in",I.name||I.type,Q);continue}z.vertexShader=z.vertexShader.replace(Q,Q+D)}z.vertexShader=P3+z.vertexShader,S[0][0]===id&&z.fragmentShader?.includes("vEntryRest")&&(z.fragmentShader=z.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${st.x}, ${st.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},I.customProgramCacheKey=()=>T()+"|station",I.needsUpdate=!0,i++},C=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return y.traverse(I=>{if(!I.isMesh)return;let S=I.material?.name||"";if(/blade/i.test(S))for(let R of[I.material,v(I.material)])E(R,[[id,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[W3," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(S)&&(E(I.material,[[sd,C]]),E(I.customDepthMaterial,[[sd,C]]))}),i}let B={finish:{material:y=>new Qt({...y,fog:!0}),light:o},sampleGround:f,build:b,clearMeadow:w,ground:u,turfAt:d,group:p,layout:null,resting:[],SEAT:st,footprint:{...st,rug:vt,creel:Rn.creel}};return B}var ld=`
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
 float crest=treeGust(_leaf_pivot,0.), free=fract(seed*61.7);
 float amplitude=min(.34,max(0.0,uFlutter)*.075)*gust*(1.+.9*crest);
 float flutter=sin(uWt*rate+phase)*.65+sin(uWt*(rate*1.731)+phase*.37)*.35;
 float twist=sin(uWt*(4.0+9.0*fract(seed*93.1))+phase*1.31)*.7
            +sin(uWt*19.3+phase*2.9)*.3;

 vec3 down=cross(vein,vec3(uGustDir.x,.10,uGustDir.y)); float reach=length(down);
 float stream=crest*reach*(.16+.34*free), roll=crest*(.20+1.05*smoothstep(.58,.95,free))*(fract(seed*7.7)<.5?-1.:1.)*(.78+.22*sin(uWt*(rate*.8)+phase*.7));
 return leafAxisRotation(down/max(reach,1e-4),stream)*leafAxisRotation(crossAxis,amplitude*flutter)*leafAxisRotation(vein,amplitude*.65*twist+roll);
}
`;var{sin:Ad,cos:ol,tan:U3,abs:q3,min:e0,max:V3}=Math,Mt=(e,o,n)=>new X(e,o,n),Na=.3176,t0=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,o])=>({y:-.1575,z:e,w:o,t:.0605,l:1.0776})),fd=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,o)=>({...e,l:1.063-.004*o})),Nn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},hr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},qt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Hn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},K3=90,Y3=sr;function ud(e=Mt(1,1,1),o=!1,n=()=>qt.foot){let{piece:t,bolt:r,mesh:a}=ma(e,o,K3),c=Mt(1,0,0),s=Mt(0,ol(Na),-Ad(Na));t0.forEach((f,d)=>t(1+d,Mt(-f.l+.004*d,f.y,f.z),Mt(f.l-.003*d,f.y,f.z),Mt(0,0,1),f.w,f.t,{r:.014,rows:26,dark:(u,l,g,p)=>{let b=p>.3?d<2:p<-.3?d>0:!1,w=(l+f.t)/(2*f.t);return(b?1-.72*e0(1,w*1.8):1)*(l>0?.72:1)}})),fd.forEach((f,d)=>t(4+d,Mt(-f.l,f.y,f.z),Mt(f.l,f.y,f.z),s,f.w,f.t,{r:.014,rows:d?26:46,dark:(u,l,g,p)=>p<-.3&&d<2?.62:p>.3&&d>0?.8:1}));for(let f of[-1,1]){let d=U3(Na),u=l=>Mt(f*Nn.x,l,Nn.z0-d*1.013*l);t(f>0?7:8,u(Nn.y[0]),u(Nn.y[1]),c,Nn.w,Nn.t,{rows:14,r:.013,dark:(l,g,p,b,w)=>((Nn.y[0]+Nn.y[1])/2+p*ol(Na)<-.1?.72:1)*(w<-.3||w>.3?1:.94)}),t(f>0?9:10,Mt(f*hr.x,hr.y,hr.z[0]),Mt(f*hr.x,hr.y,hr.z[1]),c,hr.w,hr.t,{rows:8,dark:()=>.62}),qt.z.forEach(([l,g],p)=>{let b=y=>Mt(f*qt.x,y,l+g*(qt.from-y)),w=()=>{let y=qt.foot;for(let v=0;v<4;v++)y=V3(qt.foot-.6,e0(qt.foot,n(f*qt.x,l+g*(qt.from-y))-.05));return y},x=w(),B=b(qt.top).distanceTo(b(x))/2;t(11+p*2+(f>0?0:1),b(qt.top),b(x),c,qt.w,qt.t,{rows:8,r:.013,dark:(y,v,i)=>.66+.34*e0(1,(i+B)/.1)})}),t(f>0?15:16,Mt(f*Hn.x,Hn.y,Hn.z[0]),Mt(f*Hn.x,Hn.y,Hn.z[1]),c,Hn.w,Hn.t,{rows:7,r:.01,caps:[0,0],dark:(l,g,p)=>.7+.3*e0(1,(.2875-q3(p)-.055)/.05)})}let h=0,A=Mt(0,Ad(Na),ol(Na));for(let f of[-1,1]){for(let[d,u]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let l of u)r(Mt(f*(.872+.006*Y3(h)),t0[d].y+t0[d].t-4e-4,t0[d].z+l),Mt(0,1,0),h++);fd.forEach((d,u)=>{for(let l of u<2?[-.055,.055]:[0])r(Mt(f*Nn.x,d.y,d.z).addScaledVector(s,l).addScaledVector(A,d.t-4e-4),A,h++)});for(let d of[-.288])for(let[u,l]of qt.z)r(Mt(f*(qt.x+qt.w-4e-4),d,u+l*(qt.from-d)),Mt(f,0,0),h++);for(let d of[-.119,.426])r(Mt(f*(qt.x+qt.w-4e-4),Hn.y,d),Mt(f,0,0),h++)}let m=a();return m.computeBoundingSphere(),m.boundingBox=new ht(Mt(-1.081,-.841,-.567),Mt(1.08,.839,.564)).applyMatrix4(new We().makeScale(1/e.x,1/e.y,1/e.z)),m}var dd=pa+`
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
  float stroke=.62*bnNoise(vec2(o.x*1.5+id*3.,s*52.))+.38*bnNoise(vec2(o.x*3.4+id,s*117.)),ss=.02+px*9.; stroke=mix(smoothstep(.56-ss,.56+ss,stroke)-.8*(1.-smoothstep(.36-ss,.36+ss,stroke)),0.,end); c*=1.+near*.20*stroke;
  c=mix(c,c*vec3(1.16,.96,.78),smoothstep(.45,.85,bnNoise(vec2(o.x*.9+id*3.,s*7.))));

  float lane=s*31.+.45*bnNoise(vec2(o.x*3.1,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),at=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.34*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-at));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/31.,w=.0017*gone; c*=1.-.80*step(.66,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0006+px*.8,slit))/(1.+px*140.);
  if(end>.01){ vec3 e=c*1.12; float a=atan(q.y,q.x); for(int k=0;k<5;k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=.0014*smoothstep(.0,.05,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-.70*(1.-smoothstep(open_,open_+.0006+px*.7,off))*step(.35,bnNoise(vec2(r*17.,f*9.+id))); } e*=.80+.34*bnNoise(o.yz*210.+id); c=mix(c,e,end); }

  float open=smoothstep(.30,.85,n.y),silver=smoothstep(.40,.76,fibre*.5+coarse*.5)*(.26+.50*open);
  c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(1.42,1.34,1.22),silver*.62);
  float rub=1.-smoothstep(.0035,.0130+.011*bnNoise(vec2(o.x*13.,s*9.+id)),arris),bare=.30+.70*smoothstep(.20,.80,bnNoise(vec2(o.x*4.5+id*9.,s*4.))+.10*(coarse-.5));
  c=mix(c,vec3(.318,.222,.108)*(.72+.40*coarse+.24*(fibre-.5)),rub*bare*.84);
  
  float low=smoothstep(-.60,-1.02,(id>10.5&&id<14.5)?-.23-(o.x+h.z)*.92:0.),moss=smoothstep(.46,.72,bnNoise(vec2(o.x*21.,s*17.))*.6+bnNoise(vec2(o.x*70.,s*61.))*.4+.22*low+.10*(1.-h.w));
  c=mix(c,vec3(.090,.098,.030)*(.7+.6*fibre),moss*(.10+.52*low+.30*(1.-h.w)));
  return c*mix(.34,1.,smoothstep(.2,1.,h.w));
}


float benchEdge(vec4 o,vec4 h){
  float id=floor(o.w+.5); if(id>16.5||h.w<.5)return 0.;
  float px=length(fwidth(o.xyz)),w=max(.0095,px*.62),top=id<3.5?h.y+o.z:id<6.5?h.x-o.y:9.,side=id<6.5?h.z-o.x:h.x-o.y;
  if(id>6.5&&id<8.5&&o.z<.02)side=9.;
  float broken=.35+.65*smoothstep(.20,.80,bnNoise(vec2(o.x*3.1+id*7.,id*3.1+o.y*4.))),far=smoothstep(.004,.030,px);
  float v=id<6.5?w:min(w,h.x*.62);
  return max(1.-smoothstep(w*.45,w,top),.85*(1.-smoothstep(v*.45,v,side)))*mix(broken*(1.-smoothstep(.006,.019,min(max(h.x-abs(o.y),h.y-abs(o.z)),max(h.z-abs(o.x),min(h.x-abs(o.y),h.y-abs(o.z)))))),1.,far);
}
`;function hd(e,o,n,t,r){e.onBeforeCompile=a=>{Object.assign(a.uniforms,{uBenchSun:o,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),a.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+dd+t+a.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Hr,sin:Ha,cos:md,pow:pd,max:Ds}=Math;function gd(e){let o=0;for(let n=0;n<e.count;n++){if(Hr(e.getY(n))>.002)continue;let t=e.getX(n),r=e.getZ(n),a=wt.x[t<0?0:1],c=wt.z[r<0?0:1];Hr(t-a)>.17||Hr(r-c)>.13||(e.setX(n,a+(t<0?.082:-.082)),e.setZ(n,c+(r<0?.082:-.082)),o++)}return o&&(e.needsUpdate=!0),o}function vd(e,o,n){let c=[],s=[],h=[];function A(l,g,p,b,w){let x=l*e*.5,B=g*n*.5,y=Hr(x),v=Hr(B),i=.082,E=Ds(0,y-e*.5+i),C=Ds(0,v-n*.5+i),I=1-i/Ds(i,Math.sqrt(E*E+C*C)),S=Math.exp(-10*(x-.034)*(x-.034)),R=pd(Ds(0,g),6),T=($,J)=>Ds(0,1-Hr(x-$)/J),z=R*(.023*T(-.49,.094)+.012*T(-.254,.042)+.027*T(.49,.061)+.009*T(.394,.092)),k=.0029*Ha(17*x+7*B)+.002*Ha(4*x-22*B+.7),Q=pd(Hr(l),6),D=o*.5-b+k-.007*S-.003*R-z*w,M=.0023*md(32*x+3*B)+.003*Ha(12*x+7*B),L=x-l*(p+E*I)-l*Q*(.006+.008*md(14*B)+.002*Ha(19*B+D*74)),N=B-g*(p+C*I)-R*(.006+.01*S+M+z*w*.69);c.push(L,D,N);let W=(.94+.027*Ha(16*x+3*g)+.034*Ha(3*x-8*B)+S*.106)*(1-.27*z/.024)*(1+.092*w);return s.push(.52*W,.437*W,.32*W),c.length/3-1}for(let l=0;l<=16;l++)for(let g=0;g<=36;g++){let p=A(2*g/36-1,2*l/16-1,.034,0,0);!g||!l||(g===1&&l===1||g===36&&l===16?h.push(p-37-1,p-1,p,p-37-1,p,p-37):h.push(p-37-1,p-1,p-37,p-37,p-1,p))}let m=[];for(let l=0;l<36;l++)m.push(l);for(let l=0;l<16;l++)m.push(l*37+36);for(let l=36;l>0;l--)m.push(592+l);for(let l=16;l>0;l--)m.push(l*37);let f=m;for(let[l,g,p]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,o,0]]){let b=m.map(w=>A(2*(w%37)/36-1,2*Math.floor(w/37)/16-1,l,g,p));for(let w=0;w<b.length;w++){let x=(w+1)%b.length;h.push(f[w],f[x],b[w],f[x],b[x],b[w])}f=b}let d=A(0,0,0,o,0);for(let l=0;l<f.length;l++)h.push(f[l],f[(l+1)%f.length],d);let u=new et;return u.setAttribute("position",new $e(c,3)),u.setAttribute("color",new $e(s,3)),u.setIndex(h),u.computeVertexNormals(),u}function xd(e){let o=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=t=>{o(t),t.uniforms.uGardenBrush=nn(),t.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var yd=`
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
}`;var j3=`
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
}`,J3=`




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
}`;function o0(e,o,n,t,r,a=null,c=!1){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uGardenSun:o,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),c&&(s.uniforms.uTimber=rr(),s.vertexShader=`varying vec3 vPlank;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),s.fragmentShader=`uniform mat4 modelMatrix;
`+ga+ar+yd+J3+j3+`varying vec3 vPlank;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),c&&(s.uniforms.uGardenBrush=nn()),a&&(s.uniforms.uSillFlowerDetail={value:a},s.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),s.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+s.fragmentShader),s.vertexShader=s.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+s.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),s.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+t+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uGardenSun,uGardenLive));
      float facing=sceneFacing(vGardenNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uGardenLive);
      outgoingLight=diffuseColor.rgb*(.72+.60*facing*visibility)*sceneShadowContrast(facing*visibility);
      ${c?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${a?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!a+"-"+c}var X3=`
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
`;function wd(e,o,n,t){let r=e.onBeforeCompile,a=e.customProgramCacheKey.bind(e);e.onBeforeCompile=c=>{r(c),e.isMeshDepthMaterial||j1(c),Object.assign(c.uniforms,{uSillField:o.uTex,uSillFieldMin:o.uMin,uSillFieldSize:o.uSize,uSillTime:n,uSillWorldToLocal:{value:t}}),c.vertexShader=X3+c.vertexShader,c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),c.vertexShader=c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),c.vertexShader=c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>a()+"-sill-wind-v369g"}var Ga=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,Gr=16,cn={rect:{value:Array.from({length:Gr},()=>new zt(0,0,-1,-1))},no:{value:new Float32Array(Gr)},span:{value:Array.from({length:4},()=>new Qe(0,0))},kind:{value:new Float32Array(Gr)},n:0},Ts=[];function Ed(e,o=!1,n=-3.52,t=1.47){if(cn.n>=Gr)return;let r=e.max.x-e.min.x,a=e.max.z-e.min.z,c={rect:null,wall:0,kind:o?1:0,no:cn.n++};a<r?(c.rect=[e.min.x,e.min.y,e.max.x,e.max.y],c.wall=e.min.z>n?0:1):(c.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],c.wall=e.min.x<t?2:3),Ts.push(c),Ts.sort((s,h)=>s.wall-h.wall||s.no-h.no),Ts.forEach((s,h)=>{cn.rect.value[h].fromArray(s.rect),cn.kind.value[h]=s.kind,cn.no.value[h]=s.no}),cn.span.value.forEach((s,h)=>s.set(Ts.filter(A=>A.wall<h).length,Ts.filter(A=>A.wall<=h).length))}var Bd=`uniform vec4 uHwOpen[${Gr}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Gr}], uHwOpenKind[${Gr}];
`,Id=`{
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

      vec2 thrown=vec2(along-1.080,h-1.280); float wide=thrown.y<0.?mix(.008,.078,smoothstep(-.055,-.010,thrown.y)):thrown.y<.232?.076+.12*thrown.y:mix(.128,.032,smoothstep(.236,.300,thrown.y));
      float soft=.016+.5*fwidth(along), lamp=(1.-smoothstep(-soft,soft,abs(thrown.x)-wide))*smoothstep(-.075,-.045,thrown.y)*(1.-smoothstep(.355,.390,thrown.y));
      vec2 bar=vec2(along-1.119,h-1.792); float reach=clamp(-dot(bar,vec2(.574,.819)),0.,.067);
      lamp=max(lamp,.75*(1.-smoothstep(.006,.020+soft,length(bar+reach*vec2(.574,.819)))));
      lamp=max(lamp,.60*(1.-smoothstep(.0,.018+soft,max(abs(along-1.114)-.017,abs(h-1.712)-.135))));
      W*=1.-vec3(.27,.255,.215)*lamp;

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
}`,bd=`{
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
}`,Cd=`{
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
}`,Sd=`{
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
}`;var{sin:nl,cos:rl,PI:$3,floor:n0}=Math,Z3=[[-1.7015,-3.519],[5.169,-3.519]],Md=.212,ev=(e,o,n)=>{let t=Math.imul(e,374761393)^Math.imul(o,668265263)^Math.imul(n,1440662683);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},al=(e,o,n)=>{let t=n0(e),r=n0(o),a=n0(n),c=f=>f*f*(3-2*f),s=c(e-t),h=c(o-r),A=c(n-a),m=0;for(let f=0;f<8;f++)m+=ev(t+(f&1),r+(f>>1&1),a+(f>>2))*(f&1?s:1-s)*(f&2?h:1-h)*(f&4?A:1-A);return m-.5},Qd=[[7.72,.36,.026,.01],[7.98,.36,.03,.014],[8.16,.36,.026,.015],[8.34,.36,.034,.016],[8.52,.36,.028,.015],[8.7,.36,.036,.014],[8.86,.36,.03,.011],[8.975,.36,.03,.007],[9.012,.364,.03,.005],[9.04,.381,.03,.006],[9.062,.388,.03,.007],[9.105,.39,.032,.008],[9.143,.388,.032,.006],[9.158,.4,.034,.005],[9.17,.416,.036,.006],[9.205,.42,.04,.01],[9.234,.416,.044,.011],[9.249,.402,.05,.01],[9.258,.35,.06,.009],[9.266,.285,.05,.008],[9.266,.232,.024,.004],[9.256,Md,.012,0],[9.12,Md,.012,0]];function Rd(e=!1){let o=e?2:5,n=e?2:3,t=e?Qd.filter((m,f)=>![1,3,5,8,10,11,13,19].includes(f)):Qd,r=4*(o+n),a=[],c=[],s=[];Z3.forEach(([m,f],d)=>{let u=a.length/3,l=d?-.01:.012;t.forEach(([g,p,b,w],x)=>{for(let B=0;B<=r;B++){let y=n0(B%r/(o+n)),v=B%r%(o+n),i=p-b,E,C;if(v<o)E=p,C=-i+2*i*v/o;else{let M=(v-o)/n*$3/2;E=i+b*rl(M),C=i+b*nl(M)}let[I,S]=[[E,C],[-C,E],[-E,-C],[C,-E]][y],R=g>9.15,T=v>=o||v===0?.55:1,z=1+w*(1.5*al(I*3.1+7*d,g*2.3,S*3.1+5)+1*al(I*9+3,g*7,S*9+11*d))/p*T,k=R?(.008*I/p*(d?1:-1)+.005*S/p)*(p>.3?1:Math.max(0,(p-.215)/.085))*(g>9.2?1:.55)+(p>.25?.01*al(I*6,3+d,S*6)-.004:0):0,Q=l*(R?-1.3:1);if(I*=z,S*=z,a.push(m+I*rl(Q)-S*nl(Q),g+k,f+S*rl(Q)+I*nl(Q)),c.push(.13+.37*d+(y%2?.22:0)+.24*C,.1+.4*(g-7.7)),!x||B===r)continue;let D=u+x*(r+1)+B;s.push(D-r-1,D,D+1,D-r-1,D+1,D-r)}})});let h=new et;h.setAttribute("position",new Se(new Float32Array(a),3)),h.setAttribute("uv",new Se(new Float32Array(c),2)),h.setIndex(s),h.computeVertexNormals();let A=h.attributes.normal;for(let m=0;m<A.count;m+=r+1){let f=m,d=m+r,u=[A.getX(f)+A.getX(d),A.getY(f)+A.getY(d),A.getZ(f)+A.getZ(d)],l=Math.hypot(...u)||1;for(let g of[f,d])A.setXYZ(g,u[0]/l,u[1]/l,u[2]/l)}return h.setAttribute("color",new Se(new Uint8Array(A.count*4).fill(255),4,!0)),h.computeBoundingBox(),h.computeBoundingSphere(),h}var kd=`
uniform sampler2D uTrowelTile; uniform float uTrowelOn;
vec3 stackLime(vec3 p, vec3 n, vec3 key, float lit, float far) {
  float second = step(1.7, p.x); vec2 d = p.xz - vec2(mix(-1.7015, 5.169, second), -3.519); float top = smoothstep(.55, .85, n.y), wide = max(abs(d.x), abs(d.y)); vec3 flue = mix(vec3(.15, .13, .125), vec3(1.), smoothstep(.214, .236, wide));
  float on = uTrowelOn * (1. - smoothstep(17., 32., far)); if (on <= 0.) return flue;
  float least = min(abs(d.x), abs(d.y)), face = step(abs(d.x), abs(d.y));
  vec2 at = mix(vec2(mix(d.y, d.x + 1.3, face) + 2.7 * second, p.y), d + 4.1, step(.5, top)); vec4 w = texture2D(uTrowelTile, at / 1.7);
  vec3 c = vec3(1. + clamp(-dot((w.rg - .5) * 2.2, mix(vec2(.2, .7), vec2(.55, .55), lit)), -.24, .22) + .30 * (w.b - .5) + .24 * (w.a - .5)); c *= mix(vec3(.97, .99, 1.05), vec3(1.03, 1.005, .95), w.b);
  float edge = smoothstep(.055, .012, wide - least) * (1. - top), rub = smoothstep(.34, .70, .55 * w.b + .45 * hwNoise(vec2(p.y * 6.3, 3. * second + sign(d.x) + 2. * sign(d.y)))); c *= 1. + .20 * edge * rub;
  float run = .6 * hwNoise(vec2(at.x * 13. + .5 * sin(p.y * 5. + at.x * 3.), 2. + p.y * .6)) + .4 * hwNoise(vec2(at.x * 41., p.y * 1.7)), under = 1. - smoothstep(.02, .10, 9.06 - p.y), stain = smoothstep(.50, .82, run) * smoothstep(8.10 + .7 * hwNoise(vec2(at.x * 9., 9.)), 9.05, p.y) * (1. - top);
  c *= mix(vec3(1.), vec3(.60, .575, .56), .62 * stain); c *= 1. - .22 * under * step(p.y, 9.045);
  float mouth = 1. - smoothstep(.235, .40, wide + .07 * (hwNoise(d * 17. + 5.) - .5)); c *= mix(vec3(1.), vec3(.40, .375, .37), .80 * mouth * top);
  float rain = smoothstep(.55, .9, hwNoise(vec2(at.x * 4.1 + 7., p.y * .8))) * (1. - smoothstep(8.0, 8.7, p.y)); c *= mix(vec3(1.), vec3(1.08, 1.065, 1.03), rain * (1. - top));
  return mix(vec3(1.), c, on) * flue;
}
`;var Dd=Do.has("house");function Td(e,o,n,t,r,a,c=!1){let s=h=>new o.Color(...h.map(A=>A/255)).convertSRGBToLinear();e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uTrowelTile:Es.tile,uTrowelOn:Es.on,uChimneySun:n,uChimneyLive:a,uChimneyLit:{value:s(c?[103,106,98]:Dd?[152,120,92]:[169,155,128])},uChimneyShade:{value:s(c?[43,47,43]:Dd?[54,41,26]:[49,54,45])},uChimneyMedian:{value:s(c?[147,151,149]:[197,177,151])},uShMatrix:t.matrix,uShMap:t.map,uShSize:t.size,uShOn:t.on,uShLite:t.lite}),h.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),h.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Ga+(c?"":kd)+r+h.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${c?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${c?"":Sd+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+c}var zd=`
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
`;var Fo={half:55,near:200,far:700},Ld={tan:.012,max:.5},r0=e=>e.toFixed(4),zs="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Fd=`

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
 float shK=4096./uShSize.x,texM=${r0(2*Fo.half)}/uShSize.x,rFar=${r0(Ld.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${r0(Fo.far-Fo.near)}*${r0(Ld.tan)}/texM;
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
`,mo=ir+bi+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Fd}vec3 sceneShadeTint(float lit){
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

 stains*=mix(vec3(1.),vec3(.79,.955,.80),gold*(1.-smoothstep(30.,90.,dcam)));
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
`,tv=`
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
`,ov=`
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
`,_d="vec3(.97815,0.,.20791)",Ls=`
#ifdef SHADE_AT_POINTS
${ir}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Fd}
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
`;function qo(e,o,n,t,{wind:r=!1,turf:a=!1,glass:c=!1,roof:s=!1,bark:h=!1,soft:A=!1,stiff:m=!1,skim:f=!1,trim:d=!1,leafy:u=!1,low:l=!1,houseCentre:g=null,bank:p=null,ground:b=null}={}){let w=!!e.userData.glints,x=e.onBeforeCompile,B=e.customProgramCacheKey.bind(e);e.onBeforeCompile=y=>{x(y),(a||h||d)&&(y.uniforms.uGardenBrush=nn()),s&&(y.uniforms.uLimeTile=da.lime),y.vertexShader=y.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(y.uniforms,{uSceneSun:o,uSceneLive:t,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),d&&(y.uniforms.uHouseCentre={value:g},y.uniforms.uTimber=rr()),a&&b&&Object.assign(y.uniforms,b.uniforms),a&&b&&p&&Object.assign(y.uniforms,{uSea:p.level,uBankTime:p.time});let v=f&&p;v&&Object.assign(y.uniforms,{uSkimSea:p.level,uSkimTime:p.time});let i=a&&b&&!r;y.vertexShader=(i?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+zs+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(s?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+y.vertexShader.replace("#include <project_vertex>",`${s?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${s?".012":f?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${m?"+uSceneSun*.9":""},1.);`}
   ${i?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(m||f)&&(y.vertexShader=`uniform vec3 uSceneSun;
`+y.vertexShader),h&&(y.vertexShader=`varying vec3 vWoodRest;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),y.fragmentShader=`varying vec3 vWoodRest;
`+tv+ov+mu+y.fragmentShader,y.uniforms.uBarkTile=ws.tile,y.uniforms.uBarkOn=ws.on);let E=a&&b?`uniform mat4 uShMatrix;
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
`:"",C=f?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.01||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",I=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${h?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${a||h||u||w?"":`shFaces=${s?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${s?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${a&&b?"apronShadow(vSceneGround)":f?"timberShadow()":h||m?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${a?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${a&&b?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${a&&b&&p?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${h?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


      vec3 p=vWoodRest;


      vec2 ridges=vec2(p.x-.63*p.z,p.y);
      vec4 splitBark=texture2D(uGardenBrush,ridges*vec2(3.4,.45));
      float foot=1.-smoothstep(1.1,2.18,vSceneWorld.y+.37*splitBark.g);
      vec2 grain=vec2(p.y+.17*p.x,p.x+.69*p.z-.15*p.y);
      vec4 wood=texture2D(uGardenBrush,grain*vec2(.48,1.26));
      float beside=1.-smoothstep(9.,24.,distance(cameraPosition,vSceneWorld));
      vec4 moss=vec4(0.); if(beside<1.)moss=texture2D(uGardenBrush,vec2(p.x-.68*p.z,p.y)*.64);
      float light=smoothstep(.06,.83,f+.30*(wood.r-.5));
      vec3 glaze=mix(vec3(.70,.79,1.27),vec3(1.34,1.11,.85),light);
      outgoingLight*=glaze*(.81+.39*wood.g+.18*(wood.r-.5));
      outgoingLight+=vec3(.098,.075,.052)*wood.b*.2;
      float fleck=(.12+.55*moss.b+.42*moss.a)*smoothstep(.48,.75,moss.r+.18*wood.r);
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

      vec3 px_=dFdx(p),py_=dFdy(p); float away_=distance(cameraPosition,vSceneWorld), hand=uBarkOn*(1.-smoothstep(11.,19.,away_)), deep=0.;
      #ifdef HAS_GIRTH
      float own=step(vGirth,.9); hand*=own>.5?smoothstep(.055,.10,vGirth):1.;
      #else
      float own=0.;
      #endif
      if(laid>0.){ vec3 bark=hand<1.?barkPaint(p,sceneKey,length(fwidth(p)),light):vec3(0.);
        if(hand>0.){ vec4 hewn=barkSkin(p,px_,py_,normalize(vSceneNormal),normalize(vSceneWorld-cameraPosition),sceneKey,light,own,away_); bark=mix(bark,hewn.rgb,hand); deep=hewn.a*hand; }
        outgoingLight=mix(outgoingLight,mix(bark*mix(vec3(1.),glaze,.80),vec3(.178,.158,.063),foot*.30*(1.-.6*hand)),laid); }
      if(intimate>.0) {
        float scale=1.-smoothstep(.005,.046,length(fwidth(p)));

        vec3 cut=p-vec3(29.70,5.36,-3.06), up=vec3(-.3600,.9253,.1200); float end=dot(cut,up);
        if(abs(end)<.30&&dot(cut,cut)<.16) {
          float ring=length(cut-end*up)+.012*(wood.r-.5), cap=smoothstep(.30,.62,dot(normalize(vSceneNormal),up))*(1.-smoothstep(.25,.32,ring))*smoothstep(-.24,-.16,end);
          float fibre=mossNoise(p*vec3(62.,9.,62.)); vec3 heart=mix(vec3(.300,.190,.112),vec3(.560,.395,.235),fibre)*(1.+.13*sin(250.*ring)*scale)*mix(1.,.66,smoothstep(.13,.24,ring));
          outgoingLight=mix(outgoingLight,heart,cap*intimate*.88);
        }
      }
      if(beside>0.){ vec4 cushion=barkMoss(p,1.-smoothstep(-.35,.45,dot(normalize(vSceneNormal),sceneKey)),1.-smoothstep(1.7-.1*hand,3.9-.2*hand,vSceneWorld.y),mix(1.-splitBark.g,.58+.42*deep,hand),length(fwidth(p)));
        cushion.a*=mix(1.,.86+.14*deep,hand*smoothstep(1.5,2.6,vSceneWorld.y)); cushion.rgb*=mix(1.,barkRise,hand);
        float under=dot(outgoingLight,vec3(.3,.6,.1));
        outgoingLight=mix(outgoingLight,cushion.rgb*(.62+4.2*min(under,.30)),cushion.a*beside*.90); }
      outgoingLight *= mix(1.,(.46+.80*f)*sceneShadowContrast(f),uSceneLive);

      vec3 look=normalize(vSceneWorld-cameraPosition), skin=normalize(vSceneNormal); if(dot(skin,look)>0.)skin=-skin;
      float graze=1.-min(1.,-dot(skin,look)), against=max(0.,dot(look,sceneKey));
      float rim=smoothstep(.58,1.,graze)*smoothstep(-.42,.12,dot(skin,sceneKey))*against*against*mix(.6,1.,sceneVisibility)*(1.-smoothstep(14.,38.,distance(cameraPosition,vSceneWorld)));
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:A?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive);

      vec3 look=vSceneWorld-cameraPosition; float away=length(look); look/=away; vec3 toEye=vSceneNormal/max(length(vSceneNormal),1e-4);
      if(dot(toEye,look)>0.)toEye=-toEye;

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${_d})*sign(dot(sceneKey,${_d}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*(1.-smoothstep(16.,40.,away))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:u?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${l?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${l?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${a?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${a?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${a&&b?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${d?`{ vec3 tn=normalize(vSceneNormal);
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
   ${s?`{


    float distRoof=length(cameraPosition-vSceneWorld);
    float roofFar=smoothstep(17.,78.,distRoof);
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.22,.99,roofFar)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    ${Do.has("house")?bd:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${Cd}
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
  `,S=c?"vec2 q = vGlassUv;":"#include <opaque_fragment>";y.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(d?ar+" uniform vec3 uHouseCentre;":"")+(s?" varying vec3 vRoofLocal, vSlopeNormal;"+Qi+Ga+Ci+zf:"")+`
`+mo+(a&&b?kn:"")+(a&&b&&p?Uf:"")+(v?zd:"")+E+C+y.fragmentShader.replace(S,I+S)},e.customProgramCacheKey=()=>B()+"-scene-light-v713b-"+(s?"hw-":"")+(m?"stiff-":"")+(f?"skim-":"")+(u?"leafy-":"")+(l?"low-":"")+(w?"glints-":"")+[r,a,c,s,h,A,d,!!b,!!(a&&b&&p)].join("-"),e.needsUpdate=!0}function Nd(e,o=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(o)||/^WEB_Illustrated(Bark|Leaf)/.test(o)||/^WEB_petal_/.test(o)}var a0=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,Hd=mo.slice(mo.indexOf("vec3 sceneTurfTint("),mo.indexOf("float sceneFacing("));function Gd(e,o,n,t,r){let a=[],c=[],s=[],h=[],A=[-1,1],m=2477,f=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296;function d(u,l){let g=Gf(u,l),p=u1(u,l);if(g>.46||f()+.92*g>1.13*p-.28||va(u,l,n,t)<.63)return;let b=e(u-.18,l)-e(u+.18,l),w=e(u,l-.18)-e(u,l+.18),x=Math.atan2(w,b),B=x+.8*(f()-.5),y=Math.cos(x),v=Math.sin(x),i=.62+.25*p+.36*f(),E=new at(6260064),C=new at(13752944).lerp(new at(10009956),f());for(let I=0;I<4;I++){let S=B+(I-1.5)*.69+.46*(f()-.5),R=Math.cos(S),T=Math.sin(S),z=(f()-.5)*.11,k=.039+.043*(I%2),Q=u-y*k-v*z,D=l-v*k+y*z,M=e(Q,D)-.017,L=i*(.094+.097*f()),N=i*(.154+.184*f()),W=i*(.009+.007*f()),$=(.95+.2*f())*L,J=Math.min(.57,Math.sqrt(2.2*$)),re=C.clone().multiplyScalar(.85+.32*f()),q=E.clone().lerp(re,.26),Z=E.clone().lerp(re,.61),oe=a.length/3,ie=I%2?.6:-.6,ee=(O,Y,G,V,P)=>{let F=G+ie*O*(1-P)*.28;a.push(Q+R*O-T*F,M+Y+ie*G,D+T*O+R*F);let _=G<0?.89:1.06;c.push(V.r*_,V.g*_,V.b),s.push(Q,M,D,P*J)};for(let O of A)ee(0,0,O*W*.12,E,0);for(let O of A)ee(.23*N,.41*L,O*W*.89,q,.33);for(let O of A)ee(.56*N,.755*L,O*W*.53,Z,.66);ee(N,$,0,re,1);for(let O=oe;O<oe+4;O+=2)h.push(O,O+2,O+1,O+1,O+2,O+3);h.push(oe+4,oe+6,oe+5)}}if(r){let{N:u,x0:l,z0:g,cw:p,ch:b,h:w}=r,x=.0225;for(let B=0;B<u-1;B++)for(let y=0;y<u-1;y++){let v=y+u*B,i=w[v],E=w[v+1],C=w[v+u],I=l+(y+.5)*p,S=g+(B+.5)*b;i<x!=E<x&&d(I+p*(x-i)/(E-i),S),i<x!=C<x&&d(I,S+b*(x-i)/(C-i))}}return _s(a,c,s,h,o,"path_grass")}function _s(e,o,n,t,r,a,c=null){let s=new et;s.setAttribute("position",new $e(e,3)),s.setAttribute("color",new $e(o,3)),s.setAttribute("baseAndT",new $e(n,4)),s.setIndex(t);let h=new Float32Array(e.length);for(let f=1;f<h.length;f+=3)h[f]=1;s.setAttribute("normal",new Se(h,3));let A=new Qt({side:rt,vertexColors:!0});A.customProgramCacheKey=()=>c?"verge-near-"+c:"verge",A.onBeforeCompile=f=>{f.fragmentShader&&(f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
${c?`      transformed.xz=mix(transformed.xz,base.xz,smoothstep(${c[0].toFixed(1)},${c[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let m=new _e(s,A);return m.name=a,m}var{sin:Gn,cos:Pr,PI:Pd,hypot:nv,sqrt:rv}=Math,sl=2*Pd,av=[9,17],sv=[6,18],iv=[[0,.16,1,.06,.26],[0,.4,1,.02,.34],[0,.43,1,.1,.2],[0,.6,-1,.04,.32],[0,.73,1,.04,.28],[1,.16,-1,.04,.26],[1,.36,1,.04,.32],[1,.4,1,.12,.18],[1,.62,-1,.04,.3],[1,.8,1,.06,.26]];function cv([e,o,n,t]){let r=e?c1:i1,a=Math.min(r.length-2,Math.floor(o*(r.length-1))),c=r[a],s=r[a+1],h=nv(s[0]-c[0],s[1]-c[1])||1,A=n*(r1(o*18,e)*.92+.2+t);return[c[0]-(s[1]-c[1])/h*A,c[1]+(s[0]-c[0])/h*A]}var il=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function Od(e,o,n=()=>!1,t=!1){let r=764,a=()=>{r=r+1831565813|0;let l=Math.imul(r^r>>>15,1|r);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296},c=[],s=[],h=[],A=[],m=(l,g,p,b,w,x)=>(c.push(l,g,p),s.push(...b),h.push(...w,x),c.length/3-1),f=0,d=0;for(let l of iv){let[g,p]=cv(l),b=l[4],w=Math.round(b*b*(t?520:1050));for(let x=0;x<w;x++){let B=rv((x+.5)/w),y=x*2.39996+.5*a(),v=1+.22*Gn(3*y+g)+.12*Gn(5*y+p),i=g+b*B*v*Pr(y)*1.2,E=p+b*B*v*Gn(y),C=e(i,E);if(C==null||C<.1||n(i,E,.06))continue;let I=B<.8&&a()<.035,S=(I?.17:.026+.105*(1-B*B))*(.8+.4*a()),R=[i,C,E],T=a()*sl,z=.86+.28*a(),k=a()<.1?1:0,Q=.035*Pr(T),D=.035*Gn(T),M=i+Q,L=C+S,N=E+D,W=m(i-.0022*Gn(T),C-.01,E+.0022*Pr(T),[.05,.11,.035],R,0),$=m(i+.0022*Gn(T),C-.01,E-.0022*Pr(T),[.05,.11,.035],R,0),J=m(M,L,N,[.17,.3,.09],R,.5);if(A.push(W,$,J),I){d++;let ee=.0125,O=3,Y=7,G=c.length/3;for(let V=0;V<=O;V++)for(let P=0;P<Y;P++){let F=V/O*Pd*.92,_=P/Y*sl+V*.45,U=ee*Gn(F+.06)*(1+.2*((P+V)%2)),ne=V/O;m(M+U*Pr(_),L+ee*(1-Pr(F))-.004,N+U*Gn(_),[.52+.28*ne,.42+.32*ne,.36+.26*ne],R,.5)}for(let V=0;V<O;V++)for(let P=0;P<Y;P++){let F=G+V*Y+P,_=G+V*Y+(P+1)%Y;A.push(F,_,F+Y,_,_+Y,F+Y)}continue}f++;let re=(.036+.017*a())*(1-.18*B),q=.1+.22*a(),Z=[.115*z,.285*z,.08*z],oe=[(.205+.07*k)*z,.425*z,(.11-.02*k)*z],ie=[.4*z,.56*z,.25*z];for(let ee=0;ee<3;ee++){let O=T+ee/3*sl+.12*(a()-.5),Y=Pr(O),G=Gn(O),V=(_,U,ne,se)=>m(M+re*(Y*U-G*_),L+re*ne,N+re*(G*U+Y*_),se,R,.5),P=c.length/3,F=V(0,.52,q*.52-.1,ie);for(let[_,U]of il)V(_,U,q*U+.22*Math.abs(_)-.16*U*U,U<.05?Z:oe);for(let _=0;_<il.length;_++)A.push(F,P+1+_,P+1+(_+1)%il.length)}}}let u=_s(c,s,h,A,o,"path_clover",t?sv:av);return u.userData.leaves=f,u.userData.heads=d,u}var pr={x:-7.86,z:-19.78,half:[.622,2.778]};function lv(e,o){let n=e-pr.x,t=o-pr.z;return Math.hypot(l0(0,vr(.849*n+.529*t)-pr.half[0]),l0(0,vr(.529*n-.849*t)-pr.half[1]))}function Av(e,o,n){let t=lv(e,o),r=gr(1,l0(0,(n-.036)/.014));if(t<.01||t>.72||!r)return 0;for(let[a,c]of l1)if((e-a)**2+(o-c)**2<.52**2)return 0;return r*(.8+.2*gr(1,t/.45))}var{min:gr,max:l0,abs:vr,sin:Or,cos:mr,sqrt:s0,PI:i0}=Math,fv=.62;function Wd(e,o){return vr(e-Dn.x)<Dn.w/2+.2&&o>0||vr(e-1.466)<1.16&&o<-7?0:o>0&&gr(vr(e+1.921),vr(e-5.838))<.62?.55:1}var c0=[new at(6063680),new at(10011234)],cl=[new at(7310652),new at(11979872)],uv=[new at(6457918),new at(9942611)],dv=[new at(9075524),new at(15519882)],hv=[28,44];function ll(e,o){let n=[],t=[],r=[],a=[],c=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function s(A,m,f,d,u,l,g,p,[b,w],x){let B=n.length/3,y=-u,v=d,i=.86+.28*c(),E=(S,R)=>{let T=p*S*S,z=g*R*(S<.01?.45:1),k=b.clone().lerp(w,S**1.2);n.push(A+d*T+y*z,m+l*S*(1-.13*S*p/l),f+u*T+v*z);let Q=i*(R<0?.9:1.05)*(.78+.22*gr(1,S*2.4));t.push(k.r*Q,k.g*Q,k.b*Q),r.push(A,m,f,S*x)},C=o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[S,R]of C)E(S,-R),E(S,R);E(1,0);let I=B+C.length*2-2;for(let S=B;S<I;S+=2)a.push(S,S+2,S+1,S+1,S+2,S+3);a.push(I,I+2,I+1)}return{rand:c,blade:s,sown:(A,m)=>{let f=_s(n,t,r,a,A,m,o?hv:null),d=f.geometry.index;return f.userData.lod={near:d,far:new Se(new d.array.constructor(0),1),on:"near"},f}}}function Ud(e,o,n,t=!1,r=!1,a=[]){let c=new We().fromArray(n).invert(),s=new X,h=new X,{rand:A,blade:m,sown:f}=ll(4127,t),{x:[d,u],z:[l,g]}=wt;for(let[p,b,w,x,B,y,v]of[[d,g,1,0,0,1,u-d],[d,l,1,0,0,-1,u-d],[d,l,0,1,-1,0,g-l],[u,l,0,1,1,0,g-l]])for(let i=-.04;i<v+.04;i+=.06+.085*A()){let E=.5+.5*Or(i*2.1+p*3+b)*mr(i*.83+b*2+1),C=.015+.1*A()*A(),I=p+w*i+B*C,S=b+x*i+y*C,R=Wd(I,S),T=A()>.34+.8*E,z=A()<.13,k=A()<.1,Q=A();if(!R)continue;s.set(I,0,S).applyMatrix4(c);let D=e(s.x,s.z)+xc(s.x,e(s.x,s.z),s.z,n)-.03,M=T?.1+.07*A():R*(.17+.28*E*(.45+.55*A())),L=t||T?3:z?4:5;for(let N=0;N<L;N++){let W=((N+.5)/L-.5)*i0*.92+(A()-.5)*.35,$=B*mr(W)+w*Or(W),J=y*mr(W)+x*Or(W);h.set($,0,J).transformDirection(c);let re=k&&N===1,q=M*(re?1.45:.62+.55*A())*(z?.62:1),Z=re?.0045:z?.03+.014*A():.014+.013*A();m(s.x+(A()-.5)*.05*h.z,D,s.z-(A()-.5)*.05*h.x,h.x,h.z,q,Z*(t?z?.8:1.25:1),q*(re?.22:z?.95:.34+.5*A()),re?dv:Q+.3*A()>.58?cl:c0,gr(.42,s0(l0(.02,q))*.62))}}for(let[p,b,w,x,B,y,v]of[[d,g,1,0,0,1,u-d],[d,l,1,0,0,-1,u-d],[d,l,0,1,-1,0,g-l],[u,l,0,1,1,0,g-l]]){let i=Math.round(v*(t?30:34));for(let E=0;E<i;E++){let C=-.5+(v+1)*A(),I=.1+fv*A(),S=p+w*C+B*I,R=b+x*C+y*I,T=2*i0*A(),z=A(),k=A(),Q=A();if(!Wd(S,R)||y>0&&vr(S-Dn.x)<Dn.w/2+.4+.5*I||y<0&&vr(S-1.466)<1.3)continue;s.set(S,0,R).applyMatrix4(c);let D=e(s.x,s.z),M=D+xc(s.x,D,s.z,n)-.03,L=(.13+.17*k)*(.7+.55*I);h.set(mr(T),0,Or(T)),m(s.x,M,s.z,h.x,h.z,L,(.015+.014*k)*(t?1.4:1),L*(.25+.45*Q),z>.55?cl:c0,gr(.42,s0(L)*.62))}}if(r)for(let p=0,b=t?2600:4200;p<b;p++){let w=(2*A()-1)*(pr.half[0]+.8),x=(2*A()-1)*(pr.half[1]+.8),B=pr.x+.849*w+.529*x,y=pr.z+.529*w-.849*x,v=2*i0*A(),i=A(),E=A(),C=A(),I=e(B,y),S=Av(B,y,I);if(!S)continue;let R=S*(.12+.15*E);m(B,I-.012,y,mr(v),Or(v),R,(.0075+.0075*E)*(t?1.5:1),R*(.25+.5*C),i>.5?uv:c0,gr(.42,s0(R)*.62))}for(let[p,,b]of a)for(let w=0,x=t?30:46;w<x;w++){let B=2*i0*(w+A())/x,y=.08+.115*A()*A(),v=p+y*mr(B),i=b+y*Or(B),E=(.07+.12*A())*(1.1-1.6*(y-.08))*(.88+.24*mr(B-3.6)),C=A();m(v,e(v,i)-.03,i,mr(B+.5*(A()-.5)),Or(B+.5*(A()-.5)),E,(.004+.004*A())*(t?1.25:1),E*(.22+.5*A()),C>.55?cl:c0,gr(.42,s0(E)*.62))}return f(o,"wall_grass")}var Vd=e=>[[8826192,13886588],[8102990,11850088]].map(([o,n])=>[new at(o).multiplyScalar(1+.5*e),new at(n).multiplyScalar(1+.7*e)]),mv=Vd(1),pv=Vd(.12),{min:qd,max:Al,sin:gv,cos:vv,sqrt:xv,PI:yv}=Math,Pa={f:[-3.1,3.2],r:[-3.2,2.6]};function wv(e,o,n){let{things:t,feet:r,edge:a}=Zi(e,o),c=qd(1,Al(0,(n-.07)/.1));return t<.015||a>.16||!c?0:c*(.66+.34*qd(1,Al(0,(a+.3)/.55)))*(r<0?.55:1)}function Kd(e,o,n=!1){let{rand:t,blade:r,sown:a}=ll(7841,!0),c=n?12500:24e3;for(let s=0;s<c;s++){let h=st.x+Pa.f[0]+(Pa.f[1]-Pa.f[0])*t(),A=st.z+Pa.r[0]+(Pa.r[1]-Pa.r[0])*t(),m=2*yv*t(),f=t(),d=t(),u=t(),l=t(),g=e(h,A),p=g==null?0:wv(h,A,g);if(!p||l>1.1-4*Al(0,Zi(h,A).edge))continue;let b=p*(.065+.065*d);r(h,g-.006,A,vv(m),gv(m),b,(.004+.0036*d)*(n?1.6:1),b*(.22+.55*u),(Zi(h,A).edge<-.24+.16*l?mv:pv)[f>.45?0:1],.3*xv(b))}return a(o,"camp_grass")}var Yd=`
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
`;var Ev=Do.has("house"),jd={front:4.24,rear:4.28};function Jd(e,o,n,t,r,a,c){let s=A=>new o.Color(...A.map(m=>m/255)).convertSRGBToLinear(),h={uPlasterCenter:{value:new o.Vector3(...n.center)},uPlasterLit:{value:s(n.lit_srgb)},uFrontLit:{value:s(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:s(n.shade_srgb)},uRearShade:{value:s(n.rear_shade_srgb)},uPlasterMedian:{value:s(n.source_median_srgb)},uWearBounds:{value:new o.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:s([127,128,110])},uPlasterSun:t,uPlasterLive:c,uLimeTile:da.lime,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:cn.rect,uHwOpenSpan:cn.span,uHwOpenNo:cn.no,uHwOpenKind:cn.kind};e.onBeforeCompile=A=>{Object.assign(A.uniforms,h),A.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),A.fragmentShader=A.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis)*(1.-smoothstep(22.,42.,1./gl_FragCoord.w)));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),A.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint; uniform vec3 uGableMedian; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+Qi+Ci+Ga+Bd+ga+Yd+a.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+A.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${Id}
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
      ${Ev?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${jd.rear},${jd.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var Bv={z:.958,top:4.55},Iv={z:.99,top:4.538};function Xd({v:e,tri:o,grain:n}){let t=nr[0],r=(t.x[0]+t.x[1])/2,a=9794382,c=7096885,s=(d,u,l,g,p)=>{o(d,u,l,p),o(d,l,g,p)};function h(d,u,l,g,p,b,w,x,B,y,v=!1){let i=I=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,R])=>{let T=S*p/2,z=R*b/2,k=d(u+T,l+z,g+I);return k.uv=v?[z+l,T+u+I,.8]:[T+u,z+l+I,.8],k}),E=i(0),C=i(w);n(I=>I.uv),s(...C,x),s(...E.slice().reverse(),B);for(let I=0;I<4;I++){let S=(I+1)%4;s(E[I],E[S],C[S],C[I],I===2?y:B)}n(null)}function A(d,u){let l=-6.91+.558*u,g=4.218,p=.683*u,b=(E,C=0)=>{let I=.043-C;return[d(l-I,g+C,E),d(l+I,g+C,E),d(l+I,g+.144,E),d(l-I,g+.144,E)]},w=b(.01),x=b(.244),B=b(.25,.005);for(let E of[0,1,3]){let C=(E+1)%4;n(I=>[I.z+p,(E?I.y:I.x)+.59*p,.8]),s(w[E],w[C],x[C],x[E],c),s(x[E],x[C],B[C],B[E],a)}let y=.33*Math.sin(u*2.64);n(E=>{let C=E.x-r-l,I=C/.038+y;return[p+1.6*C,.37*p+.87*(E.y-g)-.016*I*I,.9]});let v=B[0],i=B[3];for(let E=1;E<=4;E++){let C=B[0].clone().lerp(B[1],E/4),I=B[3].clone().lerp(B[2],E/4);s(v,C,I,i,a),v=C,i=I}n(null)}function m(){let d=(u,l,g)=>e(r+u,l,t.hinge[1]+g);for(let u=0;u<23;u++)A(d,u);f(e,Bv)}function f(d,{z:u,top:l}){let g=-5.355,p=0;for(;g<8.285;){let b=Math.min(.36+.13*(.5+.5*Math.sin(p*2.39)),8.285-g),w=l+.006*Math.sin(p*1.73),x=.004*Math.sin(p*3.1+.6);h(d,g+b/2,(w+l-.08)/2,u-.03+x,b+.001,w-l+.08,.03,[10324588,10982517,9732452][p%3],8219731,11574396),g+=b,p++}h(d,1.465,l-.041,u-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:m,rear:()=>f((d,u,l)=>e(2.93-d,u,-7.025-l),Iv)}}function $d(e){for(let o=0;o<e.count;o++){let n=e.getZ(o),t=e.getY(o),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;t>r&&t>4.3&&e.setY(o,r)}}var Pn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Oa={v:.508,height:.056,run:.42};function Zd(e){let{position:o,uv:n}=e.attributes,t=e.index,r=new Set,a=new Set;for(let s=0;s<t.count;s+=3){let h=[t.getX(s),t.getX(s+1),t.getX(s+2)],A=h.every(m=>(o.getX(m)<-4.95||o.getX(m)>7.87)&&o.getY(m)>4.3&&n.getY(m)>.74&&n.getY(m)<.775);h.forEach(m=>(A?r:a).add(m))}let c=0;for(let s of r)if(!a.has(s)){let h=o.getX(s),A=o.getY(s),m=o.getZ(s),f=A+.8167*Math.abs(m+3.5125)-8.057,d=Math.min(1,Math.max(0,h<0?-4.98-h:h-7.91)/.4);n.setXY(s,m*Oa.run,Oa.v+Oa.height*Math.min(1,Math.max(0,d>.9?.5+f*3.2:d*.5))),c++}return{count:c,shared:r.size-c}}function eh(e){let{position:o,uv:n}=e.attributes,t=e.index,r=d=>{let u=o.getX(d),l=o.getY(d),g=o.getZ(d);return(u<Pn.x[0]||u>Pn.x[1])&&l>Pn.y[0]&&l<Pn.y[1]&&g>Pn.z[0]&&g<Pn.z[1]},a=d=>o.getX(d)>7.89&&o.getY(d)>.004&&o.getY(d)<.09&&o.getZ(d)>-5.85&&o.getZ(d)<-4.57,c=d=>o.getX(d)>7.88&&o.getX(d)<7.915&&o.getZ(d)>.705&&o.getZ(d)<.74&&o.getY(d)>3.9&&o.getY(d)<4.74,s=new Set,h=new Set,A=0,m=0;for(let d=0;d<t.count;d+=3){let u=[t.getX(d),t.getX(d+1),t.getX(d+2)];if(u.every(a)){for(let g=1;g<3;g++)t.setX(d+g,u[0]);A++}if(u.every(c)){for(let g=1;g<3;g++)t.setX(d+g,u[0]);m++}let l=u.every(r)?s:h;u.forEach(g=>l.add(g))}let f=0;for(let d of s)if(!h.has(d)){let u=o.getX(d),l=o.getY(d),g=o.getZ(d);n.setXY(d,(u+g)*Oa.run,Oa.v+Oa.height*(l-Pn.y[0])/(Pn.y[1]-Pn.y[0])),f++}return{count:f,shared:s.size-f,planks:A,ribbons:m}}function th(e,o,n,t=[],r=!1){let a=(w,x,B)=>new e.Vector3(w,x,B),c=[],s=[],h=[],A=null;function m(w,x,B,y){let v=new e.Color(y);for(let i of[w,x,B])c.push(i.x,i.y,i.z),s.push(v.r,v.g,v.b),A?h.push(...A(i)):h.push(0,0,0)}function f(w,x,B,y){let v=x.clone().sub(w).normalize(),i=v.clone().cross(Math.abs(v.z)<.9?a(0,0,1):a(0,1,0)).normalize(),E=v.clone().cross(i),C=I=>i.clone().multiplyScalar(B*Math.cos(I*Math.PI/3)).addScaledVector(E,B*Math.sin(I*Math.PI/3));for(let I=0;I<6;I++){let S=C(I),R=C(I+1),T=w.clone().add(S),z=x.clone().add(S),k=w.clone().add(R),Q=x.clone().add(R);m(T,k,z,y),m(k,Q,z,y),m(x,z,Q,y)}}function d(w){let x=new e.BufferGeometry;x.setAttribute("position",new e.Float32BufferAttribute(c,3)),x.setAttribute("color",new e.Float32BufferAttribute(s,3)),x.computeVertexNormals(),x.computeBoundingBox(),x.computeBoundingSphere();let B=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});x.setAttribute("mill",new e.Float32BufferAttribute(h,3)),B.customProgramCacheKey=()=>"painted-sills",B.onBeforeCompile=v=>{v.uniforms.uTimber=rr(),v.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),v.fragmentShader=ar+`varying vec3 vMill;
`+v.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)},o(B);let y=new e.Mesh(x,B);return y.name=w,y.userData.doorHardware=!1,y.userData.houseWarp=!0,y.userData.keepPainted=!0,y.receiveShadow=!0,n.add(y),y}let u=w=>{let x=w.geometry.boundingBox;return x.max.x-x.min.x<x.max.z-x.min.z?"gable":x.min.z>-3.52?"front":"rear"},l=0;function g(w,x,B,{door:y,pair:v,wall:i,underEave:E,sunk:C=0}){let I=x/2,S=B/2,R=y?.092:.066,T=[4601385,11045210,7760717,11835493,5589042];function z(M,L,N,W,$,J,re,q=T){let Z=$/2,oe=Math.min(.011,Z*.42),ie=[[-Z,J],[-Z,re-oe],[-Z+oe,re],[Z-oe,re],[Z,re-oe],[Z,J]],ee=++l*.381;function O(V){return ie.map(([P,F])=>{let _=M?w(L+P,N+V,F):w(L+V,N+P,F);return _.boardUV=[V+ee,P+F*.46+ee*.37,1],_})}let Y=O((M?-1:1)*W/2),G=O((M?1:-1)*W/2);A=V=>V.boardUV;for(let V=0;V<5;V++)m(Y[V],Y[V+1],G[V],q[V]),m(G[V],Y[V+1],G[V+1],q[V]),V>0&&V<5&&(m(Y[0],Y[V],Y[V+1],6047541),m(G[0],G[V],G[V+1],7559744));A=null}let k=[3615524,7821113,5325358,8874305,4272676],Q=I+(y?.006:-.025),D=2*(Q+R);for(let M of[-1,1]){let L=M*(Q+R/2);z(!0,L,0,B,R,-.028,.053-C),z(!0,M*(Q+.008),0,B,.016,.049,.067,k);for(let N of[S-.072,.082-S])f(w(L,N,.05),w(L,N,.058),.007,5193004)}if(E)i==="front"?(z(!1,0,S+.028,D,.056,-.026,.065),l+=2,z(!1,0,S+.064,D+.056,.022,.008,.094,k)):(l+=3,z(!1,0,S+.069,D+.104,.022,.008,.118,k));else{if(z(!1,0,S+.031,D,.062,-.026,.064),z(!1,0,S+.069,D+.044,.018,-.019,.077,k),z(!1,0,S+.095,D+.106,.034,-.025,y?.16:.108),v&&z(!0,0,0,B,.082,-.012,.063),y||v)return;z(!1,0,S+.117,D+.119,.013,.008,.116,k)}for(let M of[-S*.685,S*.67]){let L=Q-.011;f(w(L,M-.042,.071),w(L,M+.042,.071),.012,5784622),f(w(L,M+.028,.071),w(L,M+.043,.071),.013,12095838)}if(i==="front"){z(!1,0,-S-.026,D,.055,-.026,.053);return}z(!1,0,-S-.063,D-.071,.072,-.032,.054,k),z(!1,0,-S-.015,D+.102,.049,-.036,.157),z(!1,0,-S-.047,D+.067,.017,.021,.135,k);for(let M of[-1,1]){let L=M*(I-.053),N=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],W=re=>N.map(([q,Z])=>w(L+re*.025,q-S,Z)),$=W(-1),J=W(1);for(let re=1;re<$.length;re++)m($[re-1],J[re-1],$[re],5323305),m(J[re],J[re-1],$[re],6769974),re>1&&(m($[0],$[re-1],$[re],5654063),m(J[0],J[re-1],J[re],8480330))}}let p=Xd({v:a,tri:m,grain:w=>{A=w}}),b={};for(let w of[...t].sort((x,B)=>u(x).localeCompare(u(B)))){let T=function(k,Q,D,M,L){let N=D*.5,W=[[-M,-.003],[-M,L-.005],[-M*.65,L],[M*.65,L],[M,L-.005],[M,-.003]],$=W.map(([q,Z])=>k?R(Q+q,-N,Z):R(-N,Q+q,Z)),J=W.map(([q,Z])=>k?R(Q+q,N,Z):R(N,Q+q,Z)),re=k?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let q=0;q<5;q++)m($[q],$[q+1],J[q],re[q]),m(J[q],$[q+1],J[q+1],re[q])},x=u(w),B=b[x]??={start:c.length/3,count:0};if(!B.count&&r&&x!=="gable"){x==="front"?p.porch():p.rear();let k=nr[x==="front"?0:1];g((Q,D,M)=>a((k.x[0]+k.x[1])/2+k.side*Q,(k.y[0]+k.y[1])/2+D,k.hinge[1]+k.side*M),k.x[1]-k.x[0],k.y[1]-k.y[0],{door:!0,sunk:x==="rear"?.035:0})}let y=w.geometry.boundingBox,v=y.getCenter(a()),i=y.getSize(a()),E=i.z>i.x,C=E?a(Math.sign(v.x-1.47),0,0):a(0,0,Math.sign(v.z+3.52)),I=a(0,1,0).cross(C),S=Math.max(i.x,i.z),R=(k,Q,D)=>v.clone().addScaledVector(I,k).addScaledVector(C,D).setY(v.y+Q);f(R(-.038,.005,.036),R(.022,.005,.036),.009,6705206),f(R(.018,.005,.036),R(.03,.028,.04),.01,11962696),T(!0,0,.94*i.y,.016*S,.026),T(!1,0,.91*S,.009*i.y,.02);for(let k of[-1,1])T(!0,k*.452*S,.94*i.y,.012*S,.022),T(!1,k*.462*i.y,.92*S,.008*i.y,.023);x==="rear"&&v.y<2.4&&v.x>3?v.x<4.666&&g((k,Q,D)=>R(k-S*.5,Q,D),2*S,i.y,{pair:!0}):g(R,S,i.y,{wall:x,underEave:!E&&v.y>2.4}),B.count=c.length/3-B.start}c.length&&(d("window_beads").userData.sashRanges=b)}var{sin:ln,cos:Wr,PI:Bn,min:Wa,max:A0,hypot:oh}=Math,fl=2*Bn,ah=100,sh=200,bv={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},it=bv,ul={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},ih=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function ch(e,o){let[n,t]=ih(o),r=(A,m,f)=>[o.x[0]+A,o.y[0]+m,o.hinge[1]+o.side*f],a=[],c=e.count;e.shift=A=>{let m=r(...A);return a.push(m),m};function s(A,m){let f=e.index.length,d=r(...A);m();let u=0;for(let l=f;l<e.index.length;l+=3){let[g,p,b]=[0,1,2].map(w=>a[e.index[l+w]-c].map((x,B)=>x-d[B]));u+=g[0]*(p[1]*b[2]-p[2]*b[1])+g[1]*(p[2]*b[0]-p[0]*b[2])+g[2]*(p[0]*b[1]-p[1]*b[0])}if(u<0)for(let l=f;l<e.index.length;l+=3){let g=e.index[l+1];e.index[l+1]=e.index[l+2],e.index[l+2]=g}}function h(A,[m,f],d,u,{r:l=.005,id:g=1,kind:p=it.wood,edges:b=[p,p],rows:w=4,dip:x=0,ends:B=!0}={}){let y=(d[0]+d[1])/2,v=(d[1]-d[0])/2,i=(m+f)/2,E=(z,k)=>x&&k>y?x*A0(0,1-((z-i)/(.4*(f-m)))**2)**2:0,C=(z,k,Q)=>{let D=k-E(z,k);return A==="y"?[k,z,Q]:[z,D,Q]},I=l>0,S=I?[[[d[0]+l,u[1]],[d[1]-l,u[1]],p],[[d[1]-l,u[1]],[d[1],u[1]-l],it.arris],[[d[1],u[1]-l],[d[1],u[0]+l],b[1]],[[d[1],u[0]+l],[d[1]-l,u[0]],it.arris],[[d[1]-l,u[0]],[d[0]+l,u[0]],p],[[d[0]+l,u[0]],[d[0],u[0]+l],it.arris],[[d[0],u[0]+l],[d[0],u[1]-l],b[0]],[[d[0],u[1]-l],[d[0]+l,u[1]],it.arris]]:[[[d[0],u[1]],[d[1],u[1]],p],[[d[1],u[1]],[d[1],u[0]],b[1]],[[d[1],u[0]],[d[0],u[0]],p],[[d[0],u[0]],[d[0],u[1]],b[0]]],R=([z,k])=>[Wa(d[1]-l,A0(d[0]+l,z)),Wa(u[1]-l,A0(u[0]+l,k))],T=I?[[m,m+l,1,0],[m+l,f-l,w],[f-l,f,1,1]]:[[m,f,w]];e.id=g,s(C(i,y,(u[0]+u[1])/2),()=>{for(let[z,k,Q]of S)for(let[D,M,L,N]of T)e.net(L,1,(W,$)=>{let J=[z[0]+(k[0]-z[0])*W,z[1]+(k[1]-z[1])*W],re=D+(M-D)*$;(N===0&&$===0||N===1&&$===1)&&(J=R(J)),e.put(C(re,...J),re-i,J[0]-y,N===void 0?Q:it.arris)});if(B)for(let z of[m,f])e.net(1,1,(k,Q)=>e.put(C(z,d[0]+l+k*2*(v-l),u[0]+l+Q*(u[1]-u[0]-2*l)),k*2*v,Q*(u[1]-u[0]),it.end));if(B){let z=e.index.length;for(let k=z-6;k<z;k+=3){let Q=e.index[k+1];e.index[k+1]=e.index[k+2],e.index[k+2]=Q}}})}return{W:n,H:t,at:r,solid:s,stock:h}}function nh(e,o,n){let{a:t,y:r,w:a,tall:c}=e,s=a+n;if(!c)return Array.from({length:o+1},(m,f)=>[t+s*Wr(f/o*fl),r+s*ln(f/o*fl)]);let h=Array.from({length:o-5},(m,f)=>[t+s*Wr(f/(o-6)*Bn),r+.04+s*ln(f/(o-6)*Bn)]),A=r-c-n;return[...h,h.at(-1),[t-s,A],[t-s,A],[t+s,A],[t+s,A],h[0]]}function Cv(e,o,n){let t=ul[o.id],{W:r,H:a,solid:c,stock:s}=ch(e,o),h=-mc,A=0;t.planks.forEach((p,b)=>{let w=b===t.planks.length-1,x=w?r:A+p,B=.0011*ln(b*2.4+1);s("y",[.004,a],[A,x],[h-B,B],{r:n?.0058:0,id:b+1,edges:[b?it.dark:it.wood,w?it.wood:it.dark],rows:4}),A=x});for(let[p,b]of t.straps.entries()){s("a",[.046,r-.046],[b-t.ledge,b+t.ledge],[h-.03,h+.001],{r:n?.009:0,id:8+p,rows:4});let w=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],x=n?w:w.filter((B,y)=>[0,1,4,6,9,11,13].includes(y));if(e.id=20+p,c([.11,b,-.002],()=>{for(let B=0;B<(n?4:1);B++)e.net(x.length-1,1,(y,v,i,E)=>{let[C,I]=x[E],S=Wa(.0042,I*.45),R=.0062-.0016*C/.23,T=n?[[-I,-.002],[-I+S,R],[0,R+(C>.176?.0036:.0012)],[I-S,R],[I,-.002]][B+i]:[i?I:-I,.005];e.put([C,b+T[0],T[1]],C,T[0],it.iron)})}),c([0,b,0],()=>e.turned([0,b,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],it.iron,n?8:5)),n)for(let B of[.046,.118])c([B,b,.004],()=>e.turned([B,b,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],it.iron,7));if(n)for(let B=0;B<5;B++){let y=.105+B*(r-.21)/4;c([y,b,h-.029],()=>e.turned([y,b,h-.029],[0,0,-1],[[0,.008],[.0046,0]],it.iron,6))}}let{light:m}=t,f=n?m.tall?30:28:14;for(let[p,b]of[[.001,1],[h-.001,-1]]){e.id=30+b;let w=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],x=0,B=w.map(([E])=>nh(m,f,E));c([m.a,m.y,p],()=>e.net(w.length-1,B[0].length-1,(E,C,I,S)=>{I||(x=S?x+oh(w[S][0]-w[S-1][0],w[S][1]-w[S-1][1]):0),e.put([...B[S][I],p+b*w[S][1]],E*(m.tall?1.05:.75),x,it.turned)}));let y=nh(m,f,.001),v=p+b*.003;c([m.a,m.y,p-b*.02],()=>{let E=e.put([m.a,m.y,v],0,0,it.pane),C=y.map(([I,S])=>e.put([I,S,v],I-m.a,S-m.y,it.pane));for(let I=1;I<C.length;I++)e.index.push(E,C[I-1],C[I])});let i=(E,C,I)=>s(E,C,[I-.0055,I+.0055],b>0?[v-.002,v+.0105]:[v-.0105,v+.002],{r:n?.003:0,id:40,kind:it.turned,rows:1,ends:!1});m.tall?(i("y",[m.y-m.tall,m.y+.04+m.w],m.a),i("a",[m.a-m.w,m.a+m.w],m.y+.012)):(i("y",[m.y-m.w,m.y+m.w],m.a),i("a",[m.a-m.w,m.a+m.w],m.y))}let[d,u]=t.hand;for(let[p,b]of[[.001,1],[h-.001,-1]]){e.id=50;let w=(x,B)=>1+(B<.45?(t.ring?.115:.05)*Wr((t.ring?4:6)*x):0);if(c([d,u,p],()=>e.turned([d,u,p],[0,0,b],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],it.iron,n?20:8,w)),n){let x=u-.118;c([d,x,p],()=>e.turned([d,x,p],[0,0,b],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],it.iron,18,B=>1/oh(Wr(B)/.62,ln(B)/1.25)*1)),c([d,x,p],()=>e.turned([d,x+.006,p+b*.0046],[0,0,b],[[0,.0058],[2e-4,0]],it.dark,10)),c([d,x,p],()=>e.net(1,1,(B,y)=>e.put([d+(B-.5)*(.004+.004*(1-y)),x-.013+y*.018,p+b*.0048],0,0,it.dark)))}if(e.id=50+ah,c([d,u,p+b*.019],()=>e.turned([d,u,p+b*.019],[0,0,b],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],it.iron,n?12:6)),t.ring){let B=n?20:10,y=Array.from({length:B+1},(v,i)=>{let E=i/B*fl+Bn/2;return[d+.046*Wr(E),u-.046+.006+.046*ln(E),p+b*(.03-.012*(1-ln(E)))]});c([d,u-.046,p+b*.03],()=>e.cord(y,v=>.0056+.0026*ln(Bn*v)**4,it.iron,n?6:4,null,[0,0,1]))}else{let x=n?15:6,B=Array.from({length:x+1},(y,v)=>{let i=v/x,E=A0(0,i-.8)/.2;return[d-.15*Wa(i/.8,1)-.013*ln(E*Bn*.9),u+.01*ln(i*Bn)-.005*i-.016*(1-Wr(E*Bn*.9)),p+b*(.034+.01*ln(Wa(1,i*2.2)*Bn/2))]});c([d-.07,u,p+b*.04],()=>e.cord(B,y=>y<.001||y>.999?4e-4:.0118-.0052*y+.0022*ln(Bn*Wa(1,y/.8))**2,it.iron,n?8:5,y=>1+.16*Wr(2*y),[0,0,1]))}}let l=h-.003,g=u+.064;if(s("a",[r-.315,r-.031],[g-.0085,g+.0085],[l-.0085,l],{r:n?.0022:0,id:60+sh,kind:it.iron,rows:2}),e.id=61,n){c([r-.315,g,h],()=>e.turned([r-.305,g,h],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],it.iron,12));let p=r-.165;c([p,g+.012,h-.008],()=>e.cord([[p,g-.024,h+.002],[p,g-.024,h-.012],[p,g-.016,h-.0185],[p,g+.032,h-.0185],[p,g+.04,h-.012],[p,g+.04,h+.002]],.0048,it.iron,6,null,[1,0,0]))}}function Sv(e,o,n){let t=ul[o.id],{W:r,solid:a,stock:c}=ch(e,o),s=-mc,h=t.hand[1]+.064;c("a",[-.055,r+.055],[-.052,-.0015],[-.118,o.side>0?.03:.034],{r:n?.008:.004,id:70,kind:it.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,c("y",[h-.038,h+.034],[r-.0275,r-.024],[s-.036,s-.004],{r:.001,id:71,kind:it.iron,rows:1}),c("y",[h-.02,h-.009],[r-.04,r-.026],[s-.03,s-.003],{r:.002,id:71,kind:it.iron,rows:1}),a([r-.038,h,s-.016],()=>e.cord([[r-.036,h-.014,s-.016],[r-.043,h-.008,s-.016],[r-.046,h+.006,s-.016]],m=>.0045-.0015*m,it.iron,5,null,[0,0,1])));let A=yc[o.id];e.shift=m=>m,m1(e,A,o.side,n)}function lh(e,o,n){let t=ua();o(t,e,!0);let r=t.index.length;o(t,e,!1);let a=t.geometry(),c=a.index.array,s=new Se(c.slice(0,r),1),h=new Se(c.slice(r),1);return a.setIndex(s),a.computeBoundingBox(),a.computeBoundingSphere(),{geometry:a,lod:{near:s,far:null,on:"near",fine:[{error:n,index:h}]}}}var Mv=e=>lh(e,Cv,.006),Qv=e=>lh(e,Sv,.006),Rv=`
uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorLight; uniform vec4 uDoorHand; uniform vec2 uDoorStraps; uniform vec3 uDoorPale, uDoorDeep, uDoorMoves, uDoorLamp;
varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
float drHash(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float drNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(drHash(i),drHash(i+vec2(1.,0.)),f.x),mix(drHash(i+vec2(0.,1.)),drHash(i+1.),f.x),f.y); }

vec3 drOak(vec2 g,float id,vec3 pale,vec3 deep,float fine){
  float own=drHash(vec2(id,3.7)), sway=.006*sin(g.x*2.6+id*2.1);
  vec2 q=vec2(g.x+id*7.13,g.y+sway+id*.37);
  float wash=drNoise(q*vec2(1.7,8.)), run=drNoise(q*vec2(1.1,31.));
  float t=.52+.66*(wash-.5)+.40*(run-.5)+.34*(own-.5);
  vec3 c=mix(deep,pale,smoothstep(.10,.92,t));
  c*=1.+.17*(own-.5); c=mix(c,c*vec3(1.10,1.0,.86),smoothstep(.35,.8,drNoise(q*vec2(.9,3.)+5.)));
  float stroke=drNoise(q*vec2(1.5,44.)+9.), broken=smoothstep(.30,.55,drNoise(q*vec2(7.,120.)));
  c+=pale*.17*smoothstep(.62,.68,stroke)*broken; c*=1.-.15*smoothstep(.60,.67,drNoise(q*vec2(1.3,52.)+21.))*broken;
  return c*(1.+fine*.17*(drNoise(q*vec2(5.,260.))-.5));
}
float drBox(vec2 p,vec2 b){ vec2 d=abs(p)-b; return length(max(d,0.))+min(max(d.x,d.y),0.); }

float drLight(vec2 p){ vec2 q=p-uDoorLight.xy; if(uDoorLight.w<.001)return length(q)-uDoorLight.z; q.y-=.04; return q.y>0.?length(q)-uDoorLight.z:drBox(q+vec2(0.,.5*(uDoorLight.w+.04)),vec2(uDoorLight.z,.5*(uDoorLight.w+.04))); }

float drContact(vec2 p,float outer){
  vec2 s=p+vec2(.0025,.0055)*outer; float k=0.;
  for(int i=0;i<2;i++){ float y=i==0?uDoorStraps.x:uDoorStraps.y;
    if(outer>.5){ float w=mix(.030,.011,clamp(s.x/.168,0.,1.)); vec2 e=(s-vec2(.201,y))/vec2(.034,.026);
      k=max(k,1.-smoothstep(-.002,.015,min(drBox(s-vec2(.084,y),vec2(.084,w)),(length(e)-1.)*.026))); }
    else k=max(k,.8*(1.-smoothstep(0.,.030,drBox(s-vec2(.5*uDoorSize.x,y),vec2(.5*uDoorSize.x-.046,uDoorHand.w))))); }
  k=max(k,1.-smoothstep(.026,.052,drLight(s)));
  vec2 h=s-uDoorHand.xy; k=max(k,1.-smoothstep(.040,.064,length(h)));
  k=max(k,.9*(1.-smoothstep(-.002,.013,drBox(h+vec2(0.,.118),vec2(.012,.028)))));
  if(uDoorHand.z>.5)k=max(k,.55*(1.-smoothstep(.006,.020,abs(length(h+vec2(0.,.040))-.046))));
  else k=max(k,.55*(1.-smoothstep(.006,.024,drBox(h+vec2(.075,.004),vec2(.085,.004)))));
  if(outer<.5)k=max(k,.7*(1.-smoothstep(0.,.014,drBox(s-vec2(uDoorSize.x-.17,uDoorHand.y+.064),vec2(.14,.0085)))));
  return k;
}

vec3 drPane(vec2 g,vec3 e,float outer,float open){
  vec2 q=g/uDoorLight.z; vec2 pane=vec2(q.x>0.?1.:-1.,g.y>.012*step(.001,uDoorLight.w)?1.:-1.); float own=drHash(pane+uDoorLight.xy*9.);
  vec2 look=q-clamp(e.xy/max(abs(e.z),.25),-1.4,1.4)*.55+.10*vec2(sin(q.y*7.+own*6.),sin(q.x*6.+own*9.));
  float rim=max(0.,-drLight(uDoorLight.xy+g)), shade=smoothstep(.0,.030,rim);
  if(outer>.5){
    vec3 room=mix(vec3(.040,.021,.011),vec3(.66,.300,.080),.92*exp(-1.9*dot(look-vec2(.28,-.30),look-vec2(.28,-.30))));
    room*=.82+.36*own;
    float up=smoothstep(-.7,1.3,look.y+.45*look.x+.3*(own-.5));
    vec3 sky=mix(vec3(.17,.24,.29),vec3(.56,.66,.70),up);
    float face=1.-abs(e.z), k=mix(.03+.26*up*up,.72,face*face)+.35*open;
    vec3 c=mix(room,sky,clamp(k,0.,1.));
    float gleam=smoothstep(.13,.02,abs(look.x*.72+look.y-.30-.25*own))+.5*smoothstep(.05,.01,abs(look.x*.72+look.y+.05-.25*own));
    return (c+.13*gleam)*mix(.30,1.,shade);
  }
  float y=look.y*.55+.12; vec3 day=mix(vec3(.62,.72,.74),vec3(.30,.52,.74),smoothstep(.0,.9,y));
  day=mix(uDoorAt.w>0.?mix(vec3(.20,.29,.055),vec3(.46,.52,.14),smoothstep(-.9,-.1,y)):vec3(.17,.30,.38),day,smoothstep(-.05,.05,y+mix(.010,.05,step(0.,uDoorAt.w))*sin(look.x*5.)));
  day+=vec3(.20,.17,.12)*smoothstep(.12,.02,abs(look.x*.72+look.y-.2-.3*own));
  return day*1.05*mix(.50,1.,shade);
}
${p1}

vec3 doorPaint(vec3 p,vec4 m,vec3 n,vec3 e,float px,out float shine,out float lit){
  float kind=m.z, id=m.w, outer=smoothstep(-.044,-.010,p.z), fine=1.-smoothstep(.0012,.0060,px); shine=0.; lit=0.;
  if(kind>2.5&&kind<3.5||kind>8.5&&kind<9.5){
    float beat=drNoise(p.xy*140.+p.z*90.), warm=drNoise(p.xy*23.+p.z*17.+id);
    shine=.55+.5*beat*fine;
    if(kind>8.5){ shine=.8; float run=drNoise(vec2(p.x*74.+p.z*96.,p.y*13.+id)),pool=drNoise(p.xy*31.+p.z*44.); return mix(mix(vec3(.225,.110,.052),vec3(.330,.168,.080),warm),vec3(.176,.196,.146),.34*smoothstep(.34,.96,.55*run+.45*pool)*smoothstep(-.2,.7,n.y)); }
    return mix(vec3(.046,.041,.039),vec3(.090,.062,.043),smoothstep(.35,.8,warm))*(1.+.45*fine*(beat-.5));
  }
  if(kind>6.5&&kind<7.5)return vec3(.030,.017,.010);
  if(kind>3.5&&kind<4.5){ lit=1.; return drPane(m.xy,e,step(-.02,p.z),uDoorMoves.x); }
  if(kind>7.5&&kind<8.5){ lit=1.; return lampGlass(p,m,n,e,px); }
  if(kind>4.5&&kind<5.5){ shine=.10; vec3 deep=mix(vec3(.170,.066,.020),uDoorDeep*.52,outer); float way=length(n.xy); vec2 in_=normalize(uDoorLight.xy-p.xy+1e-4);
    return drOak(m.yx*vec2(1.,.4)+m.xy*vec2(.6,0.),id,deep*1.55,deep*.9,fine)*(1.+.34*n.y-.26*n.x)*mix(1.,.80,way*smoothstep(.2,.9,dot(normalize(n.xy+1e-4),in_))); }
  vec3 pale=mix(vec3(.440,.198,.066),uDoorPale,outer), deep=mix(vec3(.265,.098,.026),uDoorDeep,outer);
  if(kind>9.5){ pale=vec3(.330,.215,.115); deep=vec3(.180,.105,.050); }
  vec3 c=drOak(m.xy,id,pale,deep,fine);
  if(kind>1.5&&kind<2.5)c=drOak(m.yx,id,pale*.9,deep*.8,fine);
  if(kind>9.5){
    float mid=1.-smoothstep(.16,.44,abs(m.x)+.06*(drNoise(m.xy*vec2(9.,40.))-.5));
    return c*mix(vec3(.62,.60,.58),vec3(1.32,1.29,1.22),mid);
  }
  float rub=drNoise(vec2(m.x*7.+id*3.,id)), near=1.-smoothstep(.004,.016,px);
  if(kind>.5&&kind<1.5)c=mix(c,pale*vec3(1.22,1.18,1.12),near*(.30+.55*smoothstep(.3,.7,rub)));

  float foot=1.-smoothstep(.03,.30+.22*drNoise(vec2(p.x*24.,1.)),p.y), l=dot(c,vec3(.2126,.7152,.0722));
  c=mix(c,l*vec3(1.13,1.,.78),.50*foot*outer);
  c*=1.-.40*(1.-smoothstep(.0,.075+.05*rub,p.y));
  c*=1.+.17*(1.-smoothstep(.05,.21,length((p.xy-uDoorHand.xy)*vec2(1.,.75))));
  c*=1.-.16*smoothstep(uDoorSize.y-.16,uDoorSize.y,p.y)*outer;
  float flat_=smoothstep(.6,.9,abs(n.z));
  float onBoard=outer>.5?1.:smoothstep(-.050,-.0465,p.z);
  return c*(1.-.56*flat_*onBoard*drContact(p.xy,step(.5,outer)));
}

`;function rh(e,o,n,t){let r=ul[e.id],[a,c]=ih(e),s=yc[e.id],h=(u,l,g,p)=>({value:new zt(u,l,g,p)}),A=new Qt({name:n?"door "+e.id+" still":e.paint}),m={uDoorAt:h(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Qe(a,c)},uDoorLight:h(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:h(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new Qe(...r.straps)},uDoorPale:{value:new X(...r.pale)},uDoorDeep:{value:new X(...r.deep)},uDoorLamp:{value:new X(s.x,s.y,s.z)},uDoorMoves:t};A.onBeforeCompile=u=>{Object.assign(u.uniforms,m),u.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+u.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${ah}.?0.:own<${sh}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),u.fragmentShader=ga+Rv+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},A.customProgramCacheKey=()=>"the doors",o(A);let f=A.onBeforeCompile,d=A.customProgramCacheKey.bind(A);return A.onBeforeCompile=(u,l)=>{f(u,l),u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`
      {
        bool sill=vDoor.w>69.5&&vDoor.w<70.5;
        float roomSide=(sill?1.-smoothstep(-.040,-.012,vDoorP.z):vDoor.w>79.?0.:1.-smoothstep(-.044,-.012,vDoorP.z))*(1.-smoothstep(.10,.75,uDoorMoves.x));
        vec3 room=diffuseColor.rgb*vec3(.985,.985,.945)*(.86+.26*drN.y+.10*abs(drN.z)-.10*drN.x);
        if(sill)room*=vec3(.60,.52,.44)*mix(1.,.42,smoothstep(-.092,-.046,vDoorP.z));
        float sun=1.-roomSide, day=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
        outgoingLight=mix(outgoingLight,room,roomSide);

        if(drShine>.01){ vec3 ray=reflect(-drE,drN); float strip=smoothstep(.10,.55,ray.y)*(1.-smoothstep(.62,.95,ray.y)), graze=pow(1.-clamp(abs(dot(drN,drE)),0.,1.),3.);
          vec3 spark=mix(vec3(.95,.62,.30),mix(vec3(.50,.62,.74),vec3(1.15,.92,.62),day),sun);
          outgoingLight+=drShine*spark*(.105*strip+.10*graze+.30*pow(max(0.,dot(ray,normalize(vec3(.169,.242,.955)))),18.)*mix(.35,1.,day)); }
        if(uDoorAt.w<0.)outgoingLight+=diffuseColor.rgb*porchLight(vec3(uDoorAt.xy+vDoorP.xy,uDoorAt.z-vDoorP.z),vec3(drN.xy,-drN.z),length(vDoorEye))*(vDoor.w>79.?.6:1.9)*sun*(1.-.8*uDoorMoves.x);
        if(drLit>.5)outgoingLight=diffuseColor.rgb*mix(1.,.86+.16*day,step(vDoor.w,79.));
      }
      #include <opaque_fragment>`)},A.customProgramCacheKey=()=>d()+"-doors",A}function Ah(e,o,n,t){let r={value:new X},a=Mv(o),c=Qv(o);e.geometry.dispose(),e.geometry=a.geometry,e.material=rh(o,n,!1,r);let s=new _e(c.geometry,rh(o,n,!0,r));s.name="IQ_door_"+o.id;for(let[h,A]of[[e,a.lod],[s,c.lod]])Object.assign(h.userData,{lod:A,houseWarp:!0,keepPainted:!0,basic:h.material,doorMoves:r.value,doorHardware:h!==e}),h.receiveShadow=!0;return e.userData.beside=s,t.add(s),[e,s]}var{sin:Fs,cos:f0,PI:dl,max:fh,sqrt:kv}=Math,Ns=2*dl;function dh(e){let o=[],n=e()*Ns,t=(a,c,s)=>{let h=kv(1-c*c);o.push([h*f0(a),c,h*Fs(a),s])};t(n,.93+.06*e(),.7+.14*e());let r=6+Math.floor(e()*2.99);for(let a=0;a<r;a++)t(n+(a+.7*(e()-.5))/r*Ns,-.04+.3*e(),.76+.22*e());for(let a=0;a<4;a++)t(n+.6+(a+.8*(e()-.5))/4*Ns,.46+.26*e(),.78+.13*e());for(let a=0;a<5;a++)t(e()*Ns,.05+.8*e(),.9+.06*e());return o}function Dv(e,o,n,t,r=20){let a=0,c=0,s=0;for(let[h,A,m,f]of e){let d=fh(0,(h*o+A*n+m*t)/f);a+=d**r,d>c?(s=c,c=d):d>s&&(s=d)}return[a**(-1/r),fh(0,1-(c-s)/c/.1)]}var uh=-.42;function hh(e,o,n,t,r,a){let c=(A,m,f)=>{let d=f0(m)*f0(A),u=Fs(m),l=f0(m)*Fs(A),[g,p]=Dv(e,d,u,l),b=1+.012*Fs(9*d+5*u+e[0][3]*40)*Fs(7*l-8*u+e[1][3]*50);r(d*g*b,u*g*b,l*g*b,p,f)};for(let A=0;A<n;A++)for(let m=0;m<o;m++)c((m+A%2*.5)/o*Ns,uh+(dl/2-uh)*A/n,A);c(0,dl/2,n);for(let A=0;A+1<n;A++)for(let m=0;m<o;m++){let f=(m+1)%o,d=t+A*o;A%2?a.push(d+m,d+o+m,d+o+f,d+m,d+o+f,d+f):a.push(d+m,d+o+m,d+f,d+f,d+o+m,d+o+f)}let s=t+(n-1)*o,h=t+n*o;for(let A=0;A<o;A++)a.push(s+A,h,s+(A+1)%o)}var mh=`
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
`;var{sin:hl,cos:ml,PI:Tv,hypot:pl,abs:gl}=Math,Hs=2*Tv,xr=[10,-1],Ua={near:620,far:1e3,last:88,big:96},zv=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],ph=9;function Lv(e,o){if(zv.some(([r,a,c])=>pl(e-r,o-a)<c))return 0;let n=e-bt.centre[0],t=o-bt.centre[1];return gl(n*bt.axis[0]+t*bt.axis[1])<3.4&&gl(t*bt.axis[0]-n*bt.axis[1])<.95?0:1}function gh(e,o,n=()=>!1,t=!1,r=null){let a=7610,c=()=>{a=a+1831565813|0;let v=Math.imul(a^a>>>15,1|a);return v=v+Math.imul(v^v>>>7,61|v)^v,((v^v>>>14)>>>0)/4294967296},s=[],h=[],A=[],m=[],f=[],d=[],u=(v,i)=>{let E=e(v,i);return E??null},l=0,g=0;function p(v,i,E,C,I=.72,S=!1){let R=u(v,i),T=c()*.3,z=.62+.28*c(),k=.56+.34*c(),Q=(l*.618034+.21)%1,D=dh(c);if(R===null||R<o-.34||R>o+.3||n(v,i,E)||!Lv(v,i)||d.some(([q,Z,oe])=>pl(v-q,i-Z)<I*(E+oe)))return!1;if(d.push([v,i,E]),S)return l++,!0;let M=E>.115,L=E>.06,N=M?t?20:34:L?t?12:22:t?8:12,W=M?t?8:13:L?t?5:8:t?3:5,$=ml(C),J=hl(C),re=s.length/3;return hh(D,N,W,re,(q,Z,oe,ie)=>{let ee=E*q,O=E*z*oe,Y=v+$*ee-J*O,G=i+J*ee+$*O,V=R-.1*E+E*k*(Z+T*q*.5);s.push(Y,V,G),h.push(E),A.push(Q,ie),m.push(V-(u(Y,G)??R))},f),l++,M&&g++,!0}let b=v=>{let i=ml(v),E=hl(v),C=12,I=12;for(;I<60;){let S=u(xr[0]+i*I,xr[1]+E*I);if(S===null||S<o)break;C=I,I+=.4}if(I>=60)return null;for(let S=0;S<9;S++){let R=(C+I)/2,T=u(xr[0]+i*R,xr[1]+E*R);T!==null&&T>=o?C=R:I=R}return[xr[0]+i*C,xr[1]+E*C]},w=r?[-1,1].map(v=>Math.atan2(r.z+v*3.1-xr[1],r.x+1.4-xr[0])):[],x=v=>w.slice(0,2).some(i=>gl(Math.atan2(hl(v-i),ml(v-i)))<.26);for(let v=0;v<ph;v++){let i=(v+.5+.62*(c()-.5))/ph*Hs;(!r||!x(i))&&w.push(i)}for(let v of w){let i=b(v),E=b(v+.015);if(!i||!E)continue;let C=pl(E[0]-i[0],E[1]-i[1])||1,I=[(E[0]-i[0])/C,(E[1]-i[1])/C],S=[I[1],-I[0]],R=Math.atan2(I[1],I[0]),T=(Q,D)=>[i[0]+I[0]*Q+S[0]*D,i[1]+I[1]*Q+S[1]*D],z=.19+.09*c(),k=c()<.5?-1:1;if(p(...T(0,.1+.22*c()),z,R+.8*(c()-.5))){p(...T(k*z*(1.1+.3*c()),.04+.22*c()),z*(.62+.22*c()),R+1.4*(c()-.5)),p(...T(-k*z*(1.05+.4*c()),.2+.22*c()),z*(.4+.2*c()),c()*Hs),c()<.75&&p(...T(k*z*(1.9+.8*c()),.1+.4*c()),z*(.38+.22*c()),c()*Hs),c()<.6&&p(...T(-k*z*(2.6+1.6*c()),.28+.5*c()),z*(.45+.25*c()),c()*Hs);for(let Q=0;Q<9;Q++){let D=(c()+c()+c()-1.5)*1.5;p(...T(D,.02+.6*c()),.022+.042*c()*c()+.012*c(),c()*Hs,.9,t&&Q%2>0)}}}let B=new et;for(let[v,i,E]of[["position",s,3],["girth",h,1],["worn",A,2],["foot",m,1]])B.setAttribute(v,new $e(i,E));B.setIndex(f),B.computeVertexNormals();let y=new _e(B,new Qt);return y.name="shore_stones",y.userData.stones=l,y.userData.boulders=g,y.userData.lain=d,_v(y.material,o),y}function _v(e,o){e.customProgramCacheKey=()=>"crag-v795",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(Ua.far/Ua.last).toFixed(2)}, ${(Ua.far/Ua.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Ua.near}., ${Ua.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+A1+mh+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), .62)), vCrag.xyz, vCragAt.y - (${o.toFixed(4)}), vCrag.w);`)}}function vh(e,o){let n=e.index,t=e.attributes.position;if(!n)return 0;let r=new Map,a=[],c=new Int32Array(t.count);for(let x=0;x<t.count;x++){let B=[t.getX(x),t.getY(x),t.getZ(x)],y=B.map(v=>Math.round(v*1e4)).join();r.has(y)||(r.set(y,a.length),a.push(B)),c[x]=r.get(y)}let s=a.length,h=(x,B)=>x<B?x*s+B:B*s+x,A=new Map;for(let x=0;x<n.count;x+=3)for(let B=0;B<3;B++){let y=c[n.getX(x+B)],v=c[n.getX(x+(B+1)%3)];y!==v&&A.set(h(y,v),(A.get(h(y,v))||0)+1)}let m=[...A].filter(([,x])=>x===1).map(([x])=>[Math.floor(x/s),x%s]),f=[...new Set(m.flat())],d=new Map;for(let[x,B]of m){let y=a[x],v=a[B].map((C,I)=>C-y[I]),i=Math.hypot(...v);if(i<2*.004)continue;let E=[];for(let C of f){let I=[a[C][0]-y[0],a[C][1]-y[1],a[C][2]-y[2]],S=(I[0]*v[0]+I[1]*v[1]+I[2]*v[2])/i/i;S*i<.004||(1-S)*i<.004||Math.hypot(I[0]-S*v[0],I[1]-S*v[1],I[2]-S*v[2])<.001&&E.push(C)}E.length&&d.set(h(x,B),E)}if(!d.size)return 0;let u=[],l=[...c],g=[],p=x=>a[l[x]],b=x=>{for(let B=0;B<3;B++){let y=x[B],v=x[(B+1)%3],i=x[(B+2)%3],E=p(y),C=p(v),I=d.get(h(l[y],l[v]))||d.get(x.cut?.[B]);if(!I)continue;let S=C.map((W,$)=>W-E[$]),R=S[0]**2+S[1]**2+S[2]**2,T=W=>((a[W][0]-E[0])*S[0]+(a[W][1]-E[1])*S[1]+(a[W][2]-E[2])*S[2])/R,z=I.map(W=>[T(W),W]).filter(([W])=>W>1e-4&&W<1-1e-4).sort((W,$)=>W[0]-$[0]);if(!z.length)continue;let[k,Q]=z[z.length>>1],D=t.count+u.length,M=x.cut?.[B]??h(l[y],l[v]);u.push([y,v,k]),l.push(Q);let L=[y,D,i],N=[D,v,i];L.cut=[M,void 0,x.cut?.[(B+2)%3]],N.cut=[M,x.cut?.[(B+1)%3],void 0],b(L),b(N);return}g.push(x[0],x[1],x[2])};for(let x=0;x<n.count;x+=3)b([n.getX(x),n.getX(x+1),n.getX(x+2)]);let w=t.count+u.length;for(let[x,B]of Object.entries(e.attributes)){let y=B.itemSize,v=new o(new B.array.constructor(w*y),y,B.normalized);for(let i=0;i<t.count;i++)for(let E=0;E<y;E++)v.setComponent(i,E,B.getComponent(i,E));u.forEach(([i,E,C],I)=>{let S=t.count+I;for(let R=0;R<y;R++)v.setComponent(S,R,x==="position"?a[l[S]][R]:v.getComponent(i,R)*(1-C)+v.getComponent(E,R)*C)}),e.setAttribute(x,v)}return e.setIndex(new o(new(w>65535?Uint32Array:Uint16Array)(g),1)),u.length}function xh(e){let o=e.index,n=e.attributes.position;if(!o)return 0;let t=new Map,r=Int32Array.from({length:n.count},(m,f)=>f),a=m=>{for(;r[m]!==m;)m=r[m]=r[r[m]];return m};for(let m=0;m<n.count;m++){let f=[n.getX(m),n.getY(m),n.getZ(m)].map(d=>Math.round(d*1e3)).join();t.has(f)?r[a(m)]=a(t.get(f)):t.set(f,m)}for(let m=0;m<o.count;m+=3){let f=a(o.getX(m));r[a(o.getX(m+1))]=f,r[a(o.getX(m+2))]=f}let c=new Map;for(let m=0;m<o.count;m+=3){let f=a(o.getX(m)),d=c.get(f)||c.set(f,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(f);d.n++;for(let u=0;u<3;u++){let l=o.getX(m+u);[n.getX(l),n.getY(l),n.getZ(l)].forEach((g,p)=>{d.lo[p]=Math.min(d.lo[p],g),d.hi[p]=Math.max(d.hi[p],g)})}}let s=m=>{let f=c.get(m),[d,u,l]=f.hi.map((g,p)=>g-f.lo[p]);return f.n<=24&&d<.4&&l<.4&&d>.1&&l>.1&&u>4},h=[];for(let m=0;m<o.count;m+=3)s(a(o.getX(m)))||h.push(o.getX(m),o.getX(m+1),o.getX(m+2));let A=(o.count-h.length)/3;return A&&e.setIndex(new o.constructor(new o.array.constructor(h),1)),A}var yh={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var vl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var u0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var yr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var de={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var d0=new URLSearchParams(location.search).has("embed")&&window.parent!==window,wh=[],Eh=e=>{wh.push(e)},Jt=e=>{for(let o of wh)o(e);d0&&window.parent.postMessage({isola:"v1",...e},location.origin)},Ov={opening:!1};function Bh(e,o,n){return new Promise(t=>{let r=null,a=!1,c=()=>{clearTimeout(s),removeEventListener("message",h),t(r)},s=setTimeout(()=>{a||c()},2500);function h(A){A.origin!==location.origin||!A.data||(A.data.isola==="ack"?(a=!0,Ov.opening=!!A.data.opening):A.data.isola==="go"&&(A.data.world instanceof Blob&&(r=A.data.world),c()))}addEventListener("message",h),Jt({type:"hello",glb:e,build:o,bytes:n})})}function Ih(e){let o=e.geometry,{position:n,uv:t}=o.attributes;if(t?.count!==288||n.count!==t.count)return null;let r=Array.from({length:32},()=>new X),a=new Uint8Array(32),c=new X,s=new Se(new Float32Array(t.count*3),3);for(let l=0;l<t.count;l++){let g=Math.round(31*t.getX(l));if(g<0||g>31)return null;t.getY(l)<.99&&(r[g].add(c.fromBufferAttribute(n,l).applyMatrix4(e.matrixWorld)),a[g]++)}if(a.some(l=>l!==8))return null;let h=new X(.006,0,.06),A=new Float32Array(32),m=new X,f=0,d=0,u=0;for(let l=0;l<r.length;l++){let g=Math.max(0,(l-2)/29),p=4*g*(1-g);r[l].multiplyScalar(1/a[l]).addScaledVector(h,ko.smoothstep(g,.9,1)),l&&(c.subVectors(r[l],r[l-1]),A[l]=A[l-1]+c.length(),c.normalize(),m.addScaledVector(c,g-d),f+=c.y*(p-u)),d=g,u=p}if(Math.abs(f)<.01)return null;for(let l=0;l<t.count;l++){let g=Math.round(31*t.getX(l));s.setXYZ(l,Math.max(0,(g-2)/29),A[g],t.getY(l))}return o.setAttribute("cord",s),{eye:r[2],sag:m.divideScalar(f),tie:h}}var bh=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Ch=`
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
`;var{sin:qa,cos:h0,PI:Gs,abs:Vo,min:Xt,max:kt,hypot:Ps,floor:yl,sign:Wv}=Math,mt=(e,o,n)=>new X(e,o,n),Sh={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Uv=1,qv=2,Mh=3,Vv=4,Qh=5,Kv=6,Rh=7,kh=8,Dh=9,Th=10,Yv=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],jv={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Va=e=>e<=0?0:e>=12?13:e+.5,Jv=[-1,...Array.from({length:11},(e,o)=>(o-5)*.19),1],zh=(e,o,n,t,r)=>o+.5*r*(n-e+r*(2*e-5*o+4*n-t+r*(3*(o-n)+t-e))),Ws=(e,o)=>{if(e<0){let t=Ws(0,o),r=Ws(1,o);return t.map((a,c)=>2*a-r[c])}if(e>12){let t=Ws(12,o),r=Ws(11,o);return t.map((a,c)=>2*a-r[c])}if(e===0||e===12){let t=jv[e?1:-1][o];return[t[0],.0175,t[1]]}let n=Yv[Vo(e-6)][o];return[Jv[e],n[0],n[1]]},Xv=Array.from({length:7},(e,o)=>Array.from({length:15},(n,t)=>Ws(t-1,o))),An=(e,o)=>{let n=Xt(12.99999,kt(0,o*13)),t=Xt(11,kt(0,n<1.5?0:yl(n-.5))),r=Va(t),a=Va(t+1),c=a-r,s=(n-r)/c,h=Xv[e],A=(m,f)=>{let d=m?Va(m)-Va(m-1):1.5,u=m<12?Va(m+1)-Va(m):1.5,l=(h[m+1][f]-h[m][f])/d,g=(h[m+2][f]-h[m+1][f])/u;return(l*u+g*d)/(d+u)};return[0,1,2].map(m=>{let f=h[t+1][m],d=h[t+2][m],u=A(t,m)*c,l=A(t+1,m)*c,g=s*s,p=g*s;return(2*p-3*g+1)*f+(p-2*g+s)*u+(3*g-2*p)*d+(p-g)*l})},$v=(e,o)=>e<0?An(0,o).map((n,t)=>2*n-An(1,o)[t]):e>6?An(6,o).map((n,t)=>2*n-An(5,o)[t]):An(e,o),On=(e,o)=>{let n=Xt(5,yl(o)),t=o-n,r=[-1,0,1,2].map(a=>$v(n+a,e));return[0,1,2].map(a=>zh(r[0][a],r[1][a],r[2][a],r[3][a],t))},Us=(e,o)=>{let t=On(kt(0,e-.004),o),r=On(Xt(1,e+.004),o),a=On(e,kt(0,o-.05)),c=On(e,Xt(6,o+.05)),s=mt(r[0]-t[0],r[2]-t[2],r[1]-t[1]);return mt(c[0]-a[0],c[2]-a[2],c[1]-a[1]).cross(s).normalize().multiplyScalar(-1)},xl=e=>{let o=0,n=1;for(let t=0;t<24;t++){let r=(o+n)/2;An(4,r)[0]<e?o=r:n=r}return(o+n)/2},Ur=.027,m0=(e,o,n=Ur)=>{let t=On(e,o),r=Us(e,o);return mt(t[0]-r.x*n,t[2]-r.y*n,kt(.004,t[1]-r.z*n))},Os=e=>{let o=0,n=1;for(let t=0;t<24;t++){let r=(o+n)/2;An(6,r)[0]<e?o=r:n=r}return An(6,(o+n)/2)},Mo={x:.48,w:.05,y:.058,t:.0175};function Lh(e=!1){let{put:o,index:n,mesh:t}=ma(mt(1,1,1),e,900),[r,a]=Sh.c,[c,s]=Sh.axis,h=(w,x)=>x?mt(w.x*c-w.z*s,w.y,w.x*s+w.z*c):mt(r+w.x*c-w.z*s,.02+w.y,a+w.x*s+w.z*c),A=(w,x,B,y,v)=>v?n.push(w,B,x,w,y,B):n.push(w,x,B,w,B,y),m=(w,x)=>w*20+x,f=(w,x,B=0)=>{let y=kt(0,Xt(1,(Os(kt(-1.2,Xt(1.2,w)))[2]-x)/.2)),v=x<Mo.y-.01?.3*kt(0,1-kt(0,Vo(Vo(w)-Mo.x)-Mo.w)/.07):0,i=.26*kt(0,Xt(1,(Vo(w)-.8)/.25));return kt(.25,1-.38*y-v-i*(.4+.6*y))},d=e?26:46,u=.0062;for(let w of[1,-1])for(let x=0;x<6;x++)for(let B of[0,1]){let y=e?[0,.5,1]:[0,.33,.67,1],v=[],i=B?[...y.map(E=>[E,-Ur-u*.8*(1-E),0]),[1,-Ur-u*.8,1]]:[[0,-.001,1],[0,u-.0014,1],...y.map(E=>[E+(E?0:.02),u*(1-E),0])];for(let[E,C,I]of i){let S=[];for(let R=0;R<=d;R++){let T=R/d,z=T,k=Xt(6,x+E),Q=On(z,k),D=Us(z,k),M=Xt(1,Xt(z,1-z)*14),L=B?C:C*M,N=mt(Q[0]+D.x*L,Q[2]+D.y*L,kt(B?.003:0,Q[1]+D.z*L)),W=mt(0,1,0).addScaledVector(D,-D.y).normalize(),$=B?I?W.clone():D.clone().multiplyScalar(-1):I?W.clone().multiplyScalar(-1).addScaledVector(D,.35):D.clone();$.normalize(),N.z*=w,$.z*=w;let J=Q[0],re=(E-.5)*2,q=Ps(...An(x+1,z).map((Z,oe)=>Z-An(x,z)[oe]))/2;S.push(o(h(N),h($,1),[J,re*q,I?1:0,m(B?qv:Uv,x+(w<0?6:0))],[q,1,1.2,B?f(J,Q[2])*(I?.62:1):I?.5:1]))}v.push(S)}for(let E=0;E+1<v.length;E++){if(!B&&E===1)continue;let C=B&&E===v.length-2?w>0:w>0!=!!B;for(let I=0;I<d;I++)A(v[E][I],v[E+1][I],v[E+1][I+1],v[E][I+1],C)}}function l(w,x,B,y,v,{r:i=.004,caps:E=[1,1],shade:C=()=>1,h:I=null}={}){let S=e?1:2,R=4*(S+1),T=[],z=[];for(let N=0;N<=x;N++)z.push(B(N/x));let k=0,Q=z.map(([N,W],$)=>{let J=z[kt(0,$-1)][0],re=z[Xt(x,$+1)][0],q=re.clone().sub(J).normalize(),Z=W.clone().addScaledVector(q,-W.dot(q)).normalize();return[N,q,Z,q.clone().cross(Z)]}),D=z.reduce((N,W,$)=>N+($?W[0].distanceTo(z[$-1][0]):0),0),M=(N,W)=>{let[$,J,re,q]=Q[N],[Z,oe]=I?I(N/x):[y,v],ie=[],ee=Xt(i,Z*.8,oe*.8),O=W?ee*.45:0;for(let Y=0;Y<4;Y++)for(let G=0;G<=S;G++){let V=(Y+G/S)*Gs/2,P=[1,-1,-1,1][Y],F=[1,1,-1,-1][Y],_=h0(V),U=qa(V),ne=P*(Z-ee-O)+_*ee,se=F*(oe-ee-O)+U*ee,te=$.clone().addScaledVector(re,ne).addScaledVector(q,se),ce=re.clone().multiplyScalar(_).addScaledVector(q,U).addScaledVector(J,W*.8).normalize();ie.push(o(h(te),h(ce,1),[k-D/2,ne,se,w],[Z,oe,D/2,C(te,ce)]))}return ie},L=Xt(.0035,D/x*.3);for(let N=0;N<=x;N++)if(N&&(k+=z[N][0].distanceTo(z[N-1][0])),N===0&&E[0])T.push(M(0,-1)),Q[0][0]=Q[0][0].clone().addScaledVector(Q[0][1],L),T.push(M(0,0));else if(N===x&&E[1]){let W=Q[x][0].clone();Q[x][0]=W.clone().addScaledVector(Q[x][1],-L),T.push(M(x,0)),Q[x][0]=W,T.push(M(x,1))}else T.push(M(N,0));for(let N=0;N+1<T.length;N++)for(let W=0;W<R;W++)A(T[N][W],T[N][(W+1)%R],T[N+1][(W+1)%R],T[N+1][W]);for(let N of[0,1])if(E[N]){let W=T[N?T.length-1:0],[$,J]=Q[N?x:0],re=J.clone().multiplyScalar(N?1:-1),q=o(h($),h(re,1),[(N?1:-1)*D/2,0,0,w],[y,v,D/2,C($,re)]);for(let Z=0;Z<R;Z++)N?n.push(q,W[Z],W[(Z+1)%R]):n.push(q,W[(Z+1)%R],W[Z])}}let g=mt(0,0,1),p=mt(0,1,0);{let w=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],x=w.length-1,B=i=>{let E=Xt(x-1e-6,i*x),C=yl(E),I=E-C,S=T=>w[kt(0,Xt(x,T))];return[0,1].map(T=>zh(S(C-1)[T],S(C)[T],S(C+1)[T],S(C+2)[T],I))},y=i=>.026+.012*kt(0,Xt(1,(Vo(i)-.8)/.3)),v=i=>{let E=B(kt(0,i-.01)),C=B(Xt(1,i+.01)),I=Ps(C[0]-E[0],C[1]-E[1]);return[-(C[1]-E[1])/I,(C[0]-E[0])/I]};l(m(Rh,0),e?40:70,i=>{let E=B(i),C=v(i),I=y(E[0]);return[mt(E[0]+C[0]*I,E[1]+C[1]*I,0),g]},.0175,.03,{r:.006,h:i=>[.0175+.002*kt(0,Vo(i-.5)*2-.93)/.07,y(B(i)[0])]});for(let i of[1,-1])l(m(Rh,i>0?1:2),9,E=>{let C=i>0?1:0,I=E*5.9+.05,S=On(C,I);return[mt(S[0]-i*(.04-.006*E),S[2]+.012*(1-E),0),g]},.023,.016,{r:.004,shade:E=>f(E.x,E.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((w,x)=>{let B=xl(w);l(m(Mh,x),e?18:30,y=>{let v=y*2-1,i=Vo(v)*5.88,E=m0(B,i,Ur+.0085);if(i<.9){let C=m0(B,.9,Ur+.0085);E.y=kt(E.y,C.y)}return E.z*=Wv(v)||1,Vo(v)<.02&&(E.z=0),[E,mt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:y=>f(y.x,y.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([w,x],B)=>{let y=v=>-.0585+.078*v*v+.002*qa(B*2.1);l(m(Vv,B),e?6:12,v=>{let i=(v*2-1)*x;return[mt(i+.008*qa(B*3),y(i),w*(1-.1*(i/x)**2)),g]},.048,.0065,{r:.0035,shade:(v,i)=>f(v.x,v.y+.03)*(i.y<-.3?.5:1)*(1-.22*kt(0,(Vo(v.z)-.2)/.06))})});for(let w of[1,-1])l(m(Mh,w>0?10:11),e?10:18,x=>{let B=(x*2-1)*.74,y=xl(B),v=3,i=6;for(let C=0;C<18;C++){let I=(v+i)/2;On(y,I)[2]<.029?v=I:i=I}let E=m0(y,v,Ur+.021);return E.y=.029,E.z*=w,[E,p]},.0125,.0065,{r:.003,shade:x=>f(x.x,x.y)});for(let w of[1,-1]){let x=xl(w*Mo.x),B=4,y=6;for(let i=0;i<18;i++){let E=(B+y)/2;On(x,E)[2]<Mo.y?B=E:y=E}let v=m0(x,B,Ur+.004).z;l(m(kh,w>0?1:0),12,i=>[mt(w*Mo.x,Mo.y+.003*h0((i-.5)*Gs),(i*2-1)*v),mt(1,0,0)],Mo.w,Mo.t,{r:.006,shade:(i,E)=>(E.y<-.3?.42:1)*(1-.34*kt(0,(Vo(i.z)-.28)/.13))});for(let i of[1,-1]){let E=Os(w*Mo.x);l(m(kh,2+(w>0?2:0)+(i>0?1:0)),6,C=>{let I=C*Gs/2,S=E[2]-Mo.y-.012;return[mt(w*Mo.x,Mo.y+Mo.t+.004+S*(1-h0(I))*.92,i*(v-.004-.07*(1-qa(I))+.01*C)),mt(1,0,0)]},.0095,.009,{r:.003,h:C=>[.0095,.007+.009*qa(C*Gs)],shade:()=>.86})}}for(let w of[1,-1]){let x=(B,y,v)=>{let i=B,E=An(6,i),C=Us(i,5.9),I=Ps(C.x,C.z)||1,S=mt(C.x/I,0,C.z/I);return mt(E[0]+S.x*y,E[2]+v,kt(.012,E[1]+S.z*y)*w)};l(m(Qh,w>0?0:1),e?30:54,B=>{let y=Us(B,5.9),v=Ps(y.x,y.z)||1;return[x(B,-.0145,.0275),mt(y.x/v,.12,w*y.z/v)]},.0295,.0265,{r:.007,shade:(B,y)=>{let v=y.z*w<-.3;return y.y<-.4?.5:v?.74:1}}),l(m(Kv,w>0?0:1),e?30:54,B=>{let y=Us(B,5.8),v=Ps(y.x,y.z)||1;return[x(B,.0065,-.0165),mt(0,1,0).addScaledVector(mt(y.x/v,0,w*y.z/v),-.12)]},.0125,.0085,{r:.006,shade:(B,y)=>y.y<-.4?.72:1})}for(let[w,x,B]of[[1,.945,1.225],[-1,.93,1.262]]){let y=e?5:9,v=e?4:8,i=I=>kt(.003,Os(w*I)[1]-.03),E=(I,S)=>Os(w*I)[2]+.03+.008*(1-S*S),C=[];for(let I=0;I<=y;I++){let S=x+(B-x)*I/y,R=[];for(let T=0;T<=v;T++){let z=T/v*2-1,k=I===0?.035*(1-z*z):.035*(1-z*z)*(1-I/y)**2;R.push(o(h(mt(w*(S+k),E(S,z),z*i(S))),h(mt(0,1,.06*z).normalize(),1),[w*(S+k),z*i(S),0,m(Dh,w>0?0:1)],[i(S),1,1.3,1-.3*kt(0,Vo(z)-.72)/.28]))}C.push(R)}for(let I=0;I<y;I++)for(let S=0;S<v;S++)A(C[I][S],C[I][S+1],C[I+1][S+1],C[I+1][S],w<0);l(m(Dh,w>0?2:3),e?6:12,I=>{let S=I*2-1;return[mt(w*(x+.035*(1-S*S)),E(x,S)-.01,S*(i(x)+.006)),p]},.0125,.007,{r:.004,shade:(I,S)=>S.y<-.3?.5:.95})}for(let w of[1,-1]){let B=Os(.15),y=B[2]+.054,v=w*(B[1]-.016);l(m(Qh,w>0?2:3),4,E=>[mt(.15+(E-.5)*.17,y+.0045,v),g],.023,.0085,{r:.005});let i=E=>{let C=(E-.5)*1.36*Gs;return mt(.15+.024*qa(C)*(1+.1*Vo(E-.5)*2),y+.052-.03*h0(C),v)};l(m(Th,0),e?9:16,E=>[i(E),g],.0052,.0046,{r:.0044}),l(m(Th,1),2,E=>[mt(.15,y+.008+.016*E,v),g],.0064,.0064,{r:.006})}return t()}var _h=`
vec3 boatPaint(vec4 o,vec4 h,vec4 hull){
  float code=floor(o.w+.5),kind=floor(code/20.),n=code-kind*20.,px=length(fwidth(o.xyz)),near=1.-smoothstep(.0010,.0050,px),shade=mix(.24,1.,smoothstep(.2,1.,h.w));
  float s=o.y+o.z*1.31+code*.413,coarse=bnNoise(vec2(o.x*3.1+code*5.,s*82.)),fibre=bnNoise(vec2(o.x*10.,s*470.)),broad=bnNoise(vec2(o.x*1.5+code*2.,s*15.)),speck=bnNoise(vec2(o.x*55.+code,s*190.));
  float grain=(.76+.30*coarse+.20*broad)*(1.+near*.40*(fibre-.5));
  if(kind==10.){ float r=smoothstep(.45,.70,bnNoise(o.xy*160.+code)); float rubbed=smoothstep(.2,.9,o.y/max(h.x,.001))*near; return mix(mix(vec3(.112,.098,.080),vec3(.128,.066,.034),.55*r),vec3(.300,.278,.236),.60*rubbed)*(.82+.30*fibre)*shade; }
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
        float cut=abs(abs(o.x+.04)-.41+o.y*1.6); c*=1.-.40*(.45+.55*coarse)*(1.-smoothstep(.0006,.0016+px*.7,cut/1.89));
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
`;var pt={c:{value:new X(0,.02,0)},axis:{value:new Qe(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Fh(e,o={value:.02}){pt.level=o,e.then(n=>{pt.c.value.set(n.center[0],.02,n.center[1]);let t=0,r=[1,0];for(let a of n.polygon)for(let c of n.polygon){let s=c[0]-a[0],h=c[1]-a[1],A=s*s+h*h;A>t&&(t=A,r=[s,h])}pt.axis.value.set(r[0],r[1]).normalize(),pt.ready=!0}).catch(()=>{})}var Ka=e=>2*Math.PI/e;function Nh(e,o=pt.level.value){pt.heave.value=o-.02+.02*Math.sin(e*Ka(4.3))+.008*Math.sin(e*Ka(3.1)+1.3),pt.roll.value=.021*Math.sin(e*Ka(4.7)+.7)+.009*Math.sin(e*Ka(3.3)),pt.pitch.value=.012*Math.sin(e*Ka(3.9)+2)+.005*Math.sin(e*Ka(5)+.4)}function Hh(e,o,n){o.updateWorldMatrix(!0,!1);let t=n&&Ih(o),r={value:o.matrixWorld.clone().invert()},a=e.onBeforeCompile;e.onBeforeCompile=c=>{a&&a.call(e,c),Object.assign(c.uniforms,{uBoatC:pt.c,uBoatAxis:pt.axis,uBoatHeave:pt.heave,uBoatRoll:pt.roll,uBoatPitch:pt.pitch,uBoatInv:r}),t&&Object.assign(c.uniforms,{uEye:{value:t.eye},uSag:{value:t.sag},uTie:{value:t.tie}}),n||(c.uniforms.uBoatSea=pt.level);let s=t?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";c.vertexShader=s+(t?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${t?bh:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),c.fragmentShader=s+(n?"":pa+_h)+c.fragmentShader.replace("#include <opaque_fragment>",(t?Ch:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(t?"mooring":n?"rope":"hull-v482")}var{sin:Wn,cos:p0,PI:Zv,abs:qs,min:Gh,max:Ph}=Math,In=(e,o,n)=>new X(e,o,n),wl=Zv*2,qn={s:[-2.735,2.7],t:.446,top:.342,thick:.058},bn={t:.335,w:.083,y:[.118,.283]},Un={t:.372,w:.078,y:[.34,.418]},wr={r:.086,top:.876,foot:-1.25},qr={r:.097,top:.868,tie:.735},El={s:.092,t:.052,foot:-1.15},No={s:.128,w:.04,y:[.04,.116],t:.7},Oh=200,Bl=150,Il=100,ex=()=>{let e=[],[o,n]=qn.s,t=29,r=o,a=Array.from({length:t},(h,A)=>.15+.062*sr(A+3)),c=Array.from({length:t-1},(h,A)=>.007+.01*sr(A+71)),s=(n-o-c.reduce((h,A)=>h+A,0))/a.reduce((h,A)=>h+A,0);return a.forEach((h,A)=>{e.push({s:r+h*s/2,w:h*s/2,k:A}),r+=h*s+(c[A]||0)}),e};function Wh(e=!1){let{piece:o,bolt:n,put:t,index:r,mesh:a}=ma(In(1,1,1),e,Oh),[c,s]=bt.centre,[h,A]=bt.axis,m=In(h,0,A),f=In(-A,0,h),d=In(0,1,0),u=(x,B,y)=>In(c+h*x-A*B,y,s+A*x+h*B),l=1;for(let x of[-1,1])o(l++,u(qn.s[0]+.035,x*bn.t,(bn.y[0]+bn.y[1])/2),u(qn.s[1]-.04,x*bn.t,(bn.y[0]+bn.y[1])/2),d,(bn.y[1]-bn.y[0])/2,bn.w,{rows:14,r:.012,dark:(B,y)=>B>.02?.62:y*x>0?.8:.92});l=10;for(let{s:x,w:B,k:y}of ex()){let v=C=>sr(y*7+C)-.5,i=qn.top-qn.thick/2+.004*v(1),E=qn.t;o(l++,u(x+.006*v(2),-E+.02*v(3),i+.003*v(4)),u(x-.006*v(2),E+.02*v(5),i-.003*v(4)),m,B,qn.thick/2,{rows:9,r:.009,dark:(C,I,S,R)=>qs(S)>E-.014?.5:(qs(R)>.5?.5:1)*(I>0?.55:1)*(1-.3*Ph(0,Gh(1,(qs(S)-.25)/.05)))})}l=50;for(let x of[-1,1]){let B=x<0?.42:-.36,y=(Un.y[0]+Un.y[1])/2;for(let[v,i]of[[qn.s[0]-.012,B-.004],[B+.004,qn.s[1]+.012]]){let E=sr(l*3)-.5;o(l++,u(v,x*Un.t+.006*E,y),u(i,x*Un.t-.006*E,y+.003*E),f,Un.w,(Un.y[1]-Un.y[0])/2,{rows:16,r:.013,dark:(I,S)=>S>.01?.66:1});let C=Math.round((i-v)/.85);for(let I=0;I<C;I++)n(u(v+(i-v)*(I+.5)/C+.05*(sr(l*5+I)-.5),x*Un.t,Un.y[1]-6e-4),d,l*9+I-450)}}l=60;for(let x of[-1,1])for(let B of[-1,1])o(l++,u(x*bt.end[0],B*bt.end[1],El.foot),u(x*bt.end[0],B*bt.end[1],bn.y[0]+.004),m,El.s,El.t,{rows:6,r:.012,dark:(y,v,i)=>i>.52?.62:1});for(let x of[-1,1])o(l++,u(x*No.s,-No.t-.012*x,(No.y[0]+No.y[1])/2),u(x*No.s,No.t-.01*x,(No.y[0]+No.y[1])/2),m,No.w,(No.y[1]-No.y[0])/2,{rows:9,r:.01,dark:(B,y,v)=>qs(v)<.44?.52:1});let g=60;for(let x of[-1,1])for(let B of[-1,1])n(u(x*(No.s+No.w-4e-4),B*bt.middle,.078),m.clone().multiplyScalar(x),g++);l=Il;let p=[[.01,-.006],[-.008,.01]];[-1,1].forEach((x,B)=>o(l++,u(0,x*bt.middle,wr.foot),u(p[B][0],x*bt.middle+p[B][1],wr.top-.02*B),m,wr.r,wr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(y,v,i)=>{let E=(wr.foot+wr.top)/2+i;return E<.42&&E>.1&&v*x<0?.74:1}}));let[b,w]=bt.mooring;o(l++,u(b,w,wr.foot),u(b-.004,w+.006,qr.top),m,qr.r,qr.r,{round:!0,taper:.03,rows:14,r:.016,dark:(x,B,y)=>{let v=(wr.foot+qr.top)/2+y;return qs(v-qr.tie+.03)<.075?.66:1}});{let B=e?40:76,y=e?5:8,v=qr.r*.985+.0135*.82,i=2.62,E=Math.atan2(.48-w,2.645-b),C=[],I=0,S=null,R=null;for(let k=0;k<=B;k++){let Q=k/B,D=E-Q*i*wl,M=In(b+p0(D)*(v+.004*Wn(Q*40)),w+Wn(D)*(v+.004*Wn(Q*40)),qr.tie-.003-Q*i*.0135*1.92+.004*Wn(D*2+1));C.push(M)}{let k=C[B],Q=E-i*wl,D=In(p0(Q),Wn(Q),0),M=In(Wn(Q),-p0(Q),0);for(let L=1;L<=10;L++){let N=L/10;C.push(k.clone().addScaledVector(D,.016*Wn(N*2.4)).addScaledVector(M,.04*Wn(N*1.6)).add(In(0,0,-.19*N*(.45+.55*N))))}}let T=[];C.forEach((k,Q)=>{let D=u(k.x,k.y,k.z),M=C[Gh(Q+1,C.length-1)],L=C[Ph(Q-1,0)],N=u(M.x,M.y,M.z).sub(u(L.x,L.y,L.z)).normalize(),W=In(0,0,0);R=(R||d.clone()).addScaledVector(N,-(R||d).dot(N)).normalize(),W.crossVectors(N,R),S&&(I+=D.distanceTo(S)),S=D;let $=Q===C.length-1,J=Q>C.length-3?1.22:1;for(let re=0;re<y;re++){let q=re/y*wl,Z=R.clone().multiplyScalar(p0(q)).addScaledVector(W,Wn(q));T.push(t(D.clone().addScaledVector(Z,.0135*($?.55:J)),Z,[I,q,0,Bl],[.0135,.0135,1,Q<B?.86:1]))}});for(let k=0;k+1<C.length;k++)for(let Q=0;Q<y;Q++){let D=T[k*y+Q],M=T[k*y+(Q+1)%y],L=T[(k+1)*y+Q],N=T[(k+1)*y+(Q+1)%y];r.push(D,M,L,M,N,L)}let z=(C.length-1)*y;for(let k=1;k+1<y;k++)r.push(T[z],T[z+k+1],T[z+k])}return a()}var tx=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${Oh-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${Bl-.5}&&id<${Bl+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${Il-.5}&&id<${Il+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0015,.0045,endd),turnA=atan(o.z,o.y);
  float arris=round_?endd:min(max(h.x-abs(o.y),h.y-abs(o.z)),max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));
  vec2 heart=round_?h.xy*(own-.5)*.35:h.xy*vec2((own.x-.5)*2.,own.y>.5?1.4+own.x:-1.4-own.x),q=o.yz-heart-.016*vec2(bnNoise(vec2(o.x*1.7+id,1.))-.5,bnNoise(vec2(o.x*1.4,id+4.))-.5);
  float r=length(q),space=.0105+.0050*own.y,turn=r/space+1.2*bnNoise(vec2(r*50.,id*3.))+.6*bnNoise(vec2(o.x*2.1,r*28.+id));

  float s=round_?(abs(turnA)+.42*sin(turnA))*h.x+id*.7:o.y+o.z*1.37+id*.37, late=round_?1.-smoothstep(.27,.43,.75*bnNoise(vec2(o.x*2.1+id,s*30.))+.25*bnNoise(vec2(o.x*4.3,s*71.+id))):.5+.5*sin(6.2832*turn);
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
`;function Uh(e,o){let n=e.onBeforeCompile;e.onBeforeCompile=t=>{n.call(e,t),t.uniforms.uPierSea=o,t.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),t.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Of+pa+tx+t.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-round"}function qh(e,o){let{geometry:n}=e,{position:t,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements;if(Math.abs(a[1])+Math.abs(a[9])+Math.abs(a[4])+Math.abs(a[6])>.001||a[5]<=0)return;let c=1.538,s=.31,h=c+s,A=0;for(let m=0;m<t.count;m++){let f=t.getY(m)*a[5]+a[13];if(f>h||f<c-.002)continue;let d=t.getX(m)*a[0]+t.getZ(m)*a[8]+a[12],u=t.getX(m)*a[2]+t.getZ(m)*a[10]+a[14],l=c-o(d,u)+.045;if(!(l<=0||l>.61)){if(t.setY(m,t.getY(m)-l*(h-f)/(s*a[5])),r){let g=r.getX(m),p=r.getY(m)/(1+l/s),b=r.getZ(m),w=1/Math.max(1e-4,Math.sqrt(g*g+p*p+b*b));r.setXYZ(m,g*w,p*w,b*w)}A++}}return A&&(t.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),A}function Vh(e,o,n,t,r,a){let c=e.position,s=e._root3q,h=t.elements,A=c.array,m=s.array;if(!(A instanceof Int16Array&&c.normalized&&m instanceof Int16Array))return()=>null;let f=c.isInterleavedBufferAttribute?c.data.stride:c.itemSize,d=c.offset||0,u=n.x/32767,l=n.y/32767,g=n.z/32767,p=h[0]/32767,b=h[5]/32767,w=h[10]/32767,x=r<=2.04?[2.04]:[1,4,8];function B(y,v,i,E,C,I,S){for(let R=y;R<v;R++){let T=o[R],z=o[R+1];if(T===z)continue;let k=m[T*4+3]*(8/32767);if(!k)continue;let Q=h[12]+m[T*4]*p,D=h[13]+m[T*4+1]*b,M=h[14]+m[T*4+2]*w,L=(m[4*T]+32768>>11)*32+(m[4*T+2]+32768>>11),N=i[L];if(!N){N=new Float64Array(2+x.length*4);for(let ie=0;ie<N.length;ie+=2)N[ie]=1/0,N[ie+1]=-1/0;i[L]=N,N.number=E.push(N)-1}S[R-y]=N.number,C[0]=Math.min(C[0],Q),C[2]=Math.min(C[2],M),I[0]=Math.max(I[0],Q),I[2]=Math.max(I[2],M);let W=0,$=0,J=0,re=0,q=0,Z=0;for(let ie=T*f+d,ee=z*f+d;ie<ee;ie+=f){let O=A[ie],Y=A[ie+2];W=Math.min(W,O),$=Math.max($,O),J=Math.min(J,Y),re=Math.max(re,Y);let G=A[ie+1];q=Math.min(q,G),Z=Math.max(Z,G)}let oe=l*Math.min(1,k);N[0]=Math.min(N[0],D+q*oe),N[1]=Math.max(N[1],D+Z*oe);for(let ie=0;ie<x.length;ie++){let ee=Math.min(k,x[ie]),O=2+ie*4;N[O]=Math.min(N[O],Q+W*u*ee),N[O+1]=Math.max(N[O+1],Q+$*u*ee),N[O+2]=Math.min(N[O+2],M+J*g*ee),N[O+3]=Math.max(N[O+3],M+re*g*ee)}}}return(y,v)=>{let i=[],E=x.map(()=>[]),C=[1/0,0,1/0],I=[-1/0,0,-1/0],S=new Uint16Array(v-y);B(y,v,[],i,C,I,S);for(let R of i)for(let T=0;T<x.length;T++){let z=new ht,k=2+T*4;z.min.set(R[k]-.39,R[0]-.19,R[k+2]-.39),z.max.set(R[k+1]+.39,R[1]+.02,R[k+3]+.39),E[T].push(z)}return{min:C,max:I,groups:E,knobs:a,tileOf:S}}}var Kh={path_shale:.08,path_grass:.07,rod_fittings:.08},Vs=[],bl=new bo;function Yh(e){return Vs.length=0,e.traverse(o=>{o.isMesh&&Kh[o.name]&&Vs.push(o)}),Vs}function ox(e,o,n){let t=e.geometry;return t.boundingSphere||t.computeBoundingSphere(),bl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),bl.center.distanceTo(o)-bl.radius>Kh[e.name]*n}function jh(e,o,n,t=()=>null,r=()=>[],a=null,c=()=>null,s=()=>null){let h=new We,A=new Ao,m=[],f=new We,d=new Ao,u=new X,l=new Qe,g=0,p=[];function b(E,C,I,S){let R=p[g-1]||={at:new We().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return C&&R.look&&R.at.equals(E)&&R.block===I&&R.bank===S&&(!I||I.solid)||(R.n++,R.at.copy(E),R.look=C,R.block=I,R.bank=S),R.n}let w=ki(new We);function x(){for(;m.length;)m.pop().isolaOccluded=!1}function B(E,C=!1){if(a)for(let I of a.bodies)I.mesh.isolaRanges=!C&&E>0&&I.shown?.[E-1]||null;for(let I of o)I.mesh.isolaRanges=E>0&&I.runs?.[E-1]?.live?I.runs[E-1]:null}let y=e.onBeforeRender,v=e.onAfterShadows,i=e.onAfterRender;return e.onBeforeRender=function(E,C,I){y.apply(this,arguments),g++;let S=n.bladeView!==!1&&!n.lodRangeOff&&I.isPerspectiveCamera&&!I.isArrayCamera;S&&A.setFromProjectionMatrix(h.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse));let R=S&&n.houseHides!==!1?t(I):null,T=S&&n.bankHides!==!1?s(I):null,z=T?R?{hides:M=>T.hides(M)||R.hides(M)}:T:R,k=S&&a?c(I):null,Q=b(h,S,R,T);for(let M of o){let{mesh:L,c:N,width:W}=M;if(!N.cells)continue;let $=(M.runs||=[])[g-1]||={starts:new Int32Array(N.cells.first.length),counts:new Int32Array(N.cells.first.length),count:0,live:!1};if($.live=!n.lodRangeOff,!$.live||!L.visible||L.isolaOccluded)continue;let J=N.cells.groups[W];($.sight!==Q||$.boxes!==J||$.culled!==L.frustumCulled||!B1($.pass,M.pass))&&(I1(M,J,S&&L.frustumCulled?A:null,L.frustumCulled?z:null,$),$.sight=Q,$.boxes=J,$.culled=L.frustumCulled,$.pass=M.pass),!$.count&&S&&L.frustumCulled&&(L.isolaOccluded=!0,m.push(L))}let D=null;if(a)for(let M of a.bodies){let{mesh:L}=M,N=M.shown||=[];S&&M.frame&&M.frame!==D&&(D=M.frame,d.setFromProjectionMatrix(f.copy(M.frame).invert().premultiply(h)),E?.getDrawingBufferSize&&n.roomLevels!==!1?(u.setFromMatrixPosition(I.matrixWorld).applyMatrix4(M.frame),u.grain=C1.px/(.5*I.projectionMatrix.elements[5]*E.getDrawingBufferSize(l).y)):u.grain=0),S&&L.userData.early&&L.visible&&L.onBeforeRender(E,C,I);let W=S&&n.bodyRuns!==!1&&L.visible&&!L.isolaOccluded?a.pass(M,g-1,M.frame?d:A,M.indoors?k:M.house&&R?.solid?n.houseSelf===!1?null:R.self||null:R,M.frame?u:null,k||R&&!R.solid?0:Q):null;N[g-1]=W,W&&!W.count&&(L.isolaOccluded=!0,m.push(L))}if(S&&Vs.length&&E?.getDrawingBufferSize&&n.faint!==!1){u.setFromMatrixPosition(I.matrixWorld);let M=.5*Math.abs(I.projectionMatrix.elements[5])*(E.getRenderTarget()?.height||E.getDrawingBufferSize(l).y);for(let L of Vs)L.visible&&!L.isolaOccluded&&ox(L,u,M)&&(L.isolaOccluded=!0,m.push(L))}if(R?.solid)for(let{mesh:M,drift:L}of r())M.visible&&!M.isolaOccluded&&M.geometry.boundingBox&&R.hides(w.local(M,L))&&(M.isolaOccluded=!0,m.push(M));B(g,!0)},e.onAfterShadows=function(){x(),B(g),v&&v.apply(this,arguments)},e.onAfterRender=function(){i&&i.apply(this,arguments),g=Math.max(0,g-1),B(g)},()=>{x(),g=0,B(0)}}function g0(e){let o=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||o.some(([,A])=>A.isInterleavedBufferAttribute||A.isInstancedBufferAttribute||A.isGLBufferAttribute||!A.array||A.count!==n))return e;let t=o.map(([,A])=>({bytes:new Uint8Array(A.array.buffer,A.array.byteOffset,A.array.byteLength),size:A.itemSize*A.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),a=r.length-1,c=new(n>65535?Uint32Array:Uint16Array)(n),s=[],h=(A,m)=>{for(let{bytes:f,size:d}of t)for(let u=0,l=A*d,g=m*d;u<d;u++)if(f[l+u]!==f[g+u])return!1;return!0};for(let A=0;A<n;A++){let m=2166136261;for(let{bytes:d,size:u}of t)for(let l=A*u,g=l+u;l<g;l++)m=Math.imul(m^d[l],16777619);let f=(m^m>>>15)&a;for(;r[f]>=0&&!h(A,s[r[f]]);)f=f+1&a;r[f]<0&&(r[f]=s.length,s.push(A)),c[A]=r[f]}if(s.length>n*.9)return e;for(let[A,m]of o){let f=new m.array.constructor(s.length*m.itemSize);s.forEach((d,u)=>f.set(m.array.subarray(d*m.itemSize,(d+1)*m.itemSize),u*m.itemSize)),e.setAttribute(A,new Se(f,m.itemSize,m.normalized))}return e.setIndex(new Se(c,1)),e}var Ks=-3.52,Jh=.812,v0=.28,nx=.015,{abs:rx,floor:Xh,max:ax,min:$h,round:Zh}=Math;function sx(e){let o=wt.x[0]+.12,n=wt.x[1]-.12,t=$h(Ks-wt.z[0],wt.z[1]-Ks)-.12,r=Zh((n-o)/v0),a=Zh((t-.06)/v0),c=new X,s=[],h=[],A=[0,1].map(()=>new Float32Array((r+1)*(a+1)).fill(1/0));for(let[m,f]of e)for(let d=0;d<m.count;d++){c.fromBufferAttribute(m,d).applyMatrix4(f);let u=rx(c.z-Ks),l=Xh((c.x-o)/v0),g=Xh((u-.06)/v0),p=c.y+Jh*u,b=A[c.z>Ks?1:0];for(let w of[l,l+1])for(let x of[g,g+1])w>=0&&w<=r&&x>=0&&x<=a&&(b[x*(r+1)+w]=$h(b[x*(r+1)+w],p))}return A.forEach((m,f)=>{let d=s.length/3,u=0;for(let l of m)l<1/0&&(u=ax(u,l));if(u)for(let l=0;l<=a;l++)for(let g=0;g<=r;g++){let p=m[l*(r+1)+g],b=.06+(t-.06)*l/a;if(s.push(o+(n-o)*g/r,(p<1/0?p:u-.25)-Jh*b-nx,Ks+(f?b:-b)),g&&l){let w=d+l*(r+1)+g;h.push(w,w-1,w-r-1,w-1,w-r-2,w-r-1)}}}),{pos:s,index:h}}function em(e,o,n){let t=new We().copy(n.matrixWorld).invert(),r=[];e.traverse(A=>{let m=A.material?.name,f=A.isMesh&&A.geometry.attributes.position;f&&(m===o.materials.roofPaint1||m===o.materials.roofPaint2)&&(f.array||f.data?.array)&&(A.updateWorldMatrix(!0,!1),r.push([f,t.clone().multiply(A.matrixWorld)]))});let{pos:a,index:c}=sx(r);if(!c.length)return null;let s=new et;s.setAttribute("position",new $e(a,3)),s.setAttribute("normal",new $e(a.map((A,m)=>m%3===1?1:0),3)),s.setIndex(c);let h=new _e(s,new Qt({color:3809557,side:rt}));return h.name="The boards under the tiles",h.userData.houseWarp=h.userData.keepPainted=!0,n.add(h),h}var ix=({planes:e},{min:o,max:n})=>!!e&&e.every(({normal:{x:t,y:r,z:a},constant:c})=>t*(t>0?o.x:n.x)+r*(r>0?o.y:n.y)+a*(a>0?o.z:n.z)+c>=1e-6),Cl=128,rm=2400,tm=2;function cx(e,o=rm){let n=e.geometry,t=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&t&&!t.isGLBufferAttribute&&(t.isInterleavedBufferAttribute?t.data.array:t.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:t.count)>=o*3)}var lx=new We;function om(e,o,n,t=e.geometry.attributes.position,r=null){let a=(r?lx.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,c=o?o.length:t.count,s=t.isInterleavedBufferAttribute?t.data.array:t.array,h=t.isInterleavedBufferAttribute?t.data.stride:t.itemSize,A=t.offset||0,m=t.normalized?s instanceof Int16Array?1/32767:s instanceof Uint16Array?1/65535:s instanceof Int8Array?1/127:1/255:1,f=[];for(let d=0;d<c;d+=Cl*3){let u=new ht,{min:l,max:g}=u;for(let p=d,b=Math.min(c,d+Cl*3);p<b;p++){let w=(o?o[p]:p)*h+A,x=s[w]*m,B=s[w+1]*m,y=s[w+2]*m,v=a[0]*x+a[4]*B+a[8]*y+a[12],i=a[1]*x+a[5]*B+a[9]*y+a[13],E=a[2]*x+a[6]*B+a[10]*y+a[14];v<l.x&&(l.x=v),v>g.x&&(g.x=v),i<l.y&&(l.y=i),i>g.y&&(g.y=i),E<l.z&&(l.z=E),E>g.z&&(g.z=E)}f.push(u.expandByScalar(n))}return f}function am(){let e=[],o=new WeakSet,n=[],t={};function r(f,d=.02,u=!1){if(o.has(f)||!cx(f,u||f.userData.houseWarp?1:rm))return null;o.add(f),f.updateWorldMatrix(!0,!1);let l=f.geometry,g=new Map,p=f.matrixWorld.clone(),b=u?.isMatrix4?n.find(x=>x.equals(u))||n[n.push(u.clone())-1]:null;for(let x of new Set([l.index,f.userData.lod?.near,f.userData.lod?.far,...(f.userData.lod?.fine||[]).map(B=>B.index)])){if(x===void 0||x&&!x.array)continue;let B=om(f,x?x.array:null,d,void 0,b),y=new ht;for(let v of B)y.union(v),b&&(v.room=!0,v.slack=Math.max(0,d-.02));g.set(x||t,{boxes:B,all:y,bytes:x?x.array.BYTES_PER_ELEMENT:1,count:x?x.count:l.attributes.position.count})}let w={mesh:f,g:l,at:p,levels:g,runs:[],stray:d,indoors:!!u,frame:b,house:!!f.userData.houseWarp,own:f.onBeforeRender!==la.prototype.onBeforeRender&&!f.userData.early,most:Math.max(...[...g.values()].map(x=>x.boxes.length))};return e.push(w),w}function a(f,d=null){let u=e.find(b=>b.mesh===f),l=f.userData.lod,g=f.geometry.attributes.position;if(!u||!l||!u.at.equals(f.matrixWorld))return;let p=d?{array:d,itemSize:3,count:d.length/3}:g;if(p.isInterleavedBufferAttribute?p.data.array:p.array){for(let b of[l.near,l.far,...(l.fine||[]).map(w=>w.index)])if(b?.array&&!u.levels.has(b)){let w=om(f,b.array,u.stray,p,u.frame),x=new ht;for(let B of w)x.union(B),u.frame&&(B.room=!0,B.slack=Math.max(0,u.stray-.02));u.levels.set(b,{boxes:w,all:x,bytes:b.array.BYTES_PER_ELEMENT,count:b.count}),w.length>u.most&&(u.most=w.length,u.runs.length=0)}}}function c(f,d,{whole:u,ranges:l,boxes:g,levels:p},b){let w=e.find(y=>y.mesh===f);if(!w||!w.frame||w.own||!w.levels.has(f.geometry.index))return!1;let x=[],B=new ht;for(let y=0;y<g.length;y+=6){let v=new ht;v.min.fromArray(g,y),v.max.fromArray(g,y+3),v.expandByScalar(w.stray),v.room=!0,v.slack=Math.max(0,w.stray-.02),x.push(v),B.union(v)}return w.levels.set(d,{boxes:x,all:B,bytes:d.array.BYTES_PER_ELEMENT,count:u,ranges:l,levels:p,errors:b}),x.length>w.most&&(w.most=x.length,w.runs.length=0),f.geometry.setIndex(d),f.geometry.setDrawRange(0,u),!0}let s={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function h(f,d,u,l,g=null,p=0){let{mesh:b,g:w,at:x}=f,B=b.geometry===w?f.levels.get(w.index||t):null;if(!B||!b.frustumCulled||!x.equals(b.matrixWorld))return null;let{count:y}=B,v=f.runs[d]||={starts:new Int32Array(f.most),counts:new Int32Array(f.most),count:0,drawn:0},i=Math.max(0,w.drawRange.start),E=Math.min(y,i+w.drawRange.count),C=g?g.grain:0;return p&&v.sight===p&&v.level===B&&v.block===l&&v.grain===C&&v.from===i&&v.upto===E?v.said:(v.sight=p,v.level=B,v.block=l,v.grain=C,v.from=i,v.upto=E,v.said=A(f,B,v,u,l,g,i,E))}function A(f,d,u,l,g,p,b,w){let{boxes:x,bytes:B}=d;if(u.count=u.drawn=0,!l.intersectsBox(d.all))return u;let y=ix(l,d.all);if(g?.apart?.(d.all)&&(g=null),f.own)return x.some(I=>(y||l.intersectsBox(I))&&!(g&&g.hides(I)))?null:s;if(d.ranges){let{ranges:I,levels:S,errors:R}=d,T=0,z=-1;for(let k=0;k<x.length;k++){let Q=x[k];if(!(y||l.intersectsBox(Q))||g&&g.hides(Q))continue;let D=0;if(p){let N=Math.max(Q.min.x-p.x,0,p.x-Q.max.x),W=Math.max(Q.min.y-p.y,0,p.y-Q.max.y),$=Math.max(Q.min.z-p.z,0,p.z-Q.max.z),J=Math.sqrt(N*N+W*W+$*$)*p.grain;for(;D<R.length&&R[D]<=J;)D++}let M=I[(k*S+D)*2],L=I[(k*S+D)*2+1];L&&(M===z?u.counts[T-1]+=L:(u.starts[T]=M*B,u.counts[T++]=L),z=M+L,u.drawn+=L)}return u.count=T,u}let v=Cl*3,i=0,E=-tm-2,C=0;for(let I=Math.floor(b/v),S=Math.min(x.length,Math.ceil(w/v));I<S;I++){if(!(y||l.intersectsBox(x[I]))||g&&g.hides(x[I]))continue;let R=Math.max(b,I*v),T=Math.min(w,(I+1)*v);i&&I-E<=tm+1?u.counts[i-1]+=T-C:(u.starts[i]=R*B,u.counts[i++]=T-R),E=I,C=T}u.count=i;for(let I=0;I<i;I++)u.drawn+=u.counts[I];return u}return{add:r,boxesNow:f=>e.find(u=>u.mesh===f&&!u.frame)?.levels.get(f.geometry.index||t)?.boxes||null,has:f=>e.some(d=>d.mesh===f),levelsOf:a,graded:c,pass:h,bodies:e}}var nm={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Ys(e,o){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(nm[e.name])return nm[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===o.materials.pier||n==="WEB_island_mat"?.15:0}var{abs:x0,atan2:y0,ceil:sm,cos:Sl,floor:js,max:Js,min:Ax,PI:Ml,sin:Ql,sqrt:im}=Math,w0=(e,o)=>im(e*e+o*o),Ho=300,Ya=.5,fx=84,Er=sm(fx/Ya),ux=.06,dx=.1,Rl=.06,hx=0;function cm(e,o=.02){let{N:n,x0:t,z0:r,cw:a,ch:c,h:s}=e,h=new Float32Array(Ho*Er),A=new Float32Array(Ho),m=NaN,f=0,d=0,u=0,l=2*Ml/Ho,g=0,p=!0,b=0,w=new Float64Array(n*n).fill(-9);for(let I=0;I<n-1;I++)for(let S=0;S<n-1;S++){let R=I*n+S;w[R]=Ax(s[R],s[R+1],s[R+n],s[R+n+1])}let x=new Float64Array(Er),B=new Float64Array(Er),y=new Int32Array(Ho);function v(I){y[I]=b;let S=n-1,R=o+ux,T=Sl(u+I*l),z=Ql(u+I*l),k=-1/0,Q=p,D=0;for(let M=0,L=I*Er;M<Er;M++,L++){let N=x[M],W=js((m+T*N-t)/a-.5),$=js((d+z*N-r)/c-.5),J=W<0||$<0||W>=S||$>=S?-9:w[$*n+W];if(J<R)k=-1/0,Q=!1;else{let re=(J-dx-f)/B[M];re>k&&(k=re),Q&&(D=B[M])}h[L]=k}A[I]=D}function i(I){if(!(I.y<o-.2))return!1;if(x0(I.x-m)+x0(I.y-f)+x0(I.z-d)<Rl)return!0;m=I.x,f=I.y,d=I.z,b=++hx;let S=t+n*a,R=r+n*c;if(g=js(w0(Js(t-m,0,m-S),Js(r-d,0,d-R))/Ya)*Ya,p=g<4,u=-Ml,l=2*Ml/Ho,!p){let T=y0((r+R)/2-d,(t+S)/2-m),z=Sl(T),k=Ql(T),Q=0;for(let D of[t-m,S-m])for(let M of[r-d,R-d])Q=Js(Q,x0(y0(z*M-k*D,z*D+k*M)));u=T-Q,l=2*Q/(Ho-1)}for(let T=0;T<Er;T++)x[T]=g+(T+.5)*Ya,B[T]=g+(T+1)*Ya;return!0}function E(I){return I.bank>>1!==b&&(I.bank=b*2+(C(I)?1:0)),(I.bank&1)===1}function C({min:I,max:S}){let R=Js(I.x-m,0,m-S.x),T=Js(I.z-d,0,d-S.z),z=w0(R,T)-Rl,k=js((z-g)/Ya)-2;if(k<0||k>=Er)return!1;let Q=(I.x+S.x)/2-m,D=(I.z+S.z)/2-d,M=y0(D,Q),L=w0(S.x-I.x,S.z-I.z)/2,N=w0(Q,D);if(N<2*L)return!1;let W=L/im(N*N-L*L),$=N+L,J=(S.y-f+Rl)/z,re=p?M-u:y0(Ql(M-u-l*Ho/2),Sl(M-u-l*Ho/2))+l*Ho/2,q=js((re-W)/l)-1,Z=sm((re+W)/l)+1;if(!p&&(q<0||Z>=Ho))return!1;for(let oe=q;oe<=Z;oe++){let ie=(oe%Ho+Ho)%Ho;if(y[ie]!==b&&v(ie),!(h[ie*Er+k]>J)||A[ie]&&$>A[ie]-1)return!1}return!0}return{from:i,hides:E}}var lm=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],mx=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],px=[7,4,9,9,4,11,4,0,11,11,0,13],E0=[lm,mx,px];function Am(e,o){let n=0,t=e.length*16;for(;n<t;){let r=n+t>>1;e[r>>4]>o?t=r:n=r+1}return n*3}function fm(e,o,n){let t=e.index.array,r=t.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let a=new Uint32Array(r),c=new Float32Array(r);for(let d=0;d<r;d++){let u=d*48,l=t[u];for(let p=1;p<48;p++)if(t[u+p]!==l+lm[p])return null;let g=Math.min(4095,Math.max(0,o(l)*4096|0));a[d]=g<<16|d}a.sort();for(let d=0;d<r;d++)c[d]=o(t[(a[d]&65535)*48]);let s=Am(c,n),h=s/48,A=[],m=0;for(let d of E0)A.push(m),m+=h*d.length;let f=new t.constructor(m);for(let d=0;d<h;d++){let u=t[(a[d]&65535)*48];E0.forEach((l,g)=>{for(let p=0;p<l.length;p++)f[A[g]+d*l.length+p]=u+l[p]})}return e.setIndex(new e.index.constructor(f,1)),{split:s,seeds:c,at:A}}function kl(e,{split:o,seeds:n,at:t},r,a,c){let s=Am(n,r)/48,h=c?2:Math.min(2,Math.floor(a)),A=E0[h].length,m=h<2&&s*48===o?Math.floor(s*(a-h)):0;e.setDrawRange(t[h]+m*A,(s-m)*A+(m?m*E0[h+1].length:0))}function um(e,o){let n=e.index.array,t=n.length/3,r=new Float32Array(t);for(let m=0;m<t;m++)r[m]=o(n[m*3]);let a=4096,c=new Uint32Array(a+1),s=m=>Math.min(a-1,Math.max(0,m*a|0));for(let m=0;m<t;m++)c[s(r[m])+1]++;for(let m=0;m<a;m++)c[m+1]+=c[m];let h=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),A=new Float32Array(t);for(let m=0;m<t;m++){let f=c[s(r[m])]++;h[f*3]=n[m*3],h[f*3+1]=n[m*3+1],h[f*3+2]=n[m*3+2],A[f]=r[m]}return e.setIndex(new Se(h,1)),A}var dm=(e,o)=>{let n=0,t=e.length;for(;n<t;){let r=n+t>>1;e[r]>o?t=r:n=r+1}return n*3},ja=(e,o,n)=>{let t=Math.min(Math.max((n-e)/(o-e),0),1);return t*t*(3-2*t)};function hm({keep:e=.76,mirrorKeep:o=.76,scale:n=1,mirrorScale:t=1,far:r=null}){let a={uLeafKeep:{value:e},uLeafScale:{value:n}},c=null,s=null,h=e,A=n,m=null,f=0;function d(g,p,b=!1){let w=g.geometry.index.count;if(m=b?fm(g.geometry,p,e):null,s=m?null:um(g.geometry,p),c=g,u(h,A),m){let x=null,B=g.geometry;g.onBeforeShadow=()=>{x={...B.drawRange},kl(B,m,h,1,!0)},g.onAfterShadow=()=>{x&&B.setDrawRange(x.start,x.count),x=null}}console.info(`leaf cards: ${w/3} triangles sorted by seed; the main pass draws ${(g.geometry.drawRange.count/w*100).toFixed(0)} %`)}function u(g,p,b=!1){a.uLeafKeep.value=g,a.uLeafScale.value=p,m?kl(c.geometry,m,g,f,b):c&&c.geometry.setDrawRange(0,dm(s,g))}function l(g,p=0){if(f=r?ja(10,17,g)+ja(18,30,g):ja(Math.max(10,.017*p),Math.max(18,.034*p),g)+ja(Math.max(28,.049*p),Math.max(52,.096*p),g),r){let b=ja(r.from,r.to,g);h=e+(r.keep-e)*b,A=Math.min(Math.sqrt(.76/h),n)}return h}return{uniforms:a,attach:d,update:l,main:()=>u(h,A),mirror:()=>u(Math.min(o,h*(o/e)),r?A:t,!0),keep:e}}function mm({near:e=1,far:o=.3,from:n=40,to:t=90}){let r=[];function a(s,h){let A=um(s.geometry,h);s.geometry.computeBoundingSphere(),r.push({o:s,seeds:A})}function c(s){for(let{o:h,seeds:A}of r){let m=h.geometry.boundingSphere.center.clone().applyMatrix4(h.matrixWorld),f=Math.hypot(s.position.x-m.x,s.position.z-m.z)-h.geometry.boundingSphere.radius*h.getWorldScale(new X).x;h.geometry.setDrawRange(0,dm(A,e+(o-e)*ja(n,t,f)))}}return{attach:a,update:c}}var pm=!1;function Vn(e){pm||(pm=!0,Jt({type:"error",message:e}));let o=document.getElementById("loading");o||(o=document.createElement("div"),o.id="loading",document.body.appendChild(o)),o.style.opacity=1,o.classList.add("failed"),o.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),o.appendChild(n)}function gm(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function vm(e){addEventListener("error",()=>{gm()&&Vn("The island could not load.")}),addEventListener("unhandledrejection",()=>{gm()&&Vn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),Vn("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function xm(e,o=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},o)}var B0=8;function ym({groundY:e,every:o=.2,radius:n=.7,fade:t=1.5}){let r=Array.from({length:B0},()=>new zt(0,0,-1e4,0)),a={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new zt(1,1,-1,-1)}},c=-1e9,s=NaN,h=NaN,A=()=>{for(let f of r)f.set(0,0,-1e4,0);c=-1e9};function m(f,d){if(a.uPartNow.value=d,Math.hypot(f.x-s,f.z-h)>2.5&&A(),s=f.x,h=f.z,f.y-e(f.x,f.z)>2.6)r[0].w=0;else{if(d-c>o&&r[0].w>0&&Math.hypot(f.x-r[1].x,f.z-r[1].y)>.05){for(let l=B0-1;l>1;l--)r[l].copy(r[l-1]);r[1].set(f.x,f.z,d,1),c=d}r[0].set(f.x,f.z,d,1)}let u=a.uPartBox.value;u.set(1e9,1e9,-1e9,-1e9);for(let l of r)l.w>0&&d-l.z<t&&(u.x=Math.min(u.x,l.x-n),u.y=Math.min(u.y,l.y-n),u.z=Math.max(u.z,l.x+n),u.w=Math.max(u.w,l.y+n))}return{uniforms:a,update:m,clear:A,on:a.uPartOn}}var I0=(e=.7,o=1.5)=>`
uniform vec4 uPart[${B0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${B0-1}; i++) {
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
`;var wm=3,Wt=1,Tl={desk:2.2,phone:4},gx=(e,o="desk")=>Math.pow(Tl[o]/Math.max(e,Tl[o]),1.45),Dl=30,vx={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,4],[4.4,3],[5.8,3],[7.6,3],[10.5,2],[16,2]]},Em={desk:2300,phone:760},xx=e=>vx[e].map(([o,n],t,r)=>{let a=t?r[t-1][0]:0;return{to:o,pairs:n,from:a,blades:Math.ceil(Em[e]*gx(a,e))}}),b0=(e,o,n)=>{let t=Math.imul(e,374761393)+Math.imul(o,668265263)+Math.imul(n,1274126177)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},C0=(e,o,n)=>{let t=Math.floor(e),r=Math.floor(o),a=e-t,c=o-r,s=a*a*(3-2*a),h=c*c*(3-2*c),A=(m,f,d)=>m+(f-m)*d;return A(A(b0(t,r,n),b0(t+1,r,n),s),A(b0(t,r+1,n),b0(t+1,r+1,n),s),h)};function yx(e,o){let n=.42*C0(.23*e+.11*o,.23*o-.11*e,1)+.33*C0(.61*e-.34*o,.61*o+.34*e,2)+.25*C0(.9*e+1.25*o,.9*o-1.25*e,3);return[Math.min(1,Math.max(0,(n-.5)*1.9+.5)),C0(.31*e-.2*o,.31*o+.2*e,4)]}function Bm(e,o,n,t=320){let r=new Uint16Array(t*t*4),a=fs.toHalfFloat;for(let s=0,h=0;s<t;s++)for(let A=0;A<t;A++){let m=e.x+(A+.5)/t*e.z,f=e.y+(s+.5)/t*e.w,d=o(m,f);r[h++]=a(d),r[h++]=a(d>-.06?Math.max(-.5,Math.min(1,n(m,f))):-.5);let[u,l]=yx(m,f);r[h++]=a(u),r[h++]=a(l)}let c=new fa(r,t,t,on,Ro);return c.magFilter=c.minFilter=tn,c.generateMipmaps=!1,c.needsUpdate=!0,c.name="turf-map",c}var wx=`
uniform float uMost, uReach, uPx, uFull;
uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt, uWindMean; uniform vec3 uGustDir, uTurfSun;
uniform mat4 uShMatrix; attribute vec4 aSquare; varying vec3 vC; varying float vAcross;
uvec3 stir(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 lots(ivec3 p){ return vec3(stir(uvec3(p+ivec3(40000))))*(1./4294967295.); }

void bladeAt(float t,vec2 way,float bend,vec2 blown,float pairs,out vec3 lies,out vec3 look){
  vec2 lie=way*bend*t*t+blown*t*sqrt(t); lies=vec3(lie,max(t*(1.-.18*bend*t)*sqrt(max(1.-.55*dot(lie,lie),.05)),.04*t));
  look=vec3(pairs<2.5?1.08*(1.-t):(1.-pow(t,2.2))*mix(.62,1.,smoothstep(0.,.30,t)),smoothstep(.02,.76,t),t*t);
}
void main(){
  float t=position.x, side=position.y; int n=gl_InstanceID%int(aSquare.w); float rank=(float(n)+.5)/uMost;
  gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); vAcross=side;

  // blades in five stand loose, and the rest belong to one of the square's ${Dl} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${Dl}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.155,.045,sqrt(float(whose)/${Dl}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
  vec2 root=aSquare.xy+fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910))+.10*(h.xy-.5);
  if(g.z>.40){ from=wide*pow(h.x,.62)*vec2(cos(turn),sin(turn)); root=heart+from; } else { from=vec2(0.); tuft=vec3(h.y,h.z,.55*g.x+.15); }
  vec2 off=root-cameraPosition.xz; vec4 soil=texture2D(uTurf,(root-uGroundBox.xy)/uGroundBox.zw);
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(uFull/max(length(vec3(clamp(root,aSquare.xy,aSquare.xy+1.)-cameraPosition.xz,cameraPosition.y-soil.r)),uFull),1.45);


  #ifdef EASED
  float grow=clamp((share-rank)/(.90*share),0.,1.)*(1.-smoothstep(.55,1.,d/uReach)), seen=smoothstep(0.,.8,grow);
  #else
  float grow=clamp((share-rank)/(.55*share),0.,1.)*(1.-smoothstep(.55,1.,d/uReach)), seen=smoothstep(0.,.7,grow);
  #endif
  if(grow<=0.||soil.g<=.01)return;
  float sink, slim, held=groundBladeScale(root,d,sink,slim);

  vec2 trod=footTraffic(root); float worn=dot(trod,vec2(.69,.31)), tough=.55*tuft.y+.45*h.x;
  if(worn>.002){ if(worn>.215+.24*tough*tough*tough+.09*tough)return; held=mix(1.,.46,smoothstep(.02,.36,worn))*(.72+.56*tuft.y); sink=-.05*smoothstep(.23,.69,worn); }
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05)return;

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.130+.17*h.y*h.y+.060*h.x)*(.56+.86*tuft.z*tuft.z+.18*tuft.x)*(.64+.72*swell)*mix(.74,1.12,hill)*held*smoothstep(.0,.28,soil.g)*mix(.66,1.,smoothstep(.05,.36,soil.r))*mix(.55,1.,rim);

  float low_=fract(g.z*41.7+h.x*3.1);
  #ifdef EASED
  L*=mix(.42,1.,smoothstep(0.,.70,low_));
  #else
  L*=mix(.47,1.,smoothstep(0.,.30,low_));
  #endif

  if(L<mix(.045,.012,smoothstep(.06,.14,soil.r)))return;

  float a=6.2831853*mix(h.z,soil.a+.42*(h.z-.5),.38); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+1.1*out_*smoothstep(.0,.07,length(from))+.001);
  float bend=.22+.60*h.x*h.x+.18*tuft.x;

  vec4 air=texture2D(uGrassTex,(root-uGrassMin)/uGrassSize); float speed=air.b;
  float along=dot(root,uGustDir.xy), over=dot(root,vec2(-uGustDir.y,uGustDir.x)), run=along-uGustDir.z;
  float crest=.5+.5*sin(.571*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7)); crest*=crest*(1.5-.5*crest);
  float gust=crest*smoothstep(.45,1.05,speed/max(uWindMean*.62,.25))*smoothstep(.3,1.2,uWindMean)*min(uGrassLean*.1,1.);
  vec2 blown=air.rg*uGrassLean*(1.04+.68*h.y)*(1.+.7*gust); blown*=inversesqrt(1.+dot(blown,blown)/(.36*.36));
  float beat=uWt*(8.2+5.6*h.x)+6.2831853*h.y; blown+=vec2(sin(beat),sin(beat*.79+1.3))*min(uGrassFlut*speed,.12)+partPush(root)*.62;
  blown*=min(1.,.80/max(length(blown),1e-4));
  #ifdef EASED

  vec3 lies, look; float own_=floor(position.z*.01), pairs=mod(own_,10.), next=floor(own_*.1), to=mod(position.z,100.); bladeAt(t,way,bend,blown,pairs,lies,look);
  if(next>1.){ float m=smoothstep(.40*to,.97*to,d); if(m>0.){ float n=next-1., a=min(floor(t*n+.001),n-1.)/n; vec3 l0,k0,l1,k1; bladeAt(a,way,bend,blown,next,l0,k0); bladeAt(a+1./n,way,bend,blown,next,l1,k1); a=(t-a)*n; lies=mix(lies,mix(l0,l1,a),m); look=mix(look,mix(k0,k1,a),m); } }
  vec3 at=vec3(root.x+L*lies.x,soil.r+sink-.014+L*lies.z,root.y+L*lies.y);
  #else
  vec2 lie=way*bend*t*t+blown*t*sqrt(t); float down=dot(lie,lie), up=t*(1.-.18*bend*t);
  vec3 at=vec3(root.x+L*lie.x,soil.r+sink-.014+L*max(up*sqrt(max(1.-.55*down,.05)),.04*t),root.y+L*lie.y);
  #endif

  vec2 v=off/max(length(off),.01), cross_=vec2(-v.y,v.x), flat_=vec2(-way.y,way.x); flat_*=dot(flat_,cross_)<0.?-1.:1.;
  float broad=max(0.0042*(.70+.60*h.z)*min(inversesqrt(share),3.2),.58*uPx*d);
  #ifdef EASED
  broad*=1.36*look.x;
  #else
  broad*=1.13*(1.-pow(t,2.2))*mix(.62,1.,smoothstep(0.,.30,t));
  #endif
  broad*=grow*(2.-grow);

  float bare=smoothstep(.13,.32,worn)*(1.-smoothstep(.02,.36,t)); broad*=1.-.62*bare;
  at.xz+=normalize(mix(flat_,cross_,.45))*side*broad;
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);

  vec3 c=mix(vec3(.205,.375,.100),vec3(.330,.455,.125),.55*h.y+.45*tuft.y); c=mix(c,vec3(.52,.47,.20),step(.955,h.x)*.7);
  c=groundPaint(sceneMeadowPigment(c,root),root);
  float deep=smoothstep(.02,mix(.92,.66,hill),t), lit_=t*t, thick=smoothstep(.10,.45,held)*(1.-.75*smoothstep(.35,.95,d/uReach)), most=mix(.45,1.,thick)*seen;
  #ifdef EASED
  deep=look.y; lit_=look.z;
  #endif
  lit_*=seen;
  c*=mix(vec3(1.),mix(vec3(.17,.28,.27),mix(vec3(1.02,1.12,.98),vec3(1.52,1.49,1.08),hill),deep),most); c+=vec3(.044,.060,.018)*lit_*(.5+.5*h.y)*(.4+.6*hill); c=mix(c,vec3(.56,.375,.165),.80*bare);
  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.24,.36,.10)*through*through*through*t;
  c*=1.+.16*t*dot(way,normalize(sun.xz)); c*=1.+gust*vec3(.62,.52,.30)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);
  vC=sceneTurfSoft(c*sceneTurfLight(lit)*sceneTurfTint(lit),0.);
}
`,Ex=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Bx=[],S0=[],Ix=(e,o)=>e.d-o.d;function bx(e,o,n,t,r){for(let a=0;a<e.length;a++){let{normal:c,constant:s}=e[a];if(!(c.x*(o+(c.x>0?Wt+.35:-.35))+c.y*(c.y>0?r+.35:t)+c.z*(n+(c.z>0?Wt+.35:-.35))+s>0))return!1}return!0}function Cx(e,o,n,t,r,a){let c=n.at(-1).to,s=Math.floor((e.x-c)/Wt),h=Math.floor((e.x+c)/Wt),A=Math.floor((e.z-c)/Wt),m=Math.floor((e.z+c)/Wt),f=0;for(let d=s;d<=h;d++)for(let u=A;u<=m;u++){let l=d*Wt,g=u*Wt,p=Math.max(l-e.x,0,e.x-l-Wt),b=Math.max(g-e.z,0,e.z-g-Wt);if(p*p+b*b>c*c*1.0001)continue;let w=t(l,g),x=r(l,g);if(x<w)continue;let B=Math.max(w-e.y,0,e.y-x),y=Math.sqrt(p*p+B*B+b*b);if(y>=c||o&&!bx(o,l,g,w,x))continue;let v=Bx[f]||={x:.5,z:.5,d:.5,level:0},i=0;for(;i<n.length&&!(y<n[i].to);)i++;v.x=l,v.z=g,v.d=y,v.level=i,S0[f++]=v}S0.length=f,S0.sort(Ix);for(let d=0;d<f;d++)a(S0[d]);return f}function Im(e,o,n,t){o.uTurf.value=n;let r=xx(e),a=new Po,c=new We,s=new Ao,h=new Qe;a.name="fine_turf";let A=new Lt({side:rt,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:ir+kn+Mi+I0()+Ls+Hd+a0+wx,fragmentShader:Ex,uniforms:{...o,uMost:{value:Em[e]},uReach:{value:r.at(-1).to},uFull:{value:Tl[e]},uPx:{value:.001}}});A.name="fine turf";let m=n.image.width,f=fs.fromHalfFloat,d=new Map,u=(v,i)=>Math.round(v/Wt)*4096+Math.round(i/Wt);{let v=n.image.data;for(let i=0;i<m;i++)for(let E=0;E<m;E++){let C=(i*m+E)*4,I=f(v[C]);if(f(v[C+1])<=0||I<.05)continue;let S=t.x+(E+.5)/m*t.z,R=t.y+(i+.5)/m*t.w,T=u(Math.floor(S/Wt)*Wt,Math.floor(R/Wt)*Wt),z=d.get(T);z?(z[0]=Math.min(z[0],I),z[1]=Math.max(z[1],I)):d.set(T,[I,I])}}let l=(v,i)=>d.get(u(v,i))?.[0]??1,g=(v,i)=>d.get(u(v,i))?.[1]??0,p=r.map((v,i)=>{let E=new Sf,C=r[i+1],I=e==="phone"?v.to+100*v.pairs+(C&&C.pairs<v.pairs?1e3*C.pairs:0):0,S=e==="phone"?1:{3:1.14,4:1.03}[v.pairs]||1,R=[],T=[],z=Math.ceil(Math.PI*((v.to/Wt+1.5)**2-Math.max(0,v.from/Wt-1)**2));for(let D=0;D<v.pairs;D++){let M=D/(v.pairs-1);R.push(M,-S,I,M,S,I),D&&(T.push(D*2-2,D*2-1,D*2),D<v.pairs-1&&T.push(D*2-1,D*2+1,D*2))}E.setAttribute("position",new $e(R,3)),E.setIndex(T);let k=new pf(new Float32Array(z*4),4,!1,v.blades);k.setUsage(gi),E.setAttribute("aSquare",k),E.instanceCount=0;let Q=new _e(E,A);return Q.name="fine_turf",Q.frustumCulled=Q.castShadow=Q.matrixAutoUpdate=!1,Q.raycast=()=>{},Q.renderOrder=-1,Q.layers.set(wm),a.add(Q),{m:Q,g:E,squares:k,most:z,count:0,blades:v.blades}}),b=()=>{for(let v of p)v.m.visible=v.count>0,v.g.instanceCount=v.count*v.blades,v.count&&(v.squares.clearUpdateRanges(),v.squares.addUpdateRange(0,v.count*4),v.squares.needsUpdate=!0)},w=({x:v,z:i,level:E})=>{let C=p[E];if(C.count>=C.most)return;let I=Math.sin(v*12.9898+i*78.233)*43758.5453,S=C.squares.array,R=C.count++*4;S[R]=v,S[R+1]=i,S[R+2]=I-Math.floor(I),S[R+3]=C.blades},x=new Map,B=(v,i)=>{let E=u(v,i),C=x.get(E);return C||x.set(E,C=new ht(new X(v-.35,l(v,i)-.05,i-.35),new X(v+Wt+.35,g(v,i)+.5,i+Wt+.35))),C},y={group:a,levels:r,material:A,on:!0,squares:0,update(v,i){if(a.visible=y.on&&v.position.y<24,!!a.visible){v.layers.enable(wm),v.updateMatrixWorld(),s.setFromProjectionMatrix(c.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse)),i.getDrawingBufferSize(h),A.uniforms.uPx.value=2/(v.projectionMatrix.elements[5]*h.y);for(let E of p)E.count=0;y.squares=Cx(v.position,s.planes,r,l,g,w),b()}},cut(v){if(!(!v||!a.visible)){y.squares=0;for(let i of p){let E=i.squares.array,C=0;for(let I=0;I<i.count;I++){let S=I*4;v.hides(B(E[S],E[S+1]))||(C!==I&&E.copyWithin(C*4,S,S+4),C++)}i.count=C,y.squares+=C}b()}}};return y}var Sx=e=>e!==0&&(e&1)===0,bm=(e,o)=>e?o?Math.max(2,e&-2):e|1:0,Cm=(e,o,n)=>(e===4||e===6)&&o.length===(e-2)*3&&n.startsWith(o.join()+",");function Sm(e,o,n,t,r,a){if(e.getY(o+n-1)===e.getY(o)&&e.getX(o+n-1)===e.getX(o))return 0;let c=t+Math.min(e.getY(o),e.getY(o+1))*a.y-r;if(!(c>.05&&c<.8))return 0;for(let s=o;s<o+2;s++)e.setY(s,e.getY(s)-(c+.02)/a.y);return c}function Mm(e,o,n,t,r){let a=1/0,c=-1/0;for(let h=o;h<o+n;h++){let A=e.getY(h);A<a&&(a=A),A>c&&(c=A)}let s=t+a*r;return s>.03&&s<1&&(c-a)*r>.02?s+.02:0}function Qm(e,o,n){let t=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<o.length;r++){let a=3*(o[r]+n[r]-2),c=a+3,s=a-6,h=a-3,A=0,m=0;for(let d=0;d<3;d++){let u=e[a+d]+e[c+d]-e[s+d]-e[h+d],l=e[c+d]-e[a+d];A+=u*u/4,m+=l*l}let f=Math.min(.8,.9*Math.sqrt(m)/Math.max(1,Math.sqrt(A)));for(let d=0;d<3;d++){let u=(e[a+d]+e[c+d])/2,l=u+f*(u-(e[s+d]+e[h+d])/2),g=.03*(e[c+d]-e[a+d]);e[a+d]=t(l-g),e[c+d]=t(l+g)}}}var Mx=.27,Qx=.23,zl=.22;function Rm(e,o,n,t){let r=0,a=[0,0,0,0];for(let c=n;c<t;){if(!Sx(o[c*4+3])){c++;continue}let s=c*3;c+=8;let h=0,A=0,m=!1,f=0,d=0,u=0,l=0,g=0,p=0;for(let y=0;y<4;y++){let v=s+y*6,i=e[v+3]-e[v],E=e[v+4]-e[v+1],C=e[v+5]-e[v+2],I=(e[v]+e[v+3])/2,S=(e[v+1]+e[v+4])/2,R=(e[v+2]+e[v+5])/2;a[y]=Math.sqrt(i*i+E*E+C*C),a[y]>A&&(A=a[y]),y&&(h+=Math.sqrt((I-l)**2+(S-g)**2+(R-p)**2),i*f+E*d+C*u<0&&(m=!0)),f=i,d=E,u=C,l=I,g=S,p=R}if(!h||!m&&A<=Mx*h&&a[3]<=zl*1.6*A)continue;r++;let b=Math.min(1,Qx*h/A),w=0,x=0,B=0;for(let y=0;y<4;y++){let v=s+y*6,i=(e[v+3]-e[v])*w+(e[v+4]-e[v+1])*x+(e[v+5]-e[v+2])*B<0?-1:1,E=i*.5*b*(y===3&&a[3]>zl*A?zl*A/a[3]:1);for(let C=0;C<3;C++){let I=(e[v+C]+e[v+C+3])/2,S=E*(e[v+C+3]-e[v+C]);e[v+C]=Math.round(I-S),e[v+C+3]=Math.round(I+S)}w=e[v+3]-e[v],x=e[v+4]-e[v+1],B=e[v+5]-e[v+2]}}return r}var Rx=2.823529411764706,kx=2,Dx=130,Ll=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function km(e,o,n=0,t=65536){let{nb:r,cnt:a,pat:c,root:s,phase:h,pos:A,hf:m,col:f}=e,d=new Uint32Array(r+1),u=new Map,l=new Map;for(let y=0;y<r;y++)d[y+1]=d[y]+a[y];let g=y=>c[y]*16+a[y],p=(y,v)=>(y+512)*1024+v+512,b=y=>[s[y*3]*1,s[y*3+2]*.68];for(let y=0;y<r;y++)if(h[y]<o){let[v,i]=b(y),E=p(Math.floor(v/256),Math.floor(i/256)),C=u.get(E);C||u.set(E,C=[]),C.push(y),C=l.get(g(y)),C||l.set(g(y),C=[]),C.push(y)}let w=new Float32Array(r);for(let y=0;y<r;y++)if(h[y]<o){let v=255;for(let i=d[y];i<d[y+1];i++)v=Math.min(v,m[i*4]);w[y]=v*Rx}let x=(y,v,i)=>{let E=s[y*3+1]*.033,C=Math.floor(v/256),I=Math.floor(i/256),S=0,R=0;for(let T=C-1;T<=C+1;T++)for(let z=I-1;z<=I+1;z++)for(let k of u.get(p(T,z))||[]){if(w[k]>600)continue;let Q=s[k*3]*1-v,D=s[k*3+2]*.68-i,M=1/(Q*Q+D*D+900);S+=M*(s[k*3+1]*.033-w[k]),R+=M}return R?E-S/R:0},B=0;for(let y=0;y<r;y++){if(h[y]<o||h[y]>=t)continue;let[v,i]=b(y),E=Ll(n+y),C=Ll(n+y+1540483477),I=E*6.283185307179586,S=380+380*C,R=v+S*Math.cos(I),T=i+S*Math.sin(I),z=g(y),k=-1,Q=1/0,D=Math.floor(R/256),M=Math.floor(T/256),L=x(y,v,i);if(L>Dx)continue;for(let Z=0;Z<=3&&(Z-1)*256<Q;Z++)for(let oe=D-Z;oe<=D+Z;oe++)for(let ie=M-Z;ie<=M+Z;ie++)if(Math.max(Math.abs(oe-D),Math.abs(ie-M))===Z)for(let ee of u.get(p(oe,ie))||[]){if(g(ee)!==z)continue;let O=Math.hypot(s[ee*3]*1-R,s[ee*3+2]*.68-T)+kx*Math.abs(w[ee]-L);O<Q&&(Q=O,k=ee)}if(k<0){let Z=l.get(z);if(!Z)continue;k=Z[Math.floor(C*Z.length)]}let N=(Ll(n+y+461845907)-.5)*.9,W=Math.cos(N),$=Math.sin(N),J=d[y]*4,re=d[k]*4,q=a[y]*4;for(let Z=0;Z<q;Z+=4){let oe=A[re+Z],ie=A[re+Z+2];A[J+Z]=Math.round(W*oe+$*ie),A[J+Z+1]=A[re+Z+1],A[J+Z+2]=Math.round(W*ie-$*oe),m[J+Z]=m[re+Z],f[J+Z]=f[re+Z],f[J+Z+1]=f[re+Z+1],f[J+Z+2]=f[re+Z+2]}B++}return B}var Hl="ISOLA_meadow_codec",Tx=843271497,Fl=11,M0=1<<Fl,Dm=1<<23,Q0=64,Nl=Q0+88,zx=0,Lx=1,_x=11,Fx=12,Nx=13,Hx=14,Gx=24,_m=32,Fm=_m+128,Nm=Fm+64,Hm=Nm+48,Tm=Hm+8;var zm=e=>e>>>1^-(e&1),Px=255/720,Gm=8192,Gl=32768,Ox=e=>{let o=Math.imul(e^e>>>16^1013904242,73244475);return o=Math.imul(o^o>>>15,739982445),o^=o>>>14,(o>>>8)%65535};function R0(e,o,n){e[o]=n-.5,e[o+1]=n+.5}function D0(e,o,n,t){return Math.round((n-(e[o]+e[o+1])*.5)*t)}function k0(e,o,n,t,r){let a=D0(e,o,n,r),c=n-.5-a*t,s=n+.5-a*t,h=c>e[o]?c:e[o],A=s<e[o+1]?s:e[o+1];return h<A?(e[o]=h,e[o+1]=A,!0):(e[o]=c,e[o+1]=s,!1)}var Wx=(e,o)=>e>>o&1&&e>>o+1===0;function _l(e,o,n,t,r,a,c){let s=new Float64Array(2),h=!1;for(let A=0;A<n;A++){if(Wx(c,A))continue;if(!h){R0(s,0,e[(o+A)*4+t]),h=!0;continue}let m=e[(o+A)*4+t],f=D0(s,0,m,a),d=Math.round(f*r+s[0]),u=Math.round(f*r+s[1]);if(m!==d&&(m!==u||u===d)||!k0(s,0,m,r,a))return 0}return 1}function Ux(e,o,n){let t=255;for(let a=0;a<n;a++)e[(o+a)*4]<t&&(t=e[(o+a)*4]);let r=0;for(let a=0;a<n;a++)e[(o+a)*4]===t&&(r|=1<<a);return r}function qx(e,o,n,t){let{nb:r,cnt:a,pat:c,root:s}=n,h=0,A=0,m=0;for(let d=0;d<r;d++){let u=a[d]=e.res(zx,8,a[d]);c[d]=e.res(Lx+(u<9?u:9),0,c[d]),h=s[d*3]=e.res(_x,h,s[d*3]),A=s[d*3+1]=e.res(Fx,A,s[d*3+1]),m=s[d*3+2]=e.res(Nx,m,s[d*3+2])}let f=new Uint32Array(r+1);for(let d=0;d<r;d++)f[d+1]=f[d]+a[d];Lm(e,n,t,f,!0),o&&Lm(o,n,t,f,!1)}function Lm(e,o,n,t,r){let{nb:a,cnt:c,pat:s,phase:h,pos:A,hf:m,col:f}=o,d=e.enc,u=n.w,l=n.cw,g=n.cs,p=[n.step[0],n.step[2],n.step[1]],b=p.map(I=>1/I),w=new Float64Array(24),x=new Float64Array(32),B=new Float64Array(6),y=new Float64Array(3),v=[];for(let I of Object.keys(u)){let S=new Float64Array(256);u[I].forEach((R,T)=>{R&&R.forEach((z,k)=>z.forEach((Q,D)=>{S[(T*4+k)*8+D]=Q}))}),v[I]=S}let i=128,E=128,C=128;for(let I=0;I<a;I++){if(h[I]<Gm!==r)continue;let S=t[I],R=c[I],T=s[I],z=T===0&&R===8?0:1,k=v[T],Q=l[T],D=e.res(Hx+(R<9?R:9),3,d?Ux(m,S,R):0),M=e.res(Gx+z,5,d?_l(A,S,R,0,p[0],b[0],D)|_l(A,S,R,1,p[1],b[1],D)<<1|_l(A,S,R,2,p[2],b[2],D)<<2:0),L=0,N=0,W=0,$=!1;for(let q=0;q<R;q++){let Z=(S+q)*4,oe=D>>q&1,ie=oe&&D>>q+1===0,ee=_m+(z*8+(q<7?q:7))*8;if(ie)A[Z]=e.res(ee+6,-L,A[Z]),A[Z+2]=e.res(ee+6,-W,A[Z+2]),A[Z+1]=e.res(ee+6,-N,A[Z+1]);else{if(q===0)y[0]=0,y[1]=0,y[2]=0;else if(k){let V=w[0],P=w[1],F=w[2],_=q*32;for(let U=1;U<q;U++){let ne=x[U*4],se=x[U*4+1],te=x[U*4+2],ce=k[_+U-1],le=k[_+8+U-1];V+=ce*ne-le*te,F+=ce*te+le*ne,P+=k[_+16+U-1]*se+k[_+24+U-1]*x[U*4+3]}y[0]=V,y[1]=P,y[2]=F}else y[0]=w[(q-1)*3],y[1]=w[(q-1)*3+1],y[2]=w[(q-1)*3+2];for(let V=0;V<3;V++){let P=Z+V;if($&&M>>V&1){let F=p[V],_=e.res(ee+3+V,D0(B,V*2,y[V],b[V]),d?D0(B,V*2,A[P],b[V]):0),U=_*F+B[V*2],ne=_*F+B[V*2+1],se=Math.round(U),te=Math.round(ne);if(se===te)A[P]=se;else{let ce=(se+.5-U)/(ne-U),le=ce<0?0:ce>=1?7:Math.floor(ce*8);A[P]=se+e.res(Hm+le,0,A[P]-se)}}else A[P]=e.res(ee+V,Math.round(y[V]),A[P])}}let O=A[Z],Y=A[Z+1],G=A[Z+2];if(w[q*3]=O,w[q*3+1]=Y,w[q*3+2]=G,q){let V=O-w[0],P=G-w[2];x[q*4]=V,x[q*4+1]=Y-w[1],x[q*4+2]=P,x[q*4+3]=Math.sqrt(V*V+P*P)}oe&&(L+=O,N+=Y,W+=G),!ie&&($?(M&1&&k0(B,0,O,p[0],b[0]),M&2&&k0(B,2,Y,p[1],b[1]),M&4&&k0(B,4,G,p[2],b[2])):(R0(B,0,O),R0(B,2,Y),R0(B,4,G),$=!0))}let J=-1;for(let q=0;q<R;q++){let Z=(S+q)*4,oe=D>>q&1,ie=Fm+(z*8+(q<7?q:7))*4,ee;if(oe&&J>=0)ee=e.res(ie,J,m[Z]);else{let O=-1,Y=-1;for(let V=q-1;V>=0;V--){let P=m[(S+V)*4];if(P>0&&P<255){O=V;break}Y<0&&(Y=V)}let G=O>=0?1:2;if(O<0&&(O=Y),O>=0){let V=Math.round(m[(S+O)*4]+Px*(w[q*3+1]-w[O*3+1]));V=V<0?0:V>255?255:V,ee=e.res(ie+G,V,m[Z])}else ee=e.res(ie+3,0,m[Z])}m[Z]=ee,oe&&J<0&&(J=ee)}let re=S*4;for(let q=0;q<R;q++){let Z=(S+q)*4,oe=z*8+(q<7?q:7),ie=Nm+oe*3,ee=Q&&Q[q],O,Y,G;if(q===0)O=E,Y=i,G=C;else if(ee){let ne=f[re],se=f[re+1],te=f[re+2],ce=ee[0],le=ee[1],pe=ee[2];Y=ne+ce[q-1],O=se+le[q-1],G=te+pe[q-1];for(let ge=1;ge<q;ge++){let ve=re+ge*4;Y+=ce[ge-1]*(f[ve]-ne),O+=le[ge-1]*(f[ve+1]-se),G+=pe[ge-1]*(f[ve+2]-te)}}else Y=f[Z-4],O=f[Z-3],G=f[Z-2];let V=e.res(ie+1,Math.round(O),f[Z+1]),P=V-O,F=g[oe],_=e.res(ie,Math.round(Y+F[0]*P),f[Z]),U=e.res(ie+2,Math.round(G+F[1]*P),f[Z+2]);f[Z]=_,f[Z+1]=V,f[Z+2]=U,q===0&&(i=_,E=V,C=U)}}}function Pm(e){let o=0,n=()=>{let c=0,s=0,h;do h=e[o++],c+=(h&127)*2**s,s+=7;while(h&128);return c},t=new Uint32Array(Tm*Nl),r=new Uint8Array(Tm*M0),a=n();for(let c=0;c<a;c++){let s=n(),h=n(),A=0,m=0;for(let f=0;f<h;f++){A+=n();let d=n();t[s*Nl+A]=d|m<<16,r.fill(A,s*M0+m,s*M0+m+d),m+=d}}return{fc:t,lut:r}}var T0=class{constructor(o,n,t){this.enc=!1,this.fc=o.fc,this.lut=o.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=t,this.bp=0,this.acc=0,this.nacc=0}raw(o){for(;this.nacc<o;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<o)-1;return this.acc>>>=o,this.nacc-=o,n}res(o,n){let t=this.x,r=t&M0-1,a=this.lut[o<<Fl|r],c=this.fc[o*Nl+a];if(t=(c&65535)*(t>>>Fl)+r-(c>>>16),t<Dm){let A=this.buf;do t=(t<<8|A[this.p++])>>>0;while(t<Dm)}if(this.x=t,a<Q0)return n+zm(a);let s=a-Q0,h=s>>2;return n+zm(((4|s&3)<<h|this.raw(h))+Q0-4)}};function Om(e){let o=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(o.buffer,o.byteOffset,o.byteLength);if(n.getUint32(0,!0)!==Tx)throw new Error("meadow codec: not a packed meadow (or an older one)");let t=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(o.subarray(8,8+t)));return r.body=8+t,r}function Vx(e,o){return{nb:e,nv:o,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(o*4),hf:new Uint8Array(o*4),col:new Uint8Array(o*4)}}function Wm(e,o,n,t,r,a=!1){let c=Vx(n.nb,n.nv);for(let s=0;s<n.nb;s++)c.phase[s]=Ox(n.b0+s);return qx(new T0(e,t.rans,t.bits),r?new T0(e,r.rans,r.bits):null,c,o),a&&!r&&km(c,Gm,n.b0,a===!0?65536:a),Kx(c)}var Um={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Kx(e){let{nb:o}=e,n=new Int16Array(o*4),t=new Uint16Array(o*2),r=new Uint8Array(o*4),a=new Uint8Array(o*4);for(let c=0;c<o;c++)n[c*4]=e.root[c*3],n[c*4+1]=e.root[c*3+1],n[c*4+2]=e.root[c*3+2],t[c*2]=e.phase[c],r[c*4]=e.cnt[c],a[c*4]=e.pat[c];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:t.buffer,count:r.buffer,pattern:a.buffer}}function Pl(e,o,n,t){let r=o instanceof Uint8Array?o:new Uint8Array(o),a=e.body+e.tablesLength+t.a,c={rans:r.subarray(a,a+t.aRans),bits:r.subarray(a+t.aRans,a+t.aRans+t.aBits)},s=null;if(n){let h=n instanceof Uint8Array?n:new Uint8Array(n);s={rans:h.subarray(t.b,t.b+t.bRans),bits:h.subarray(t.b+t.bRans,t.b+t.bRans+t.bBits)}}return{a:c,b:s}}function Ol(e,o){return(o instanceof Uint8Array?o:new Uint8Array(o)).subarray(e.body,e.body+e.tablesLength)}function Yx(e){let o={},n=[];for(let[t,[r,a,c]]of Object.entries(Um)){let s=r*a,h=c==="b",A=new Uint8Array((h?e.nb:e.nv)*s);n.push({name:t,dst:A,stride:s,blade:h}),o[t]=A.buffer}return{views:o,put(t,r){let a=e.segments[t];for(let{name:c,dst:s,stride:h,blade:A}of n)s.set(new Uint8Array(r[c]),(A?a.b0:a.v0)*h)}}}var qm=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function jx(e,o,{workerUrl:n,workers:t=4,twins:r=!1}={}){let a=Om(e),c=a.segments,s=Math.min(c.length,t),h=Yx(a),A=async()=>{let f=Pm(Ol(a,e));for(let[d,u]of c.entries()){await new Promise(p=>setTimeout(p,0));let{a:l,b:g}=Pl(a,e,o,u);h.put(d,Wm(f,a.params,u,l,g,r))}return{header:a,views:h.views}};if(!n||s<1||typeof Worker>"u")return A();let m=[];try{await new Promise((f,d)=>{let u=0,l=0,g=p=>{if(u>=c.length)return;let b=u++,{a:w,b:x}=Pl(a,e,o,c[b]),B={i:b,seg:c[b],params:a.params,twins:r,a:qm(w),b:qm(x)};p.tables||(B.tables=Ol(a,e).slice(),p.tables=!0),p.postMessage(B,[B.a.rans.buffer,B.a.bits.buffer,...B.b?[B.b.rans.buffer,B.b.bits.buffer]:[],...B.tables?[B.tables.buffer]:[]])};for(let p=0;p<s;p++){let b=new Worker(n,{type:"module"});b.onmessage=({data:w})=>{if(w.error){d(new Error("meadow worker: "+w.error));return}try{h.put(w.i,w.views)}catch(x){d(x);return}++l===c.length?f():g(b)},b.onerror=w=>d(w.error||new Error("meadow worker: "+(w.message||"failed to start"))),m.push(b),g(b)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),A()}finally{for(let f of m)f.terminate()}return{header:a,views:h.views}}var z0=class{constructor(o,n){this.name=Hl,this.parser=o,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(o){let n=this.parser.json.bufferViews[o].extensions?.[Hl];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(t=>{let r=performance.now();return jx(t,this.opts.rest,this.opts).then(a=>(this.ms=performance.now()-r,a))})),this.decoded.then(t=>t.views[n.stream])):null}};async function Vm(e,o,n,t){let r=new Uint32Array(e.count+1),a=new Uint16Array(e.count),c=0;for(let s=0;s<e.count;s++){s&&!(s&16383)&&await t();let h=e.getX(s);r[s+1]=r[s]+h,a[s]=Math.round(o.getX(s)*65535),(!n||a[s]<32768||a[s]===65535)&&(c+=h)}return{fileStart:r,bph:a,capacity:c}}async function Km(e,o,n,t,r=!1){let a=e.position,c=e.color,s=e._height4;if(Object.keys(e).length!==3||!a?.normalized||!c?.normalized||!s?.normalized||a.itemSize!==3||c.itemSize!==3||s.itemSize!==4||a.data?.stride!==4||c.data?.stride!==4||a.offset||c.offset||s.isInterleavedBufferAttribute||a.count!==c.count||a.count!==s.count||!(a.array instanceof Int16Array&&c.array instanceof Uint8Array&&s.array instanceof Uint8Array))return null;let h=a.array,A=c.array,m=s.array,f=o.length-1,d=o[f],u=r||d===a.count,l=u?h:new Int16Array(3*d),g=u?A:new Uint8Array(4*d);function p(b,w){let x=3*o[b],B=4*o[b];for(let y=b;y<w;y++){let v=4*o[y+1];for(let i=4*n[y];B<v;i+=4)l[x++]=h[i],l[x++]=h[i+1],l[x++]=h[i+2],g[B++]=A[i],g[B++]=A[i+1],g[B++]=A[i+2],g[B++]=m[i]}}for(let b=0;b<f;b+=8192)b&&await t(),p(b,Math.min(b+8192,f));return{position:new Se(l.subarray(0,3*d),3,!0),paint(b,w,x){let B=new mf(g.subarray(4*w,4*x),4);b.setAttribute("color",new ds(B,3,0,!0)),b.setAttribute("_height4",new ds(B,1,3,!0))}}}var Jx=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let o=this.workerCreator();o.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=o}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,o){let n=this.workersResolve[e];if(n&&n(o),this.queue.length){let{resolve:t,msg:r,transfer:a}=this.queue.shift();this.workersResolve[e]=t,this.workers[e].postMessage(r,a)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,o){return new Promise(n=>{let t=this._getIdleWorker();t!==-1?(this._initWorker(t),this.workerStatus|=1<<t,this.workersResolve[t]=n,this.workers[t].postMessage(e,o)):this.queue.push({resolve:n,msg:e,transfer:o})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},Xx=0,Ym=2,$x=1,jm=2,Zx=0,e5=1,t5=10,o5=0,$m=9,Zm=15,ep=16,tp=22,op=37,np=43,rp=76,ap=83,sp=97,ip=100,cp=103,lp=109,Ap=165,fp=166,n5=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},Xs=class{constructor(e,o,n,t){this._dataView=new DataView(e.buffer,e.byteOffset+o,n),this._littleEndian=t,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,o=0){let n=this._offset,t=0;for(;this._dataView.getUint8(this._offset)!==o&&t<e;)t++,this._offset++;return t<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,t)}},l6=new Uint8Array([0]),po=[171,75,84,88,32,50,48,187,13,10,26,10];function Jm(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function r5(e){let o=new Uint8Array(e.buffer,e.byteOffset,po.length);if(o[0]!==po[0]||o[1]!==po[1]||o[2]!==po[2]||o[3]!==po[3]||o[4]!==po[4]||o[5]!==po[5]||o[6]!==po[6]||o[7]!==po[7]||o[8]!==po[8]||o[9]!==po[9]||o[10]!==po[10]||o[11]!==po[11])throw new Error("Missing KTX 2.0 identifier.");let n=new n5,t=17*Uint32Array.BYTES_PER_ELEMENT,r=new Xs(e,po.length,t,!0);n.vkFormat=r._nextUint32(),n.typeSize=r._nextUint32(),n.pixelWidth=r._nextUint32(),n.pixelHeight=r._nextUint32(),n.pixelDepth=r._nextUint32(),n.layerCount=r._nextUint32(),n.faceCount=r._nextUint32();let a=r._nextUint32();n.supercompressionScheme=r._nextUint32();let c=r._nextUint32(),s=r._nextUint32(),h=r._nextUint32(),A=r._nextUint32(),m=r._nextUint64(),f=r._nextUint64(),d=new Xs(e,po.length+t,3*a*8,!0);for(let D=0;D<a;D++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+d._nextUint64(),d._nextUint64()),uncompressedByteLength:d._nextUint64()});let u=new Xs(e,c,s,!0),l={vendorId:u._skip(4)._nextUint16(),descriptorType:u._nextUint16(),versionNumber:u._nextUint16(),descriptorBlockSize:u._nextUint16(),colorModel:u._nextUint8(),colorPrimaries:u._nextUint8(),transferFunction:u._nextUint8(),flags:u._nextUint8(),texelBlockDimension:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],bytesPlane:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],samples:[]},g=(l.descriptorBlockSize/4-6)/4;for(let D=0;D<g;D++){let M={bitOffset:u._nextUint16(),bitLength:u._nextUint8(),channelType:u._nextUint8(),samplePosition:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&M.channelType?(M.sampleLower=u._nextInt32(),M.sampleUpper=u._nextInt32()):(M.sampleLower=u._nextUint32(),M.sampleUpper=u._nextUint32()),l.samples[D]=M}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(l);let p=new Xs(e,h,A,!0);for(;p._offset<A;){let D=p._nextUint32(),M=p._scan(D),L=Jm(M),N=p._scan(D-M.byteLength);n.keyValue[L]=L.match(/^ktx/i)?Jm(N):N,p._offset%4&&p._skip(4-p._offset%4)}if(f<=0)return n;let b=new Xs(e,m,f,!0),w=b._nextUint16(),x=b._nextUint16(),B=b._nextUint32(),y=b._nextUint32(),v=b._nextUint32(),i=b._nextUint32(),E=[];for(let D=0;D<a;D++)E.push({imageFlags:b._nextUint32(),rgbSliceByteOffset:b._nextUint32(),rgbSliceByteLength:b._nextUint32(),alphaSliceByteOffset:b._nextUint32(),alphaSliceByteLength:b._nextUint32()});let C=m+b._offset,I=C+B,S=I+y,R=S+v,T=new Uint8Array(e.buffer,e.byteOffset+C,B),z=new Uint8Array(e.buffer,e.byteOffset+I,y),k=new Uint8Array(e.buffer,e.byteOffset+S,v),Q=new Uint8Array(e.buffer,e.byteOffset+R,i);return n.globalData={endpointCount:w,selectorCount:x,imageDescs:E,endpointsData:T,selectorsData:z,tablesData:k,extendedData:Q},n}var Wl,Kn,Jl,Ul={env:{emscripten_notify_memory_growth:function(e){Jl=new Uint8Array(Kn.exports.memory.buffer)}}},a5=class{init(){return Wl||(Wl=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Xm).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,Ul)).then(this._init):WebAssembly.instantiate(Buffer.from(Xm,"base64"),Ul).then(this._init),Wl)}_init(e){Kn=e.instance,Ul.env.emscripten_notify_memory_growth(0)}decode(e,o=0){if(!Kn)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,t=Kn.exports.malloc(n);Jl.set(e,t),o=o||Number(Kn.exports.ZSTD_findDecompressedSize(t,n));let r=Kn.exports.malloc(o),a=Kn.exports.ZSTD_decompress(r,o,t,n),c=Jl.slice(r,r+a);return Kn.exports.free(t),Kn.exports.free(r),c}},Xm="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",ql=new WeakMap,Vl=0,Kl,Vr=class $s extends Bf{constructor(o){super(o),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Jx,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(o){return this.transcoderPath=o,this}setWorkerLimit(o){return this.workerPool.setWorkerLimit(o),this}async detectSupportAsync(o){return this.workerConfig={astcSupported:await o.hasFeatureAsync("texture-compression-astc"),etc1Supported:await o.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await o.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await o.hasFeatureAsync("texture-compression-bc"),bptcSupported:await o.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await o.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(o){return o.isWebGPURenderer===!0?this.workerConfig={astcSupported:o.hasFeature("texture-compression-astc"),etc1Supported:o.hasFeature("texture-compression-etc1"),etc2Supported:o.hasFeature("texture-compression-etc2"),dxtSupported:o.hasFeature("texture-compression-bc"),bptcSupported:o.hasFeature("texture-compression-bptc"),pvrtcSupported:o.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:o.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:o.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:o.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:o.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:o.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:o.extensions.has("WEBGL_compressed_texture_pvrtc")||o.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let o=new Ii(this.manager);o.setPath(this.transcoderPath),o.setWithCredentials(this.withCredentials);let n=o.loadAsync("basis_transcoder.js"),t=new Ii(this.manager);t.setPath(this.transcoderPath),t.setResponseType("arraybuffer"),t.setWithCredentials(this.withCredentials);let r=t.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,r]).then(([a,c])=>{let s=$s.BasisWorker.toString(),h=["/* constants */","let _EngineFormat = "+JSON.stringify($s.EngineFormat),"let _TranscoderFormat = "+JSON.stringify($s.TranscoderFormat),"let _BasisFormat = "+JSON.stringify($s.BasisFormat),"/* basis_transcoder.js */",a,"/* worker */",s.substring(s.indexOf("{")+1,s.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([h])),this.transcoderBinary=c,this.workerPool.setWorkerCreator(()=>{let A=new Worker(this.workerSourceURL),m=this.transcoderBinary.slice(0);return A.postMessage({type:"init",config:this.workerConfig,transcoderBinary:m},[m]),A})}),Vl>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Vl++}return this.transcoderPending}load(o,n,t,r){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let a=new Ii(this.manager);a.setResponseType("arraybuffer"),a.setWithCredentials(this.withCredentials),a.load(o,c=>{if(ql.has(c))return ql.get(c).promise.then(n).catch(r);this._createTexture(c).then(s=>n?n(s):null).catch(r)},t,r)}_createTextureFrom(o,n){let{faces:t,width:r,height:a,format:c,type:s,error:h,dfdFlags:A}=o;if(s==="error")return Promise.reject(h);let m;if(n.faceCount===6)m=new wf(t,c,Bo);else{let f=t[0].mipmaps;m=n.layerCount>1?new yf(f,r,a,n.layerCount,c,Bo):new dc(f,r,a,c,Bo)}return m.minFilter=t[0].mipmaps.length===1?tn:pi,m.magFilter=tn,m.generateMipmaps=!1,m.needsUpdate=!0,m.colorSpace=up(n),m.premultiplyAlpha=!!(A&$x),m}async _createTexture(o,n={}){let t=r5(new Uint8Array(o));if(t.vkFormat!==o5)return i5(t);let r=n,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:o,taskConfig:r},[o])).then(c=>this._createTextureFrom(c.data,t));return ql.set(o,{promise:a}),a}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Vl--,this}};Vr.BasisFormat={ETC1S:0,UASTC_4x4:1};Vr.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};Vr.EngineFormat={RGBAFormat:on,RGBA_ASTC_4x4_Format:of,RGBA_BPTC_Format:nf,RGBA_ETC2_EAC_Format:tf,RGBA_PVRTC_4BPPV1_Format:$A,RGBA_S3TC_DXT5_Format:JA,RGB_ETC1_Format:ZA,RGB_ETC2_Format:ef,RGB_PVRTC_4BPPV1_Format:XA,RGBA_S3TC_DXT1_Format:jA};Vr.BasisWorker=function(){let e,o,n,t=_EngineFormat,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(l){let g=l.data;switch(g.type){case"init":e=g.config,c(g.transcoderBinary);break;case"transcode":o.then(()=>{try{let{faces:p,buffers:b,width:w,height:x,hasAlpha:B,format:y,dfdFlags:v}=s(g.buffer);self.postMessage({type:"transcode",id:g.id,faces:p,width:w,height:x,hasAlpha:B,format:y,dfdFlags:v},b)}catch(p){console.error(p),self.postMessage({type:"error",id:g.id,error:p.message})}});break}});function c(l){o=new Promise(g=>{n={wasmBinary:l,onRuntimeInitialized:g},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function s(l){let g=new n.KTX2File(new Uint8Array(l));function p(){g.close(),g.delete()}if(!g.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let b=g.isUASTC()?a.UASTC_4x4:a.ETC1S,w=g.getWidth(),x=g.getHeight(),B=g.getLayers()||1,y=g.getLevels(),v=g.getFaces(),i=g.getHasAlpha(),E=g.getDFDFlags(),{transcoderFormat:C,engineFormat:I}=f(b,w,x,i);if(!w||!x||!y)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let S=[],R=[];for(let T=0;T<v;T++){let z=[];for(let k=0;k<y;k++){let Q=[],D,M;for(let N=0;N<B;N++){let W=g.getImageLevelInfo(k,N,T);T===0&&k===0&&N===0&&(W.origWidth%4!==0||W.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),y>1?(D=W.origWidth,M=W.origHeight):(D=W.width,M=W.height);let $=new Uint8Array(g.getImageTranscodedSizeInBytes(k,N,0,C));if(!g.transcodeImage($,k,N,T,C,0,-1,-1))throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");Q.push($)}let L=u(Q);z.push({data:L,width:D,height:M}),R.push(L.buffer)}S.push({mipmaps:z,width:w,height:x,format:I})}return p(),{faces:S,buffers:R,width:w,height:x,hasAlpha:i,format:I,dfdFlags:E}}let h=[{if:"astcSupported",basisFormat:[a.UASTC_4x4],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[t.RGBA_ASTC_4x4_Format,t.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[t.RGBA_BPTC_Format,t.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.BC1,r.BC3],engineFormat:[t.RGBA_S3TC_DXT1_Format,t.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[t.RGB_ETC2_Format,t.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.ETC1],engineFormat:[t.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[t.RGB_PVRTC_4BPPV1_Format,t.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],A=h.sort(function(l,g){return l.priorityETC1S-g.priorityETC1S}),m=h.sort(function(l,g){return l.priorityUASTC-g.priorityUASTC});function f(l,g,p,b){let w,x,B=l===a.ETC1S?A:m;for(let y=0;y<B.length;y++){let v=B[y];if(e[v.if]&&v.basisFormat.includes(l)&&!(b&&v.transcoderFormat.length<2)&&!(v.needsPowerOfTwo&&!(d(g)&&d(p))))return w=v.transcoderFormat[b?1:0],x=v.engineFormat[b?1:0],{transcoderFormat:w,engineFormat:x}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),w=r.RGBA32,x=t.RGBAFormat,{transcoderFormat:w,engineFormat:x}}function d(l){return l<=2?!0:(l&l-1)===0&&l!==0}function u(l){if(l.length===1)return l[0];let g=0;for(let w=0;w<l.length;w++){let x=l[w];g+=x.byteLength}let p=new Uint8Array(g),b=0;for(let w=0;w<l.length;w++){let x=l[w];p.set(x,b),b+=x.byteLength}return p}};var s5=new Set([on,ia,sa]),Yl={[lp]:on,[sp]:on,[op]:on,[np]:on,[cp]:ia,[ap]:ia,[ep]:ia,[tp]:ia,[ip]:sa,[rp]:sa,[Zm]:sa,[$m]:sa,[fp]:Ac,[Ap]:Ac},jl={[lp]:ls,[sp]:Ro,[op]:Bo,[np]:Bo,[cp]:ls,[ap]:Ro,[ep]:Bo,[tp]:Bo,[ip]:ls,[rp]:Ro,[Zm]:Bo,[$m]:Bo,[fp]:Bo,[Ap]:Bo};async function i5(e){let{vkFormat:o}=e;if(Yl[o]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===Ym&&(Kl||(Kl=new Promise(async a=>{let c=new a5;await c.init(),a(c)})),n=await Kl);let t=[];for(let a=0;a<e.levels.length;a++){let c=Math.max(1,e.pixelWidth>>a),s=Math.max(1,e.pixelHeight>>a),h=e.pixelDepth?Math.max(1,e.pixelDepth>>a):0,A=e.levels[a],m;if(e.supercompressionScheme===Xx)m=A.levelData;else if(e.supercompressionScheme===Ym)m=n.decode(A.levelData,A.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;jl[o]===ls?f=new Float32Array(m.buffer,m.byteOffset,m.byteLength/Float32Array.BYTES_PER_ELEMENT):jl[o]===Ro?f=new Uint16Array(m.buffer,m.byteOffset,m.byteLength/Uint16Array.BYTES_PER_ELEMENT):f=m,t.push({data:f,width:c,height:s,depth:h})}let r;if(s5.has(Yl[o]))r=e.pixelDepth===0?new fa(t[0].data,e.pixelWidth,e.pixelHeight):new lf(t[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");r=new dc(t,e.pixelWidth,e.pixelHeight)}return r.mipmaps=t,r.type=jl[o],r.format=Yl[o],r.colorSpace=up(e),r.needsUpdate=!0,Promise.resolve(r)}function up(e){let o=e.dataFormatDescriptor[0];return o.colorPrimaries===e5?o.transferFunction===jm?Io:rf:o.colorPrimaries===t5?o.transferFunction===jm?af:sf:o.colorPrimaries===Zx?fc:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${o.colorPrimaries}"`),fc)}var Br=e=>+(e/1048576).toFixed(1),L0="isola-visit";function dp(e){let o=e.isInterleavedBufferAttribute?e.data:e;return o.array?o.array.BYTES_PER_ELEMENT:o.userData&&o.userData.bpe||(e.normalized?2:4)}function c5(e){let o=new Set,n=0,t={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let a=r.geometry,c=0;for(let h of Object.values(a.attributes)){let A=h.isInterleavedBufferAttribute?h.data:h;o.has(A)||(o.add(A),c+=(h.isInterleavedBufferAttribute?A.stride*A.count:h.count*h.itemSize)*dp(h))}a.index&&!o.has(a.index)&&(o.add(a.index),c+=a.index.count*dp(a.index)),n+=c;let s=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";t[s]=(t[s]||0)+c}),{bytes:n,by:t}}function l5(e,o=[]){let n=new Set,t=0,r=[],a=c=>{if(!c||!c.isTexture||c.isRenderTargetTexture||n.has(c)||!c.image)return;n.add(c);let s=c.image,h=s.width||0,A=s.height||0;if(!h||!A)return;let m=h*A*(c.isCompressedTexture?1:4)*(c.generateMipmaps||c.isCompressedTexture&&c.mipmaps&&c.mipmaps.length>1?4/3:1);t+=m,r.push({name:c.name||(s.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:h,h:A,mb:Br(m)})};e.traverse(c=>{let s=c.material?[].concat(c.material):[];for(let h of s){for(let A of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])a(h[A]);if(h.uniforms)for(let A of Object.values(h.uniforms))a(A&&A.value)}});for(let c of o)a(c);return r.sort((c,s)=>s.mb-c.mb),{bytes:t,list:r}}function hp(e){let{renderer:o,scene:n}=e,t=[],r=!1,a=null;try{let m=localStorage.getItem(L0);(m==="loading"||m==="ready")&&(a="died while "+m),localStorage.setItem(L0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(L0,"left")}catch{}});let c=null,s=-1e9,h=(m=!0)=>{let f=performance.now();(m||!c||f-s>1e4)&&(c={geo:c5(n),tex:l5(n,e.extraTextures||[])},s=f);let{geo:d,tex:u}=c,l=(e.targets?e.targets():[]).map(v=>({...v,mb:Br(v.w*v.h*v.bpp)})),g=+l.reduce((v,i)=>v+i.mb,0).toFixed(1),p=t.slice().sort((v,i)=>v-i),b=p.length?{median:+p[p.length>>1].toFixed(1),p90:+p[Math.floor(p.length*.9)].toFixed(1),n:p.length}:null,w=performance.memory?Br(performance.memory.usedJSHeapSize):null,x=e.load?e.load():{},B=v=>x[v]===void 0?null:Math.round(x[v]-x.t0),y=o.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+o.getPixelRatio().toFixed(2),canvas:[y.width,y.height],css:[innerWidth,innerHeight],geometryMB:Br(d.bytes),geometryBy:Object.fromEntries(Object.entries(d.by).sort((v,i)=>i[1]-v[1]).slice(0,12).map(([v,i])=>[v,Br(i)])),texturesMB:Br(u.bytes),textures:u.list.slice(0,12),targetsMB:g,targets:l,totalMB:+(Br(d.bytes)+Br(u.bytes)+g+(w||0)).toFixed(0),heapMB:w,frame:b,programs:(o.info.programs||[]).length,load:{fetched:B("fetched"),parsed:B("parsed"),meadow:B("meadow"),visited:B("visited"),ready:B("ready"),meadowFetched:B("meadowFetched"),meadowReady:B("meadowReady")},ready:r,lastVisit:a}};window.STATS=()=>h(!0);let A=null;if(e.overlay){A=document.createElement("pre"),A.id="stats",A.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(A);let m=()=>{let f=h(!1),d=f.tier||{};A.textContent=[`${f.build}  ${d.memory?"phone tier":"desktop tier"}${d.touch?" touch":""}  dpr ${f.dpr}  ${f.canvas[0]}x${f.canvas[1]}`,`gpu  geo ${f.geometryMB} + tex ${f.texturesMB} + targets ${f.targetsMB}${f.heapMB!=null?" + heap "+f.heapMB:""} = ${f.totalMB} MB`,`frame ${f.frame?f.frame.median+" ms (p90 "+f.frame.p90+")":"-"}  programs ${f.programs}${d.applied&&d.applied.length?"  ladder "+JSON.stringify(d.applied):""}`,`load  fetch ${f.load.fetched}  parse ${f.load.parsed}  build ${f.load.visited}  ready ${f.load.ready} ms  meadow ${f.load.meadowReady} ms`,f.lastVisit?`last visit: ${f.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(m,1e3),setTimeout(m,100)}return{frame(m){m>0&&m<500&&(t.push(m),t.length>240&&t.shift())},ready(){r=!0;try{localStorage.setItem(L0,"ready")}catch{}},snapshot:h}}function mp({camera:e,grid:o,eye:n=1.8,pad:t=1.3}){let r={grid:o,boxes:[],lines:[],trunk:null,eye:n,pad:t};function a(u){let g=u.geometry.attributes.position;u.updateWorldMatrix(!0,!1);let p=new X,b=new ht().setFromObject(u),w={N:112,x0:b.min.x,z0:b.min.z,cw:(b.max.x-b.min.x)/112,ch:(b.max.z-b.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let x=0;x<g.count;x++){p.fromBufferAttribute(g,x).applyMatrix4(u.matrixWorld);let B=Math.min(111,Math.max(0,Math.floor((p.x-w.x0)/w.cw))),v=Math.min(111,Math.max(0,Math.floor((p.z-w.z0)/w.ch)))*112+B;p.y>w.h[v]&&(w.h[v]=p.y)}for(let x=0;x<6;x++){let B=w.h.slice();for(let y=0;y<112;y++)for(let v=0;v<112;v++){let i=y*112+v;if(B[i]>-1e8)continue;let E=-1e9;for(let[C,I]of[[1,0],[-1,0],[0,1],[0,-1]]){let S=v+C,R=y+I;if(S<0||R<0||S>=112||R>=112)continue;let T=B[R*112+S];T>E&&(E=T)}E>-1e8&&(w.h[i]=E)}}for(let x=0;x<12544;x++)w.h[x]<-1e8&&(w.h[x]=0);r.grid=w}function c(u,l){let g=r.grid;if(!g)return 0;let p=(u-g.x0)/g.cw-.5,b=(l-g.z0)/g.ch-.5;if(p<-1||b<-1||p>g.N||b>g.N)return 0;let w=Math.min(g.N-2,Math.max(0,Math.floor(p))),x=Math.min(g.N-2,Math.max(0,Math.floor(b))),B=Math.min(1,Math.max(0,p-w)),y=Math.min(1,Math.max(0,b-x)),v=g.h,i=g.N,E=v[x*i+w]*(1-B)+v[x*i+w+1]*B,C=v[(x+1)*i+w]*(1-B)+v[(x+1)*i+w+1]*B;return E*(1-y)+C*y}let s=new X,h=new X;function A(u,l,g){u.updateWorldMatrix(!0,!1),u.geometry.computeBoundingBox();let p=new X;u.matrixWorld.decompose(new X,new Yt,p);let b=u.geometry.boundingBox.clone();b.min.x-=l/p.x,b.max.x+=l/p.x,b.min.y-=l/p.y,b.max.y+=l/p.y,b.min.z-=l/p.z,b.max.z+=l/p.z,r.boxes.push({mat:u.matrixWorld.clone(),inv:u.matrixWorld.clone().invert(),bb:b,tag:g})}function m(u,l){u.updateWorldMatrix(!0,!1);let g=u.geometry.attributes.position,p=new X,b=[],w=0,x=0,B=-1e9;for(let T=0;T<g.count;T+=Math.max(1,Math.floor(g.count/2e3)))p.fromBufferAttribute(g,T).applyMatrix4(u.matrixWorld),b.push([p.x,p.z]),w+=p.x,x+=p.z,B=Math.max(B,p.y);w/=b.length,x/=b.length;let y=0,v=0,i=0;for(let[T,z]of b)y+=(T-w)**2,v+=(T-w)*(z-x),i+=(z-x)**2;let E=.5*Math.atan2(2*v,y-i),C=Math.cos(E),I=Math.sin(E),S=1e9,R=-1e9;for(let[T,z]of b){let k=(T-w)*C+(z-x)*I;S=Math.min(S,k),R=Math.max(R,k)}r.lines.push({ax:w+C*S,az:x+I*S,bx:w+C*R,bz:x+I*R,r:l,top:B+l})}function f(u,l){let g=u.dot(l);g<0&&u.addScaledVector(l,-g)}function d(u){let l=e.position;for(let b of r.boxes){if(s.copy(l).applyMatrix4(b.inv),!b.bb.containsPoint(s))continue;let w=[s.x-b.bb.min.x,b.bb.max.x-s.x,1/0,b.bb.max.y-s.y,s.z-b.bb.min.z,b.bb.max.z-s.z],x=0;for(let B=1;B<6;B++)w[B]<w[x]&&(x=B);x===0?s.x=b.bb.min.x:x===1?s.x=b.bb.max.x:x===3?s.y=b.bb.max.y:x===4?s.z=b.bb.min.z:s.z=b.bb.max.z,l.copy(s.applyMatrix4(b.mat)),u&&(h.set(x===0?-1:x===1?1:0,x===3?1:0,x===4?-1:x===5?1:0).transformDirection(b.mat),f(u,h))}for(let b of r.lines){if(l.y>b.top)continue;let w=b.bx-b.ax,x=b.bz-b.az,B=w*w+x*x||1,y=Math.min(1,Math.max(0,((l.x-b.ax)*w+(l.z-b.az)*x)/B)),v=l.x-(b.ax+y*w),i=l.z-(b.az+y*x),E=Math.hypot(v,i);if(E<b.r){let C=b.r/Math.max(E,1e-4);l.x=b.ax+y*w+v*C,l.z=b.az+y*x+i*C,u&&E>1e-4&&f(u,h.set(v/E,0,i/E))}}let g=r.trunk;if(g&&l.y<g.top){let b=l.x-g.x,w=l.z-g.z,x=Math.hypot(b,w);if(x<g.r){let B=g.r/Math.max(x,1e-4);l.x=g.x+b*B,l.z=g.z+w*B,u&&x>1e-4&&f(u,h.set(b/x,0,w/x))}}let p=Math.max(1.2,c(l.x,l.z)+r.eye);l.y<p&&(l.y=p,u&&u.y<0&&(u.y=0))}return{COLLIDE:r,groundY:c,registerBox:A,registerLine:m,buildGroundGrid:a,collideCamera:d}}function pp({camera:e,controls:o,canvas:n,hud:t,stickEl:r,turnEl:a,collideCamera:c,fov0:s,touchFirst:h,onHeroKey:A,groundY:m=null,locked:f=()=>!1}){let d=t,u=0,l={on:!0,vel:new X,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:s};function g(){let M=new X;e.getWorldDirection(M),l.pitch=Math.asin(ko.clamp(M.y,-1,1)),l.yaw=Math.atan2(-M.x,-M.z),l.roll=0,l.vel.set(0,0,0),l.lookX=l.lookY=0}let p={f:0,r:0},b=!1;function w(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),b=!0,d.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let x=M=>{M.pointerId===l.dragId&&(l.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",M=>{if(!(f()||!l.on||M.button>1)&&(M.pointerType==="touch"&&w(),!l.drag)){l.drag=!0,l.dragId=M.pointerId,l.lastX=M.clientX,l.lastY=M.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(M.pointerId)}catch{}}}),addEventListener("pointermove",M=>{if(f()||!l.on||!l.drag||M.pointerId!==l.dragId)return;let L=M.pointerType==="touch"?.003:.0016,N=W=>Math.max(-150,Math.min(150,W));l.lookX-=N(M.clientX-l.lastX)*L,l.lookY-=N(M.clientY-l.lastY)*L,l.lastX=M.clientX,l.lastY=M.clientY}),addEventListener("pointerup",x),addEventListener("pointercancel",x),n.addEventListener("lostpointercapture",x),n.addEventListener("contextmenu",M=>{M.preventDefault(),l.drag&&x({pointerId:l.dragId})});let B=r.querySelector(".knob"),y={id:-1,cx:0,cy:0,R:40};function v(M){let L=M.clientX-y.cx,N=M.clientY-y.cy,W=Math.hypot(L,N),$=Math.min(W/y.R,1),J=W>0?L/W:0,re=W>0?N/W:0,q=$<.12?0:($-.12)/.88;p.r=J*q,p.f=-re*q,B.style.transform=`translate(${(J*$*y.R).toFixed(1)}px, ${(re*$*y.R).toFixed(1)}px)`}function i(M){M&&M.pointerId!==y.id||(y.id=-1,p.f=p.r=0,r.classList.remove("live"),B.style.transform="")}r.addEventListener("pointerdown",M=>{if(f()||y.id>=0)return;w();let L=r.getBoundingClientRect();y.cx=L.left+L.width/2,y.cy=L.top+L.height/2,y.id=M.pointerId,r.classList.add("live");try{r.setPointerCapture(M.pointerId)}catch{}v(M),M.preventDefault()}),r.addEventListener("pointermove",M=>{M.pointerId===y.id&&v(M)}),r.addEventListener("pointerup",i),r.addEventListener("pointercancel",i),r.addEventListener("lostpointercapture",i),h&&w();function E(M){if(f())return;let N=M>0&&Math.abs(l.lookX)+Math.abs(l.lookY)<1e-7&&!D()?1:1-Math.exp(-M*14),W=l.lookX*N,$=l.lookY*N;l.lookX-=W,l.lookY-=$,l.yaw+=W,l.pitch=ko.clamp(l.pitch+$,-1.25,1.25);let J=l.yaw,re=l.pitch,q=Math.cos(re),Z=l.ground,oe=Z&&Z.update(e.position,M),ie=!!(oe&&oe.walk),ee=ie?T.set(-Math.sin(J),0,-Math.cos(J)):T.set(-Math.sin(J)*q,Math.sin(re),-Math.cos(J)*q),O=z.set(Math.cos(J),0,-Math.sin(J)),Y=k.set(0,0,0);S.w&&Y.add(ee),S.s&&Y.sub(ee),S.d&&Y.add(O),S.a&&Y.sub(O),(p.f||p.r)&&Y.addScaledVector(ee,p.f).addScaledVector(O,p.r);let G=Y.lengthSq()>0,V=m?m(e.position.x,e.position.z):0,P=V>.15?1-Math.min(1,Math.max(0,(e.position.y-V-6)/14)):0,F=oe?oe.speed:18,_=F+(Math.min(F,9)-F)*P;if(G){let ne=Y.length();Y.multiplyScalar(_*Math.min(ne,1)/ne)}let U=G?4:6;if(G&&(u+=M,u>=.65&&d.classList.add("used")),l.vel.lerp(Y,1-Math.exp(-M*U)),!G&&l.vel.lengthSq()<1e-4&&l.vel.set(0,0,0),e.position.addScaledVector(l.vel,M),ie)Z.constrain(e.position,l.vel,M);else{e.position.y<1.2&&(e.position.y=1.2,l.vel.y<0&&(l.vel.y=0));let ne=e.position.x-14.5,se=e.position.z,te=Math.hypot(ne,se);te>300&&(e.position.x=14.5+ne*300/te,e.position.z=se*300/te)}l.roll=0,e.rotation.set(re,J,0,"YXZ"),ie||c(l.vel),o.target.copy(e.position).addScaledVector(ee,60)}let C=new Set(["w","a","s","d"]);function I(M){return M instanceof Element&&!!M.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",M=>{if(f()||M.repeat||M.isComposing||M.metaKey||M.ctrlKey||M.altKey||I(M.target))return;let L=M.key.toLowerCase();if(L==="h"){l.ground?.guiding||A();return}C.has(L)&&(S[L]=!0,d.querySelector(`[data-key="${L}"]`).classList.add("held"),M.preventDefault())}),addEventListener("keyup",M=>{let L=M.key.toLowerCase();C.has(L)&&(S[L]=!1,d.querySelector(`[data-key="${L}"]`).classList.remove("held"))});let S={w:!1,a:!1,s:!1,d:!1};function R(){for(let M in S)S[M]=!1;d.querySelectorAll(".held").forEach(M=>M.classList.remove("held")),l.drag=!1,document.body.classList.remove("dragging"),l.lookX=l.lookY=0,l.vel.set(0,0,0),i()}addEventListener("blur",R),addEventListener("focusin",M=>{I(M.target)&&R()}),addEventListener("visibilitychange",()=>{document.hidden&&R()});let T=new X,z=new X,k=new X;function Q(M){if(f()||!(S.w||S.a||S.s||S.d)||(e.getWorldDirection(T),T.y=0,T.lengthSq()<1e-6))return;T.normalize(),z.set(-T.z,0,T.x);let L=Math.max(o.getDistance(),8)*.2*M;k.set(0,0,0),S.w&&k.addScaledVector(T,L),S.s&&k.addScaledVector(T,-L),S.d&&k.addScaledVector(z,L),S.a&&k.addScaledVector(z,-L),e.position.add(k),o.target.add(k);let N=o.target.x-14.5,W=o.target.z,$=Math.hypot(N,W);if($>260){let J=260/$,re=new X(N*(J-1),0,W*(J-1));o.target.add(re),e.position.add(re)}}function D(){return S.w||S.a||S.s||S.d||!!(p.f||p.r)||l.drag||l.vel.lengthSq()>1e-4||Math.abs(l.lookX)+Math.abs(l.lookY)>1e-4}return{FLY:l,MOVE:p,KEYS:S,syncFromCamera:g,fly:E,walk:Q,releaseMovement:R,enableTouch:w,active:D,get touchActive(){return b}}}function gp({renderer:e,q:o,touchFirst:n,dev:t,knobs:r,mirrorTarget:a,onDprChange:c,light:s=!1,hooks:h={}}){let A=n||o.get("tier")==="phone"||s;A&&(r.shadow=2048),t&&o.get("shadow")&&(r.shadow=+o.get("shadow"));let m=k=>Math.min(k,s?1:A?1.5:2),f=m(devicePixelRatio),d=()=>o.get("dpr")?Math.max(.5,Math.min(+o.get("dpr")||f,f)):f,u=d(),l=A?2e6:42e5,g=k=>{let Q=innerWidth*innerHeight*k*k;return Q>l?k*Math.sqrt(l/Q):k},p={on:!o.has("capture")&&o.get("tier")!=="full"&&!o.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:A?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},b=1/0;function w(){e.setDrawingBufferSize(innerWidth,innerHeight,g(u)),c()}function x(k){u=k,w()}let B,y=!1;function v(){clearTimeout(B),y=!1,B=setTimeout(()=>{y=innerWidth>0&&innerHeight>0},100)}function i(){return y?(y=!1,w(),!0):!1}function E(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{f=m(devicePixelRatio),u=Math.min(d(),b),v(),E()},{once:!0})}E();function C(k){let Q=[];if(k.dpr!==void 0){if(k.dpr>=u)return null;let D=b;b=k.dpr,x(Math.min(u,b)),Q.push(()=>{b=D,x(Math.min(d(),b))})}if(k.mirror){let D=a();if(!D)return null;let M=D.width;D.setSize(k.mirror,k.mirror),Q.push(()=>D.setSize(M,M))}if(k.shadow){let D=r.shadow;r.shadow=Math.min(r.shadow||4096,k.shadow),Q.push(()=>{r.shadow=D})}if(k.mirrorHalf){let D=r.mirrorHalf;r.mirrorHalf=!0,Q.push(()=>{r.mirrorHalf=D})}if(k.shadowHold){let D=r.shadowHold;r.shadowHold=!0,Q.push(()=>{r.shadowHold=D})}if(k.kuwHalf&&h.kuwHalf){let D=h.kuwHalf(!0);Q.push(()=>h.kuwHalf(D))}if(k.samples!==void 0&&h.samples){let D=h.samples(k.samples);Q.push(()=>h.samples(D))}if(k.bladeNear!==void 0&&h.bladeNear){let D=h.bladeNear(k.bladeNear);Q.push(()=>h.bladeNear(D))}return p.applied.push(k),console.info("tier: "+JSON.stringify(k)+" (late frames)"),()=>{for(let D of Q)D();p.applied.splice(p.applied.lastIndexOf(k),1),console.info("tier: back from "+JSON.stringify(k))}}let I=2e3,S=1e4;function R(k){return k.sort((Q,D)=>Q-D),k[Math.floor(k.length*.1)]}if(p.on&&typeof requestAnimationFrame=="function"){let k=[],Q=0,D=performance.now(),M=L=>{let N=L-D;D=L,N>0&&N<200&&(k.push(N),Q+=N),Q>=I&&k.length>=30&&(p.period=Math.min(p.period,R(k)),k.length=0,Q=0),!p.readyAt&&performance.now()-p.t0<6e4&&requestAnimationFrame(M)};requestAnimationFrame(L=>{D=L,requestAnimationFrame(M)})}function T(k,Q,D=20){if(k>=200||(p.dts.push(k),p.span+=k,p.span<I||p.dts.length<30))return;let M=p.dts;p.dts=[],p.span=0,p.period=Math.min(p.period,R(M));let L=Math.max(1.5*p.period,D),N=0;for(let $ of M)$>L&&N++;if(p.late=N/M.length,p.late>.2){if(p.calm=0,Q-p.lastDown<4e3&&p.lastStepUp<p.lastDown)return;for(;p.step<p.ladder.length;){let $=p.step++,J=C(p.ladder[$]);if(J){p.undo.push({i:$,undo:J}),p.lastDown=Q;break}}return}p.calm=p.late<.02?p.calm+I:0;let W=p.undo[p.undo.length-1];p.calm<S||!W||(p.ups[W.i]||0)>=2||(p.undo.pop(),W.undo(),p.step=W.i,p.ups[W.i]=(p.ups[W.i]||0)+1,p.calm=0,p.lastStepUp=Q)}return{memory:A,light:s,TIER:p,get dpr(){return u},fitDpr:g,applyDpr:x,tierApply:C,tierStep:T,wholeLadder:()=>{for(let k of p.ladder)C(k);p.step=p.ladder.length},requestResize:v,resizeForFrame:i,get resizePending(){return y}}}function Xl(e,o){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(o,n)}function vp(e){let n=new Uint8Array(131072),t=30263;function r(f,d){let u=new Float32Array(f*d);for(let l=0;l<u.length;l++)t=Math.imul(t,1664525)+1013904223>>>0,u[l]=t/4294967296-.5;return(l,g)=>{let p=l*f/256,b=g*d/256,w=Math.floor(p),x=Math.floor(b),B=p-w,y=b-x,v=i=>u[i*f+w]*(1-B)+u[i*f+(w+1)%f]*B;return v(x)*(1-y)+v((x+1)%d)*y}}let a=r(256,256),c=r(108,132),s=r(36,95),h=r(21,18),A=f=>Math.min(255,Math.max(0,Math.round(127.5+255*f)));for(let f=0;f<256;f++)for(let d=0;d<256;d++){let u=2*(f*256+d),l=s(d,f);n[u]=A(.54*a(d,f)+.67*c(d,f)+.38*l),n[u+1]=A(1.08*h(d,f)+.46*l)}let m=new e.DataTexture(n,256,256,e.RGFormat);return m.wrapS=m.wrapT=e.RepeatWrapping,m.minFilter=m.magFilter=e.LinearFilter,m.needsUpdate=!0,m}function xp({renderer:e,samples:o,halfKuwahara:n=!1}){let t=new tr(2,2,{minFilter:tn,magFilter:tn,colorSpace:Io,samples:o});t.depthTexture=new wi(2,2),t.depthTexture.type=YA;let r=new Aa,a=new uf(-1,1,1,-1,0,1),c=new Lt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:vp(qe)},tDiffuse:{value:t.texture},tDepth:{value:t.depthTexture},tBox:{value:null},uRes:{value:new Qe(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new _e(new or(2,2),c));let s=n,h,A;function m(){let I=s?tn:Mr,S={type:Ro,minFilter:I,magFilter:I,depthBuffer:!1,generateMipmaps:!1};h?.dispose(),A?.dispose(),h=new tr(2,2,{...S,minFilter:Mr,magFilter:Mr}),A=new tr(2,2,S)}m();let f=new Lt({glslVersion:uc,uniforms:{tA:{value:null},uStep:{value:new Qe}},vertexShader:`varying vec2 vUv;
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
      }`}),d=new Lt({glslVersion:uc,uniforms:{tA:{value:null},uStep:{value:new Qe}},vertexShader:f.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),u=new Aa,l=new Aa;u.add(new _e(new or(2,2),f)),l.add(new _e(new or(2,2),d));let g=(()=>{let I=e.getContext();return!!(I.getExtension("EXT_color_buffer_float")||I.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function p(){let I=e.getPixelRatio(),S=Math.floor(innerWidth*I),R=Math.floor(innerHeight*I);t.setSize(S,R);let T=s?.5:1;h.setSize(Math.ceil(S*T),Math.ceil(R*T)),A.setSize(h.width,h.height),c.uniforms.tDepth.value=t.depthTexture,c.uniforms.uRes.value.set(S,R)}p();let b=null,w=I=>{b=I};function x(I,S,R){c.uniforms.uNear.value=S.near,c.uniforms.uFar.value=S.far,e.setRenderTarget(t),e.render(I,S);let T=b?b(t,S):t.texture;c.uniforms.tDiffuse.value=T;let z=g&&!R.kuwLoop&&c.uniforms.uRadius.value===4&&c.uniforms.uMix.value>.001;if(z){let D=f.uniforms;D.tA.value=T,D.uStep.value.set(1/t.width,0),e.setRenderTarget(h),e.render(u,a),d.uniforms.tA.value=h.texture,d.uniforms.uStep.value.set(0,1/h.height),e.setRenderTarget(A),e.render(l,a),c.uniforms.tBox.value=A.texture}let k=c.defines,Q=c.uniforms.uCel.value>.001?1:0;(k.FAST!==+z||k.CEL!==Q)&&(k.FAST=+z,k.CEL=Q,c.needsUpdate=!0),e.setRenderTarget(null),e.render(r,a)}async function B(I,S,R=null,T=[]){let z=e.getRenderTarget(),k=I.fog;try{e.setRenderTarget(t);let Q=R?e.compileAsync(y(R),S,I):e.compileAsync(I,S),D=null;try{I.fog=null,D=T.length&&e.compileAsync(y(T),S,I)}finally{I.fog=k}let M=g&&Promise.all([u,l].map(N=>e.compileAsync(N,a)));e.setRenderTarget(null),c.defines.FAST=+g;let L=e.compileAsync(r,a);await Promise.all([Q,D,M,L])}finally{e.setRenderTarget(z)}}let y=I=>({traverse:S=>I.forEach(S),traverseVisible(){}});function v(I,S,R){let T=e.getRenderTarget();try{e.setRenderTarget(t),e.compile(y([I]),R,S)}finally{e.setRenderTarget(T)}}function i(I){t.samples!==I&&(t.samples=I,t.dispose())}function E(I){s!==!!I&&(s=!!I,m(),p())}return{material:c,resize:p,render:x,setDay:w,prepare:B,prepareOne:v,targets:()=>[{name:"painterly "+t.samples+"x",w:t.width,h:t.height,bpp:8*(t.samples+1)},{name:"kuwahara",w:h.width,h:h.height,bpp:16}],setSamples:i,setKuwaharaHalf:E,get kuwaharaHalf(){return s},get samples(){return t.samples},get target(){return t}}}function _0(e,o,n){let t=Math.max(0,Math.min(1,(n-e)/(o-e)));return t*t*(3-2*t)}function yp(e,o){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let t=Math.max(n.x-o.x,0,o.x-n.x-n.z),r=Math.max(n.y-o.z,0,o.z-n.y-n.w),a=Math.hypot(t,r);return a<=8?1:1-_0(8,32,a)*(1-_0(.06,.16,(o.y-.02)/a))}function wp(e,o,n,t){let r=e?.tex?.image,a=e?.uniforms?.uGroundBox?.value;if(!r?.data||!a||o.y>10||o.y<.5)return n;let{width:c,height:s,data:h}=r,A=(o.x-a.x)*c/a.z-1,m=(o.z-a.y)*s/a.w-1;if(!(A>=-.5&&m>=-.5&&A<c-1&&m<s-1))return n;let f=Math.max(0,A),d=Math.max(0,m),u=Math.floor(f),l=Math.floor(d),g=f-u,p=d-l,b=4*(u+l*c)+3,w=b+4*c,x=h[b]+(h[b+4]-h[b])*g,B=h[w]+(h[w+4]-h[w])*g,y=8-(x+(B-x)*p)*(16/255),v=_0(2.9,6.3,y)*(1-_0(5.5,10,o.y));return n+(Math.min(t?.085:.13,n)-n)*v}var Zs=class e extends _e{constructor(o,n={}){super(o),this.isReflector=!0,this.type="Reflector",this.camera=new xi;let t=this,r=n.color!==void 0?new at(n.color):new at(8355711),a=n.textureWidth||512,c=n.textureHeight||512,s=n.clipBias||0,h=n.shader||e.ReflectorShader,A=n.multisample!==void 0?n.multisample:4,m=new yi,f=new X,d=new X,u=new X,l=new We,g=new X(0,0,-1),p=new zt,b=new X,w=new X,x=new zt,B=new We,y=new We,v=this.camera,i=new tr(a,c,{samples:A,type:Ro}),E=new We;this.projectionInverse=E,n.soft&&(i.texture.generateMipmaps=!0,i.texture.minFilter=pi,i.depthTexture=new wi(a,c));let C=new Lt({name:h.name!==void 0?h.name:"unspecified",uniforms:ff.clone(h.uniforms),fragmentShader:h.fragmentShader,vertexShader:h.vertexShader});C.uniforms.tDiffuse.value=i.texture,C.uniforms.color.value=r,C.uniforms.textureMatrix.value=B,this.material=C,this.onBeforeRender=function(I,S,R){if(t.holdAll&&!t.holdDirection||(d.setFromMatrixPosition(t.matrixWorld),u.setFromMatrixPosition(R.matrixWorld),l.extractRotation(t.matrixWorld),f.set(0,0,1),f.applyMatrix4(l),b.subVectors(d,u),b.dot(f)>0))return;if(b.reflect(f).negate(),b.add(d),l.extractRotation(R.matrixWorld),g.set(0,0,-1),g.applyMatrix4(l),g.add(u),w.subVectors(d,g),w.reflect(f).negate(),w.add(d),v.position.copy(b),t.holdAll){v.updateMatrixWorld(),B.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),B.multiply(y),B.multiply(v.matrixWorldInverse),B.multiply(t.matrixWorld);return}if(v.up.set(0,1,0),v.up.applyMatrix4(l),v.up.reflect(f),v.lookAt(w),v.far=R.far,v.updateMatrixWorld(),v.projectionMatrix.copy(R.projectionMatrix),v.projectionMatrix.elements[8]*=-1,t.margin>1){let M=v.projectionMatrix.elements,L=t.margin;M[0]/=L,M[5]/=L,M[8]/=L,M[9]/=L}{let M=v.projectionMatrix.elements,L=M[14]/(M[10]-1),N=6e4;M[10]=-(N+L)/(N-L),M[14]=-2*N*L/(N-L)}y.copy(v.projectionMatrix),B.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),B.multiply(v.projectionMatrix),B.multiply(v.matrixWorldInverse),B.multiply(t.matrixWorld),m.setFromNormalAndCoplanarPoint(f,d),m.applyMatrix4(v.matrixWorldInverse),p.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let T=v.projectionMatrix;if(x.x=(Math.sign(p.x)+T.elements[8])/T.elements[0],x.y=(Math.sign(p.y)+T.elements[9])/T.elements[5],x.z=-1,x.w=(1+T.elements[10])/T.elements[14],p.multiplyScalar(2/p.dot(x)),T.elements[2]=p.x,T.elements[6]=p.y,T.elements[10]=p.z+1-s,T.elements[14]=p.w,t.holdTexture)return;E.copy(T).invert(),t.visible=!1;let z=I.getRenderTarget(),k=I.xr.enabled,Q=I.shadowMap.autoUpdate;I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(i),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(S,v),I.xr.enabled=k,I.shadowMap.autoUpdate=Q,I.setRenderTarget(z);let D=R.viewport;D!==void 0&&I.state.viewport(D),t.visible=!0},this.getRenderTarget=function(){return i},this.dispose=function(){i.dispose(),t.material.dispose()}}};Zs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Ep(e){let o=null,n=!1,t=!1,r=!1,a=0,c=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(s){return s||(t=r=!1,a=0),o&&!n&&e.getQueryParameter(o,e.QUERY_RESULT_AVAILABLE)&&(r=t&&!e.getQueryParameter(o,e.QUERY_RESULT),e.deleteQuery(o),o=null),r},begin(s){o||s<a||!e.createQuery||e.isContextLost()||(o=e.createQuery(),o&&(t=n=!0,e.beginQuery(c,o),a=s+(r?75:240)))},end(){n&&(e.endQuery(c),n=!1)}}}function Bp(e,o,n,t,r=!1){return e&&n>=0&&n<(o?330:r?125:t?63:32)}function Ip({renderer:e,camera:o,scene:n,memoryTier:t,time:r,shadow:a,boatWaterline:c,sun:s,dev:h=[],ground:A=null,mirror:{MIRROR:m,MIRROR_KEEP:f,LOD:d,knobs:u,applyBladeLod:l,skip:g=[],leaf:p=null,holdFrame:b=null,lods:w=null}}){let x=new Zs(new Bi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:t&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});x.margin=t?1.12:1;{let Q=e.getContext();!Q.getExtension("EXT_color_buffer_float")&&!Q.getExtension("EXT_color_buffer_half_float")&&(x.getRenderTarget().texture.type=Bo)}x.rotation.x=-Math.PI/2,x.position.set(14.5,.02,0);let B=x.material;B.uniforms.uTime=r,B.uniforms.uAway={value:0},Object.assign(B.uniforms,{uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),B.uniforms.uBoatPointCount={value:0},B.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new X)},B.uniforms.uBoatCenter={value:new Qe},c.then(Q=>{A5(Q).forEach((D,M)=>B.uniforms.uBoatPlanes.value[M].set(...D)),B.uniforms.uBoatCenter.value.set(...Q.center),B.uniforms.uBoatPointCount.value=Q.polygon.length}).catch(Q=>console.error(Q));let y=x.getRenderTarget(),v=Ep(e.getContext()),i=-1/0;Object.assign(B.uniforms,{tMirrorDepth:{value:y.depthTexture},uMirrorProjInv:{value:x.projectionInverse},uMirrorRad:{value:new Qe(1,1)},uMirrorSize:{value:new Qe(y.width,y.height)},uSoft:{value:new Qe(.008,1)}}),B.uniforms.uSun=s;let E=Array.from({length:6},()=>new zt(0,0,0,0));B.uniforms.uRip={value:E},B.uniforms.uGlitter={value:new zt(.1,1.05,.14,.78)},Object.assign(B.uniforms,{uBoatAxis:pt.axis,uBoatHeave:pt.heave,uBoatRoll:pt.roll,uBoatPitch:pt.pitch}),B.uniforms.uCamF={value:new Qe(0,-1)},B.uniforms.uVfov={value:ko.degToRad(o.fov)},B.uniforms.uCamPitch={value:0},A&&Object.assign(B.uniforms,A.uniforms,{uBedTile:da.bed}),t&&(B.defines=Object.assign(B.defines||{},{CHEAP_WATER:""}));for(let Q of h)B.defines=Object.assign(B.defines||{},{["WDEV_"+Q.toUpperCase()]:""});x.updateMatrixWorld(!0),B.uniforms.uSeaWorldInverse={value:x.matrixWorld.clone().invert()},B.polygonOffset=!1,A&&(B.blending=OA,B.blendSrcAlpha=WA,B.blendDstAlpha=UA),B.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${A?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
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
      ${A?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*Fo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,B.fragmentShader=`
    ${mo}
    ${A?`#define WATER_GROUND
`+kn+Lf:""}
    ${yu}
    ${Wf}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${zs}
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
    uniform float uAway;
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
          const float BOX = ${(2*Fo.half).toFixed(1)};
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
      col*=(1.-vec3(.31,.245,.17)*pierContact(vWorld.xz))*(1.-vec3(.28,.24,.18)*pierHollow(vWorld.xz));
      #ifdef LOOK_ROWS


      float gold=smoothstep(-.06,.15,refl.r-refl.b);
      col*=1.-vec3(.161,.134,.102)*trough;
      float lightEdge = smoothstep(2.6,8.,ang) * (1.-.75*shelter);
      col+=mix(vec3(.065,.085,.105),vec3(.163,.114,.072),gold)
          * (.58*crest + lightEdge*(.21*crest+1.25*lip));
      #endif
      if (inBoat) discard;
      col*=1.-vec3(.25,.18,.12)*hullShade;
      gl_FragColor = vec4(srgb2lin(col), (1.-transmission)*(1.-uAway*(1.-smoothstep(14.,30.,length(toP.xz)))));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;{let Q=x.onBeforeRender,D=new Ao,M=new We,L=[];x.drawMirror=function(...W){if(u.noMirror)return;let $=u.mirrorHoldMode!=="texture";x.holdAll=I&&$,x.holdDirection=u.mirrorHoldMode==="direction",x.holdTexture=I&&!$;let J=()=>{Q.apply(this,W);let oe=x.camera.projectionMatrix.elements;B.uniforms.uMirrorRad.value.set(oe[0]/2,oe[5]/2),B.uniforms.uMirrorSize.value.set(y.width,y.height)};if(I){(!x.holdAll||x.holdDirection)&&J();return}S.copy(o.matrixWorld),R.copy(o.projectionMatrix),i=performance.now(),w&&w.mirror(),m.value=1;let re=a.lite.value;re&&u.mirrorPlain!==!1&&(a.lite.value=2);let q=f.value;u.mirrorKeep===void 0&&(f.value=wp(A,o.position,q,t));let Z=u.mirrorKeep===void 0?yp(A,o.position):0;l(o,f.value,d.value>=.5,u.lodRangeOff,!0,Z),p&&p.mirror();for(let oe of g)L.push(oe.visible),oe.visible=!1;try{J()}finally{m.value=0,a.lite.value=re,f.value=q;for(let oe=g.length-1;oe>=0;oe--)g[oe].visible=L.pop();p&&p.main(),w&&w.main(),l(o,1,d.value>=.5,u.lodRangeOff)}};let N=n.onAfterShadows;n.onAfterShadows=function(W,$,J){N&&N.apply(this,arguments),!(J!==o||!x.visible)&&(M.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),D.setFromProjectionMatrix(M),(!x.frustumCulled||D.intersectsObject(x))&&x.drawMirror(W,$,J))},x.onBeforeRender=function(W,$,J){J===o&&v.begin(performance.now())},x.onAfterRender=function(W,$,J){J===o&&v.end()}}x.renderOrder=1,n.add(x);let C=new X,I=!1,S=new We,R=new We,T=()=>u.mirrorHold!==void 0&&u.mirrorHold!==null?!!u.mirrorHold:(u.mirrorHalf!==void 0?u.mirrorHalf:t)&&!u.mirrorEveryFrame&&!!(b?b():(z++&1)===1),z=0;function k(Q,D,M=!1,L=null){let N=L?Math.hypot(Q.position.x-L.x,Q.position.z-L.z):1/0,W=M?0:ko.smoothstep(N,3.2,6.4);D.value=x.position.y=.02+W*(Pf(B.uniforms.uTime.value)-.02),x.updateMatrixWorld(),B.uniforms.uSeaWorldInverse.value.copy(x.matrixWorld).invert(),Q.updateWorldMatrix(!0,!1);let $=S.equals(Q.matrixWorld)&&R.equals(Q.projectionMatrix),J=v.update($),re=performance.now()-i;u.mirrorHold!=null||u.mirrorEveryFrame||u.mirrorHalf===!1?I=T()&&(u.mirrorHold!=null||$):I=Bp($,J,re,t,T()),!(I&&u.mirrorHoldMode!=="texture")&&(Q.getWorldDirection(C),x.material.uniforms.uCamPitch.value=Math.min(Math.max(-C.y,0),1),x.material.uniforms.uVfov.value=ko.degToRad(Q.fov),C.y=0,C.lengthSq()>1e-6&&(C.normalize(),x.material.uniforms.uCamF.value.set(C.x,C.z)))}return{mesh:x,updateCamera:k,ripples:E}}function A5({polygon:e,center:o}){return e.map(([n,t],r)=>{let[a,c]=e[(r+1)%e.length],s=Math.hypot(a-n,c-t);if(!s)return[0,0,1];let h=(c-t)/s,A=(n-a)/s;return[h,A,h*(n-o[0])+A*(t-o[1])]})}var F0=.008333333333333333,$l=e=>{let o=Math.sin(e*127.1+37.7)*43758.5453;return o-Math.floor(o)};function bp(e,o,n,t){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:o,drag:n,stiffening:t}}function Sp(){return{remainder:0,trunk:bp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,o)=>bp(.53+.3*$l(o),.3+.12*$l(o+9),.95+.35*$l(o+3),2.2))}}function Cp(e,o,n,t){let r=Math.hypot(...o),a=e.drag*r/(1+r*r/36),c=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let s=0;s<2;s++)e.a[s]=a*o[s]-c*e.d[s]-2*e.damping*e.w*e.v[s]-.24*(n?.[s]||0),e.v[s]+=e.a[s]*t,e.d[s]+=e.v[s]*t}function Mp(e,o,n,t){if(!(!Number.isFinite(o)||o<=0))for(e.remainder+=Math.min(o,.1);e.remainder+1e-10>=F0;)Cp(e.trunk,n,null,F0),e.branches.forEach((r,a)=>Cp(r,t[a],e.trunk.a,F0)),e.remainder-=F0}var ei={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function Qp({wind:e,collide:o}){let n={base:3,height:17,cx:24,cz:3,tmp:new Qe,bbox:null,dynamics:Sp(),uTrunk:{value:new Qe},uBranch:{value:Array.from({length:6},()=>new Qe)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Qe},uWidth:{value:12},init(h){this.bbox?this.bbox.union(h):this.bbox=h.clone(),h=this.bbox,this.base=h.min.y,this.height=h.max.y-h.min.y,this.cx=(h.min.x+h.max.x)/2,this.cz=(h.min.z+h.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(h.max.x-h.min.x,h.max.z-h.min.z),o.trunk&&(o.trunk.top=this.base+.55*this.height)},step(h){let A=e();A.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let m=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let f=Array.from({length:6},(d,u)=>{let l=u*2.39996323;return A.at(this.cx+Math.cos(l)*this.uWidth.value*.3,this.base+this.height*(.42+u*.095),this.cz+Math.sin(l)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Mp(this.dynamics,h,m,f),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((d,u)=>d.fromArray(this.dynamics.branches[u].d))}},t={centers:{value:ei.centers.map(h=>new X(h[0],h[1],h[2]))},radii:{value:ei.radii.map(h=>new X(...h))},right:{value:new X(...ei.right)},depth:{value:new X(...ei.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function a(h){if(h&&h.isCompressedTexture){h.userData.bled=!0;return}if(!h||!h.image||h.userData.bled)return;let A=performance.now(),m=h.image.width,f=h.image.height,d=document.createElement("canvas");d.width=m,d.height=f;let u=d.getContext("2d",{willReadFrequently:!0});u.drawImage(h.image,0,0);let l=u.getImageData(0,0,m,f),g=l.data,p=m*f,b=new Float32Array(p),w=0,x=0,B=0,y=0;for(let I=0;I<p;I++){let S=g[I*4],R=g[I*4+1],T=g[I*4+2],z=(Math.max(S,R,T)-Math.min(S,R,T))/255,k=Math.min(Math.max((z-.05)/.07,0),1),Q=k*k*(3-2*k);b[I]=Q,Q>.95&&(w+=S,x+=R,B+=T,y++)}let v=w/Math.max(y,1),i=x/Math.max(y,1),E=B/Math.max(y,1),C=228;for(let I=0;I<p;I++){let S=b[I],R=I*4;if(S<.5)g[R]=v,g[R+1]=i,g[R+2]=E;else if(S<1)for(let T=0;T<3;T++)g[R+T]=Math.min(255,Math.max(0,(g[R+T]-(1-S)*C)/S));g[R+3]=Math.round(S*255)}u.putImageData(l,0,0),h.image=d,h.needsUpdate=!0,h.userData.bled=!0,console.info(`leaf atlas: ${y} leaf texels of ${p}, backdrop -> (${v|0},${i|0},${E|0}), ${(performance.now()-A).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:t,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:a,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function Rp({scene:e,oilSun:o,plasterLive:n,visibleSunOn:t,shadow:r,knobs:a}){let c=new Po,s={base:new X(-.84,-.242,-.485).normalize(),light:null,t:.5};{let d=new Cf("#ffedd2",.55);d.castShadow=!0,d.shadow.mapSize.set(4096,4096);let u=d.shadow.camera;u.left=-Fo.half,u.right=Fo.half,u.top=Fo.half,u.bottom=-Fo.half,u.near=Fo.near,u.far=Fo.far,d.shadow.bias=-8e-5,d.shadow.normalBias=.055;let l=new la;l.position.set(8,2,0),c.add(l),d.target=l,c.add(d),c.add(new bf("#f4f2e8","#aeb492",.45)),s.light=d,h(.5)}function h(d){s.t=d;let u=(d-.5)*Math.PI*.85,l=s.base.clone().applyAxisAngle(new X(0,1,0),u);o.value.copy(l).negate(),s.light.position.copy(l.multiplyScalar(-420)).add(s.light.target.position)}function A(d){n.value=d?1:0,t.value=d?1:0,d?e.add(c):e.remove(c)}function m(){if(!s.light)return;let d=a.shadow||4096;if(d!==s.light.shadow.mapSize.x){s.light.shadow.mapSize.set(d,d),s.light.shadow.map&&(s.light.shadow.map.dispose(),s.light.shadow.map=null);let u=4096/d;s.light.shadow.bias=-8e-5*u,s.light.shadow.normalBias=.055*u}}function f(){s.light&&(s.light.shadow.map&&(r.map.value=s.light.shadow.map.texture,r.matrix.value.copy(s.light.shadow.matrix),r.size.value.copy(s.light.shadow.mapSize)),r.on.value=c.parent===e&&s.light.shadow.map?r.strength??1:0)}return{SUN:s,sunRig:c,placeSun:h,setLiveLight:A,updateShadowMapSize:m,updateShadowUniforms:f}}var N0=e=>e.userData.castIndex||e.geometry.index;function kp({renderer:e,light:o,knobs:n}){let t=e.shadowMap,r=t.render,a=e.getContext(),c=new Po,s=new WeakSet,h=new WeakMap,A=[],m=[],f=[],d=[],u=[],l=[],g=null,p=!0,b=[],w=new bo,x=new X,B=new We,y=new X,v=!0,i=null,E=2,C=.1,I=3;function S(q,Z,oe,ie,ee=!1){let O=q.geometry;if(!O||q.isInstancedMesh||q.isBatchedMesh||q.isSkinnedMesh||q.morphTargetInfluences||(!O.boundingSphere&&O.attributes.position?.array&&O.computeBoundingSphere(),!O.boundingSphere||!isFinite(O.boundingSphere.radius)||!Z.camera.isOrthographicCamera))return null;w.copy(O.boundingSphere).applyMatrix4(q.matrixWorld);let Y=Z.camera,G=oe*Y.zoom/(Y.right-Y.left),V=ie*Y.zoom/(Y.top-Y.bottom),P=O.attributes._flower_root&&O.attributes.flowerWind?.normalized,F=P||ee&&!q.customDepthMaterial?.52:E+C*w.radius,_,U;if((P||ee)&&O.boundingBox&&!O.boundingBox.isEmpty()){B.multiplyMatrices(Z.matrix,q.matrixWorld);let le=B.elements;O.boundingBox.getCenter(x).applyMatrix4(B),O.boundingBox.getSize(y).multiplyScalar(.5),_=(Math.abs(le[0])*y.x+Math.abs(le[4])*y.y+Math.abs(le[8])*y.z)*oe+F*G,U=(Math.abs(le[1])*y.x+Math.abs(le[5])*y.y+Math.abs(le[9])*y.z)*ie+F*V}else x.copy(w.center).applyMatrix4(Z.matrix),_=(w.radius+F)*G,U=(w.radius+F)*V;let ne=Math.max(0,Math.floor(x.x*oe-_)-I),se=Math.min(oe,Math.ceil(x.x*oe+_)+I),te=Math.max(0,Math.floor(x.y*ie-U)-I),ce=Math.min(ie,Math.ceil(x.y*ie+U)+I);return isFinite(ne+te+se+ce)?se>ne&&ce>te?[ne,te,se,ce]:[0,0,0,0]:null}let R=q=>(q[2]-q[0])*(q[3]-q[1]);function T(q,Z){q[0]=Math.min(q[0],Z[0]),q[1]=Math.min(q[1],Z[1]),q[2]=Math.max(q[2],Z[2]),q[3]=Math.max(q[3],Z[3])}function z(q,Z){if(!b.length)return 0;if(b.length===1)return R(b[0])/(q*Z);let oe=b[0].slice(),ie=0;for(let ee of b)T(oe,ee),ie+=R(ee);return b.length>1&&R(oe)<=ie&&(b.length=1,b[0]=oe,ie=R(oe)),ie/(q*Z)}let k={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},Q=()=>{},D=q=>!!(q.userData.shadowDynamic||q.customDepthMaterial&&!q.userData.shadowStatic||q.isSkinnedMesh||q.morphTargetInfluences||s.has(q));function M(q){A.length=m.length=d.length=u.length=0;let Z=o.shadow;u.push(Z.mapSize.x,Z.mapSize.y);for(let oe of Z.matrix.elements)u.push(oe);q.traverseVisible(oe=>{if(!oe.castShadow||!(oe.isMesh||oe.isLine||oe.isPoints))return;let ie=h.get(oe);if(ie&&!s.has(oe)&&!oe.matrixWorld.equals(ie.matrix)&&s.add(oe),D(oe)){d.push(oe);return}A.push(oe);let ee=oe.geometry,O=Array.isArray(oe.material)?oe.material:[oe.material];ie&&ie.index!==N0(oe)&&m.push(oe),u.push(oe,ee,ee.drawRange.start,ee.drawRange.count,oe.frustumCulled,oe.customDepthMaterial);for(let Y of O)u.push(Y,Y.visible,Y.side,Y.shadowSide,Y.alphaTest,Y.map,Y.alphaMap)}),k.staticCasters=A.length,k.dynamicCasters=d.length}let L=q=>q.isMesh&&!q.isInstancedMesh&&!q.isBatchedMesh&&!Array.isArray(q.material)&&!q.material.displacementMap&&(!q.customDepthMaterial||q.customDepthMaterial.userData.warped);function N(q,Z,oe){let ie=null;for(let ee of m){let O=ee.userData.lod,Y=h.get(ee).index,G=N0(ee);if(!L(ee)||!O||!O.far||!(Y===O.far&&G===O.near||Y===O.near&&G===O.far))return null;let V=S(ee,q,Z,oe,!0);if(!V||!R(V))return null;ie?T(ie,V):ie=V}return ie&&R(ie)<.5*Z*oe?ie:null}let W=()=>{if(u.length!==l.length)return!0;for(let q=0;q<u.length;q++)if(u[q]!==l[q])return!0;return!1},$=(q,Z)=>{let oe=new tr(q,Z,{minFilter:Mr,magFilter:Mr});return oe.texture.name="sun.shadowCache",oe},J=(q,Z)=>{let oe=e.info.render,ie=oe.triangles,ee=oe.calls;q(),Z.tris=oe.triangles-ie,Z.calls=oe.calls-ee};return t.render=function(q,Z,oe){let ie=n.shadowCache===!1||this.type===HA;if(ie&&g&&(g.dispose(),g=null,l.length=0),ie||!this.enabled||!this.autoUpdate&&!this.needsUpdate||q.length!==1||q[0]!==o)return r.call(this,q,Z,oe);let ee=o.shadow,O=ee.mapSize.x,Y=ee.mapSize.y,G=e.getRenderTarget(),V=e.getActiveCubeFace(),P=e.getActiveMipmapLevel();if(ee.map||(ee.map=$(O,Y),ee.map.texture.name=o.name+".shadowMap",ee.camera.updateProjectionMatrix()),ee.updateMatrices(o),(!g||g.width!==O||g.height!==Y)&&(g&&g.dispose(),g=$(O,Y),p=!0,k.reason="size"),M(Z),W()&&(p=!0,k.reason=k.reason||"casters"),p||m.length){let te=p||n.shadowPartial===!1?null:N(ee,O,Y);if(te){let[le,pe,ge,ve]=te;g.scissor.set(le,pe,ge-le,ve-pe),g.scissorTest=!0;for(let we of A){let xe=L(we)&&S(we,ee,O,Y,!0);xe&&(xe[0]>=ge||xe[1]>=ve||xe[2]<=le||xe[3]<=pe)&&f.push(we)}}let ce=ee.map;ee.map=g;for(let le of d)le.castShadow=!1;for(let le of f)le.castShadow=!1;try{this.needsUpdate=!0,J(()=>r.call(this,q,Z,oe),k.build)}finally{for(let le of d)le.castShadow=!0;for(let le of f)le.castShadow=!0;f.length=0,ee.map=ce,g.scissorTest=!1}for(let le of A){let pe=h.get(le);pe?(pe.matrix.copy(le.matrixWorld),pe.index=N0(le)):h.set(le,{matrix:le.matrixWorld.clone(),index:N0(le)})}l.length=0;for(let le of u)l.push(le);p=!1,k.builds++,k.builtAt=performance.now(),k.lastReason=k.reason||"indices",k.reason="",te?b.push(te):v=!0}let F=v||n.shadowPartial===!1||ee.map!==i?1:z(O,Y),_=F>.5;i=ee.map,k.copied=_?1:F,e.setRenderTarget(ee.map);let U=e.properties,ne=e.state;if(ne.setScissorTest(!1),ne.bindFramebuffer(a.READ_FRAMEBUFFER,U.get(g).__webglFramebuffer),ne.bindFramebuffer(a.DRAW_FRAMEBUFFER,U.get(ee.map).__webglFramebuffer),_)a.blitFramebuffer(0,0,O,Y,0,0,O,Y,a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);else for(let te of b)a.blitFramebuffer(te[0],te[1],te[2],te[3],te[0],te[1],te[2],te[3],a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);ne.bindFramebuffer(a.READ_FRAMEBUFFER,null),ne.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),b.length=0,v=!1;for(let te of d){let ce=S(te,ee,O,Y);if(!ce){v=!0;break}R(ce)&&b.push(ce)}c.children=d;let se=e.clear;e.clear=Q;try{this.needsUpdate=!0,J(()=>r.call(this,q,c,oe),k.frame)}finally{e.clear=se,c.children=[]}e.setRenderTarget(G,V,P),this.needsUpdate=!1},{stats:k,invalidate:(q="invalidate")=>{p=!0,k.reason=q},get cache(){return g}}}function Dp(e,o,n){if(!n.bbox||o.x<=0||!e.isPerspectiveCamera)return!1;let t=e.projectionMatrix.elements;if(!(t[0]>0&&t[5]>0)||t[1]||t[4])return!1;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements,a=r[0]/t[0],c=r[4]/t[5];if(!(-r[8]+a*t[8]+c*t[9]>Math.abs(a)+Math.abs(c)))return!1;let h=0;for(let m of n.uBranch.value)h=Math.max(h,m.length());let A=5+2*n.uTrunk.value.length()+4*h;return r[12]>n.bbox.max.x+A}var Tp={type:"change"},Zl={type:"start"},zp={type:"end"},H0=new vi,Lp=new yi,u5=Math.cos(70*ko.DEG2RAD),G0=class extends cf{constructor(o,n){super(),this.object=o,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cr.ROTATE,MIDDLE:Cr.DOLLY,RIGHT:Cr.PAN},this.touches={ONE:Sr.ROTATE,TWO:Sr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return s.phi},this.getAzimuthalAngle=function(){return s.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(j){j.addEventListener("keydown",Pe),this._domElementKeyEvents=j},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Pe),this._domElementKeyEvents=null},this.saveState=function(){t.target0.copy(t.target),t.position0.copy(t.object.position),t.zoom0=t.object.zoom},this.reset=function(){t.target.copy(t.target0),t.object.position.copy(t.position0),t.object.zoom=t.zoom0,t.object.updateProjectionMatrix(),t.dispatchEvent(Tp),t.update(),a=r.NONE},this.update=(function(){let j=new X,me=new Yt().setFromUnitVectors(o.up,new X(0,1,0)),Ie=me.clone().invert(),Fe=new X,De=new Yt,yt=new X,ct=2*Math.PI;return function(At=null){let ot=t.object.position;j.copy(ot).sub(t.target),j.applyQuaternion(me),s.setFromVector3(j),t.autoRotate&&a===r.NONE&&R(I(At)),t.enableDamping?(s.theta+=h.theta*t.dampingFactor,s.phi+=h.phi*t.dampingFactor):(s.theta+=h.theta,s.phi+=h.phi);let Bt=t.minAzimuthAngle,Nt=t.maxAzimuthAngle;isFinite(Bt)&&isFinite(Nt)&&(Bt<-Math.PI?Bt+=ct:Bt>Math.PI&&(Bt-=ct),Nt<-Math.PI?Nt+=ct:Nt>Math.PI&&(Nt-=ct),Bt<=Nt?s.theta=Math.max(Bt,Math.min(Nt,s.theta)):s.theta=s.theta>(Bt+Nt)/2?Math.max(Bt,s.theta):Math.min(Nt,s.theta)),s.phi=Math.max(t.minPolarAngle,Math.min(t.maxPolarAngle,s.phi)),s.makeSafe(),t.enableDamping===!0?t.target.addScaledVector(m,t.dampingFactor):t.target.add(m),t.target.sub(t.cursor),t.target.clampLength(t.minTargetRadius,t.maxTargetRadius),t.target.add(t.cursor);let eo=!1;if(t.zoomToCursor&&v||t.object.isOrthographicCamera)s.radius=N(s.radius);else{let fe=s.radius;s.radius=N(s.radius*A),eo=fe!=s.radius}if(j.setFromSpherical(s),j.applyQuaternion(Ie),ot.copy(t.target).add(j),t.object.lookAt(t.target),t.enableDamping===!0?(h.theta*=1-t.dampingFactor,h.phi*=1-t.dampingFactor,m.multiplyScalar(1-t.dampingFactor)):(h.set(0,0,0),m.set(0,0,0)),t.zoomToCursor&&v){let fe=null;if(t.object.isPerspectiveCamera){let Ue=j.length();fe=N(Ue*A);let H=Ue-fe;t.object.position.addScaledVector(B,H),t.object.updateMatrixWorld(),eo=!!H}else if(t.object.isOrthographicCamera){let Ue=new X(y.x,y.y,0);Ue.unproject(t.object);let H=t.object.zoom;t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/A)),t.object.updateProjectionMatrix(),eo=H!==t.object.zoom;let K=new X(y.x,y.y,0);K.unproject(t.object),t.object.position.sub(K).add(Ue),t.object.updateMatrixWorld(),fe=j.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),t.zoomToCursor=!1;fe!==null&&(this.screenSpacePanning?t.target.set(0,0,-1).transformDirection(t.object.matrix).multiplyScalar(fe).add(t.object.position):(H0.origin.copy(t.object.position),H0.direction.set(0,0,-1).transformDirection(t.object.matrix),Math.abs(t.object.up.dot(H0.direction))<u5?o.lookAt(t.target):(Lp.setFromNormalAndCoplanarPoint(t.object.up,t.target),H0.intersectPlane(Lp,t.target))))}else if(t.object.isOrthographicCamera){let fe=t.object.zoom;t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/A)),fe!==t.object.zoom&&(t.object.updateProjectionMatrix(),eo=!0)}return A=1,v=!1,eo||Fe.distanceToSquared(t.object.position)>c||8*(1-De.dot(t.object.quaternion))>c||yt.distanceToSquared(t.target)>c?(t.dispatchEvent(Tp),Fe.copy(t.object.position),De.copy(t.object.quaternion),yt.copy(t.target),!0):!1}})(),this.dispose=function(){t.domElement.removeEventListener("contextmenu",Dt),t.domElement.removeEventListener("pointerdown",se),t.domElement.removeEventListener("pointercancel",ce),t.domElement.removeEventListener("wheel",ge),t.domElement.removeEventListener("pointermove",te),t.domElement.removeEventListener("pointerup",ce),t.domElement.getRootNode().removeEventListener("keydown",we,{capture:!0}),t._domElementKeyEvents!==null&&(t._domElementKeyEvents.removeEventListener("keydown",Pe),t._domElementKeyEvents=null)};let t=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},a=r.NONE,c=1e-6,s=new hc,h=new hc,A=1,m=new X,f=new Qe,d=new Qe,u=new Qe,l=new Qe,g=new Qe,p=new Qe,b=new Qe,w=new Qe,x=new Qe,B=new X,y=new Qe,v=!1,i=[],E={},C=!1;function I(j){return j!==null?2*Math.PI/60*t.autoRotateSpeed*j:2*Math.PI/60/60*t.autoRotateSpeed}function S(j){let me=Math.abs(j*.01);return Math.pow(.95,t.zoomSpeed*me)}function R(j){h.theta-=j}function T(j){h.phi-=j}let z=(function(){let j=new X;return function(Ie,Fe){j.setFromMatrixColumn(Fe,0),j.multiplyScalar(-Ie),m.add(j)}})(),k=(function(){let j=new X;return function(Ie,Fe){t.screenSpacePanning===!0?j.setFromMatrixColumn(Fe,1):(j.setFromMatrixColumn(Fe,0),j.crossVectors(t.object.up,j)),j.multiplyScalar(Ie),m.add(j)}})(),Q=(function(){let j=new X;return function(Ie,Fe){let De=t.domElement;if(t.object.isPerspectiveCamera){let yt=t.object.position;j.copy(yt).sub(t.target);let ct=j.length();ct*=Math.tan(t.object.fov/2*Math.PI/180),z(2*Ie*ct/De.clientHeight,t.object.matrix),k(2*Fe*ct/De.clientHeight,t.object.matrix)}else t.object.isOrthographicCamera?(z(Ie*(t.object.right-t.object.left)/t.object.zoom/De.clientWidth,t.object.matrix),k(Fe*(t.object.top-t.object.bottom)/t.object.zoom/De.clientHeight,t.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),t.enablePan=!1)}})();function D(j){t.object.isPerspectiveCamera||t.object.isOrthographicCamera?A/=j:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function M(j){t.object.isPerspectiveCamera||t.object.isOrthographicCamera?A*=j:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function L(j,me){if(!t.zoomToCursor)return;v=!0;let Ie=t.domElement.getBoundingClientRect(),Fe=j-Ie.left,De=me-Ie.top,yt=Ie.width,ct=Ie.height;y.x=Fe/yt*2-1,y.y=-(De/ct)*2+1,B.set(y.x,y.y,1).unproject(t.object).sub(t.object.position).normalize()}function N(j){return Math.max(t.minDistance,Math.min(t.maxDistance,j))}function W(j){f.set(j.clientX,j.clientY)}function $(j){L(j.clientX,j.clientX),b.set(j.clientX,j.clientY)}function J(j){l.set(j.clientX,j.clientY)}function re(j){d.set(j.clientX,j.clientY),u.subVectors(d,f).multiplyScalar(t.rotateSpeed);let me=t.domElement;R(2*Math.PI*u.x/me.clientHeight),T(2*Math.PI*u.y/me.clientHeight),f.copy(d),t.update()}function q(j){w.set(j.clientX,j.clientY),x.subVectors(w,b),x.y>0?D(S(x.y)):x.y<0&&M(S(x.y)),b.copy(w),t.update()}function Z(j){g.set(j.clientX,j.clientY),p.subVectors(g,l).multiplyScalar(t.panSpeed),Q(p.x,p.y),l.copy(g),t.update()}function oe(j){L(j.clientX,j.clientY),j.deltaY<0?M(S(j.deltaY)):j.deltaY>0&&D(S(j.deltaY)),t.update()}function ie(j){let me=!1;switch(j.code){case t.keys.UP:j.ctrlKey||j.metaKey||j.shiftKey?T(2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Q(0,t.keyPanSpeed),me=!0;break;case t.keys.BOTTOM:j.ctrlKey||j.metaKey||j.shiftKey?T(-2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Q(0,-t.keyPanSpeed),me=!0;break;case t.keys.LEFT:j.ctrlKey||j.metaKey||j.shiftKey?R(2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Q(t.keyPanSpeed,0),me=!0;break;case t.keys.RIGHT:j.ctrlKey||j.metaKey||j.shiftKey?R(-2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Q(-t.keyPanSpeed,0),me=!0;break}me&&(j.preventDefault(),t.update())}function ee(j){if(i.length===1)f.set(j.pageX,j.pageY);else{let me=Je(j),Ie=.5*(j.pageX+me.x),Fe=.5*(j.pageY+me.y);f.set(Ie,Fe)}}function O(j){if(i.length===1)l.set(j.pageX,j.pageY);else{let me=Je(j),Ie=.5*(j.pageX+me.x),Fe=.5*(j.pageY+me.y);l.set(Ie,Fe)}}function Y(j){let me=Je(j),Ie=j.pageX-me.x,Fe=j.pageY-me.y,De=Math.sqrt(Ie*Ie+Fe*Fe);b.set(0,De)}function G(j){t.enableZoom&&Y(j),t.enablePan&&O(j)}function V(j){t.enableZoom&&Y(j),t.enableRotate&&ee(j)}function P(j){if(i.length==1)d.set(j.pageX,j.pageY);else{let Ie=Je(j),Fe=.5*(j.pageX+Ie.x),De=.5*(j.pageY+Ie.y);d.set(Fe,De)}u.subVectors(d,f).multiplyScalar(t.rotateSpeed);let me=t.domElement;R(2*Math.PI*u.x/me.clientHeight),T(2*Math.PI*u.y/me.clientHeight),f.copy(d)}function F(j){if(i.length===1)g.set(j.pageX,j.pageY);else{let me=Je(j),Ie=.5*(j.pageX+me.x),Fe=.5*(j.pageY+me.y);g.set(Ie,Fe)}p.subVectors(g,l).multiplyScalar(t.panSpeed),Q(p.x,p.y),l.copy(g)}function _(j){let me=Je(j),Ie=j.pageX-me.x,Fe=j.pageY-me.y,De=Math.sqrt(Ie*Ie+Fe*Fe);w.set(0,De),x.set(0,Math.pow(w.y/b.y,t.zoomSpeed)),D(x.y),b.copy(w);let yt=(j.pageX+me.x)*.5,ct=(j.pageY+me.y)*.5;L(yt,ct)}function U(j){t.enableZoom&&_(j),t.enablePan&&F(j)}function ne(j){t.enableZoom&&_(j),t.enableRotate&&P(j)}function se(j){t.enabled!==!1&&(i.length===0&&(t.domElement.setPointerCapture(j.pointerId),t.domElement.addEventListener("pointermove",te),t.domElement.addEventListener("pointerup",ce)),!Ee(j)&&(co(j),j.pointerType==="touch"?Ve(j):le(j)))}function te(j){t.enabled!==!1&&(j.pointerType==="touch"?Le(j):pe(j))}function ce(j){switch(Et(j),i.length){case 0:t.domElement.releasePointerCapture(j.pointerId),t.domElement.removeEventListener("pointermove",te),t.domElement.removeEventListener("pointerup",ce),t.dispatchEvent(zp),a=r.NONE;break;case 1:let me=i[0],Ie=E[me];Ve({pointerId:me,pageX:Ie.x,pageY:Ie.y});break}}function le(j){let me;switch(j.button){case 0:me=t.mouseButtons.LEFT;break;case 1:me=t.mouseButtons.MIDDLE;break;case 2:me=t.mouseButtons.RIGHT;break;default:me=-1}switch(me){case Cr.DOLLY:if(t.enableZoom===!1)return;$(j),a=r.DOLLY;break;case Cr.ROTATE:if(j.ctrlKey||j.metaKey||j.shiftKey){if(t.enablePan===!1)return;J(j),a=r.PAN}else{if(t.enableRotate===!1)return;W(j),a=r.ROTATE}break;case Cr.PAN:if(j.ctrlKey||j.metaKey||j.shiftKey){if(t.enableRotate===!1)return;W(j),a=r.ROTATE}else{if(t.enablePan===!1)return;J(j),a=r.PAN}break;default:a=r.NONE}a!==r.NONE&&t.dispatchEvent(Zl)}function pe(j){switch(a){case r.ROTATE:if(t.enableRotate===!1)return;re(j);break;case r.DOLLY:if(t.enableZoom===!1)return;q(j);break;case r.PAN:if(t.enablePan===!1)return;Z(j);break}}function ge(j){t.enabled===!1||t.enableZoom===!1||a!==r.NONE||(j.preventDefault(),t.dispatchEvent(Zl),oe(ve(j)),t.dispatchEvent(zp))}function ve(j){let me=j.deltaMode,Ie={clientX:j.clientX,clientY:j.clientY,deltaY:j.deltaY};switch(me){case 1:Ie.deltaY*=16;break;case 2:Ie.deltaY*=100;break}return j.ctrlKey&&!C&&(Ie.deltaY*=10),Ie}function we(j){j.key==="Control"&&(C=!0,t.domElement.getRootNode().addEventListener("keyup",xe,{passive:!0,capture:!0}))}function xe(j){j.key==="Control"&&(C=!1,t.domElement.getRootNode().removeEventListener("keyup",xe,{passive:!0,capture:!0}))}function Pe(j){t.enabled===!1||t.enablePan===!1||ie(j)}function Ve(j){switch(Ke(j),i.length){case 1:switch(t.touches.ONE){case Sr.ROTATE:if(t.enableRotate===!1)return;ee(j),a=r.TOUCH_ROTATE;break;case Sr.PAN:if(t.enablePan===!1)return;O(j),a=r.TOUCH_PAN;break;default:a=r.NONE}break;case 2:switch(t.touches.TWO){case Sr.DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;G(j),a=r.TOUCH_DOLLY_PAN;break;case Sr.DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;V(j),a=r.TOUCH_DOLLY_ROTATE;break;default:a=r.NONE}break;default:a=r.NONE}a!==r.NONE&&t.dispatchEvent(Zl)}function Le(j){switch(Ke(j),a){case r.TOUCH_ROTATE:if(t.enableRotate===!1)return;P(j),t.update();break;case r.TOUCH_PAN:if(t.enablePan===!1)return;F(j),t.update();break;case r.TOUCH_DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;U(j),t.update();break;case r.TOUCH_DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;ne(j),t.update();break;default:a=r.NONE}}function Dt(j){t.enabled!==!1&&j.preventDefault()}function co(j){i.push(j.pointerId)}function Et(j){delete E[j.pointerId];for(let me=0;me<i.length;me++)if(i[me]==j.pointerId){i.splice(me,1);return}}function Ee(j){for(let me=0;me<i.length;me++)if(i[me]==j.pointerId)return!0;return!1}function Ke(j){let me=E[j.pointerId];me===void 0&&(me=new Qe,E[j.pointerId]=me),me.set(j.pageX,j.pageY)}function Je(j){let me=j.pointerId===i[0]?i[1]:i[0];return E[me]}t.domElement.addEventListener("contextmenu",Dt),t.domElement.addEventListener("pointerdown",se),t.domElement.addEventListener("pointercancel",ce),t.domElement.addEventListener("wheel",ge,{passive:!1}),t.domElement.getRootNode().addEventListener("keydown",we,{passive:!0,capture:!0}),this.update()}};var d5=18/36;function P0(e){return 2*Math.atan(d5/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(P0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var eA=-.135;function h5(e){let o=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(eA+o*(-.2068-eA))*n}var _p=.122,K6={w:3840,h:1600,ax:3840*(.5-eA),ay:1600*(.5+_p)};function Fp({canvas:e}){let o=new xi(P0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:_p,hold:1};function t(){o.setViewOffset(innerWidth,innerHeight,h5(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}t();let r=new X(3,4.45,120),a=new X(8,4.45,0);o.position.copy(r);let c=new G0(o,e);c.target.copy(a),c.enableDamping=!0,c.dampingFactor=.06,c.minDistance=6,c.maxDistance=320,c.maxPolarAngle=Math.PI*.495;let s=null,h=()=>{};function A(g){s=g.FLY,h=()=>g.syncFromCamera()}function m(g,p,b,w,x,B){return o.position.set(g,p,b),o.lookAt(w,x,B),h(),{eye:o.position.toArray(),yaw:s.yaw,pitch:s.pitch}}function f(g){if(s.on=g==="fly",s.on)c.update(),h(),c.enabled=!1;else{let b=new X;o.getWorldDirection(b),c.target.copy(o.position).addScaledVector(b,60),o.rotation.z=0,o.fov=s.fov0,t(),c.enabled=!0,c.update()}let p=document.getElementById("c-cam");p&&p.value!==g&&(p.value=g)}function d(){c.enabled=!1,o.position.copy(r),c.target.copy(a),o.up.set(0,1,0),o.lookAt(a),o.rotation.z=0,o.aspect=innerWidth/innerHeight,o.fov=s.fov0=P0(o.aspect),t(),o.updateProjectionMatrix(),s.on=!0,h();let g=document.getElementById("c-cam");g&&(g.value="fly")}let u=1.33;function l(){d(),o.position.lerpVectors(a,r,u),c.target.copy(a)}return{camera:o,controls:c,heroFov:P0,HORIZON:n,applyHorizon:t,HERO_POS:r,HERO_TARGET:a,DEFAULT_PULLBACK:u,LOOKAT:m,setCamMode:f,restoreHero:d,restoreDefault:l,bindFly:A}}var go=.008333333333333333,m5=go*go,tA=Math.exp(-.7*go),p5=28,ti=class{constructor({nx:o,ny:n,positions:t,pins:r}){this.nx=o,this.ny=n,this.rest=Float64Array.from(t),this.x=Float64Array.from(t),this.previous=Float64Array.from(t),this.velocity=new Float64Array(t.length),this.inv=new Float64Array(t.length/3).fill(1);for(let A of r)this.inv[A]=0;this.pins=r;let a=[];this.accumulator=0,this.time=0;let c=(A,m,f)=>{let d=Math.hypot(...[0,1,2].map(u=>t[A*3+u]-t[m*3+u]));a.push({a:A,b:m,length:d,compliance:f})};for(let A=0;A<n;A++)for(let m=0;m<o;m++){let f=A*o+m;m+1<o&&c(f,f+1,1e-8),A+1<n&&c(f,f+o,1e-8),m+1<o&&A+1<n&&(c(f,f+o+1,5e-8),c(f+1,f+o,5e-8)),m+2<o&&c(f,f+2,2e-4),A+2<n&&c(f,f+2*o,2e-4)}let s=a.filter(A=>this.inv[A.a]+this.inv[A.b]>0),h=s.length;this.ends=new Int32Array(h*2),this.length=new Float64Array(h),this.alpha=new Float64Array(h),this.lambda=new Float64Array(h),this.share=new Float64Array(h),this.give=new Float64Array(h*2),s.forEach((A,m)=>{this.give[m*2]=this.inv[A.a],this.give[m*2+1]=this.inv[A.b],this.ends[m*2]=A.a*3,this.ends[m*2+1]=A.b*3,this.length[m]=A.length,this.alpha[m]=A.compliance/m5,this.share[m]=1/(this.inv[A.a]+this.inv[A.b]+this.alpha[m])}),this.taut=a.filter(A=>A.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let A=0;A<this.inv.length;A++){let m=r[0],f=1/0;for(let d of r){let u=Math.hypot(...[0,1,2].map(l=>t[A*3+l]-t[d*3+l]));u<f&&(f=u,m=d)}this.tetherPin[A]=m*3,this.tetherLength[A]=f*1.015}}step(o,n,t=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(o,.1)),.1);this.accumulator+1e-10>=go;)this.substep(n,t),this.accumulator-=go}substep(o,n){let{x:t,previous:r,velocity:a,inv:c,rest:s,nx:h,ny:A}=this,m=c.length;r.set(t),this.time+=go;let f=this.time*2.6,d=this.time*4.3;for(let v=0,i=0,E=0;v<m;v++,++E===h&&(E=0,i++)){let C=v*3;if(!c[v]){t[C]=s[C],t[C+1]=s[C+1],t[C+2]=s[C+2],a[C]=a[C+1]=a[C+2]=0;continue}let I=E>0?C-3:C,S=E+1<h?C+3:C,R=i>0?C-3*h:C,T=i+1<A?C+3*h:C,z=r[S]-r[I],k=r[S+1]-r[I+1],Q=r[S+2]-r[I+2],D=r[T]-r[R],M=r[T+1]-r[R+1],L=r[T+2]-r[R+2],N=k*L-Q*M,W=Q*D-z*L,$=z*M-k*D,J=Math.sqrt(N*N+W*W+$*$)||1;N/=J,W/=J,$/=J;let re=o(r[C],r[C+1],r[C+2]),q=re[0],Z=re[1],oe=q-a[C],ie=-a[C+1],ee=Z-a[C+2],O=oe*N+ie*W+ee*$,Y=Math.sqrt(q*q+Z*Z),G=Math.max(0,Math.min(1,(3.5-Y)/1.5)),V=1+3*G*G*(3-2*G),P=s[C]*.72+s[C+2]*.61,F=G*Math.min(1.3,Y*1.35)*(.72*Math.sin(f+P+s[C+1]*.65)+.28*Math.sin(d+P*1.7-s[C+1]*1.2)),_=O+F,U=Math.max(-28,Math.min(28,1.05*V*_*Math.abs(_))),ne=(.06+.18*Math.min(10,Math.sqrt(oe*oe+ie*ie+ee*ee)))*(1+1.8*G);a[C]=(a[C]+(U*N+ne*(oe-O*N))*go)*tA,a[C+1]=(a[C+1]+(U*W+ne*(ie-O*W)-9.81)*go)*tA,a[C+2]=(a[C+2]+(U*$+ne*(ee-O*$))*go)*tA,t[C]+=a[C]*go,t[C+1]+=a[C+1]*go,t[C+2]+=a[C+2]*go}let{ends:u,give:l,length:g,alpha:p,lambda:b,share:w,tetherPin:x,tetherLength:B}=this,y=g.length;b.fill(0);for(let v=0;v<p5;v++){for(let i=0;i<y;i++){let E=u[i*2],C=u[i*2+1],I=t[C]-t[E],S=t[C+1]-t[E+1],R=t[C+2]-t[E+2],T=Math.sqrt(I*I+S*S+R*R)||1e-9,z=(g[i]-T-p[i]*b[i])*w[i];b[i]+=z;let k=z/T,Q=l[i*2]*k,D=l[i*2+1]*k;t[E]-=Q*I,t[E+1]-=Q*S,t[E+2]-=Q*R,t[C]+=D*I,t[C+1]+=D*S,t[C+2]+=D*R}for(let i=0;i<m;i++)if(c[i]){let E=i*3,C=x[i],I=B[i],S=t[E]-s[C],R=t[E+1]-s[C+1],T=t[E+2]-s[C+2],z=S*S+R*R+T*T;if(z>I*I){let k=I/Math.sqrt(z);t[E]=s[C]+S*k,t[E+1]=s[C+1]+R*k,t[E+2]=s[C+2]+T*k}t[E+1]<n&&(t[E+1]=n)}}for(let v=0;v<m;v++)if(c[v]){let i=v*3;a[i]=(t[i]-r[i])/go,a[i+1]=(t[i+1]-r[i+1])/go,a[i+2]=(t[i+2]-r[i+2])/go}}maxStretch(){return Math.max(...this.taut.map(o=>Math.hypot(...[0,1,2].map(n=>this.x[o.a*3+n]-this.x[o.b*3+n]))/o.length))}};function Np(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),g5(e)}function g5(e){return(e.parent?e.parent.matrixWorld.clone().invert():new We).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new ht().setFromObject(e)}function Hp(e,o){let n=new Map,t=[],r=new Float64Array(e.length);for(let a=0;a<o.length;a+=3){let[c,s,h]=[o[a]*3,o[a+1]*3,o[a+2]*3],A=(f,d,u)=>e[f+u]-e[d+u],m=[0,1,2].map(f=>{let d=(f+1)%3,u=(f+2)%3;return A(h,s,d)*A(c,s,u)-A(h,s,u)*A(c,s,d)});for(let f of[c,s,h])for(let d=0;d<3;d++)r[f+d]+=m[d]}for(let a=0;a<r.length;a+=3){let c=1/(Math.hypot(r[a],r[a+1],r[a+2])||1);r[a]*=c,r[a+1]*=c,r[a+2]*=c}for(let a=0;a<e.length/3;a++){let c=Math.round(e[a*3]*2e4)+","+Math.round(e[a*3+1]*2e4)+","+Math.round(e[a*3+2]*2e4),s=n.get(c);if(!s){n.set(c,[[a]]);continue}let h=s.find(([A])=>r[A*3]*r[a*3]+r[A*3+1]*r[a*3+1]+r[A*3+2]*r[a*3+2]>.15);h?h.push(a):s.push([a])}for(let a of n.values())for(let c of a)c.length>1&&t.push(c.length,...c);return Int32Array.from(t)}function Gp(e,o){for(let n=0;n<o.length;n+=o[n]+1){let t=0,r=0,a=0,c=n+1+o[n];for(let h=n+1;h<c;h++){let A=o[h]*3;t+=e[A],r+=e[A+1],a+=e[A+2]}let s=1/(Math.sqrt(t*t+r*r+a*a)||1);t*=s,r*=s,a*=s;for(let h=n+1;h<c;h++){let A=o[h]*3;e[A]=t,e[A+1]=r,e[A+2]=a}}}function v5(e){return e.garments.map(({patch:o,binding:n})=>{let t=new Int32Array(n.length),r=new Int32Array(4*t.length),a=new Float64Array(r.length),c=new Float64Array(t.length);for(let s=0;s<t.length;s++){let h=n[s];t[s]=h.id,c[s]=h.blend,r.set(h.keys,s*4),a.set(h.weights,s*4)}return{nx:o.nx,ny:o.ny,positions:Array.from(o.rest),pins:Array.from(o.pins),ids:t,keys:r,weights:a,blend:c}})}var x5=1/30;function Pp(e,o,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(t){let r=this.bind(t);for(;!r.next().done;);},async prepare(t,r){let a=this.bind(t),c=performance.now();for(;!a.next().done;)performance.now()-c<4||(await r(),c=performance.now())},*bind(t){let r=t.geometry,a=r.attributes.position,c=Float32Array.from(a.array),s=a.count;t.updateWorldMatrix(!0,!1);for(let k=0;k<s;k++)c[k*3+1]=-a.getZ(k),c[k*3+2]=a.getY(k);let h=t.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),A=new e.Vector3(1,0,0).transformDirection(h),m=new e.Vector3(A.z,0,-A.x),f=k=>.208+.12*k*k,d=new Uint8Array(s),u=Int32Array.from({length:s},(k,Q)=>Q),l=k=>{for(;u[k]!==k;)u[k]=u[u[k]],k=u[k];return k},g=(k,Q)=>{d[k]&&d[Q]&&(u[l(k)]=l(Q))},p=new Map;for(let k=0;k<s;k++){k%2048||(yield);let Q=c[k*3],D=c[k*3+2];if(d[k]=Math.abs(Q)<.858&&D<f(Q)-.012,!d[k])continue;let M=Q>.704?1:0,L=Math.round(Q*1e4),N=Math.round(c[k*3+1]*1e4),W=Math.round(D*1e4),$=Math.abs(L)<5e4&&Math.abs(N)<5e4&&Math.abs(W)<5e4?(((L+5e4)*100001+(N+5e4))*100001+(W+5e4))*2+M:`${L},${N},${W},${M}`;p.has($)?g(k,p.get($)):p.set($,k)}let b=r.index?.array||Uint32Array.from({length:s},(k,Q)=>Q);for(let k=0;k<b.length;k+=3)for(let Q=0;Q<3;Q++){!Q&&!(k%6144)&&(yield);let D=b[k+Q],M=b[k+(Q+1)%3];c[D*3]>.704==c[M*3]>.704&&g(D,M)}let w=new Map;for(let k=0;k<s;k++){if(k%4096||(yield),!d[k])continue;let Q=l(k);w.has(Q)||w.set(Q,[]),w.get(Q).push(k)}let x=[...w.values()].filter(k=>k.length>150),B=.004,y=.003,v=new Map,i=new Uint8Array(s),E=(k,Q,D)=>Math.abs(k)<5e4&&Math.abs(Q)<5e4&&Math.abs(D)<5e4?((k+5e4)*100001+(Q+5e4))*100001+(D+5e4):`${k},${Q},${D}`,C=0;for(let k=0;k<x.length;k++)for(let Q of x[k]){C++%1024||(yield),i[Q]=1;let D=E(Math.floor(c[Q*3]/B),Math.floor(c[Q*3+1]/B),Math.floor(c[Q*3+2]/B));v.has(D)||v.set(D,[]),v.get(D).push({id:Q,garment:k})}for(let k=0;k<s;k++)if(d[k]&&!i[k]){C++%384||(yield);let Q=c[k*3],D=c[k*3+1],M=c[k*3+2],L=Math.floor(Q/B),N=Math.floor(D/B),W=Math.floor(M/B),$=-1,J=y*y;for(let re=-1;re<=1;re++)for(let q=-1;q<=1;q++)for(let Z=-1;Z<=1;Z++)for(let oe of v.get(E(L+re,N+q,W+Z))||[]){let ie=oe.id*3,ee=Q-c[ie],O=D-c[ie+1],Y=M-c[ie+2],G=ee*ee+O*O+Y*Y;G<J&&(J=G,$=oe.garment)}$>=0&&x[$].push(k)}yield,Np(t),r.computeBoundingSphere(),t.boundingSphere=r.boundingSphere.clone(),t.boundingSphere.radius+=3,t.frustumCulled=!0;let I=new Int8Array(s).fill(-1);x.forEach((k,Q)=>{for(let D of k)I[D]=Q});let S=this.line=su(r,k=>I[k]>=0);r.index&&r.setIndex(S.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let R=[];for(let k of x){let Q=1/0,D=-1/0,M=1/0;for(let oe of k)Q=Math.min(Q,c[oe*3]),D=Math.max(D,c[oe*3]),M=Math.min(M,c[oe*3+2]);let L=h.getMaxScaleOnAxis(),N=(D-Q)*L,W=Math.max(5,Math.ceil(N/.09)+1),$=Math.max(5,Math.ceil((f((Q+D)/2)-M)*L/.09)+1),J=[],re=new e.Vector3;for(let oe=0;oe<$;oe++)for(let ie=0;ie<W;ie++){let ee=Q+(D-Q)*ie/(W-1),O=oe/($-1);re.set(ee,0,f(ee)+(M-f(ee))*O).applyMatrix4(h),J.push(...re.toArray())}let q=new ti({nx:W,ny:$,positions:J,pins:[0,W-1]}),Z=[];for(let oe of k){C++%1024||(yield);let ie=c[oe*3],ee=c[oe*3+2],O=Math.max(0,Math.min(W-1.00001,(ie-Q)/(D-Q)*(W-1))),Y=Math.max(0,Math.min($-1.00001,(f(ie)-ee)/(f(ie)-M)*($-1))),G=Math.floor(O),V=Math.floor(Y),P=O-G,F=Y-V,_=[V*W+G,V*W+G+1,(V+1)*W+G,(V+1)*W+G+1],U=[(1-P)*(1-F),P*(1-F),(1-P)*F,P*F],ne=(f(ie)-ee)*L,se=Math.min(1,Math.max(0,(ne-.03)/.09));Z.push({id:oe,keys:_,weights:U,blend:se})}this.garments.push({patch:q,binding:Z,normal:m}),R.push({ids:k,w:(D-Q)*L,x:(Q+D)/2,at:oe=>[(c[oe*3]-Q)*L,(f(c[oe*3])-c[oe*3+2])*L]})}yield;let T=eu(s,R.sort((k,Q)=>k.x-Q.x),r.index?.array),z=R.map(k=>{let Q=Math.ceil(k.w*100)+1,D=new Float64Array(Q),M=new Uint16Array(Q);for(let L of k.ids)if(T[L*4+1]<900){let W=Math.min(Q-1,Math.floor(T[L*4]/100));D[W]+=T[L*4+2],M[W]++}return L=>{let N=L*100-.5,W=Math.floor(N),$=J=>{for(let re=0;re<9;re++)for(let q of[J-re,J+re])if(q>=0&&q<Q&&M[q])return D[q]/M[q];return 0};return $(W)+($(W+1)-$(W))*(N-W)}});for(let k of S.strays){let Q=-1,D=null,M=.1;R.forEach((L,N)=>{let W=L.at(k),$=Math.max(-W[0],W[0]-L.w,0);($<M||$===M&&Q>=0&&L.w<R[Q].w)&&(M=$,Q=N,D=[Math.min(L.w,Math.max(0,W[0])),Math.max(0,W[1])])}),Q>=0&&(T[k*4]=D[0]*1e4,T[k*4+1]=D[1]*1e4,T[k*4+2]=z[Q](D[0]),T[k*4+3]=Q+2)}r.setAttribute("aCloth",new e.BufferAttribute(T,4)),this.mesh=t,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((k,Q)=>k+Q.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(t){let r;try{r=new Worker(t.url,{type:"module"})}catch(m){console.warn("cloth worker unavailable, solving on the main thread",m);return}let a=this.mesh.geometry,c=a.index?Int32Array.from(a.index.array):Int32Array.from({length:this.position.count},(m,f)=>f);r.onmessage=m=>{let f=m.data;if(f.type==="ready"){this.affected=f.affected,this.normal.array.set(f.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(f.type==="result"){let d=new Float32Array(f.data),u=d.length,l=this.from;if(!this.to)this.from=d.slice();else if(this.alpha===1)this.from=this.to;else{let b=this.from,w=this.to,x=this.alpha;for(let B=0;B<u;B++)b[B]+=(w[B]-b[B])*x;l=w}let g=performance.now(),p=this.lastResultAt?(g-this.lastResultAt)/1e3:0;this.lastResultAt=g,this.to=d,this.alpha=0,this.blendDt=Math.max(f.dt||0,Math.min(p,.25),.001),this.buffer=l?l.buffer:null,this.inFlight=!1,this.lastMaxStretch=f.maxStretch}},r.onerror=m=>{console.warn("cloth worker failed, solving on the main thread",m.message||m),this.worker=null,this.workerReady=!1,this.inFlight=!1};let s=Float32Array.from(this.rest),h=v5(this),A=[c.buffer,s.buffer];for(let m of h)A.push(m.keys.buffer,m.weights.buffer,m.blend.buffer,m.ids.buffer);r.postMessage({type:"init",rest:s,index:c,garments:h,dir:t.dir,top:t.top},A),this.worker=r,this.cfg=t},step(t){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+t,x5);let c=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(c&&this.ran>8)){let[s,h]=this.cfg.state(),A=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:s,adv:h,buffer:A},A?[A]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+t/this.blendDt),c)return;let s=this.from,h=this.to,A=this.alpha,m=this.position.array,f=this.normal.array,d=this.affected;for(let u=0;u<d.length;u++){let l=d[u]*3,g=u*6;m[l]=s[g]+(h[g]-s[g])*A,m[l+1]=s[g+1]+(h[g+1]-s[g+1])*A,m[l+2]=s[g+2]+(h[g+2]-s[g+2])*A;let p=s[g+3]+(h[g+3]-s[g+3])*A,b=s[g+4]+(h[g+4]-s[g+4])*A,w=s[g+5]+(h[g+5]-s[g+5])*A,x=Math.sqrt(p*p+b*b+w*w)||1;f[l]=p/x,f[l+1]=b/x,f[l+2]=w/x}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,a=this.normal.array;for(let{patch:c,binding:s}of this.garments){c.step(t,o);for(let{id:h,keys:A,weights:m,blend:f}of s)for(let d=0;d<3;d++){let u=0;for(let l=0;l<4;l++)u+=(c.x[A[l]*3+d]-c.rest[A[l]*3+d])*m[l];r[h*3+d]=this.rest[h*3+d]+u*f,a[h*3+d]=this.restNormal[h*3+d]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Gp(this.normal.array,this.joined||=Hp(this.rest,this.mesh.geometry.index.array))}}}function Op({islandTop:e,clothWorkerUrl:o,syncCloth:n,field:t=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new X(.9207,.3903,0)}},a=e;function c(w,x){let B=Math.sin(w*127.1+x*311.7)*43758.5453;return B-Math.floor(B)}let s=new Float64Array(256*6).fill(NaN);function h(w,x,B){s[w]=x,s[w+1]=B,s[w+2]=c(x,B),s[w+3]=c(x+1,B),s[w+4]=c(x,B+1),s[w+5]=c(x+1,B+1)}function A(w,x){let B=((x&15)*16+(w&15))*6;return(s[B]!==w||s[B+1]!==x)&&h(B,w,x),B+2}function m(w,x){let B=Math.floor(w),y=Math.floor(x),v=w-B,i=x-y;v=v*v*(3-2*v),i=i*i*(3-2*i);let E=A(B,y),C=s[E],I=s[E+1],S=s[E+2],R=s[E+3];return(C*(1-v)+I*v)*(1-i)+(S*(1-v)+R*v)*i}let f=fs.toHalfFloat;function d(){let w=0,x=0;for(;w===0;)w=Math.random();for(;x===0;)x=Math.random();return Math.sqrt(-2*Math.log(w))*Math.cos(2*Math.PI*x)}let u={x:NaN,y:NaN,z:NaN},l={dir:new Qe(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(w){let B=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*w+B*Math.sqrt(w)*d(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*w,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(w,x,B,y){return u.x=w,u.y=x,u.z=B,this.atPoint(u,y)},atPoint({x:w,y:x,z:B},y){let v=this.dir,i=w*v.x+B*v.y-this.adv,E=-w*v.y+B*v.x,C=m(i*.04,E*.1),I=m(i*.17+7.3,E*.24-3.1),S=.45+1*C+.35*(I-.5),R=.55+.45*Math.min(Math.max((x-a+.4)/5,0),1),T=this.U*S*R,z=(I-.5)*.45,k=Math.cos(z),Q=Math.sin(z);return y.x=T*(v.x*k-v.y*Q),y.y=T*(v.x*Q+v.y*k),y}},g={W:t[0],H:t[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Qe},uSize:{value:new Qe(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(w){this.box=w;let x=this.W*this.H;this.d=new Float32Array(x*2),this.v=new Float32Array(x*2),this.w0=new Float32Array(x);for(let B=0;B<this.H;B++)for(let y=0;y<this.W;y++)this.w0[B*this.W+y]=2*Math.PI*(1.15+.09*(m(y*.11,B*.13)-.5));this.data=new Uint16Array(x*4),this.tex=new fa(this.data,this.W,this.H,on,Ro),this.tex.minFilter=this.tex.magFilter=tn,this.tex.wrapS=this.tex.wrapT=KA,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(w.min.x,w.min.z),this.uSize.value.set(w.max.x-w.min.x,w.max.z-w.min.z)},step(w){if(!this.box)return;let{W:x,H:B,d:y,v,w0:i,data:E}=this,C=this.uSize.value.x/x,I=this.uSize.value.y/B,S=this.uMin.value.x,R=this.uMin.value.y,T=.38,z=.7,k=.16,Q=3,D=l.dir.x,M=l.dir.y,L=l.adv,N=l.U,W=.55+.45*Math.min(Math.max((a+.4-a+.4)/5,0),1),$=NaN,J=NaN,re=0,q=0,Z=0,oe=0,ie=NaN,ee=NaN,O=0,Y=0,G=0,V=0;for(let P=0;P<B;P++){let F=R+(P+.5)*I,_=F*M,U=F*D;for(let ne=0;ne<x;ne++){let se=P*x+ne,te=se*2,ce=S+(ne+.5)*C,le=ce*D+_-L,pe=-ce*M+U,ge=le*.04,ve=pe*.1,we=Math.floor(ge),xe=Math.floor(ve);if(ge-=we,ve-=xe,ge=ge*ge*(3-2*ge),ve=ve*ve*(3-2*ve),we!==$||xe!==J){$=we,J=xe;let ot=A(we,xe);re=s[ot],q=s[ot+1],Z=s[ot+2],oe=s[ot+3]}let Pe=(re*(1-ge)+q*ge)*(1-ve)+(Z*(1-ge)+oe*ge)*ve;if(ge=le*.17+7.3,ve=pe*.24-3.1,we=Math.floor(ge),xe=Math.floor(ve),ge-=we,ve-=xe,ge=ge*ge*(3-2*ge),ve=ve*ve*(3-2*ve),we!==ie||xe!==ee){ie=we,ee=xe;let ot=A(we,xe);O=s[ot],Y=s[ot+1],G=s[ot+2],V=s[ot+3]}let Ve=(O*(1-ge)+Y*ge)*(1-ve)+(G*(1-ge)+V*ge)*ve,Le=N*(.45+1*Pe+.35*(Ve-.5))*W,Dt=(Ve-.5)*.45,co=Math.cos(Dt),Et=Math.sin(Dt),Ee=Le*(D*co-M*Et),Ke=Le*(D*Et+M*co),Je=Math.sqrt(Ee*Ee+Ke*Ke),Ye=i[se],j=ne>0?te-2:te,me=ne<x-1?te+2:te,Ie=P>0?te-2*x:te,Fe=P<B-1?te+2*x:te,De=y[j]+y[me]+y[Ie]+y[Fe]-4*y[te],yt=y[j+1]+y[me+1]+y[Ie+1]+y[Fe+1]-4*y[te+1],ct=z*Je*Ee-Ye*Ye*y[te]-2*T*Ye*v[te]+Q*De,Ft=z*Je*Ke-Ye*Ye*y[te+1]-2*T*Ye*v[te+1]+Q*yt;v[te]+=ct*w,v[te+1]+=Ft*w,y[te]+=v[te]*w,y[te+1]+=v[te+1]*w;let At=Math.sqrt(y[te]*y[te]+y[te+1]*y[te+1]);At>k&&(y[te]*=k/At,y[te+1]*=k/At),E[se*4]=f(y[te]),E[se*4+1]=f(y[te+1]),E[se*4+2]=f(Je)}}this.tex.needsUpdate=!0}},p=new Qe,b=Pp(qe,(w,x,B)=>(l.at(w,x,B,p),[p.x,p.y]),n?null:{url:o,dir:l.dir.toArray(),top:a,state:()=>[l.U,l.adv]});return{WIND:r,Wind:l,Grass:g,Cloth:b}}function Wp({onReport:e,onEnd:o}){let n=document.getElementById("loading"),t=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),a=-1,c=0,s=0,h=0,A="loading",m=u=>{if(!Number.isFinite(u))return;c=Math.max(c,Math.min(1,u));let l=c===1?100:Math.min(99,Math.round(c*100));l!==a&&(a=l,n?.report?.(l),t&&(t.style.transform="scaleX("+l/100+")"),r&&(r.textContent=l+"%"),n&&n.setAttribute("aria-valuenow",String(l)))},f=u=>{Number.isFinite(u)&&(s=Math.max(s,u),m(s))},d=u=>{clearInterval(h),h=setInterval(()=>{if(c>=u-5e-4){clearInterval(h);return}m(Math.max(s,c+(u-c)*.08))},120)};return m(.02),e(u=>{if(u.type==="progress"&&u.total)f(.02+.43*Math.min(1,u.loaded/u.total));else if(u.type==="stage"){let l={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[u.stage];l&&typeof u.frac=="number"?(clearInterval(h),f(l[0]+(l[1]-l[0])*Math.min(1,u.frac))):l&&(f(l[0]),d(u.stage==="warming"?.855:l[1]))}else u.type==="ready"&&(clearInterval(h),f(1))}),addEventListener("message",u=>{u.origin!==location.origin||u.source!==window.parent||!u.data||A==="done"||u.data.isola==="progress"&&typeof u.data.f=="number"&&f(Math.min(.99,u.data.f))}),{ready(){A!=="done"&&(A="done",clearInterval(h),o())},get state(){return A}}}var Up=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),qp=e=>Math.atan2(Math.sin(e),Math.cos(e)),y5=1.9;function Vp({camera:e,canvas:o,FLY:n,moving:t,groundY:r,trunk:a,onChange:c,enabled:s,lens:h=()=>{}}){let A={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},m=(G=innerWidth/innerHeight)=>{let V=Up((G-.5)/1.1),P=A.tall,F=A.wide,_=P.fov+(F.fov-P.fov)*V,U=2*Math.atan(Math.tan(A.open*Math.PI/180)/G)*180/Math.PI;return{fov:Math.min(_,Math.max(32,U)),pitch:P.pitch+(F.pitch-P.pitch)*V}},f=0,d=G=>{G===f&&!G||(f=G,h(G,m().fov,A.near))},u=null,l=[],g="free",p=null,b=new Mf,w=new Qe;function x(G){G.updateWorldMatrix(!0,!1);let V=G.geometry;V.boundingBox||V.computeBoundingBox();let P=V.boundingBox.clone(),F=V.attributes.position,_=-1/0,U=new X,ne=(P.max.x-P.min.x)*.2,se=(P.min.z+P.max.z)/2;if(F&&F.array)for(let pe=0;pe<F.count;pe++)U.fromBufferAttribute(F,pe),Math.abs(U.x)<ne&&U.z>se&&U.y>_&&(_=U.y);Number.isFinite(_)||(_=P.min.y+(P.max.y-P.min.y)*.4);let te=G.matrixWorld.clone(),ce=new X(0,_,se+(P.max.z-se)*.15).applyMatrix4(te),le=new X().setFromMatrixColumn(te,2);le.y=0,le.normalize(),u={mat:te,inv:te.clone().invert(),bb:P,seat:ce,fwd:le}}function B(G,V=0){G.updateWorldMatrix(!0,!1);let P=G.geometry;P.boundingBox||P.computeBoundingBox();let F=P.boundingBox.clone();V&&F.expandByScalar(-V),l.push({inv:G.matrixWorld.clone().invert(),bb:F})}let y=new X,v=new X,i=new ht,E=new vi,C=new X;function I(G,V,P,F,_){if(y.copy(P.origin).applyMatrix4(G),v.copy(P.direction).transformDirection(G),i.copy(V),F){let U=new X().setFromMatrixColumn(_,0).length(),ne=new X().setFromMatrixColumn(_,1).length(),se=new X().setFromMatrixColumn(_,2).length();i.min.x-=F/U,i.max.x+=F/U,i.min.y-=F/ne,i.max.y+=F/ne,i.min.z-=F/se,i.max.z+=F/se}return E.set(y,v),E.intersectBox(i,C)?C.applyMatrix4(G.clone().invert()).distanceTo(P.origin):1/0}function S(G,V,P){if(!u||!s())return!1;let F=o.getBoundingClientRect();w.set((G-F.left)/F.width*2-1,-((V-F.top)/F.height)*2+1),e.updateMatrixWorld(),b.setFromCamera(w,e);let _=b.ray,U=u.seat.distanceTo(_.origin),ne=F.height/2/Math.tan(e.fov*Math.PI/360),se=Math.max(.05,(P?14:4)*U/ne),te=I(u.inv,u.bb,_,se,u.mat);if(!Number.isFinite(te))return!1;for(let ce of l)if(I(ce.inv,ce.bb,_,0,null)<te-.3)return!1;if(a()){let ce=a(),le=_.origin.x-ce.x,pe=_.origin.z-ce.z,ge=_.direction.x,ve=_.direction.z,we=ge*ge+ve*ve,xe=2*(le*ge+pe*ve),Pe=le*le+pe*pe-.6*.6,Ve=xe*xe-4*we*Pe;if(we>1e-9&&Ve>0){let Le=(-xe-Math.sqrt(Ve))/(2*we);if(Le>0&&Le<te-.3&&_.origin.y+_.direction.y*Le<ce.top)return!1}}return!0}let R=(G,V,P,F=new X)=>F.set(u.seat.x+u.fwd.x*P-u.fwd.z*G,u.seat.y+V,u.seat.z+u.fwd.z*P+u.fwd.x*G),T=()=>Math.atan2(-u.fwd.x,-u.fwd.z);function z(G,V,P=new X){R(0,A.up+Math.sin(V)*A.nod,A.ahead,P);let F=A.lean+A.dip*Up((-V-.15)/.75);return P.x+=Math.sin(G)*F,P.z+=Math.cos(G)*F,P}let k=()=>{let G=T(),{pitch:V}=m();return{pos:z(G,V),yaw:G,pitch:V}};function Q(){let G=new X;u.mat.decompose(new X,new Yt,G);let V=u.seat.clone().applyMatrix4(u.inv),P=R(0,0,(u.bb.max.z-V.z)*G.z+y5+.35),F=a();if(F){let _=P.x-F.x,U=P.z-F.z,ne=Math.hypot(_,U);if(ne<F.r+.2){let se=(F.r+.2)/Math.max(ne,.001);P.x=F.x+_*se,P.z=F.z+U*se}}return P.y=Math.max(1.2,r(P.x,P.z)+1.8),{pos:P,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let D=G=>(G=Math.pow(G,.85),G*G*G*(G*(6*G-15)+10));function M(G){let V=0;for(let se=1;se<G.length;se++)V+=Math.hypot(G[se].x-G[se-1].x,G[se].z-G[se-1].z);let P=Math.min(600,Math.max(8,Math.ceil(V/.08))),F=V/P,_=[G[0]],U=1,ne=0;for(let se=1;se<P;se++){let te=G[U-1],ce=G[U],le=Math.hypot(ce.x-te.x,ce.z-te.z);for(;se*F-ne>le&&U<G.length-1;)ne+=le,U++,te=ce,ce=G[U],le=Math.hypot(ce.x-te.x,ce.z-te.z);let pe=(se*F-ne)/(le||1);_.push({x:te.x+(ce.x-te.x)*pe,z:te.z+(ce.z-te.z)*pe})}if(_.push(G.at(-1)),G.length>2)for(let se=Math.ceil(2*(.4/F)**2)+6;se--;){let te=_[0];for(let ce=1;ce<P;ce++){let le=_[ce];_[ce]={x:le.x*.5+(te.x+_[ce+1].x)*.25,z:le.z*.5+(te.z+_[ce+1].z)*.25},te=le}}return{p:_,L:V}}let L=.8,N=new X;function W(G,V,P,F,_=qp(V.yaw-n.yaw)){let U=(F==="seated"?n.vel:N).clone().setY(0).clampLength(0,3);N.set(0,0,0),p={lens:f,T:P,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:_,end:V,way:P?M([{x:e.position.x,z:e.position.z},...G,{x:V.pos.x,z:V.pos.z}]):null,coast:U,t:0,next:F}}function $(G){let V=G.x-u.seat.x,P=G.z-u.seat.z,F=u.fwd,_=-V*F.z+P*F.x,U=V*F.x+P*F.z,ne=a(),se=_<0?-1:1,te=[];if(U<.9&&!(Math.abs(_)<1.2&&U>.2)){if(ne){let ce=R(se*2.1,0,-.3),le=ce.x-G.x,pe=ce.z-G.z,ge=Math.min(1,Math.max(0,((ne.x-G.x)*le+(ne.z-G.z)*pe)/(le*le+pe*pe||1)));Math.hypot(G.x+le*ge-ne.x,G.z+pe*ge-ne.z)<1.1&&(se=-se)}(Math.abs(_)<1.6||U<-.6)&&te.push(R(se*2.15,0,-.3)),te.push(R(se*1.35,0,.95))}else U>1.1&&te.push(R(Math.max(-.5,Math.min(.5,_)),0,.9));return{list:te,way:se}}function J(){let{list:G,way:V}=$(e.position),P=k(),F=qp(P.yaw-n.yaw);Math.abs(F)>2.6&&F*V>0&&(F-=V*2*Math.PI);let _=0,U=e.position;for(let ne of[...G,P.pos])_+=Math.hypot(ne.x-U.x,ne.z-U.z),U=ne;W(G,P,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(_,.62),2.2+.75*Math.abs(F))),"seated",F)}function re(G){!u||g==="in"||g==="seated"||(g="in",c(!0),G?(W([],k(),0,"seated"),Z(0)):J())}function q(){if(g!=="seated"&&g!=="in")return;let G=g==="seated"||e.position.distanceTo(u.seat)<1.6,V=Q(),P=G?[]:$(e.position).list;W(P,V,G?1.7:2.2,"free"),g="out",c(!1)}function Z(G){if(g!=="free"){if((g==="seated"||g==="in")&&t()&&q(),n.vel.set(0,0,0),p){let V=p;V.t=Math.min(V.T,V.t+G);let P=V.T>0?V.t/V.T:1,F=D(P),{from:_,end:U}=V;if(P<1){let{p:ne}=V.way,se=V.t<L?V.t*(1-V.t/L)**3:0,te=F*(ne.length-1),ce=Math.min(ne.length-2,Math.floor(te)),le=te-ce;N.copy(e.position),e.position.set(ne[ce].x+(ne[ce+1].x-ne[ce].x)*le+V.coast.x*se,_.y+(U.pos.y-_.y)*F,ne[ce].z+(ne[ce+1].z-ne[ce].z)*le+V.coast.z*se),G>0&&N.subVectors(e.position,N).divideScalar(G),n.yaw=_.yaw+V.turn*F,n.pitch=_.pitch+(U.pitch-_.pitch)*F}else e.position.copy(U.pos),n.yaw=_.yaw+V.turn,n.pitch=U.pitch,N.set(0,0,0);n.lookX=n.lookY=0,d(V.lens+((V.next==="seated"?1:0)-V.lens)*F),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),V.t>=V.T&&(g=V.next,p=null);return}g==="seated"&&(d(1),n.pitch=Math.max(A.down,Math.min(A.high,n.pitch)),z(n.yaw,n.pitch,e.position),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let oe=null,ie=0,ee=0,O=!1;o.addEventListener("pointerdown",G=>{G.isPrimary&&G.button===0&&(oe={id:G.pointerId,x:G.clientX,y:G.clientY,t:performance.now()})}),addEventListener("pointerup",G=>{let V=oe;if(oe=null,!V||G.pointerId!==V.id)return;let P=G.pointerType!=="mouse",F=P?12:6;Math.hypot(G.clientX-V.x,G.clientY-V.y)>F||performance.now()-V.t>600||g==="free"&&S(G.clientX,G.clientY,P)&&re(!1)}),o.addEventListener("pointermove",G=>{if(G.pointerType!=="mouse"||G.buttons){O&&Y(!1);return}let V=G.clientX,P=G.clientY,F=()=>{ie=performance.now(),Y(g==="free"&&S(V,P,!1))};clearTimeout(ee),performance.now()-ie>60?F():ee=setTimeout(F,60)}),o.addEventListener("pointerleave",()=>Y(!1));function Y(G){G!==O&&(O=G,document.body.classList.toggle("over-bench",G))}return{addBench:x,addOccluder:B,tick:Z,sit:re,stand:q,pose:k,headAt:z,holds:()=>g!=="free",release(){g!=="free"&&(g="free",p=null,d(0),c(!1))},refit(){f&&h(f,m().fov,A.near)},lens:m,get state(){return g},ready:()=>!!u&&s(),far:G=>u?Math.hypot(G.x-u.seat.x,G.z-u.seat.z):1/0,get info(){return u&&{seat:u.seat.toArray(),fwd:u.fwd.toArray(),ground:r(u.seat.x,u.seat.z)}},LOOK:A}}function Kp(e,o){let n=e.matrixWorld.clone().invert(),t=new We,r=ki(n),a=new Ao,c=new ht,s=new X,h=new X,A=[],m=new WeakMap;function f(p){if(!p.isPerspectiveCamera||p.isArrayCamera||!e.visible)return 0;p.updateWorldMatrix(!0,!1),t.multiplyMatrices(n,p.matrixWorld),s.setFromMatrixPosition(t);let b=s.z>o.z[1]?1:s.z<o.z[0]?-1:0;if(!b||s.y<.2||s.y>3.2)return 0;let w=o.z[b>0?1:0];if(Math.abs(s.z-w)>5)return 0;t.multiply(p.projectionMatrixInverse);for(let x=0;x<4;x++)if(h.set(x&1?1:-1,x&2?1:-1,-1).applyMatrix4(t),(h.z-w)*b<.1||(h.sub(s),h.z*b>=0)||(h.multiplyScalar((w-.4*b-s.z)/h.z).add(s),!(h.x>o.x[0]+.6&&h.x<o.x[1]-.6&&h.y>-.35&&h.y<3.3)))return 0;return b}function d(p){p?.visible&&(p.visible=!1,A.push(p))}function u(p,b){if(!p.visible||p.castShadow||!p.geometry.boundingBox)return;let w=m.get(p);w||(p.updateWorldMatrix(!0,!1),w=p.geometry.boundingBox.clone().applyMatrix4(t.multiplyMatrices(n,p.matrixWorld)),m.set(p,w)),(b>0?w.max.z<o.z[1]-1.5:w.min.z>o.z[0]+1.5)&&d(p)}function l(p,b,w,x,B){let y=f(p);if(y){if(d(b),B){t.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse).multiply(e.matrixWorld),a.setFromProjectionMatrix(t);let v=o.z[y>0?1:0],i=(E,C)=>{!E.visible||!E.geometry.boundingBox||(c.copy(r.local(E,C)),y>0?c.min.z=Math.max(c.min.z,v-.45):c.max.z=Math.min(c.max.z,v+.45),(c.isEmpty()||!a.intersectsBox(c))&&r.omit(E))};for(let{mesh:E,drift:C}of B)i(E,C);for(let E of w)i(E.mesh,1.05);for(let E of x)for(let C of E.meshes)i(C,1.05);return}for(let v of w)u(v.mesh,y);for(let v of x)for(let i of v.meshes)u(i,y)}}function g(){for(r.end();A.length;)A.pop().visible=!0}return{covered:f,begin:l,end:g}}function Yp({world:e,camera:o,FLY:n,CTL:t,HORIZON:r,applyHorizon:a,doorButton:c,dev:s=!1}){let h={position:o.position.clone(),turn:o.quaternion.clone()},A=()=>new Promise(C=>{let I=setTimeout(C,120);requestAnimationFrame(()=>setTimeout(()=>{clearTimeout(I),C()},0))}),m=null,f=null,d=null,u=null,l=!1,g=!1,p=null,b=0,w=0,x=!1,B=document.createElement("style");B.textContent=".brush-in :is(.seat-chip, #fps, #hud, #turn) { display: none !important; }";let y=C=>{C.key==="Escape"&&l&&(C.stopImmediatePropagation(),C.preventDefault(),v.leave())},v={load:()=>import("./brush-YLMLDSZS.js"),onLeave:null,get ready(){return!!f},get active(){return l},get busy(){return l&&(g||f.shown<1||!!d?.twin.busy)},get held(){return l&&g},get world(){return f},get other(){return d},want(){let C=b;return m||=(async()=>{let[I,S]=await Promise.all([v.load(),e()]);u=I,x=!!S.touch;let R=await I.createBrush(S,A);return await R.prepare(),C!==b?(R.dispose(),!1):(R.room&&(d=I.createOtherSide({house:S.house,painted:R,camera:o,renderer:S.renderer,FLY:n,touch:x,onHome:()=>E()})),f=R,!0)})().catch(I=>(console.warn("the painted island stays shut",I),s&&(window.BRUSH_ERR=String(I?.stack||I)),C===b&&(m=null),!1))},enter(C={}){return f?i(C):v.want().then(I=>I&&i(C))},leave(){!l||g||d?.twin.busy||(g=!0,f.close(),c().hide(),t.releaseMovement())},forget(){return l?!1:(b++,f?.dispose(),f=d=null,m=null,!0)},draw(C){let I=w?Math.min(.1,(C-w)/1e3):0;w=C,f.draw(C),g?f.shown<=0&&E():d?.twin.busy&&d.twin.after(I)}};function i({onGone:C=null,at:I=null,eye:S,look:R}){if(l)return!1;if(f.under(!!C),p=C,B.isConnected||document.head.append(B),h.scroll=document.body.classList.contains("scroll-in"),document.body.classList.remove("scroll-in"),document.body.classList.add("brush-in"),Object.assign(h,{yaw:n.yaw,pitch:n.pitch,ground:n.ground,on:n.on,hold:r.hold,near:o.near,fov:o.fov}),h.position.copy(o.position),h.turn.copy(o.quaternion),t.releaseMovement(),n.on=!0,r.hold=1,o.fov=n.fov0,d?.pen(!0),w=0,d&&I&&!S)o.near=.08,a(),n.ground=d.walk,d.twin.step(I,window.SCROLL?.doors[1]?.through);else{let T=u.arrival(o.aspect);n.ground=d?.walk||null,o.near=1.5,a(),o.position.set(...S||T.eye),o.lookAt(...R||T.look),t.syncFromCamera()}return f.shown=0,f.open(),g=!1,l=!0,c().hide(),addEventListener("keydown",y,!0),!0}function E(){let C=p?f.veil():null,I=p;p=null,f.under(!1),l=g=!1,removeEventListener("keydown",y,!0),document.body.classList.remove("brush-in","scroll-in"),h.scroll&&document.body.classList.add("scroll-in"),t.releaseMovement(),d?.pen(!1),d?.twin.rest(),d?.walk.shut(),c().hide(),n.on=h.on,n.ground=h.ground,r.hold=h.hold,o.near=h.near,o.fov=h.fov,a(),o.position.copy(h.position),n.yaw=h.yaw,n.pitch=h.pitch,o.quaternion.copy(h.turn),o.updateMatrixWorld(),I?.({veil:C}),v.onLeave?.()}return v}var w5="6.0.21",E5="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function jp(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var e2=typeof window>"u";function B5(e,o){if(!o)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),t=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,a=t?parseInt(t[1],10):void 0;return r!==void 0&&a!==void 0?r>=7&&a>r?a:r:r??a}var Yn=(()=>{if(e2)return;let{userAgent:e,platform:o,maxTouchPoints:n}=window.navigator,t=/(iphone|ipod|ipad)/i.test(e),r=o==="iPad"||o==="MacIntel"&&n>0,a=/android/i.test(e),c=B5(e,t||r);return{isIpad:r,isMobile:a||t||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:c}})(),Jp=34962;function I5(e,o,n){if(!n)return[o];let t="801621810",r="8016218135",a="80162181161",c=Yn?.isIpad?[["a7",a,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",t,15],["a12x",t,15],["a12z",t,15],["a14",t,15],["a15",t,15],["a16",t,15],["a17 pro",t,15],["m1",t,15],["m2",t,15],["m3",t,15],["m4",t,15],["m5",t,15]]:[["a7",a,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",t,15],["a12",t,15],["a13",t,15],["a14",t,15],["a15",t,15],["a16",t,15],["a17 pro",t,15],["a18",t,15],["a18 pro",t,15],["a19",t,15],["a19 pro",t,15]];if(!(Yn?.iOSVersion!==void 0&&Yn.iOSVersion>=14)){let s=M5(e);if(s==="80162181255")c=c.filter(([,,h])=>h>=14);else{let h=c.filter(([,A])=>A===s);h.length&&(c=h)}}return c=S5(c,Yn?.iOSVersion,!!Yn?.isIpad),c.map(([s])=>`apple ${s} gpu`)}var b5=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function C5(e,o){let n=b5.findLast(t=>e>=t.minIOS);return n?o?n.ipad:n.iphone:0}function S5(e,o,n){if(!o)return e;let t=C5(o,n);return t?e.filter(([r])=>{if(r.startsWith("m"))return!0;let a=/^a(\d+)/.exec(r);return a?parseInt(a[1],10)>=t:!0}):e}function M5(e){let o=e.createShader(35633),n=e.createShader(35632),t=e.createProgram();if(!(n&&o&&t))return;e.shaderSource(o,`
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
  `),e.compileShader(o),e.compileShader(n),e.attachShader(t,o),e.attachShader(t,n),e.linkProgram(t),e.detachShader(t,o),e.detachShader(t,n),e.deleteShader(o),e.deleteShader(n),e.useProgram(t);let r=e.createBuffer();e.bindBuffer(Jp,r),e.bufferData(Jp,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let a=e.getAttribLocation(t,"aPosition");e.vertexAttribPointer(a,3,5126,!1,0,0),e.enableVertexAttribArray(a),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let c=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,c),e.deleteProgram(t),e.deleteBuffer(r),c.join("")}function Q5(e,o,n){return o==="apple gpu"?I5(e,o,n):[o]}function oi(e){"@babel/helpers - typeof";return oi=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(o){return typeof o}:function(o){return o&&typeof Symbol=="function"&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},oi(e)}function R5(e,o){if(oi(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var t=n.call(e,o||"default");if(oi(t)!="object")return t;throw TypeError("@@toPrimitive must return a primitive value.")}return(o==="string"?String:Number)(e)}function k5(e){var o=R5(e,"string");return oi(o)=="symbol"?o:o+""}function D5(e,o,n){return(o=k5(o))in e?Object.defineProperty(e,o,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[o]=n,e}var Xp=class extends Error{constructor(...e){super(...e),D5(this,"name","OutdatedBenchmarksError")}};function T5(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var oA=[],$p=[];function z5(e,o){if(e===o)return 0;let n=e;e.length>o.length&&(e=o,o=n);let t=e.length,r=o.length;for(;t>0&&e.charCodeAt(t-1)===o.charCodeAt(r-1);)t--,r--;let a=0;for(;a<t&&e.charCodeAt(a)===o.charCodeAt(a);)a++;if(t-=a,r-=a,t===0)return r;let c,s=0,h,A,m=0,f=0;for(;m<t;)$p[m]=e.charCodeAt(a+m),oA[m]=++m;for(;f<r;)for(c=o.charCodeAt(a+f),h=f++,s=f,m=0;m<t;m++)A=c===$p[m]?h:h+1,h=oA[m],s=oA[m]=h>s?A>s?s+1:A:A>h?h+1:A;return s}function L5(e){return e.split(/[.,()[\]/\s]/g).sort().filter((o,n,t)=>n===0||o!==t[n-1]).join(" ")}function _5(e,o=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:o,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function F5(e){return e!=null}var t2=async({mobileTiers:e=[0,15,30,60],desktopTiers:o=[0,15,30,60],override:n={},glContext:t,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:a=`https://unpkg.com/@pmndrs/detect-gpu@${w5}/dist/benchmarks`}={})=>{let c={},s=!1;if(e2)return{tier:0,type:"SSR"};let{isIpad:h=!!Yn?.isIpad,isMobile:A=!!Yn?.isMobile,screenSize:m=window.screen,loadBenchmarks:f=async v=>{let[i,...E]=await fetch(`${a}/${v}`).then(C=>C.json());if(parseInt(i.split(".")[0],10)<4)throw new Xp("Detect GPU benchmark data is out of date. Please update to version 4x");return E}}=n,{renderer:d}=n,u=v=>{let i=A?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let E of i)if(v.includes(E))return E};async function l(v){let i=u(v);if(!i)return;let E=`${A?"m":"d"}-${i}${h?"-ipad":""}.json`,C=c[E]=c[E]??f(E),I;try{I=await C}catch(J){if(J instanceof Xp)throw J;s=!0;return}let S=T5(v),R=I.filter(([,J])=>J===S);R.length||(R=I.filter(([J])=>J.includes(v)));let T=R.length;if(T===0)return;let z=L5(v),[k,,,,Q]=T>1?R.map(J=>[J,z5(z,J[2])]).sort(([,J],[,re])=>J-re)[0][0]:R[0],D=Number.MAX_VALUE,M,{devicePixelRatio:L}=window,N=m.width*L*m.height*L;for(let J of Q){let[re,q]=J,Z=re*q,oe=Math.abs(N-Z);oe<D&&(D=oe,M=J)}if(!M)return;let[,,W,$]=M;return[D,W,k,$]}let g=(v,i,E,C,I)=>({device:I,fps:C,gpu:E,isMobile:A,tier:v,type:i}),p,b="";if(d)d=jp(d),p=[d];else{let v=t||_5(Yn?.isSafari12,r);if(!v)return g(0,"WEBGL_UNSUPPORTED");let i=Yn?.isFirefox?null:v.getExtension("WEBGL_debug_renderer_info");if(d=i?v.getParameter(i.UNMASKED_RENDERER_WEBGL):v.getParameter(v.RENDERER),!d)return g(1,"FALLBACK");b=d,d=jp(d),p=Q5(v,d,A)}if(!A&&d==="apple gpu")return g(Zp(60,o),"BENCHMARK","apple m-series",60);let w=(await Promise.all(p.map(l))).filter(F5).sort(([v=Number.MAX_VALUE,i],[E=Number.MAX_VALUE,C])=>v===E?i-C:v-E);if(!w.length){let v=d.replace(/,/g,""),i=E5.find(E=>v.includes(E));return i?g(0,"BLOCKLISTED",i):s?g(1,"BENCHMARK_FETCH_FAILED",`${d} (${b})`):g(1,"FALLBACK",`${d} (${b})`)}let[,x,B,y]=w[0];return x===-1?g(0,"BLOCKLISTED",B,x,y):g(Zp(x,A?e:o),"BENCHMARK",B,x,y)};function Zp(e,o){for(let n=o.length-1;n>=0;n--)if(e>=o[n])return n;return 0}var nA=5e4,o2=e=>e.isInterleavedBufferAttribute?e.data:e,rA=e=>{let o=e.getWorldScale(new X);return Math.max(o.x,o.y,o.z)||1};function n2(e,o){let n=new Set;for(let r of o){for(let a of Object.values(r.geometry.attributes))n.add(o2(a));r.geometry.index&&n.add(r.geometry.index)}let t=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(a=>n.has(o2(a)))&&t.push(r)}),t}function r2(e,o,{workerUrl:n,ratio:t=.2,error:r=.03,far:a=null,farOnly:c=[],keep:s=new Set}){return new Promise((h,A)=>{let m;try{m=new Worker(n,{type:"module"})}catch(p){A(p);return}let f=[],d=performance.now(),u=0,l=(p,b,w,x)=>{let B=p.geometry,y=B.index,v=B.attributes.position;if(!y||!y.array||!v||B.groups.length)return;let i=v.count,E=new Float32Array(i*3);for(let I=0;I<i;I++)E[I*3]=v.getX(I),E[I*3+1]=v.getY(I),E[I*3+2]=v.getZ(I);let C=new Uint32Array(y.array);f.push({id:u,o:p,level:b,before:C.length/3,n:i}),m.postMessage({id:u++,index:C,positions:E,target:Math.max(3,Math.floor(C.length*w/3)*3),error:x/rA(p),lock:b==="near"},[C.buffer,E.buffer])};for(let p of e)l(p,"near",p.userData.lightenRatio||t,p.userData.lightenError||r),a&&l(p,"far",a.ratio,a.error);if(a)for(let p of c)l(p,"far",a.ratio,a.error);if(!f.length){m.terminate(),h([]);return}let g=new Map;m.onerror=p=>{m.terminate(),A(p.error||new Error(p.message))},m.onmessage=({data:{id:p,index:b}})=>{if(g.set(p,b),g.size<f.length)return;m.terminate();for(let B of o)B.geometry.dispose();let w=new Map;for(let B of f){let y=g.get(B.id),v=new Se(B.n<=65536?new Uint16Array(y):y,1),i=B.o.userData.lod||(B.o.userData.lod={near:B.o.geometry.index,far:null,on:"near"});B.level==="near"?(B.o.geometry.setIndex(v),i.near=v):i.far=v;let E=w.get(B.o)||w.set(B.o,[B.o.name,B.before,B.before,B.before]).get(B.o);E[B.level==="near"?2:3]=y.length/3}for(let B of o)s.has(B.geometry)||xa(B,new Set);let x=[...w.values()];x.forEach(B=>B.push(Math.round(performance.now()-d))),h(x)}})}function a2(e){return e.filter(o=>o.geometry.index&&o.geometry.index.array&&o.geometry.attributes.position&&!o.geometry.groups.length).map(o=>{let n=o.geometry.attributes.position,t=n.count,r=new Float32Array(t*3);for(let a=0;a<t;a++)r[a*3]=n.getX(a),r[a*3+1]=n.getY(a),r[a*3+2]=n.getZ(a);return{o,positions:r,index:new Uint32Array(o.geometry.index.array),n:t,scale:rA(o)}})}function s2(e,{workerUrl:o,ratio:n=.04,error:t=.4,fine:r=null}){return new Promise((a,c)=>{let s;try{s=new Worker(o,{type:"module"})}catch(d){c(d);return}let h=performance.now(),A=new Map,m=[];for(let d of e)if(d.before=d.index.length/3,m.push({j:d,ratio:n,error:t}),r)for(let u of r.errors)m.push({j:d,ratio:0,error:u,fine:!0});let f=m.length;if(!f){s.terminate(),a([]);return}s.onerror=d=>{s.terminate(),c(d.error||new Error(d.message))},s.onmessage=({data:{id:d,index:u}})=>{let{j:l,error:g,fine:p}=m[d],b=new Se(l.n<=65536?new Uint16Array(u):u,1),w=A.get(l)||A.set(l,[l.o.name,l.before,0]).get(l),x=l.o.userData.lod||(l.o.userData.lod={near:l.o.geometry.index,far:null,on:"near"});if(p?((w.fine||={})[g]=u.length/3,u.length<x.near.count/2&&((x.fine||=[]).push({error:g,index:b}),x.fine.sort((B,y)=>B.error-y.error))):(x.far=b,w[2]=u.length/3),--f===0){if(s.terminate(),r)for(let{o:y}of e){let{near:v,fine:i}=y.userData.lod;i&&H5(y,r.moving.includes(y)?i.at(-1).index:v)}let B=[...A.values()];B.forEach(y=>y.push(Math.round(performance.now()-h))),a(B)}},m.forEach(({j:d,ratio:u,error:l},g)=>{let p=m[g+1]?.j!==d,b=p?d.index:d.index.slice(),w=p?d.positions:d.positions.slice();s.postMessage({id:g,index:b,positions:w,target:Math.max(3,Math.floor(d.before*u)*3),error:l/d.scale,lock:!1},[b.buffer,w.buffer]),p&&(d.index=d.positions=null)})})}var N5=e=>{let o=e.getWorldScale(new X),n=Math.max(o.x,o.y,o.z);return n/Math.min(o.x,o.y,o.z)<1.01?null:o.toArray().map(t=>t/n)};function aA(e){return e.filter(o=>(o.userData.lod?.near||o.geometry.index)?.array&&o.geometry.attributes.position&&!o.geometry.groups.length).map(o=>{let n=o.geometry,t=n.attributes.position.count,r=a=>{let c=new Float32Array(t*a.itemSize);for(let s=0,h=0;s<t;s++)for(let A=0;A<a.itemSize;A++)c[h++]=a.getComponent(s,A);return c};return{o,n:t,index:new Uint32Array((o.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:rA(o),stretch:N5(o),attributes:Object.keys(n.attributes).filter(a=>a!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(a)).map(a=>({name:a,size:n.attributes[a].itemSize,array:r(n.attributes[a])}))}})}function sA(e,o=3e3,n=()=>!1){let t=new Map,r=[];e.traverse(c=>{c.isMesh&&t.set(c.geometry,(t.get(c.geometry)||0)+1)});let a=c=>{for(;c;c=c.parent)if(c.userData.graded)return!0;return!1};return e.traverse(c=>{let s=c.geometry;!c.isMesh||!c.frustumCulled||/grass/.test(c.name)||c.isSkinnedMesh||c.isInstancedMesh||c.isBatchedMesh||s.isInstancedBufferGeometry||Array.isArray(c.material)||!s.index||(c.userData.lod?.near||s.index).count<o*3||s.groups.length||s.morphAttributes.position||s.drawRange.start||s.drawRange.count!==1/0||c.onBeforeRender!==la.prototype.onBeforeRender||t.get(s)>1||s.userData.dynamic||c.userData.dynamic||c.userData.lod?.fine||Object.values(s.attributes).some(h=>h.isInstancedBufferAttribute||h.usage===gi)||a(c)||n(c)||r.push(c)}),r}function i2(e,{workerUrl:o,errors:n=[.003,.006,.01,.02],each:t=()=>{}}){return new Promise((r,a)=>{if(!e.length){r([]);return}let c;try{c=new Worker(o,{type:"module"})}catch(f){a(f);return}let s=[],h=performance.now(),A=0,m=()=>{let{o:f,index:d,positions:u,attributes:l,scale:g,stretch:p}=e[A];c.postMessage({mesh:{index:d,positions:u,attributes:l,scale:g,stretch:p,errors:n,keep:f.userData.keepThin??.5}})};c.onerror=f=>{c.terminate(),a(f.error||new Error(f.message))},c.onmessage=({data:f})=>{let d=e[A],u=d.o.userData.lod||={near:d.o.geometry.index,far:null,on:"near"},l=u.near.count,g=[d.o.name,d.index.length/3,l/3];f.forEach((p,b)=>{p.length>l/1.5||(l=p.length,g.push(l/3),(u.fine||=[]).push({error:n[b],index:new Se(d.n<=65536?new Uint16Array(p):p,1)}))}),s.push(g),t(d),d.index=d.positions=d.attributes=null,++A<e.length?m():(c.terminate(),s.ms=Math.round(performance.now()-h),r(s))},m()})}function H5(e,o){let n=null;e.userData.castIndex=o,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(o)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function Kr({at:e=80,back:o=65}){let n=[],t=new X,r=new X;function a(d){d.geometry.boundingSphere||d.geometry.computeBoundingSphere(),n.push(d)}let c=!1;function s(d){c=!1;for(let u of n){let l=u.userData.lod;if(!l||!l.far)continue;t.copy(u.geometry.boundingSphere.center).applyMatrix4(u.matrixWorld),u.getWorldScale(r);let g=t.distanceTo(d.position)-u.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);l.on==="near"&&g>e?(u.geometry.setIndex(l.far),l.on="far",c=!0):l.on==="far"&&g<o&&(u.geometry.setIndex(l.near),l.on="near",c=!0)}}function h(d){return s(d),c}function A(){for(let d of n){let u=d.userData.lod;u&&u.far&&u.on==="near"&&d.geometry.setIndex(u.far)}}function m(){for(let d of n){let u=d.userData.lod;if(u&&u.far&&u.on==="near"){let l=u.drawn||u.near;d.geometry.index!==l&&d.geometry.setIndex(l)}}}function f(d,u,l=1/3){for(let g of n){let p=g.userData.lod;if(!p.fine)continue;t.copy(g.geometry.boundingSphere.center).applyMatrix4(g.matrixWorld),g.getWorldScale(r);let b=t.distanceTo(d.position)-g.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),w=p.on==="far"?p.far:p.near;for(let{error:x,index:B}of p.fine)B.count<w.count&&b>(p.drawn===B?.9:1)*x*u/l&&(w=B);p.drawn=w,g.geometry.index!==w&&g.geometry.setIndex(w)}}return{add:a,update:h,meshes:n,mirror:A,main:m,eye:f}}var Zn=typeof WebAssembly=="object"&&pc.supported,Yo=Zn?pc:zo;Zn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var jo="v820",bA="v797",w2,G5=new Promise(e=>{w2=e}),tt=new URLSearchParams(location.search).has("dev");tt&&document.body.classList.add("dev");var E2=Promise.resolve(yh).then(xu),He=new URLSearchParams(location.search),Go=matchMedia("(hover: none) and (pointer: coarse)").matches,ft={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=ft;ft.slim=x1;var Me=(()=>{try{return new df({powerPreference:Go?"high-performance":"default",antialias:He.has("aa"),preserveDrawingBuffer:He.has("capture")})}catch(e){throw Vn("This browser could not start WebGL 2 for the island."),e}})();Me.debug.checkShaderErrors=tt;var{WORLD_URL:B2,GLB_URL:I2,GLB_ABS:dA,GLB_BYTES:A2,MEADOW_URL:P5,MEADOW_ABS:b2,MEADOW_SOURCE:CA,MEADOW_REST_URL:O5,MEADOW_REST_ABS:C2}=P1(He,tt,Go&&Zn);window.WORLD_URL=B2;Go&&Xl(Me,4);Tf(Me,{size:Go?512:1024});var sc=Wp({onReport:Eh,onEnd:()=>{un.readyAt||(un.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),d0?1800:300)}}),W5=performance.now(),S2=(async()=>{let e=d0?await Bh(dA,jo,A2):null;return Ti({url:I2,abs:dA,blob:e,size:A2,cache:!B2&&!tt&&!e?"background":!1},(o,n)=>Jt({type:"progress",loaded:o,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),Vn("The island could not load."),null));vm(Me);Me.shadowMap.enabled=!0;Me.shadowMap.type=NA;var $n=!Go&&!He.get("tier")&&!He.has("capture")?await t2({glContext:Me.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,SA=!!($n&&$n.type==="BENCHMARK"&&$n.tier<=1),U5=SA||!Zn;Zn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");$n&&console.info(`gpu: ${$n.gpu||"?"} rank ${$n.tier} (${$n.type})${$n.fps?" (~"+$n.fps+" fps in the table)":""}${SA?" - the light tier":""}`);var M2=!1,hn=gp({renderer:Me,q:He,touchFirst:Go,dev:tt,knobs:ft,mirrorTarget:()=>Xo&&Xo.getRenderTarget(),onDprChange:()=>{M2&&xo.resize()},light:U5,hooks:{samples:e=>{let o=xo.samples;return xo.setSamples(e),o},kuwHalf:e=>{let o=xo.kuwaharaHalf;return xo.setKuwaharaHalf(e),o},bladeNear:e=>{let o=oc.value;return oc.value=e,Bc({near:e,far:zA.value,from:Ai.value.x,to:Ai.value.y,feet:LA.value}),o}}}),Ce=hn.memory,un=hn.TIER;Ce&&Xl(Me,4);window.TIER=un;window.applyDpr=hn.applyDpr;Object.assign(Me.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Me.setDrawingBufferSize(innerWidth,innerHeight,hn.fitDpr(hn.dpr));addEventListener("resize",hn.requestResize);Me.toneMapping=qA;Me.outputColorSpace=Io;document.getElementById("app").appendChild(Me.domElement);var Re=new Aa;He.has("noorder")||R1(qe,Me,Re);var hA=null,no=am(),Q2=e=>{let o=window.HOUSE_WALK;return o?.ajar?o.windows?.glass(e)||null:ci?.from(e.position)?ci:null},q5=jh(Re,cr,ft,Q2,()=>vA,no,e=>ft.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>hA?.from(e.position)?hA:null);Re.background=new at("#8b95ab");Re.fog=new hf("#98a0b2",900,3400);var R2={value:null},ui={value:new X(.84,.242,.485).normalize()},MA={value:1},oa=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+jo)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);return vu(await e.arrayBuffer())}).catch(e=>{throw Vn("The island could not load."),e});hA=cm(oa.island);var ts={...oa.profile,originalGround:oa.ground},ro=a1?s1(oa.island,.02,{trunk:ps}):null,k2=ts.offsets[de.nodes.house],ze={state:"idle",pending:!1,door:null,load:()=>{}},Vt={value:1};for(let e of Object.values(u0.views))for(let o of["eye","target"])e[o][1]+=k2;var ea=[],ic={value:new If().load("./interior-warm.webp?v="+bA)};Ce&&(ic.value.userData.halved=!0);ea.push(ic.value);ic.value.colorSpace=Io;var ss=He.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,V5=!Ce&&(!ss||tt||He.has("capture")),dn=Hf({scene:Re,build:bA,phone:Ce&&!(tt&&He.get("phonesky")==="0"),visibleSun:ui,visibleSunOn:MA,billow:V5,still:ss,halve:e=>{Ce?Di(e,1024):tt&&He.get("sky")==="half"&&Di(e,1024)}});ea.push(dn.panoTex);dn.billowTex&&ea.push(dn.billowTex);R2.value=dn.panoTex;window.SKY=dn;var D2=Fp({canvas:Me.domElement}),{camera:be,controls:QA,heroFov:T2,HORIZON:cc,applyHorizon:di,LOOKAT:RA,setCamMode:z2,restoreHero:kA,restoreDefault:L2}=D2,DA=e=>(...o)=>(wo.release(),e(...o));window.LOOKAT=DA(RA);window.restoreHero=DA(kA);window.restoreDefault=DA(L2);var{COLLIDE:Mn,groundY:_t,registerBox:f2,registerLine:K5,buildGroundGrid:Y5,collideCamera:_2}=mp({camera:be,grid:oa.island}),ec=ym({groundY:_t});window.COLLIDE=Mn;window.groundY=_t;var Jo=pp({camera:be,controls:QA,groundY:_t,locked:()=>ze.pending,canvas:Me.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{wo.holds()||_2(e)},fov0:T2(innerWidth/innerHeight),touchFirst:Go,onHeroKey:()=>{wo.release(),kA()}});D2.bindFly(Jo);var{FLY:yo,MOVE:mA,fly:pA,walk:F2}=Jo;await new Promise(e=>setTimeout(e,0));var $r=_u({scene:Re,camera:be,groundY:_t,still:ss,lightTier:Ce,wind:()=>Kt.gust.value});window.LIFE=$r;await new Promise(e=>setTimeout(e,0));var N2=[],tc=null,iA=(e,...o)=>{tc?tc[e](...o):N2.push([e,o])},j5=()=>import("./songbird-NDLOM654.js").then(async({createSongbird:e})=>{let o=e({scene:Re,camera:be,groundY:_t,obstacles:Mn,still:He.has("capture"),calm:ss&&!He.has("capture"),sunward:ui,visitor:()=>({seated:wo.state==="seated"||Gt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:sc.state==="done"}),hour:()=>os?.dark?1:0});for(let[n,t]of N2)o[n](...t);o.root.visible=o.shade.visible=!1;for(let n of[o.root,o.shade])await Me.compileAsync(n,be,Re);window.SONGBIRD=tc=o}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=mA;var wo=Vp({camera:be,canvas:Me.domElement,FLY:yo,groundY:_t,trunk:()=>Mn.trunk,moving:()=>Jo.KEYS.w||Jo.KEYS.a||Jo.KEYS.s||Jo.KEYS.d||!!(mA.f||mA.r),enabled:()=>sc.state==="done"&&yo.on&&!ze.pending&&!ta.active,lens:(e,o,n)=>{cc.hold=1-e,be.near=1.5+(n-1.5)*Math.min(1,e*2.4),be.fov=yo.fov0+(o-yo.fov0)*e,di()},onChange:e=>{document.body.classList.toggle("seated",e),J5(e)}});tt&&(window.OPENING=sc,window.SEAT=wo);var os=null,u2=null;function J5(e){if(os)return os.sit(e);!e||!ns||(u2||=import("./hours-XEERH7NT.js").then(({createHours:o})=>{let n=[];return Re.traverse(t=>{t.material?.name?.startsWith(de.prefixes.houseWindow)&&t.geometry.attributes.position.count===4&&n.push(t)}),o({renderer:Me,scene:Re,camera:be,sky:dn,sea:Xo,sun:Zr,oilSun:Ct,shadow:dt,post:xo,seat:wo,groundY:_t,panes:n,canvas:Me.domElement,house:()=>window.HOUSE_WALK,warpAt:Do.has("warp")?t=>q2(t,si):null,life:$r,phone:Ce,touch:Go,still:ss})}).then(o=>{os=o,tt&&(window.HOURS=o),o.sit(wo.state==="in"||wo.state==="seated")}).catch(o=>{u2=null,console.warn("the hours did not load",o)}))}var ta=window.BRUSH=Yp({camera:be,FLY:yo,CTL:Jo,HORIZON:cc,applyHorizon:di,doorButton:Qn,dev:tt,world:async()=>{let e=null;return Re.traverse(o=>{o.isMesh&&o.material?.name===de.materials.ground&&(e||=o)}),{renderer:Me,scene:Re,camera:be,post:xo,sky:dn,names:de,home:Re.getObjectByName(de.nodes.house),island:e,ground:ro.uniforms,groundY:_t,crown:await G2,decoder:Yo,sea:Xo,phone:Ce,still:ss,touch:Go,tree:ps,house:window.HOUSE_WALK?{room:window.INTERIOR,walk:window.HOUSE_WALK,bodies:no}:null}}}),cA=null,lA=!1;function X5(){let e=wo.far(be.position);if(cA)return cA.near(e);lA||e>16||!wo.ready()||(lA=!0,import("./bench-prompt-C5BOUKDF.js").then(({createBenchPrompt:o})=>{cA=o({seat:wo,touch:Go,taken:()=>!!Gt?.busy||!!window.HOUSE_WALK?.walking||Qn().asks||!!document.querySelector(".seat-chip.on")})}).catch(()=>{lA=!1}))}var Xa=[],ii=[],vo=[],gA,vA=[],ci=null,O0=null,Ir=Kr({at:38,back:32}),j0=Kr({at:54,back:51}),J0=Kr(Ce?{at:45,back:40}:{at:90,back:80}),Cn=Ce&&Zn&&!He.has("fulldetail")?[]:null,ni=Ce&&Zn&&!He.has("fulldetail"),Jr=!Ce&&Zn&&!(tt&&He.get("mirrorlod")==="0")?[]:null,$5=[.003,.01],xA=Jr?Kr({at:1/0,back:-1/0}):null,TA=Ce&&!He.has("fullmeadow"),Ko=[],Xo=null,ns=null,H2=Ui(2.45,ts),{WIND:Kt,Wind:rs,Grass:$t,Cloth:ut}=Op({islandTop:H2,clothWorkerUrl:new URL("./cloth-worker.js?v="+jo,import.meta.url).href,syncCloth:He.has("syncCloth"),field:Ce?[96,48]:[160,80]}),{Tree:Zt,TREE_VOLUME:W0,LEAF_CUTOUT:d2,BARK_DECL:Z5,BARK_GIRTH:ey,bleedLeafAtlas:ty}=Qp({wind:()=>rs,collide:Mn}),G2=fetch("./crown.bin?v="+jo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),oy=fetch("./tree-foot.bin?v="+jo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),ny={value:new at(.269,.1863,.1262)},h2=null,jn=null,as=hm(Ce?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),zA={value:Ce?.06:.25},Ai={value:new Qe(Ce?6:5,Ce?60:38)},oc={value:Ce?.25:1},P2={value:Ce?2.04:1e3},LA={value:Ce?.26:0};Bc({near:oc.value,far:zA.value,from:Ai.value.x,to:Ai.value.y,feet:LA.value});var lc=g1[Ce?"phone":"desk"],O2={value:new Qe(...lc.bare)},W2={value:new zt(...lc.kin)},ry={value:new Qe(...lc.rise)};Ec(lc.bare);tt&&(window.NEARGRASS={BARE:O2,KIN:W2,setBare:Ec});var X0=Ce?mm({near:.6,far:.3,from:40,to:90}):null,Jn=Ce?Kr({at:80,back:65}):null,yA=Ce?Kr({at:1/0,back:-1/0}):null,ri=null;window.CROWN=jn;var br={level:{value:.02}};Fh(E2,br.level);var si=new ht,Ct=ui,dt={map:{value:null},matrix:{value:new We},size:{value:new Qe(2048,2048)},on:{value:0},lite:{value:Ce&&!He.has("fulldetail")&&!(tt&&He.get("shlite")==="0")?1:0}},U2={value:0},nc={value:1},_A={value:Ce?.35:.25},rc={c:{value:new X},h:{value:new X(1,1,1)}},$a=null,fn={c:{value:new zt(0,0,1,0)},half:{value:new Qe(0,0)},hc:{value:new zt(0,0,1,0)},hh:{value:new Qe(0,0)}};function q2(e,o){let n=[.6436,-.7654],t=[-.7654,-.6436],r=e.x+1.75,a=e.z+4.387,c=r*n[0]+a*n[1],s=r*t[0]+a*t[1],h=o.max.y-o.min.y,A=Math.min(1,Math.max(0,(e.y-o.min.y)/h)),m=(x,B,y)=>{let v=Math.min(1,Math.max(0,(y-x)/(B-x)));return v*v*(3-2*v)},f=c/6.87,d=s/4.63,u=x=>Math.min(1.2,Math.max(-1.2,x)),l=-.16*(1-f*f)*m(.45,1,A)+.045*Math.sin(f*5.1+1.3)*m(.4,.62,A),g=.055*A*(.6+.4*Math.sin(f*2.3+.7))*u(d),p=.04*A*(.6+.4*Math.sin(d*2.9+2.1))*u(f),b=t[0]*g+n[0]*p+.018*Math.sin(e.y*1.7+c*.9)*A,w=t[1]*g+n[1]*p+.018*Math.sin(e.y*1.3+s*1.1)*A;return new X(b,l,w)}var ay={value:yr.points.slice(0,-1).map((e,o)=>new zt(...e,...yr.points[o+1]))},sy=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${zs}
  ${a0}
  vec2 shDab = vec2(0.);
  uniform float uWt;
  uniform float uMirror;
  uniform float uLod, uLodFar, uLodNear, uLodFeet, uWidenMax; uniform vec2 uLodRamp;
  uniform vec4 uKin; uniform vec2 uBare, uRise;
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
  const float ISLAND_TOP = ${H2.toFixed(2)};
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
`,m2=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,iy=`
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
  #endif`,cy=`
  { float near_=1.-smoothstep(24.,58.,length(cameraPosition.xz-vEntryRest)); vDeep=vec3(1.);
  if(near_>0.){ vec2 q=vEntryRest; float hill=sceneTurfHill(q), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vec3(1.),mix(vec3(.38,.51,.58),mix(vec3(.92,.96,.97),vec3(1.10,1.11,1.03),hill),open_),near_${Ce?"*mix(.22,1.,smoothstep(8.,22.,length(cameraPosition.xz-vEntryRest)))":""}); } }`,ly="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Yr(e,o,n=!1,t=[1,1,1],r=!1,a=!1,c=!1,s=null){let[h,A,m]=t.map(f=>f.toFixed(4));e.onBeforeCompile=f=>{(o==="blade"||o==="tree")&&(f.uniforms.uGardenBrush=nn()),f.uniforms.uWt=Kt.t,o==="blade"&&(f.uniforms.uWindMean=Kt.spd,f.uniforms.uGustDir=Kt.gust,f.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+f.vertexShader),o==="tree"&&s&&Object.assign(f.uniforms,s),f.uniforms.uMirror=U2,f.uniforms.uLod=nc,f.uniforms.uLodFar=zA,f.uniforms.uLodNear=oc,f.uniforms.uLodFeet=LA,f.uniforms.uLodRamp=Ai,f.uniforms.uWidenMax=P2,f.uniforms.uBare=O2,f.uniforms.uKin=W2,f.uniforms.uRise=ry,f.uniforms.uMirrorKeep=_A,f.uniforms.uMirrorScale=y1,f.uniforms.uStepC=fn.c,f.uniforms.uStepHalf=fn.half,f.uniforms.uHouseC=fn.hc,f.uniforms.uHouseHalf=fn.hh,ro&&(o==="blade"||o==="petal")&&(Object.assign(f.uniforms,ro.uniforms),f.vertexShader=ir+kn+(o==="blade"?Mi:"")+f.vertexShader,f.fragmentShader=ir+kn+f.fragmentShader),o==="tree"&&(f.vertexShader=f.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),o==="tree"&&n&&(f.vertexShader=ld+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),o==="tree"&&(f.vertexShader=Fu+f.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),o==="blade"&&n&&(f.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+f.vertexShader),o==="petal"&&n&&(f.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+f.vertexShader),o==="petal"&&a&&(f.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+f.fragmentShader.replace("#include <map_fragment>",""),f.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+f.vertexShader,f.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+f.vertexShader),o==="blade"&&r&&(f.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+f.vertexShader),o==="blade"&&a&&c?(f.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+f.vertexShader,f.uniforms.uRootC=rc.c,f.uniforms.uRootH=rc.h,f.vertexShader=f.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):o==="blade"&&a&&(f.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+f.vertexShader),f.uniforms.uGrassLean=$t.uLean,f.uniforms.uGrassFlut=$t.uFlut,f.uniforms.uGrassTex=$t.uTex,f.uniforms.uGrassMin=$t.uMin,f.uniforms.uGrassSize=$t.uSize,f.uniforms.uTrunk=Zt.uTrunk,f.uniforms.uBranch=Zt.uBranch,o==="tree"&&(f.uniforms.uGustDir=Kt.gust),f.uniforms.uTreeBase=Zt.uBase,f.uniforms.uTreeH=Zt.uHeight,f.uniforms.uFlutter=Zt.uFlutter,f.uniforms.uTreeC=Zt.uCentre,f.uniforms.uTreeW=Zt.uWidth,f.uniforms.uLeafScale=as.uniforms.uLeafScale,f.uniforms.uShMatrix=dt.matrix,f.uniforms.uShMap=dt.map,f.uniforms.uShSize=dt.size,f.uniforms.uShOn=dt.on,f.uniforms.uShLite=dt.lite,(o==="blade"||o==="petal")&&(Object.assign(f.uniforms,ec.uniforms),f.vertexShader=`#define HAS_PART
`+I0()+f.vertexShader),o==="blade"&&(f.uniforms.uBladeSun=Ct,f.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+m2+Ls+f.vertexShader,f.fragmentShader=m2+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+f.fragmentShader),o!=="tree"&&(f.uniforms.uRearEntry=ay,f.uniforms.uRearEntryBounds={value:new zt(Math.min(...yr.points.map(d=>d[0]))-.6,Math.min(...yr.points.map(d=>d[1]))-.6,Math.max(...yr.points.map(d=>d[0]))+.6,Math.max(...yr.points.map(d=>d[1]))+.6)},f.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${o==="petal"&&ro?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${o==="petal"?`${q1}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),f.fragmentShader=mo+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${iy}
         diffuseColor.rgb*=vDeep;
         ${ly}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${o==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb, length(cameraPosition.xz - vEntryRest));":""} }`)),f.vertexShader=sy+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        #ifdef ROOT_REL
        float clearance=8.*_root3q.w;
        float hem=min(1.,clearance);
        transformed*=hem;
        #ifdef LOOK_GROUND
        float footSink, bladeWidth;
        float gk = groundBladeScale(_root, length(cameraPosition.xz - _root),footSink,bladeWidth);


        float pasture=.5+.5*sin(.74*_root.x+.48*_root.y)*sin(.58*_root.y-.32*_root.x);
        gk*=.659+.152*pasture;
        bladeWidth*=(.773+.099*pasture);

        { float away_=length(cameraPosition.xz-_root), kin=smoothstep(uKin.z,uKin.w,away_), rise=smoothstep(uRise.x,uRise.y,away_); gk*=mix(uKin.x,1.,rise); bladeWidth*=mix(uKin.y,1.,kin)*mix(1.+.55*kin,1.,rise); }

        if(_root3.y<.135){ float off_=length(cameraPosition.xz-_root); if(off_<16.) bladeWidth*=mix(smoothstep(.02,.30,turfRim(_root,_root3.y,.5)),1.,smoothstep(9.,16.,off_)); }
        transformed *= gk < .02 ? vec3(0.) : vec3(bladeWidth,gk,bladeWidth);
        #endif
        // STATION_ROOT_SCALE
        #ifdef BLADE_NEAR

        vBladeAlong=length(transformed*vec3(${h}, ${A}, ${m}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${A};
        #endif
        transformed += _root3 / vec3(${h}, ${A}, ${m});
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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${h},${A},${m});
                 }
                 dspW+=vec2(cos(seed*6.28),sin(seed*6.28))*.017;


                 float curve = 4.*flex*(1.-flex);
                 dspW *= flex;
                 dspW += vec2(cos(seed*6.28),sin(seed*6.28))*(.009+.013*variation)*curve;
                 #ifdef HAS_FLOWER_ROOT
                 dspW*=flowerWind;
                 #endif
                 #endif
                 transformed.y -= 0.6 * dot(dspW,dspW) / ${A};
                 vec2 dsp = dspW / vec2(${h}, ${m});`:`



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
                 transformed.y-=hf*.72*.78*compressed/${A};
                 hf*=1.-.78*compressed;

                 vec2 homeDelta=wpos.xz-vec2(-1.75014,-4.38657);
                 vec2 homeLocal=vec2(dot(homeDelta,vec2(.6436,-.7654)),dot(homeDelta,vec2(-.7654,-.6436)));
                 vec2 outside=max(abs(homeLocal)-vec2(6.45,4.26),vec2(0.));
                 float foundation=1.-smoothstep(.25,2.4,length(outside));
                 transformed.y-=hf*.72*.43*foundation/${A};
                 hf*=1.-.43*foundation;
                 #endif
                 vBladeH = hf;
                 ${o==="blade"?cy:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${wc[0].toFixed(1)}, ${wc[1].toFixed(1)}, lodDist)), uLod);
                   widest = mix(1.4, uWidenMax, smoothstep(2., 13., lodDist));
                 }



                 float fade=1.-keep, widthShare=keep;
                 if (uMirror > 0.5) {
                   widthShare=min(keep,uMirrorKeep);
                   float farShare=min(uMirrorKeep,.085);
                   keep=min(keep,mix(uMirrorKeep,farShare,smoothstep(2.6,8.,lodDist*uMirrorScale)));
                   fade=widthShare-keep;
                 }
                 if (uMirror < .5) { float come=smoothstep(uBare.x,uBare.y,lodDist)*uLod+1.-uLod; keep*=come; fade=max(fade,1.-come); }
                 if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);


                 float grow = uMirror < .5 || fade>0. ? smoothstep(0., max(.0001,min(fade,${Ce?".36":".18"}*keep)), keep-r1) : 1.;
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
                 if(uMirror<.5) spread*=mix(.45,1.,smoothstep(uBare.x,1.9*uBare.y,lodDist));
                 vec2 fromRoot=(wpos.xz-_root)*(spread*grow-1.);
                 transformed.x += fromRoot.x / ${h};
                 transformed.z += fromRoot.y / ${m};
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${A};
                 vec2 dsp = dspW / vec2(${h}, ${m});`}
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
      }`)},(o==="blade"||o==="petal"&&a)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function Ay(e,o,n){let t=e.geometry,r=t.attributes._height,a=t.attributes.position;if(r&&!t.userData.bladeRestBaked){let s=e.matrixWorld.elements,h=a.count,A=[];for(let g=0;g<8;g++){let p=o[g],b=o[g+1];A.push(p&&b?[p[0],p[1],b[0],b[1]]:[0,0,0,0])}let m=(g,p,b)=>{let w=Math.min(Math.max((b-g)/(p-g),0),1);return w*w*(3-2*w)},f=1/n.y,d=performance.now(),u=a.array,l=r.array;for(let g=0;g<h;g++){let p=u[g*3],b=u[g*3+1],w=u[g*3+2],x=s[0]*p+s[4]*b+s[8]*w+s[12],B=s[2]*p+s[6]*b+s[10]*w+s[14],y=Math.min(Math.max(l[g],0),1),v=1e3;for(let[Q,D,M,L]of A){let N=M-Q,W=L-D,$=Math.min(Math.max(((x-Q)*N+(B-D)*W)/Math.max(N*N+W*W,1e-5),0),1),J=x-(Q+$*N),re=B-(D+$*W);v=Math.min(v,Math.hypot(J,re))}let i=1-m(.3,1.05,v),E=y*.72*.78*i;y*=1-.78*i;let C=x+1.75014,I=B+4.38657,S=C*.6436-I*.7654,R=-C*.7654-I*.6436,T=Math.max(Math.abs(S)-6.45,0),z=Math.max(Math.abs(R)-4.26,0),k=1-m(.25,2.4,Math.hypot(T,z));E+=y*.72*.43*k,y*=1-.43*k,u[g*3+1]=b-E*f,l[g]=y}a.needsUpdate=!0,r.needsUpdate=!0,t.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${h} verts in ${(performance.now()-d).toFixed(0)} ms`)}for(let s of["normal","uv","_flower_flex"])t.attributes[s]&&t.deleteAttribute(s);let c=t.attributes.color;if(c&&c.array instanceof Float32Array){let s=new Uint8Array(c.count*c.itemSize);for(let h=0;h<s.length;h++)s[h]=Math.round(Math.min(Math.max(c.array[h],0),1)*255);t.setAttribute("color",new Se(s,c.itemSize,!0))}}function fy(e){let o=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!o||o.length<2||!n)return[e];let t=e.geometry,r=t.attributes.position,a=n.array,c=new X,s=o.map(A=>{let m=new et;for(let[d,u]of Object.entries(t.attributes))m.setAttribute(d,u);m.setIndex(new Se(a.subarray(A.start,A.start+A.count),1));let f=new ht;if(t.userData.meadowRepack&&A.min&&A.max)f.min.set(...A.min).divide(e.scale),f.max.set(...A.max).divide(e.scale);else for(let d=A.start;d<A.start+A.count;d++)f.expandByPoint(c.fromBufferAttribute(r,a[d]));return m.boundingBox=f,m.boundingSphere=f.getBoundingSphere(new bo),m.userData=t.userData,m});e.geometry=s[0],t.setIndex(null);for(let A of Object.keys(t.attributes))t.deleteAttribute(A);let h=[e];for(let A=1;A<s.length;A++){let m=new _e(s[A],e.material);m.name=e.name+"_c"+A,m.userData=e.userData,m.castShadow=e.castShadow,m.receiveShadow=e.receiveShadow,e.parent.add(m),m.position.copy(e.position),m.quaternion.copy(e.quaternion),m.scale.copy(e.scale),Xa.push(m),h.push(m)}return console.info(`blades: split into ${s.length} frustum-culled chunks`),h}var fi=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Yo.useWorkers?.(fi);var wA=1,uy=()=>{wA++===0&&Yo.useWorkers?.(fi);let e=!0;return()=>{e&&--wA===0&&Yo.useWorkers?.(0),e=!1}},V2=new MessageChannel,K2=[];V2.port1.onmessage=()=>K2.shift()();var Xn=()=>new Promise(e=>{K2.push(e),V2.port2.postMessage(0)}),EA=0,Sn=async e=>{performance.now()-EA<4||(e&&Jt(e),await Xn(),EA=performance.now())},Ge={t0:W5};if(tt){let e=(o,n,t)=>{let r=o[n];r&&(o[n]=function(...a){let c=performance.now();Ge[t+"First"]||(Ge[t+"First"]=c),Ge[t+"N"]=(Ge[t+"N"]||0)+1;let s=r.apply(this,a);return s&&s.then?s.then(h=>(Ge[t+"Last"]=performance.now(),h)):s})};e(Yo,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Za=new Si().setMeshoptDecoder(Yo),li=/island_world_phone/.test(I2)?new Vr().setWorkerLimit(fi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Me):null;li&&(Za.setKTX2Loader(li),li.init());var xt=He.get("fish")!=="0"?cd({scene:Re,time:Kt.t,light:e=>qo(e,Ct,dt,Vt)}):null;xt&&vo.push(xt.group);var BA=[],AA=[],Gt=null,$0=await S2;S2=null;Jt({type:"stage",stage:"decoding"});Ge.fetched=performance.now();var dy=tt&&He.has("meadowrest")&&!CA&&!TA,Y2=()=>Promise.all([Ti({url:P5,abs:b2,cache:"background"},()=>{}),dy?Ti({url:O5,abs:C2,cache:"background"},()=>{}):null]);async function p2([e,o],n){Ge.meadowFetched=performance.now();let t={rest:o,twins:o?0:TA?Gl:65536,workerUrl:new URL("./meadow-worker.js?v="+jo,import.meta.url).href,workers:n},r=CA?Za:new Si().register(a=>t.plugin=new z0(a,t));try{let a=await r.parseAsync(e,"./");return t.plugin&&(Ge.meadowDecode=Math.round(t.plugin.ms)),Ge.meadowParsed=performance.now(),a}finally{t.rest=null}}var U0,es=$0&&Y2();es&&es.catch(()=>{});$0&&Za.parse($0,"./",async e=>{$0=null,Ge.parsed=performance.now(),!CA&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!He.has("interior")&&!navigator.connection?.saveData&&(U0=es.then(i=>p2(i,1)),U0.catch(()=>{}),es=null),await G5,Jt({type:"stage",stage:"building",frac:0}),await Xn();let o=e.scene;e=null,Nu(o,qe,ts);let n=o.getObjectByName(de.nodes.house);n?.updateWorldMatrix(!0,!1);let t=n?.matrixWorld.clone().invert().elements,r={},a=new Map;{let i=[];o.traverse(E=>{E.isMesh&&E.userData.lodOf!==void 0&&i.push(E)});for(let E of i){let C=a.get(E.userData.lodOf)||{};C[E.userData.lodLevel]=E.geometry.index,a.set(E.userData.lodOf,C),E.removeFromParent()}i.length&&console.info(`phone levels: ${a.size} meshes baked in the file - no simplifier`)}let c=i=>{let E=i;for(;E.parent;)E=E.parent;return E},s=async i=>{if(!i.isMesh)return;let E=i.geometry.userData&&i.geometry.userData.quant;if(E&&!i.geometry.userData.dequantized){i.geometry.userData.dequantized=!0;let ee=performance.now();for(let[G,V]of Object.entries(E)){let P=performance.now(),F=G==="POSITION"?"position":G==="TEXCOORD_0"?"uv":G.startsWith("TEXCOORD_")?"uv"+G.slice(9):G.toLowerCase(),_=i.geometry.attributes[F];if(!_)continue;let U=_.isInterleavedBufferAttribute?_.data.array:_.array;if(!(U instanceof Int16Array))continue;let ne=_.itemSize,se=_.count,te=new Float32Array(se*ne),ce=_.isInterleavedBufferAttribute?_.data.stride:ne,le=_.isInterleavedBufferAttribute?_.offset:0,pe=V.c,ge=V.h.map(ve=>ve/32767);for(let ve=0;ve<se;ve+=16384){ve&&await Sn();let we=Math.min(se,ve+16384);for(let xe=ve,Pe=le+ve*ce;xe<we;xe++,Pe+=ce)for(let Ve=0;Ve<ne;Ve++){let Le=U[Pe+Ve];te[xe*ne+Ve]=pe[Ve]+ge[Ve]*(Le<-32767?-32767:Le)}}i.geometry.setAttribute(F,new Se(te,ne)),tt&&(Ge.dequantDetail=Ge.dequantDetail||[]).push([i.name,G,+(performance.now()-P).toFixed(1),_.isInterleavedBufferAttribute?"IL":"BA"])}let O=i.material?.name;if(O===de.materials.houseRoofBoards&&gd(i.geometry.attributes.position),O===de.materials.houseRoofBoards&&(eh(i.geometry),Zd(i.geometry)),(O===de.materials.houseRoofBoards||O===de.materials.houseRoofEdgeTrim||O?.startsWith(de.prefixes.housePlaster))&&$d(i.geometry.attributes.position),O?.startsWith(de.prefixes.housePlaster)){let G=xh(i.geometry);tt&&G&&(Ge.posts=G),vh(i.geometry,Se)}let Y=performance.now();i.geometry.boundingBox=null,i.geometry.boundingSphere=null,i.geometry.attributes._tree_id||i.geometry.computeBoundingSphere(),tt&&(Ge.dequant=Ge.dequant||[]).push([i.name,Math.round(performance.now()-ee),"sphere",Math.round(performance.now()-Y)])}if(i.material?.name?.endsWith(de.substrings.oil)){if(!jn){i.visible=!1;return}i.geometry=i.material.name.includes(de.substrings.leaf)?jn.leaf:jn.wood;for(let ee=i;ee&&ee!==o;ee=ee.parent)ee.position.set(0,0,0),ee.quaternion.identity(),ee.scale.set(1,1,1),ee.updateMatrix();i.updateWorldMatrix(!0,!1)}if(i.name.includes(de.substrings.clothes)){let ee=i.geometry.attributes.normal;if(ee&&!(ee.array instanceof Float32Array)){let O=new Float32Array(ee.count*3);for(let Y=0;Y<ee.count;Y++)for(let G=0;G<3;G++)O[Y*3+G]=ee.getComponent(Y,G);i.geometry.setAttribute("normal",new Se(O,3))}}if(i.name.includes(de.substrings.bench)){i.position.set(26.8,i.position.y,-2.3),i.updateWorldMatrix(!0,!1),i.geometry.dispose();let ee=i.matrixWorld.elements,O=i.scale;i.geometry=ud(O,Ce,(Y,G)=>_t(ee[0]*Y/O.x+ee[8]*G/O.z+ee[12],ee[2]*Y/O.x+ee[10]*G/O.z+ee[14])-ee[13])}i.name.includes(de.substrings.clothes)&&qh(i,_t),i.material?.name===de.materials.pier&&(i.geometry.dispose(),i.geometry=Wh(Ce)),i.material?.name===de.materials.boat&&(i.geometry.dispose(),i.geometry=Lh(Ce));let C=i.material,I=C&&(C.emissiveMap||C.map)||null;I&&(I.colorSpace=Io,i.userData.uniformPlaster=!!C?.name?.startsWith(de.prefixes.housePlaster),C?.name?.startsWith(de.prefixes.housePart)&&(I.anisotropy=Math.min(8,Me.capabilities.getMaxAnisotropy()))),Do.has("warp")&&C?.name?.startsWith(de.prefixes.housePart)&&(i.userData.houseWarp=!0,i.updateWorldMatrix(!0,!1),i.geometry.boundingBox||i.geometry.computeBoundingBox(),si.union(i.geometry.boundingBox.clone().applyMatrix4(i.matrixWorld))),i.geometry.attributes.color_1&&(i.geometry.setAttribute("color",i.geometry.attributes.color_1),i.geometry.deleteAttribute("color_1"));let S=!!i.geometry.attributes.color,R=!!C?.name?.includes(de.substrings.bark),T=!!C?.name?.includes(de.substrings.leaf),z=!!C?.name?.endsWith(de.substrings.oil)&&(R||T);z&&T&&(I=Hu());let k=Object.keys(de.pictures).find(ee=>I?.name===de.pictures[ee]);k&&(I=Pu(k),I.anisotropy=Math.min(8,Me.capabilities.getMaxAnisotropy()));let Q=T,D=!Q&&C&&C.name&&C.name.includes(de.substrings.petal);if(i.name===de.nodes.water){ns=Ip({renderer:Me,camera:be,scene:Re,memoryTier:Ce,time:Kt.t,shadow:dt,boatWaterline:E2,sun:Ct,dev:tt&&He.get("wdev")?He.get("wdev").split(","):[],ground:ro,mirror:{MIRROR:U2,MIRROR_KEEP:_A,LOD:nc,knobs:ft,applyBladeLod:Ic,skip:Ko,leaf:as,holdFrame:()=>(IA&1)===1,lods:Jn||xA}}),Xo=ns.mesh,$r.setRipples(ns.ripples),i.visible=!1,i.userData.replaced=!0;return}let M=new Qt({map:I,vertexColors:Q||R?S:S&&!I,side:rt,fog:!0});M.name=C?.name||"",C?.name===de.materials.pier&&Uh(M,br.level),C?.userData.tint&&M.color.setRGB(...C.userData.tint);let L=C?.name===de.materials.housePaintRetint||C?.name===de.materials.houseRearDoor;if((L||C?.name?.startsWith(de.prefixes.houseWindow)&&i.geometry.attributes.position.count===4)&&(i.geometry.boundingBox||i.geometry.computeBoundingBox(),Ed(i.geometry.boundingBox,L)),(C?.name===de.materials.boat||C?.name===de.materials.rope)&&Hh(M,i,C.name===de.materials.rope),!I&&!S&&C&&M.color.copy(C.emissive&&C.emissive.getHex()?C.emissive:C.color),(D||Q)&&(i.renderOrder=1),Q&&(i.userData.treeCards=!0),R&&(i.userData.treeBark=!0),Q&&(M.alphaTest=.5,M.transparent=!1,I||console.warn("tree cards: no atlas texture in the GLB")),C?.name?.startsWith(de.prefixes.houseWindow)){i.geometry.boundingBox||i.geometry.computeBoundingBox();let ee=fu(i.geometry.boundingBox);i.geometry.attributes.position.count>4&&(M.polygonOffset=!0,M.polygonOffsetFactor=1,M.polygonOffsetUnits=0,i.renderOrder=.5),M.onBeforeCompile=O=>{O.uniforms.uWindowSky=R2,O.uniforms.uSkyShift=dn.shift,O.uniforms.uSkyNear=dn.near,O.uniforms.uVisibleSun=ui,O.uniforms.uVisibleSunOn=MA;let Y=u0.materials[C.name]||{reflection:1,blur:1};O.uniforms.uGlazing={value:new Qe(Y.reflection,Y.blur)},O.uniforms.uRoomPaint=ic,O.uniforms.uDrape={value:ee},O.uniforms.uRoomSettings={value:new Qe(Y.interior||0,Y.roomVariation||0)},O.uniforms.uBlindOpening={value:Y.blindOpening||0},O.uniforms.uFrontDaylight={value:Y.frontDaylight||0},O.uniforms.uRoomSun=Ct,O.uniforms.uFrontGlazing={value:Y.frontGlazing||0},O.uniforms.uSideCurtains={value:Y.sideCurtains||0},O.uniforms.uGlazingLift={value:Y.lift||0},O.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+O.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),O.fragmentShader=_f+Ff+Nf+du+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+O.fragmentShader.replace("#include <opaque_fragment>",`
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
          ${Do.has("house")?`{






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
            ${uu}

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
          #include <opaque_fragment>`)},M.customProgramCacheKey=()=>"painted-window-glass-v368b"}i.userData.uniformPlaster&&Jd(M,qe,vl,Ct,dt,mo,Vt);let N=!!C?.name?.startsWith(de.prefixes.houseChimney),W=!!C?.name?.startsWith(de.prefixes.houseFlashing);N&&(i.geometry.dispose(),i.geometry=Rd(Ce)),(N||W)&&Td(M,qe,Ct,dt,mo,Vt,W);let $=i.name.includes(de.substrings.bench);$&&hd(M,Ct,dt,mo,Vt);let J=!!C?.name?.startsWith(de.prefixes.houseGarden);if(J&&o0(M,Ct,dt,mo,Vt,null,C.name===de.materials.doorStep),C?.name?.startsWith(de.materials.houseSillFlowers)&&(i.visible=!1,i.userData.replaced=!0),i.material=M,i.userData.basic=M,i.userData.oilTree=z,i.userData.keepPainted=J||$||N||W||i.userData.uniformPlaster||S&&!I||D||!z&&(R||T),Xa.push(i),Nd(i.name,C?.name)){if(i.castShadow=!(Ce&&(R||i.name.includes(de.substrings.clothes))),i.receiveShadow=!0,Ce&&(R||i.name.includes(de.substrings.clothes))&&Ko.push(i),Ce&&R&&(i.userData.lightenRatio=.1,i.userData.lightenError=.06),Ce&&i.name.includes(de.substrings.clothes)&&(i.userData.lightenRatio=.3),i.name.includes(de.substrings.house)?(f2(i,Mn.pad,"house"),wo.addOccluder(i)):i.name.includes(de.substrings.bench)&&f2(i,1.9),i.name.includes(de.substrings.bench)){let ee=new X(1,0,0).transformDirection(i.matrixWorld),O=new X(0,0,1).transformDirection(i.matrixWorld),Y=i.geometry.boundingBox.getCenter(new X).applyMatrix4(i.matrixWorld),G=i.geometry.attributes.position,V=new X,P=-1e9;for(let _=0;_<G.count;_++)P=Math.max(P,V.fromBufferAttribute(G,_).applyMatrix4(i.matrixWorld).y);let F=new Map;for(let _=0;_<G.count;_++){if(V.fromBufferAttribute(G,_).applyMatrix4(i.matrixWorld),V.y<P-.12)continue;let U=V.clone().sub(Y).dot(ee),ne=Math.round(U/.05),se=F.get(ne);(!se||V.y>se.y)&&F.set(ne,{a:ne*.05,y:V.y,f:V.clone().sub(Y).dot(O)})}iA("setPerch",{c:Y,along:ee,front:O,bins:[...F.values()].sort((_,U)=>_.a-U.a)})}else i.name.includes(de.substrings.clothes)&&K5(i,1.8);i.name.includes(de.substrings.bench)&&wo.addBench(i)}else i.receiveShadow=!0;if(z&&T&&(i.receiveShadow=!0),i.name===de.nodes.meadow||i.parent?.name===de.nodes.meadow){let ot=function(fe,Ue){let H=1/0,K=1/0,ae=1/0,ue=-1/0,Ae=-1/0,Be=-1/0;for(let ye=fe*3;ye<Ue*3;ye+=3){let Te=j[ye],Ze=j[ye+1],gt=j[ye+2];H=Math.min(H,Te),K=Math.min(K,Ze),ae=Math.min(ae,gt),ue=Math.max(ue,Te),Ae=Math.max(Ae,Ze),Be=Math.max(Be,gt)}return{min:[H,K,ae],max:[ue,Ae,Be]}},ee=c(i).getObjectByName(de.nodes.meadowTable),O=ee&&(ee.geometry||ee.children[0]?.geometry);if(!O){console.warn("meadow repack: no WEB_meadow_table");return}let Y=i.geometry,G=Y.userData||{};Jt({type:"stage",stage:"expanding"});let V=G.patterns||[],P={root:O.attributes.position,col:O.attributes.color||null,ph:O.attributes._phase,cnt:O.attributes._count,pat:O.attributes._pattern},F=!!Y.attributes.color,_=P.root.count,U=Y.attributes.position.count,ne=performance.now();ee.updateWorldMatrix(!0,!1);let se=(ee.geometry?ee:ee.children[0]).matrixWorld,te=new X,ce=Uint16Array.from({length:_},(fe,Ue)=>P.pat.getX(Ue)),le=V.map(fe=>fe.join()===Ri),pe=V.map(fe=>fe.length/3),ge=V.map(fe=>fe.join()===Ri?v1:fe),ve=d1(Y,i.scale,t,ro,xt?.footprint),we=TA,{fileStart:xe,bph:Pe,capacity:Ve}=await Vm(P.cnt,P.ph,we,Sn),Le=new Int16Array(Ve*4),Dt=F?null:new Uint8Array(Ve*3),co=new Uint16Array(Ve),Et=0,Ee=V.map(fe=>Cm(Math.max(...fe)+1,fe,Ri)),Ke=[],Je=[],Ye=new Uint32Array(_+1),j=new Float32Array(_*3);for(let fe=0;fe<_;fe++){(fe&16383)===0&&fe&&await Sn({type:"stage",stage:"expanding",frac:.6*fe/_});let Ue=Math.round(P.root.getX(fe)*32767),H=Math.round(P.root.getY(fe)*32767),K=Math.round(P.root.getZ(fe)*32767);te.set(Ue,H,K).divideScalar(32767).applyMatrix4(se),j[fe*3]=te.x,j[fe*3+1]=te.y,j[fe*3+2]=te.z;let ae=xe[fe+1]-xe[fe],ue=Pe[fe];if(Ye[fe]=Et,Pe[fe]=ue===65535?0:ue,we&&Pe[fe]>=Gl)continue;let Ae=ve(te.x,te.y,te.z,xe[fe],ae,Pe[fe]/65535),Be=Ae?ae:we?0:ae&1;if(!Be)continue;let ye=Ae?f1(te.x,te.y,te.z,t,_t,Y.attributes.position,xe[fe],i.scale):0;Ae&&!Ee[ce[fe]]&&(ye-=Mm(Y.attributes.position,xe[fe],ae,te.y+ye-_t(te.x,te.z),i.scale.y));let Te=H+Math.round(ye*(32767/se.elements[5]));Ae&&Ee[ce[fe]]&&(Ke.push(Et),Je.push(ae),Sm(Y.attributes.position,xe[fe],ae,te.y,_t(te.x,te.z),i.scale));let Ze=bm(Ae,ae===8&&le[ce[fe]]);for(let gt=0;gt<Be;gt++){let Xe=(Et+gt)*4;Le[Xe]=Ue,Le[Xe+1]=Te,Le[Xe+2]=K,Le[Xe+3]=Ze,co[Et+gt]=ue}if(Dt){let gt=Math.round(P.col.getX(fe)*255),Xe=Math.round(P.col.getY(fe)*255),$o=Math.round(P.col.getZ(fe)*255);for(let Pt=0;Pt<Be;Pt++)Dt[(Et+Pt)*3]=gt,Dt[(Et+Pt)*3+1]=Xe,Dt[(Et+Pt)*3+2]=$o}Et+=Be}Ye[_]=Et,xe[_]!==U&&console.warn("meadow repack: vertex count mismatch",xe[_],U);let me=fe=>Ye[fe+1]>Ye[fe]&&Le[Ye[fe]*4+3]!==0;{let fe=new X,Ue=new Yt,H=new X;se.decompose(fe,Ue,H),Math.abs(Ue.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),rc.c.value.copy(fe),rc.h.value.copy(H)}Y.attributes._height&&!Y.attributes._height4&&(Y.setAttribute("_height4",Y.attributes._height),Y.deleteAttribute("_height"));let Ie={},Fe=fe=>{let Ue=fe.isInterleavedBufferAttribute?fe.data.array:fe.array,H=fe.itemSize,K=fe.isInterleavedBufferAttribute?fe.data.stride:H,ae=fe.isInterleavedBufferAttribute?fe.offset:0,ue=new Ue.constructor(Et*H);for(let Ae=0;Ae<_;Ae++){let Be=Ye[Ae+1]-Ye[Ae];if(!Be)continue;let ye=Ye[Ae]*H,Te=xe[Ae]*K+ae;for(let Ze=0;Ze<Be;Ze++,ye+=H,Te+=K)for(let gt=0;gt<H;gt++)ue[ye+gt]=Ue[Te+gt]}return new Se(ue,H,fe.normalized)},De=await Km(Y.attributes,Ye,xe,Sn,!we);if(De){Ie.position=De.position,Qm(De.position.array,Ke,Je);for(let fe=0;fe<_;fe+=32768)Rm(De.position.array,Le,Ye[fe],Ye[Math.min(_,fe+32768)]),await Sn()}else for(let[fe,Ue]of Object.entries(Y.attributes))Ie[fe]=Et<U?Fe(Ue):Ue;we&&await Sn(),Ie._root3q=new Se(Le.subarray(0,Et*4),4,!0),Ie._phase=new Se(co.subarray(0,Et),1,!0),Dt&&(Ie.color=new Se(Dt.subarray(0,Et*3),3,!0));let yt=(fe,Ue,H)=>fe.isInterleavedBufferAttribute?new ds(fe.data,fe.itemSize,fe.offset+Ue*fe.data.stride,fe.normalized):new Se(fe.array.subarray(Ue*fe.itemSize,H*fe.itemSize),fe.itemSize,fe.normalized),ct=O.userData||{},Ft=Vh(Ie,Ye,i.scale,se,P2.value,ft),At=ct.bladeChunks&&ct.bladeChunks.length?ct.bladeChunks:[{bladeStart:0,bladeCount:_}],Bt=[];for(let fe=0;fe<At.length;fe++){let Ue=At[fe],H=Ue.bladeStart+Ue.bladeCount,{min:K,max:ae}=ot(Ue.bladeStart,H),ue=Ue.max?[0,1,2].map(Te=>Math.max(Ue.max[Te]-ae[Te],K[Te]-Ue.min[Te],0)):[1,1,1],Ae=Math.ceil(Ue.bladeCount/4),Be=we?Ye:xe,ye=Ue.bladeStart;for(;ye<H;){let Te=ye,Ze=0;for(;Te<H&&Te-ye<Ae;){let nt=Be[Te+1]-Be[Te];if(Ze+nt>65535)break;Ze+=nt,Te++}Te===ye&&(Te=ye+1);let gt=1048576,Xe=Ft(ye,Te),{tileOf:$o}=Xe,Pt=new Float64Array(Te-ye),Eo=0,is=0,hi=0;for(let nt=ye;nt<Te;nt++)me(nt)&&(Pt[Eo++]=($o[nt-ye]*65536+Pe[nt])*gt+(nt-ye),is+=pe[ce[nt]]||0,hi+=ge[ce[nt]]?.length||0);Pt.subarray(0,Eo).sort();let Zo=new Uint16Array(is*3+hi),Oe=new Float32Array(Eo),It=new Uint32Array(Eo),to=new Uint32Array(Eo),Ht=is*3,Tt=Ye[ye],mn=Ye[Te],Qo=0,pn=0,na=Ht;Xe.first=new Uint32Array(Xe.groups[0].length+1).fill(Eo),delete Xe.tileOf;for(let nt=0;nt<Eo;nt++){let lo=ye+Pt[nt]%gt,er=Pe[lo];for(;pn<=$o[lo-ye];)Xe.first[pn++]=nt;let ra=V[ce[lo]],cs=Ye[lo]-Tt;for(let en=0;en<ra.length;en++)Zo[Qo++]=cs+ra[en];Oe[nt]=Math.fround(er/65535),It[nt]=Qo;let aa=ge[ce[lo]];for(let en=0;en<aa.length;en++)Zo[na++]=cs+aa[en];to[nt]=na}let{min:mi,max:gn}=ot(ye,Te);for(let nt=0;nt<3;nt++)mi[nt]-=ue[nt],gn[nt]+=ue[nt];Bt.push({vA:Tt,vB:mn,index:Zo,min:mi,max:gn,lodR1:Oe,lodEnd:It,slimEnd:to,whole:Ht,cells:Xe}),ye=Te}await Sn({type:"stage",stage:"expanding",frac:.6+.4*(fe+1)/At.length})}ee.removeFromParent(),O.dispose(),Ge.meadow=performance.now(),console.info(`meadow repack: ${_} blades, ${Et+" of "+U+(we?" verts (phone: half the blades)":" verts")}, ${V.length} patterns, ${Bt.length} sub-chunks (uint16) expanded in ${(performance.now()-ne).toFixed(0)} ms`),i.updateWorldMatrix(!0,!1);let Nt=new X;i.matrixWorld.decompose(new X,new Yt,Nt),M.vertexColors=!0,M.needsUpdate=!0,Yr(M,"blade",!0,Nt.toArray(),!0,!0,!0);let eo=[];Bt.forEach((fe,Ue)=>{let H=new et;for(let[ue,Ae]of Object.entries(Ie))H.setAttribute(ue,yt(Ae,fe.vA,fe.vB));De&&De.paint(H,fe.vA,fe.vB),H.setIndex(new Se(fe.index,1)),fe.index=null;let K=new ht;K.min.set(...fe.min).divide(i.scale),K.max.set(...fe.max).divide(i.scale),H.boundingBox=K,H.boundingSphere=K.getBoundingSphere(new bo),H.userData=Y.userData;let ae;Ue===0?(ae=i,i.geometry=H):(ae=new _e(H,i.material),ae.name=i.name+"_c"+Ue,ae.userData=i.userData,ae.castShadow=i.castShadow,ae.receiveShadow=i.receiveShadow,i.parent.add(ae),ae.position.copy(i.position),ae.quaternion.copy(i.quaternion),ae.scale.copy(i.scale),Xa.push(ae)),eo.push(ae),cr.push({mesh:ae,c:fe})}),Y.dispose(),console.info(`blades: ${eo.length} frustum-culled sub-chunks`),i.userData.keepPainted=!0,i.userData.shadowRole={material:C?.name,cast:!1,receive:!0,response:"meadow"};return}if(i.name===de.nodes.meadowTable||i.parent?.name===de.nodes.meadowTable){i.visible=!1;return}let re=(C?.name||"").startsWith(de.prefixes.housePart);if(S&&!I&&!J&&!re){i.updateWorldMatrix(!0,!1);let ee=new X;i.matrixWorld.decompose(new X,new Yt,ee),Ay(i,yr.points,ee),Yr(M,"blade",!!i.geometry.attributes._height,ee.toArray(),!!i.geometry.attributes._phase,!!i.geometry.attributes._root),i.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),fy(i),i.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(D){i.updateWorldMatrix(!0,!1);let ee=new X;i.matrixWorld.decompose(new X,new Yt,ee);let O=await U1(i,Sn);if(O){if(M.map=null,M.transparent=!1,Yr(M,"petal",!0,ee.toArray(),!1,!0),X0){let G=i.geometry.attributes._flower_root;X0.attach(i,V=>{let P=Math.sin(G.getX(V)*12.9898+G.getZ(V)*78.233)*43758.5453;return P-Math.floor(P)})}i.castShadow=!1;let Y=W1(i,O,!!X0);Y&&(ii.push(Y),Xa.push(...Y.meshes)),Ce&&Ko.push(i,...Y?.meshes||[])}else M.alphaTest=.5,M.forceSinglePass=!0}else if(i.parent&&i.parent.name===de.nodes.island&&I&&!D){if(ro){let ee=h1(i,t,oa.island,br.level.value);qo(ee.material,Ct,dt,Vt,{leafy:!0,low:!0}),Re.add(ee),vo.push(ee)}xt&&xt.sampleGround(i),Mn.grid||setTimeout(()=>{Mn.grid||Y5(i)},1500)}else if(i.name===de.nodes.tree||R){Zt.init(jn.box),BA.push(i),Mn.trunk={x:ps[0]+.2,z:ps[2]+.03,r:2.1,top:Zt.base+.55*Zt.height};let ee=gc(i.geometry);Yr(M,"tree",!1,[1,1,1],!1,!1,!1,ee);let O=new us({depthPacking:As,side:rt});Yr(O,"tree",!1,[1,1,1],!1,!1,!1,ee),O.customProgramCacheKey=()=>"wood-depth-v755";{let Y=M.onBeforeCompile;M.onBeforeCompile=G=>{Y(G),G.uniforms.uBarkFlat=ny,G.vertexShader=Z5+G.vertexShader.replace("#include <project_vertex>",ey+"#include <project_vertex>"),G.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+G.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}i.customDepthMaterial=O}else if(Q){BA.push(i);let ee=gc(i.geometry);Yr(M,"tree",ms(i.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,ee),z&&T&&ty(I);let O=M.onBeforeCompile;if(M.onBeforeCompile=Y=>{if(O&&O(Y),z){Y.uniforms.uOilSun=Ct,Y.uniforms.uOilLive=Vt,Y.uniforms.uCanopyC=W0.centers,Y.uniforms.uCanopyR=W0.radii,Y.uniforms.uCanopyRight=W0.right,Y.uniforms.uCanopyDepth=W0.depth;let G=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,V=Ce?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",P=`uniform vec3 uOilSun; uniform float uOilLive;
`+(V&&V+G+Ls),F=ms(i.geometry,"_leaf_seed");Y.vertexShader=P+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
`+Y.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${ms(i.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${F?"_leaf_seed":"0.5"};
             vClump = treeRow(4).w;
             vCrest = treeGust(_leaf_pivot,0.);
             ${V&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),Y.fragmentShader=mo+(V&&V+`varying float vShade;
`||G)+Ou+`const float NEAR_LEVEL=${(Ce?Gc.phone:Gc.full).toFixed(3)}; uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
            `+Y.fragmentShader.replace("#include <map_fragment>",d2).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));
              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));

              float plate=smoothstep(30.,75.,length(cameraPosition-vOilPosition));
              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              bool counts=plate<1.||against>0.;



              ${V?"float shell=vCanopy.x;":"float shell=1.; if(counts)shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);
              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition)), nearLeaf=1.-group;
              float own=1.; ${V?"own=vShade;":"if(counts)own=meadowShadowFast();"}
              float skyFace=smoothstep(-.57,.63,vOilNormal.y);
              float spray=.5+.5*sin(dot(vLeafRest,vec3(2.17,3.11,2.81))+1.6*r1);
              float brush=clamp(dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))/.216,.64,1.27);
              vec2 xy=vec2(vLeafRest.x+.48*vLeafRest.z,vLeafRest.y-.31*vLeafRest.z);
              vec4 paint=texture2D(uGardenBrush,xy*.34);
              float fine=0., under=0.;
              if(nearLeaf>0.){
                float facing=clamp(dot(normalize(vOilNormal),leafKey)*.5+.5,0.,1.);

                vec3 side=normalize(cross(sunDir,vec3(0.,1.,0.)));
                float fleck=smoothstep(.60,.74,texture2D(uGardenBrush,vec2(dot(vOilPosition,side),dot(vOilPosition,cross(side,sunDir)))*.47+vec2(.05,.03)*vCrest).r+.10*(r1-.5))*smoothstep(.10,.55,shell);
                fine=nearLeaf*(.44*(facing-.5)+.22*(shell-.5)+.18*(spray-.5)+.20*(skyFace-.5)-.15*(1.-own)+.22*(paint.r-.5)+.26*(r1-.5)+.16*fleck+.13*smoothstep(.20,.62,through.y)+NEAR_LEVEL);
                under=nearLeaf*smoothstep(.02,.50,dot(normalize(vOilNormal),through));
              }
              vec3 col=paintedCrown(vLeafRest,vSunSide,vClump,r2,fine);
              float value=smoothstep(.03,.62,sqrt(dot(col,vec3(.2126,.7152,.0722))));
              if(nearLeaf>0.){
                col*=1.+nearLeaf*(.17*(r2-.5)+.24*(paint.g-.5));

                col=mix(col,mix(vec3(.030,.052,.010),vec3(.345,.372,.044),smoothstep(.25,.85,value))*(.80+.36*r2),under*smoothstep(.10,.50,value)*.45);

                float skin=${V?"vCanopy.z":"canopySkin(vOilPosition)"}, shaded=1.-smoothstep(.30,.75,value);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.003,.007,.004);
              }

              if(vCrest>0.){
                float shown=smoothstep(.02,.34,dot(col,vec3(.2126,.7152,.0722)));
                col=mix(col,mix(vec3(.082,.142,.076),vec3(.400,.470,.215),shown),.62*vCrest*smoothstep(.55,.92,fract(vLeafSeed*61.7))*(1.-.45*plate));
                col*=1.+.24*vCrest*shown;
              }


              if(against>0.){
                float thin=${V?"vCanopy.y":"crownThin(vOilPosition,through)"};
                thin=clamp(smoothstep(-.10,1.02,thin)+.30*(spray-.5)+.42*(paint.r-.5)+.30*(r2-.5)+.36*vClump,0.,1.);
                vec3 glow=mix(vec3(.040,.098,.030),vec3(.125,.205,.034),smoothstep(.12,.56,thin)); glow=mix(glow,vec3(.262,.345,.046),smoothstep(.50,.98,thin))*(.58+.36*r1+.50*skyFace);
                col=mix(col,max(col,glow),against*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
              }


              float edge=1.-smoothstep(.48,.91,diffuseColor.a);
              outgoingLight=col*mix(mix(brush,1.,.58*edge),1.,.55*group);
              #include <opaque_fragment>`)}Y.fragmentShader=Y.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},z){let Y=new us({depthPacking:As,map:I,alphaTest:.5,side:rt});Yr(Y,"tree",ms(i.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,ee);let G=Y.onBeforeCompile;Y.onBeforeCompile=V=>{G(V),V.fragmentShader=V.fragmentShader.replace("#include <map_fragment>",d2)},Y.customProgramCacheKey=()=>"leaf-depth-v223-"+i.name,i.customDepthMaterial=Y}M.customProgramCacheKey=()=>"treecards-"+i.name,console.log(`tree cards: ${i.geometry.attributes.position.count} verts, tint ${S?"COLOR_0":"none"}, canopy ${Zt.height.toFixed(1)} m x ${Zt.uWidth.value.toFixed(1)} m`)}else i.name.includes(de.substrings.clothes)&&(i.userData.shadowDynamic=!0,tu(M),ut.pending=i);let q=S&&!I&&!J&&!(C?.name||"").startsWith(de.prefixes.housePart)||D,Z=i.userData.uniformPlaster||N||W||$||J||Q||q;Z||qo(M,Ct,dt,Vt,{wind:i.name===de.nodes.tree||R,turf:i.parent?.name===de.nodes.island,glass:!!C?.name?.startsWith(de.prefixes.houseWindow),roof:C?.name===de.materials.roofPaint1||C?.name===de.materials.roofPaint2,bark:R,soft:i.name.includes(de.substrings.clothes),stiff:Ce&&i.name.includes(de.substrings.clothes),skim:C?.name===de.materials.boat||C?.name===de.materials.pier,trim:C?.name===de.materials.houseRoofEdgeTrim,houseCentre:new X(...vl.center),ground:i.parent?.name===de.nodes.island?ro:null,bank:{level:br.level,time:Kt.t}}),i.userData.keepPainted=!0,i.userData.shadowRole={material:C?.name,cast:i.castShadow,receive:i.receiveShadow,response:Q?"translucent canopy":q?"meadow":Z?"authored sun/fill":"shared sun/fill"};let oe=i.geometry.userData.lod&&a.get(i.geometry.userData.lod.id),ie=i.userData.uniformPlaster?"walls":C?.name===de.materials.roofPaint1?"roof":null;if(ie){r[ie]=i;let ee=i.geometry.attributes.position;for(let O of new Set([i.geometry.index,oe?.near,oe?.far]))O?.array&&M1(O.array,Y=>ee.getZ(Y)+3.52)}S1(r.roof,r.walls),C?.name===de.materials.ground&&M.side===rt&&(M.side=GA,M.shadowSide=rt,Q1(i,M,qe)),oe&&Jn?oe.near?i.userData.lodPending={near:oe.near,far:oe.far||null}:oe.far&&(i.userData.lod={near:i.geometry.index,far:oe.far,on:"near"},Jn.add(i)):Cn&&!oe&&!q&&!Q&&!D&&i.geometry.index&&i.geometry.index.count>=nA*3&&Cn.push(i),Jr&&!q&&!Q&&!D&&i.geometry.index&&i.geometry.index.count>=nA*3&&Jr.push(i)},h=await G2;h&&await Yo.ready,jn=h&&Xf(Jf(Yo,h),{keep:Ce?as.keep:1,phone:Ce});let A=[];o.traverse(i=>{i.isMesh&&A.push(i)});let m=[],f=performance.now();for(let i=0;i<A.length;i++){let E=A[i];performance.now()-f>4&&(Jt({type:"stage",stage:"building",frac:i/A.length}),await Xn(),f=performance.now()),EA=performance.now();let C=performance.now();await s(E),tt&&m.push([E.name,Math.round(performance.now()-C)])}tt&&(Ge.visits=m.sort((i,E)=>E[1]-i[1]).slice(0,8)),Ge.visited=performance.now(),Re.add(o),vo.push(o),ze.doors=(()=>{let i=o.getObjectByName(de.nodes.house);return i?nr.map(E=>i.localToWorld(new X(...E.at))):[]})(),n&&(ze.view=Kp(n,wt)),ze.door=ze.doors[0]||null;{let i=o.getObjectByName(de.nodes.house);if(i){i.updateWorldMatrix(!0,!1);let E=i.matrixWorld.clone().invert(),C=new X;$r.setKeepOut((I,S)=>(C.set(I,i.matrixWorld.elements[13],S).applyMatrix4(E),C.x>-5.3&&C.x<8.32&&C.z>-8.18&&C.z<1.16))}}let d,u=!1;ze.prefetch=()=>{if(u||He.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;u=!0;let i=G1(ni);d=caches.open("isola-world").then(async E=>{if(await E.match(i))return null;let C=await fetch(i,{priority:"low"});if(!C.ok)return null;let I=0,S=ni?2056648:1993892,T=await(C.body&&typeof TransformStream=="function"?new Response(C.body.pipeThrough(new TransformStream({transform(z,k){I+=z.byteLength,ze.state==="loading"&&(ze.progress=Math.max(ze.progress||0,.55*Math.min(I/S,1))),k.enqueue(z)}}))):C).blob();return T.size!==(ni?2056648:1993892)?null:(E.put(i,new Response(T)).catch(()=>{}),T)}).catch(()=>null),d.then(()=>setTimeout(()=>{d=null},15e3))},ze.load=async()=>{if(ze.state!=="idle"||He.has("nohouse"))return;ze.state="loading",ze.t0=performance.now();let i=ze.T={};ze.progress=0;let E=d;d=null;let C,I=Za;try{if(C=uy(),ni){let R=new Vr().setWorkerLimit(fi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Me);I=new Si().setMeshoptDecoder(Yo).setKTX2Loader(R)}let{loadInterior:S}=await import("./interior-5HUCDC3H.js");await S({approaching:E,yieldTask:Xn,THREE:qe,scene:Re,loader:I,phone:ni,still:no,levelsWorker:He.has("nolevels")?null:new URL("./simplify-worker.js?v="+jo,import.meta.url).href,onProgress:R=>{ze.T===i&&ze.state==="loading"&&(ze.progress=Math.max(ze.progress,R))},root:o,collide:Mn,memoryTier:Ce,marks:i,lookat:RA,pose:He.get("interior"),renderer:Me,camera:be,fly:yo,clipAlso:[de.nodes.meadow,de.nodes.island],roof:{box:si,names:de}}),ze.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-ze.t0)} ms`),ze.pending&&(Qn().show("100%",null),window.HOUSE_WALK.enter())}catch(S){ze.state="failed",Qn().hide(),console.error("the house failed to load",S)}finally{ze.pending&&(ze.pending=!1,Jo.releaseMovement()),C?.(),I!==Za&&I.ktx2Loader.dispose()}},(He.has("interior")||tt&&He.has("scroll"))&&ze.load();let l=()=>{--wA===0&&Yo.useWorkers?.(0),li&&li.dispose()},g=async()=>{let i=C=>Jt({type:"stage",stage:"warming",frac:C}),E;for(let C=0;C<2;C++)try{i(.035),E=await(U0||(es||Y2()).then(I=>p2(I,fi)));break}catch(I){console.warn("meadow load",I),await Promise.allSettled([zi(b2),zi(C2)])}finally{U0=es=null}if(l(),!E){xm("The meadow could not load.");return}{i(.09);let C=E.scene;E=null,C.userData.terrainProfile!==ts.version&&console.warn("meadow: terrain profile "+C.userData.terrainProfile+" vs the core's "+ts.version);let I=[];C.traverse(S=>{S.isMesh&&I.push(S)});for(let S of I)await Sn(),await s(S);if(i(.19),xt&&xt.clearMeadow(C,w1),xa(C,new Set),cr.length&&!He.has("capture")){C.updateMatrixWorld(!0);let S=cr[0].mesh,R=E1().filter(T=>T!==S.material).map(T=>k1(S,T));await bc(qe,Me,Re,C,R,"meadow",null,T=>i(.19+.19*T)).catch(T=>console.warn("meadow staging",T))}Re.add(C),vo.push(C),Ge.meadowReady=performance.now(),O1().then(S=>{S&&console.info(`cache: ${S} old world file${S>1?"s":""} removed`)})}};{let i=null,E=null;if(o.traverse(I=>{I.isMesh&&I.userData.treeBark&&(i=I),I.isMesh&&I.userData.treeCards&&(E=I)}),E&&jn){let I=Vf(E.geometry,"_leaf_seed");as.attach(E,S=>I.getX(S),!0)}i&&jn&&(i.userData.lod={near:i.geometry.index,far:jn.far,on:"near"},Ir.add(i));let C=i&&await oy;if(C&&(await Yo.ready,h2=jf(i,Yf(Yo,C),Ce)),i&&!i.castShadow){let I=cu(i.geometry.attributes.position,[31.38,Kf+.5,-3.01],10.5);I&&(Re.add(I),Ko.push(I))}}Ge.twigs=performance.now(),await Xn();let p=qf(o,de);if(p){if(Do.has("warp"))for(let i of p.spots)i.add(q2(i,si));iA("setRoof",p.spots,p.yaw)}o.traverse(i=>{i.isMesh&&i.material?.name===de.materials.chimneyFlue&&i.material.color.setHex(1971729)});{let i=o.getObjectByName(de.nodes.house),E=null;if(o.traverse(C=>{C.isMesh&&C.material?.name===de.materials.doorStep&&(E=C)}),i){i.updateWorldMatrix(!0,!1);let C,I,S=[];i.traverse(J=>{J.material?.name?.startsWith(de.prefixes.houseWindow)&&J.geometry.attributes.position.count===4&&S.push(J),J.material?.name===de.materials.houseRearDoor&&(C=J),J.material?.name===de.materials.housePaintRetint&&(I=J)}),em(o,de,i);let R=$1(),T=O0=Z1(),z=new ca().setFromMatrix4(i.matrixWorld).invert();for(let J of[R,T])o0(J.material,Ct,dt,mo,Vt,null,J===T),J.userData.houseWarp=!0,J.castShadow=!0,J.userData.keepPainted=!0,i.add(J),Ir.add(J);R.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,R.geometry.boundingSphere.radius+=.09,R.customDepthMaterial=new us({depthPacking:As,side:rt});for(let J of[R.material,R.customDepthMaterial])wd(J,$t,Kt.t,z);let k=J=>qo(J,Ct,dt,Vt);th(qe,k,i,S,!0);{let J=i.getObjectByName("window_beads");J&&g0(J.geometry)}[I,C].forEach((J,re)=>{if(J)for(let q of Ah(J,nr[re],k,i))yA?.add(q)});let{w:Q,d:D}=Dn,M=i.localToWorld(new X(Dn.x,0,Dn.z)),L=new X(1,0,0).transformDirection(i.matrixWorld),N=new X(0,0,1).transformDirection(i.matrixWorld),W=new Qe(L.x,L.z).normalize();fn.c.value.set(M.x,M.z,W.x,W.y),fn.half.value.set(Q/2+.06,D/2+.06),ro&&(ro.uniforms.uStoneFrame.value.copy(fn.c.value),ro.uniforms.uStoneHalf.value.set(Q/2,D/2));let $=i.localToWorld(new X((wt.x[0]+wt.x[1])/2,0,(wt.z[0]+wt.z[1])/2));if(fn.hc.value.set($.x,$.z,W.x,W.y),fn.hh.value.set((wt.x[1]-wt.x[0])/2-.42,(wt.z[1]-wt.z[0])/2-.42),ro&&(ro.uniforms.uHomeFrame.value.copy(fn.hc.value),ro.uniforms.uHomeHalf.value.copy(fn.hh.value)),E){E.updateWorldMatrix(!0,!1);let J=E.geometry.index?E.geometry.toNonIndexed():E.geometry.clone(),re=i.matrixWorld.clone().invert().multiply(E.matrixWorld),q=J.attributes.position,Z=new X,oe=new X,ie=[],ee=-1e9,O=1e9;for(let G=0;G<q.count;G+=3){if([0,1,2].every(_=>(Z.fromBufferAttribute(q,G+_).applyMatrix4(re),Qc.old(Z.x,Z.y,Z.z))))continue;let V=0,P=0;for(let _=0;_<3;_++)Z.fromBufferAttribute(q,G+_).applyMatrix4(re),V+=Z.x/3,P+=Z.z/3;if(!(V>1.3&&V<3.16&&P>.62&&P<1.56)){ie.push(G);continue}for(let _=0;_<3;_++)oe.fromBufferAttribute(q,G+_).applyMatrix4(E.matrixWorld),ee=Math.max(ee,oe.y),O=Math.min(O,oe.y)}if(ee>-1e8){let G=new et;for(let[U,ne]of Object.entries(J.attributes)){let se=new ne.array.constructor(ie.length*3*ne.itemSize);ie.forEach((te,ce)=>se.set(ne.array.subarray(te*ne.itemSize,(te+3)*ne.itemSize),ce*3*ne.itemSize)),G.setAttribute(U,new Se(se,ne.itemSize,ne.normalized))}E.geometry.dispose(),E.geometry=G,O-=.23;let V=ee-O,P=vd(Q,V,D);P.applyMatrix4(new We().makeBasis(L,new X(0,1,0),N).setPosition(M.x,O+V/2,M.z)),P.applyMatrix4(E.matrixWorld.clone().invert());let F=E.material.clone();o0(F,Ct,dt,mo,Vt),xd(F);let _=new _e(P,F);_.name="IQ_door_step_stone",_.castShadow=E.castShadow,_.receiveShadow=E.receiveShadow,_.userData={...E.userData},_.position.copy(E.position),_.quaternion.copy(E.quaternion),_.scale.copy(E.scale),E.parent.add(_)}let Y=nr.find(G=>G.tint&&G.frame===de.materials.doorStep);if(Y){let G=E.geometry.index?E.geometry.toNonIndexed():E.geometry,V=G.attributes.position,P=i.matrixWorld.clone().invert().multiply(E.matrixWorld),F=new X,_=[],U=[];for(let ne=0;ne<V.count;ne+=3){let se=0,te=0,ce=0,le=1e9;for(let ge=0;ge<3;ge++)F.fromBufferAttribute(V,ne+ge).applyMatrix4(P),se+=F.x/3,te+=F.y/3,ce+=F.z/3,le=Math.min(le,F.y);(se>Y.x[0]-.08&&se<Y.x[1]+.08&&ce>Y.hinge[1]-.105&&ce<Y.hinge[1]+.035&&le>Y.y[0]-.025&&te>Y.y[0]+.01?U:_).push(ne)}if(U.length){let ne=pe=>{let ge=new et;for(let[ve,we]of Object.entries(G.attributes)){let xe=new we.array.constructor(pe.length*3*we.itemSize);pe.forEach((Pe,Ve)=>xe.set(we.array.subarray(Pe*we.itemSize,(Pe+3)*we.itemSize),Ve*3*we.itemSize)),ge.setAttribute(ve,new Se(xe,we.itemSize,we.normalized))}return ge},se=ne(_),te=ne(U);for(let pe of[se,te])pe.computeBoundingSphere(),pe.computeBoundingBox();G!==E.geometry&&G.dispose(),E.geometry.dispose(),E.geometry=se;let ce=E.material.clone();ce.onBeforeCompile=E.material.onBeforeCompile,ce.customProgramCacheKey=E.material.customProgramCacheKey,ce.color.multiply(new at(...Y.tint)),ce.name=E.material.name+"_frame";let le=new _e(te,ce);le.name="IQ_rear_door_frame",le.castShadow=E.castShadow,le.receiveShadow=E.receiveShadow,le.userData={...E.userData},le.position.copy(E.position),le.quaternion.copy(E.quaternion),le.scale.copy(E.scale),E.parent.add(le),g0(te)}}g0(E.geometry)}}}console.info("shadow-audit-v166 "+JSON.stringify(Xa.map(i=>({name:i.name,...i.userData.shadowRole,movingDepth:!!i.customDepthMaterial}))));{let i=o.getObjectByName(de.nodes.island),E=new ht().setFromObject(i||o);$t.init(E)}if(window.S=Re,window.RENDERER=Me,window.CAM=be,window.CTRL=QA,window.PHYS={Wind:rs,Grass:$t,Tree:Zt,Cloth:ut,Part:ec},$2(!0),Ge.halve0=performance.now(),Ce){let i=[];Cc(Re,E=>i.push(E),ea);for(let E of i)Di(E,1024)&&await Sn()}Ge.halve=performance.now();let b=Cn&&Cn.length?n2(Re,Cn):[],w=Jr&&Jr.length?a2(Jr):null,x=i=>!!i.material?.name?.includes(de.substrings.bark),B=i=>!!i.userData.sashRanges||(i.name===de.nodes.island||i.parent?.name===de.nodes.island)&&!i.userData.lod?.far||!!i.geometry.attributes._leaf_pivot||!!i.geometry.attributes._root3q||i===ut.mesh||i===ut.pending;if(Jn&&Zn&&!He.has("fulldetail")){ri=aA(sA(Re,1500,B));for(let{o:i}of ri)(x(i)||i.name===de.nodes.island||i.parent?.name===de.nodes.island)&&(i.userData.keepThin=0)}gA=b1(Xa,de),vA=[...gA,...ii.flatMap(i=>i.meshes).map(i=>({mesh:i,drift:.95}))],O0&&(O0.geometry.computeBoundingBox(),vA.push({mesh:O0,drift:.35}));{let i=o.getObjectByName(de.nodes.house);i&&(i.updateWorldMatrix(!0,!1),ci=xs(i.matrixWorld))}Re.traverse(i=>{let E=Ys(i,de);E&&no.add(i,E)});let y=xa(Re,new Set([(ut.mesh||ut.pending)&&(ut.mesh||ut.pending).geometry,...b.map(i=>i.geometry)]));if(console.info(`memory: ${(y/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Ge.release=performance.now(),Do.has("warp")){let i=si,E={uHB0:{value:i.min.clone()},uHB1:{value:i.max.clone()}},C=S=>{Object.assign(S.uniforms,E);let R=/uniform mat4 uShMatrix/.test(S.vertexShader)&&/vShCoord\s*=/.test(S.vertexShader);S.vertexShader=`uniform vec3 uHB0, uHB1;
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
            transformed += inverse(mat3(modelMatrix)) * d;${R?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},I=S=>{if(S.userData.warped)return;S.userData.warped=!0;let R=S.onBeforeCompile,T=S.customProgramCacheKey.bind(S);S.onBeforeCompile=(z,k)=>{R&&R(z,k),C(z)},S.customProgramCacheKey=()=>T()+"-warp",S.needsUpdate=!0};Re.traverse(S=>{if(!(!S.isMesh||!S.userData.houseWarp)){for(let R of Array.isArray(S.material)?S.material:[S.material])I(R);S.castShadow&&(S.customDepthMaterial?I(S.customDepthMaterial):(S.customDepthMaterial=new us({depthPacking:As}),I(S.customDepthMaterial),S.userData.shadowStatic=!0))}})}let v=h2;if(v&&(Re.add(v),vo.push(v),no.add(v,1),Ir.add(v)),ro&&Do.has("grass")){let i=Gd(_t,$t,t,xt?.footprint,oa.island);qo(i.material,Ct,dt,Vt,{leafy:!0}),Re.add(i),vo.push(i),no.add(i,Ys(i,de));{let I=Od(_t,$t,(S,R,T)=>va(S,R,t,xt?.footprint)<T,Ce);qo(I.material,Ct,dt,Vt,{turf:!0}),Re.add(I),vo.push(I),no.add(I,.2),Ko.push(I)}if(He.get("turf")!=="0"){let I=ro.uniforms.uGroundBox.value;$a=Im(Ce?"phone":"desk",{...ro.uniforms,...ec.uniforms,uGardenBrush:nn(),uTurfSun:Ct,uWt:Kt.t,uWindMean:Kt.spd,uGustDir:Kt.gust,uGrassLean:$t.uLean,uGrassFlut:$t.uFlut,uGrassTex:$t.uTex,uGrassMin:$t.uMin,uGrassSize:$t.uSize,uShMatrix:dt.matrix,uShMap:dt.map,uShSize:dt.size,uShOn:dt.on,uShLite:dt.lite},Bm(I,_t,(S,R)=>va(S,R,t,xt?.footprint)),I),Re.add($a.group),vo.push($a.group),tt&&(window.TURF=$a)}let E=t&&Ud(_t,$t,t,Ce,!0,kf.map(I=>I.foot));E&&(qo(E.material,Ct,dt,Vt,{turf:!0}),Re.add(E),vo.push(E),J0.add(E),no.add(E,Ys(E,de)));let C=xt&&Kd((I,S)=>xt?.ground(I,S)??_t(I,S),$t,Ce);C&&(qo(C.material,Ct,dt,Vt,{turf:!0}),Re.add(C),vo.push(C),J0.add(C),no.add(C,Ys(C,de)),Ce&&Ko.push(C));{let I=gh(_t,br.level.value,(S,R,T)=>va(S,R,t,xt?.footprint)<T,Ce,xt?.SEAT);qo(I.material,Ct,dt,Vt),Re.add(I),vo.push(I),no.add(I,.05),Ce&&Ko.push(I)}{let I=Tu(_t,{level:br.level,time:Kt.t},Ce);qo(I.material,Ct,dt,Vt,{leafy:!0}),Re.add(I),vo.push(I),I.userData.lod={near:I.geometry.index,far:new Se(new I.geometry.index.array.constructor(0),1),on:"near"},j0.add(I),Ko.push(I);let S=zu(_t,{level:br.level},Ce);S.userData.lod={near:S.geometry.index,far:I.userData.lod.far,on:"near"},Re.add(S),vo.push(S),j0.add(S),Ko.push(S)}}(async()=>{Jt({type:"stage",stage:"warming"});let i=Promise.resolve(null);xt&&(i=xt.build().catch(Q=>(console.error("station failed",Q),null)));try{await g()}catch(Q){console.error("meadow",Q),Vn("The meadow could not load.");return}let E=await i;xt&&E&&(Ir.add(xt.picnic),Ir.add(xt.seat)),await Xn(),Ir.update(be),J0.update(be),j0.update(be);let C=L1(qe,Re,be,{hides:ci?.from(be.position)?(Q,D)=>!D.userData.houseWarp&&ci.hides(Q):null,boxes:Q=>no.boxesNow(Q)});try{await xo.prepare(Re,be,C.now,_1(Me,Re,Zr.light))}catch(Q){console.warn("compileAsync",Q)}Ge.compiled=performance.now();let I=[];if(Cc(Re,Q=>{!Q.isDataTexture&&!Q.isVideoTexture&&!Q.isCubeTexture&&Q.version&&Q.image?.width&&Q.image?.height&&Q.image.complete!==!1&&I.push(Q)}),await T1(Me,I,Q=>Jt({type:"stage",stage:"warming",frac:.415+.15*Q})),Ge.uploaded=performance.now(),Ge.programs=await N1(Me,Xn),Ge.bindings=performance.now(),!He.has("capture")){let Q=A.filter(D=>D.visible&&!D.isSkinnedMesh&&!D.geometry.userData.dynamic&&!Array.isArray(D.material)&&D.geometry.attributes.position?.count>=16e3);if(Q.length){let D=M=>Jt({type:"stage",stage:"warming",frac:.565+.185*M});await bc(qe,Me,Re,new Po,Q,"island",null,D).catch(M=>console.warn("island staging",M))}}Ge.staged=performance.now(),Jt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(Q=>requestAnimationFrame(Q));let S=performance.now();ac(),Ge.warm=[Math.round(performance.now()-S)],Jt({type:"stage",stage:"warming",frac:.94});let R=z1(Me.getContext());if(ut.pending){let Q=ut.pending;await ut.prepare(Q,Xn),ut.pending=null;let D=iu(L=>qo(L,Ct,dt,Vt));if(await xo.prepare(Re,be,[D]),Re.add(D),vo.push(D),Ir.add(D),Ce&&(D.castShadow=!1,Ko.push(D)),!Q.castShadow){let L=lu(ut);L&&(Re.add(L),Ko.push(L))}let M=Q.userData.lodPending;if(M&&Jn){Q.userData.lodPending=null;for(let L of["near","far"])M[L]&&(M[L]=ut.line.thin(M[L]));Q.userData.lod={near:M.near,far:M.far,on:"near"},Q.geometry.setIndex(M.near),Jn.add(Q)}}await R,Jt({type:"stage",stage:"warming",frac:1}),await Xn(),Ge.warmed=performance.now(),Sc(Re,Me,ea),setTimeout(()=>Sc(Re,Me,ea),15e3),Ge.ready=performance.now(),tt&&He.has("brush")&&ta.enter(),setTimeout(()=>F1(Me,C.later,Q=>xo.prepareOne(Q,Re,be)).then(Q=>{Ge.allPrograms=[Q,performance.now()]},Q=>console.warn("later shaders",Q)).then(()=>hu(Me,Go?512:1024)).then(()=>pu(Me,Go?512:1024)).catch(Q=>console.warn("the close tiles",Q)),250),!He.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let Q=document.querySelector("meta[name=rooms]")?.getAttribute("content");Q&&!He.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:Q,fetchPriority:"low"}))},4e3),xt&&xt.layout&&iA("setCamp",xt.SEAT,xt.layout),j5(),xt&&E&&import("./host-ZBGXOZ7G.js").then(({createSeat:Q})=>{Gt=Q({renderer:Me,camera:be,scene:Re,station:xt,sea:Xo,pano:dn.panoTex,lens:(D,M,L)=>{cc.hold=1-D,be.near=1.5+(L-1.5)*D,be.fov=yo.fov0+(M-yo.fov0)*D,di()},onChange:D=>{$r.setQuiet(D),D?Jo.releaseMovement():Jo.syncFromCamera()}}),tt&&(window.FISHSEAT=Gt),Gt&&He.get("fish")==="seat"&&Gt.sit()}).catch(Q=>console.warn("the fishing seat did not load",Q)),xt&&tt&&(window.STATION=xt);let T=(Q,D)=>Math.round(Ge[D]-Ge[Q]);console.info(`load: fetch ${T("t0","fetched")} ms, parse ${T("fetched","parsed")} ms, build ${T("parsed","visited")} ms, finish ${T("visited","ready")} ms (warm-up included)`),window.T_LOAD=Ge;let z=document.getElementById("loading");if(z.style.opacity=0,setTimeout(()=>z.remove(),700),Jt({type:"ready"}),J2.ready(),Jn&&!He.has("fulldetail")&&Yh(Re),sc.ready(),tt&&He.get("off")){let Q=new Set(He.get("off").split(","));if(Q.has("post")&&X2(!1),Q.has("mirror")&&(ft.noMirror=!0),Q.has("shadow")&&(Me.shadowMap.enabled=!1),Q.has("meadow"))for(let{mesh:D}of cr)D.visible=!1;Q.has("tree")&&Re.traverse(D=>{D.isMesh&&D.geometry.attributes._tree_id&&(D.visible=!1)}),Q.has("water")&&Xo&&(Xo.visible=!1),console.info("off: "+[...Q].join(", "))}if(Za.loadAsync("./fish.glb?v="+bA).then(Q=>{let D=null;Q.scene.traverse(M=>{M.isMesh&&!D&&(D=M)}),D&&$r.leap.setModel(D)}).catch(Q=>console.warn("fish.glb did not load; no fish leaps",Q)),w){for(let Q of w)no.has(Q.o)&&(Q.corners=Q.positions.slice());Ge.lightenPending=!0,s2(w,{workerUrl:new URL("./simplify-worker.js?v="+jo,import.meta.url).href,ratio:.04,error:.4,fine:{errors:$5,moving:Jr.filter(Q=>Q.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||Q===ut.mesh||Q===ut.pending)}}).then(Q=>{Ge.mirrorFar=Q;for(let D of w)D.o.userData.lod&&xA.add(D.o),D.corners&&(no.levelsOf(D.o,D.corners),D.corners=null);console.info("mirror levels (desktop): "+Q.map(D=>`${D[0]} ${D[1]} -> ${D[2]}`).join("; ")+` in ${Q[0]?Q[0][3]:0} ms`)},Q=>console.warn("mirror levels failed; the mirror keeps every triangle",Q)).finally(()=>{Ge.lightenPending=!1})}let k=()=>{if(!ri)return;let Q=sA(Re,1500,M=>B(M)||ri.some(L=>L.o===M)).filter(M=>M.geometry.attributes.position.array),D=ut.mesh?.userData.lod?[ut.mesh]:[];i2([...ri,...aA([...Q,...D])],{workerUrl:new URL("./simplify-worker.js?v="+jo,import.meta.url).href,each:M=>{M.o.userData.lod.fine&&yA.add(M.o),no.has(M.o)&&no.levelsOf(M.o,M.positions)}}).then(M=>{Ge.eyeLevels=M,console.info("eye levels (phone): "+M.map(L=>L.join(" ")).join("; ")+` in ${M.ms} ms`)},M=>console.warn("no eye levels; the near ones stay",M))};if(Cn?.length||k(),Cn&&Cn.length){Ge.lightenPending=!0;let Q=(ut.mesh||ut.pending)&&(ut.mesh||ut.pending).geometry;r2(Cn,b,{workerUrl:new URL("./simplify-worker.js?v="+jo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([Q])}).then(D=>{Ge.lightened=D;for(let M of Cn)M.userData.lod&&(Jn.add(M),no.levelsOf(M));console.info("lightened (phone): "+D.map(M=>`${M[0]} ${M[1]} -> ${M[2]} near / ${M[3]} far tris`).join("; ")+` in ${D[0]?D[0][4]:0} ms`)},D=>{console.warn("lightening failed; the phone keeps every triangle",D),xa(Re,new Set([(ut.mesh||ut.pending)&&(ut.mesh||ut.pending).geometry]))}).finally(()=>{Ge.lightenPending=!1,Ge.lighten=performance.now(),k()})}if(un.readyAt||(un.readyAt=performance.now()),Ce){let Q=new Ao,D=new We,M=new bo;ut.seen=()=>{let L=ut.mesh;return!L||L.castShadow||!L.visible?!!L&&L.castShadow:(L.geometry.boundingSphere||L.geometry.computeBoundingSphere(),M.copy(L.geometry.boundingSphere).applyMatrix4(L.matrixWorld),M.radius+=1,D.multiplyMatrices(be.projectionMatrix,be.matrixWorldInverse),Q.setFromProjectionMatrix(D),Q.intersectsSphere(M))}}He.get("tier")==="phone"&&hn.wholeLadder()})()},e=>{zi(dA),console.error("island_world.glb failed to parse",e),Vn("The island could not load.")});var j2=!0,xo=xp({renderer:Me,samples:tt&&+He.get("msaa")||(Ce&&!SA?4:2),halfKuwahara:!1});M2=!0;D1(xo.target);tt&&(window.POST=xo);var J2=hp({renderer:Me,scene:Re,extraTextures:ea,build:jo,overlay:He.has("stats"),tier:()=>({memory:Ce,touch:document.body.classList.contains("touch"),applied:un.applied,ladderOn:un.on}),load:()=>Ge,targets:()=>{let e=Me.domElement,o=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(o.push(...xo.targets()),Xo){let n=Xo.getRenderTarget();o.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Zr.light&&Zr.light.shadow.map&&o.push({name:"shadow",w:Zr.light.shadow.mapSize.x,h:Zr.light.shadow.mapSize.y,bpp:8}),Z0.cache&&o.push({name:"shadow cache",w:Z0.cache.width,h:Z0.cache.height,bpp:8}),o}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(Kt.on=!1);L2();function X2(e){j2=e}var{SUN:Zr,placeSun:hy,setLiveLight:$2,updateShadowMapSize:my,updateShadowUniforms:py}=Rp({scene:Re,oilSun:Ct,plasterLive:Vt,visibleSunOn:MA,shadow:dt,knobs:ft}),Z0=kp({renderer:Me,light:Zr.light,knobs:ft});tt&&(window.SHADOW_CACHE=Z0);{let e=Me.shadowMap,o=e.render,n=Zt,t=new Qe,r=n.uBranch.value.map(()=>new Qe);e.render=function(...a){if(!(Ce&&ft.shadowHold&&ft.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return o.apply(this,a);let c=n.uFlutter.value,s=[pt.heave.value,pt.roll.value,pt.pitch.value];t.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((h,A)=>{r[A].copy(h),h.set(0,0)}),n.uFlutter.value=0,pt.heave.value=pt.roll.value=pt.pitch.value=0;try{return o.apply(this,a)}finally{n.uTrunk.value.copy(t),n.uBranch.value.forEach((h,A)=>h.copy(r[A])),n.uFlutter.value=c,[pt.heave.value,pt.roll.value,pt.pitch.value]=s}}}if(tt){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:X,MathUtils:ko,camera:be,FLY:yo,setCamMode:z2,restoreHero:kA,LOOKAT:RA,HOME_DROP:k2,postMat:xo.material,Wind:rs,WIND:Kt,placeSun:hy,HORIZON:cc,applyHorizon:di,COLLIDE:Mn,groundY:_t,windowVariants:u0,TERRAIN_PROFILE:ts,setPainterly:X2,setLiveLight:$2,VISIBLE_SUN:ui,BUILD:jo})}var gy=document.getElementById("fps"),q0=0,fA=performance.now(),Xr=performance.now(),jr=0,ai=0,Ja=Go;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Xr=performance.now()},{passive:!0});var g2=0,V0=performance.now(),uA=new X;function Z2(){if(!ze.door||ze.state==="ready"||ze.pending||He.has("nohouse"))return;be.getWorldDirection(uA);let e=!1;for(let o of ze.doors){let n=o.x-be.position.x,t=o.z-be.position.z,r=Math.hypot(n,t);r>30||Math.abs(be.position.y-o.y)>3||(ze.state==="idle"&&r<20&&ze.prefetch(),r<4.5&&n*uA.x+t*uA.z>.35*r&&(e=!0))}ze.byDoor=e,e?Qn().show(ze.state==="failed"?"try again":Qf.in,()=>{yo.on||z2("fly"),Jo.releaseMovement(),ze.pending=!0,Qn().show("0%",null),ze.state==="failed"&&(ze.state="idle"),ze.load()}):Qn().hide()}var K0=H1(Me.getContext()),v2={position:new X,rotation:new Yt,projection:new We,w:0,h:0,remember(){this.position.copy(be.position),this.rotation.copy(be.quaternion),this.projection.copy(be.projectionMatrix),this.w=Me.domElement.width,this.h=Me.domElement.height},unchanged(){return this.w===Me.domElement.width&&this.h===Me.domElement.height&&this.position.distanceToSquared(be.position)<1e-8&&1-Math.abs(this.rotation.dot(be.quaternion))<1e-10&&this.projection.equals(be.projectionMatrix)}};Me.setAnimationLoop(e=>{if(!Ge.ready)return;let o=window.SCROLL;if(o?.busy&&!o.open&&(Xr=performance.now(),o.inside)){ai=jr=0,V0=Xr,o.frame(e);return}let n=K0.ready(),t=performance.now(),r=ze.pending&&ze.state==="loading";if(r&&(Qn().show(Math.min(99,Math.round(100*ze.progress))+"%",null),(!n||!hn.resizePending)&&v2.unchanged()&&(K0.slow||ze.view?.covered(be)))){ai=jr=0,V0=t;return}(Jo.active()||os?.busy||ta.busy||Gt&&Gt.moving)&&(Xr=t);let a=!(Gt&&Gt.busy)&&t-Xr>(Ja?2e4:2e3),c=ft.dragFps!==!1&&t-Xr<400,h=a&&window.HOUSE_WALK?.cat?.inAction()?Ja?1e3/30:1e3/60:Ja?1e3/20:1e3/30,A=r?1e3/12:a?h:Ja&&!c?1e3/30:0;if(tt&&(window.__rest={idle:a,minInterval:A,sinceInput:Math.round(t-Xr),touch:Ja}),e>0||(e=t),A||(jr=0),A){if(e<jr-4)return;jr=e-jr>A?e+A:jr+A}let m=performance.now(),f=ai?e-ai:m-V0;ai=e;let d=f/1e3,u=Math.min(d,a?1/15:1/30),l=Math.min(d,.1);if(un.on&&un.readyAt&&m-un.readyAt>3e3&&!a&&!r&&hn.tierStep(f,m,Ja?40:20),un.readyAt&&J2.frame(f),V0=m,ta.active){Kt.on&&(rs.step(u),ut.step(u)),ta.held||pA(l),n&&(q0++,ac(e));return}Kt.on&&(g2+=u,rs.step(u),$t.step(u),Zt.step(u),ut.step(u)),Kt.t.value=g2,dn.update(l),$r.update(l),tc?.update(l),n&&eg(),Gt&&Gt.busy?Gt.tick(l):(yo.on?pA(l):F2(l),Z2(),wo.tick(l)),os?.tick(l),ec.update(be.position,m/1e3),m-fA>=500&&(gy.textContent=`${Math.round(q0*1e3/(m-fA))} fps \xB7 wind ${rs.U.toFixed(1)} m/s`,q0=0,fA=m),!yo.on&&!(Gt&&Gt.busy)&&(QA.update(),_2(null)),Gt&&Gt.near(be.position),X5(),n&&(q0++,ac(e),o?.busy&&o.after(u),ze.state==="loading"||ze.state==="idle"&&ze.byDoor?(v2.remember(),K0.submitted()):K0.clear())});var Y0=!0,x2=-1,y2=0,IA=0;function eg(){hn.resizeForFrame()&&(be.aspect=innerWidth/innerHeight,yo.fov0=T2(be.aspect),Gt?.busy||(be.fov=yo.fov0),di(),wo.refit())}function ac(e=performance.now()){if(hn.resizePending&&eg(),ta.active)return ta.draw(e);window.HOUSE_WALK?.cat?.advance(e),IA++;let o=.5*Me.domElement.height*Math.abs(be.projectionMatrix.elements[5]),n=as.update(Math.hypot(be.position.x-Zt.cx,be.position.z-Zt.cz),o);if(as.main(),Ce){X0.update(be);let s=Jn.update(be),h=performance.now();(ft.shadowHold&&ft.shadowEveryFrame!==!0?s||Math.abs(n-x2)>.05||h-y2>4e3:ft.shadowEveryFrame!==!1||(IA&1)===1)&&(Y0=!0,x2=n,y2=h),Me.shadowMap.autoUpdate=!1,Me.shadowMap.needsUpdate=Y0,Y0=!1}Ir.update(be)&&(Y0=!0),ft.eyeLevel!==!1&&(xA||yA)?.eye(be,o,ft.eyePx),J0.update(be),j0.update(be);for(let s of ii)s.update(be);ns&&ns.updateCamera(be,br.level,Gt?.busy,Gt&&xt.SEAT),my(),py(),Nh(Kt.t.value),nc.value=ft.lodOff?0:1,ft.mirrorKeep!==void 0&&(_A.value=ft.mirrorKeep),Ic(be,1,nc.value>=.5,ft.lodRangeOff),$a?.update(be,Me);let t=window.HOUSE_WALK,r=(t?t.byClosedWall:ze.byDoor)&&ft.doorView!==!1&&ze.view,a=ft.roomView!==!1&&t?.windows,c=Gt?.seated&&!Ce&&Me.shadowMap.autoUpdate&&ft.bankShadows!==!1&&Dp(be,Ct.value,Zt);try{if(c)for(let h of BA)h.castShadow&&(AA.push(h),h.castShadow=!1);let s=ft.sightLines===!1?null:gA;r&&r.begin(be,Xo,cr,ii,s),a&&a.begin(be,t.doors,Me.shadowMap,vo,Xo,cr,ii,ft.roomInMirror?null:Ko,ft.roomRanges!==!1,s,ze.view,ft.storeys!==!1?t.storeys:null),ft.turfCut!==!1&&$a?.cut(Q2(be)),j2?xo.render(Re,be,ft):Me.render(Re,be)}finally{for(;AA.length;)AA.pop().castShadow=!0;q5(),a&&a.end(),r&&r.end()}}window.RENDER_ONCE=ac;tt&&(window.BODIES=no);window.STEP=e=>{yo.on?pA(e):F2(e),Z2()};window.HOUSE=ze;w2();
