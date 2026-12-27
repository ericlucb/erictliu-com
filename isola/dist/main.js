import{a as ms,b as Kf,c as gc,d as ps,e as Yf,f as jf,g as Jf,h as Xf,k as $f}from"./chunk-VI6IAX3D.js";import{a as Df,c as Tf,d as Vf,e as f1,f as Dn,g as xc,h as u1,i as va,j as d1,k as h1,m as m1}from"./chunk-XOLM3CIL.js";import{b as Pf,d as Of,e as bt,f as Wf,g as Uf,h as Mi,i as qf,j as Do,l as a1,m as s1,q as i1,r as c1,s as l1,t as A1,u as ir,v as kn}from"./chunk-WXSE5FUW.js";import{a as Ff,b as Nf,c as Hf,e as Gf,f as ga,g as yc,h as p1,i as g1}from"./chunk-XYVKQFY4.js";import{B as k1,D as D1,F as T1,H as bc,I as z1,J as L1,K as _1,L as F1,M as N1,N as H1,O as G1,Q as xa,R as Cc,S as Di,T as Sc,a as Qi,b as cr,c as wc,d as v1,e as Ec,f as Bc,g as Ri,h as x1,i as y1,j as w1,k as E1,l as B1,m as Ic,n as I1,o as b1,p as C1,q as ki,t as S1,x as M1,y as Q1,z as R1}from"./chunk-S7GZWFDK.js";import{a as he,b as lt,c as hs,d as kf,f as rr,h as ar,i as sr,j as ma,k as pa,n as P1,o as O1,p as Ti,q as W1,r as zi}from"./chunk-GEIS37JB.js";import{a as mc,b as nr,c as wt,d as Rf,e as Qn,h as rn,i as bi}from"./chunk-TLSTHZ6R.js";import{a as ao,e as ua}from"./chunk-MBMONID3.js";import{a as da,b as ha,c as zf,d as Ci,e as Lf,f as _f}from"./chunk-3P6HR4XO.js";import{a as Si,b as pc,c as Zf,d as vc,e as e1,f as an,g as Rn,h as t1,i as o1,j as n1,k as r1}from"./chunk-UBYQZI3R.js";import{$ as cf,$a as vf,A as Bo,Aa as $e,B as jA,Ba as et,C as ls,Ca as _e,Cb as If,D as Ro,Db as Ii,E as nn,Ea as uf,Eb as bf,F as sa,Fa as Lt,Fb as Cf,G as ia,Ga as xi,H as JA,Ha as yi,I as XA,Ia as Ao,Ib as Sf,J as $A,Ja as or,K as ZA,Kb as Mf,L as ef,La as df,M as tf,Ma as wi,N as of,Na as us,Nb as Qf,O as nf,Oa as Po,Ob as hc,P as Ac,Pa as hf,Pb as qe,Q as rf,Qa as mf,Ra as Aa,Sa as pf,Ta as ds,W as As,X as fc,Xa as fa,Y as Io,Z as af,Za as gf,_ as sf,a as Cr,ab as xf,b as Sr,ba as gi,c as HA,ca as uc,d as GA,da as lf,e as PA,ea as ko,eb as yf,fa as Qe,g as rt,ga as ca,gb as dc,hb as wf,i as OA,ib as Ef,ja as zt,jb as Ei,k as WA,ka as tr,la as Af,ma as Yt,mb as Bi,n as UA,na as X,nb as Bf,oa as ht,p as qA,pa as bo,q as VA,qa as vi,r as KA,ra as We,s as YA,ta as la,u as Mr,ua as at,wa as Qt,x as on,xa as fs,ya as Se,z as pi,za as ff}from"./chunk-2KHC4XDT.js";import"./chunk-WOT6VMZA.js";var ya=[7,17];function U1(e,o,n=!0){let t=e.geometry,r=t.attributes._flower_root,s=t.index;if(!r||!s)return null;let c=[],i=[],d=new Map,A=t.attributes.position,m=new X;for(let b=0;b<s.count;b+=3){let E=s.getX(b),x=Math.floor(r.getX(E)/12)*128+Math.floor(r.getZ(E)/12),y=d.get(x);y||(y={box:new ht,indices:[],ordinal:[],far:[],starts:[]},d.set(x,y));let w=o?.get(E);if(w){for(let v=0;v<w.length;v+=3)i.push(b),y.starts.push(b);y.far.push(...w),c.push(...w)}y.ordinal.push(b);for(let v=b;v<b+3;v++){let a=s.getX(v);y.box.expandByPoint(m.fromBufferAttribute(A,a)),y.indices.push(a)}}if(d.size<2)return null;let f=c.length?Uint32Array.from(i):null;f&&t.setIndex(new Se(new s.array.constructor(c),1));let u=e.matrixWorld.getMaxScaleOnAxis(),h=[];for(let[b,E]of d){let x=new et;for(let[C,I]of Object.entries(t.attributes))x.setAttribute(C,I);let y=E.indices.length,w=new s.array.constructor(y+E.far.length);w.set(E.indices),w.set(E.far,y),x.setIndex(new Se(w,1)),x.setDrawRange(0,y),x.boundingBox=E.box,x.boundingSphere=E.box.getBoundingSphere(new bo);let v=E.box.clone().applyMatrix4(e.matrixWorld).getSize(m);x.boundingSphere.radius=(v.length()*.5+.52)/u;let a=new _e(x,e.material);a.name=e.name+"_field_"+b,a.position.copy(e.position),a.quaternion.copy(e.quaternion),a.scale.copy(e.scale),a.updateMatrix(),a.matrixAutoUpdate=!1,a.customDepthMaterial=e.customDepthMaterial,a.castShadow=e.castShadow,a.receiveShadow=e.receiveShadow,a.renderOrder=e.renderOrder,a.userData=e.userData,e.parent.add(a);let B=E.box.clone().applyMatrix4(e.matrixWorld);h.push({mesh:a,ordinal:Uint32Array.from(E.ordinal),offset:y,region:B,far:E.starts.length?Uint32Array.from(E.starts):null,small:!1})}t.boundingSphere||t.computeBoundingSphere();let l=t.boundingSphere.clone().applyMatrix4(e.matrixWorld);function g(b,E){let x=0,y=b.length;for(;x<y;){let w=x+y>>>1;b[w]<E?x=w+1:y=w}return x*3}function p(b){let E=n?t.drawRange.count:1/0,x=b.position.distanceTo(l.center)>l.radius+21;e.visible=x,x&&f&&t.setDrawRange(0,g(f,E));for(let y of h){let{mesh:w,ordinal:v,offset:a,region:B,far:C}=y;if(x){y.small=!!C,w.visible=!1;continue}let I=C?B.distanceToPoint(b.position):0;if(n&&C&&I>ya[0]&&I<ya[1]){let R=C[Math.min(C.length-1,Math.floor(C.length*(I-ya[0])/(ya[1]-ya[0])))],T=g(v,R),z=g(C,R);y.small=!1,w.geometry.setDrawRange(T,a-T+z),w.visible=!0;continue}y.small=C&&I>(n?ya[1]-.01:y.small?15:19);let S=g(y.small?C:v,E);w.geometry.setDrawRange(y.small?a:0,S),w.visible=S!==0}}return{meshes:h.map(b=>b.mesh),update:p}}var gs=2*Math.PI,{sin:sn,cos:wa}=Math,Qr=e=>e-Math.floor(e),Ea=e=>Math.min(1,Math.max(0,e));function ig(e){let o=atob(e),n=new Uint8Array(o.length);for(let s=0;s<o.length;s++)n[s]=o.charCodeAt(s);let t=new Float32Array(n.buffer),r=[];for(let s=0;s<t.length;s+=8)r.push({x:t[s],y:t[s+1],z:t[s+2],n:t[s+3],dx:t[s+4],h:t[s+5],dz:t[s+6],yellow:t[s+7]<0?void 0:t[s+7]>0});return r}async function q1(e,o){let n=e.geometry;if(!n.userData.plants)return!1;let t=new Map,r=ig(n.userData.plants),s=new X,c=e.matrixWorld.clone().invert(),i=r.length*86,d=new Float32Array(i*3),A=new Float32Array(i*3),m=new Uint16Array(i*2),f=new Uint16Array(i),u=new Uint8Array(i),h=new Uint8Array(i),l=new Uint8Array(i),g=new Uint32Array(r.length*3*80),p=0,b=0,E=0;function x(w,v,a){g[b++]=w,g[b++]=v,g[b++]=a}for(let w of r){let G=function(Ee,Ke,Je,Ye,j,me,Ie,Fe){let De=p++;return s.set(Ee,Ke,Je).applyMatrix4(c),d[De*3]=s.x,d[De*3+1]=s.y,d[De*3+2]=s.z,A[De*3]=v,A[De*3+1]=a,A[De*3+2]=B,m[2*De]=Math.round(65535*Ea(me)),m[2*De+1]=Math.round(65535*Ea(Ie)),f[De]=Math.round(65535*Ea(Ye)),u[De]=j,l[De]=re,h[De]=Math.round(255*Ea(Fe/1.5)),De},U=function(Ee,Ke,Je,Ye,j){let me=G(Ee,Ke,Je,Ye,0,0,j,.74);G(Ee,Ke,Je,Ye,0,1,j,1.08),_>=0&&(x(_,_+1,me),x(me,_+1,me+1)),(j===0||j===.61||j===.95||j===1)&&F.push(me),_=me},ce=function(Ee,Ke,Je,Ye,j,me,Ie,Fe){let De=wa(Ee),yt=sn(Ee),ct=Ke*De-Je*yt,Ft=Ke*yt+Je*De,At=ct*se+Ye*te;return G(ee+J*(T*At-z*Ft),O+J*(Ye*se-ct*te),Y+J*(z*At+T*Ft),1,j,me,Ie,Fe)};E&&!(E%32)&&await o(),E++;let{x:v,y:a,z:B}=w,C=Qr(sn(21.92*v+43.17*B)*31415.926),I=Qr(C*23.47),S=Qr(C*137.16),R=Qr(C*317.13)*gs,T=wa(R),z=sn(R),k=sn(1.13*v+.62*B)*sn(.84*B-.45*v),Q=C<.1+.15*Math.max(0,k)?3:C>.96+.1*Math.min(0,k)?4:w.yellow??I>.5?2:1,D=Q===4,M=Q===2,L=Q===3,N=w.n&&w.h/w.n>.13&&w.h/w.n<.65,$=.62*(N?w.h/w.n:.32+.1*I)*(.96+.28*(S-.42)+.068*k+(D?.19:M?-.04:L?-.08:0)),J=(.046+.018*I)*Ea($*3.8+.14)*(D?.66:L?.77:M?.87:1),re=Math.round(255*Ea($*2.45)),q=N?Math.min(.76,.57*$/Math.max(.001,Math.hypot(w.dx,w.dz)/w.n)):0,Z=N?w.dx*q/w.n:.07*T,oe=N?w.dz*q/w.n:.07*z,ie=(D?.07:.022)+.012*I,ee=v+Z+T*ie,O=a+$,Y=B+oe+z*ie,V=p,P=[],F=[];t.set(V,P);let _=-1;for(let Ee of[0,.32,.61,.82]){let Ke=Ee*Ee,Je=Ee*(1.16-.16*Ee),Ye=D?.028*Ke:ie*Ke,j=v+Z*Je+T*Ye,me=a+Ee*$,Ie=B+oe*Je+z*Ye;if(U(j,me,Ie,Ke,Ee),Ee===0||Ee>.7)continue;let Fe=R+(Ee<.5?2.56:-.42)+S*.8,De=wa(Fe),yt=sn(Fe),ct=(Ee<.5?.096:.072)*(.71+.49*I),Ft=(fe,Ue,H,K)=>G(j+(De*fe-yt*Ue)*ct,me+H*ct,Ie+(yt*fe+De*Ue)*ct,Ke,6,.5+Ue*1.98,fe,K),At=Ft(0,0,0,.67),ot=Ft(.51,-.24,.37,.87),Bt=Ft(.52,0,.31,1.18),Nt=Ft(.55,.22,.4,.74),eo=Ft(1,0,.73+S*.19,1.21);P.push(At,ot,eo,At,eo,Nt),x(At,ot,Bt),x(At,Bt,Nt),x(ot,eo,Bt),x(Bt,eo,Nt)}D&&(U(ee-.073*T,O+.002,Y-.073*z,.86,.91),U(ee-.046*T,O+.026,Y-.046*z,.96,.95),U(ee-.022*T,O+.014,Y-.022*z,.995,.98)),U(ee,O,Y,1,1);for(let Ee=1;Ee<F.length;Ee++){let Ke=F[Ee-1],Je=F[Ee];P.push(Ke,Ke+1,Je,Je,Ke+1,Je+1)}let ne=D?1.85+.28*I:.108+.5*Qr(C*52.1),se=wa(ne),te=sn(ne),le=ce(0,0,0,-.145,7,.5,0,.68),pe=p;for(let Ee=0;Ee<5;Ee++)ce(Ee*gs/5,.306,0,.066,7,Ee/4,1,.89+.19*sn(Ee*3+R));for(let Ee=0;Ee<5;Ee++)x(le,pe+Ee,pe+(Ee+1)%5);let ge=D||M||L?5:8,ve=D?1.25:M?.71:L?.28:.31+.12*S,we=ce(0,0,0,0,Q,.5,0,.73),xe=[];for(let Ee=0;Ee<ge;Ee++){let Ke=C*gs+gs*Ee/ge,Je=.91+.167*Qr(C*27+9.13*Ee),Ye=(L?.335:D?.548:M?.5:.271)*Je,j=ve*(.77+.47*Qr(Ee*4.31+17*C)),me=.99+.161*wa(Ke+R-.45)+.103*sn(Ee*71.3+C),Ie=(ot,Bt,Nt,eo)=>ce(Ke,ot*Je,Bt*Ye,Nt,Q,.5+.5*Bt,ot,eo*me),Fe=Ie(.43,-.89,.39*j,.85),De=Ie(.45,.91,.42*j,.98),yt=Ie(.748,-1,.8*j+.09,1.12),ct=Ie(.787,.98,.82*j+.073,.96),Ft=Ie(.96,-.491,j+.032,1.18),At=Ie(1,.4,.906*j,1.02);if(xe.push(yt,At),M||D){let ot=Ie(.591,0,.34*j,.81);x(we,Fe,ot),x(we,ot,De),x(Fe,yt,ot),x(yt,Ft,ot),x(ot,Ft,At),x(ot,At,ct),x(ot,ct,De)}else x(we,Fe,De),x(Fe,yt,Ft),x(Fe,Ft,De),x(De,Ft,At),x(De,At,ct)}for(let Ee=0;Ee<xe.length;Ee++)P.push(we,xe[Ee],xe[(Ee+1)%xe.length]);let Pe=ce(0,0,0,0,5,.5,.5,.48),Ve=ce(0,0,0,D?.53:M?.302:.244,5,.5,.5,1.19),Le=p,Dt=D?5:M?6:8,co=D?.107:M?.163:.193+.022*I,Et=D?.344:M?.192:.122;for(let Ee=0;Ee<Dt;Ee++){let Ke=gs*Ee/Dt;ce(Ke,co,0,Et+.025*(Ee%2),5,.5+.5*wa(Ke),.5+.5*sn(Ke),.89+.137*sn(Ke))}for(let Ee=0;Ee<Dt;Ee++){let Ke=Le+Ee,Je=Le+(Ee+1)%Dt;x(Ve,Ke,Je),x(Pe,Je,Ke)}}if(p>i||b>g.length)throw Error("Flower field exceeded its bounds");let y=(w,v,a,B=!1)=>n.setAttribute(w,new Se(v.subarray(0,p*a),a,B));return y("position",d,3),y("_flower_root",A,3),y("uv",m,2,!0),y("_flower_flex",f,1,!0),y("flowerForm",u,1),y("flowerWind",l,1,!0),y("flowerTone",h,1,!0),n.deleteAttribute("normal"),n.setIndex(new Se(p<=65535?Uint16Array.from(g.subarray(0,b)):g.subarray(0,b),1)),n.computeBoundingBox(),n.computeBoundingSphere(),t}var V1=`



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
`;var cg=.35,lg=.7,vs={top:7.75,fall:.812,ridge:-3.52};function Ag(e=0){let o=cg+e,[n,t]=wt.x,[r,s]=wt.z,c=Math.SQRT1_2,i=Math.hypot(1,vs.fall),d=[[1,0,0,t-o],[-1,0,0,-n-o],[0,0,1,s-o],[0,0,-1,-r-o],[0,-1,0,-.05]];for(let A of[1,-1])for(let m of[1,-1]){let f=A>0?t-o:n+o,u=m>0?s-o:r+o;d.push([A*c,0,m*c,c*(A*f+m*u-lg)])}for(let A of[1,-1])d.push([0,1/i,A*vs.fall/i,(vs.top-1.3*e+A*vs.fall*vs.ridge)/i]);return d}var fg=.55;function xs(e,o=0){let n=o?null:xs(e,fg),t=new ca().setFromMatrix4(e),r=new X().setFromMatrixPosition(e),s=new X,c=Ag(o).map(([E,x,y,w])=>(s.set(E,x,y).applyMatrix3(t),[s.x,s.y,s.z,w+s.dot(r)])),i=c.length,d=new Float64Array(i),A=Float64Array.from(c.flat()),m=e.clone().invert(),f=0,u=0,h=0;function l(E){if(s.copy(E).applyMatrix4(m),s.x>wt.x[0]-.1&&s.x<wt.x[1]+.1&&s.z>wt.z[0]-.1&&s.z<wt.z[1]+.1)return!1;n?.from(E),f=E.x,u=E.y,h=E.z;for(let x=0;x<i;x++)d[x]=c[x][0]*f+c[x][1]*u+c[x][2]*h-c[x][3];return!0}function g(E,x,y){let w=0,v=1;for(let a=0,B=0;a<i;a++,B+=4){let C=d[a],I=A[B]*E+A[B+1]*x+A[B+2]*y-A[B+3];if(C>0){if(I>=0)return!1;let S=C/(C-I);S>w&&(w=S)}else if(I>0){let S=C/(C-I);S<v&&(v=S)}if(w>=v)return!1}return!0}function p({min:E,max:x}){if(!g((E.x+x.x)/2,(E.y+x.y)/2,(E.z+x.z)/2))return!1;for(let y=0;y<8;y++)if(!g(y&1?x.x:E.x,y&2?x.y:E.y,y&4?x.z:E.z))return!1;return!0}function b({min:E,max:x}){for(let y=0,w=0;y<i;y++,w+=4)if(d[y]>0&&A[w]*(A[w]>0?E.x:x.x)+A[w+1]*(A[w+1]>0?E.y:x.y)+A[w+2]*(A[w+2]>0?E.z:x.z)-A[w+3]>=0)return!0;return!1}return{from:l,hides:p,apart:b,through:g,solid:!0,self:n}}var{cos:Li,sin:Ba,abs:K1,PI:ug}=Math,Tn=-1.921;function Y1(e,o,n){function i(m,f,u,h,l,g,p=.004){let b=he(...m),E=he(...f).sub(b),x=E.length();E.normalize();let y=(K1(E.y)>.92?he(0,0,1):he(0,1,0)).cross(E).normalize(),w=E.clone().cross(y),v=u/2,a=h/2,B=p,C=[[-v,-a+B],[-v+B,-a],[v-B,-a],[v,-a+B],[v,a-B],[v-B,a],[-v+B,a],[-v,a-B]],I=Ba(8*g)*.246,S=Li(7*g)*.726,R=(z,k)=>{let[Q,D]=C[k%8],M=b.clone().addScaledVector(E,x*z).addScaledVector(y,Q).addScaledVector(w,D),L=M.z<.798?.63:1,N=.53+.29*(1+D/a)+.18*K1(Q)/v+.06*Li(g);return o(M,l,L*N,x*(z-.5)+I,S+.73*D+.64*Q,-42,g)},T=e.mark().vertex;for(let z=0;z<8;z++)R(0,z),R(1,z);for(let z=0;z<8;z++){let k=T+z*2,Q=T+(z+1)%8*2;e.face(k,Q,k+1,Q+1,!1),z>0&&z<7&&(e.face(T,Q,k,void 0,!1),e.face(T+1,k+1,Q+1,void 0,!1))}for(let z=0;z<16;z+=4){let k=T+z,Q=T+(z+4)%16;e.farFace(k,Q,k+1,Q+1)}e.farFace(T,T+12,T+4,T+8),e.farFace(T+1,T+5,T+13,T+9)}function d(m,f,u,h){e.grid(3,8,(l,g)=>{let p=lt*l,b=h*(1-.93*g*g*g),E=he(m+b*Li(p),f+b*Ba(p),u+h*(1.71*g-1.56*g*g)-.001);o(E,g===1?5650464:g>0?13215074:5390387,.95+.31*Ba(p))},!1)}let A=Tn;for(let m of[-1,1]){let f=A+m*.322;i([f,.239,.746],[f,.436,.746],.049,.093,6571570,2),i([f,.386,.738],[f,.386,1.062],.062,.034,7557691,5),i([f,.267,.77],[f,.379,.997],.041,.036,7557691,6),d(f,.252,.793,.007)}i([A-.482,.413,.888],[A+.482,.413,.888],.328,.028,7557691,4),i([A-.478,.504,.769],[A+.478,.504,.769],.031,.153,6571570,1);for(let m of[-1,1]){let f=A+m*.474;i([f,.497,.747],[f,.497,1.023],.036,.177,8476727,m+4),i([f,.59,.74],[f,.59,1.028],.058,.03,9727815,m+7)}i([A-.492,.459,1.038],[A+.492,.459,1.038],.038,.084,8476727,3),i([A-.492,.544,1.038],[A+.492,.544,1.038],.038,.084,8476727,6),i([A-.5,.421,1.042],[A+.5,.421,1.042],.049,.021,6767919,8),i([A-.512,.59,1.043],[A+.512,.59,1.043],.058,.03,9727815,7);for(let m of[-1,1])for(let f of[.461,.536])d(A+m*.466,f,1.057,.006);e.grid(5,21,(m,f)=>{let u=.562+.008*Ba(ug*f)+.004*Ba(27*m+4*f)+.003*Li(28*f+m),h=he(A+(m-.5)*.932,u,1.026-.247*f);o(h,n(4732704,6309936,f),.64+.18*Ba(13*m+6*f),2*m-1,f,-85,0)},[3,2])}var{cos:je,sin:ke,abs:_i,PI:fo}=Math,dg=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],Mc=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],hg=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function Ia(e,o,n,t){return r=>{let s=1-r;return e.clone().multiplyScalar(s*s*s).addScaledVector(o,3*s*s*r).addScaledVector(n,3*s*r*r).addScaledVector(t,r*r*r)}}function j1(e,o=[]){let n=[],t=new at,r=new at,s=[{vertex:0,near:0,far:0}],c=(x,y,w)=>t.set(x).lerp(r.set(y),w),i=he(0,0,0),d=0,A=0;function m(x,y,w=1,v=0,a=0,B=0,C=0){let I=e.point(i.set(x.x+d,x.y-A,x.z),y,w);return n.push(Math.round(127*v),Math.round(127*a),B,Math.round(125*ke(C*19.3))),I}function f(x,y,w,v,a){let B,C,I;e.grid(v,4,(S,R,T)=>{if(!T){B=x(R);let D=x(R+.001).sub(x(R-.001)).normalize();C=D.clone().cross(he(1,0,.47)).normalize(),I=D.cross(C)}let z=lt*S,k=y+(w-y)*R,Q=B.clone().addScaledVector(C,k*je(z)).addScaledVector(I,k*ke(z));m(Q,c(4608817,9349972,R),.86+.26*je(z+.5),2*S-1,R,0,a)},[1,v>7?4:3])}function u(x,y,w,v,a,B,C=!1){let I=je(y),S=ke(y),R=.59*ke(B*7),T=ke(B*3.4)>.26,z=C?T?5276754:9675598:T?7379288:10990417,k=C?4:w>.105?7:5,Q=C?2:4;e.grid(k,Q,(D,M)=>{let L=2*D-1,N=_i(L),W=ke(fo*(.005+.99*M)),$=.96+.046*ke(M*27+B)+.043*ke(M*35+L),J=C?1+.13*ke(11*M+B)+.086*je(7*M):1,re=v*J*W**(C?.62:.86)*(.54+.97*M)*L*$,q=M*w,Z=.218*w*ke(B*4)*M*M,oe=R+.53*ke(B*6+.7)*M+.128*ke(7*M+B),ie=re*je(oe)+Z,ee=a*M+w*(.26*ke(M*fo*.97)-.095*M*M)+re*ke(oe)+v*W*(.163*N+.132*ke(M*8+B)*L),O=x.clone().add(he(I*q-S*ie,ee,S*q+I*ie));O.z=Math.max(.818,O.z);let Y=T?1129520:1327920,G=(.192+.73*M)*(.93+.15*ke(B)),V=.61+.28*M+.23*je(y),P=(C?.98:1.06)*V*(1-.22*L+.14*N+.09*ke(M*7+B))*(.58+.51*Math.min(1,Math.max(0,(O.y-.54)*6.9)));m(O,c(Y,z,G),P,L,M,42,B)},[Q,Math.ceil(k/2)])}function h(x,y,w){let[v,a,B,C,I,S,R,T,z,k]=x,Q=k>1,D=he(Tn+v,a,B),M=he(C,I,S).normalize(),L=he(0,1,0).cross(M).normalize(),N=M.clone().cross(L),W=O=>L.clone().multiplyScalar(je(O)).addScaledVector(N,ke(O)),$=(O,Y,G)=>D.clone().addScaledVector(M,R*Y).addScaledVector(W(O),R*G),J=w*3.81,re=y.clone().lerp(D,.43).add(he(.03*ke(w),.024,-.019*je(w*4))),q=Ia(y,re,$(0,-1.06,0),D);f(q,.0039,.0027,8,w);let Z=Math.atan2(B-y.z,Tn+v-y.x);for(let O=0;O<(Q?1:3);O++){let Y=.229+O*.176+.026*ke(w),G=.096+.021*je(w*7+O)-.017*O,V=Z+(O%2?1:-1)*(1.14+.45*je(w+O));u(q(Y),V,G,G*(.298-.022*O),.034-.005*O+.022*je(w*6+O),w+2.16*O)}for(let O=0;O<5;O++){let Y=J+O*lt/5,G=W(Y-fo/2);e.grid(4,2,(V,P)=>{let F=2*V-1,_=-.195+.255*P+(Q?.56*P*P:-.082*P*P),U=.036+(Q?.388:.516)*ke(P*1.78),ne=$(Y,_,U).addScaledVector(G,R*.15*F*(.04+ke(P*fo)));m(ne,c(3167288,9083457,P),V===.5?1.14:.81,F,P,0,Y)},!1)}let[oe,ie,ee]=dg[T];for(let O=0;O<z;O++){let Y=J+2.49*O,G=J+O*lt/z+.078*je(Y*6),V=W(G-fo/2),P=W(G),F=.973+.064*je(Y*3),_=(Q?.317:ke(fo/z)*.99)*(.94+.14*ke(Y*7)),U=k+.11*ke(Y*4)+.103*(O%2),ne=.129*je(Y*5);e.grid(Q?4:8,Q?4:8,(se,te)=>{let ce=2*se-1,le=_i(ce),pe=ce*ce,ge=_*(.049+ke(fo*(.009+.958*te))**.59)*(.61+.798*te),ve=te*te*te,we=.045*(1-le)**3,xe=.021*je(ce*6+Y)+.011*ke(ce*14+Y*4)-we,Pe=.038+F*te+ve*(xe-.044*pe),Ve=.012+te*(.14+U*te)+ve*(ne+.063*ke(ce*6+Y)-.19)+pe*ge*(.33+.14*je(Y))+.119*ge*ce*(ke(Y*8)+.61)+.011*te*ke(9*ce+Y*3);Q&&(Pe=.032+.38*ke(2.55*te),Ve=.012+te*1.04-.079*ve*pe);let Le=D.clone().addScaledVector(P,R*Pe).addScaledVector(V,R*ge*ce).addScaledVector(M,R*Ve),Dt=te<.5?c(oe,ie,Math.min(1,2.3*te)):c(ie,ee,2*te-1),co=(.86+.052*te+.081*je(G))*(.96+.129*ce+.087*je(2*fo*ce+Y)*te-.172*le**4);m(Le,Dt,co,ce,te,85,Y)},Q?[2,2]:[4,3])}if(Q){e.grid(3,8,(O,Y)=>{let G=$(O*lt,.788+.279*Y,.245*je(fo*.5*Y));m(G,c(oe,ie,Y),.69+.26*Y)},[2,3]);return}e.grid(4,12,(O,Y)=>{let G=O*lt,V=$(G,.026+.172*ke(fo*.5*Y),.186*je(fo*.5*Y));m(V,c(9782044,T===0?16761134:16230950,Y),.76+.42*Y+.12*ke(G),2*O-1,Y,127,J)},[3,2]);for(let O=0;O<15;O++){let Y=J+O*lt/15+.066*ke(O*7),G=.029+.008*je(Y*8),V=$(Y,.145+.044*ke(Y*7),.234+.035*je(Y*7+J)),P=$(Y,.032,.14),F=W(Y-fo/2),_=V.clone().addScaledVector(M,R*.034),U=V.clone().addScaledVector(M,-R*.034),ne=m(P.clone().addScaledVector(F,-R*.013),11883814),se=m(P.clone().addScaledVector(F,R*.013),11883814),te=m(V.clone().addScaledVector(F,-R*.013),16766055),ce=m(V.clone().addScaledVector(F,R*.013),16766055);e.face(ne,se,te,ce,!1);let le=m(_,16772225,1.34),pe=m(U,12938258),ge=O%3===1?16759848:16765510;for(let ve=0;ve<4;ve++)m(V.clone().addScaledVector(W(Y+ve*fo/2),G*R),ge,.98+.14*ke(Y+ve));for(let ve=0;ve<4;ve++){let we=pe+1+ve,xe=pe+1+(ve+1)%4;e.face(we,xe,le,void 0,!1),e.face(xe,we,pe,void 0,!1)}}}function l(x,y,w){let[v,a,B]=y,C=Math.atan2(B,v),I=he(x.x+v,a,x.z+B),S=Ia(x,x.clone().add(he(.065*v,.104,.017)),I.clone().add(he(-.36*v,.027,-.26*B)),I);f(S,.004,.0021,5,w);for(let R=0;R<6;R++){let T=R*2.4+w,z=R>>1,k=.387+.227*z+.037*(R%2),Q=.113+.023*je(T)-.009*z,D=.052-.011*z+.038*ke(4*T),M=C+(R%2?1:-1)*(.765+.481*je(T)+.26*z)+.298*ke(w);u(S(k),M,Q,Q*(.287+.059*je(3*T)),D,T)}u(I,C+.132*ke(w),.097+.028*ke(w*8),.03,.016+.027*je(w),w)}function g(x){for(let{x:w,z:v,seed:a,shoots:B,heads:C,buds:I}of x){s.push(e.mark());let S=he(Tn+w,.541,v),R=Ia(S,he(S.x,.584,v+.011),he(S.x-.025*ke(a),.617,v),he(S.x+.025*je(a),.655,v+.026));f(R,.0061,.0042,5,a);for(let T=0;T<B.length;T++){let z=a+T*.896,k=S.clone().add(he(.043*je(z*3),0,.048*ke(z)));l(k,B[T],z)}for(let T=0;T<I.length;T++)h([...I[T],5,1.18],R(.46+T*.16),a+2.35+T);for(let T=0;T<C.length;T++)h(C[T],R(.52+.148*T),a+.91*T)}for(let w=0;w<8;w++){let v=w*2.48+(x===Mc?.9:1.8),a=he(Tn-.397+.112*w,.548,.969+.019*ke(v)),B=a.clone().add(he(.026*je(v),.097+.025*ke(v*23),.051)),C=Ia(a,a.clone().add(he(0,.059,.01)),B.clone().add(he(.021,0,-.03)),B);f(C,.0029,.0023,4,v);for(let I=0;I<5;I++){let S=v+I*2.379;u(C(.641+.089*I),1.57+2.49*je(S),.096+.022*ke(S),.032,.017+.013*je(S*3),S,!0)}}s.push(e.mark());let y=x===Mc?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[w,v,a,B]of y){let C=he(Tn+w,.548,.951),I=he(C.x+.332*a,.623,1.094),S=Ia(C,C.clone().add(he(.014,.151,.061)),I.clone().add(he(-.005,.046,0)),I),R=he(C.x+a,v,1.104+.021*je(B)),T=Ia(I,I.clone().add(he(.017,.48*(v-.623),.021)),R.clone().add(he(.035*ke(B),.031,.013)),R);f(S,.003,.0026,6,B),f(T,.0026,.0013,6,B);for(let k=0;k<3;k++){let Q=B+2.4*k;u(S(.31+.189*k),1.57+ke(Q),.094+.019*ke(Q),.033,.006+.026*je(Q),Q)}let z=Math.ceil((.66-v)*29);for(let k=0;k<=z;k++){let Q=k/z,D=T(Q),M=B+3.71*k,L=(.054+.014*je(M))*(1-.32*Q),N=k===z?.21*ke(M):(k%2?1:-1)*(.794+.35*ke(M)),W=-.143+.63*je(M*3);e.grid(5,4,($,J)=>{let re=2*$-1,q=re*.413*L*ke(fo*(.005+.99*J))**.66*(1.36-.767*J),Z=L*J-.29*_i(q),oe=he(D.x+ke(N)*Z+je(N)*q,D.y-je(N)*Z+ke(N)*q,D.z+.28*L*ke(fo*J)+.24*_i(q)+W*q+.25*Z),ee=k>=z-2?10795347:je(M)>.49?7442767:6133577;m(oe,c(1654311,ee,.36+.63*J),.834-.197*re+.127*ke(M*7),re,J,42,M)},[4,3])}}Y1(e,m,c)}g(Mc),d=5.838-Tn,A=.043,g(hg);let p=e.finish("Kitchen wildflowers"),b=p.geometry,E=new Int8Array(4*b.attributes.position.count);E.set(n,s[1].vertex*4);for(let x=0;x<o.length;x+=5)E.set([Math.round(127*o[x+1]),Math.round(127*Math.min(1,o[x+2])),o[x+3],Math.round(125*ke(o[x+4]*19.3))],o[x]*4);return b.setAttribute("floret",new ff(E,4,!0)),mg(p,s,e.mark()),p}function mg(e,o,n){let t=e.geometry,r=t.attributes.position,s=he(0,0,0),c=new We,i=new Ao;for(let w=0;w<o.length;w++){let v=o[w],a=(o[w+1]??n).vertex;v.box=new ht;for(let B=v.vertex;B<a;B++)v.box.expandByPoint(s.fromBufferAttribute(r,B));v.box.expandByScalar(.195),v.wide=v.box.clone().expandByScalar(.15)}let d=null;e.onBeforeShadow=()=>{let w=e.userData.lod;w.near===t.index&&!t.drawRange.start&&t.drawRange.count===1/0&&(d=t.index,t.setIndex(w.far))},e.onAfterShadow=()=>{d&&t.setIndex(d),d=null};let{near:A,far:m}=e.userData.lod,f=o[1].near-o[1].far,u=new Se(new A.array.constructor(m.count+f),1);u.array.set(A.array.subarray(0,o[1].near)),u.array.set(m.array.subarray(o[1].far),o[1].near);for(let w of[...o,n])w.mixed=w.far?w.far+f:0;let h=he(Tn,.705,.924),l=he(5.838,.662,.924),g=he(0,0,0),p=!1,b=!1,E=null,x=he(4.666,1.216,-8.097),y=(w,v)=>s.copy(w).applyMatrix4(e.matrixWorld).distanceToSquared(g)>v*v;e.onBeforeRender=(w,v,a)=>{if(t.drawRange.start||t.drawRange.count!==1/0||a.isArrayCamera||t.index!==A&&t.index!==m)return;let B=t.index===A?"near":"far";g.setFromMatrixPosition(a.matrixWorld),B==="near"&&y(h,6)&&y(l,6)&&(B=y(x,6)?"far":"mixed",t.setIndex(B==="far"?m:u),b=!0),c.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(c);let C=0,I=o.length;E||=xs(new We);let S=!e.userData.seenThrough?.()&&E.from(s.copy(g).applyMatrix4(c.copy(e.matrixWorld).invert())),R=z=>!i.intersectsBox(z.box)||S&&E.self.hides(z.wide);for(;C<I&&R(o[C]);)C++;for(;I>C+1&&R(o[I-1]);)I--;if(!C&&I===o.length)return;let T=(o[C]??n)[B];t.setDrawRange(T,(o[I]??n)[B]-T),p=!0},e.onAfterRender=()=>{b&&t.setIndex(A),b=!1,p&&t.setDrawRange(0,1/0),p=!1}}function J1(e){e.uniforms.uGardenBrush=rn(),e.uniforms.uTimber=rr(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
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
    }`)}var{sin:Ne,cos:Rt,abs:pg,PI:Rr}=Math,ys={x:1.466,y:2.511,z:-8.026,pitch:.36},gg=[.12,.42,.68,.88,.99,1,.86,.4],vg=[.1,.42,.74,.93,.97,.78,.46,.02];function $1(e,o,n,t,r,s,c,i,d,A=!1){let m=A?gg:vg,f=m.length-1;e.grid(f,4,(u,h,l,g)=>{let p=2*u-1,b=Math.abs(p),E=A?0:.05*Ne(h*23+d)+.04*Ne(h*37+p*2),x=m[g]*(1+E*b),y=h*h*h,w=A?h+y*(.05*b-.075*(1-b)**2+.02*Ne(p*7+d)):h-.03*b*h,v=A?(.52*p*p*x+h*h)*.64+y*(.1*Ne(p*4+d)-.16*b*b)+.06*Ne(d*3)*p:(.3*b*x+h*h)*.64+.1*b*Ne(h*15+d+p*2)*x,a=n.clone().addScaledVector(t,w).addScaledVector(r,p*x).addScaledVector(s,v);o(e.point(a,Fi(c,i,h),(A?.98+.05*p:1.04-.09*p-.05*b)*(.78+.3*h)),p,h,A?85:42,d)},[4,A?5:4])}var xg=new at,yg=new at,Fi=(e,o,n)=>xg.set(e).lerp(yg.set(o),Math.min(1,n*1.55)),X1=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function wg(e,o,n,t,r,s,c,i,d,A){e.grid(X1.length-1,2,(m,f,u,h)=>{let[l,g]=X1[h],p=2*m-1,b=u===1?Math.max(0,l):l,E=.2*Ne(Rr*Math.max(0,l))-.17*l*l,x=n.clone().addScaledVector(r,c*b).addScaledVector(t,c*g*p).addScaledVector(s,c*(E-.24*g*Math.abs(p)));o(e.point(x,Fi(i,d,.18+.62*g*Math.abs(p)+.3*Math.max(0,l)),(u===1?1.26:.88+.14*p)*(.86+.12*Rt(A*5))),p,Math.max(0,l),42,A)},[2,3])}function Eg(e,o,n,t,r,s,c,i=5){let d=t.clone().normalize(),A=he(0,1,0).cross(d).normalize(),m=d.clone().cross(A);for(let u=0;u<i;u++){let h=lt*u/i+c,l=r*(i===5?.54:.31),g=A.clone().multiplyScalar(Rt(h)).addScaledVector(m,Ne(h)).multiplyScalar(r*(1+.13*Ne(u*13+c))),p=m.clone().multiplyScalar(Rt(h)*l).addScaledVector(A,-Ne(h)*l);$1(e,o,n,g,p,d.clone().multiplyScalar(r*(.39+.26*Rt(5*u+c))),...s,c+u*2.4,!0)}let f=(u,h,l)=>n.clone().addScaledVector(d,r*h).addScaledVector(A,r*l*Rt(u)).addScaledVector(m,r*l*Ne(u));e.grid(3,8,(u,h)=>{let l=u*lt;o(e.point(f(l,.02+.17*Ne(Rr*.5*h),.19*Rt(Rr*.5*h)),Fi(10115614,15905340,h),.78+.36*h+.1*Ne(l)),2*u-1,h,127,c)},[2,3]);for(let u=0;u<11;u++){let h=u*lt/11+c,l=.17+.05*Ne(u*7),g=.27+.04*Rt(u*5+c),p=e.point(f(h,l-.03,g-.045),14257954,.9),b=e.point(f(h-.13,l+.02,g),16764764,1),E=e.point(f(h+.13,l+.02,g),15773754,1),x=e.point(f(h,l+.05,g+.045),16770442,1.1);e.face(p,b,E,x,!1)}}function Z1(){let e=hs({lod:!0}),o=[],n=(c,i,d,A,m)=>o.push(c,i,d,A,m),t=[14268539,16773589],r=[12546915,15314325],s=1.09;e.grid(3,24,(c,i)=>{n(e.point(he(3.71+1.91*c,s+.007*Ne(Rr*i)+.0035*Ne(41*c+4*i)+.003*Rt(29*i+23*c),-8.178+.332*i),Fi(4140828,5915949,i),.62+.17*Ne(31*c+6*i)),2*c-1,i,-85,0)},[3,3]);for(let[c,i,d,A,m]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let f=he(c,1.137,-8.051+.034*Ne(A)),u=he(c,s-.004,f.z);for(let h=0;h<18;h++){let l=A+h*2.4,g=.095+.07*(.5+.5*Ne(h*4+A)),p=he(g*Ne(l)+d*.5,i*(.48+.48*Rt(h*3.7))+.055,g*Rt(l)-.042),b=f.clone().addScaledVector(p,.31);e.tube(u,b,.0038,.0024,6844732,4,!1);let E=.029+.012*(.5+.5*Ne(h*2.3+A));$1(e,n,b,p,he(E*Rt(l),.012*Ne(h),-E*Ne(l)),he(.002,-.105,-.029),h%3?4807993:4875079,h%3?9281112:9218677,l)}for(let h of m){let l=f.clone().add(he(d*.36+.055*Rt(h),.141,-.06+.033*Ne(h))),g=l.clone().add(he(.073*Ne(h)+d,i+.053*Rt(4*h),-.084+.063*Rt(h)));e.tube(u,l,.004,.003,7963731,5,!1),e.tube(l,g,.003,.002,9543773,5,!1),kf(e,l,h,.017,.054,.083,5598023,10200425,.019);let p=A===3||A===5||A===7||A===15;Eg(e,n,g,he(.72*Ne(h),.61+.44*Ne(3*h),-.87),.037+.011*Rt(7*h),p?r:t,h,p?5:8)}}for(let[c,i,d,A]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let m=u=>he(c+d*u+.024*Ne(u*6+c*4),1.205+.035*Ne(Rr*Math.min(1,u*5))-i*u,-8.185-.095*Math.min(1,u*5)-.012*Ne(u*7+c*9)),f=m(0);e.tube(he(c-.01,s-.004,-8.115),f,.0036,.0034,7039551,4,!1);for(let u=1;u<=A;u++){let h=u/A,l=m(h),g=u*2.4+c*31,p=u%2?1:-1;e.tube(f,l,.0034-.0016*h,.0032-.0018*h,7039551,4,!1);let b=(.066-.026*h)*(1+.16*Ne(g)),E=p*(.62+.34*Ne(g*1.7))*(1-.45*(u===A)),x=he(Rt(E),-Ne(E),.16*Ne(g*2.3)).normalize(),y=he(.25*p*Rt(g),.34+.16*Ne(g*3),-1).normalize(),w=y.clone().cross(x).normalize();w.y>0&&w.negate();let v=l.clone().addScaledVector(x,p*(.026-.012*h)).add(he(0,.006,-.012-.006*Ne(g)));wg(e,n,v,x,w,y,b,h>.8?6586943:u%2?2902581:4088640,h>.8?11846760:u%2?6061385:9415004,g),f=l}}return j1(e,o)}var Qc={x:[3.966,5.366],old:(e,o,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&o>.64&&o<.87&&n>-8.09&&n<-7.8};function eu(){let e=hs({lod:!0}),o=5260085,n=8743241;function t(c,i,d,A,m,f,u,h=0){let l=[];for(let p of[-1,1])for(let b of[-1,1])for(let E of[-1,1]){let x=b*m*.5,y=E*f*.5;l.push(he(c+p*A*.5,i+x*Rt(h)-y*Ne(h),d+y*Rt(h)+x*Ne(h)))}function g(p,b,E,x,y){let w=e.point(l[p],u,y),v=e.point(l[b],u,y);e.face(w,v,e.point(l[E],u,y),e.point(l[x],u,y))}g(0,2,4,6,1),g(1,5,3,7,.68),g(0,1,2,3,.61),g(4,6,5,7,.84),g(2,3,6,7,1.23),g(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let c of[4.6655,-1.6345])for(let i of[-1,1]){let d=c+i*.857,A=2.815+.011*Ne(6*d);for(let m=0;m<5;m++){let f=m*13+d,u=d+(m-2)*.099,h=A+.009*Rt(f*4),l=1.277+.012*Ne(f*7);t(u,h+l*.5,-7.854,.097,l,.061,r[(m+(i===1?2:0))%5]);for(let g=0;g<7;g++){let p=u+.043*Ne(7*g+f),b=h+(g%2?1.276:0),E=(g%2?-1:1)*(.062+.057*Ne(3*g+f)),x=-7.8856,y=e.point(he(p-.008,b,x),11442037),w=e.point(he(p+.006,b,x),11836280);e.face(y,w,e.point(he(p+.003,b+E,x),9011560))}}for(let m of[.19,1.071]){let f=A+m;t(d,f,-7.901,.5,.079,.039,7633766),t(d,f+.038,-7.926,.5,.009,.009,10921346),t(d-i*.117,f,-7.926,.31,.028,.011,o),e.tube(he(d-i*.267,f-.038,-7.92),he(d-i*.267,f+.038,-7.92),.014,.014,o,7);for(let u of[0,.19])e.blob(d-i*u,f,-7.935,.01,.01,.005,10059869,0,4)}}let s=ys.x;for(let c of[-1,1]){let i=s+.643*c;t(i,2.33,-7.837,.063,.394,.081,6902584),t(i,2.449,-8.046,.058,.062,.47,8020550,-ys.pitch),t(i,2.321,-8.036,.064,.063,.428,n,.56)}for(let c=0;c<10;c++){let i=s+(c-4.5)*.165,d=.011*Rt(c*1.35)-.016*Ne(c*Rr/9);t(i,ys.y+d*.4,ys.z,.163,.044,.598+.016*Ne(c*3),[8744275,9599835,9008734][c%3],-ys.pitch)}t(s,2.373,-8.289,1.683,.079,.054,7757896),t(s,2.417,-8.302,1.695,.019,.058,10127725);for(let c of Qc.x){t(c,.706,-7.806,.062,.3,.052,6046258),t(c,.836,-7.964,.056,.04,.3,6703670);let i=7,d=.021,A=[];for(let m=0;m<=i;m++){let f=m/i*Rr/2,u=.232,h=.594+u*Ne(f),l=-7.826-.25*(1-Rt(f)),g=he(0,.25*Ne(f),u*Rt(f)).normalize(),p=.019+.007*pg(2*m/i-1);A.push([-1,1].map(b=>[-1,1].map(E=>he(c+E*d,h+b*p*g.y,l+b*p*g.z))))}for(let m=0;m<i;m++){let[f,u]=[A[m],A[m+1]],h=6440757,l=.62+.4*m/i,g=(p,b,E,x,y)=>e.face(e.point(p,h,y),e.point(b,h,y),e.point(E,h,y),e.point(x,h,y));g(f[0][0],f[0][1],u[0][0],u[0][1],1.25-l*.5),g(f[1][1],f[1][0],u[1][1],u[1][0],l),g(f[0][1],f[1][1],u[0][1],u[1][1],.88),g(f[1][0],f[0][0],u[1][0],u[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Ni=1e-4,zn=48;function tu(e,o,n=[]){let t=new Int16Array(e*4);for(let c=0;c<e;c++)t[c*4+3]=1;let r=new Int8Array(e).fill(-1),s=new Uint32Array(e);return o.forEach(({ids:c},i)=>c.forEach((d,A)=>{r[d]=i,s[d]=A})),o.forEach(({ids:c,at:i},d)=>{let A=c.map(i),m=0,f=0;for(let[v,a]of A)m=Math.max(m,v),f=Math.max(f,a);let u=new Float32Array(zn).fill(-1),h=new Float32Array(zn).fill(9),l=new Float32Array(zn).fill(-9),g=(v,a)=>Math.min(zn-1,Math.max(0,Math.floor(v/a*zn))),p=(v,a)=>{let B=g(v,m),C=g(a,f);u[B]=Math.max(u[B],a),h[C]=Math.min(h[C],v),l[C]=Math.max(l[C],v)};for(let[v,a]of A)p(v,a);for(let v=0;v<n.length;v++){let a=n[v],B=n[v%3===2?v-2:v+1];if(a>B||r[a]!==d||r[B]!==d)continue;let[C,I]=A[s[a]],[S,R]=A[s[B]],T=Math.ceil(2*zn*Math.max(Math.abs(S-C)/m,Math.abs(R-I)/f));for(let z=1;z<T;z++)p(C+(S-C)*z/T,I+(R-I)*z/T)}let b=v=>v.map((a,B)=>{let C=[v[B-1],a,v[B+1]].filter(I=>I!==void 0&&Math.abs(I-a)<.03);return C.reduce((I,S)=>I+S,0)/C.length}),E=b(u),x=b(h),y=b(l),w=(v,a,B)=>{let C=Math.min(zn-1,Math.max(0,a/B*zn-.5)),I=Math.floor(C),S=Math.min(zn-1,I+1);return Math.abs(v[I]-v[S])>.05?v[g(a,B)]:v[I]+(v[S]-v[I])*(C-I)};A.forEach(([v,a],B)=>{let C=Math.max(0,Math.min(w(E,v,m)-a,v-w(x,a,f),w(y,a,f)-v)),I=c[B]*4;t[I]=v/Ni,t[I+1]=a/Ni,t[I+2]=C/Ni,t[I+3]=d+2})}),t}var Bg=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${Tf}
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
`;function ou(e){let o=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(t,r)=>{o?.call(e,t,r),t.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Ni}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),t.fragmentShader=`varying highp vec4 vCloth;
`+Bg+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:kr,cos:ba,PI:su,min:Dr,max:Sa,abs:Ca,hypot:nu,asin:Ig,floor:bg}=Math,Rc=su*2,kc=(e,o,n)=>{let t=Dr(1,Sa(0,(n-e)/(o-e)));return t*t*(3-2*t)},jt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},Cg=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Hi=e=>{let o=Dr(21.9999,Sa(0,(e+2.75)/.25)),n=bg(o),t=o-n,r=A=>Cg[Dr(22,Sa(0,A))],[s,c,i,d]=[r(n-1),r(n),r(n+1),r(n+2)];return c+.5*t*(i-s+t*(2*s-5*c+4*i-d+t*(3*(c-i)+d-s)))},Dc=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],Ln={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},Sg=(e,o,n)=>{let t=e-jt.mid[0],r=n-jt.mid[1],s=t*jt.along[0]+r*jt.along[1];return[s,t*jt.across[0]+r*jt.across[1]-jt.off,o-Hi(s)]},Gi=(e,o,n)=>[jt.mid[0]+e*jt.along[0]+(o+jt.off)*jt.across[0],n+Hi(e),jt.mid[1]+e*jt.along[1]+(o+jt.off)*jt.across[1]];function iu(e,o){let n=e.attributes.position,t=n.count,r=new Uint8Array(t),s=[];for(let c=0;c<t;c++){let[i,d,A]=Sg(n.getX(c),n.getY(c),n.getZ(c));if(Ca(i)>2.6||A<-.2||A>.075||Ca(d)>.11)continue;let m=Dc[0];for(let p of Dc)Ca(p[0]-i)<Ca(m[0]-i)&&(m=p);let f=Ca(i-m[0]),u=o(c),h=i>2.262||i<-2.475,l=(!u||h)&&nu(d,A)<(h?.024:.0175),g=!u&&f<.034&&A>.004;if(l||g){r[c]=1;let p=Dr(1,.0028/Sa(1e-4,nu(d,A))),b=f<(h?.3:.17)?m[0]+Math.sign(i-m[0])*Dr(f,.016):i;n.setXYZ(c,...Gi(b,d*p,A*p))}else{let p=(1-kc(.013,.062,f))*(1-kc(-.08,-.165,A));if(p>0){let b=Sa(-Ln.nip,Dr(Ln.nip,d*.16));n.setXYZ(c,...Gi(i,d+(b-d)*p,A))}}!u&&f<(Ca(i)>2.45?.07:.3)&&s.push(c)}return n.needsUpdate=!0,{strays:s,gone:r,thin:c=>{let i=c.array,d=[];for(let A=0;A<i.length;A+=3)r[i[A]]&&r[i[A+1]]&&r[i[A+2]]||d.push(i[A],i[A+1],i[A+2]);return new Se(new i.constructor(d),1)}}}var ru=0,au=1,Mg=2,Qg=3;function Rg(){let e=ua(),o=Ln.r,n=c=>{let i=c?14:6;Dc.forEach(([m,f,u],h)=>{e.id=h;let l=1+.05*kr(h*5.1),g=ba(f),p=kr(f),b=ba(u),E=kr(u);e.shift=([w,v,a])=>{let B=w*g-a*p,C=w*p+a*g;return Gi(m+B,v*b-C*E,v*E+C*b+Hi(m)-Hi(m+B))};let x=Ln.head*l,y=c?[[x,1e-4],[x-6e-4,.004],[x-.0024,.0073],[x-.0054,.0094],[x-.0086,.0098],[x-.0118,.0088],[x-.0142,.007],[x-.0162,.0064],[x-.0184,.0067],[x-.022,.008],[.019,o],[.015,o],[Ln.crotch,o]]:[[x,1e-4],[x-.004,.0088],[x-.01,.0096],[x-.016,.0064],[Ln.crotch,o]];e.net(y.length-1,i,(w,v,a,B)=>{let[C,I]=y[B],S=w*Rc;e.put([I*ba(S),I*kr(S),C],w,C,ru)}),c&&e.net(3,i,(w,v,a,B)=>{let C=w*Rc,I=o+[2e-4,.001,.001,2e-4][B];e.put([I*ba(C),I*kr(C),[.0108,.011,.0182,.0184][B]],w,B/3,Mg)});for(let w of[-1,1]){let v=c?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],a=(B,C)=>{let I=Ln.crotch+(Ln.foot*l-Ln.crotch)*B,S=o*(1-.1*B)*(B>.9?Math.sqrt(Sa(.1,1-((B-.9)/.108)**2)):1),R=.004+.003*kc(.55,1,B),T=Ig(Dr(.94,.003/S)),z=T+(su-2*T)*C;return[S*ba(z),w*(R+S*kr(z)-.003),I]};e.net(v.length-1,c?10:4,(B,C,I,S)=>e.put(a(v[S],B),.5+w*(.05+.4*B),a(v[S],B)[2],ru)),e.net(v.length-1,1,(B,C,I,S)=>e.put(a(v[S],B),B,a(v[S],B)[2],au)),c&&e.net(1,10,(B,C)=>{let I=a(1,B),S=a(1,.5);e.put(C?[0,(I[1]+S[1])/2,I[2]-8e-4]:I,B,C,au)})}}),e.shift=m=>m,e.id=20;let d=c?150:40,A=c?9:4;e.net(d,A,(m,f)=>{let u=jt.end*(2*f-1),h=m*Rc;e.put(Gi(u,jt.r*ba(h),jt.r*kr(h)),m,u,Qg)})};n(!0);let t=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,s=r.index.array;return{geometry:r,near:new Se(s.slice(0,t),1),far:new Se(s.slice(t),1)}}var kg=`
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
`;function cu(e){let{geometry:o,near:n,far:t}=Rg(),r=new Qt({side:rt,fog:!0});o.setIndex(n),o.computeBoundingSphere(),r.name="line-pegs",e(r);let s=r.onBeforeCompile,c=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(d,A)=>{s.call(r,d,A),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+kg+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>c()+"|line-pegs";let i=new _e(o,r);return i.name="The line and its pegs",i.castShadow=!0,i.receiveShadow=!1,i.userData.keepPainted=!0,i.userData.lod={near:n,far:t,on:"near"},i}var Pi=.5,lr=8;function Dg(e,o,n){let[t,r,s]=o,c=Array.from({length:Math.ceil((n-r)/Pi)},()=>[]);for(let f=0;f<e.count;f++){let u=e.getY(f);if(u<=r||u>=n)continue;let h=e.getX(f),l=e.getZ(f);Math.hypot(h-t,l-s)<4&&c[Math.floor((u-r)/Pi)]?.push(h,l)}let i=[],d=t,A=s,m=1;return c.forEach((f,u)=>{for(let h=0;h<4;h++){let l=[];for(let b=0;b<f.length;b+=2)Math.hypot(f[b]-d,f[b+1]-A)<m*1.45+.08&&l.push(f[b],f[b+1]);if(l.length<16)return;let g=b=>{let E=l.filter((x,y)=>y%2===b).sort((x,y)=>x-y);return(E[Math.floor(E.length*.03)]+E[Math.floor(E.length*.97)])/2};d=g(0),A=g(1);let p=[];for(let b=0;b<l.length;b+=2)p.push(Math.hypot(l[b]-d,l[b+1]-A));m=p.sort((b,E)=>b-E)[p.length>>1]}i.push([d,r+(u+.5)*Pi,A,m])}),i}function lu(e,o,n){let t=Dg(e,o,n);if(t.length<4)return null;let[r,s]=[t[0],t[t.length-1]];t.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),t.push([s[0],s[1]+Pi,s[2],s[3]*.8]);let c=[],i=[];return t.forEach(([d,A,m,f],u)=>{for(let h=0;h<lr;h++){let l=h/lr*Math.PI*2;if(c.push(d+f*Math.cos(l),A,m+f*Math.sin(l)),!u)continue;let g=(u-1)*lr+h,p=(u-1)*lr+(h+1)%lr;i.push(g,g+lr,p,p,g+lr,p+lr)}}),fu("Trunk shade",c,i)}function Au({garments:e,rest:o}){if(!e.length)return null;let n=[],t=[],r=new Set;for(let{patch:A,binding:m}of e){let{nx:f,ny:u}=A,h=n.length/3,l=new Set;for(let{id:g,keys:p,blend:b}of m)r.add(g),b>.3&&l.add(p[0]);n.push(...A.rest);for(let g=0;g<u-1;g++)for(let p=0;p<f-1;p++){let b=g*f+p;l.has(b)&&t.push(h+b,h+b+f,h+b+1,h+b+1,h+b+f,h+b+f+1)}}let s=o.length/3,c=[[],[]],i=1/0,d=-1/0;for(let A=0;A<s;A++)i=Math.min(i,o[A*3]),d=Math.max(d,o[A*3]);for(let A=0;A<s;A++){let m=o[A*3];!r.has(A)&&(m-i<.16||d-m<.16)&&c[m-i<.16?0:1].push(A)}for(let A of c){if(A.length<8)continue;let m=E=>{let x=A.map(y=>o[y*3+E]).sort((y,w)=>y-w);return[x[Math.floor(x.length*.05)],x[Math.floor(x.length*.95)],x[0],x[x.length-1]]},[f,u]=m(0),[,,h,l]=m(1),[g,p]=m(2),b=n.length/3;for(let E of[h,l])n.push(f,E,g,u,E,g,u,E,p,f,E,p);for(let E=0;E<4;E++){let x=(E+1)%4;t.push(b+E,b+E+4,b+x,b+x,b+E+4,b+x+4)}t.push(b+4,b+7,b+5,b+5,b+7,b+6)}return fu("Laundry shade",n,t)}function fu(e,o,n){let t=new et;t.setAttribute("position",new $e(o,3)),t.setIndex(n);let r=new _e(t,new Qt({colorWrite:!1,depthWrite:!1,side:rt}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function uu(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var du=`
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
`;var hu=`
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
`;var ws={tile:{value:null},on:{value:0}},Tg=`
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
`,zg=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return a.r + a.g / 255.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(1, 0); vec2 m = 2. * vec2(1.05, 2.1) / vec2(textureSize(uFrom, 0));
  vec2 slope = .020 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m;
  return vec4(clamp(.5 + .25 * slope, 0., 1.), up(p), at(p).b);
}
`;async function mu(e,o){let n=ha(e,Tg,o,"bark-height");await e.compileAsync(n.scene,n.camera);let t=n.paint(!1),r=ha(e,zg,o,"bark",t.texture);await e.compileAsync(r.scene,r.camera),ws.tile.value=r.paint(!0,o<1024?1:8).texture,t.dispose(),ws.on.value=1}var pu=`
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
`;var Es={tile:{value:null},on:{value:0}},Lg=`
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
`,_g=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function gu(e,o){let n=ha(e,Lg,o,"coat-height");await e.compileAsync(n.scene,n.camera);let t=n.paint(!1),r=ha(e,_g,o,"trowel",t.texture);await e.compileAsync(r.scene,r.camera),Es.tile.value=r.paint().texture,t.dispose(),Es.on.value=1}function vu(e,o,n=0){let t=new Int32Array(o*o),r=t.length,s=0,c=0,i=0;for(;i<r;){for(;c<24;)s|=(e[n++]|0)<<24-c,c+=8;let d=s>>>28,A=i+16<r?i+16:r;for(s<<=4,c-=4;i<A;i++){let m=0,f;for(;c<24;)s|=(e[n++]|0)<<24-c,c+=8;for(;(f=Math.clz32(~s))>=c;)for(m+=c,s=c=0;c<24;)s|=(e[n++]|0)<<24-c,c+=8;for(m+=f,s=s<<f<<1,c-=f+1;c<24;)s|=(e[n++]|0)<<24-c,c+=8;let u=d?m<<d|s>>>32-d:m;s<<=d,c-=d;let h=i%o;t[i]=(u&1?-(u+1>>1):u>>1)+(i<o?h?t[i-1]:0:h?t[i-1]+t[i-o]-t[i-o-1]:t[i-o])}}return t}function xu(e){let o=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,o)).trimEnd()),t=new Uint8Array(e,4+o),r=vu(t,n.island.N),s=vu(t,n.ground.N,n.island.bytes),c=({N:i,x0:d,z0:A,cw:m,ch:f},u)=>{let h=new Float32Array(r.length);for(let l=0;l<h.length;l++)h[l]=(r[l]+(u?u[l]:0))/n.scale;return{N:i,x0:d,z0:A,cw:m,ch:f,h}};return{island:c(n.island),ground:c(n.ground,s),profile:n.profile}}var zo={};zo.supported=!0;zo.ready=Promise.resolve();function To(e){if(!e)throw new Error("Assertion failed")}function Oi(e){return(e&1)!==0?~(e>>>1):e>>>1}zo.decodeVertexBuffer=(e,o,n,t,r)=>{To(t[0]===160||t[0]===161);let s=t[0]&15,c=Math.min(8192/n&-16,256),i=new Uint8Array(c*n),d=s===0?n:n+n/4,A=t.length-d,m=t.slice(A,A+n),f=s===0?null:t.slice(A+n,A+d),u=1,h=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let g=0;g<o;g+=c){let p=Math.min(o-g,c),b=(p+15&-16)>>>4,E=(b+3&-4)>>>2,x=u;u+=s===0?0:n/4,i.fill(0);for(let y=0;y<n;y++){let w=y*p,v=s===0?0:t[x+(y>>>2)]>>>((y&3)<<1)&3;if(v===2)continue;if(v===3){i.set(t.subarray(u,u+p),w),u+=p;continue}let a=u;u+=E;for(let B=0;B<b;B++){let C=t[a+(B>>>2)]>>>((B&3)<<1)&3,I=h[s===0?0:v+1][C],S=w+(B<<4);if(I!==0)if(I===1){let R=u;u+=2;for(let T=0;T<16;T++){let z=T&7,k=t[R+(T>>>3)]>>>z&1;k===1&&(k=t[u++]),i[S+T]=k}}else if(I===2){let R=u;u+=4;for(let T=0;T<16;T++){let z=6-((T&3)<<1),k=t[R+(T>>>2)]>>>z&3;k===3&&(k=t[u++]),i[S+T]=k}}else if(I===4){let R=u;u+=8;for(let T=0;T<16;T++){let z=4-((T&1)<<2),k=t[R+(T>>>1)]>>>z&15;k===15&&(k=t[u++]),i[S+T]=k}}else i.set(t.subarray(u,u+16),S),u+=16}}for(let y=0;y<p;y++){let w=g+y;for(let v=0;v<n;v+=4){let a=s===0?0:f[v>>>2]&3;if(To(a!==3),a===0)for(let B=v;B<v+4;B++){let C=Oi(i[B*p+y]),I=m[B]+C&255,S=w*n+B;e[S]=m[B]=I}else if(a===1)for(let B=v;B<v+4;B+=2){let C=Oi(i[B*p+y]+(i[(B+1)*p+y]<<8)),I=m[B]+(m[B+1]<<8);I=I+C&65535;let S=w*n+B;e[S]=m[B]=I&255,e[S+1]=m[B+1]=I>>>8}else if(a===2){let B=v,C=i[B*p+y]+(i[(B+1)*p+y]<<8)+(i[(B+2)*p+y]<<16)+(i[(B+3)*p+y]<<24),I=m[B]+(m[B+1]<<8)+(m[B+2]<<16)+(m[B+3]<<24),S=f[v>>>2]>>>4;I=I^(C>>>S|C<<32-S);let R=w*n+B;e[R]=m[B]=I&255,e[R+1]=m[B+1]=I>>>8&255,e[R+2]=m[B+2]=I>>>16&255,e[R+3]=m[B+3]=I>>>24}}}}let l=Math.max(d,s===0?32:24);if(To(u==t.length-l),r==="OCTAHEDRAL"){To(n===4||n===8);let g=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),p=n===4?127:32767;for(let b=0;b<4*o;b+=4){let E=g[b+0],x=g[b+1],y=g[b+2];E/=y,x/=y;let w=1-Math.abs(E)-Math.abs(x),v=Math.max(-w,0);E-=E>=0?v:-v,x-=x>=0?v:-v;let a=p/Math.hypot(E,x,w);g[b+0]=Math.round(E*a),g[b+1]=Math.round(x*a),g[b+2]=Math.round(w*a)}}else if(r==="QUATERNION"){To(n===8);let g=new Int16Array(e.buffer);for(let p=0;p<4*o;p+=4){let b=g[p+3],E=b&3,x=Math.SQRT1_2/(b|3),y=g[p+0]*x,w=g[p+1]*x,v=g[p+2]*x,a=Math.sqrt(Math.max(0,1-y**2-w**2-v**2));g[p+(E+1)%4]=Math.round(y*32767),g[p+(E+2)%4]=Math.round(w*32767),g[p+(E+3)%4]=Math.round(v*32767),g[p+(E+0)%4]=Math.round(a*32767)}}else if(r==="EXPONENTIAL"){To((n&3)===0);let g=new Int32Array(e.buffer),p=new Float32Array(e.buffer);for(let b=0;b<n*o/4;b++){let E=g[b],x=E>>24,y=E<<8>>8;p[b]=2**x*y}}else if(r==="COLOR"){To(n===4||n===8);let g=(1<<n*2)-1,p=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,o*4),b=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,o*4);for(let E=0;E<o*4;E+=4){let x=p[E+0],y=b[E+1],w=b[E+2],v=p[E+3],B=(1<<31-Math.clz32(v)+1)-1,C=x+y-w,I=x+w,S=x-y-w,R=v&B>>1;R=R<<1|R&1;let T=g/B;p[E+0]=Math.round(C*T),p[E+1]=Math.round(I*T),p[E+2]=Math.round(S*T),p[E+3]=Math.round(R*T)}}};function Ot(e,o){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=o}zo.decodeIndexBuffer=(e,o,n,t)=>{To(t[0]===225),To(o%3===0),To(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let s=o/3,c=1,i=c+s,d=t.length-16;function A(){let p=0;for(let b=0;;b+=7){let E=t[i++];if(p|=(E&127)<<b,E<128)return p}}let m=0,f=0,u=new Uint32Array(32),h=new Uint32Array(16);function l(p){return f+=Oi(p)}let g=0;for(let p=0;p<s;p++){let b=t[c++],E=b>>>4,x=b&15;if(E<15){let y=u[(E<<1)+0],w=u[(E<<1)+1],v=-1;if(x===0)v=m++,Ot(h,v);else if(x<13)v=h[x];else if(x===13)v=--f,Ot(h,v);else if(x===14)v=++f,Ot(h,v);else if(x===15){let a=A();v=l(a),Ot(h,v)}Ot(u,w),Ot(u,v),Ot(u,v),Ot(u,y),r[g++]=y,r[g++]=w,r[g++]=v}else{let y=-1,w=-1,v=-1;if(x<14){let a=t[d+x],B=a>>>4,C=a&15;y=m++,B===0?w=m++:w=h[B-1],C===0?v=m++:v=h[C-1],Ot(h,y),B===0&&Ot(h,w),C===0&&Ot(h,v)}else{let a=t[i++];a===0&&(m=0);let B=a>>>4,C=a&15;x===14?y=m++:y=l(A()),B===0?w=m++:B===15?w=l(A()):w=h[B-1],C===0?v=m++:C===15?v=l(A()):v=h[C-1],Ot(h,y),(B===0||B===15)&&Ot(h,w),(C===0||C===15)&&Ot(h,v)}Ot(u,y),Ot(u,w),Ot(u,w),Ot(u,v),Ot(u,v),Ot(u,y),r[g++]=y,r[g++]=w,r[g++]=v}}};zo.decodeIndexSequence=(e,o,n,t)=>{To(t[0]===209),To(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let s=1;function c(){let d=0;for(let A=0;;A+=7){let m=t[s++];if(d|=(m&127)<<A,m<128)return d}}let i=new Uint32Array(2);for(let d=0;d<o;d++){let A=c(),m=A&1,f=Oi(A>>>1);r[d]=i[m]+=f}};zo.decodeGltfBuffer=(e,o,n,t,r,s)=>{let c={ATTRIBUTES:zo.decodeVertexBuffer,TRIANGLES:zo.decodeIndexBuffer,INDICES:zo.decodeIndexSequence};To(c[r]!==void 0),c[r](e,o,n,t,s)};zo.decodeGltfBufferAsync=(e,o,n,t,r)=>{let s=new Uint8Array(e*o);return zo.decodeGltfBuffer(s,e,o,n,t,r),Promise.resolve(s)};function yu(e){let o=e?.polygon;if(!Array.isArray(o)||o.length<3||o.length>32||!o.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!Fg(e.center,o)||o.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function Fg(e,o){return o.every((n,t)=>{let r=o[(t+1)%o.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var wu=`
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
`;var _n=.02,Ma=9.8,Eu=new X(.84,.24,.485).normalize(),Ng=`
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
  }`,Hg=`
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
  }`,Bu=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,Gg=`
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
  }`,Pg=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${Bu}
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
  }`,Og=`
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
  }`,Wg=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,Ug=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,qg=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Vg=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${Bu}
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
  }`;function Iu({scene:e,camera:o,rand:n=Math.random}){let t=(F,_)=>F+(_-F)*n(),r=0,s=[0,1,2].map(()=>{let F={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:Eu},uSea:{value:_n},uWet:{value:1}},_=new _e(new et,new Lt({uniforms:F,vertexShader:Ng,fragmentShader:Hg,side:rt,fog:!1}));return _.visible=!1,_.frustumCulled=!1,e.add(_),{mesh:_,u:F,leap:null}}),c=s[0].mesh,i=!1;function d(F){F.material.map&&(F.material.map.colorSpace=Io);for(let _ of s)_.mesh.geometry=F.geometry,_.u.uMap.value=F.material.map;i=!0}let A=new Bf(1,1,1,48,8,!0),m=Array.from({length:6},()=>{let F={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:Eu},uC:{value:new X}},_=new _e(A,new Lt({uniforms:F,vertexShader:Gg,fragmentShader:Pg,transparent:!0,depthWrite:!1,side:rt,fog:!1}));return _.visible=!1,_.frustumCulled=!1,e.add(_),{mesh:_,u:F,t0:-1e9,life:1}}),f=new Bi(.5,40).rotateX(-Math.PI/2),u=Array.from({length:6},()=>{let F={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new X}},_=new _e(f,new Lt({uniforms:F,vertexShader:qg,fragmentShader:Vg,transparent:!0,depthWrite:!1,fog:!1}));return _.visible=!1,_.frustumCulled=!1,_.renderOrder=-1,e.add(_),{mesh:_,u:F,t0:-1e9,life:1,r:.5}}),h=new or(1,1),l=Array.from({length:8},()=>{let F={uAge:{value:0},uOpacity:{value:.2}},_=new _e(h,new Lt({uniforms:F,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Ug,transparent:!0,depthWrite:!1,fog:!1}));return _.visible=!1,_.frustumCulled=!1,e.add(_),{mesh:_,u:F,t0:-1e9,life:1.3,p:new X,size:.4}}),g=160,p=new et,b=new Float32Array(g*12),E=[];for(let F=0;F<g;F++){b.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],F*12);let _=F*4;E.push(_,_+1,_+2,_,_+2,_+3)}p.setAttribute("position",new Se(b,3)),p.setIndex(E),p.userData.dynamic=!0;let x=new Se(new Float32Array(g*12),3),y=new Se(new Float32Array(g*12),3),w=new Se(new Float32Array(g*4).fill(-1e9),1),v=new Se(new Float32Array(g*4),1);p.setAttribute("aP0",x),p.setAttribute("aV0",y),p.setAttribute("aT0",w),p.setAttribute("aSize",v);let a={uT:{value:0},uPx:{value:.001},uSea:{value:_n}},B=new _e(p,new Lt({uniforms:a,vertexShader:Og,fragmentShader:Wg,transparent:!0,depthWrite:!1,side:rt,fog:!1}));B.frustumCulled=!1,B.visible=!1,e.add(B);let C=0,I=-1;function S(F,_,U,ne=r){let se=C;C=(C+1)%g;for(let te=se*4;te<se*4+4;te++)x.setXYZ(te,F.x,F.y,F.z),y.setXYZ(te,_.x,_.y,_.z),w.setX(te,ne),v.setX(te,U);x.needsUpdate=y.needsUpdate=w.needsUpdate=v.needsUpdate=!0,I=Math.max(I,ne+1.7)}let R=null,T=0,z=[-1e9,-1e9,-1e9,-1e9];function k(F){R=F}let Q=F=>F.reduce((_,U)=>r-U.t0>U.life?U:r-_.t0>r-U.t0?_:U,F[0]),D=new X,M=new X;function L(F,_,U,ne,se=0){let te=U?1+.6*se:.45,ce=U?.8:.4,le=Q(m);le.t0=r,le.life=ce,le.mesh.position.set(F,_n-.01,_),le.mesh.visible=!0,le.u.uR0.value=U?.08:.04,le.u.uR1.value=U?.15*te:.08,le.u.uH.value=U?t(.4,.52)*te:t(.22,.3),le.u.uSeed.value=n(),le.u.uC.value.set(F,_n,_);let pe=Q(u);pe.t0=r,pe.life=U?3.2:2,pe.r=U?.55*te:.3,pe.mesh.position.set(F,_n+.004,_),pe.mesh.visible=!0,pe.u.uSeed.value=n(),pe.u.uC.value.set(F,_n,_);let ge=Math.round(U?t(22,34)*Math.min(te,1.4):t(8,12)),ve=le.u.uR1.value;for(let we=0;we<ge;we++){let xe=t(0,Math.PI*2),Pe=t(55,80)*Math.PI/180,Ve=U?t(1.5,3):t(1.1,2.2);D.set(F+Math.cos(xe)*ve*.8,_n+t(.02,.12),_+Math.sin(xe)*ve*.8),M.set(Math.cos(xe)*Math.cos(Pe)*Ve+ne.x*.15,Math.sin(Pe)*Ve,Math.sin(xe)*Math.cos(Pe)*Ve+ne.z*.15),S(D,M,t(.015,.03),r+(U?.06:0)+t(0,.05))}if(U)for(let we=0;we<3;we++){let xe=Q(l);xe.t0=r+.05*we,xe.life=t(1,1.5),xe.size=t(.35,.6)*te,xe.p.set(F+t(-.15,.15),_n+t(.1,.25),_+t(-.15,.15)),xe.u.uOpacity.value=t(.05,.1)}if(R){let we=T;T=(T+1)%4,R[we].set(F,_,0,U?1:.6),z[we]=r}}let N=new Yt,W=new Yt,$=new We,J=new X(0,1,0),re=new X(0,0,1),q=new X,Z=new X,oe=new X;function ie(F,_,U=t(0,Math.PI*2)){let ne=i&&s.find(Le=>!Le.leap);if(!ne)return!1;let se=t(.5,.66),te=t(.4,.75),ce=.55*se,le=te+ce,pe=Math.sqrt(2*le/Ma),ge=2*pe,ve=Ma*pe,we=t(1.7,2.6),xe=we/ge,Pe=(ve-Math.sqrt(ve*ve-2*Ma*ce))/Ma,Ve=n()<.55?t(.6,1):t(0,.3);return ne.leap={t0:r,L:se,dur:ge,vy:ve,vh:xe,dir:new X(Math.cos(U),0,Math.sin(U)),x0:F,z0:_,depth:ce,tOut:Pe,tIn:ge-Pe,roll:(n()<.5?-1:1)*(.15+.75*Ve),slap:Ve,kick:n()<.5?-1:1,phase:t(0,6.28),crossed:0},ne.mesh.scale.setScalar(se),ne.mesh.visible=!0,!0}let ee=[];function O(F){if(!i)return!1;let _=r,U=t(0,Math.PI*2),ne=null;for(let se of F){let te=se===ne;ne=se,te||(U=t(0,Math.PI*2)),ee.push({at:_,x:se.x+(te?t(-1.6,1.6):0),z:se.z+(te?t(-1.6,1.6):0),a:U+t(-.5,.5)}),_+=te?t(.25,1.1):t(.4,2.2)}return!0}function Y(F,_,U){return U.set(F.x0+F.dir.x*F.vh*_,_n-F.depth+F.vy*_-.5*Ma*_*_,F.z0+F.dir.z*F.vh*_)}function G(F,_){let U=F.leap,ne=r-U.t0,se=F.u;if(ne>U.dur+.25){F.leap=null,F.mesh.visible=!1;return}Y(U,ne,F.mesh.position);let te=Math.max(0,ne-.05);Z.set(U.dir.x*U.vh,U.vy-Ma*te,U.dir.z*U.vh),$.lookAt(Z,q,J),N.setFromRotationMatrix($);let ce=Math.min(1,Math.max(0,(ne-U.tOut)/Math.max(U.tIn-U.tOut,.01)));N.multiply(W.setFromAxisAngle(re,U.roll*(ce*ce*(3-2*ce)))),F.mesh.quaternion.copy(N);let le=ne-U.tOut,pe=ne<U.tOut?1:Math.exp(-Math.max(0,le)/.12);U.phase+=_*(ne<U.tOut?8:5)*6.2832,se.uPhase.value=U.phase,se.uAmp.value=.1*pe+.012,se.uFlex.value=U.kick*.5*(.15*V(.55,.95,ce)-.1*Math.exp(-Math.max(0,le)/.1)*(ne>U.tOut?1:0)),le>0&&le<.22&&n()<Math.min(1,_*50)&&(F.mesh.localToWorld(oe.set(0,0,-.42)),S(oe,Z.clone().multiplyScalar(.5).add(M.set(t(-.4,.4),t(-.2,.5),t(-.4,.4))),t(.025,.045))),U.crossed===0&&ne>=U.tOut&&(U.crossed=1,Y(U,U.tOut,D),L(D.x,D.z,!1,Z)),U.crossed===1&&ne>=U.tIn&&(U.crossed=2,Y(U,U.tIn,D),L(D.x,D.z,!0,Z,U.slap))}function V(F,_,U){let ne=Math.min(1,Math.max(0,(U-F)/(_-F)));return ne*ne*(3-2*ne)}function P(F){r+=F;for(let _=ee.length-1;_>=0;_--)if(r>=ee[_].at){let U=ee.splice(_,1)[0];ie(U.x,U.z,U.a)}for(let _ of s)_.leap&&G(_,F);for(let _ of m){let U=(r-_.t0)/_.life;_.mesh.visible=U>=0&&U<=1,_.mesh.visible&&(_.u.uAge.value=U)}for(let _ of u){let U=(r-_.t0)/_.life;_.mesh.visible=U>=0&&U<=1,_.mesh.visible&&(_.u.uAge.value=U,_.mesh.scale.setScalar(2*_.r*(.45+.55*(1-Math.pow(1-Math.min(1,U*3),2)))))}for(let _ of l){let U=(r-_.t0)/_.life;_.mesh.visible=U>=0&&U<=1,_.mesh.visible&&(_.u.uAge.value=U,_.mesh.position.copy(_.p).y+=.12*U*_.life,_.mesh.quaternion.copy(o.quaternion),_.mesh.scale.setScalar(_.size*(.7+.6*U)))}if(B.visible=r<I,a.uT.value=r,B.visible&&(a.uPx.value=2*Math.tan(o.fov*Math.PI/360)/(globalThis.innerHeight||720)),R)for(let _=0;_<4;_++){let U=r-z[_];U>4.5?R[_].w=0:R[_].z=U}}return{fish:c,fishes:s.map(F=>F.mesh),setModel:d,setRipples:k,start:ie,school:O,update:P,splash:L,parts:{crowns:m,foams:u,mists:l,drops:B},get active(){return ee.length>0||s.some(F=>F.leap)},get ready(){return i}}}var{sin:Qa,cos:Bs,PI:Ra,min:Tr,max:zr,hypot:Kg,abs:Su}=Math,Tc=2*Ra,Yg=(e,o,n)=>e+(o-e)*n;var Co=6,ka=7,bu=[.9,1.02,1.08,1.04,.92,.66],jg=.088,Cu={full:[0,3,1,4,0,2,5,Co,Co,Co,Co,Co,ka,ka],light:[0,3,1,4,2,Co,Co,Co,ka,ka]},Jg=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Xg=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],$g=(e,o)=>{let n=e.length-1,t=Tr(n-1e-6,zr(0,o*n)),r=Math.floor(t),s=t-r,c=i=>e[zr(0,Tr(n,i))];return[0,1].map(i=>{let d=c(r-1)[i],A=c(r)[i],m=c(r+1)[i],f=c(r+2)[i];return .5*(2*A+(m-d)*s+(2*d-5*A+4*m-f)*s*s+(3*A-d-3*m+f)*s*s*s)})};function Zg(e,o,n){let t=$g(o?Xg:Jg,n),r=(i,d)=>zr(0,1-Su(n-i)/d),s=zr(0,Tr(1,(t[0]-.35)/.3)),c=1;return e===1&&(c+=o?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(c+=s*(o?.022*Bs(n*Tc*11)+(e===2?0:.1*r(.5,.06)):.016*Bs(n*Tc*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(c-=o?.05:.03*r(.4,.2)),[t[0]*c,t[1]*c]}function e3(e){let o={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},t=(c,i,d,A,m)=>(c.pos.push(...i),c.nor.push(...d),c.part.push(...A),c.ink.push(...m),c.pos.length/3-1);e.forEach((c,i)=>{let d=i*7%10/10,A=(f,u)=>f.forEach(([h,l,g,p,b],E)=>{let x=f[zr(0,E-1)],y=f[Tr(f.length-1,E+1)],w=-(y[1]-x[1])/(Su(y[0]-x[0])+1e-6);for(let v=0;v<u;v++){let a=v/u*Tc,B=Kg(1,w),C=t(o,[l*Bs(a),p+g*Qa(a),h],[Bs(a)/B,Qa(a)/B,w/B],[i,0,d,c],b);if(E){let I=C-u,S=C-v+(v+1)%u;o.index.push(I,S-u,C,S-u,S,C)}}}),m=(f,u,h)=>f.forEach((l,g)=>{let p=t(o,[l[0]-u,l[1],l[2]],[0,1,0],[i,0,d,c],h);t(o,[l[0]+u,l[1]+u,l[2]],[0,1,0],[i,0,d,c],h),g&&o.index.push(p-2,p-1,p,p-1,p+1,p)});if(c<6){let f=jg*bu[c],u=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][c],h=u.map(g=>g*.42),l=bu[c];A([[-.03,3e-4,3e-4,0,h],[-.0285,.0026,.0024,0,h],[-.024,.0033,.003,0,h],[-.0205,.0024,.0024,0,h],[-.016,.0044,.0044,4e-4,u],[-.008,.0054,.0052,6e-4,u],[-.001,.004,.004,0,u],[.004,.0032,.0031,0,h],[.014,.0036,.0034,-4e-4,h],[.026,.0026,.0025,-.0012,h],[.035,4e-4,4e-4,-.002,h]].map(([g,p,b,E,x])=>[g*l,p*l,b*l,E*l,x]),8);for(let g of[-1,1]){m([[g*.0014,.002,-.0275],[g*.007,.006,-.0385],[g*.012,.0085,-.048]].map(p=>p.map(b=>b*l)),42e-5*l,[.1,.075,.055]),m([[g*.0118,.0084,-.0476],[g*.013,.009,-.05]].map(p=>p.map(b=>b*l)),.0011*l,[.16,.1,.05]);for(let p of[-.016,-.009,-.003])m([[g*.003,-.003,p],[g*.009,-.004,p-.003],[g*.012,-.013,p-.001]].map(b=>b.map(E=>E*l)),4e-4*l,[.08,.06,.045])}for(let g of[-1,1])for(let p of[1,0]){let E=[.34,.72,1],x=p?5e-4:-.0085,y=t(o,[g*.0028*l,.0016,x*l],[0,1,0],[i,g*(1+p),0,c],[0,0,0]),w=E.map(v=>Array.from({length:27},(a,B)=>{let[C,I]=Zg(c,p,B/26).map(R=>R*v),S=.055*Qa(Tr(1,C)*Ra)+(p?0:.01);return t(o,[g*(.0028*l+C*f),.0016+S*f,x*l-I*f],[-g*.16*Bs(Tr(1,C)*Ra),1,0],[i,g*(1+p),v,c],[C,I,B/26])}));for(let v=0;v<26;v++){o.index.push(y,w[0][v],w[0][v+1]);for(let a of[0,1])o.index.push(w[a][v],w[a+1][v],w[a][v+1],w[a][v+1],w[a+1][v],w[a+1][v+1])}}}else if(c===Co){let f=[.016,.014,.013],u=[.62,.37,.03],h=[.72,.68,.58];A([[-.018,3e-4,3e-4,-.001,f],[-.0172,.0034,.0032,-.001,f],[-.0135,.0043,.0042,-6e-4,f],[-.0112,.004,.004,0,u],[-.0085,.0068,.0066,8e-4,u],[-.0062,.0077,.0075,.001,f],[-.001,.0076,.0074,8e-4,f],[.0015,.0066,.0064,4e-4,u],[.004,.008,.0076,2e-4,u],[.0058,.0085,.0081,0,f],[.011,.0084,.0079,-8e-4,f],[.0128,.0078,.0074,-.0012,h],[.0168,.0052,.005,-.0024,h],[.019,4e-4,4e-4,-.0032,h]],10);for(let l of[-1,1]){m([[l*.0012,.0016,-.0168],[l*.0036,.0052,-.0205],[l*.0052,.0034,-.0238]],45e-5,f),[-.008,-.004,.001].forEach((g,p)=>m([[l*.0045,-.004,g],[l*.0085,-.0075,g+.001+.002*p],[l*.0075,-.0125,g+.003+.003*p]],p===2?.0013:7e-4,p===2?[.42,.22,.02]:f));for(let g of[0,1])r(i,l,g,g?.0125:.0185,g?.0052:.0068,[l*.0052,.0062,g?-.001:-.004],c,.28)}}else{let f=[.1,.3,.06],u=[.02,.2,.52],h=[.012,.022,.03],l=[.03,.16,.12],g=[[-.033,4e-4,4e-4,0,l],[-.032,.0048,.0036,0,l],[-.0285,.0062,.0046,0,l],[-.025,.005,.004,0,l],[-.0238,.0022,.0022,0,h],[-.0215,.0046,.0048,2e-4,f],[-.014,.0062,.0068,8e-4,f],[-.007,.0052,.0056,4e-4,f],[-.003,.0034,.0034,0,h]];for(let p=0;p<=18;p++){let b=p/18;g.push([b*.078,Yg(.0032,.0021,b**.6)*(1+.22*zr(0,b-.8)*5),.0024,-.0016*Qa(b*Ra*.9)-.004*b*b,p%2?u:p%4?[.016,.11,.3]:h])}g.push([.08,3e-4,3e-4,-.004,h]),A(g,8);for(let p of[-1,1]){m([[p*.001,-.004,.078],[p*.0026,-.0042,.0865]],9e-4,h);for(let b of[0,1])r(i,p,b,.064,b?.0185:.015,[p*.003,.0062,b?-.005:-.015],c,b?-.1:.1)}}});function r(c,i,d,A,m,f,u,h){let l=u===Co?7:12,g=-1;for(let p=0;p<=l;p++){let b=p/l,E=m*(u===Co?Qa(Ra*(.08+.88*b))**.7:Tr(1,.22+3.2*b)**.7*(1-zr(0,(b-.72)/.28)**2.2)**.5*(d?1-.25*b:.78+.22*b)),x=-h*A*b,y=[.38,-.62].map(w=>t(n,[f[0]+i*b*A,f[1]+.04*A*Qa(b*Ra),f[2]+x-w*E],[0,1,0],[c,i*(1+d),b,u],[b*A,w*E,w>0?0:1]));g>=0&&n.index.push(g,g+1,y[0],g+1,y[1],y[0]),g=y[0]}}let s=c=>{let i=new et;for(let[d,A,m]of[["position",3,c.pos],["normal",3,c.nor],["part",4,c.part],["ink",3,c.ink]])i.setAttribute(d,new $e(m,A));return i.setIndex(c.index),i.boundingSphere=new bo(new X,1e4),i};return{solid:s(o),clear:s(n)}}var t3=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Mu=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,o3=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,n3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Mu}
${o3}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),r3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Mu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Qu({scene:e,phone:o=!1}){let n=o?Cu.light:Cu.full,t=n.length,r=Array.from({length:t},()=>new zt),s=Array.from({length:t},()=>new zt),c={value:0},i={value:1},{solid:d,clear:A}=e3(n),m={flyAt:{value:r},flyHow:{value:s},flyClock:c,flyAll:i},f=(p,b,E)=>{let x=new _e(p,new Lt({uniforms:m,vertexShader:t3(t),fragmentShader:b,side:rt,fog:!1,...E}));return x.frustumCulled=!1,x.visible=!1,x.matrixAutoUpdate=!1,e.add(x),x},u=f(d,n3,{}),h=f(A,r3,{transparent:!0,depthWrite:!1});u.name="insects",h.name="insect_wings",h.renderOrder=3;let l=p=>n.flatMap((b,E)=>(p==="butterfly"?b<6:b===p)?[E]:[]);function g(p,b,E,x,y,w,v,a,B=1){r[p].set(b,E,x,y),s[p].set(w,v,a,B)}return{mesh:u,wings:h,roll:n,of:l,pose:g,at:r,how:s,clock:c,all:i,held:!1,away:p=>{s[p].w=0},show(){u.visible=s.some(p=>p.w>0),h.visible=n.some((p,b)=>p>=Co&&s[b].w>0)}}}var{sin:Lo,cos:Ar,PI:Lc,min:a3,max:s3,abs:_c,hypot:Ru,sqrt:Du}=Math,Da=2*Lc,i3=(e,o,n)=>e+(o-e)*n,Wi=[36,52],xn=.02,Fc=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],c3=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],l3=(e,o)=>{let n=e-bt.centre[0],t=o-bt.centre[1];return _c(n*bt.axis[0]+t*bt.axis[1])<5.5&&_c(t*bt.axis[0]-n*bt.axis[1])<2.4},ku=[-.72,-.17];function Tu(e){let o=5190,n=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,t=[];for(let r of Fc){let s=[];for(let c=0;c<9e3&&s.length<r.pads;c++){let i=n()*Da,d=r.r*Du(n()),A=r.at[0]+Ar(i)*d*1.25,m=r.at[1]+Lo(i)*d,f=n()*Da,u=n(),h=e(A,m);if(h==null||h<ku[0]||h>ku[1]||c3.some(([g,p,b])=>Ru(A-g,m-p)<b)||l3(A,m))continue;let l=.085+.085*u**1.3;s.some(g=>Ru(g[0]-A,g[2]-m)<.98*(g[3]+l))||s.push([A,h,m,l,f,u])}t.push(...s)}return{pads:t}}function zu(e,{level:o,time:n},t=!1){let r=Tu(e).pads,s=[],c=[],i=[],d=[],A=t?16:22,m=(g,p,b)=>(s.push(...g),c.push(p[0],p[1]),i.push(...b),s.length/3-1);for(let[g,,p,b,E,x]of r){let y=x>.82?.02:.004,w=[0,.5,.86,1],v=s.length/3;w.forEach((a,B)=>{for(let C=0;C<=A;C++){let I=E+.2+(Da-.4)*C/A,S=1+.03*Lo(I*5+x*30)+.02*Lo(I*9),R=b*a*(B?S:0),T=B?1:0;m([g+Ar(I)*R*T,xn+.007+y*a**4*(1+.5*Lo(I*3+x*9))+.0025*a*a*Lo(I*4+x*20),p+Lo(I)*R*T],[g,p],[x*.9,(I-E)/Da,a])}});for(let a=0;a<w.length-1;a++)for(let B=0;B<A;B++){let C=v+a*(A+1)+B;a&&d.push(C,C+1,C+A+1),d.push(C+1,C+A+2,C+A+1)}}let f=r.filter((g,p)=>p%4===1&&g[5]<.8);f.forEach(([g,,p,b,E,x],y)=>{let w=E+3,v=g+Ar(w)*b*1.05,a=p+Lo(w)*b*1.05,B=.07+.02*(x*7.3%1),C=y%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([S,R,T,z,k],Q)=>{for(let D=0;D<S;D++){let M=E+(D+Q*.37)/S*Da,L=B*R,N=i3(1.35,T,C),W=Ar(M),$=Lo(M),J=s.length/3;for(let re=0;re<=3;re++)for(let q=-1;q<=1;q++){let Z=re/3,oe=z/.024*.3*B*Lo(Lc*a3(1,.12+Z*.8))**.8*(re===3?.1:1)*q,ie=L*Lo(N)*Z+L*.22*Z*Z-L*.16*(1-_c(q))*Lo(Lc*Z);m([v+W*(L*Ar(N)*Z+.006)-$*oe,xn+.012+.004*Q+ie,a+$*(L*Ar(N)*Z+.006)+W*oe],[g,p],[k+x*.9,q,Z])}for(let re=0;re<3;re++)for(let q=0;q<2;q++){let Z=J+re*3+q;d.push(Z,Z+1,Z+3,Z+1,Z+4,Z+3)}}}),C===1)for(let S=0;S<14;S++){let R=S*2.4,T=.004+.016*Du(S/14),z=Ar(R),k=Lo(R),Q=xn+.03+.014*(1-S/20),D=s.length/3;m([v+z*T*.5-k*.002,xn+.018,a+k*T*.5+z*.002],[g,p],[3,0,0]),m([v+z*T*.5+k*.002,xn+.018,a+k*T*.5-z*.002],[g,p],[3,0,0]),m([v+z*T*1.3,Q,a+k*T*1.3],[g,p],[3,0,1]),d.push(D,D+1,D+2)}});let u=new et;u.setAttribute("position",new $e(s,3)),u.setAttribute("floats",new $e(c,2)),u.setAttribute("made",new $e(i,3)),u.setIndex(d),u.computeVertexNormals();{let g=u.attributes.normal;for(let p=0;p<g.count;p++)g.getY(p)<0&&g.setXYZ(p,-g.getX(p),-g.getY(p),-g.getZ(p))}let h=new Qt({side:rt});h.name="water_lilies",h.customProgramCacheKey=()=>"water-lilies",h.onBeforeCompile=g=>{Object.assign(g.uniforms,{lilyLevel:o,lilyTime:n}),g.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+g.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${xn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(xn-.05).toFixed(3)}, floats.y), smoothstep(${Wi[0].toFixed(1)}, ${Wi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),g.fragmentShader=`varying vec3 vLily;
`+g.fragmentShader.replace("#include <color_fragment>",A3)};let l=new _e(u,h);return l.name="water_lilies",l.userData.pads=r.length,l.userData.flowers=f.length,u.computeBoundingSphere(),l}var zc={toward:[-.866,-.5],run:1.02};function Lu(e,{level:o},n=!1){let t=n?9:14,r=[],s=[],c=[];for(let[m,,f,u,h]of Tu(e).pads){let l=s3(.03,xn-e(m,f)),g=l*zc.run;for(let[p,b,E,x,y,w]of[[-.012,-.008,1.02,1.2,0,.34],[zc.toward[0]*g,zc.toward[1]*g,.84,1.1+.35*l,l/1.33,.52*Math.exp(-l*.9)]]){let v=r.length/3,a=m+p,B=f+b,C=(I,S,R)=>{r.push(a+Ar(S)*u*I,xn+.0035,B+Lo(S)*u*I),s.push(y,R)};C(0,0,w);for(let[I,S]of[[E*.82,w],[E*x,0]])for(let R=0;R<t;R++)C(I,h+R/t*Da,S);for(let I=0;I<t;I++){let S=v+1+I,R=v+1+(I+1)%t;c.push(v,R,S,S,R,S+t,R,R+t,S+t)}}}let i=new et;i.setAttribute("position",new $e(r,3)),i.setAttribute("shade",new $e(s,2)),i.setIndex(c),i.computeBoundingSphere();let d=new Lt({uniforms:{lilyLevel:o},transparent:!0,depthWrite:!1,fog:!1,side:rt,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${xn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Wi[0]*.7).toFixed(1)}, ${Wi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),A=new _e(i,d);return A.name="lily_shade",A.renderOrder=2,A}var A3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Is=.02,Nc=new X(14,0,0),Ta={c:new X(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function _u(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let n=o;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var za=(e,o,n)=>{let t=Math.min(1,Math.max(0,(n-e)/(o-e)));return t*t*(3-2*t)};function f3(e,o={},{side:n=rt,blending:t=OA}={}){return new Lt({uniforms:{uColor:{value:new at},uColor2:{value:new at},uAlpha:{value:1},uT:{value:0},...o},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:t,fog:!1})}function Fu({scene:e,camera:o,groundY:n,still:t=!1,lightTier:r=!1,wind:s=null,seed:c=Math.random()*1e9|0}){let i=_u(c),d=(H,K)=>H+(K-H)*i(),A=0,m=new X,f=new X;function u(H,K,ae=.7){o.getWorldDirection(m),m.y=0,m.lengthSq()<1e-6&&m.set(0,0,-1),m.normalize();let ue=Math.atan2(m.x,m.z)+(i()-.5)*ae,Ae=d(H,K);return new X(o.position.x+Math.sin(ue)*Ae,0,o.position.z+Math.cos(ue)*Ae)}let h=Qu({scene:e,phone:r}),l=h.of("butterfly").map(H=>({id:H,ph:i()*10,pos:new X,vel:new X,goal:null,rest:0,h:.85,yaw:i()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),g=[],p={x0:-14,x1:38,z0:-20,z1:18},b=()=>!1;function E(H,K,ae){for(let ue=0;ue<30;ue++){let Ae=H?new X(H.x+d(-ae,ae),0,H.z+d(-ae,ae)):new X(d(p.x0,p.x1),0,d(p.z0,p.z1));if(!(H&&Math.hypot(Ae.x-H.x,Ae.z-H.z)<K)&&n(Ae.x,Ae.z)>.25&&!b(Ae.x,Ae.z))return Ae}return null}let x=!1,y=!1,w=d(15,35);function v(H){let K=l[0],ae=H?new X(H.x,0,H.z):E(u(5,8,.3),0,1.5);return ae?(K.pos.set(ae.x,n(ae.x,ae.z)+K.h,ae.z),K.goal=E(ae,1,3),y=!0,!0):!1}let a=(H,K)=>(H[0]-K[0])**2+(H[1]-K[1])**2+(H[2]-K[2])**2;function B(H,K){let ae=g.filter(ue=>ue[3]>1&&!l.some(Ae=>Ae!==H&&Ae.perch&&a(Ae.perch,ue)<.06));return ae.length?(H.perch=K||ae[Math.floor(i()*ae.length)],H.sat=0,H.stay=d(9,26),!0):!1}function C(H,K,ae,ue){let Ae=H.perch,Be=f.set(Ae[0]-H.pos.x,0,Ae[2]-H.pos.z),ye=Be.length(),Te=Ae[1]+.012;if(H.sat){H.sat+=K,H.pos.lerp(f.set(Ae[0],Te,Ae[2]),Math.min(1,K*5));let Ze=.16+1.3*za(-.1,.75,Math.sin(ae*.55)+.35*Math.sin(ae*1.9));H.open+=(Ze-H.open)*Math.min(1,K*3.2),(H.sat>H.stay||o.position.distanceToSquared(H.pos)<.12)&&(H.perch=null,H.rest=0,H.goal=E(H.pos,2,6)||E()||H.goal,H.vel.set(0,0,.6))}else{let Ze=Math.min(1.1,.25+ye*.9),gt=Math.atan2(Be.z,Be.x)+Math.min(1,ye)*(.8*Math.sin(ae*.9)+.5*Math.sin(ae*2.3));H.vel.lerp(f.set(Math.cos(gt)*Ze,0,Math.sin(gt)*Ze),Math.min(1,K*4)),ye<.25?(H.pos.x+=(Ae[0]-H.pos.x)*Math.min(1,K*3.5),H.pos.z+=(Ae[2]-H.pos.z)*Math.min(1,K*3.5)):H.pos.addScaledVector(H.vel,K);let Xe=Te+Math.min(.7,ye*.6)+.06*Math.sin(ae*3.1)*Math.min(1,ye);H.pos.y+=(Xe-H.pos.y)*Math.min(1,K*3),H.vel.lengthSq()>1e-4&&ye>.12&&(H.yaw=Math.atan2(-H.vel.x,-H.vel.z)),H.open=.22+1.02*(.5+.5*Math.sin(ae*24)),ye<.02&&Math.abs(Te-H.pos.y)<.02&&(H.sat=.001)}h.pose(H.id,H.pos.x,H.pos.y,H.pos.z,H.yaw,.03*Math.sin(ae*1.3),H.sat?.22:.1,H.open,ue)}let I=h.of(Co).map(H=>({id:H,from:null,to:null,t0:0,fly:1,hold:1,ph:i()*9,yaw:0}));function S(H){let K=H.to||g[Math.floor(i()*g.length)],ae=null;for(let ue=0;ue<14;ue++){let Ae=g[Math.floor(i()*g.length)],Be=a(Ae,K);Be>.004&&!I.some(ye=>ye.to===Ae)&&(!ae||Be<a(ae,K)&&i()<.85)&&(ae=Ae)}H.from=K,H.to=ae||K,H.t0=A,H.fly=.7+Math.sqrt(a(H.from,H.to))/.85,H.hold=d(1.2,5)}function R(){if(!g.length||t&&!T){I.forEach(H=>h.away(H.id));return}for(let H of I){(!H.to||A-H.t0>H.fly+H.hold)&&S(H);let K=Math.min(1,(A-H.t0)/H.fly),ae=za(0,1,K),ue=Math.sin(K*Math.PI),Ae=A*1.7+H.ph,Be=[0,1,2].map(Ze=>H.to[Ze]-H.from[Ze]),ye=K>=1,Te=ye?.9*Math.sin(Ae*.8):0;if(K<.85&&Be[0]*Be[0]+Be[2]*Be[2]>1e-4){let Ze=Math.atan2(-Be[0],-Be[2]);H.yaw+=Math.atan2(Math.sin(Ze-H.yaw),Math.cos(Ze-H.yaw))*.12}h.pose(H.id,H.from[0]+Be[0]*ae+.05*ue*Math.sin(Ae*3.1),H.from[1]+Be[1]*ae+.012+ue*(.07+.05*Math.sin(Ae*2.3)),H.from[2]+Be[2]*ae+.05*ue*Math.cos(Ae*2.7),H.yaw+Te,.1*ue*Math.sin(Ae*3.1),ye?.35+.08*Math.sin(Ae*4):-.12,ye?0:1)}}let T=!1;function z(H){if(x||(x=!0,l.forEach(K=>{let ae=E();ae&&(K.pos.set(ae.x,n(ae.x,ae.z)+.85,ae.z),K.goal=E(ae,2,8))})),t&&!y){l.forEach(K=>h.away(K.id));return}if(!t&&A>=w){let K=l[Math.floor(i()*l.length)],ae=E(u(4,9,.5),0,1.5);ae&&(K.goal=ae),w=A+d(30,70)}l.forEach((K,ae)=>{if(!K.goal)return;let ue=A+K.ph,Ae=!t||K===l[0]||K.stay>1e5?1:0;if(K.perch){C(K,H,ue,Ae);return}let Be=f.set(K.goal.x-K.pos.x,0,K.goal.z-K.pos.z),ye=Be.length();if(ye<.6&&(K.rest+=H,K.rest>d(.5,3))){if(g.length&&i()<.3&&B(K))return;K.goal=i()<.75?E(K.pos,2,7)||K.goal:E()||K.goal,K.rest=0}let Te=Math.atan2(Be.z,Be.x)+1.1*Math.sin(ue*.9)+.6*Math.sin(ue*2.3+ae),Ze=(ye<.6?.35:1.1)*(.75+.35*Math.sin(ue*3.1));if(K.vel.lerp(new X(Math.cos(Te)*Ze,0,Math.sin(Te)*Ze),Math.min(1,H*3)),b(K.pos.x,K.pos.z)){let Pt=E();Pt&&(K.pos.set(Pt.x,n(Pt.x,Pt.z)+K.h,Pt.z),K.goal=E(Pt,2,8)||Pt)}else b(K.pos.x+K.vel.x*H,K.pos.z+K.vel.z*H)?(K.vel.multiplyScalar(-.6),K.goal=E(K.pos,2,7)||E()||K.goal):K.pos.addScaledVector(K.vel,H);b(K.goal.x,K.goal.z)&&(K.goal=E(K.pos,2,7)||E()||K.goal);let gt=Math.sin(ue*24)*(Math.sin(ue*.7+ae)>-.55?1:.12),Xe=n(K.pos.x,K.pos.z);!(Xe>.1)&&K.goal&&(K.goal=E(K.pos,0,4)||E()),K.pos.y+=(Math.max(Xe,.02)+K.h+.3*Math.sin(ue*.8+ae)+.08*gt-K.pos.y)*Math.min(1,H*4),K.vel.lengthSq()>1e-6&&(K.yaw=Math.atan2(-K.vel.x,-K.vel.z)),K.open=.22+1.02*(.5+.5*gt),h.pose(K.id,K.pos.x,K.pos.y,K.pos.z,K.yaw,.15*Math.sin(ue*1.7),.12,K.open,Ae)})}let k=h.of(ka).map(H=>({id:H,pos:new X,yaw:0,from:new X,to:new X,t0:0,hold:0})),Q=null,D=d(8,18);function M(){o.getWorldDirection(m);let H=Fc.filter(({at:[K,ae]})=>{let ue=K-o.position.x,Ae=ae-o.position.z,Be=Math.hypot(ue,Ae);return Be>2&&Be<24&&(ue*m.x+Ae*m.z)/Be>.3});if(H.length){let{at:[K,ae]}=H[Math.floor(i()*H.length)];return new X(K,Is,ae)}for(let K=0;K<24;K++){let ae=u(3,16,1.1),ue=n(ae.x,ae.z);if(ue>-.25&&ue<.18)return ae.y=Math.max(ue,Is),ae}return null}function L(H){let K=H||M();if(!K)return!1;let ae=i()<.6?1:2;return Q={t0:A,dur:d(26,48),c:K,n:ae},k.forEach((ue,Ae)=>{ue.from.set(K.x+d(-1,1),K.y+d(.9,1.4),K.z+d(-1,1)),ue.to.copy(ue.from),ue.t0=A,ue.hold=d(.6,2),ue.pos.copy(ue.from),Ae>=ae&&h.away(ue.id)}),!0}function N(){if(!Q){!t&&A>=D&&!L()&&(D=A+10);return}let H=A-Q.t0;if(H>Q.dur){Q=null,k.forEach(K=>h.away(K.id)),D=A+d(14,40);return}k.forEach((K,ae)=>{if(ae>=Q.n)return;let ue=(A-K.t0)/.45;if(ue>=1&&A-K.t0>.45+K.hold){K.from.copy(K.pos);let Te=Q.c;K.to.set(Te.x+d(-2.2,2.2),0,Te.z+d(-2.2,2.2)),K.to.y=Math.max(n(K.to.x,K.to.z),Is)+d(.85,1.5),H>Q.dur-2&&(K.to.y+=6),K.t0=A,K.hold=d(.5,2.2)}let Ae=za(0,1,Math.min(1,ue));K.pos.lerpVectors(K.from,K.to,Ae),K.pos.y+=.02*Math.sin(A*7+ae);let Be=K.to.clone().sub(K.from);if(Be.lengthSq()>1e-6){let Te=Math.atan2(-Be.x,-Be.z);K.yaw+=Math.atan2(Math.sin(Te-K.yaw),Math.cos(Te-K.yaw))*.2}let ye=ue>0&&ue<1?Math.sin(ue*Math.PI):0;h.pose(K.id,K.pos.x,K.pos.y,K.pos.z,K.yaw,.12*Math.sin(A*2.1+ae)*(1-ye),-.3*ye,1,Math.max(0,Math.min(1,H/.8,(Q.dur-H)/.8)))})}let W=Iu({scene:e,camera:o,rand:i}),$=d(4,7),J=new Ao,re=new We,q=new X(10,Is+.4,0),Z=(H,K)=>{let ae=n(H,K);return ae===0||ae<-.2},oe=[0,1,2,3,4,5,6,7].map(H=>[7*Math.cos(H*Math.PI/4),7*Math.sin(H*Math.PI/4)]),ie=[10.75,15.08],ee=H=>Z(H.x,H.z)&&Math.hypot(H.x-ie[0],H.z-ie[1])>20&&oe.every(([K,ae])=>n(H.x+K,H.z+ae)<.05),O=H=>[0,1,2,3,4,5,6,7].some(K=>{let ae=K*Math.PI/4;return[11,16,21].some(ue=>n(H.x+Math.cos(ae)*ue,H.z+Math.sin(ae)*ue)>.05)});function Y(){for(let H=0;H<80;H++){let K=new X(d(-40,62),Is+.4,d(-38,48)),ae=K.distanceTo(o.position);if(J.containsPoint(K)&&ae>8&&ae<q.distanceTo(o.position)+4&&ee(K)&&O(K))return K}for(let H=0;H<24;H++){let K=u(12,40,.8);if(ee(K))return K}return null}function G(H){o.updateMatrixWorld(),re.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),J.setFromProjectionMatrix(re);let K=H||Y();if(!K)return!1;let ae=i()<.35?1:i()<.55?2:3,ue=[K];for(let Ae=1;Ae<ae;Ae++)ue.push(i()<.45?ue[Ae-1]:Y()||ue[Ae-1]);return W.school(ue)}let V=!1;function P(H){if(V=H,H)for(let K of[...W.fishes,...Object.values(W.parts).flat().map(ae=>ae.mesh)])K&&(K.visible=!1)}function F(H){V||(W.update(H),!W.active&&!t&&A>=$&&($=A+(G()?d(12,22):2)))}let _=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,U=Array.from({length:5},()=>{let H=f3(_),K=new _e(new or(.13,.21),H);return K.visible=!1,e.add(K),{l:K,m:H,st:null}}),ne=d(4,10);function se(H){let K=U.find(Be=>!Be.st);if(!K)return;let ae=d(0,Math.PI*2),ue=Ta.r*Math.sqrt(i()),Ae=H||new X(Ta.c.x+Math.cos(ae)*ue,d(Ta.y0,Ta.y1),Ta.c.z+Math.sin(ae)*ue);K.st={t0:A,p0:Ae.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),spin:d(2,5),drift:new Qe(d(.15,.45),d(-.15,.15)),landed:-1},K.m.uniforms.uColor.value.set(i()<.6?"#7d9a3c":i()<.5?"#b7a640":"#a7863a"),K.l.visible=!0,K.l.position.copy(Ae)}function te(){!t&&A>=ne&&(o.position.distanceTo(Ta.c)<70&&se(),ne=A+d(6,16)),U.forEach(H=>{let K=H.st;if(!K)return;let ae=A-K.t0;if(K.landed<0){let ue=K.p0.y-K.fall*ae,Ae=K.p0.x+K.drift.x*ae+K.sway*Math.sin(ae*6.283/K.per+K.ph),Be=K.p0.z+K.drift.y*ae+K.sway*.6*Math.cos(ae*6.283/K.per+K.ph),ye=n(Ae,Be)+.03;H.l.position.set(Ae,Math.max(ue,ye),Be),H.l.rotation.set(ae*K.spin,ae*K.spin*.7+K.ph,.9*Math.sin(ae*6.283/K.per+K.ph)),ue<=ye&&(K.landed=A,H.l.rotation.set(-Math.PI/2+d(-.3,.3),0,d(0,6)))}else{let ue=(A-K.landed)/6;H.m.uniforms.uAlpha.value=1-za(.5,1,ue),ue>1&&(H.st=null,H.l.visible=!1,H.m.uniforms.uAlpha.value=1)}})}let ce=1.45;function le(){let H=[],K=[],ae=[],ue=[],Ae=[],Be=Oe=>new at(Oe),ye=Be("#f3f4f2"),Te=Be("#a4adb5"),Ze=Be("#e9bd3c"),gt=Be("#1c1c1c");function Xe(Oe,It,to,Ht){return H.push(Oe[0],Oe[1],Oe[2]),K.push(It.r,It.g,It.b),ae.push(to),ue.push(Ht[0],Ht[1],Ht[2]),H.length/3-1}function Zo(Oe,It,to,Ht,Tt,pn,Qo=12,gn=10,na=0){let mi=H.length/3;for(let vn=0;vn<=gn;vn++){let nt=vn/gn*Math.PI,lo=Math.cos(nt),er=Math.sin(nt);for(let ra=0;ra<=Qo;ra++){let cs=ra/Qo*Math.PI*2,aa=er*Math.cos(cs),tn=er*Math.sin(cs),rg=typeof pn=="function"?pn(aa,tn,lo):pn,NA=1-na*Math.max(0,-lo);Xe([aa*Ht*NA,It+tn*Tt*NA,Oe+lo*to],rg,-9,[aa/Ht,tn/Tt,lo/to].map((ag,Iy,sg)=>ag/Math.hypot(...sg)))}}for(let vn=0;vn<gn;vn++)for(let nt=0;nt<Qo;nt++){let lo=mi+vn*(Qo+1)+nt,er=lo+Qo+1;Ae.push(lo,er,lo+1,lo+1,er,er+1)}}Zo(0,0,.26,.062,.06,(Oe,It)=>It>.35&&Math.abs(Oe)<.85?Te:ye,12,10,.45),Zo(.265,.04,.06,.042,.045,(Oe,It,to)=>to>.2&&It>.25&&Math.abs(Oe)>.55&&Math.abs(Oe)<.85?gt:ye,8,6),Zo(.345,.03,.05,.012,.016,Ze,6,5);{let Oe=H.length/3,It=[0,1,0];Xe([0,.012,-.18],ye,-9,It),Xe([-.065,.006,-.33],ye,-9,It),Xe([.065,.006,-.33],ye,-9,It),Xe([0,.006,-.315],ye,-9,It),Ae.push(Oe,Oe+1,Oe+3,Oe,Oe+3,Oe+2)}let Pt=ce/2,Eo=.36,is=Oe=>Oe<Eo?.06+.04*Oe/Eo:.1-.62*(Oe-Eo),hi=Oe=>Oe<Eo?-.12+.005*Oe/Eo:-.115-.3*(Oe-Eo);for(let Oe of[1,-1]){let It=H.length/3,to=14;for(let Ht=0;Ht<=to;Ht++){let Tt=.05+(Pt-.05)*Ht/to,pn=is(Tt),Qo=hi(Tt),gn=Math.max(0,(Tt-(Pt-.16))/.16),na=Qo+(pn-Qo)*Math.pow(gn,1.5)*.92;Xe([Oe*Tt,.03,pn],ye,Oe*Tt,[0,1,0]),Xe([Oe*Tt,.03,na],ye,Oe*Tt,[0,1,0])}for(let Ht=0;Ht<to;Ht++){let Tt=It+2*Ht;Ae.push(Tt,Tt+1,Tt+2,Tt+1,Tt+3,Tt+2)}}for(let Oe=0;Oe<Ae.length;Oe+=3){let[It,to,Ht]=[Ae[Oe],Ae[Oe+1],Ae[Oe+2]];if(ae[It]===-9)continue;let Tt=H[to*3]-H[It*3],pn=H[to*3+2]-H[It*3+2],Qo=H[Ht*3]-H[It*3],gn=H[Ht*3+2]-H[It*3+2];pn*Qo-Tt*gn<0&&(Ae[Oe+1]=Ht,Ae[Oe+2]=to)}let en=new et;return en.setAttribute("position",new $e(H,3)),en.setAttribute("color",new $e(K,3)),en.setAttribute("span",new $e(ae,1)),en.setAttribute("normal",new $e(ue,3)),en.setIndex(Ae),en.boundingSphere=new bo(new X,1),en}let pe=`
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
    }`,ve=le(),we=5,xe=new Lt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new X(.84,.24,.485).normalize()}},vertexShader:pe,fragmentShader:ge,side:rt,fog:!1}),Pe=new Po;Pe.visible=!1,e.add(Pe);let Ve=Array.from({length:we},()=>{let H=xe.clone(),K=new _e(ve,H);return K.frustumCulled=!1,Pe.add(K),{g:K,m:H,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:i()*6.28}}),Le=null,Dt=d(6,12),co=new X,Et=new X,Ee=new X,Ke=new X,Je=new X,Ye=new X,j=new We,me=new X(0,1,0),Ie=new Yt,Fe=new X(0,0,1);function De(){o.getWorldDirection(m),m.y=0,m.lengthSq()<1e-6&&m.set(0,0,-1),m.normalize();let H=Nc.clone().sub(o.position).setY(0);H.lengthSq()<1&&H.copy(m),H.normalize();let K=new X(-H.z,0,H.x),ae=Nc.clone().addScaledVector(H,d(80,110)).addScaledVector(K,d(-5,15)).setY(0),ue=i()<.35,Ae=Nc.clone().addScaledVector(K,ue?d(2,16):d(24,34)).addScaledVector(H,d(-8,8)).setY(0),Be=2+Math.floor(i()*(we-2)),ye=ae.distanceTo(Ae),Te=K.clone().multiplyScalar(.12).addScaledVector(H,-1).normalize(),Ze=d(3.4,4.4),gt=d(5,9);Le={t0:A,n:Be,from:ae,mid:Ae,L1:ye,on:Te,speed:Ze,hold:gt,h0:d(12,16),h1:d(9,13),dur:gt+3+(ye+60)/Ze},Ve.forEach((Xe,Zo)=>{Xe.g.visible=Zo<Be,Xe.r=d(5,10),Xe.w=(i()<.75?1:-1)*d(6.5,8.5)/Xe.r,Xe.ph=d(0,6.28),Xe.y=d(-2,2),Xe.bout=A+d(0,6),Xe.boutLen=d(1.6,3.2),Xe.off=[d(-6,6),d(-6,6)]}),Pe.visible=!0}function yt(H,K,ae){let ue=K-Le.hold,Ae=.3*K+(ue<=0?0:ue<6?Le.speed*ue*ue/12:Le.speed*(ue-3)),Be=Ae<Le.L1?Le.from.clone().lerp(Le.mid,Ae/Le.L1):Le.mid.clone().addScaledVector(Le.on,Ae-Le.L1),ye=Math.min(1,Ae/Le.L1),Te=Le.h0+(Le.h1-Le.h0)*ye*ye*(3-2*ye),Ze=H.ph+H.w*K;return ae.set(Be.x+H.off[0]+H.r*Math.cos(Ze),Te+H.y+.8*Math.sin(K*.4+H.ph),Be.z+H.off[1]+H.r*Math.sin(Ze))}function ct(){if(!Le)if(!t&&A>=Dt)De();else return;let H=A-Le.t0;if(H>Le.dur){Le=null,Pe.visible=!1,Dt=A+d(25,50);return}for(let K=0;K<Le.n;K++){let ae=Ve[K];yt(ae,H,ae.g.position),yt(ae,H-.1,co),yt(ae,H+.1,Et),Ye.subVectors(Et,co).multiplyScalar(5),Ee.copy(Et).add(co).addScaledVector(ae.g.position,-2).multiplyScalar(100),j.lookAt(Ye,Je,me),ae.g.quaternion.setFromRotationMatrix(j),Ke.setFromMatrixColumn(j,0),ae.g.quaternion.multiply(Ie.setFromAxisAngle(Fe,-Math.atan2(Ee.dot(Ke),9.8))),ae.g.scale.setScalar(Math.min(1.5,Math.max(1,ae.g.position.distanceTo(o.position)/90))),A>ae.bout+ae.boutLen&&(ae.bout=A+d(3,9),ae.boutLen=d(1.4,3));let ue=za(ae.bout,ae.bout+.3,A)*(1-za(ae.bout+ae.boutLen-.3,ae.bout+ae.boutLen,A)),Ae=(A-ae.bout)*2.6*6.283+ae.flapPh,Be=Math.sin(Ae);ae.m.uniforms.uArm.value=.13+.03*Math.sin(A*.7+K)+ue*.48*Be,ae.m.uniforms.uHand.value=-.22+ue*(.3*Math.sin(Ae-.7)-.05)}}for(let H of[h.mesh,h.wings])H.userData.soon=!0;function Ft(H){W.setRipples(H)}let At=null,ot=!1;function Bt(){let H=o.position,K=(!t||ot)&&!V&&H.x>6&&H.x<39&&H.y<9&&Math.abs(H.z)<18;if(!At&&K){let ae=_u(361),ue=[];for(let Be=0;Be<(r?44:92);Be++){let ye=12+17*ae(),Te=15*ae()-8,Ze=n(ye,Te);Ze>.2&&ue.push(ye,Ze+.33,Te)}if(!ue.length)return;let Ae=new et;Ae.setAttribute("position",new $e(ue,3)),Ae.computeBoundingSphere(),Ae.boundingSphere.radius+=2.5,At=new yf(Ae,new Lt({uniforms:{seconds:{value:A}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),At.name="meadow_seeds",e.add(At)}At&&(At.visible=K,At.material.uniforms.seconds.value=A)}function Nt(H){h.held||(h.clock.value=A%512,z(H),R(),N(),h.show())}function eo(H){t||(A+=H),Bt(),Nt(H),F(t?0:H),te(),ct()}function fe(H,K){H==="seeds"?(ot=!0,Bt()):H==="butterflies"?v(K&&new X(...K)):H==="bees"?T=!0:H==="settle"?l.forEach((ae,ue)=>{let Ae=g.filter(Be=>Be[3]>1)[ue*9+3];Ae&&(y=!0,ae.goal=new X(...Ae),ae.pos.set(Ae[0],Ae[1]+.012,Ae[2]),ae.yaw=ue*2.1,B(ae,Ae),ae.sat=.001,ae.stay=1e6,ae.pos.y=Ae[1])}):H==="dragonflies"?L(K&&new X(...K)):H==="fish"?G(K&&new X(...K)):H==="leaf"?se(K&&new X(...K)):H==="flock"&&De()}function Ue(H){A+=H,Bt(),Nt(H),F(H),te(),ct()}return{update:eo,show:fe,step:Ue,setRipples:Ft,setQuiet:P,setKeepOut(H){b=H},setPerches(H){g=H},insects:h,get t(){return A},leap:W,parts:{flies:l,darters:k,bees:I,fish:W.fish,leaves:U,flock:Pe}}}var Nu=`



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
`;function Ui(e,o){let[n,t]=o.transition,r=Math.max(0,Math.min(1,(e-n)/(t-n)));return e*(1-o.reduction*r*r*(3-2*r))}function u3(e,o,n){let t=n.originalGround,r=Math.max(0,Math.min(t.N-1,(e-t.x0)/t.cw-.5)),s=Math.max(0,Math.min(t.N-1,(o-t.z0)/t.ch-.5)),c=Math.min(t.N-2,Math.floor(r)),i=Math.min(t.N-2,Math.floor(s)),d=r-c,A=s-i,m=t.h[i*t.N+c],f=t.h[i*t.N+c+1],u=t.h[(i+1)*t.N+c],h=t.h[(i+1)*t.N+c+1];return(m+(f-m)*d)*(1-A)+(u+(h-u)*d)*A}function Hu(e,o,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[s,c]of Object.entries(n.offsets)){let i=e.getObjectByName(s);if(!i)throw Error("Missing grounded landmark: "+s);let d=new o.Vector3(0,c,0);if(i.parent){let A=i.parent.matrixWorld.clone().invert();d.applyMatrix3(new o.Matrix3().setFromMatrix4(A))}i.position.add(d)}e.updateMatrixWorld(!0);let t=e.getObjectByName("WEB_island");if(!t)throw Error("Missing island");let r=new o.Vector3;t.traverse(s=>{if(!s.isMesh)return;let c=s.material.name==="WEB_island_mat",i=s.matrixWorld.clone().invert(),d=s.geometry.attributes.position;for(let A=0;A<d.count;A++){if(r.fromBufferAttribute(d,A).applyMatrix4(s.matrixWorld),c)r.y=Ui(r.y,n);else{let m=u3(r.x,r.z,n);r.y+=Ui(m,n)-m}r.applyMatrix4(i),d.setXYZ(A,r.x,r.y,r.z)}d.needsUpdate=!0,c&&s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function Gu(){let e=document.createElement("canvas");e.width=e.height=1152;let o=e.getContext("2d");o.scale(1.5,1.5);let n=366,t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(i,d,A,m,f,u){o.beginPath(),o.moveTo(i,d),o.lineTo(A,m),o.lineWidth=f,o.strokeStyle=u,o.stroke()}function s(i,d,A,m,f){let u=Math.hypot(A-i,m-d),h=(t()-.5)*f*.79;o.save(),o.translate(i,d),o.rotate(Math.atan2(m-d,A-i));let l=p=>h*4*p*(1-p),g=47+t()*24;for(let p of[-1,1]){let b=p<0?1.21:.85,E=f*(.84+.26*t()),x=v=>E*Math.pow(Math.sin(Math.PI*Math.pow(v,.86)),.74)*(1.14-.28*v);o.beginPath(),o.moveTo(0,0);for(let v=1;v<=20;v++){let a=v/20;o.lineTo(a*u,l(a)+p*x(a)*(v%2?.95+t()*.05:1))}o.quadraticCurveTo(u*.5,h*2,-1,0);let y=o.createLinearGradient(0,0,u,0),w=(v,a,B)=>"rgb("+g*b*v+","+g*b*a+","+g*b*B+")";y.addColorStop(0,w(1.34,1.96,1.05)),y.addColorStop(.56,w(1.9,2.36,1.09)),y.addColorStop(1,w(2.55,2.78,1.23)),o.fillStyle=y,o.fill(),o.save(),o.clip();for(let v=0;v<17;v++){let a=t()*.8,B=p*f*t()*.8;r(a*u,l(a)+B,(a+.25)*u,l(a+.25)+B+p*f*.4,.8+t()*5,v%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let v=1;v<5;v++){let a=v*.15;o.beginPath(),o.moveTo(a*u,l(a)),o.quadraticCurveTo((a+.073)*u,l(a)+p*x(a)*.65,(a+.26)*u,l(a+.26)+p*x(a+.26)),o.lineWidth=.93,o.strokeStyle=p>0?"#9cb85699":"#e1df8899",o.stroke()}o.restore()}o.beginPath(),o.moveTo(-1,0),o.quadraticCurveTo(u*.5,h*2,u*.88,l(.88)),o.strokeStyle="#c6ca6b",o.lineWidth=1.65,o.stroke(),o.restore()}for(let i=0;i<16;i++){o.save(),o.translate(i%4*192,Math.floor(i/4)*192);let d=(t()-.5)*29,A=i%3===0?2:3,m=f=>96+d*Math.sin((186-f)*.018);for(let f=186;f>83;f-=4)r(m(f),f,m(f-4),f-4,2.9,"#826533");for(let f=0;f<A;f++)for(let u of f%2?[1,-1]:[-1,1]){let h=f/(A-1),l=166-66*h-t()*12,g=(1-.24*h)*(.86+.22*t());s(m(l),l,96+u*84*g,l-(18+26*t()+24*h)*g,(17+7*t())*(1-.16*h))}s(m(88),88,70+t()*52,6+t()*12,17+t()*7),o.restore()}let c=new Ei(e);return c.anisotropy=2,c.flipY=!1,c.colorSpace=Io,c.userData.bled=!0,c}var uo=512,d3={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},h3=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Pu=e=>e-uo*Math.round(e/uo);function m3(e,o){let{ground:n,tones:t,knots:r,cracks:s,worn:c=0,bare:i}=d3[o],d=756,A=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,m=(h,l)=>h+(l-h)*A(),f=(h,l)=>{let g=l;for(let[p,b,E]of r){let x=Pu(h-p)/(E*3.4),y=Pu(l-b);g+=Math.sign(y||1)*E*1.05*Math.exp(-x*x)*Math.exp(-Math.abs(y)/(E*1.7))}return g},u=(h,l,g)=>{for(let p of[-uo,0,uo])for(let b of[-uo,0,uo])if(!(h.every(([E,x])=>E+p<-20||x+b<-20)||h.every(([E])=>E+p>uo+20)||h.every(([,E])=>E+b>uo+20))){e.beginPath(),h.forEach(([E,x],y)=>e.lineTo(E+p,x+b-l(y)/2));for(let E=h.length-1;E>=0;E--)e.lineTo(h[E][0]+p,h[E][1]+b+l(E)/2*g);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,uo,uo);for(let[h,l,g,p,b,E]of h3)for(let x=0;x<h;x++){let y=A()*uo,w=A()*uo,v=m(l,g),a=m(p,b),B=(A()-.5)*5,C=9;e.fillStyle=`rgba(${t[Math.floor(A()*t.length)]},${(E*m(.55,1)).toFixed(2)})`,u(Array.from({length:C+1},(I,S)=>{let R=y+(S/C-.5)*v;return[R,f(R,w+B*(S/C-.5))]}),I=>a*Math.sin(Math.PI*(.06+.88*I/C))**.6,1)}for(let h=0;h<c;h++){let l=A()*uo,g=A()*uo,p=m(40,120),b=m(3,14);for(let E=0;E<26;E++){let x=A()+A()-1,y=A()+A()-1,w=m(10,62)*(1-.5*Math.abs(y)),v=m(.5,1.7),a=l+x*p,B=g+y*b;e.fillStyle=`rgba(${i[Math.floor(A()*i.length)]},${m(.35,.8).toFixed(2)})`,u(Array.from({length:6},(C,I)=>[a+(I/5-.5)*w,B+(A()-.5)*.7]),C=>v*Math.sin(Math.PI*(.08+.84*C/5)),1)}}for(let[h,l,g]of r)for(let p=5;p>0;p--)e.fillStyle=p>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(h+p*.4,l,g*p*.22,g*p*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[h,l,g]of s){let p=0,b=26,E=Array.from({length:b+1},(y,w)=>{let v=h+(w/b-.5)*g;return A()<.34&&(p+=(A()-.5)*3.4),[v,f(v,l+p+(w/b-.5)*9)]}),x=E.map((y,w)=>Math.max(.35,Math.sin(Math.PI*w/b)*m(.8,2.5)));u(E,y=>x[y],1)}}var Hc={};function Ou(e){if(Hc[e])return Hc[e];let o=document.createElement("canvas");o.width=o.height=uo,m3(o.getContext("2d"),e);let n=Hc[e]=new Ei(o);return n.name="painted "+e,n.wrapS=n.wrapT=KA,n.colorSpace=Io,n}var Gc={full:-.095,phone:-.14},Wu=`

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
`;var{sin:St,cos:wn,PI:Ss,min:Ms,max:Ki,abs:p3,exp:Yi,hypot:g3}=Math,Lr=Ss*2,Pc=(e,o,n)=>e+(o-e)*n,Vi=(e,o,n)=>{let t=Ms(1,Ki(0,(n-e)/(o-e)));return t*t*(3-2*t)},Oc=e=>e-Lr*Math.round(e/Lr),Uu=0,qu=1,qi=2,bs=8,Cs=9,Wc=10,Wo=an.log.len/2,v3=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],La={x:-.21,long:.22,wide:.56},Oo={x:-.43,a:.98,r:.044,out:.036},x3=(e,o)=>Yi(-(((e-La.x)/La.long)**4)-(o/La.wide)**4);function yn(e,o){o=Oc(o);let n=Ki(0,e),t=Ms(Wo-e,Wo+e),r=Ki(0,-wn(o)),s=x3(e,o),c=an.log.r+.01*n+.055*n*n+.026*r*r-.01*Vi(-.35,-.72,e);for(let[d,A,m]of v3)c+=A*Vi(.2,.76,e)**1.35*Yi(-((Oc(o-d)/m)**2));c+=.011*wn(o-.8)*(1-2.1*(e/Wo)**2),c+=(1-s)*(.0048*St(3*o+1.3+e*2.1)+.0036*St(5*o-e*3.4)+.0042*St(11*o+1.8*St(e*5.1+o)+e*2.3)*(.55+.45*St(e*6.3+o*3)))-.0065*s;let i=g3((e-Oo.x)*.9,Oc(o-Oo.a)*an.log.r)/.1;return c+=.03*Yi(-i*i),c-.009*Vi(.022,0,t)}var y3=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function Vu(e,o,n){let t=n?38:8,r=n?64:16;e.id=0,e.net(t,r,(s,c)=>{let i=2*c-1,d=Wo*(n?Math.sign(i)*(1-(1-p3(i))**1.25):i),A=Ss-s*Lr;e.put(o(d,A,yn(d,A)),d,A,Uu)});for(let s of[-1,1])e.id=s<0?0:1,e.net(n?3:1,n?64:16,(c,i)=>{let d=c*Lr*s-Ss,A=yn(s*Wo,d)*i;e.put(o(s*(Wo+.003*(1-i*i)),d,A),i,d,qu)});{let s=n?16:6,c=yn(Oo.x,Oo.a)-.04,i=new X(...o(Oo.x,Oo.a,c)),d=new X(...o(Oo.x-.03,Oo.a-.1,c+.1)).sub(i).normalize(),A=.04+Oo.out;e.id=2,e.turned(i.toArray(),d.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[A-.005,Oo.r],[A,Oo.r-.004]],Uu,s,u=>1+.05*St(3*u+1)+.03*St(5*u)),e.id=3;let[m,f]=w3(d);e.net(n?2:1,s,(u,h)=>{let l=u*Lr,g=(Oo.r-.004)*h*(1+.05*St(3*l+1)+.03*St(5*l)),p=i.clone().addScaledVector(d,A+.002*(1-h)).addScaledVector(m,wn(l)*g).addScaledVector(f,St(l)*g);e.put(p.toArray(),h,l,qu+.5)})}n&&y3.forEach(([s,c,i,d,A],m)=>{e.id=m;let f=5,u=20,h=p=>1+.13*St(3*p+m*2.1)+.09*St(5*p+m)+.05*St(8*p+m*1.7),l=(p,b)=>{let E=b*h(p),x=Ki(-Wo+.004,Ms(Wo-.004,s+i*E*wn(p))),y=c+d*E*St(p),w=A*(1-b**2.4)*(.8+.12*St(x*61+m)+.12*St(y*15+x*23))-.004*b**4;return[x,y,w]};e.net(f,u,(p,b)=>{let[E,x,y]=l(-p*Lr,b);e.put(o(E,x,yn(E,x)+y),1-b,ao(m*7.7+p*u),qi)});let g=Math.round(20+200*i);for(let p=0;p<g;p++){let b=(p+.6*ao(p+m*31))/g*Lr,E=.72+.26*ao(p*3.1+m),[x,y,w]=l(b,E),v=yn(x,y)+w,a=.013+.014*ao(p*5.3+m*3),B=.0034+.0022*ao(p*9.1),C=new X(...o(x,y,v-.002)),I=new X(...o(x,y,v+.01)).sub(C).normalize(),S=new X(...o(x+.012*wn(b),y+.05*St(b),v)).sub(C).normalize(),R=I.clone().cross(S).normalize(),T=C.clone().addScaledVector(S,a*.78).addScaledVector(I,a*.55);T.y-=a*.3;let z=e.count;e.put(C.clone().addScaledVector(R,B).toArray(),.3,ao(p),qi+.5),e.put(C.clone().addScaledVector(R,-B).toArray(),.3,ao(p),qi+.5),e.put(T.toArray(),.95,ao(p),qi+.5),e.index.push(z,z+1,z+2)}})}var w3=e=>{let o=new X(0,0,1).addScaledVector(e,-e.z).normalize();return[o,new X().crossVectors(e,o)]};function Ku(e,o,n){for(let r=0;r<7;r++){let s=-.55+2.7*(r/6)+.2*(ao(r)-.5),c=.13+.08*ao(r*3+1),i=.15+.07*ao(r*5+2),d=[wn(s),St(s)],A=10,m=u=>{let h=o[0]+d[0]*c*u,l=o[1]+d[1]*c*u;return new X(h,n(o[0],o[1])-.01+i*(1.62*u-1.02*u*u),l)};e.id=r;let f=new X(-d[1],0,d[0]);for(let u of[-1,1])for(let h=1;h<=A;h++){let l=.1+.88*h/A,g=m(l),p=m(Ms(1,l+.085)).sub(g),b=.056*St(Ss*Ms(1,.18+.82*l))**.7+.004,E=e.count,x=g.clone().addScaledVector(f,u*b).addScaledVector(p,.9);x.y-=b*.3;let y=.5+.5*ao(h+r*11);e.put(g.toArray(),l,y*.55,Cs),e.put(g.clone().add(p).toArray(),l,y*.7,Cs),e.put(x.toArray(),l,y,Cs),u<0?e.index.push(E,E+1,E+2):e.index.push(E+1,E,E+2)}}}function Yu(e,o,n){o.forEach(([t,r,s,c,i,d],A)=>{for(let m=0;m<d;m++){let f=v=>ao(A*17.3+m*5.9+v),u=t+.05*(f(1)-.5),h=r+.05*(f(2)-.5),l=Math.atan2(c,s)+2.3*(f(3)-.5),g=i*1.3*(.5+.62*f(4)),p=g*(.22+.55*f(5)),b=.0044+.0034*f(6),E=l+1.57+.8*(f(7)-.5),x=n(u,h)-.008,y=e.count,w=(v,a,B,C)=>e.put([u+wn(l)*p*v+wn(E)*b*B*C,x+g*a,h+St(l)*p*v+St(E)*b*B*C],a,f(8),Wc);e.id=A+m;for(let[v,a,B]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let C of[-1,1])w(v,a,B,C);w(1,1-.12*f(9),0,1),e.index.push(y,y+1,y+2,y+1,y+3,y+2,y+2,y+3,y+4,y+3,y+5,y+4,y+4,y+5,y+6)}})}function ju(e,o,n){let t=new X(-St(o.rod.az),0,wn(o.rod.az)),r=n?8:4;o.rests.forEach((s,c)=>{let i=new X(s.f,s.g+s.h,s.r),d=c?[-.055,.035]:[-.02,.03],A=s.h+.1,m=c?1:1.25,f=n?c?9:5:2,u=Array.from({length:f+1},(l,g)=>{let p=g/f,b=1-p,E=St(Ss*p)*A*.03;return[i.x+d[0]*b+E*St(p*6+c*2),i.y-.01-A*b,i.z+d[1]*b+E*wn(p*5+c)]}),h=l=>1+(n?.16*Yi(-(((l-.46)/.05)**2))+.22*Vi(.86,1,l):0);e.id=10+c,e.cord(u,l=>Pc(.0148,.0112,l)*h(l),bs,r);for(let[l,g,p]of[[-1,c?.105:.058,1],[1,c?.072:.074,1.12]]){let b=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*g],[.03+.012*g*8,g]].map(([y,w])=>{let v=i.clone().addScaledVector(t,l*y*p*m);return v.y+=w,v.toArray()});e.id=12+c*2+(l>0?1:0),e.cord(n?b:[b[0],b[2],b[4]],y=>Pc(.0104,.0064,y),bs,r);let E=new X(...b[4]),x=E.clone().sub(new X(...b[3])).normalize();n&&e.turned(E.toArray(),x.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],bs+.5,r)}if(c&&n){let g=new X(...u[5]);e.id=17,e.cord([g.toArray(),[g.x-.012,g.y+.013,g.z-.016],[g.x-.02,g.y+.03,g.z-.025]],p=>Pc(.0075,.005,p),bs,6),e.turned([g.x-.02,g.y+.03,g.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],bs+.5,6)}})}var Ju=`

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
`;var{sin:fr,cos:Uc,tan:E3,max:Kc,min:qc,abs:Vc,hypot:B3,atan2:I3}=Math,b3=(e,o,n)=>{let t=qc(1,Kc(0,(n-e)/(o-e)));return t*t*(3-2*t)},so={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},Xu=(e,o)=>{let n=0;for(let t of[-.034,0,.034])for(let r of[-.15,0,.15])n=Kc(n,yn(e+t,o+r)-.1*Vc(t)-.012*Vc(r));return n};function Yc(e,o,n){let t=(n-.5)*2*so.half+.03*Uc(o*9),r=Vc(t),s=Math.sign(t),c=so.from+so.wide*o+.012*fr(n*5.2+o*3)*(1-.4*o),i=qc(o,1-o)<.004||qc(n,1-n)<.004?-.0055:0,d=o*6.2832,A=s>0?1.1:3.4,m=b3(.75,1.95,r),f=(.0022+.0165*m)*(.62*fr(d*3.35+A+.7*fr(d*1.3+A))+.38*fr(d*6.2+A*2+1.1*n)),u=.0046*fr(d*1.6+t*2.1)*fr(d*.9-t*1.7+1),h=.0105+.0125*m+f+u+i,l,g;if(r<=so.turn){let p=Xu(c,t)+h;l=p*fr(t),g=p*Uc(t)}else{let p=Xu(c,s*so.turn),b=(r-so.turn)*so.down;l=s*p*fr(so.turn)+s*h*(1+.5*m)+s*.05*b*b,g=p*Uc(so.turn)-b;let E=I3(l,g),x=yn(c,E)+.005+Kc(0,h*.5),y=B3(l,g);y<x&&(l*=x/y,g>0&&(g*=x/y))}return he(l,g+e.axisY+c*E3(e.pitch),c)}var C3=he(.8,.55,.24).normalize(),$u=e=>{let o=e.dot(C3)*.5+.5;return .56+.78*o*o*(3-2*o)},{sin:ho,cos:_o,PI:Zu}=Math,jc=24,S3=5.5/jc;function M3({net:e,log:o}){let n=he(_o(e.up),ho(e.up),0),t=he(0,ho(o.pitch),_o(o.pitch));t.addScaledVector(n,-t.dot(n)).normalize();let r=he(e.butt.f,e.butt.y,e.butt.r),s=i=>r.clone().addScaledVector(n,i),c=e.hoop*.5;return{axis:n,across:t,normal:n.clone().cross(t),on:s,r:c,center:s(e.handle+c)}}var Q3=.33;function Qs({axis:e,across:o,center:n,r:t},r,s){s=Math.max(0,s);let c=he(e.x,0,e.z).normalize(),i=Math.min(1,s*1.25),d=e.clone().lerp(c,i*i*(3-2*i)),A=t*(1-.1*s)*Math.sqrt(1-.972*s**3.2),m=n.clone().addScaledVector(d,A*_o(r)).addScaledVector(o,A*ho(r));return m.y-=Q3*s**.92+.01*ho(3*r+1)*s,m}function ed(e,o){let n=M3(o),{axis:t,across:r,normal:s,on:c,r:i,center:d}=n,{handle:A}=o.net,m=[.31,.56,.83],f=g=>.0065*ho(Zu*g)*ho(3.1*g+.6),u=g=>{let p=ho(g*127.1)*43758.5453;return p-Math.floor(p)};e.grid(10,21,(g,p)=>{let b=lt*g,E=Math.round(g*10)%10,x=m.reduce((B,C,I)=>B+.0032*Math.exp(-(((p-C)/.03)**2))*(.45+.55*_o(b-I*2.2)),0),y=.0162-.0038*p+x,w=c((A+.02)*p).addScaledVector(r,y*_o(b)+f(p)).addScaledVector(s,y*ho(b)),v=.5*u(E*7.3)+.3*u(E*3.1+Math.floor(p*5+E*.37))+.2*u(E+Math.floor(p*13)*1.7),a=m.reduce((B,C,I)=>B+Math.exp(-(((p-C)/.022)**2))*Math.max(0,_o(b-I*2.2))**3,0);e.point(w,11039807,(.74+.46*v)*(1-.52*Math.min(1,a))*(.86+.16*Math.min(1,Math.abs(p-.42)*3))*$u(r.clone().multiplyScalar(_o(b)).addScaledVector(s,ho(b))))}),e.tube(c(-.004),c(.225),.0205,.019,6241831,12),e.tube(c(-.01),c(.004),.017,.0215,12159566,12);for(let g=0;g<5;g++)e.tube(c(.226+g*.0052),c(.2312+g*.0052),.0198,.0198,g%2?13214052:14333564,10,!1);for(let g of[-1,1])e.tube(c(A-.125).addScaledVector(r,g*.012),c(A+.012).addScaledVector(r,g*.026),.0085,.0115,11040069,8);for(let g=0;g<9;g++)e.tube(c(A-.108+g*.006),c(A-.1022+g*.006),.0225,.0228,g%2?13214052:14663044,10,!1);e.grid(48,8,(g,p)=>{let b=lt*p,E=-lt*g,x=i+.0125*_o(E),y=d.clone().addScaledVector(t,x*_o(b)).addScaledVector(r,x*ho(b)).addScaledVector(s,.0125*ho(E)),w=.5+.5*ho(E*2+.7),v=u(Math.round(g*8)*5.1+Math.floor(p*9+g*3));e.point(y,11369029,(.76+.22*w+.2*v)*$u(t.clone().multiplyScalar(_o(E)*_o(b)).addScaledVector(r,_o(E)*ho(b)).addScaledVector(s,ho(E))))});let h=12;for(let g of[-1,1])for(let p=0;p<jc;p++)e.grid(h,1,(b,E,x,y)=>{let w=lt*(p/jc+g*S3*E),v=Qs(n,w,E),a=Qs(n,w+g*.04,Math.min(1,E+.02)).sub(Qs(n,w,E-.02)).normalize(),B=he(v.x-d.x,.15,v.z-d.z).normalize(),C=a.clone().cross(B).normalize();v.addScaledVector(C,(b-.5)*.0044).addScaledVector(B,g*.001),y===0&&v.lerp(d.clone().addScaledVector(t,i*_o(w)).addScaledVector(r,i*ho(w)),.8),e.point(v,g>0?13216626:11242071,1-.34*E)},p%2?!1:[1,5]);let l=Qs(n,0,1).add(Qs(n,Zu,1)).multiplyScalar(.5);e.blob(l.x,l.y+.004,l.z,.046,.008,.046,11769184,0,8)}var{sin:So,cos:cn}=Math,Rs=-.23,td=11102266,_r=13933150,R3=6109732,Fn=14265176,k3=7027234;function od(e,o,n,t){let r=o.yaw+.27,s=o.f+.012,c=o.r-.095,i=n(s,c),d=(l,g,p)=>{let b=l*cn(r)-p*So(r),E=l*So(r)+p*cn(r);return he(s+b,i+g+b*Math.tan(o.tiltF)+E*Math.tan(o.tiltR),c+E)},A=(l,g)=>{let p=e.mark().vertex;g();for(let b=p;b<e.mark().vertex;b++)t[b]=[-1,l]},m=0;function f(l,g,p,b,E,x,y,{tilt:w=0,coat:v=null,far:a=!0}={}){let B=[],C=[b,E,x],I=C.indexOf(Math.max(b,E,x));v===null&&m++;for(let S of[-.5,.5])for(let R of[-.5,.5])for(let T of[-.5,.5])B.push(d(l+S*b*cn(w)-R*E*So(w),g+R*E*cn(w)+S*b*So(w),p+T*x));for(let[S,R,T,z,k]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[S,R,T,z].map(Q=>{let D=e.point(B[Q],y,k),M=[Q&4?.5:-.5,Q&2?.5:-.5,Q&1?.5:-.5].map((L,N)=>L*C[N]);return t[D]=v===null?[M[I]-20-m*.37%5,M[0]+M[1]+M[2]-M[I]+m*.119]:[-1,v],D}),a)}let u=(l,g)=>[.176-So(Rs)*l+cn(Rs)*g,.216+cn(Rs)*l+So(Rs)*g],h=(l,g,p,b,E,x,y,w)=>f(...u(l,g),p,E,b,x,y,{tilt:Rs,...w});f(0,.012,0,.3,.02,.508,R3),f(0,.15,0,.284,.01,.49,8015665);for(let l of[-1,1]){for(let g=0;g<2;g++)f(.151*l,.054+g*.1075,0,.02,.1055,.506,[10247989,td][g]);f(0,.1075,.256*l,.29,.213,.02,10641976),f(.151*l,.2195,0,.027,.011,.536,_r),f(0,.2195,.2565*l,.276,.011,.024,_r);for(let g of[-1,1])for(let p=0;p<6;p++){let b=.0205+p*.0352;p%2?f(.1555*g,b,.2565*l,.0125,.0335,.0205,8145963,{far:!1}):f(.151*g,b,.261*l,.0208,.0335,.0125,8868911,{far:!1})}for(let g of[-1,1])A(2,()=>{f(.147*g,.0195,.2675*l,.034,.037,.003,Fn,{coat:2,far:!1}),f(.1625*g,.0195,.252*l,.003,.037,.034,Fn,{coat:2,far:!1})});f(.1625,.196,.165*l,.003,.036,.052,Fn,{coat:2,far:!1}),A(2,()=>e.tube(d(.1665,.2205,.165*l-.028),d(.1665,.2205,.165*l+.028),.0062,.0062,Fn,8))}h(.15,0,0,.262,.014,.492,td);for(let l of[-1,1]){h(.15,0,.2555*l,.3,.03,.025,_r);for(let g of[.014,.286])h(g,.0165,.2505*l,.034,.003,.039,Fn,{coat:2,far:!1})}h(.0115,0,0,.023,.03,.488,_r),h(.2885,0,0,.023,.03,.488,_r),A(3,()=>e.grid(12,6,(l,g)=>{let p=-l*lt,b=(g-.5)*.172,E=.0105+.03*So(Math.PI*g)**.55,x=.0062+.003*So(Math.PI*g)**2,[y,w]=u(.158+1.5*x*cn(p),E+x*So(p));e.point(d(y,w,b),k3,.92+.22*So(p))}));for(let l of[-1,1])h(.158,.01,.086*l,.03,.006,.024,Fn,{coat:2,far:!1});f(-.163,.186,0,.004,.046,.04,Fn,{coat:2}),A(2,()=>{e.tube(d(-.166,.176,0),d(-.173,.176,0),.0072,.006,Fn,8)}),h(.3,-.006,0,.026,.004,.034,Fn,{coat:2,far:!1}),f(-.012,.186,.018,.276,.062,.01,_r),f(-.02,.18,.136,.01,.05,.226,_r);for(let[l,g,p,b]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let E=e.mark().vertex;e.grid(9,14,(x,y,w,v)=>{let[a,B]=[[1e-4,.156],[.054,.156],[.055,.164],[.046,.172],[.044,.214],[.046,.236],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][v],C=-x*lt;e.point(d(l+a*cn(C),B,g+a*So(C)),v===3||v===4||v===5?p:v===9?3810327:b,.94+.1*cn(C))}),e.tube(d(l+.046,.18,g),d(l+.066,.16,g+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([l,g],p)=>{let b=p===2?.03:.034,E=p===2?1.12:.92,x=[[.0012,0,9398850],[.004,.002,9398850],[.0045,.05,9398850],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.098,16181448],[.0238,.101,g],[.0205,.12,g],[.011,.134,g],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],y=e.mark().vertex;e.grid(x.length-1,10,(w,v,a,B)=>{let[C,I,S]=x[B],R=-w*lt;e.point(d(l+E*C*cn(R),.158+.0238*E+E*C*So(R),b+E*I+.012),S,.96+.06*So(R))});for(let w=y;w<e.mark().vertex;w++)t[w]=[-1,3]}),h(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([l,g,p,b],E)=>{let x=(y,w,v)=>{let[a,B]=u(g+y,-.0112-w);return d(a,B,l+v)};e.tube(x(-.017,.004,0),x(.016,.006,.002),.0032,.006,p,5,!1);for(let y=0;y<5;y++){let w=-.9+y*.45,v=e.point(x(.01,.004,0),b,.82);e.point(x(.012-.036*cn(w),.013+.005*(y%2),.038*So(w)),b,1.12),e.point(x(.002,.006,.012*(y<2?-1:1)),b,.95),e.face(v,v+1,v+2,void 0,!1)}})}var D3=`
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
`,vt={f:-1.21,r:-.865,halfF:.568,halfR:.824},T3={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},z3=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],Jc=.235,Fr=.0135;function rd(e,o,n,t){let r=hs({lod:!0}),{sin:s,cos:c,hypot:i,min:d,max:A,exp:m,PI:f}=Math,u=[],h=(P,F,_,U)=>{let ne=r.grid(P,F,_,U);return u.push([ne,P,F]),ne},l=(P,F)=>o(e.x+P,e.z+F),{hat:g,mug:p,kettle:b,book:E}=T3,x=(P,F,_)=>{let U=d(1,A(0,(_-P)/(F-P)));return U*U*(3-2*U)},y=[n.kit.f+.012,n.kit.r-.095],w=n.kit.yaw+.27,v=(P,F)=>{let _=0;for(let[ce,le,pe]of[g,p,b,E])_=A(_,1-x(pe,pe+.1,i(P-ce,F-le)));let U=P-y[0],ne=F-y[1],se=U*c(w)+ne*s(w),te=ne*c(w)-U*s(w);return A(_,1-x(0,.09,i(A(0,Math.abs(se)-.165),A(0,Math.abs(te)-.27))))},a=(P,F)=>{let _=1-v(P,F),U=d(vt.halfF-Math.abs(P-vt.f),vt.halfR-Math.abs(F-vt.r)),ne=.0205+.0022*s(11*P+7*F)+.0016*s(17*F-9*P);for(let[se,te,ce,le,pe,ge]of z3){let ve=ce-se,we=le-te,xe=i(ve,we),Pe=((P-se)*ve+(F-te)*we)/(xe*xe),Ve=((P-se)*we-(F-te)*ve)/xe+.018*s(Pe*5+se*9);Pe>-.15&&Pe<1.15&&(ne+=_*pe*m(-Ve*Ve/(ge*ge*(Ve>0?.6:1.5)))*s(f*d(1,A(0,(Pe+.15)/1.3)))**.8)}return l(P,F)+ne-.0095*(1-x(0,.055,U))};function B(P,F){let _=vt.f+vt.halfF*(2*F-1)+.03*(2*P-1)+.014*s(P*13+F*4),U=vt.r+vt.halfR*(2*P-1)-.03*(2*F-1)+.012*s(17*F+P*3),ne=0,se=(Jc-2*vt.halfF*(1-F)-2*vt.halfR*(1-P))/Math.SQRT2;if(se>0){let te=d(f,se/Fr),ce=Fr*s(te)-A(0,se-f*Fr),le=se-ce;ne=Fr*(1-c(te))+.006*x(f*Fr,.11,se),_-=le/Math.SQRT2,U-=le/Math.SQRT2}return he(_,a(_,U)+ne,U)}let C=[],I=(P,F)=>{let _=r.mark().vertex;F();for(let U=_;U<r.mark().vertex;U++)C[U]=[-1,P]};r.grid(28,40,(P,F)=>{C[r.point(B(P,F),16048049,.97+.03*s(9*P+F*7))]=[P,F]});for(let P of[0,1])for(let F=0;F<49;F++){let _=(F+.5)/49,U=.026+.007*s(F*17);r.grid(2,1,(ne,se)=>{let te=B(_+(ne-.5)*.0085*(1-.45*se)+.004*s(F*5)*se,P+(2*P-1)*U*se);te.y-=.007*se,r.point(te,F%3?14796439:12878945,1-.23*se)})}let S=[0,.012],R=[0,.007];for(let P=1;P<30;P++)S.push(.012+.976*P/30);S.push(.988,1);for(let P=1;P<28;P++)R.push(.007+.986*P/28);R.push(.993,1),r.grid(R.length-1,S.length-1,(P,F,_,U)=>{let ne=Yc(n.log,S[_],R[U]);C[r.point(ne,16777215,1)]=[S[_]-3,R[U]]});for(let P of[0,1])for(let F=0;F<31;F++){let _=Yc(n.log,.012+.976*(F+.5)/31,P),U=P?1:-1;r.grid(1,2,(ne,se)=>{let te=_.clone(),ce=ne*lt;te.x+=U*(.003+.006*se*s(F*7))+.0062*(1-.25*se)*c(ce),te.y+=.004-se*(.05+.008*s(F*5)),te.z+=.0072*(1-.25*se)*s(ce)+.008*s(F*3)*se,r.point(te,F%4?15521448:6263440,1.04-.2*se)})}let[T,z]=g,k=a(T,z),Q=(l(T+.18,z)-l(T-.18,z))/.36,D=(l(T,z+.18)-l(T,z-.18))/.36;function M(P,F,_){let U=F*c(P),ne=F*1.065*s(P);return he(T+U,k+_+U*Q+ne*D,z+ne)}h(16,40,(P,F,_,U)=>{let ne=lt*P,se=.233*F*(1+.029*s(3*ne)+.016*c(5*ne)),te=.01+F*F*(.022+.019*s(2*ne+.6)+.017*s(ne*3));r.point(M(ne,se,te),U===16?13080658:15779444,(U%2?.92:1)*(.88+.06*s(11*ne)+.13*F)*(1-.24*x(.8,.52,F)*x(.44,.52,F))),C[r.mark().vertex-1]=[.233*F-9,1.2*P]});let L=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],N=0;h(L.length-1,36,(P,F,_,U)=>{let[ne,se]=L[U],te=-lt*P;!_&&U&&(N+=i(ne-L[U-1][0],se-L[U-1][1]));let ce=r.point(M(te,ne*(1+.027*s(3*te)),se+.003*c(2*te)),U===1||U===2?9913399:15251816,.89+.085*s(te*19)+.08*c(te*5)+.1*F);U>2&&(C[ce]=[N-8.7,1.2*P])});for(let P of[-1,1])r.grid(7,2,(F,_)=>{let U=2.53+P*_*.42;r.point(M(U,.117+.021*(F-.5)+.062*_,.061-.017*_+.009*s(5*_)),11227201,.9+.17*s(_*4))});let[W,$]=p,J=a(W,$)-.002,re=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];I(1,()=>{h(re.length-1,28,(P,F,_,U)=>{let[ne,se]=re[U],te=-lt*P;r.point(he(W+ne*c(te),J+se,$+ne*s(te)),U>=11?9061660:U>=5&&U<=8?3431268:16773072,U<9?.96+.08*c(te)+.04*s(te):U<11?.7:.78+.16*c(te))}),h(12,8,(P,F)=>{let _=F*3.5-.18,U=-P*lt,ne=.034+.0075*c(U);r.point(he(W+.0075*1.45*s(U),J+.058+ne*c(_),$+.054+ne*s(_)),16771013,.94+.08*c(U))})}),_3(r,E,a,C),ed(r,n),od(r,n.kit,a,C),I(1,()=>F3(r,h,b[0],a(b[0],b[1])-.002,b[1]));let q=r.finish("Tea on the fishing bank"),Z=q.geometry.attributes.normal,oe=new X,ie=new X;for(let[P,F,_]of u)for(let U=0;U<=F;U++){let ne=P+U*(_+1),se=ne+_;oe.fromBufferAttribute(Z,ne).add(ie.fromBufferAttribute(Z,se)).normalize(),Z.setXYZ(ne,oe.x,oe.y,oe.z),Z.setXYZ(se,oe.x,oe.y,oe.z)}q.position.set(e.x,0,e.z),q.castShadow=!0;let ee=new Float32Array(q.geometry.attributes.position.count*2).fill(-1);C.forEach((P,F)=>ee.set(P,2*F)),q.geometry.setAttribute("blanket",new Se(ee,2));let O=q.material;t(O);let Y=O.onBeforeCompile,G=O.customProgramCacheKey.bind(O),V=(P,F,_)=>`near_=max(near_,1.-smoothstep(0.,${_.toFixed(3)},length(vBankAt-vec2(${P[0].toFixed(3)},${P[1].toFixed(3)}))-${F.toFixed(3)}));`;return O.onBeforeCompile=(P,F)=>{Y.call(O,P,F),P.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+P.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),P.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+D3+L3+P.fragmentShader.replace("#include <color_fragment>",`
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
        { vec2 q=vBankAt-vec2(${y.map(_=>_.toFixed(3)).join(",")}); q=vec2((${c(w).toFixed(4)})*q.x+(${s(w).toFixed(4)})*q.y,(${c(w).toFixed(4)})*q.y-(${s(w).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${E[0].toFixed(3)},${E[1].toFixed(3)}); q=vec2((${c(_a).toFixed(4)})*q.x+(${s(_a).toFixed(4)})*q.y,(${c(_a).toFixed(4)})*q.y-(${s(_a).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},O.customProgramCacheKey=()=>G()+"-blanket",q}var nd=(2*so.half-2*so.turn)*so.down+2*so.turn*.262,L3=`

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));
  vec3 c=base*(1.+.52*broad+.30*dab+.26*hair); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${so.wide.toFixed(2)},${nd.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${nd.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${so.wide.toFixed(2)}-m.x);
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
`,_a=.62;function _3(e,[o,n],t,r){let{sin:s,cos:c}=Math,i=c(_a),d=s(_a),A=(u,h,l)=>{let g=o+u*i-l*d,p=n+u*d+l*i;return he(g,t(o,n)+h,p)},m=(u,h)=>{let l=Math.abs(u);return[.08*u*(1-.03*l),h+.034*(1-l**1.7)-.004*l]},f=e.mark().vertex;e.grid(1,12,(u,h)=>{let[l,g]=m(2*u-1,.01);e.point(A(l,g,(h-.5)*.205),Math.abs(u-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*u-1)))});for(let u of[-1,1])e.grid(1,12,(h,l)=>{let[g,p]=m(u*(2*h-1),.01-.0032*l);e.point(A(g,p,u*.1025),5003312,.85)}),e.grid(1,12,(h,l)=>{let[g,p]=m(.94*u*(2*h-1),.0068-.0062*l);e.point(A(g,Math.max(8e-4,p-.012*l*(1-(2*h-1)**2)),u*.0985),15917757,1-.22*l)}),e.grid(1,1,(h,l)=>{let g=u*(.36+.3*h),[p,b]=m(g,.0106);e.point(A(p,b,u*(l-.5)*.12),14267754,1)});for(let u=f;u<e.mark().vertex;u++)r[u]=[-1,0];e.grid(5,1,(u,h)=>e.point(A(.01+(u-.5)*.007+.02*h*h,.014*(1-h)+.002,.1+.055*h),11026479,1.05-.2*h))}function F3(e,o,n,t,r){let{sin:s,cos:c}=Math,i=15785138,d=3693920,A=7619623,m=[[1e-4,.002,d],[.09,0,d],[.112,.006,d],[.117,.011,d],[.1235,.018,i],[.133,.04,i],[.139,.074,i],[.139,.107,i],[.1345,.142,i],[.124,.172,i],[.108,.191,i],[.099,.1965,i],[.1025,.2,d],[.1035,.205,d],[.1005,.21,d],[.09,.217,i],[.062,.229,i],[.03,.2345,i],[0,.235,i]];o(m.length-1,32,(f,u,h,l)=>{let[g,p,b]=m[l],E=-f*lt;e.point(he(n+g*c(E),t+p,r+g*s(E)),b,.97+.06*c(E)+.03*s(2*E))}),e.tube(he(n,t+.228,r),he(n,t+.256,r),.015,.019,A),e.blob(n,t+.261,r,.035,.015,.035,A),o(12,12,(f,u)=>{let h=f*lt,l=.052-.032*u+.006*u**12;e.point(he(n-.091-.144*u+.69*l*s(h),t+.073+.13*u-.021*s(lt*u)+.73*l*s(h),r+l*c(h)),u>.95?d:i,.98+.04*s(h))}),e.tube(he(n-.235,t+.203,r),he(n-.237,t+.205,r),.019,.019,3944484),o(28,8,(f,u)=>{let h=Math.PI*u,l=-lt*f,g=u>.33&&u<.67,p=g?.0155:.0055;e.point(he(n+c(l)*p,t+.15+(.209+p*s(l))*s(h),r+(.132+p*s(l))*c(h)),g?A:d,.95+.12*s(l))});for(let f of[-1,1])e.tube(he(n,t+.15,r+f*.131),he(n,t+.15,r+f*.143),.0115,.0095,d,8,!1)}var{sin:Ut,cos:io,PI:Uo,min:Ji,max:el,abs:Xc}=Math,En=Uo*2,ur=(e,o,n)=>new X(e,o,n),Xi=(e,o,n)=>e+(o-e)*n,ji=3,$c=4,N3=5,ad=6,Zc=7,tl={r:.24,rim:.375,lid:.05,stakes:28,rows:29},dr=e=>{let o=e/tl.rim;return Xi(.176,.214,o)+.064*Ut(Uo*Ji(1,o**.8))**.9-.006};function H3(e){let o=[],n=(d,A)=>{let m=0;for(let f=1.2;f<2.2;f+=.1)m=el(m,yn(d,A*f)*Ut(f));return A*m};for(let[d,A,m,f]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])o.push([n(d,A),d,A,.5*(ao(d*9)-.5),m,f]);for(let[d,A]of[[-.15,.13],[.02,.09],[.15,.12]])o.push([d,Wo+.03,.2,1,A,6]);let{f:t,r,halfF:s,halfR:c}=vt,i=.022;for(let[d,A,m]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])o.push(A===0?[t-s-i,r+d*c,1,.2,m,7]:A===1?[t+d*s,r-c-i,.2,1,m,7]:[t+d*s,r+c+i,.1,-1,m,6]);for(let[d,A]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])o.push([e.creel.f+.205*io(d),e.creel.r+.205*Ut(d),io(d),Ut(d),A,7]);return o}function G3(e,o=()=>e.creel.y){let n=ua(),t=e.log.pitch,r=ur(0,Ut(t),io(t)),s=ur(0,io(t),-Ut(t)),c=ur(0,e.log.axisY,0),i=(v,a,B)=>{let C=c.clone().addScaledVector(r,v).addScaledVector(s,B*io(a));return C.x+=B*Ut(a),[C.x,C.y,C.z]},d=e.creel,A=ur(io(d.yaw),Math.tan(d.tiltF),Ut(d.yaw)).normalize(),m=ur(-Ut(d.yaw),Math.tan(d.tiltR),io(d.yaw)).normalize(),f=m.clone().cross(A).normalize(),u=A.clone().cross(f).normalize(),h=u.clone().cross(f),l=(v,a,B)=>{let C=ur(d.f,d.y,d.r).addScaledVector(u,a*io(v)).addScaledVector(f,B).addScaledVector(h,a*Ut(v));return[C.x,C.y,C.z]},g=Math.atan2(-h.x*.85-h.z*-.3,-u.x*.85-u.z*-.3),p=v=>{Vu(n,i,v),v&&(Ku(n,[.265,-.61],o),Yu(n,H3(e),o)),ju(n,e,v);let{rim:a,stakes:B,rows:C}=tl;n.id=0,n.net(v?6:3,v?28:12,(S,R)=>{let T=Xi(.004,a,R);n.put(l(-S*En,dr(T)-.0085,T),S,R,v?N3:ji+.5)});let I=S=>a+.01+tl.lid*(1-(S/.222)**2);if(!v)n.net(3,12,(S,R)=>{let T=.226*(1-R);n.put(l(-S*En,T,I(T)),S,R,ji+.5)});else{let S=(a-.016)/C,R=2,T=2,z=(D,M,L,N,W,$)=>{n.id=D,n.net(R,N,(J,re)=>{let q=J*En,Z=io(Uo*(B*J+D)),oe=(re-.5)*Uo,[ie,ee,O,Y]=L,G=$*Z;n.put(l(-q,ie(ee)+(O?G+.0052*io(oe):W*Ut(oe)*.5),ee+(O?Ut(oe)*W*.56:0)+(O?0:G+.005*io(oe))),J*ie(ee)*En,re,ji+.49*(.5+.5*Z))})};for(let D=0;D<C;D++)z(D,0,[dr,.01+S*(D+.5),1,0],B*T,S,.0042);for(let D=0;D<B;D++){let M=-D/B*En;n.id=D,n.cord(Array.from({length:6},(L,N)=>{let W=.004+(a-.004)*N/5;return l(M,dr(W),W)}),.004,$c,4)}for(let[D,M,L,N]of[[dr(a)-.001,a+.001,.0068,15],[.224,a+.014,.0056,14]])for(let W=0;W<3;W++)n.id=40+W,n.cord(Array.from({length:57},($,J)=>{let re=J/56*En,q=re*N+W*En/3;return l(-re,D+L*.72*io(q),M+L*.72*Ut(q))}),L*.78,$c,3);for(let D=0;D<12;D++){let M=.216-D*.0172;n.id=60+D,n.net(2,B*T,(L,N)=>{let W=L*En,$=io(Uo*(B*L+D)),J=(N-.5)*Uo,re=el(.002,M+Ut(J)*.0098);n.put(l(W,re,I(M)+.0034*$*Ji(1,M/.06)+.0046*io(J)+(M-re)*.3),L*M*En,N,ji+.49*(.5+.5*$))})}for(let D=0;D<2;D++)n.id=80+D,n.cord(Array.from({length:33},(M,L)=>{let N=L/32,W=.01+.056*Ut(Uo*N)**.62,$=(N-.5)*.17,J=N*26+D*Uo,re=g+Uo/2,q=.0052*io(J),Z=I(Xc($))-.008+W+.0052*Ut(J);return l(re+Math.atan2(q,$),Math.hypot($,q),Z)}),.0052,$c,5);let k=(D,M,L,N)=>{n.id=N;let W=D.length-1,$=0,J=D.map(re=>ur(...re));n.net(W,5,(re,q,Z,oe)=>{let ie=J[Ji(W,oe+1)].clone().sub(J[el(0,oe-1)]).normalize(),ee=ur(d.f,d.y+.2,d.r),O=J[oe].clone().sub(ee);O.addScaledVector(ie,-O.dot(ie)).normalize();let Y=ie.clone().cross(O);!Z&&oe&&($+=J[oe].distanceTo(J[oe-1]));let[G,V]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][Z],P=J[oe].clone().addScaledVector(Y,G*M).addScaledVector(O,V);n.put([P.x,P.y,P.z],$,G,L)})},Q=[];for(let D=0;D<=26;D++){let M=Xi(-.222,.222,D/26);Q.push(l(M<0?g+Uo:g,Xc(M),I(Xc(M))+.0105))}for(let D of[-.017,0,.02,.045,.073,.099,.121]){let M=a-D;Q.push(l(g,dr(Ji(M,a))+(D<.005?.015:.0118)+(D>.11?.003:0),M))}k(Q,.0135,ad,0);{let D=a-.063,M=dr(D)+.015,L=.0205/M,N=[[-L,-.0125],[L,-.0125],[L,.0125],[-L,.0125],[-L,-.0125]];n.id=0,n.cord(N.map(([W,$])=>l(g+W,M,D+$)),.0021,Zc,6),n.cord([[-L*.1,.0125],[0,0],[L*.05,-.014]].map(([W,$])=>l(g+W,M+.0022,D+$)),.0014,Zc,5)}k(Array.from({length:41},(D,M)=>{let L=M/40,N=g+Xi(-1.62,1.5,L),W=a-.017-.225*Ut(Uo*L)**.75-.018*L;return l(N,dr(W)+.011+.006*Ut(Uo*L),W)}),.0125,ad,1);for(let[D,M]of[[g-1.62,a-.017],[g+1.5,a-.035]])n.id=1,n.cord(Array.from({length:17},(L,N)=>{let W=N/16*En;return l(D+io(W)*.0165/.22,dr(M)+.0125,M+Ut(W)*.0165)}),.0023,Zc,6)}};p(!0);let b=n.index.length;p(!1);let E=n.mesh("","",null,"","").geometry,x=E.attributes.made,y=E.attributes.normal;for(let v=0;v<x.count;v++)x.getZ(v)>=Cs&&y.setXYZ(v,.46,.8,.39);let w=E.index.array;return{geometry:E,near:new Se(w.slice(0,b),1),far:new Se(w.slice(b),1)}}var P3=` if (made.z > ${Wc-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function sd(e,o,n,t,r={value:0}){let{geometry:s,near:c,far:i}=G3(o,t),d=new Qt({side:rt,fog:!0});s.setIndex(c),d.name="log-and-creel",n(d);let A=d.onBeforeCompile,m=d.customProgramCacheKey.bind(d);d.onBeforeCompile=(u,h)=>{A.call(d,u,h),u.uniforms.uTuftTime=r,u.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+P3+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),u.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+O3+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},d.customProgramCacheKey=()=>m()+"|log-and-creel";let f=new _e(s,d);return f.name="The log and the creel",f.position.set(e.x,0,e.z),f.castShadow=!0,f.receiveShadow=!1,f.userData.lod={near:c,far:i,on:"near"},f}var O3=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${Ju}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var W3=e=>.8*Math.min(1,5/Math.max(e,.1)),st={x:42.45,z:-12.6},Bn={x0:st.x-4.5,x1:st.x+9.5,z0:st.z-12,z1:st.z+12},$i=an.log.len/2,oo={f:.42,r:.32,w:.28},Fa={f:2.6,r:.15,w:.45},ks=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,U3=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${st.x.toFixed(3)}, ${st.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-$i).toFixed(3)}), vec2(0.0, ${$i.toFixed(3)})) - ${(an.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${ks(Rn.creel)}), dKit = length(q - ${ks(Rn.kit)});
  float dPath = stationSeg(q, vec2(${oo.f}, 0.0), vec2(${Fa.f}, ${Fa.r})) - ${Fa.w};
  vec2 rug = abs(q - ${ks(vt)}) - vec2(${vt.halfF}, ${vt.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${oo.f}, ${-oo.r}), vec2(${oo.f}, ${oo.r})) - ${oo.w},
              min(dRug,min(dCreel - ${(an.creel.w/2+.02).toFixed(3)}, dKit - ${(an.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,Nr=(e,o,n,t,r,s)=>{let c=r-n,i=s-t,d=Math.max(0,Math.min(1,((e-n)*c+(o-t)*i)/(c*c+i*i)));return Math.hypot(e-n-c*d,o-t-i*d)};function Zi(e,o){let n=e-st.x,t=o-st.z,r=Nr(n,t,0,-$i,0,$i)-an.log.r-.04,s=Math.hypot(n-Rn.creel.f,t-Rn.creel.r),c=Math.hypot(n-Rn.kit.f,t-Rn.kit.r),i=Math.max(Math.abs(n-vt.f)-vt.halfF,Math.abs(t-vt.r)-vt.halfR),d=Nr(n,t,oo.f,-oo.r,oo.f,oo.r)-oo.w;return{things:Math.min(r,s-an.creel.w/2-.02,i),feet:d,edge:Math.min(r-.75,Nr(n,t,oo.f,0,Fa.f,Fa.r)-Fa.w,s-.6,c-.8,i-.28,Nr(n,t,-2.55,.32,-.08,.58)-.24)}}function q3(e,o){let n=Nr(e,o,oo.f,-oo.r,oo.f,oo.r)-oo.w,t=Nr(e,o,-.21,.55,2.3,-.09)-.18,r=Nr(e,o,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,t,r)+.08)/.5)))}var V3="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",id="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",cd="// STATION_ROOT_SCALE";function ld({scene:e,light:o,water:n=.02,time:t={value:0}}){let r=(w,v,a)=>new X(st.x+w,v,st.z+a),s=[],i=Math.ceil((Bn.x1-Bn.x0)/.5),d=Math.ceil((Bn.z1-Bn.z0)/.5),A=Array.from({length:i*d},()=>[]),m=(w,v)=>[Math.floor((w-Bn.x0)/.5),Math.floor((v-Bn.z0)/.5)];function f(w){let v=w.geometry.attributes.position,a=w.geometry.index;if(!v)return;w.updateWorldMatrix(!0,!1);let B=[new X,new X,new X],C=a?a.count:v.count;for(let I=0;I<C;I+=3){for(let N=0;N<3;N++)B[N].fromBufferAttribute(v,a?a.getX(I+N):I+N).applyMatrix4(w.matrixWorld);let S=Math.min(B[0].x,B[1].x,B[2].x),R=Math.max(B[0].x,B[1].x,B[2].x),T=Math.min(B[0].z,B[1].z,B[2].z),z=Math.max(B[0].z,B[1].z,B[2].z);if(R<Bn.x0||S>Bn.x1||z<Bn.z0||T>Bn.z1)continue;let k=s.length;s.push(B.map(N=>[N.x,N.y,N.z]));let[Q,D]=m(S,T),[M,L]=m(R,z);for(let N=Math.max(0,Q);N<=Math.min(i-1,M);N++)for(let W=Math.max(0,D);W<=Math.min(d-1,L);W++)A[W*i+N].push(k)}}function u(w,v,a=!1){let[B,C]=m(w,v);if(B<0||C<0||B>=i||C>=d)return a?n:null;let I=-1/0,S=1/0,R=n;for(let T of A[C*i+B]){let[z,k,Q]=s[T],D=(k[2]-Q[2])*(z[0]-Q[0])+(Q[0]-k[0])*(z[2]-Q[2]);if(Math.abs(D)>1e-12){let M=((k[2]-Q[2])*(w-Q[0])+(Q[0]-k[0])*(v-Q[2]))/D,L=((Q[2]-z[2])*(w-Q[0])+(z[0]-Q[0])*(v-Q[2]))/D,N=1-M-L;M>=-1e-6&&L>=-1e-6&&N>=-1e-6&&(I=Math.max(I,M*z[1]+L*k[1]+N*Q[1]))}if(a)for(let M of s[T]){let L=(M[0]-w)**2+(M[2]-v)**2;L<S&&(S=L,R=M[1])}}return I>-1/0?I:a?R:null}let h=(w,v)=>u(w,v,!0),l=(w,v=16777215)=>{let a=new Qt({map:w,color:v,side:rt,fog:!0});return o(a),a},g=(w,v)=>{let a=[],B=[],C=[],I=[],S=new X,R=new ca;for(let Q of v)Q.updateMatrixWorld(!0),Q.traverse(D=>{if(!D.isMesh)return;let{position:M,normal:L,color:N}=D.geometry.attributes,W=a.length/3,$=D.material.color;R.getNormalMatrix(D.matrixWorld);for(let J=0;J<M.count;J++)a.push(...S.fromBufferAttribute(M,J).applyMatrix4(D.matrixWorld)),B.push(...S.fromBufferAttribute(L,J).applyMatrix3(R).normalize()),C.push($.r*(N?N.getX(J):1),$.g*(N?N.getY(J):1),$.b*(N?N.getZ(J):1));for(let J of D.geometry.index.array)I.push(W+J);D.geometry.dispose()});let T=new et;T.setIndex(I),T.setAttribute("position",new $e(a,3)),T.setAttribute("normal",new $e(B,3)),T.setAttribute("color",new $e(C,3));let z=l(null);z.vertexColors=!0;let k=new _e(T,z);return k.name=w,k},p=new Po;p.name="fishing_station";async function b(){if(!s.length)return console.warn("station: no turf sampled round the seat"),null;let w=t1((D,M)=>h(st.x+D,st.z+M),n);p.add(y.seat=sd(st,w,o,(D,M)=>h(st.x+D,st.z+M),t));let v=r1(y.finish);v.draw((D,M)=>{let L=w.rod.at(D);return M.set(st.x+L.f,L.y,st.z+L.r)});let a=[[.1,.03],...o1.map(D=>[D,n1(D)+.004])].map(([D,M])=>{let L=w.rod.at(D);return r(L.f,L.y-M,L.r)}),B=new xf(new et().setFromPoints([...a,...w.line.pts.map(D=>r(D.f,D.y,D.r))]),new vf({color:15920868,transparent:!0,opacity:.8,fog:!0})),C=r(w.line.pts[0].f,w.line.pts[0].y,w.line.pts[0].r),I=new X;B.onBeforeRender=(D,M,L)=>{B.material.opacity=W3(I.setFromMatrixPosition(L.matrixWorld).distanceTo(C))};let S=new _e(e1(12),new Qt({color:16777215})),R=w.line.pts[1];S.scale.setScalar(vc),S.position.copy(r(R.f,R.y-Zf*vc,R.r));let T=v.group.children[0];v.group.remove(T);let z=g("rod_fittings",[v.group,S]);for(let D of[T,z])D.castShadow=!0;T.frustumCulled=!0,p.add(T,z,B),y.resting=[T,z,B];let k=[],Q=[];for(let D of s){let M=D.map(L=>q3(L[0]-st.x,L[2]-st.z));if(!(Math.max(...M)<.01&&!D.some(L=>Math.abs(L[0]-st.x)<2.2&&Math.abs(L[2]-st.z)<2.1)))for(let L=0;L<3;L++)k.push(D[L][0],D[L][1]+.012,D[L][2]),Q.push(M[L])}if(k.length){let D=new et;D.setAttribute("position",new $e(k,3)),D.setAttribute("aWorn",new $e(Q,1)),D.computeVertexNormals();let M=new Qt({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});o(M);let L=M.onBeforeCompile,N=M.customProgramCacheKey.bind(M);M.onBeforeCompile=($,J)=>{L.call(M,$,J),$.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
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
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},M.customProgramCacheKey=()=>N()+"|worn";let W=new _e(D,M);W.renderOrder=1,p.add(W)}return y.picnic=rd(st,h,w,o),p.add(y.picnic),e.add(p),y.picnic.updateWorldMatrix(!0,!1),y.layout=w,console.info(`station: seat ${w.seat.y.toFixed(2)} m (${(w.seat.y-h(st.x,st.z)).toFixed(2)} over the turf), log pitched ${(w.log.pitch*57.3).toFixed(1)} deg, net at ${(w.net.up*57.3).toFixed(0)} deg, rod ${(w.rod.pitch*57.3).toFixed(0)} deg, ${s.length} turf triangles`),w}function E(w,v=()=>null){let a=0,B=(I,S)=>{if(!I||I.userData.station)return;I.userData.station=!0;let R=I.onBeforeCompile,T=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(z,k)=>{R.call(I,z,k);for(let[Q,D]of S){if(!z.vertexShader.includes(Q)){console.warn("station: meadow anchor missing in",I.name||I.type,Q);continue}z.vertexShader=z.vertexShader.replace(Q,Q+D)}z.vertexShader=U3+z.vertexShader,S[0][0]===cd&&z.fragmentShader?.includes("vEntryRest")&&(z.fragmentShader=z.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${st.x}, ${st.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},I.customProgramCacheKey=()=>T()+"|station",I.needsUpdate=!0,a++},C=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return w.traverse(I=>{if(!I.isMesh)return;let S=I.material?.name||"";if(/blade/i.test(S))for(let R of[I.material,v(I.material)])B(R,[[cd,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[V3," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(S)&&(B(I.material,[[id,C]]),B(I.customDepthMaterial,[[id,C]]))}),a}let y={finish:{material:w=>new Qt({...w,fog:!0}),light:o},sampleGround:f,build:b,clearMeadow:E,ground:h,turfAt:u,group:p,layout:null,resting:[],SEAT:st,footprint:{...st,rug:vt,creel:Rn.creel}};return y}var Ad=`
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
`;var{sin:fd,cos:ol,tan:K3,abs:Y3,min:e0,max:j3}=Math,Mt=(e,o,n)=>new X(e,o,n),Na=.3176,t0=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,o])=>({y:-.1575,z:e,w:o,t:.0605,l:1.0776})),ud=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,o)=>({...e,l:1.063-.004*o})),Nn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},hr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},qt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Hn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},J3=90,X3=sr;function dd(e=Mt(1,1,1),o=!1,n=()=>qt.foot){let{piece:t,bolt:r,mesh:s}=ma(e,o,J3),c=Mt(1,0,0),i=Mt(0,ol(Na),-fd(Na));t0.forEach((f,u)=>t(1+u,Mt(-f.l+.004*u,f.y,f.z),Mt(f.l-.003*u,f.y,f.z),Mt(0,0,1),f.w,f.t,{r:.014,rows:26,dark:(h,l,g,p)=>{let b=p>.3?u<2:p<-.3?u>0:!1,E=(l+f.t)/(2*f.t);return(b?1-.72*e0(1,E*1.8):1)*(l>0?.72:1)}})),ud.forEach((f,u)=>t(4+u,Mt(-f.l,f.y,f.z),Mt(f.l,f.y,f.z),i,f.w,f.t,{r:.014,rows:u?26:46,dark:(h,l,g,p)=>p<-.3&&u<2?.62:p>.3&&u>0?.8:1}));for(let f of[-1,1]){let u=K3(Na),h=l=>Mt(f*Nn.x,l,Nn.z0-u*1.013*l);t(f>0?7:8,h(Nn.y[0]),h(Nn.y[1]),c,Nn.w,Nn.t,{rows:14,r:.013,dark:(l,g,p,b,E)=>((Nn.y[0]+Nn.y[1])/2+p*ol(Na)<-.1?.72:1)*(E<-.3||E>.3?1:.94)}),t(f>0?9:10,Mt(f*hr.x,hr.y,hr.z[0]),Mt(f*hr.x,hr.y,hr.z[1]),c,hr.w,hr.t,{rows:8,dark:()=>.62}),qt.z.forEach(([l,g],p)=>{let b=w=>Mt(f*qt.x,w,l+g*(qt.from-w)),E=()=>{let w=qt.foot;for(let v=0;v<4;v++)w=j3(qt.foot-.6,e0(qt.foot,n(f*qt.x,l+g*(qt.from-w))-.05));return w},x=E(),y=b(qt.top).distanceTo(b(x))/2;t(11+p*2+(f>0?0:1),b(qt.top),b(x),c,qt.w,qt.t,{rows:8,r:.013,dark:(w,v,a)=>.66+.34*e0(1,(a+y)/.1)})}),t(f>0?15:16,Mt(f*Hn.x,Hn.y,Hn.z[0]),Mt(f*Hn.x,Hn.y,Hn.z[1]),c,Hn.w,Hn.t,{rows:7,r:.01,caps:[0,0],dark:(l,g,p)=>.7+.3*e0(1,(.2875-Y3(p)-.055)/.05)})}let d=0,A=Mt(0,fd(Na),ol(Na));for(let f of[-1,1]){for(let[u,h]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let l of h)r(Mt(f*(.872+.006*X3(d)),t0[u].y+t0[u].t-4e-4,t0[u].z+l),Mt(0,1,0),d++);ud.forEach((u,h)=>{for(let l of h<2?[-.055,.055]:[0])r(Mt(f*Nn.x,u.y,u.z).addScaledVector(i,l).addScaledVector(A,u.t-4e-4),A,d++)});for(let u of[-.288])for(let[h,l]of qt.z)r(Mt(f*(qt.x+qt.w-4e-4),u,h+l*(qt.from-u)),Mt(f,0,0),d++);for(let u of[-.119,.426])r(Mt(f*(qt.x+qt.w-4e-4),Hn.y,u),Mt(f,0,0),d++)}let m=s();return m.computeBoundingSphere(),m.boundingBox=new ht(Mt(-1.081,-.841,-.567),Mt(1.08,.839,.564)).applyMatrix4(new We().makeScale(1/e.x,1/e.y,1/e.z)),m}var hd=pa+`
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
`;function md(e,o,n,t,r){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBenchSun:o,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),s.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+hd+t+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Hr,sin:Ha,cos:pd,pow:gd,max:Ds}=Math;function vd(e){let o=0;for(let n=0;n<e.count;n++){if(Hr(e.getY(n))>.002)continue;let t=e.getX(n),r=e.getZ(n),s=wt.x[t<0?0:1],c=wt.z[r<0?0:1];Hr(t-s)>.17||Hr(r-c)>.13||(e.setX(n,s+(t<0?.082:-.082)),e.setZ(n,c+(r<0?.082:-.082)),o++)}return o&&(e.needsUpdate=!0),o}function xd(e,o,n){let c=[],i=[],d=[];function A(l,g,p,b,E){let x=l*e*.5,y=g*n*.5,w=Hr(x),v=Hr(y),a=.082,B=Ds(0,w-e*.5+a),C=Ds(0,v-n*.5+a),I=1-a/Ds(a,Math.sqrt(B*B+C*C)),S=Math.exp(-10*(x-.034)*(x-.034)),R=gd(Ds(0,g),6),T=($,J)=>Ds(0,1-Hr(x-$)/J),z=R*(.023*T(-.49,.094)+.012*T(-.254,.042)+.027*T(.49,.061)+.009*T(.394,.092)),k=.0029*Ha(17*x+7*y)+.002*Ha(4*x-22*y+.7),Q=gd(Hr(l),6),D=o*.5-b+k-.007*S-.003*R-z*E,M=.0023*pd(32*x+3*y)+.003*Ha(12*x+7*y),L=x-l*(p+B*I)-l*Q*(.006+.008*pd(14*y)+.002*Ha(19*y+D*74)),N=y-g*(p+C*I)-R*(.006+.01*S+M+z*E*.69);c.push(L,D,N);let W=(.94+.027*Ha(16*x+3*g)+.034*Ha(3*x-8*y)+S*.106)*(1-.27*z/.024)*(1+.092*E);return i.push(.52*W,.437*W,.32*W),c.length/3-1}for(let l=0;l<=16;l++)for(let g=0;g<=36;g++){let p=A(2*g/36-1,2*l/16-1,.034,0,0);!g||!l||(g===1&&l===1||g===36&&l===16?d.push(p-37-1,p-1,p,p-37-1,p,p-37):d.push(p-37-1,p-1,p-37,p-37,p-1,p))}let m=[];for(let l=0;l<36;l++)m.push(l);for(let l=0;l<16;l++)m.push(l*37+36);for(let l=36;l>0;l--)m.push(592+l);for(let l=16;l>0;l--)m.push(l*37);let f=m;for(let[l,g,p]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,o,0]]){let b=m.map(E=>A(2*(E%37)/36-1,2*Math.floor(E/37)/16-1,l,g,p));for(let E=0;E<b.length;E++){let x=(E+1)%b.length;d.push(f[E],f[x],b[E],f[x],b[x],b[E])}f=b}let u=A(0,0,0,o,0);for(let l=0;l<f.length;l++)d.push(f[l],f[(l+1)%f.length],u);let h=new et;return h.setAttribute("position",new $e(c,3)),h.setAttribute("color",new $e(i,3)),h.setIndex(d),h.computeVertexNormals(),h}function yd(e){let o=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=t=>{o(t),t.uniforms.uGardenBrush=rn(),t.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var wd=`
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
}`;var $3=`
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
}`,Z3=`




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
}`;function o0(e,o,n,t,r,s=null,c=!1){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uGardenSun:o,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),c&&(i.uniforms.uTimber=rr(),i.vertexShader=`varying vec3 vPlank;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),i.fragmentShader=`uniform mat4 modelMatrix;
`+ga+ar+wd+Z3+$3+`varying vec3 vPlank;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),c&&(i.uniforms.uGardenBrush=rn()),s&&(i.uniforms.uSillFlowerDetail={value:s},i.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),i.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+i.fragmentShader),i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),i.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+i.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),i.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+t+i.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uGardenSun,uGardenLive));
      float facing=sceneFacing(vGardenNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uGardenLive);
      outgoingLight=diffuseColor.rgb*(.72+.60*facing*visibility)*sceneShadowContrast(facing*visibility);
      ${c?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${s?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!s+"-"+c}var ev=`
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
`;function Ed(e,o,n,t){let r=e.onBeforeCompile,s=e.customProgramCacheKey.bind(e);e.onBeforeCompile=c=>{r(c),e.isMeshDepthMaterial||J1(c),Object.assign(c.uniforms,{uSillField:o.uTex,uSillFieldMin:o.uMin,uSillFieldSize:o.uSize,uSillTime:n,uSillWorldToLocal:{value:t}}),c.vertexShader=ev+c.vertexShader,c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),c.vertexShader=c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),c.vertexShader=c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>s()+"-sill-wind-v369g"}var Ga=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,Gr=16,ln={rect:{value:Array.from({length:Gr},()=>new zt(0,0,-1,-1))},no:{value:new Float32Array(Gr)},span:{value:Array.from({length:4},()=>new Qe(0,0))},kind:{value:new Float32Array(Gr)},n:0},Ts=[];function Bd(e,o=!1,n=-3.52,t=1.47){if(ln.n>=Gr)return;let r=e.max.x-e.min.x,s=e.max.z-e.min.z,c={rect:null,wall:0,kind:o?1:0,no:ln.n++};s<r?(c.rect=[e.min.x,e.min.y,e.max.x,e.max.y],c.wall=e.min.z>n?0:1):(c.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],c.wall=e.min.x<t?2:3),Ts.push(c),Ts.sort((i,d)=>i.wall-d.wall||i.no-d.no),Ts.forEach((i,d)=>{ln.rect.value[d].fromArray(i.rect),ln.kind.value[d]=i.kind,ln.no.value[d]=i.no}),ln.span.value.forEach((i,d)=>i.set(Ts.filter(A=>A.wall<d).length,Ts.filter(A=>A.wall<=d).length))}var Id=`uniform vec4 uHwOpen[${Gr}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Gr}], uHwOpenKind[${Gr}];
`,bd=`{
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
}`,Cd=`{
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
}`,Sd=`{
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
}`,Md=`{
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
}`;var{sin:nl,cos:rl,PI:tv,floor:n0}=Math,ov=[[-1.7015,-3.519],[5.169,-3.519]],Qd=.212,nv=(e,o,n)=>{let t=Math.imul(e,374761393)^Math.imul(o,668265263)^Math.imul(n,1440662683);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},al=(e,o,n)=>{let t=n0(e),r=n0(o),s=n0(n),c=f=>f*f*(3-2*f),i=c(e-t),d=c(o-r),A=c(n-s),m=0;for(let f=0;f<8;f++)m+=nv(t+(f&1),r+(f>>1&1),s+(f>>2))*(f&1?i:1-i)*(f&2?d:1-d)*(f&4?A:1-A);return m-.5},Rd=[[7.72,.36,.026,.01],[7.98,.36,.03,.014],[8.16,.36,.026,.015],[8.34,.36,.034,.016],[8.52,.36,.028,.015],[8.7,.36,.036,.014],[8.86,.36,.03,.011],[8.975,.36,.03,.007],[9.012,.364,.03,.005],[9.04,.381,.03,.006],[9.062,.388,.03,.007],[9.105,.39,.032,.008],[9.143,.388,.032,.006],[9.158,.4,.034,.005],[9.17,.416,.036,.006],[9.205,.42,.04,.01],[9.234,.416,.044,.011],[9.249,.402,.05,.01],[9.258,.35,.06,.009],[9.266,.285,.05,.008],[9.266,.232,.024,.004],[9.256,Qd,.012,0],[9.12,Qd,.012,0]];function kd(e=!1){let o=e?2:5,n=e?2:3,t=e?Rd.filter((m,f)=>![1,3,5,8,10,11,13,19].includes(f)):Rd,r=4*(o+n),s=[],c=[],i=[];ov.forEach(([m,f],u)=>{let h=s.length/3,l=u?-.01:.012;t.forEach(([g,p,b,E],x)=>{for(let y=0;y<=r;y++){let w=n0(y%r/(o+n)),v=y%r%(o+n),a=p-b,B,C;if(v<o)B=p,C=-a+2*a*v/o;else{let M=(v-o)/n*tv/2;B=a+b*rl(M),C=a+b*nl(M)}let[I,S]=[[B,C],[-C,B],[-B,-C],[C,-B]][w],R=g>9.15,T=v>=o||v===0?.55:1,z=1+E*(1.5*al(I*3.1+7*u,g*2.3,S*3.1+5)+1*al(I*9+3,g*7,S*9+11*u))/p*T,k=R?(.008*I/p*(u?1:-1)+.005*S/p)*(p>.3?1:Math.max(0,(p-.215)/.085))*(g>9.2?1:.55)+(p>.25?.01*al(I*6,3+u,S*6)-.004:0):0,Q=l*(R?-1.3:1);if(I*=z,S*=z,s.push(m+I*rl(Q)-S*nl(Q),g+k,f+S*rl(Q)+I*nl(Q)),c.push(.13+.37*u+(w%2?.22:0)+.24*C,.1+.4*(g-7.7)),!x||y===r)continue;let D=h+x*(r+1)+y;i.push(D-r-1,D,D+1,D-r-1,D+1,D-r)}})});let d=new et;d.setAttribute("position",new Se(new Float32Array(s),3)),d.setAttribute("uv",new Se(new Float32Array(c),2)),d.setIndex(i),d.computeVertexNormals();let A=d.attributes.normal;for(let m=0;m<A.count;m+=r+1){let f=m,u=m+r,h=[A.getX(f)+A.getX(u),A.getY(f)+A.getY(u),A.getZ(f)+A.getZ(u)],l=Math.hypot(...h)||1;for(let g of[f,u])A.setXYZ(g,h[0]/l,h[1]/l,h[2]/l)}return d.setAttribute("color",new Se(new Uint8Array(A.count*4).fill(255),4,!0)),d.computeBoundingBox(),d.computeBoundingSphere(),d}var Dd=`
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
`;var Td=Do.has("house");function zd(e,o,n,t,r,s,c=!1){let i=d=>new o.Color(...d.map(A=>A/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTrowelTile:Es.tile,uTrowelOn:Es.on,uChimneySun:n,uChimneyLive:s,uChimneyLit:{value:i(c?[103,106,98]:Td?[152,120,92]:[169,155,128])},uChimneyShade:{value:i(c?[43,47,43]:Td?[54,41,26]:[49,54,45])},uChimneyMedian:{value:i(c?[147,151,149]:[197,177,151])},uShMatrix:t.matrix,uShMap:t.map,uShSize:t.size,uShOn:t.on,uShLite:t.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Ga+(c?"":Dd)+r+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${c?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${c?"":Md+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+c}var Ld=`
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
`;var Fo={half:55,near:200,far:700},_d={tan:.012,max:.5},r0=e=>e.toFixed(4),zs="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Nd=`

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
 float shK=4096./uShSize.x,texM=${r0(2*Fo.half)}/uShSize.x,rFar=${r0(_d.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${r0(Fo.far-Fo.near)}*${r0(_d.tan)}/texM;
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
${Nd}vec3 sceneShadeTint(float lit){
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
`,rv=`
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
`,av=`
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
`,Fd="vec3(.97815,0.,.20791)",Ls=`
#ifdef SHADE_AT_POINTS
${ir}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Nd}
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
`;function qo(e,o,n,t,{wind:r=!1,turf:s=!1,glass:c=!1,roof:i=!1,bark:d=!1,soft:A=!1,stiff:m=!1,skim:f=!1,trim:u=!1,leafy:h=!1,low:l=!1,houseCentre:g=null,bank:p=null,ground:b=null}={}){let E=!!e.userData.glints,x=e.onBeforeCompile,y=e.customProgramCacheKey.bind(e);e.onBeforeCompile=w=>{x(w),(s||d||u)&&(w.uniforms.uGardenBrush=rn()),i&&(w.uniforms.uLimeTile=da.lime),w.vertexShader=w.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(w.uniforms,{uSceneSun:o,uSceneLive:t,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),u&&(w.uniforms.uHouseCentre={value:g},w.uniforms.uTimber=rr()),s&&b&&Object.assign(w.uniforms,b.uniforms),s&&b&&p&&Object.assign(w.uniforms,{uSea:p.level,uBankTime:p.time});let v=f&&p;v&&Object.assign(w.uniforms,{uSkimSea:p.level,uSkimTime:p.time});let a=s&&b&&!r;w.vertexShader=(a?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+zs+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(i?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+w.vertexShader.replace("#include <project_vertex>",`${i?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${i?".012":f?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${m?"+uSceneSun*.9":""},1.);`}
   ${a?`{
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
`+rv+av+pu+w.fragmentShader,w.uniforms.uBarkTile=ws.tile,w.uniforms.uBarkOn=ws.on);let B=s&&b?`uniform mat4 uShMatrix;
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
   ${d?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${s||d||h||E?"":`shFaces=${i?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${i?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${s&&b?"apronShadow(vSceneGround)":f?"timberShadow()":d||m?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${s?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${s&&b?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${s&&b&&p?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${d?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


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

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${Fd})*sign(dot(sceneKey,${Fd}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*(1.-smoothstep(16.,40.,away))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:h?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${l?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${l?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${s?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${s?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${s&&b?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${u?`{ vec3 tn=normalize(vSceneNormal);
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
   ${i?`{


    float distRoof=length(cameraPosition-vSceneWorld);
    float roofFar=smoothstep(17.,78.,distRoof);
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.22,.99,roofFar)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    ${Do.has("house")?Cd:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${Sd}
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
  `,S=c?"vec2 q = vGlassUv;":"#include <opaque_fragment>";w.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(u?ar+" uniform vec3 uHouseCentre;":"")+(i?" varying vec3 vRoofLocal, vSlopeNormal;"+Qi+Ga+Ci+Lf:"")+`
`+mo+(s&&b?kn:"")+(s&&b&&p?qf:"")+(v?Ld:"")+B+C+w.fragmentShader.replace(S,I+S)},e.customProgramCacheKey=()=>y()+"-scene-light-v713b-"+(i?"hw-":"")+(m?"stiff-":"")+(f?"skim-":"")+(h?"leafy-":"")+(l?"low-":"")+(E?"glints-":"")+[r,s,c,i,d,A,u,!!b,!!(s&&b&&p)].join("-"),e.needsUpdate=!0}function Hd(e,o=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(o)||/^WEB_Illustrated(Bark|Leaf)/.test(o)||/^WEB_petal_/.test(o)}var a0=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,Gd=mo.slice(mo.indexOf("vec3 sceneTurfTint("),mo.indexOf("float sceneFacing("));function Pd(e,o,n,t,r){let s=[],c=[],i=[],d=[],A=[-1,1],m=2477,f=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296;function u(h,l){let g=Pf(h,l),p=d1(h,l);if(g>.46||f()+.92*g>1.13*p-.28||va(h,l,n,t)<.63)return;let b=e(h-.18,l)-e(h+.18,l),E=e(h,l-.18)-e(h,l+.18),x=Math.atan2(E,b),y=x+.8*(f()-.5),w=Math.cos(x),v=Math.sin(x),a=.62+.25*p+.36*f(),B=new at(6260064),C=new at(13752944).lerp(new at(10009956),f());for(let I=0;I<4;I++){let S=y+(I-1.5)*.69+.46*(f()-.5),R=Math.cos(S),T=Math.sin(S),z=(f()-.5)*.11,k=.039+.043*(I%2),Q=h-w*k-v*z,D=l-v*k+w*z,M=e(Q,D)-.017,L=a*(.094+.097*f()),N=a*(.154+.184*f()),W=a*(.009+.007*f()),$=(.95+.2*f())*L,J=Math.min(.57,Math.sqrt(2.2*$)),re=C.clone().multiplyScalar(.85+.32*f()),q=B.clone().lerp(re,.26),Z=B.clone().lerp(re,.61),oe=s.length/3,ie=I%2?.6:-.6,ee=(O,Y,G,V,P)=>{let F=G+ie*O*(1-P)*.28;s.push(Q+R*O-T*F,M+Y+ie*G,D+T*O+R*F);let _=G<0?.89:1.06;c.push(V.r*_,V.g*_,V.b),i.push(Q,M,D,P*J)};for(let O of A)ee(0,0,O*W*.12,B,0);for(let O of A)ee(.23*N,.41*L,O*W*.89,q,.33);for(let O of A)ee(.56*N,.755*L,O*W*.53,Z,.66);ee(N,$,0,re,1);for(let O=oe;O<oe+4;O+=2)d.push(O,O+2,O+1,O+1,O+2,O+3);d.push(oe+4,oe+6,oe+5)}}if(r){let{N:h,x0:l,z0:g,cw:p,ch:b,h:E}=r,x=.0225;for(let y=0;y<h-1;y++)for(let w=0;w<h-1;w++){let v=w+h*y,a=E[v],B=E[v+1],C=E[v+h],I=l+(w+.5)*p,S=g+(y+.5)*b;a<x!=B<x&&u(I+p*(x-a)/(B-a),S),a<x!=C<x&&u(I,S+b*(x-a)/(C-a))}}return _s(s,c,i,d,o,"path_grass")}function _s(e,o,n,t,r,s,c=null){let i=new et;i.setAttribute("position",new $e(e,3)),i.setAttribute("color",new $e(o,3)),i.setAttribute("baseAndT",new $e(n,4)),i.setIndex(t);let d=new Float32Array(e.length);for(let f=1;f<d.length;f+=3)d[f]=1;i.setAttribute("normal",new Se(d,3));let A=new Qt({side:rt,vertexColors:!0});A.customProgramCacheKey=()=>c?"verge-near-"+c:"verge",A.onBeforeCompile=f=>{f.fragmentShader&&(f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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

    `)};let m=new _e(i,A);return m.name=s,m}var{sin:Gn,cos:Pr,PI:Od,hypot:sv,sqrt:iv}=Math,sl=2*Od,cv=[9,17],lv=[6,18],Av=[[0,.16,1,.06,.26],[0,.4,1,.02,.34],[0,.43,1,.1,.2],[0,.6,-1,.04,.32],[0,.73,1,.04,.28],[1,.16,-1,.04,.26],[1,.36,1,.04,.32],[1,.4,1,.12,.18],[1,.62,-1,.04,.3],[1,.8,1,.06,.26]];function fv([e,o,n,t]){let r=e?l1:c1,s=Math.min(r.length-2,Math.floor(o*(r.length-1))),c=r[s],i=r[s+1],d=sv(i[0]-c[0],i[1]-c[1])||1,A=n*(a1(o*18,e)*.92+.2+t);return[c[0]-(i[1]-c[1])/d*A,c[1]+(i[0]-c[0])/d*A]}var il=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function Wd(e,o,n=()=>!1,t=!1){let r=764,s=()=>{r=r+1831565813|0;let l=Math.imul(r^r>>>15,1|r);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296},c=[],i=[],d=[],A=[],m=(l,g,p,b,E,x)=>(c.push(l,g,p),i.push(...b),d.push(...E,x),c.length/3-1),f=0,u=0;for(let l of Av){let[g,p]=fv(l),b=l[4],E=Math.round(b*b*(t?520:1050));for(let x=0;x<E;x++){let y=iv((x+.5)/E),w=x*2.39996+.5*s(),v=1+.22*Gn(3*w+g)+.12*Gn(5*w+p),a=g+b*y*v*Pr(w)*1.2,B=p+b*y*v*Gn(w),C=e(a,B);if(C==null||C<.1||n(a,B,.06))continue;let I=y<.8&&s()<.035,S=(I?.17:.026+.105*(1-y*y))*(.8+.4*s()),R=[a,C,B],T=s()*sl,z=.86+.28*s(),k=s()<.1?1:0,Q=.035*Pr(T),D=.035*Gn(T),M=a+Q,L=C+S,N=B+D,W=m(a-.0022*Gn(T),C-.01,B+.0022*Pr(T),[.05,.11,.035],R,0),$=m(a+.0022*Gn(T),C-.01,B-.0022*Pr(T),[.05,.11,.035],R,0),J=m(M,L,N,[.17,.3,.09],R,.5);if(A.push(W,$,J),I){u++;let ee=.0125,O=3,Y=7,G=c.length/3;for(let V=0;V<=O;V++)for(let P=0;P<Y;P++){let F=V/O*Od*.92,_=P/Y*sl+V*.45,U=ee*Gn(F+.06)*(1+.2*((P+V)%2)),ne=V/O;m(M+U*Pr(_),L+ee*(1-Pr(F))-.004,N+U*Gn(_),[.52+.28*ne,.42+.32*ne,.36+.26*ne],R,.5)}for(let V=0;V<O;V++)for(let P=0;P<Y;P++){let F=G+V*Y+P,_=G+V*Y+(P+1)%Y;A.push(F,_,F+Y,_,_+Y,F+Y)}continue}f++;let re=(.036+.017*s())*(1-.18*y),q=.1+.22*s(),Z=[.115*z,.285*z,.08*z],oe=[(.205+.07*k)*z,.425*z,(.11-.02*k)*z],ie=[.4*z,.56*z,.25*z];for(let ee=0;ee<3;ee++){let O=T+ee/3*sl+.12*(s()-.5),Y=Pr(O),G=Gn(O),V=(_,U,ne,se)=>m(M+re*(Y*U-G*_),L+re*ne,N+re*(G*U+Y*_),se,R,.5),P=c.length/3,F=V(0,.52,q*.52-.1,ie);for(let[_,U]of il)V(_,U,q*U+.22*Math.abs(_)-.16*U*U,U<.05?Z:oe);for(let _=0;_<il.length;_++)A.push(F,P+1+_,P+1+(_+1)%il.length)}}}let h=_s(c,i,d,A,o,"path_clover",t?lv:cv);return h.userData.leaves=f,h.userData.heads=u,h}var pr={x:-7.86,z:-19.78,half:[.622,2.778]};function uv(e,o){let n=e-pr.x,t=o-pr.z;return Math.hypot(l0(0,vr(.849*n+.529*t)-pr.half[0]),l0(0,vr(.529*n-.849*t)-pr.half[1]))}function dv(e,o,n){let t=uv(e,o),r=gr(1,l0(0,(n-.036)/.014));if(t<.01||t>.72||!r)return 0;for(let[s,c]of A1)if((e-s)**2+(o-c)**2<.52**2)return 0;return r*(.8+.2*gr(1,t/.45))}var{min:gr,max:l0,abs:vr,sin:Or,cos:mr,sqrt:s0,PI:i0}=Math,hv=.62;function Ud(e,o){return vr(e-Dn.x)<Dn.w/2+.2&&o>0||vr(e-1.466)<1.16&&o<-7?0:o>0&&gr(vr(e+1.921),vr(e-5.838))<.62?.55:1}var c0=[new at(6063680),new at(10011234)],cl=[new at(7310652),new at(11979872)],mv=[new at(6457918),new at(9942611)],pv=[new at(9075524),new at(15519882)],gv=[28,44];function ll(e,o){let n=[],t=[],r=[],s=[],c=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function i(A,m,f,u,h,l,g,p,[b,E],x){let y=n.length/3,w=-h,v=u,a=.86+.28*c(),B=(S,R)=>{let T=p*S*S,z=g*R*(S<.01?.45:1),k=b.clone().lerp(E,S**1.2);n.push(A+u*T+w*z,m+l*S*(1-.13*S*p/l),f+h*T+v*z);let Q=a*(R<0?.9:1.05)*(.78+.22*gr(1,S*2.4));t.push(k.r*Q,k.g*Q,k.b*Q),r.push(A,m,f,S*x)},C=o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[S,R]of C)B(S,-R),B(S,R);B(1,0);let I=y+C.length*2-2;for(let S=y;S<I;S+=2)s.push(S,S+2,S+1,S+1,S+2,S+3);s.push(I,I+2,I+1)}return{rand:c,blade:i,sown:(A,m)=>{let f=_s(n,t,r,s,A,m,o?gv:null),u=f.geometry.index;return f.userData.lod={near:u,far:new Se(new u.array.constructor(0),1),on:"near"},f}}}function qd(e,o,n,t=!1,r=!1,s=[]){let c=new We().fromArray(n).invert(),i=new X,d=new X,{rand:A,blade:m,sown:f}=ll(4127,t),{x:[u,h],z:[l,g]}=wt;for(let[p,b,E,x,y,w,v]of[[u,g,1,0,0,1,h-u],[u,l,1,0,0,-1,h-u],[u,l,0,1,-1,0,g-l],[h,l,0,1,1,0,g-l]])for(let a=-.04;a<v+.04;a+=.06+.085*A()){let B=.5+.5*Or(a*2.1+p*3+b)*mr(a*.83+b*2+1),C=.015+.1*A()*A(),I=p+E*a+y*C,S=b+x*a+w*C,R=Ud(I,S),T=A()>.34+.8*B,z=A()<.13,k=A()<.1,Q=A();if(!R)continue;i.set(I,0,S).applyMatrix4(c);let D=e(i.x,i.z)+xc(i.x,e(i.x,i.z),i.z,n)-.03,M=T?.1+.07*A():R*(.17+.28*B*(.45+.55*A())),L=t||T?3:z?4:5;for(let N=0;N<L;N++){let W=((N+.5)/L-.5)*i0*.92+(A()-.5)*.35,$=y*mr(W)+E*Or(W),J=w*mr(W)+x*Or(W);d.set($,0,J).transformDirection(c);let re=k&&N===1,q=M*(re?1.45:.62+.55*A())*(z?.62:1),Z=re?.0045:z?.03+.014*A():.014+.013*A();m(i.x+(A()-.5)*.05*d.z,D,i.z-(A()-.5)*.05*d.x,d.x,d.z,q,Z*(t?z?.8:1.25:1),q*(re?.22:z?.95:.34+.5*A()),re?pv:Q+.3*A()>.58?cl:c0,gr(.42,s0(l0(.02,q))*.62))}}for(let[p,b,E,x,y,w,v]of[[u,g,1,0,0,1,h-u],[u,l,1,0,0,-1,h-u],[u,l,0,1,-1,0,g-l],[h,l,0,1,1,0,g-l]]){let a=Math.round(v*(t?30:34));for(let B=0;B<a;B++){let C=-.5+(v+1)*A(),I=.1+hv*A(),S=p+E*C+y*I,R=b+x*C+w*I,T=2*i0*A(),z=A(),k=A(),Q=A();if(!Ud(S,R)||w>0&&vr(S-Dn.x)<Dn.w/2+.4+.5*I||w<0&&vr(S-1.466)<1.3)continue;i.set(S,0,R).applyMatrix4(c);let D=e(i.x,i.z),M=D+xc(i.x,D,i.z,n)-.03,L=(.13+.17*k)*(.7+.55*I);d.set(mr(T),0,Or(T)),m(i.x,M,i.z,d.x,d.z,L,(.015+.014*k)*(t?1.4:1),L*(.25+.45*Q),z>.55?cl:c0,gr(.42,s0(L)*.62))}}if(r)for(let p=0,b=t?2600:4200;p<b;p++){let E=(2*A()-1)*(pr.half[0]+.8),x=(2*A()-1)*(pr.half[1]+.8),y=pr.x+.849*E+.529*x,w=pr.z+.529*E-.849*x,v=2*i0*A(),a=A(),B=A(),C=A(),I=e(y,w),S=dv(y,w,I);if(!S)continue;let R=S*(.12+.15*B);m(y,I-.012,w,mr(v),Or(v),R,(.0075+.0075*B)*(t?1.5:1),R*(.25+.5*C),a>.5?mv:c0,gr(.42,s0(R)*.62))}for(let[p,,b]of s)for(let E=0,x=t?30:46;E<x;E++){let y=2*i0*(E+A())/x,w=.08+.115*A()*A(),v=p+w*mr(y),a=b+w*Or(y),B=(.07+.12*A())*(1.1-1.6*(w-.08))*(.88+.24*mr(y-3.6)),C=A();m(v,e(v,a)-.03,a,mr(y+.5*(A()-.5)),Or(y+.5*(A()-.5)),B,(.004+.004*A())*(t?1.25:1),B*(.22+.5*A()),C>.55?cl:c0,gr(.42,s0(B)*.62))}return f(o,"wall_grass")}var Kd=e=>[[8826192,13886588],[8102990,11850088]].map(([o,n])=>[new at(o).multiplyScalar(1+.5*e),new at(n).multiplyScalar(1+.7*e)]),vv=Kd(1),xv=Kd(.12),{min:Vd,max:Al,sin:yv,cos:wv,sqrt:Ev,PI:Bv}=Math,Pa={f:[-3.1,3.2],r:[-3.2,2.6]};function Iv(e,o,n){let{things:t,feet:r,edge:s}=Zi(e,o),c=Vd(1,Al(0,(n-.07)/.1));return t<.015||s>.16||!c?0:c*(.66+.34*Vd(1,Al(0,(s+.3)/.55)))*(r<0?.55:1)}function Yd(e,o,n=!1){let{rand:t,blade:r,sown:s}=ll(7841,!0),c=n?12500:24e3;for(let i=0;i<c;i++){let d=st.x+Pa.f[0]+(Pa.f[1]-Pa.f[0])*t(),A=st.z+Pa.r[0]+(Pa.r[1]-Pa.r[0])*t(),m=2*Bv*t(),f=t(),u=t(),h=t(),l=t(),g=e(d,A),p=g==null?0:Iv(d,A,g);if(!p||l>1.1-4*Al(0,Zi(d,A).edge))continue;let b=p*(.065+.065*u);r(d,g-.006,A,wv(m),yv(m),b,(.004+.0036*u)*(n?1.6:1),b*(.22+.55*h),(Zi(d,A).edge<-.24+.16*l?vv:xv)[f>.45?0:1],.3*Ev(b))}return s(o,"camp_grass")}var jd=`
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
`;var bv=Do.has("house"),Jd={front:4.24,rear:4.28};function Xd(e,o,n,t,r,s,c){let i=A=>new o.Color(...A.map(m=>m/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new o.Vector3(...n.center)},uPlasterLit:{value:i(n.lit_srgb)},uFrontLit:{value:i(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:i(n.shade_srgb)},uRearShade:{value:i(n.rear_shade_srgb)},uPlasterMedian:{value:i(n.source_median_srgb)},uWearBounds:{value:new o.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:i([127,128,110])},uPlasterSun:t,uPlasterLive:c,uLimeTile:da.lime,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:ln.rect,uHwOpenSpan:ln.span,uHwOpenNo:ln.no,uHwOpenKind:ln.kind};e.onBeforeCompile=A=>{Object.assign(A.uniforms,d),A.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+Qi+Ci+Ga+Id+ga+jd+s.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+A.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${bd}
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
      ${bv?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${Jd.rear},${Jd.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var Cv={z:.958,top:4.55},Sv={z:.99,top:4.538};function $d({v:e,tri:o,grain:n}){let t=nr[0],r=(t.x[0]+t.x[1])/2,s=9794382,c=7096885,i=(u,h,l,g,p)=>{o(u,h,l,p),o(u,l,g,p)};function d(u,h,l,g,p,b,E,x,y,w,v=!1){let a=I=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,R])=>{let T=S*p/2,z=R*b/2,k=u(h+T,l+z,g+I);return k.uv=v?[z+l,T+h+I,.8]:[T+h,z+l+I,.8],k}),B=a(0),C=a(E);n(I=>I.uv),i(...C,x),i(...B.slice().reverse(),y);for(let I=0;I<4;I++){let S=(I+1)%4;i(B[I],B[S],C[S],C[I],I===2?w:y)}n(null)}function A(u,h){let l=-6.91+.558*h,g=4.218,p=.683*h,b=(B,C=0)=>{let I=.043-C;return[u(l-I,g+C,B),u(l+I,g+C,B),u(l+I,g+.144,B),u(l-I,g+.144,B)]},E=b(.01),x=b(.244),y=b(.25,.005);for(let B of[0,1,3]){let C=(B+1)%4;n(I=>[I.z+p,(B?I.y:I.x)+.59*p,.8]),i(E[B],E[C],x[C],x[B],c),i(x[B],x[C],y[C],y[B],s)}let w=.33*Math.sin(h*2.64);n(B=>{let C=B.x-r-l,I=C/.038+w;return[p+1.6*C,.37*p+.87*(B.y-g)-.016*I*I,.9]});let v=y[0],a=y[3];for(let B=1;B<=4;B++){let C=y[0].clone().lerp(y[1],B/4),I=y[3].clone().lerp(y[2],B/4);i(v,C,I,a,s),v=C,a=I}n(null)}function m(){let u=(h,l,g)=>e(r+h,l,t.hinge[1]+g);for(let h=0;h<23;h++)A(u,h);f(e,Cv)}function f(u,{z:h,top:l}){let g=-5.355,p=0;for(;g<8.285;){let b=Math.min(.36+.13*(.5+.5*Math.sin(p*2.39)),8.285-g),E=l+.006*Math.sin(p*1.73),x=.004*Math.sin(p*3.1+.6);d(u,g+b/2,(E+l-.08)/2,h-.03+x,b+.001,E-l+.08,.03,[10324588,10982517,9732452][p%3],8219731,11574396),g+=b,p++}d(u,1.465,l-.041,h-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:m,rear:()=>f((u,h,l)=>e(2.93-u,h,-7.025-l),Sv)}}function Zd(e){for(let o=0;o<e.count;o++){let n=e.getZ(o),t=e.getY(o),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;t>r&&t>4.3&&e.setY(o,r)}}var Pn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Oa={v:.508,height:.056,run:.42};function eh(e){let{position:o,uv:n}=e.attributes,t=e.index,r=new Set,s=new Set;for(let i=0;i<t.count;i+=3){let d=[t.getX(i),t.getX(i+1),t.getX(i+2)],A=d.every(m=>(o.getX(m)<-4.95||o.getX(m)>7.87)&&o.getY(m)>4.3&&n.getY(m)>.74&&n.getY(m)<.775);d.forEach(m=>(A?r:s).add(m))}let c=0;for(let i of r)if(!s.has(i)){let d=o.getX(i),A=o.getY(i),m=o.getZ(i),f=A+.8167*Math.abs(m+3.5125)-8.057,u=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);n.setXY(i,m*Oa.run,Oa.v+Oa.height*Math.min(1,Math.max(0,u>.9?.5+f*3.2:u*.5))),c++}return{count:c,shared:r.size-c}}function th(e){let{position:o,uv:n}=e.attributes,t=e.index,r=u=>{let h=o.getX(u),l=o.getY(u),g=o.getZ(u);return(h<Pn.x[0]||h>Pn.x[1])&&l>Pn.y[0]&&l<Pn.y[1]&&g>Pn.z[0]&&g<Pn.z[1]},s=u=>o.getX(u)>7.89&&o.getY(u)>.004&&o.getY(u)<.09&&o.getZ(u)>-5.85&&o.getZ(u)<-4.57,c=u=>o.getX(u)>7.88&&o.getX(u)<7.915&&o.getZ(u)>.705&&o.getZ(u)<.74&&o.getY(u)>3.9&&o.getY(u)<4.74,i=new Set,d=new Set,A=0,m=0;for(let u=0;u<t.count;u+=3){let h=[t.getX(u),t.getX(u+1),t.getX(u+2)];if(h.every(s)){for(let g=1;g<3;g++)t.setX(u+g,h[0]);A++}if(h.every(c)){for(let g=1;g<3;g++)t.setX(u+g,h[0]);m++}let l=h.every(r)?i:d;h.forEach(g=>l.add(g))}let f=0;for(let u of i)if(!d.has(u)){let h=o.getX(u),l=o.getY(u),g=o.getZ(u);n.setXY(u,(h+g)*Oa.run,Oa.v+Oa.height*(l-Pn.y[0])/(Pn.y[1]-Pn.y[0])),f++}return{count:f,shared:i.size-f,planks:A,ribbons:m}}function oh(e,o,n,t=[],r=!1){let s=(E,x,y)=>new e.Vector3(E,x,y),c=[],i=[],d=[],A=null;function m(E,x,y,w){let v=new e.Color(w);for(let a of[E,x,y])c.push(a.x,a.y,a.z),i.push(v.r,v.g,v.b),A?d.push(...A(a)):d.push(0,0,0)}function f(E,x,y,w){let v=x.clone().sub(E).normalize(),a=v.clone().cross(Math.abs(v.z)<.9?s(0,0,1):s(0,1,0)).normalize(),B=v.clone().cross(a),C=I=>a.clone().multiplyScalar(y*Math.cos(I*Math.PI/3)).addScaledVector(B,y*Math.sin(I*Math.PI/3));for(let I=0;I<6;I++){let S=C(I),R=C(I+1),T=E.clone().add(S),z=x.clone().add(S),k=E.clone().add(R),Q=x.clone().add(R);m(T,k,z,w),m(k,Q,z,w),m(x,z,Q,w)}}function u(E){let x=new e.BufferGeometry;x.setAttribute("position",new e.Float32BufferAttribute(c,3)),x.setAttribute("color",new e.Float32BufferAttribute(i,3)),x.computeVertexNormals(),x.computeBoundingBox(),x.computeBoundingSphere();let y=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});x.setAttribute("mill",new e.Float32BufferAttribute(d,3)),y.customProgramCacheKey=()=>"painted-sills",y.onBeforeCompile=v=>{v.uniforms.uTimber=rr(),v.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),v.fragmentShader=ar+`varying vec3 vMill;
`+v.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)},o(y);let w=new e.Mesh(x,y);return w.name=E,w.userData.doorHardware=!1,w.userData.houseWarp=!0,w.userData.keepPainted=!0,w.receiveShadow=!0,n.add(w),w}let h=E=>{let x=E.geometry.boundingBox;return x.max.x-x.min.x<x.max.z-x.min.z?"gable":x.min.z>-3.52?"front":"rear"},l=0;function g(E,x,y,{door:w,pair:v,wall:a,underEave:B,sunk:C=0}){let I=x/2,S=y/2,R=w?.092:.066,T=[4601385,11045210,7760717,11835493,5589042];function z(M,L,N,W,$,J,re,q=T){let Z=$/2,oe=Math.min(.011,Z*.42),ie=[[-Z,J],[-Z,re-oe],[-Z+oe,re],[Z-oe,re],[Z,re-oe],[Z,J]],ee=++l*.381;function O(V){return ie.map(([P,F])=>{let _=M?E(L+P,N+V,F):E(L+V,N+P,F);return _.boardUV=[V+ee,P+F*.46+ee*.37,1],_})}let Y=O((M?-1:1)*W/2),G=O((M?1:-1)*W/2);A=V=>V.boardUV;for(let V=0;V<5;V++)m(Y[V],Y[V+1],G[V],q[V]),m(G[V],Y[V+1],G[V+1],q[V]),V>0&&V<5&&(m(Y[0],Y[V],Y[V+1],6047541),m(G[0],G[V],G[V+1],7559744));A=null}let k=[3615524,7821113,5325358,8874305,4272676],Q=I+(w?.006:-.025),D=2*(Q+R);for(let M of[-1,1]){let L=M*(Q+R/2);z(!0,L,0,y,R,-.028,.053-C),z(!0,M*(Q+.008),0,y,.016,.049,.067,k);for(let N of[S-.072,.082-S])f(E(L,N,.05),E(L,N,.058),.007,5193004)}if(B)a==="front"?(z(!1,0,S+.028,D,.056,-.026,.065),l+=2,z(!1,0,S+.064,D+.056,.022,.008,.094,k)):(l+=3,z(!1,0,S+.069,D+.104,.022,.008,.118,k));else{if(z(!1,0,S+.031,D,.062,-.026,.064),z(!1,0,S+.069,D+.044,.018,-.019,.077,k),z(!1,0,S+.095,D+.106,.034,-.025,w?.16:.108),v&&z(!0,0,0,y,.082,-.012,.063),w||v)return;z(!1,0,S+.117,D+.119,.013,.008,.116,k)}for(let M of[-S*.685,S*.67]){let L=Q-.011;f(E(L,M-.042,.071),E(L,M+.042,.071),.012,5784622),f(E(L,M+.028,.071),E(L,M+.043,.071),.013,12095838)}if(a==="front"){z(!1,0,-S-.026,D,.055,-.026,.053);return}z(!1,0,-S-.063,D-.071,.072,-.032,.054,k),z(!1,0,-S-.015,D+.102,.049,-.036,.157),z(!1,0,-S-.047,D+.067,.017,.021,.135,k);for(let M of[-1,1]){let L=M*(I-.053),N=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],W=re=>N.map(([q,Z])=>E(L+re*.025,q-S,Z)),$=W(-1),J=W(1);for(let re=1;re<$.length;re++)m($[re-1],J[re-1],$[re],5323305),m(J[re],J[re-1],$[re],6769974),re>1&&(m($[0],$[re-1],$[re],5654063),m(J[0],J[re-1],J[re],8480330))}}let p=$d({v:s,tri:m,grain:E=>{A=E}}),b={};for(let E of[...t].sort((x,y)=>h(x).localeCompare(h(y)))){let T=function(k,Q,D,M,L){let N=D*.5,W=[[-M,-.003],[-M,L-.005],[-M*.65,L],[M*.65,L],[M,L-.005],[M,-.003]],$=W.map(([q,Z])=>k?R(Q+q,-N,Z):R(-N,Q+q,Z)),J=W.map(([q,Z])=>k?R(Q+q,N,Z):R(N,Q+q,Z)),re=k?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let q=0;q<5;q++)m($[q],$[q+1],J[q],re[q]),m(J[q],$[q+1],J[q+1],re[q])},x=h(E),y=b[x]??={start:c.length/3,count:0};if(!y.count&&r&&x!=="gable"){x==="front"?p.porch():p.rear();let k=nr[x==="front"?0:1];g((Q,D,M)=>s((k.x[0]+k.x[1])/2+k.side*Q,(k.y[0]+k.y[1])/2+D,k.hinge[1]+k.side*M),k.x[1]-k.x[0],k.y[1]-k.y[0],{door:!0,sunk:x==="rear"?.035:0})}let w=E.geometry.boundingBox,v=w.getCenter(s()),a=w.getSize(s()),B=a.z>a.x,C=B?s(Math.sign(v.x-1.47),0,0):s(0,0,Math.sign(v.z+3.52)),I=s(0,1,0).cross(C),S=Math.max(a.x,a.z),R=(k,Q,D)=>v.clone().addScaledVector(I,k).addScaledVector(C,D).setY(v.y+Q);f(R(-.038,.005,.036),R(.022,.005,.036),.009,6705206),f(R(.018,.005,.036),R(.03,.028,.04),.01,11962696),T(!0,0,.94*a.y,.016*S,.026),T(!1,0,.91*S,.009*a.y,.02);for(let k of[-1,1])T(!0,k*.452*S,.94*a.y,.012*S,.022),T(!1,k*.462*a.y,.92*S,.008*a.y,.023);x==="rear"&&v.y<2.4&&v.x>3?v.x<4.666&&g((k,Q,D)=>R(k-S*.5,Q,D),2*S,a.y,{pair:!0}):g(R,S,a.y,{wall:x,underEave:!B&&v.y>2.4}),y.count=c.length/3-y.start}c.length&&(u("window_beads").userData.sashRanges=b)}var{sin:An,cos:Wr,PI:In,min:Wa,max:A0,hypot:nh}=Math,fl=2*In,sh=100,ih=200,Mv={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},it=Mv,ul={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},ch=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function lh(e,o){let[n,t]=ch(o),r=(A,m,f)=>[o.x[0]+A,o.y[0]+m,o.hinge[1]+o.side*f],s=[],c=e.count;e.shift=A=>{let m=r(...A);return s.push(m),m};function i(A,m){let f=e.index.length,u=r(...A);m();let h=0;for(let l=f;l<e.index.length;l+=3){let[g,p,b]=[0,1,2].map(E=>s[e.index[l+E]-c].map((x,y)=>x-u[y]));h+=g[0]*(p[1]*b[2]-p[2]*b[1])+g[1]*(p[2]*b[0]-p[0]*b[2])+g[2]*(p[0]*b[1]-p[1]*b[0])}if(h<0)for(let l=f;l<e.index.length;l+=3){let g=e.index[l+1];e.index[l+1]=e.index[l+2],e.index[l+2]=g}}function d(A,[m,f],u,h,{r:l=.005,id:g=1,kind:p=it.wood,edges:b=[p,p],rows:E=4,dip:x=0,ends:y=!0}={}){let w=(u[0]+u[1])/2,v=(u[1]-u[0])/2,a=(m+f)/2,B=(z,k)=>x&&k>w?x*A0(0,1-((z-a)/(.4*(f-m)))**2)**2:0,C=(z,k,Q)=>{let D=k-B(z,k);return A==="y"?[k,z,Q]:[z,D,Q]},I=l>0,S=I?[[[u[0]+l,h[1]],[u[1]-l,h[1]],p],[[u[1]-l,h[1]],[u[1],h[1]-l],it.arris],[[u[1],h[1]-l],[u[1],h[0]+l],b[1]],[[u[1],h[0]+l],[u[1]-l,h[0]],it.arris],[[u[1]-l,h[0]],[u[0]+l,h[0]],p],[[u[0]+l,h[0]],[u[0],h[0]+l],it.arris],[[u[0],h[0]+l],[u[0],h[1]-l],b[0]],[[u[0],h[1]-l],[u[0]+l,h[1]],it.arris]]:[[[u[0],h[1]],[u[1],h[1]],p],[[u[1],h[1]],[u[1],h[0]],b[1]],[[u[1],h[0]],[u[0],h[0]],p],[[u[0],h[0]],[u[0],h[1]],b[0]]],R=([z,k])=>[Wa(u[1]-l,A0(u[0]+l,z)),Wa(h[1]-l,A0(h[0]+l,k))],T=I?[[m,m+l,1,0],[m+l,f-l,E],[f-l,f,1,1]]:[[m,f,E]];e.id=g,i(C(a,w,(h[0]+h[1])/2),()=>{for(let[z,k,Q]of S)for(let[D,M,L,N]of T)e.net(L,1,(W,$)=>{let J=[z[0]+(k[0]-z[0])*W,z[1]+(k[1]-z[1])*W],re=D+(M-D)*$;(N===0&&$===0||N===1&&$===1)&&(J=R(J)),e.put(C(re,...J),re-a,J[0]-w,N===void 0?Q:it.arris)});if(y)for(let z of[m,f])e.net(1,1,(k,Q)=>e.put(C(z,u[0]+l+k*2*(v-l),h[0]+l+Q*(h[1]-h[0]-2*l)),k*2*v,Q*(h[1]-h[0]),it.end));if(y){let z=e.index.length;for(let k=z-6;k<z;k+=3){let Q=e.index[k+1];e.index[k+1]=e.index[k+2],e.index[k+2]=Q}}})}return{W:n,H:t,at:r,solid:i,stock:d}}function rh(e,o,n){let{a:t,y:r,w:s,tall:c}=e,i=s+n;if(!c)return Array.from({length:o+1},(m,f)=>[t+i*Wr(f/o*fl),r+i*An(f/o*fl)]);let d=Array.from({length:o-5},(m,f)=>[t+i*Wr(f/(o-6)*In),r+.04+i*An(f/(o-6)*In)]),A=r-c-n;return[...d,d.at(-1),[t-i,A],[t-i,A],[t+i,A],[t+i,A],d[0]]}function Qv(e,o,n){let t=ul[o.id],{W:r,H:s,solid:c,stock:i}=lh(e,o),d=-mc,A=0;t.planks.forEach((p,b)=>{let E=b===t.planks.length-1,x=E?r:A+p,y=.0011*An(b*2.4+1);i("y",[.004,s],[A,x],[d-y,y],{r:n?.0058:0,id:b+1,edges:[b?it.dark:it.wood,E?it.wood:it.dark],rows:4}),A=x});for(let[p,b]of t.straps.entries()){i("a",[.046,r-.046],[b-t.ledge,b+t.ledge],[d-.03,d+.001],{r:n?.009:0,id:8+p,rows:4});let E=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],x=n?E:E.filter((y,w)=>[0,1,4,6,9,11,13].includes(w));if(e.id=20+p,c([.11,b,-.002],()=>{for(let y=0;y<(n?4:1);y++)e.net(x.length-1,1,(w,v,a,B)=>{let[C,I]=x[B],S=Wa(.0042,I*.45),R=.0062-.0016*C/.23,T=n?[[-I,-.002],[-I+S,R],[0,R+(C>.176?.0036:.0012)],[I-S,R],[I,-.002]][y+a]:[a?I:-I,.005];e.put([C,b+T[0],T[1]],C,T[0],it.iron)})}),c([0,b,0],()=>e.turned([0,b,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],it.iron,n?8:5)),n)for(let y of[.046,.118])c([y,b,.004],()=>e.turned([y,b,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],it.iron,7));if(n)for(let y=0;y<5;y++){let w=.105+y*(r-.21)/4;c([w,b,d-.029],()=>e.turned([w,b,d-.029],[0,0,-1],[[0,.008],[.0046,0]],it.iron,6))}}let{light:m}=t,f=n?m.tall?30:28:14;for(let[p,b]of[[.001,1],[d-.001,-1]]){e.id=30+b;let E=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],x=0,y=E.map(([B])=>rh(m,f,B));c([m.a,m.y,p],()=>e.net(E.length-1,y[0].length-1,(B,C,I,S)=>{I||(x=S?x+nh(E[S][0]-E[S-1][0],E[S][1]-E[S-1][1]):0),e.put([...y[S][I],p+b*E[S][1]],B*(m.tall?1.05:.75),x,it.turned)}));let w=rh(m,f,.001),v=p+b*.003;c([m.a,m.y,p-b*.02],()=>{let B=e.put([m.a,m.y,v],0,0,it.pane),C=w.map(([I,S])=>e.put([I,S,v],I-m.a,S-m.y,it.pane));for(let I=1;I<C.length;I++)e.index.push(B,C[I-1],C[I])});let a=(B,C,I)=>i(B,C,[I-.0055,I+.0055],b>0?[v-.002,v+.0105]:[v-.0105,v+.002],{r:n?.003:0,id:40,kind:it.turned,rows:1,ends:!1});m.tall?(a("y",[m.y-m.tall,m.y+.04+m.w],m.a),a("a",[m.a-m.w,m.a+m.w],m.y+.012)):(a("y",[m.y-m.w,m.y+m.w],m.a),a("a",[m.a-m.w,m.a+m.w],m.y))}let[u,h]=t.hand;for(let[p,b]of[[.001,1],[d-.001,-1]]){e.id=50;let E=(x,y)=>1+(y<.45?(t.ring?.115:.05)*Wr((t.ring?4:6)*x):0);if(c([u,h,p],()=>e.turned([u,h,p],[0,0,b],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],it.iron,n?20:8,E)),n){let x=h-.118;c([u,x,p],()=>e.turned([u,x,p],[0,0,b],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],it.iron,18,y=>1/nh(Wr(y)/.62,An(y)/1.25)*1)),c([u,x,p],()=>e.turned([u,x+.006,p+b*.0046],[0,0,b],[[0,.0058],[2e-4,0]],it.dark,10)),c([u,x,p],()=>e.net(1,1,(y,w)=>e.put([u+(y-.5)*(.004+.004*(1-w)),x-.013+w*.018,p+b*.0048],0,0,it.dark)))}if(e.id=50+sh,c([u,h,p+b*.019],()=>e.turned([u,h,p+b*.019],[0,0,b],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],it.iron,n?12:6)),t.ring){let y=n?20:10,w=Array.from({length:y+1},(v,a)=>{let B=a/y*fl+In/2;return[u+.046*Wr(B),h-.046+.006+.046*An(B),p+b*(.03-.012*(1-An(B)))]});c([u,h-.046,p+b*.03],()=>e.cord(w,v=>.0056+.0026*An(In*v)**4,it.iron,n?6:4,null,[0,0,1]))}else{let x=n?15:6,y=Array.from({length:x+1},(w,v)=>{let a=v/x,B=A0(0,a-.8)/.2;return[u-.15*Wa(a/.8,1)-.013*An(B*In*.9),h+.01*An(a*In)-.005*a-.016*(1-Wr(B*In*.9)),p+b*(.034+.01*An(Wa(1,a*2.2)*In/2))]});c([u-.07,h,p+b*.04],()=>e.cord(y,w=>w<.001||w>.999?4e-4:.0118-.0052*w+.0022*An(In*Wa(1,w/.8))**2,it.iron,n?8:5,w=>1+.16*Wr(2*w),[0,0,1]))}}let l=d-.003,g=h+.064;if(i("a",[r-.315,r-.031],[g-.0085,g+.0085],[l-.0085,l],{r:n?.0022:0,id:60+ih,kind:it.iron,rows:2}),e.id=61,n){c([r-.315,g,d],()=>e.turned([r-.305,g,d],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],it.iron,12));let p=r-.165;c([p,g+.012,d-.008],()=>e.cord([[p,g-.024,d+.002],[p,g-.024,d-.012],[p,g-.016,d-.0185],[p,g+.032,d-.0185],[p,g+.04,d-.012],[p,g+.04,d+.002]],.0048,it.iron,6,null,[1,0,0]))}}function Rv(e,o,n){let t=ul[o.id],{W:r,solid:s,stock:c}=lh(e,o),i=-mc,d=t.hand[1]+.064;c("a",[-.055,r+.055],[-.052,-.0015],[-.118,o.side>0?.03:.034],{r:n?.008:.004,id:70,kind:it.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,c("y",[d-.038,d+.034],[r-.0275,r-.024],[i-.036,i-.004],{r:.001,id:71,kind:it.iron,rows:1}),c("y",[d-.02,d-.009],[r-.04,r-.026],[i-.03,i-.003],{r:.002,id:71,kind:it.iron,rows:1}),s([r-.038,d,i-.016],()=>e.cord([[r-.036,d-.014,i-.016],[r-.043,d-.008,i-.016],[r-.046,d+.006,i-.016]],m=>.0045-.0015*m,it.iron,5,null,[0,0,1])));let A=yc[o.id];e.shift=m=>m,p1(e,A,o.side,n)}function Ah(e,o,n){let t=ua();o(t,e,!0);let r=t.index.length;o(t,e,!1);let s=t.geometry(),c=s.index.array,i=new Se(c.slice(0,r),1),d=new Se(c.slice(r),1);return s.setIndex(i),s.computeBoundingBox(),s.computeBoundingSphere(),{geometry:s,lod:{near:i,far:null,on:"near",fine:[{error:n,index:d}]}}}var kv=e=>Ah(e,Qv,.006),Dv=e=>Ah(e,Rv,.006),Tv=`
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
${g1}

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

`;function ah(e,o,n,t){let r=ul[e.id],[s,c]=ch(e),i=yc[e.id],d=(h,l,g,p)=>({value:new zt(h,l,g,p)}),A=new Qt({name:n?"door "+e.id+" still":e.paint}),m={uDoorAt:d(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Qe(s,c)},uDoorLight:d(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:d(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new Qe(...r.straps)},uDoorPale:{value:new X(...r.pale)},uDoorDeep:{value:new X(...r.deep)},uDoorLamp:{value:new X(i.x,i.y,i.z)},uDoorMoves:t};A.onBeforeCompile=h=>{Object.assign(h.uniforms,m),h.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+h.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${sh}.?0.:own<${ih}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),h.fragmentShader=ga+Tv+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},A.customProgramCacheKey=()=>"the doors",o(A);let f=A.onBeforeCompile,u=A.customProgramCacheKey.bind(A);return A.onBeforeCompile=(h,l)=>{f(h,l),h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},A.customProgramCacheKey=()=>u()+"-doors",A}function fh(e,o,n,t){let r={value:new X},s=kv(o),c=Dv(o);e.geometry.dispose(),e.geometry=s.geometry,e.material=ah(o,n,!1,r);let i=new _e(c.geometry,ah(o,n,!0,r));i.name="IQ_door_"+o.id;for(let[d,A]of[[e,s.lod],[i,c.lod]])Object.assign(d.userData,{lod:A,houseWarp:!0,keepPainted:!0,basic:d.material,doorMoves:r.value,doorHardware:d!==e}),d.receiveShadow=!0;return e.userData.beside=i,t.add(i),[e,i]}var{sin:Fs,cos:f0,PI:dl,max:uh,sqrt:zv}=Math,Ns=2*dl;function hh(e){let o=[],n=e()*Ns,t=(s,c,i)=>{let d=zv(1-c*c);o.push([d*f0(s),c,d*Fs(s),i])};t(n,.93+.06*e(),.7+.14*e());let r=6+Math.floor(e()*2.99);for(let s=0;s<r;s++)t(n+(s+.7*(e()-.5))/r*Ns,-.04+.3*e(),.76+.22*e());for(let s=0;s<4;s++)t(n+.6+(s+.8*(e()-.5))/4*Ns,.46+.26*e(),.78+.13*e());for(let s=0;s<5;s++)t(e()*Ns,.05+.8*e(),.9+.06*e());return o}function Lv(e,o,n,t,r=20){let s=0,c=0,i=0;for(let[d,A,m,f]of e){let u=uh(0,(d*o+A*n+m*t)/f);s+=u**r,u>c?(i=c,c=u):u>i&&(i=u)}return[s**(-1/r),uh(0,1-(c-i)/c/.1)]}var dh=-.42;function mh(e,o,n,t,r,s){let c=(A,m,f)=>{let u=f0(m)*f0(A),h=Fs(m),l=f0(m)*Fs(A),[g,p]=Lv(e,u,h,l),b=1+.012*Fs(9*u+5*h+e[0][3]*40)*Fs(7*l-8*h+e[1][3]*50);r(u*g*b,h*g*b,l*g*b,p,f)};for(let A=0;A<n;A++)for(let m=0;m<o;m++)c((m+A%2*.5)/o*Ns,dh+(dl/2-dh)*A/n,A);c(0,dl/2,n);for(let A=0;A+1<n;A++)for(let m=0;m<o;m++){let f=(m+1)%o,u=t+A*o;A%2?s.push(u+m,u+o+m,u+o+f,u+m,u+o+f,u+f):s.push(u+m,u+o+m,u+f,u+f,u+o+m,u+o+f)}let i=t+(n-1)*o,d=t+n*o;for(let A=0;A<o;A++)s.push(i+A,d,i+(A+1)%o)}var ph=`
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
`;var{sin:hl,cos:ml,PI:_v,hypot:pl,abs:gl}=Math,Hs=2*_v,xr=[10,-1],Ua={near:620,far:1e3,last:88,big:96},Fv=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],gh=9;function Nv(e,o){if(Fv.some(([r,s,c])=>pl(e-r,o-s)<c))return 0;let n=e-bt.centre[0],t=o-bt.centre[1];return gl(n*bt.axis[0]+t*bt.axis[1])<3.4&&gl(t*bt.axis[0]-n*bt.axis[1])<.95?0:1}function vh(e,o,n=()=>!1,t=!1,r=null){let s=7610,c=()=>{s=s+1831565813|0;let v=Math.imul(s^s>>>15,1|s);return v=v+Math.imul(v^v>>>7,61|v)^v,((v^v>>>14)>>>0)/4294967296},i=[],d=[],A=[],m=[],f=[],u=[],h=(v,a)=>{let B=e(v,a);return B??null},l=0,g=0;function p(v,a,B,C,I=.72,S=!1){let R=h(v,a),T=c()*.3,z=.62+.28*c(),k=.56+.34*c(),Q=(l*.618034+.21)%1,D=hh(c);if(R===null||R<o-.34||R>o+.3||n(v,a,B)||!Nv(v,a)||u.some(([q,Z,oe])=>pl(v-q,a-Z)<I*(B+oe)))return!1;if(u.push([v,a,B]),S)return l++,!0;let M=B>.115,L=B>.06,N=M?t?20:34:L?t?12:22:t?8:12,W=M?t?8:13:L?t?5:8:t?3:5,$=ml(C),J=hl(C),re=i.length/3;return mh(D,N,W,re,(q,Z,oe,ie)=>{let ee=B*q,O=B*z*oe,Y=v+$*ee-J*O,G=a+J*ee+$*O,V=R-.1*B+B*k*(Z+T*q*.5);i.push(Y,V,G),d.push(B),A.push(Q,ie),m.push(V-(h(Y,G)??R))},f),l++,M&&g++,!0}let b=v=>{let a=ml(v),B=hl(v),C=12,I=12;for(;I<60;){let S=h(xr[0]+a*I,xr[1]+B*I);if(S===null||S<o)break;C=I,I+=.4}if(I>=60)return null;for(let S=0;S<9;S++){let R=(C+I)/2,T=h(xr[0]+a*R,xr[1]+B*R);T!==null&&T>=o?C=R:I=R}return[xr[0]+a*C,xr[1]+B*C]},E=r?[-1,1].map(v=>Math.atan2(r.z+v*3.1-xr[1],r.x+1.4-xr[0])):[],x=v=>E.slice(0,2).some(a=>gl(Math.atan2(hl(v-a),ml(v-a)))<.26);for(let v=0;v<gh;v++){let a=(v+.5+.62*(c()-.5))/gh*Hs;(!r||!x(a))&&E.push(a)}for(let v of E){let a=b(v),B=b(v+.015);if(!a||!B)continue;let C=pl(B[0]-a[0],B[1]-a[1])||1,I=[(B[0]-a[0])/C,(B[1]-a[1])/C],S=[I[1],-I[0]],R=Math.atan2(I[1],I[0]),T=(Q,D)=>[a[0]+I[0]*Q+S[0]*D,a[1]+I[1]*Q+S[1]*D],z=.19+.09*c(),k=c()<.5?-1:1;if(p(...T(0,.1+.22*c()),z,R+.8*(c()-.5))){p(...T(k*z*(1.1+.3*c()),.04+.22*c()),z*(.62+.22*c()),R+1.4*(c()-.5)),p(...T(-k*z*(1.05+.4*c()),.2+.22*c()),z*(.4+.2*c()),c()*Hs),c()<.75&&p(...T(k*z*(1.9+.8*c()),.1+.4*c()),z*(.38+.22*c()),c()*Hs),c()<.6&&p(...T(-k*z*(2.6+1.6*c()),.28+.5*c()),z*(.45+.25*c()),c()*Hs);for(let Q=0;Q<9;Q++){let D=(c()+c()+c()-1.5)*1.5;p(...T(D,.02+.6*c()),.022+.042*c()*c()+.012*c(),c()*Hs,.9,t&&Q%2>0)}}}let y=new et;for(let[v,a,B]of[["position",i,3],["girth",d,1],["worn",A,2],["foot",m,1]])y.setAttribute(v,new $e(a,B));y.setIndex(f),y.computeVertexNormals();let w=new _e(y,new Qt);return w.name="shore_stones",w.userData.stones=l,w.userData.boulders=g,w.userData.lain=u,Hv(w.material,o),w}function Hv(e,o){e.customProgramCacheKey=()=>"crag-v795",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(Ua.far/Ua.last).toFixed(2)}, ${(Ua.far/Ua.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Ua.near}., ${Ua.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+f1+ph+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), .62)), vCrag.xyz, vCragAt.y - (${o.toFixed(4)}), vCrag.w);`)}}function xh(e,o){let n=e.index,t=e.attributes.position;if(!n)return 0;let r=new Map,s=[],c=new Int32Array(t.count);for(let x=0;x<t.count;x++){let y=[t.getX(x),t.getY(x),t.getZ(x)],w=y.map(v=>Math.round(v*1e4)).join();r.has(w)||(r.set(w,s.length),s.push(y)),c[x]=r.get(w)}let i=s.length,d=(x,y)=>x<y?x*i+y:y*i+x,A=new Map;for(let x=0;x<n.count;x+=3)for(let y=0;y<3;y++){let w=c[n.getX(x+y)],v=c[n.getX(x+(y+1)%3)];w!==v&&A.set(d(w,v),(A.get(d(w,v))||0)+1)}let m=[...A].filter(([,x])=>x===1).map(([x])=>[Math.floor(x/i),x%i]),f=[...new Set(m.flat())],u=new Map;for(let[x,y]of m){let w=s[x],v=s[y].map((C,I)=>C-w[I]),a=Math.hypot(...v);if(a<2*.004)continue;let B=[];for(let C of f){let I=[s[C][0]-w[0],s[C][1]-w[1],s[C][2]-w[2]],S=(I[0]*v[0]+I[1]*v[1]+I[2]*v[2])/a/a;S*a<.004||(1-S)*a<.004||Math.hypot(I[0]-S*v[0],I[1]-S*v[1],I[2]-S*v[2])<.001&&B.push(C)}B.length&&u.set(d(x,y),B)}if(!u.size)return 0;let h=[],l=[...c],g=[],p=x=>s[l[x]],b=x=>{for(let y=0;y<3;y++){let w=x[y],v=x[(y+1)%3],a=x[(y+2)%3],B=p(w),C=p(v),I=u.get(d(l[w],l[v]))||u.get(x.cut?.[y]);if(!I)continue;let S=C.map((W,$)=>W-B[$]),R=S[0]**2+S[1]**2+S[2]**2,T=W=>((s[W][0]-B[0])*S[0]+(s[W][1]-B[1])*S[1]+(s[W][2]-B[2])*S[2])/R,z=I.map(W=>[T(W),W]).filter(([W])=>W>1e-4&&W<1-1e-4).sort((W,$)=>W[0]-$[0]);if(!z.length)continue;let[k,Q]=z[z.length>>1],D=t.count+h.length,M=x.cut?.[y]??d(l[w],l[v]);h.push([w,v,k]),l.push(Q);let L=[w,D,a],N=[D,v,a];L.cut=[M,void 0,x.cut?.[(y+2)%3]],N.cut=[M,x.cut?.[(y+1)%3],void 0],b(L),b(N);return}g.push(x[0],x[1],x[2])};for(let x=0;x<n.count;x+=3)b([n.getX(x),n.getX(x+1),n.getX(x+2)]);let E=t.count+h.length;for(let[x,y]of Object.entries(e.attributes)){let w=y.itemSize,v=new o(new y.array.constructor(E*w),w,y.normalized);for(let a=0;a<t.count;a++)for(let B=0;B<w;B++)v.setComponent(a,B,y.getComponent(a,B));h.forEach(([a,B,C],I)=>{let S=t.count+I;for(let R=0;R<w;R++)v.setComponent(S,R,x==="position"?s[l[S]][R]:v.getComponent(a,R)*(1-C)+v.getComponent(B,R)*C)}),e.setAttribute(x,v)}return e.setIndex(new o(new(E>65535?Uint32Array:Uint16Array)(g),1)),h.length}function yh(e){let o=e.index,n=e.attributes.position;if(!o)return 0;let t=new Map,r=Int32Array.from({length:n.count},(m,f)=>f),s=m=>{for(;r[m]!==m;)m=r[m]=r[r[m]];return m};for(let m=0;m<n.count;m++){let f=[n.getX(m),n.getY(m),n.getZ(m)].map(u=>Math.round(u*1e3)).join();t.has(f)?r[s(m)]=s(t.get(f)):t.set(f,m)}for(let m=0;m<o.count;m+=3){let f=s(o.getX(m));r[s(o.getX(m+1))]=f,r[s(o.getX(m+2))]=f}let c=new Map;for(let m=0;m<o.count;m+=3){let f=s(o.getX(m)),u=c.get(f)||c.set(f,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(f);u.n++;for(let h=0;h<3;h++){let l=o.getX(m+h);[n.getX(l),n.getY(l),n.getZ(l)].forEach((g,p)=>{u.lo[p]=Math.min(u.lo[p],g),u.hi[p]=Math.max(u.hi[p],g)})}}let i=m=>{let f=c.get(m),[u,h,l]=f.hi.map((g,p)=>g-f.lo[p]);return f.n<=24&&u<.4&&l<.4&&u>.1&&l>.1&&h>4},d=[];for(let m=0;m<o.count;m+=3)i(s(o.getX(m)))||d.push(o.getX(m),o.getX(m+1),o.getX(m+2));let A=(o.count-d.length)/3;return A&&e.setIndex(new o.constructor(new o.array.constructor(d),1)),A}var wh={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var vl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var u0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var yr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var de={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var d0=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Eh=[],Bh=e=>{Eh.push(e)},Jt=e=>{for(let o of Eh)o(e);d0&&window.parent.postMessage({isola:"v1",...e},location.origin)},qv={opening:!1};function Ih(e,o,n){return new Promise(t=>{let r=null,s=!1,c=()=>{clearTimeout(i),removeEventListener("message",d),t(r)},i=setTimeout(()=>{s||c()},2500);function d(A){A.origin!==location.origin||!A.data||(A.data.isola==="ack"?(s=!0,qv.opening=!!A.data.opening):A.data.isola==="go"&&(A.data.world instanceof Blob&&(r=A.data.world),c()))}addEventListener("message",d),Jt({type:"hello",glb:e,build:o,bytes:n})})}function bh(e){let o=e.geometry,{position:n,uv:t}=o.attributes;if(t?.count!==288||n.count!==t.count)return null;let r=Array.from({length:32},()=>new X),s=new Uint8Array(32),c=new X,i=new Se(new Float32Array(t.count*3),3);for(let l=0;l<t.count;l++){let g=Math.round(31*t.getX(l));if(g<0||g>31)return null;t.getY(l)<.99&&(r[g].add(c.fromBufferAttribute(n,l).applyMatrix4(e.matrixWorld)),s[g]++)}if(s.some(l=>l!==8))return null;let d=new X(.006,0,.06),A=new Float32Array(32),m=new X,f=0,u=0,h=0;for(let l=0;l<r.length;l++){let g=Math.max(0,(l-2)/29),p=4*g*(1-g);r[l].multiplyScalar(1/s[l]).addScaledVector(d,ko.smoothstep(g,.9,1)),l&&(c.subVectors(r[l],r[l-1]),A[l]=A[l-1]+c.length(),c.normalize(),m.addScaledVector(c,g-u),f+=c.y*(p-h)),u=g,h=p}if(Math.abs(f)<.01)return null;for(let l=0;l<t.count;l++){let g=Math.round(31*t.getX(l));i.setXYZ(l,Math.max(0,(g-2)/29),A[g],t.getY(l))}return o.setAttribute("cord",i),{eye:r[2],sag:m.divideScalar(f),tie:d}}var Ch=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Sh=`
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
`;var{sin:qa,cos:h0,PI:Gs,abs:Vo,min:Xt,max:kt,hypot:Ps,floor:yl,sign:Vv}=Math,mt=(e,o,n)=>new X(e,o,n),Mh={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Kv=1,Yv=2,Qh=3,jv=4,Rh=5,Jv=6,kh=7,Dh=8,Th=9,zh=10,Xv=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],$v={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Va=e=>e<=0?0:e>=12?13:e+.5,Zv=[-1,...Array.from({length:11},(e,o)=>(o-5)*.19),1],Lh=(e,o,n,t,r)=>o+.5*r*(n-e+r*(2*e-5*o+4*n-t+r*(3*(o-n)+t-e))),Ws=(e,o)=>{if(e<0){let t=Ws(0,o),r=Ws(1,o);return t.map((s,c)=>2*s-r[c])}if(e>12){let t=Ws(12,o),r=Ws(11,o);return t.map((s,c)=>2*s-r[c])}if(e===0||e===12){let t=$v[e?1:-1][o];return[t[0],.0175,t[1]]}let n=Xv[Vo(e-6)][o];return[Zv[e],n[0],n[1]]},ex=Array.from({length:7},(e,o)=>Array.from({length:15},(n,t)=>Ws(t-1,o))),fn=(e,o)=>{let n=Xt(12.99999,kt(0,o*13)),t=Xt(11,kt(0,n<1.5?0:yl(n-.5))),r=Va(t),s=Va(t+1),c=s-r,i=(n-r)/c,d=ex[e],A=(m,f)=>{let u=m?Va(m)-Va(m-1):1.5,h=m<12?Va(m+1)-Va(m):1.5,l=(d[m+1][f]-d[m][f])/u,g=(d[m+2][f]-d[m+1][f])/h;return(l*h+g*u)/(u+h)};return[0,1,2].map(m=>{let f=d[t+1][m],u=d[t+2][m],h=A(t,m)*c,l=A(t+1,m)*c,g=i*i,p=g*i;return(2*p-3*g+1)*f+(p-2*g+i)*h+(3*g-2*p)*u+(p-g)*l})},tx=(e,o)=>e<0?fn(0,o).map((n,t)=>2*n-fn(1,o)[t]):e>6?fn(6,o).map((n,t)=>2*n-fn(5,o)[t]):fn(e,o),On=(e,o)=>{let n=Xt(5,yl(o)),t=o-n,r=[-1,0,1,2].map(s=>tx(n+s,e));return[0,1,2].map(s=>Lh(r[0][s],r[1][s],r[2][s],r[3][s],t))},Us=(e,o)=>{let t=On(kt(0,e-.004),o),r=On(Xt(1,e+.004),o),s=On(e,kt(0,o-.05)),c=On(e,Xt(6,o+.05)),i=mt(r[0]-t[0],r[2]-t[2],r[1]-t[1]);return mt(c[0]-s[0],c[2]-s[2],c[1]-s[1]).cross(i).normalize().multiplyScalar(-1)},xl=e=>{let o=0,n=1;for(let t=0;t<24;t++){let r=(o+n)/2;fn(4,r)[0]<e?o=r:n=r}return(o+n)/2},Ur=.027,m0=(e,o,n=Ur)=>{let t=On(e,o),r=Us(e,o);return mt(t[0]-r.x*n,t[2]-r.y*n,kt(.004,t[1]-r.z*n))},Os=e=>{let o=0,n=1;for(let t=0;t<24;t++){let r=(o+n)/2;fn(6,r)[0]<e?o=r:n=r}return fn(6,(o+n)/2)},Mo={x:.48,w:.05,y:.058,t:.0175};function _h(e=!1){let{put:o,index:n,mesh:t}=ma(mt(1,1,1),e,900),[r,s]=Mh.c,[c,i]=Mh.axis,d=(E,x)=>x?mt(E.x*c-E.z*i,E.y,E.x*i+E.z*c):mt(r+E.x*c-E.z*i,.02+E.y,s+E.x*i+E.z*c),A=(E,x,y,w,v)=>v?n.push(E,y,x,E,w,y):n.push(E,x,y,E,y,w),m=(E,x)=>E*20+x,f=(E,x,y=0)=>{let w=kt(0,Xt(1,(Os(kt(-1.2,Xt(1.2,E)))[2]-x)/.2)),v=x<Mo.y-.01?.3*kt(0,1-kt(0,Vo(Vo(E)-Mo.x)-Mo.w)/.07):0,a=.26*kt(0,Xt(1,(Vo(E)-.8)/.25));return kt(.25,1-.38*w-v-a*(.4+.6*w))},u=e?26:46,h=.0062;for(let E of[1,-1])for(let x=0;x<6;x++)for(let y of[0,1]){let w=e?[0,.5,1]:[0,.33,.67,1],v=[],a=y?[...w.map(B=>[B,-Ur-h*.8*(1-B),0]),[1,-Ur-h*.8,1]]:[[0,-.001,1],[0,h-.0014,1],...w.map(B=>[B+(B?0:.02),h*(1-B),0])];for(let[B,C,I]of a){let S=[];for(let R=0;R<=u;R++){let T=R/u,z=T,k=Xt(6,x+B),Q=On(z,k),D=Us(z,k),M=Xt(1,Xt(z,1-z)*14),L=y?C:C*M,N=mt(Q[0]+D.x*L,Q[2]+D.y*L,kt(y?.003:0,Q[1]+D.z*L)),W=mt(0,1,0).addScaledVector(D,-D.y).normalize(),$=y?I?W.clone():D.clone().multiplyScalar(-1):I?W.clone().multiplyScalar(-1).addScaledVector(D,.35):D.clone();$.normalize(),N.z*=E,$.z*=E;let J=Q[0],re=(B-.5)*2,q=Ps(...fn(x+1,z).map((Z,oe)=>Z-fn(x,z)[oe]))/2;S.push(o(d(N),d($,1),[J,re*q,I?1:0,m(y?Yv:Kv,x+(E<0?6:0))],[q,1,1.2,y?f(J,Q[2])*(I?.62:1):I?.5:1]))}v.push(S)}for(let B=0;B+1<v.length;B++){if(!y&&B===1)continue;let C=y&&B===v.length-2?E>0:E>0!=!!y;for(let I=0;I<u;I++)A(v[B][I],v[B+1][I],v[B+1][I+1],v[B][I+1],C)}}function l(E,x,y,w,v,{r:a=.004,caps:B=[1,1],shade:C=()=>1,h:I=null}={}){let S=e?1:2,R=4*(S+1),T=[],z=[];for(let N=0;N<=x;N++)z.push(y(N/x));let k=0,Q=z.map(([N,W],$)=>{let J=z[kt(0,$-1)][0],re=z[Xt(x,$+1)][0],q=re.clone().sub(J).normalize(),Z=W.clone().addScaledVector(q,-W.dot(q)).normalize();return[N,q,Z,q.clone().cross(Z)]}),D=z.reduce((N,W,$)=>N+($?W[0].distanceTo(z[$-1][0]):0),0),M=(N,W)=>{let[$,J,re,q]=Q[N],[Z,oe]=I?I(N/x):[w,v],ie=[],ee=Xt(a,Z*.8,oe*.8),O=W?ee*.45:0;for(let Y=0;Y<4;Y++)for(let G=0;G<=S;G++){let V=(Y+G/S)*Gs/2,P=[1,-1,-1,1][Y],F=[1,1,-1,-1][Y],_=h0(V),U=qa(V),ne=P*(Z-ee-O)+_*ee,se=F*(oe-ee-O)+U*ee,te=$.clone().addScaledVector(re,ne).addScaledVector(q,se),ce=re.clone().multiplyScalar(_).addScaledVector(q,U).addScaledVector(J,W*.8).normalize();ie.push(o(d(te),d(ce,1),[k-D/2,ne,se,E],[Z,oe,D/2,C(te,ce)]))}return ie},L=Xt(.0035,D/x*.3);for(let N=0;N<=x;N++)if(N&&(k+=z[N][0].distanceTo(z[N-1][0])),N===0&&B[0])T.push(M(0,-1)),Q[0][0]=Q[0][0].clone().addScaledVector(Q[0][1],L),T.push(M(0,0));else if(N===x&&B[1]){let W=Q[x][0].clone();Q[x][0]=W.clone().addScaledVector(Q[x][1],-L),T.push(M(x,0)),Q[x][0]=W,T.push(M(x,1))}else T.push(M(N,0));for(let N=0;N+1<T.length;N++)for(let W=0;W<R;W++)A(T[N][W],T[N][(W+1)%R],T[N+1][(W+1)%R],T[N+1][W]);for(let N of[0,1])if(B[N]){let W=T[N?T.length-1:0],[$,J]=Q[N?x:0],re=J.clone().multiplyScalar(N?1:-1),q=o(d($),d(re,1),[(N?1:-1)*D/2,0,0,E],[w,v,D/2,C($,re)]);for(let Z=0;Z<R;Z++)N?n.push(q,W[Z],W[(Z+1)%R]):n.push(q,W[(Z+1)%R],W[Z])}}let g=mt(0,0,1),p=mt(0,1,0);{let E=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],x=E.length-1,y=a=>{let B=Xt(x-1e-6,a*x),C=yl(B),I=B-C,S=T=>E[kt(0,Xt(x,T))];return[0,1].map(T=>Lh(S(C-1)[T],S(C)[T],S(C+1)[T],S(C+2)[T],I))},w=a=>.026+.012*kt(0,Xt(1,(Vo(a)-.8)/.3)),v=a=>{let B=y(kt(0,a-.01)),C=y(Xt(1,a+.01)),I=Ps(C[0]-B[0],C[1]-B[1]);return[-(C[1]-B[1])/I,(C[0]-B[0])/I]};l(m(kh,0),e?40:70,a=>{let B=y(a),C=v(a),I=w(B[0]);return[mt(B[0]+C[0]*I,B[1]+C[1]*I,0),g]},.0175,.03,{r:.006,h:a=>[.0175+.002*kt(0,Vo(a-.5)*2-.93)/.07,w(y(a)[0])]});for(let a of[1,-1])l(m(kh,a>0?1:2),9,B=>{let C=a>0?1:0,I=B*5.9+.05,S=On(C,I);return[mt(S[0]-a*(.04-.006*B),S[2]+.012*(1-B),0),g]},.023,.016,{r:.004,shade:B=>f(B.x,B.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((E,x)=>{let y=xl(E);l(m(Qh,x),e?18:30,w=>{let v=w*2-1,a=Vo(v)*5.88,B=m0(y,a,Ur+.0085);if(a<.9){let C=m0(y,.9,Ur+.0085);B.y=kt(B.y,C.y)}return B.z*=Vv(v)||1,Vo(v)<.02&&(B.z=0),[B,mt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:w=>f(w.x,w.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([E,x],y)=>{let w=v=>-.0585+.078*v*v+.002*qa(y*2.1);l(m(jv,y),e?6:12,v=>{let a=(v*2-1)*x;return[mt(a+.008*qa(y*3),w(a),E*(1-.1*(a/x)**2)),g]},.048,.0065,{r:.0035,shade:(v,a)=>f(v.x,v.y+.03)*(a.y<-.3?.5:1)*(1-.22*kt(0,(Vo(v.z)-.2)/.06))})});for(let E of[1,-1])l(m(Qh,E>0?10:11),e?10:18,x=>{let y=(x*2-1)*.74,w=xl(y),v=3,a=6;for(let C=0;C<18;C++){let I=(v+a)/2;On(w,I)[2]<.029?v=I:a=I}let B=m0(w,v,Ur+.021);return B.y=.029,B.z*=E,[B,p]},.0125,.0065,{r:.003,shade:x=>f(x.x,x.y)});for(let E of[1,-1]){let x=xl(E*Mo.x),y=4,w=6;for(let a=0;a<18;a++){let B=(y+w)/2;On(x,B)[2]<Mo.y?y=B:w=B}let v=m0(x,y,Ur+.004).z;l(m(Dh,E>0?1:0),12,a=>[mt(E*Mo.x,Mo.y+.003*h0((a-.5)*Gs),(a*2-1)*v),mt(1,0,0)],Mo.w,Mo.t,{r:.006,shade:(a,B)=>(B.y<-.3?.42:1)*(1-.34*kt(0,(Vo(a.z)-.28)/.13))});for(let a of[1,-1]){let B=Os(E*Mo.x);l(m(Dh,2+(E>0?2:0)+(a>0?1:0)),6,C=>{let I=C*Gs/2,S=B[2]-Mo.y-.012;return[mt(E*Mo.x,Mo.y+Mo.t+.004+S*(1-h0(I))*.92,a*(v-.004-.07*(1-qa(I))+.01*C)),mt(1,0,0)]},.0095,.009,{r:.003,h:C=>[.0095,.007+.009*qa(C*Gs)],shade:()=>.86})}}for(let E of[1,-1]){let x=(y,w,v)=>{let a=y,B=fn(6,a),C=Us(a,5.9),I=Ps(C.x,C.z)||1,S=mt(C.x/I,0,C.z/I);return mt(B[0]+S.x*w,B[2]+v,kt(.012,B[1]+S.z*w)*E)};l(m(Rh,E>0?0:1),e?30:54,y=>{let w=Us(y,5.9),v=Ps(w.x,w.z)||1;return[x(y,-.0145,.0275),mt(w.x/v,.12,E*w.z/v)]},.0295,.0265,{r:.007,shade:(y,w)=>{let v=w.z*E<-.3;return w.y<-.4?.5:v?.74:1}}),l(m(Jv,E>0?0:1),e?30:54,y=>{let w=Us(y,5.8),v=Ps(w.x,w.z)||1;return[x(y,.0065,-.0165),mt(0,1,0).addScaledVector(mt(w.x/v,0,E*w.z/v),-.12)]},.0125,.0085,{r:.006,shade:(y,w)=>w.y<-.4?.72:1})}for(let[E,x,y]of[[1,.945,1.225],[-1,.93,1.262]]){let w=e?5:9,v=e?4:8,a=I=>kt(.003,Os(E*I)[1]-.03),B=(I,S)=>Os(E*I)[2]+.03+.008*(1-S*S),C=[];for(let I=0;I<=w;I++){let S=x+(y-x)*I/w,R=[];for(let T=0;T<=v;T++){let z=T/v*2-1,k=I===0?.035*(1-z*z):.035*(1-z*z)*(1-I/w)**2;R.push(o(d(mt(E*(S+k),B(S,z),z*a(S))),d(mt(0,1,.06*z).normalize(),1),[E*(S+k),z*a(S),0,m(Th,E>0?0:1)],[a(S),1,1.3,1-.3*kt(0,Vo(z)-.72)/.28]))}C.push(R)}for(let I=0;I<w;I++)for(let S=0;S<v;S++)A(C[I][S],C[I][S+1],C[I+1][S+1],C[I+1][S],E<0);l(m(Th,E>0?2:3),e?6:12,I=>{let S=I*2-1;return[mt(E*(x+.035*(1-S*S)),B(x,S)-.01,S*(a(x)+.006)),p]},.0125,.007,{r:.004,shade:(I,S)=>S.y<-.3?.5:.95})}for(let E of[1,-1]){let y=Os(.15),w=y[2]+.054,v=E*(y[1]-.016);l(m(Rh,E>0?2:3),4,B=>[mt(.15+(B-.5)*.17,w+.0045,v),g],.023,.0085,{r:.005});let a=B=>{let C=(B-.5)*1.36*Gs;return mt(.15+.024*qa(C)*(1+.1*Vo(B-.5)*2),w+.052-.03*h0(C),v)};l(m(zh,0),e?9:16,B=>[a(B),g],.0052,.0046,{r:.0044}),l(m(zh,1),2,B=>[mt(.15,w+.008+.016*B,v),g],.0064,.0064,{r:.006})}return t()}var Fh=`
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
`;var pt={c:{value:new X(0,.02,0)},axis:{value:new Qe(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Nh(e,o={value:.02}){pt.level=o,e.then(n=>{pt.c.value.set(n.center[0],.02,n.center[1]);let t=0,r=[1,0];for(let s of n.polygon)for(let c of n.polygon){let i=c[0]-s[0],d=c[1]-s[1],A=i*i+d*d;A>t&&(t=A,r=[i,d])}pt.axis.value.set(r[0],r[1]).normalize(),pt.ready=!0}).catch(()=>{})}var Ka=e=>2*Math.PI/e;function Hh(e,o=pt.level.value){pt.heave.value=o-.02+.02*Math.sin(e*Ka(4.3))+.008*Math.sin(e*Ka(3.1)+1.3),pt.roll.value=.021*Math.sin(e*Ka(4.7)+.7)+.009*Math.sin(e*Ka(3.3)),pt.pitch.value=.012*Math.sin(e*Ka(3.9)+2)+.005*Math.sin(e*Ka(5)+.4)}function Gh(e,o,n){o.updateWorldMatrix(!0,!1);let t=n&&bh(o),r={value:o.matrixWorld.clone().invert()},s=e.onBeforeCompile;e.onBeforeCompile=c=>{s&&s.call(e,c),Object.assign(c.uniforms,{uBoatC:pt.c,uBoatAxis:pt.axis,uBoatHeave:pt.heave,uBoatRoll:pt.roll,uBoatPitch:pt.pitch,uBoatInv:r}),t&&Object.assign(c.uniforms,{uEye:{value:t.eye},uSag:{value:t.sag},uTie:{value:t.tie}}),n||(c.uniforms.uBoatSea=pt.level);let i=t?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";c.vertexShader=i+(t?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${t?Ch:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),c.fragmentShader=i+(n?"":pa+Fh)+c.fragmentShader.replace("#include <opaque_fragment>",(t?Sh:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(t?"mooring":n?"rope":"hull-v482")}var{sin:Wn,cos:p0,PI:ox,abs:qs,min:Ph,max:Oh}=Math,bn=(e,o,n)=>new X(e,o,n),wl=ox*2,qn={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Cn={t:.335,w:.083,y:[.118,.283]},Un={t:.372,w:.078,y:[.34,.418]},wr={r:.086,top:.876,foot:-1.25},qr={r:.097,top:.868,tie:.735},El={s:.092,t:.052,foot:-1.15},No={s:.128,w:.04,y:[.04,.116],t:.7},Wh=200,Bl=150,Il=100,nx=()=>{let e=[],[o,n]=qn.s,t=29,r=o,s=Array.from({length:t},(d,A)=>.15+.062*sr(A+3)),c=Array.from({length:t-1},(d,A)=>.007+.01*sr(A+71)),i=(n-o-c.reduce((d,A)=>d+A,0))/s.reduce((d,A)=>d+A,0);return s.forEach((d,A)=>{e.push({s:r+d*i/2,w:d*i/2,k:A}),r+=d*i+(c[A]||0)}),e};function Uh(e=!1){let{piece:o,bolt:n,put:t,index:r,mesh:s}=ma(bn(1,1,1),e,Wh),[c,i]=bt.centre,[d,A]=bt.axis,m=bn(d,0,A),f=bn(-A,0,d),u=bn(0,1,0),h=(x,y,w)=>bn(c+d*x-A*y,w,i+A*x+d*y),l=1;for(let x of[-1,1])o(l++,h(qn.s[0]+.035,x*Cn.t,(Cn.y[0]+Cn.y[1])/2),h(qn.s[1]-.04,x*Cn.t,(Cn.y[0]+Cn.y[1])/2),u,(Cn.y[1]-Cn.y[0])/2,Cn.w,{rows:14,r:.012,dark:(y,w)=>y>.02?.62:w*x>0?.8:.92});l=10;for(let{s:x,w:y,k:w}of nx()){let v=C=>sr(w*7+C)-.5,a=qn.top-qn.thick/2+.004*v(1),B=qn.t;o(l++,h(x+.006*v(2),-B+.02*v(3),a+.003*v(4)),h(x-.006*v(2),B+.02*v(5),a-.003*v(4)),m,y,qn.thick/2,{rows:9,r:.009,dark:(C,I,S,R)=>qs(S)>B-.014?.5:(qs(R)>.5?.5:1)*(I>0?.55:1)*(1-.3*Oh(0,Ph(1,(qs(S)-.25)/.05)))})}l=50;for(let x of[-1,1]){let y=x<0?.42:-.36,w=(Un.y[0]+Un.y[1])/2;for(let[v,a]of[[qn.s[0]-.012,y-.004],[y+.004,qn.s[1]+.012]]){let B=sr(l*3)-.5;o(l++,h(v,x*Un.t+.006*B,w),h(a,x*Un.t-.006*B,w+.003*B),f,Un.w,(Un.y[1]-Un.y[0])/2,{rows:16,r:.013,dark:(I,S)=>S>.01?.66:1});let C=Math.round((a-v)/.85);for(let I=0;I<C;I++)n(h(v+(a-v)*(I+.5)/C+.05*(sr(l*5+I)-.5),x*Un.t,Un.y[1]-6e-4),u,l*9+I-450)}}l=60;for(let x of[-1,1])for(let y of[-1,1])o(l++,h(x*bt.end[0],y*bt.end[1],El.foot),h(x*bt.end[0],y*bt.end[1],Cn.y[0]+.004),m,El.s,El.t,{rows:6,r:.012,dark:(w,v,a)=>a>.52?.62:1});for(let x of[-1,1])o(l++,h(x*No.s,-No.t-.012*x,(No.y[0]+No.y[1])/2),h(x*No.s,No.t-.01*x,(No.y[0]+No.y[1])/2),m,No.w,(No.y[1]-No.y[0])/2,{rows:9,r:.01,dark:(y,w,v)=>qs(v)<.44?.52:1});let g=60;for(let x of[-1,1])for(let y of[-1,1])n(h(x*(No.s+No.w-4e-4),y*bt.middle,.078),m.clone().multiplyScalar(x),g++);l=Il;let p=[[.01,-.006],[-.008,.01]];[-1,1].forEach((x,y)=>o(l++,h(0,x*bt.middle,wr.foot),h(p[y][0],x*bt.middle+p[y][1],wr.top-.02*y),m,wr.r,wr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(w,v,a)=>{let B=(wr.foot+wr.top)/2+a;return B<.42&&B>.1&&v*x<0?.74:1}}));let[b,E]=bt.mooring;o(l++,h(b,E,wr.foot),h(b-.004,E+.006,qr.top),m,qr.r,qr.r,{round:!0,taper:.03,rows:14,r:.016,dark:(x,y,w)=>{let v=(wr.foot+qr.top)/2+w;return qs(v-qr.tie+.03)<.075?.66:1}});{let y=e?40:76,w=e?5:8,v=qr.r*.985+.0135*.82,a=2.62,B=Math.atan2(.48-E,2.645-b),C=[],I=0,S=null,R=null;for(let k=0;k<=y;k++){let Q=k/y,D=B-Q*a*wl,M=bn(b+p0(D)*(v+.004*Wn(Q*40)),E+Wn(D)*(v+.004*Wn(Q*40)),qr.tie-.003-Q*a*.0135*1.92+.004*Wn(D*2+1));C.push(M)}{let k=C[y],Q=B-a*wl,D=bn(p0(Q),Wn(Q),0),M=bn(Wn(Q),-p0(Q),0);for(let L=1;L<=10;L++){let N=L/10;C.push(k.clone().addScaledVector(D,.016*Wn(N*2.4)).addScaledVector(M,.04*Wn(N*1.6)).add(bn(0,0,-.19*N*(.45+.55*N))))}}let T=[];C.forEach((k,Q)=>{let D=h(k.x,k.y,k.z),M=C[Ph(Q+1,C.length-1)],L=C[Oh(Q-1,0)],N=h(M.x,M.y,M.z).sub(h(L.x,L.y,L.z)).normalize(),W=bn(0,0,0);R=(R||u.clone()).addScaledVector(N,-(R||u).dot(N)).normalize(),W.crossVectors(N,R),S&&(I+=D.distanceTo(S)),S=D;let $=Q===C.length-1,J=Q>C.length-3?1.22:1;for(let re=0;re<w;re++){let q=re/w*wl,Z=R.clone().multiplyScalar(p0(q)).addScaledVector(W,Wn(q));T.push(t(D.clone().addScaledVector(Z,.0135*($?.55:J)),Z,[I,q,0,Bl],[.0135,.0135,1,Q<y?.86:1]))}});for(let k=0;k+1<C.length;k++)for(let Q=0;Q<w;Q++){let D=T[k*w+Q],M=T[k*w+(Q+1)%w],L=T[(k+1)*w+Q],N=T[(k+1)*w+(Q+1)%w];r.push(D,M,L,M,N,L)}let z=(C.length-1)*w;for(let k=1;k+1<w;k++)r.push(T[z],T[z+k+1],T[z+k])}return s()}var rx=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${Wh-.5}){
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
`;function qh(e,o){let n=e.onBeforeCompile;e.onBeforeCompile=t=>{n.call(e,t),t.uniforms.uPierSea=o,t.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),t.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Wf+pa+rx+t.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-round"}function Vh(e,o){let{geometry:n}=e,{position:t,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements;if(Math.abs(s[1])+Math.abs(s[9])+Math.abs(s[4])+Math.abs(s[6])>.001||s[5]<=0)return;let c=1.538,i=.31,d=c+i,A=0;for(let m=0;m<t.count;m++){let f=t.getY(m)*s[5]+s[13];if(f>d||f<c-.002)continue;let u=t.getX(m)*s[0]+t.getZ(m)*s[8]+s[12],h=t.getX(m)*s[2]+t.getZ(m)*s[10]+s[14],l=c-o(u,h)+.045;if(!(l<=0||l>.61)){if(t.setY(m,t.getY(m)-l*(d-f)/(i*s[5])),r){let g=r.getX(m),p=r.getY(m)/(1+l/i),b=r.getZ(m),E=1/Math.max(1e-4,Math.sqrt(g*g+p*p+b*b));r.setXYZ(m,g*E,p*E,b*E)}A++}}return A&&(t.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),A}function Kh(e,o,n,t,r,s){let c=e.position,i=e._root3q,d=t.elements,A=c.array,m=i.array;if(!(A instanceof Int16Array&&c.normalized&&m instanceof Int16Array))return()=>null;let f=c.isInterleavedBufferAttribute?c.data.stride:c.itemSize,u=c.offset||0,h=n.x/32767,l=n.y/32767,g=n.z/32767,p=d[0]/32767,b=d[5]/32767,E=d[10]/32767,x=r<=2.04?[2.04]:[1,4,8];function y(w,v,a,B,C,I,S){for(let R=w;R<v;R++){let T=o[R],z=o[R+1];if(T===z)continue;let k=m[T*4+3]*(8/32767);if(!k)continue;let Q=d[12]+m[T*4]*p,D=d[13]+m[T*4+1]*b,M=d[14]+m[T*4+2]*E,L=(m[4*T]+32768>>11)*32+(m[4*T+2]+32768>>11),N=a[L];if(!N){N=new Float64Array(2+x.length*4);for(let ie=0;ie<N.length;ie+=2)N[ie]=1/0,N[ie+1]=-1/0;a[L]=N,N.number=B.push(N)-1}S[R-w]=N.number,C[0]=Math.min(C[0],Q),C[2]=Math.min(C[2],M),I[0]=Math.max(I[0],Q),I[2]=Math.max(I[2],M);let W=0,$=0,J=0,re=0,q=0,Z=0;for(let ie=T*f+u,ee=z*f+u;ie<ee;ie+=f){let O=A[ie],Y=A[ie+2];W=Math.min(W,O),$=Math.max($,O),J=Math.min(J,Y),re=Math.max(re,Y);let G=A[ie+1];q=Math.min(q,G),Z=Math.max(Z,G)}let oe=l*Math.min(1,k);N[0]=Math.min(N[0],D+q*oe),N[1]=Math.max(N[1],D+Z*oe);for(let ie=0;ie<x.length;ie++){let ee=Math.min(k,x[ie]),O=2+ie*4;N[O]=Math.min(N[O],Q+W*h*ee),N[O+1]=Math.max(N[O+1],Q+$*h*ee),N[O+2]=Math.min(N[O+2],M+J*g*ee),N[O+3]=Math.max(N[O+3],M+re*g*ee)}}}return(w,v)=>{let a=[],B=x.map(()=>[]),C=[1/0,0,1/0],I=[-1/0,0,-1/0],S=new Uint16Array(v-w);y(w,v,[],a,C,I,S);for(let R of a)for(let T=0;T<x.length;T++){let z=new ht,k=2+T*4;z.min.set(R[k]-.39,R[0]-.19,R[k+2]-.39),z.max.set(R[k+1]+.39,R[1]+.02,R[k+3]+.39),B[T].push(z)}return{min:C,max:I,groups:B,knobs:s,tileOf:S}}}var Yh={path_shale:.08,path_grass:.07,rod_fittings:.08},Vs=[],bl=new bo;function jh(e){return Vs.length=0,e.traverse(o=>{o.isMesh&&Yh[o.name]&&Vs.push(o)}),Vs}function ax(e,o,n){let t=e.geometry;return t.boundingSphere||t.computeBoundingSphere(),bl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),bl.center.distanceTo(o)-bl.radius>Yh[e.name]*n}function Jh(e,o,n,t=()=>null,r=()=>[],s=null,c=()=>null,i=()=>null){let d=new We,A=new Ao,m=[],f=new We,u=new Ao,h=new X,l=new Qe,g=0,p=[];function b(B,C,I,S){let R=p[g-1]||={at:new We().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return C&&R.look&&R.at.equals(B)&&R.block===I&&R.bank===S&&(!I||I.solid)||(R.n++,R.at.copy(B),R.look=C,R.block=I,R.bank=S),R.n}let E=ki(new We);function x(){for(;m.length;)m.pop().isolaOccluded=!1}function y(B,C=!1){if(s)for(let I of s.bodies)I.mesh.isolaRanges=!C&&B>0&&I.shown?.[B-1]||null;for(let I of o)I.mesh.isolaRanges=B>0&&I.runs?.[B-1]?.live?I.runs[B-1]:null}let w=e.onBeforeRender,v=e.onAfterShadows,a=e.onAfterRender;return e.onBeforeRender=function(B,C,I){w.apply(this,arguments),g++;let S=n.bladeView!==!1&&!n.lodRangeOff&&I.isPerspectiveCamera&&!I.isArrayCamera;S&&A.setFromProjectionMatrix(d.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse));let R=S&&n.houseHides!==!1?t(I):null,T=S&&n.bankHides!==!1?i(I):null,z=T?R?{hides:M=>T.hides(M)||R.hides(M)}:T:R,k=S&&s?c(I):null,Q=b(d,S,R,T);for(let M of o){let{mesh:L,c:N,width:W}=M;if(!N.cells)continue;let $=(M.runs||=[])[g-1]||={starts:new Int32Array(N.cells.first.length),counts:new Int32Array(N.cells.first.length),count:0,live:!1};if($.live=!n.lodRangeOff,!$.live||!L.visible||L.isolaOccluded)continue;let J=N.cells.groups[W];($.sight!==Q||$.boxes!==J||$.culled!==L.frustumCulled||!I1($.pass,M.pass))&&(b1(M,J,S&&L.frustumCulled?A:null,L.frustumCulled?z:null,$),$.sight=Q,$.boxes=J,$.culled=L.frustumCulled,$.pass=M.pass),!$.count&&S&&L.frustumCulled&&(L.isolaOccluded=!0,m.push(L))}let D=null;if(s)for(let M of s.bodies){let{mesh:L}=M,N=M.shown||=[];S&&M.frame&&M.frame!==D&&(D=M.frame,u.setFromProjectionMatrix(f.copy(M.frame).invert().premultiply(d)),B?.getDrawingBufferSize&&n.roomLevels!==!1?(h.setFromMatrixPosition(I.matrixWorld).applyMatrix4(M.frame),h.grain=S1.px/(.5*I.projectionMatrix.elements[5]*B.getDrawingBufferSize(l).y)):h.grain=0),S&&L.userData.early&&L.visible&&L.onBeforeRender(B,C,I);let W=S&&n.bodyRuns!==!1&&L.visible&&!L.isolaOccluded?s.pass(M,g-1,M.frame?u:A,M.indoors?k:M.house&&R?.solid?n.houseSelf===!1?null:R.self||null:R,M.frame?h:null,k||R&&!R.solid?0:Q):null;N[g-1]=W,W&&!W.count&&(L.isolaOccluded=!0,m.push(L))}if(S&&Vs.length&&B?.getDrawingBufferSize&&n.faint!==!1){h.setFromMatrixPosition(I.matrixWorld);let M=.5*Math.abs(I.projectionMatrix.elements[5])*(B.getRenderTarget()?.height||B.getDrawingBufferSize(l).y);for(let L of Vs)L.visible&&!L.isolaOccluded&&ax(L,h,M)&&(L.isolaOccluded=!0,m.push(L))}if(R?.solid)for(let{mesh:M,drift:L}of r())M.visible&&!M.isolaOccluded&&M.geometry.boundingBox&&R.hides(E.local(M,L))&&(M.isolaOccluded=!0,m.push(M));y(g,!0)},e.onAfterShadows=function(){x(),y(g),v&&v.apply(this,arguments)},e.onAfterRender=function(){a&&a.apply(this,arguments),g=Math.max(0,g-1),y(g)},()=>{x(),g=0,y(0)}}function g0(e){let o=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||o.some(([,A])=>A.isInterleavedBufferAttribute||A.isInstancedBufferAttribute||A.isGLBufferAttribute||!A.array||A.count!==n))return e;let t=o.map(([,A])=>({bytes:new Uint8Array(A.array.buffer,A.array.byteOffset,A.array.byteLength),size:A.itemSize*A.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),s=r.length-1,c=new(n>65535?Uint32Array:Uint16Array)(n),i=[],d=(A,m)=>{for(let{bytes:f,size:u}of t)for(let h=0,l=A*u,g=m*u;h<u;h++)if(f[l+h]!==f[g+h])return!1;return!0};for(let A=0;A<n;A++){let m=2166136261;for(let{bytes:u,size:h}of t)for(let l=A*h,g=l+h;l<g;l++)m=Math.imul(m^u[l],16777619);let f=(m^m>>>15)&s;for(;r[f]>=0&&!d(A,i[r[f]]);)f=f+1&s;r[f]<0&&(r[f]=i.length,i.push(A)),c[A]=r[f]}if(i.length>n*.9)return e;for(let[A,m]of o){let f=new m.array.constructor(i.length*m.itemSize);i.forEach((u,h)=>f.set(m.array.subarray(u*m.itemSize,(u+1)*m.itemSize),h*m.itemSize)),e.setAttribute(A,new Se(f,m.itemSize,m.normalized))}return e.setIndex(new Se(c,1)),e}var Ks=-3.52,Xh=.812,v0=.28,sx=.015,{abs:ix,floor:$h,max:cx,min:Zh,round:em}=Math;function lx(e){let o=wt.x[0]+.12,n=wt.x[1]-.12,t=Zh(Ks-wt.z[0],wt.z[1]-Ks)-.12,r=em((n-o)/v0),s=em((t-.06)/v0),c=new X,i=[],d=[],A=[0,1].map(()=>new Float32Array((r+1)*(s+1)).fill(1/0));for(let[m,f]of e)for(let u=0;u<m.count;u++){c.fromBufferAttribute(m,u).applyMatrix4(f);let h=ix(c.z-Ks),l=$h((c.x-o)/v0),g=$h((h-.06)/v0),p=c.y+Xh*h,b=A[c.z>Ks?1:0];for(let E of[l,l+1])for(let x of[g,g+1])E>=0&&E<=r&&x>=0&&x<=s&&(b[x*(r+1)+E]=Zh(b[x*(r+1)+E],p))}return A.forEach((m,f)=>{let u=i.length/3,h=0;for(let l of m)l<1/0&&(h=cx(h,l));if(h)for(let l=0;l<=s;l++)for(let g=0;g<=r;g++){let p=m[l*(r+1)+g],b=.06+(t-.06)*l/s;if(i.push(o+(n-o)*g/r,(p<1/0?p:h-.25)-Xh*b-sx,Ks+(f?b:-b)),g&&l){let E=u+l*(r+1)+g;d.push(E,E-1,E-r-1,E-1,E-r-2,E-r-1)}}}),{pos:i,index:d}}function tm(e,o,n){let t=new We().copy(n.matrixWorld).invert(),r=[];e.traverse(A=>{let m=A.material?.name,f=A.isMesh&&A.geometry.attributes.position;f&&(m===o.materials.roofPaint1||m===o.materials.roofPaint2)&&(f.array||f.data?.array)&&(A.updateWorldMatrix(!0,!1),r.push([f,t.clone().multiply(A.matrixWorld)]))});let{pos:s,index:c}=lx(r);if(!c.length)return null;let i=new et;i.setAttribute("position",new $e(s,3)),i.setAttribute("normal",new $e(s.map((A,m)=>m%3===1?1:0),3)),i.setIndex(c);let d=new _e(i,new Qt({color:3809557,side:rt}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,n.add(d),d}var Ax=({planes:e},{min:o,max:n})=>!!e&&e.every(({normal:{x:t,y:r,z:s},constant:c})=>t*(t>0?o.x:n.x)+r*(r>0?o.y:n.y)+s*(s>0?o.z:n.z)+c>=1e-6),Cl=128,am=2400,om=2;function fx(e,o=am){let n=e.geometry,t=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&t&&!t.isGLBufferAttribute&&(t.isInterleavedBufferAttribute?t.data.array:t.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:t.count)>=o*3)}var ux=new We;function nm(e,o,n,t=e.geometry.attributes.position,r=null){let s=(r?ux.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,c=o?o.length:t.count,i=t.isInterleavedBufferAttribute?t.data.array:t.array,d=t.isInterleavedBufferAttribute?t.data.stride:t.itemSize,A=t.offset||0,m=t.normalized?i instanceof Int16Array?1/32767:i instanceof Uint16Array?1/65535:i instanceof Int8Array?1/127:1/255:1,f=[];for(let u=0;u<c;u+=Cl*3){let h=new ht,{min:l,max:g}=h;for(let p=u,b=Math.min(c,u+Cl*3);p<b;p++){let E=(o?o[p]:p)*d+A,x=i[E]*m,y=i[E+1]*m,w=i[E+2]*m,v=s[0]*x+s[4]*y+s[8]*w+s[12],a=s[1]*x+s[5]*y+s[9]*w+s[13],B=s[2]*x+s[6]*y+s[10]*w+s[14];v<l.x&&(l.x=v),v>g.x&&(g.x=v),a<l.y&&(l.y=a),a>g.y&&(g.y=a),B<l.z&&(l.z=B),B>g.z&&(g.z=B)}f.push(h.expandByScalar(n))}return f}function sm(){let e=[],o=new WeakSet,n=[],t={};function r(f,u=.02,h=!1){if(o.has(f)||!fx(f,h||f.userData.houseWarp?1:am))return null;o.add(f),f.updateWorldMatrix(!0,!1);let l=f.geometry,g=new Map,p=f.matrixWorld.clone(),b=h?.isMatrix4?n.find(x=>x.equals(h))||n[n.push(h.clone())-1]:null;for(let x of new Set([l.index,f.userData.lod?.near,f.userData.lod?.far,...(f.userData.lod?.fine||[]).map(y=>y.index)])){if(x===void 0||x&&!x.array)continue;let y=nm(f,x?x.array:null,u,void 0,b),w=new ht;for(let v of y)w.union(v),b&&(v.room=!0,v.slack=Math.max(0,u-.02));g.set(x||t,{boxes:y,all:w,bytes:x?x.array.BYTES_PER_ELEMENT:1,count:x?x.count:l.attributes.position.count})}let E={mesh:f,g:l,at:p,levels:g,runs:[],stray:u,indoors:!!h,frame:b,house:!!f.userData.houseWarp,own:f.onBeforeRender!==la.prototype.onBeforeRender&&!f.userData.early,most:Math.max(...[...g.values()].map(x=>x.boxes.length))};return e.push(E),E}function s(f,u=null){let h=e.find(b=>b.mesh===f),l=f.userData.lod,g=f.geometry.attributes.position;if(!h||!l||!h.at.equals(f.matrixWorld))return;let p=u?{array:u,itemSize:3,count:u.length/3}:g;if(p.isInterleavedBufferAttribute?p.data.array:p.array){for(let b of[l.near,l.far,...(l.fine||[]).map(E=>E.index)])if(b?.array&&!h.levels.has(b)){let E=nm(f,b.array,h.stray,p,h.frame),x=new ht;for(let y of E)x.union(y),h.frame&&(y.room=!0,y.slack=Math.max(0,h.stray-.02));h.levels.set(b,{boxes:E,all:x,bytes:b.array.BYTES_PER_ELEMENT,count:b.count}),E.length>h.most&&(h.most=E.length,h.runs.length=0)}}}function c(f,u,{whole:h,ranges:l,boxes:g,levels:p},b){let E=e.find(w=>w.mesh===f);if(!E||!E.frame||E.own||!E.levels.has(f.geometry.index))return!1;let x=[],y=new ht;for(let w=0;w<g.length;w+=6){let v=new ht;v.min.fromArray(g,w),v.max.fromArray(g,w+3),v.expandByScalar(E.stray),v.room=!0,v.slack=Math.max(0,E.stray-.02),x.push(v),y.union(v)}return E.levels.set(u,{boxes:x,all:y,bytes:u.array.BYTES_PER_ELEMENT,count:h,ranges:l,levels:p,errors:b}),x.length>E.most&&(E.most=x.length,E.runs.length=0),f.geometry.setIndex(u),f.geometry.setDrawRange(0,h),!0}let i={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(f,u,h,l,g=null,p=0){let{mesh:b,g:E,at:x}=f,y=b.geometry===E?f.levels.get(E.index||t):null;if(!y||!b.frustumCulled||!x.equals(b.matrixWorld))return null;let{count:w}=y,v=f.runs[u]||={starts:new Int32Array(f.most),counts:new Int32Array(f.most),count:0,drawn:0},a=Math.max(0,E.drawRange.start),B=Math.min(w,a+E.drawRange.count),C=g?g.grain:0;return p&&v.sight===p&&v.level===y&&v.block===l&&v.grain===C&&v.from===a&&v.upto===B?v.said:(v.sight=p,v.level=y,v.block=l,v.grain=C,v.from=a,v.upto=B,v.said=A(f,y,v,h,l,g,a,B))}function A(f,u,h,l,g,p,b,E){let{boxes:x,bytes:y}=u;if(h.count=h.drawn=0,!l.intersectsBox(u.all))return h;let w=Ax(l,u.all);if(g?.apart?.(u.all)&&(g=null),f.own)return x.some(I=>(w||l.intersectsBox(I))&&!(g&&g.hides(I)))?null:i;if(u.ranges){let{ranges:I,levels:S,errors:R}=u,T=0,z=-1;for(let k=0;k<x.length;k++){let Q=x[k];if(!(w||l.intersectsBox(Q))||g&&g.hides(Q))continue;let D=0;if(p){let N=Math.max(Q.min.x-p.x,0,p.x-Q.max.x),W=Math.max(Q.min.y-p.y,0,p.y-Q.max.y),$=Math.max(Q.min.z-p.z,0,p.z-Q.max.z),J=Math.sqrt(N*N+W*W+$*$)*p.grain;for(;D<R.length&&R[D]<=J;)D++}let M=I[(k*S+D)*2],L=I[(k*S+D)*2+1];L&&(M===z?h.counts[T-1]+=L:(h.starts[T]=M*y,h.counts[T++]=L),z=M+L,h.drawn+=L)}return h.count=T,h}let v=Cl*3,a=0,B=-om-2,C=0;for(let I=Math.floor(b/v),S=Math.min(x.length,Math.ceil(E/v));I<S;I++){if(!(w||l.intersectsBox(x[I]))||g&&g.hides(x[I]))continue;let R=Math.max(b,I*v),T=Math.min(E,(I+1)*v);a&&I-B<=om+1?h.counts[a-1]+=T-C:(h.starts[a]=R*y,h.counts[a++]=T-R),B=I,C=T}h.count=a;for(let I=0;I<a;I++)h.drawn+=h.counts[I];return h}return{add:r,boxesNow:f=>e.find(h=>h.mesh===f&&!h.frame)?.levels.get(f.geometry.index||t)?.boxes||null,has:f=>e.some(u=>u.mesh===f),levelsOf:s,graded:c,pass:d,bodies:e}}var rm={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Ys(e,o){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(rm[e.name])return rm[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===o.materials.pier||n==="WEB_island_mat"?.15:0}var{abs:x0,atan2:y0,ceil:im,cos:Sl,floor:js,max:Js,min:dx,PI:Ml,sin:Ql,sqrt:cm}=Math,w0=(e,o)=>cm(e*e+o*o),Ho=300,Ya=.5,hx=84,Er=im(hx/Ya),mx=.06,px=.1,Rl=.06,gx=0;function lm(e,o=.02){let{N:n,x0:t,z0:r,cw:s,ch:c,h:i}=e,d=new Float32Array(Ho*Er),A=new Float32Array(Ho),m=NaN,f=0,u=0,h=0,l=2*Ml/Ho,g=0,p=!0,b=0,E=new Float64Array(n*n).fill(-9);for(let I=0;I<n-1;I++)for(let S=0;S<n-1;S++){let R=I*n+S;E[R]=dx(i[R],i[R+1],i[R+n],i[R+n+1])}let x=new Float64Array(Er),y=new Float64Array(Er),w=new Int32Array(Ho);function v(I){w[I]=b;let S=n-1,R=o+mx,T=Sl(h+I*l),z=Ql(h+I*l),k=-1/0,Q=p,D=0;for(let M=0,L=I*Er;M<Er;M++,L++){let N=x[M],W=js((m+T*N-t)/s-.5),$=js((u+z*N-r)/c-.5),J=W<0||$<0||W>=S||$>=S?-9:E[$*n+W];if(J<R)k=-1/0,Q=!1;else{let re=(J-px-f)/y[M];re>k&&(k=re),Q&&(D=y[M])}d[L]=k}A[I]=D}function a(I){if(!(I.y<o-.2))return!1;if(x0(I.x-m)+x0(I.y-f)+x0(I.z-u)<Rl)return!0;m=I.x,f=I.y,u=I.z,b=++gx;let S=t+n*s,R=r+n*c;if(g=js(w0(Js(t-m,0,m-S),Js(r-u,0,u-R))/Ya)*Ya,p=g<4,h=-Ml,l=2*Ml/Ho,!p){let T=y0((r+R)/2-u,(t+S)/2-m),z=Sl(T),k=Ql(T),Q=0;for(let D of[t-m,S-m])for(let M of[r-u,R-u])Q=Js(Q,x0(y0(z*M-k*D,z*D+k*M)));h=T-Q,l=2*Q/(Ho-1)}for(let T=0;T<Er;T++)x[T]=g+(T+.5)*Ya,y[T]=g+(T+1)*Ya;return!0}function B(I){return I.bank>>1!==b&&(I.bank=b*2+(C(I)?1:0)),(I.bank&1)===1}function C({min:I,max:S}){let R=Js(I.x-m,0,m-S.x),T=Js(I.z-u,0,u-S.z),z=w0(R,T)-Rl,k=js((z-g)/Ya)-2;if(k<0||k>=Er)return!1;let Q=(I.x+S.x)/2-m,D=(I.z+S.z)/2-u,M=y0(D,Q),L=w0(S.x-I.x,S.z-I.z)/2,N=w0(Q,D);if(N<2*L)return!1;let W=L/cm(N*N-L*L),$=N+L,J=(S.y-f+Rl)/z,re=p?M-h:y0(Ql(M-h-l*Ho/2),Sl(M-h-l*Ho/2))+l*Ho/2,q=js((re-W)/l)-1,Z=im((re+W)/l)+1;if(!p&&(q<0||Z>=Ho))return!1;for(let oe=q;oe<=Z;oe++){let ie=(oe%Ho+Ho)%Ho;if(w[ie]!==b&&v(ie),!(d[ie*Er+k]>J)||A[ie]&&$>A[ie]-1)return!1}return!0}return{from:a,hides:B}}var Am=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],vx=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],xx=[7,4,9,9,4,11,4,0,11,11,0,13],E0=[Am,vx,xx];function fm(e,o){let n=0,t=e.length*16;for(;n<t;){let r=n+t>>1;e[r>>4]>o?t=r:n=r+1}return n*3}function um(e,o,n){let t=e.index.array,r=t.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let s=new Uint32Array(r),c=new Float32Array(r);for(let u=0;u<r;u++){let h=u*48,l=t[h];for(let p=1;p<48;p++)if(t[h+p]!==l+Am[p])return null;let g=Math.min(4095,Math.max(0,o(l)*4096|0));s[u]=g<<16|u}s.sort();for(let u=0;u<r;u++)c[u]=o(t[(s[u]&65535)*48]);let i=fm(c,n),d=i/48,A=[],m=0;for(let u of E0)A.push(m),m+=d*u.length;let f=new t.constructor(m);for(let u=0;u<d;u++){let h=t[(s[u]&65535)*48];E0.forEach((l,g)=>{for(let p=0;p<l.length;p++)f[A[g]+u*l.length+p]=h+l[p]})}return e.setIndex(new e.index.constructor(f,1)),{split:i,seeds:c,at:A}}function kl(e,{split:o,seeds:n,at:t},r,s,c){let i=fm(n,r)/48,d=c?2:Math.min(2,Math.floor(s)),A=E0[d].length,m=d<2&&i*48===o?Math.floor(i*(s-d)):0;e.setDrawRange(t[d]+m*A,(i-m)*A+(m?m*E0[d+1].length:0))}function dm(e,o){let n=e.index.array,t=n.length/3,r=new Float32Array(t);for(let m=0;m<t;m++)r[m]=o(n[m*3]);let s=4096,c=new Uint32Array(s+1),i=m=>Math.min(s-1,Math.max(0,m*s|0));for(let m=0;m<t;m++)c[i(r[m])+1]++;for(let m=0;m<s;m++)c[m+1]+=c[m];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),A=new Float32Array(t);for(let m=0;m<t;m++){let f=c[i(r[m])]++;d[f*3]=n[m*3],d[f*3+1]=n[m*3+1],d[f*3+2]=n[m*3+2],A[f]=r[m]}return e.setIndex(new Se(d,1)),A}var hm=(e,o)=>{let n=0,t=e.length;for(;n<t;){let r=n+t>>1;e[r]>o?t=r:n=r+1}return n*3},ja=(e,o,n)=>{let t=Math.min(Math.max((n-e)/(o-e),0),1);return t*t*(3-2*t)};function mm({keep:e=.76,mirrorKeep:o=.76,scale:n=1,mirrorScale:t=1,far:r=null}){let s={uLeafKeep:{value:e},uLeafScale:{value:n}},c=null,i=null,d=e,A=n,m=null,f=0;function u(g,p,b=!1){let E=g.geometry.index.count;if(m=b?um(g.geometry,p,e):null,i=m?null:dm(g.geometry,p),c=g,h(d,A),m){let x=null,y=g.geometry;g.onBeforeShadow=()=>{x={...y.drawRange},kl(y,m,d,1,!0)},g.onAfterShadow=()=>{x&&y.setDrawRange(x.start,x.count),x=null}}console.info(`leaf cards: ${E/3} triangles sorted by seed; the main pass draws ${(g.geometry.drawRange.count/E*100).toFixed(0)} %`)}function h(g,p,b=!1){s.uLeafKeep.value=g,s.uLeafScale.value=p,m?kl(c.geometry,m,g,f,b):c&&c.geometry.setDrawRange(0,hm(i,g))}function l(g,p=0){if(f=r?ja(10,17,g)+ja(18,30,g):ja(Math.max(10,.017*p),Math.max(18,.034*p),g)+ja(Math.max(28,.049*p),Math.max(52,.096*p),g),r){let b=ja(r.from,r.to,g);d=e+(r.keep-e)*b,A=Math.min(Math.sqrt(.76/d),n)}return d}return{uniforms:s,attach:u,update:l,main:()=>h(d,A),mirror:()=>h(Math.min(o,d*(o/e)),r?A:t,!0),keep:e}}function pm({near:e=1,far:o=.3,from:n=40,to:t=90}){let r=[];function s(i,d){let A=dm(i.geometry,d);i.geometry.computeBoundingSphere(),r.push({o:i,seeds:A})}function c(i){for(let{o:d,seeds:A}of r){let m=d.geometry.boundingSphere.center.clone().applyMatrix4(d.matrixWorld),f=Math.hypot(i.position.x-m.x,i.position.z-m.z)-d.geometry.boundingSphere.radius*d.getWorldScale(new X).x;d.geometry.setDrawRange(0,hm(A,e+(o-e)*ja(n,t,f)))}}return{attach:s,update:c}}var gm=!1;function Vn(e){gm||(gm=!0,Jt({type:"error",message:e}));let o=document.getElementById("loading");o||(o=document.createElement("div"),o.id="loading",document.body.appendChild(o)),o.style.opacity=1,o.classList.add("failed"),o.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),o.appendChild(n)}function vm(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function xm(e){addEventListener("error",()=>{vm()&&Vn("The island could not load.")}),addEventListener("unhandledrejection",()=>{vm()&&Vn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),Vn("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function ym(e,o=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},o)}var B0=8;function wm({groundY:e,every:o=.2,radius:n=.7,fade:t=1.5}){let r=Array.from({length:B0},()=>new zt(0,0,-1e4,0)),s={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new zt(1,1,-1,-1)}},c=-1e9,i=NaN,d=NaN,A=()=>{for(let f of r)f.set(0,0,-1e4,0);c=-1e9};function m(f,u){if(s.uPartNow.value=u,Math.hypot(f.x-i,f.z-d)>2.5&&A(),i=f.x,d=f.z,f.y-e(f.x,f.z)>2.6)r[0].w=0;else{if(u-c>o&&r[0].w>0&&Math.hypot(f.x-r[1].x,f.z-r[1].y)>.05){for(let l=B0-1;l>1;l--)r[l].copy(r[l-1]);r[1].set(f.x,f.z,u,1),c=u}r[0].set(f.x,f.z,u,1)}let h=s.uPartBox.value;h.set(1e9,1e9,-1e9,-1e9);for(let l of r)l.w>0&&u-l.z<t&&(h.x=Math.min(h.x,l.x-n),h.y=Math.min(h.y,l.y-n),h.z=Math.max(h.z,l.x+n),h.w=Math.max(h.w,l.y+n))}return{uniforms:s,update:m,clear:A,on:s.uPartOn}}var I0=(e=.7,o=1.5)=>`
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
`;var Em=3,Wt=1,Tl={desk:2.2,phone:4},yx=(e,o="desk")=>Math.pow(Tl[o]/Math.max(e,Tl[o]),1.45),Dl=30,wx={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,4],[4.4,3],[5.8,3],[7.6,3],[10.5,2],[16,2]]},Bm={desk:2300,phone:760},Ex=e=>wx[e].map(([o,n],t,r)=>{let s=t?r[t-1][0]:0;return{to:o,pairs:n,from:s,blades:Math.ceil(Bm[e]*yx(s,e))}}),b0=(e,o,n)=>{let t=Math.imul(e,374761393)+Math.imul(o,668265263)+Math.imul(n,1274126177)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},C0=(e,o,n)=>{let t=Math.floor(e),r=Math.floor(o),s=e-t,c=o-r,i=s*s*(3-2*s),d=c*c*(3-2*c),A=(m,f,u)=>m+(f-m)*u;return A(A(b0(t,r,n),b0(t+1,r,n),i),A(b0(t,r+1,n),b0(t+1,r+1,n),i),d)};function Bx(e,o){let n=.42*C0(.23*e+.11*o,.23*o-.11*e,1)+.33*C0(.61*e-.34*o,.61*o+.34*e,2)+.25*C0(.9*e+1.25*o,.9*o-1.25*e,3);return[Math.min(1,Math.max(0,(n-.5)*1.9+.5)),C0(.31*e-.2*o,.31*o+.2*e,4)]}function Im(e,o,n,t=320){let r=new Uint16Array(t*t*4),s=fs.toHalfFloat;for(let i=0,d=0;i<t;i++)for(let A=0;A<t;A++){let m=e.x+(A+.5)/t*e.z,f=e.y+(i+.5)/t*e.w,u=o(m,f);r[d++]=s(u),r[d++]=s(u>-.06?Math.max(-.5,Math.min(1,n(m,f))):-.5);let[h,l]=Bx(m,f);r[d++]=s(h),r[d++]=s(l)}let c=new fa(r,t,t,nn,Ro);return c.magFilter=c.minFilter=on,c.generateMipmaps=!1,c.needsUpdate=!0,c.name="turf-map",c}var Ix=`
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
`,bx=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Cx=[],S0=[],Sx=(e,o)=>e.d-o.d;function Mx(e,o,n,t,r){for(let s=0;s<e.length;s++){let{normal:c,constant:i}=e[s];if(!(c.x*(o+(c.x>0?Wt+.35:-.35))+c.y*(c.y>0?r+.35:t)+c.z*(n+(c.z>0?Wt+.35:-.35))+i>0))return!1}return!0}function Qx(e,o,n,t,r,s){let c=n.at(-1).to,i=Math.floor((e.x-c)/Wt),d=Math.floor((e.x+c)/Wt),A=Math.floor((e.z-c)/Wt),m=Math.floor((e.z+c)/Wt),f=0;for(let u=i;u<=d;u++)for(let h=A;h<=m;h++){let l=u*Wt,g=h*Wt,p=Math.max(l-e.x,0,e.x-l-Wt),b=Math.max(g-e.z,0,e.z-g-Wt);if(p*p+b*b>c*c*1.0001)continue;let E=t(l,g),x=r(l,g);if(x<E)continue;let y=Math.max(E-e.y,0,e.y-x),w=Math.sqrt(p*p+y*y+b*b);if(w>=c||o&&!Mx(o,l,g,E,x))continue;let v=Cx[f]||={x:.5,z:.5,d:.5,level:0},a=0;for(;a<n.length&&!(w<n[a].to);)a++;v.x=l,v.z=g,v.d=w,v.level=a,S0[f++]=v}S0.length=f,S0.sort(Sx);for(let u=0;u<f;u++)s(S0[u]);return f}function bm(e,o,n,t){o.uTurf.value=n;let r=Ex(e),s=new Po,c=new We,i=new Ao,d=new Qe;s.name="fine_turf";let A=new Lt({side:rt,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:ir+kn+Mi+I0()+Ls+Gd+a0+Ix,fragmentShader:bx,uniforms:{...o,uMost:{value:Bm[e]},uReach:{value:r.at(-1).to},uFull:{value:Tl[e]},uPx:{value:.001}}});A.name="fine turf";let m=n.image.width,f=fs.fromHalfFloat,u=new Map,h=(v,a)=>Math.round(v/Wt)*4096+Math.round(a/Wt);{let v=n.image.data;for(let a=0;a<m;a++)for(let B=0;B<m;B++){let C=(a*m+B)*4,I=f(v[C]);if(f(v[C+1])<=0||I<.05)continue;let S=t.x+(B+.5)/m*t.z,R=t.y+(a+.5)/m*t.w,T=h(Math.floor(S/Wt)*Wt,Math.floor(R/Wt)*Wt),z=u.get(T);z?(z[0]=Math.min(z[0],I),z[1]=Math.max(z[1],I)):u.set(T,[I,I])}}let l=(v,a)=>u.get(h(v,a))?.[0]??1,g=(v,a)=>u.get(h(v,a))?.[1]??0,p=r.map((v,a)=>{let B=new Mf,C=r[a+1],I=e==="phone"?v.to+100*v.pairs+(C&&C.pairs<v.pairs?1e3*C.pairs:0):0,S=e==="phone"?1:{3:1.14,4:1.03}[v.pairs]||1,R=[],T=[],z=Math.ceil(Math.PI*((v.to/Wt+1.5)**2-Math.max(0,v.from/Wt-1)**2));for(let D=0;D<v.pairs;D++){let M=D/(v.pairs-1);R.push(M,-S,I,M,S,I),D&&(T.push(D*2-2,D*2-1,D*2),D<v.pairs-1&&T.push(D*2-1,D*2+1,D*2))}B.setAttribute("position",new $e(R,3)),B.setIndex(T);let k=new gf(new Float32Array(z*4),4,!1,v.blades);k.setUsage(gi),B.setAttribute("aSquare",k),B.instanceCount=0;let Q=new _e(B,A);return Q.name="fine_turf",Q.frustumCulled=Q.castShadow=Q.matrixAutoUpdate=!1,Q.raycast=()=>{},Q.renderOrder=-1,Q.layers.set(Em),s.add(Q),{m:Q,g:B,squares:k,most:z,count:0,blades:v.blades}}),b=()=>{for(let v of p)v.m.visible=v.count>0,v.g.instanceCount=v.count*v.blades,v.count&&(v.squares.clearUpdateRanges(),v.squares.addUpdateRange(0,v.count*4),v.squares.needsUpdate=!0)},E=({x:v,z:a,level:B})=>{let C=p[B];if(C.count>=C.most)return;let I=Math.sin(v*12.9898+a*78.233)*43758.5453,S=C.squares.array,R=C.count++*4;S[R]=v,S[R+1]=a,S[R+2]=I-Math.floor(I),S[R+3]=C.blades},x=new Map,y=(v,a)=>{let B=h(v,a),C=x.get(B);return C||x.set(B,C=new ht(new X(v-.35,l(v,a)-.05,a-.35),new X(v+Wt+.35,g(v,a)+.5,a+Wt+.35))),C},w={group:s,levels:r,material:A,on:!0,squares:0,update(v,a){if(s.visible=w.on&&v.position.y<24,!!s.visible){v.layers.enable(Em),v.updateMatrixWorld(),i.setFromProjectionMatrix(c.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse)),a.getDrawingBufferSize(d),A.uniforms.uPx.value=2/(v.projectionMatrix.elements[5]*d.y);for(let B of p)B.count=0;w.squares=Qx(v.position,i.planes,r,l,g,E),b()}},cut(v){if(!(!v||!s.visible)){w.squares=0;for(let a of p){let B=a.squares.array,C=0;for(let I=0;I<a.count;I++){let S=I*4;v.hides(y(B[S],B[S+1]))||(C!==I&&B.copyWithin(C*4,S,S+4),C++)}a.count=C,w.squares+=C}b()}}};return w}var Rx=e=>e!==0&&(e&1)===0,Cm=(e,o)=>e?o?Math.max(2,e&-2):e|1:0,Sm=(e,o,n)=>(e===4||e===6)&&o.length===(e-2)*3&&n.startsWith(o.join()+",");function Mm(e,o,n,t,r,s){if(e.getY(o+n-1)===e.getY(o)&&e.getX(o+n-1)===e.getX(o))return 0;let c=t+Math.min(e.getY(o),e.getY(o+1))*s.y-r;if(!(c>.05&&c<.8))return 0;for(let i=o;i<o+2;i++)e.setY(i,e.getY(i)-(c+.02)/s.y);return c}function Qm(e,o,n,t,r){let s=1/0,c=-1/0;for(let d=o;d<o+n;d++){let A=e.getY(d);A<s&&(s=A),A>c&&(c=A)}let i=t+s*r;return i>.03&&i<1&&(c-s)*r>.02?i+.02:0}function Rm(e,o,n){let t=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<o.length;r++){let s=3*(o[r]+n[r]-2),c=s+3,i=s-6,d=s-3,A=0,m=0;for(let u=0;u<3;u++){let h=e[s+u]+e[c+u]-e[i+u]-e[d+u],l=e[c+u]-e[s+u];A+=h*h/4,m+=l*l}let f=Math.min(.8,.9*Math.sqrt(m)/Math.max(1,Math.sqrt(A)));for(let u=0;u<3;u++){let h=(e[s+u]+e[c+u])/2,l=h+f*(h-(e[i+u]+e[d+u])/2),g=.03*(e[c+u]-e[s+u]);e[s+u]=t(l-g),e[c+u]=t(l+g)}}}var kx=.27,Dx=.23,zl=.22;function km(e,o,n,t){let r=0,s=[0,0,0,0];for(let c=n;c<t;){if(!Rx(o[c*4+3])){c++;continue}let i=c*3;c+=8;let d=0,A=0,m=!1,f=0,u=0,h=0,l=0,g=0,p=0;for(let w=0;w<4;w++){let v=i+w*6,a=e[v+3]-e[v],B=e[v+4]-e[v+1],C=e[v+5]-e[v+2],I=(e[v]+e[v+3])/2,S=(e[v+1]+e[v+4])/2,R=(e[v+2]+e[v+5])/2;s[w]=Math.sqrt(a*a+B*B+C*C),s[w]>A&&(A=s[w]),w&&(d+=Math.sqrt((I-l)**2+(S-g)**2+(R-p)**2),a*f+B*u+C*h<0&&(m=!0)),f=a,u=B,h=C,l=I,g=S,p=R}if(!d||!m&&A<=kx*d&&s[3]<=zl*1.6*A)continue;r++;let b=Math.min(1,Dx*d/A),E=0,x=0,y=0;for(let w=0;w<4;w++){let v=i+w*6,a=(e[v+3]-e[v])*E+(e[v+4]-e[v+1])*x+(e[v+5]-e[v+2])*y<0?-1:1,B=a*.5*b*(w===3&&s[3]>zl*A?zl*A/s[3]:1);for(let C=0;C<3;C++){let I=(e[v+C]+e[v+C+3])/2,S=B*(e[v+C+3]-e[v+C]);e[v+C]=Math.round(I-S),e[v+C+3]=Math.round(I+S)}E=e[v+3]-e[v],x=e[v+4]-e[v+1],y=e[v+5]-e[v+2]}}return r}var Tx=2.823529411764706,zx=2,Lx=130,Ll=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Dm(e,o,n=0,t=65536){let{nb:r,cnt:s,pat:c,root:i,phase:d,pos:A,hf:m,col:f}=e,u=new Uint32Array(r+1),h=new Map,l=new Map;for(let w=0;w<r;w++)u[w+1]=u[w]+s[w];let g=w=>c[w]*16+s[w],p=(w,v)=>(w+512)*1024+v+512,b=w=>[i[w*3]*1,i[w*3+2]*.68];for(let w=0;w<r;w++)if(d[w]<o){let[v,a]=b(w),B=p(Math.floor(v/256),Math.floor(a/256)),C=h.get(B);C||h.set(B,C=[]),C.push(w),C=l.get(g(w)),C||l.set(g(w),C=[]),C.push(w)}let E=new Float32Array(r);for(let w=0;w<r;w++)if(d[w]<o){let v=255;for(let a=u[w];a<u[w+1];a++)v=Math.min(v,m[a*4]);E[w]=v*Tx}let x=(w,v,a)=>{let B=i[w*3+1]*.033,C=Math.floor(v/256),I=Math.floor(a/256),S=0,R=0;for(let T=C-1;T<=C+1;T++)for(let z=I-1;z<=I+1;z++)for(let k of h.get(p(T,z))||[]){if(E[k]>600)continue;let Q=i[k*3]*1-v,D=i[k*3+2]*.68-a,M=1/(Q*Q+D*D+900);S+=M*(i[k*3+1]*.033-E[k]),R+=M}return R?B-S/R:0},y=0;for(let w=0;w<r;w++){if(d[w]<o||d[w]>=t)continue;let[v,a]=b(w),B=Ll(n+w),C=Ll(n+w+1540483477),I=B*6.283185307179586,S=380+380*C,R=v+S*Math.cos(I),T=a+S*Math.sin(I),z=g(w),k=-1,Q=1/0,D=Math.floor(R/256),M=Math.floor(T/256),L=x(w,v,a);if(L>Lx)continue;for(let Z=0;Z<=3&&(Z-1)*256<Q;Z++)for(let oe=D-Z;oe<=D+Z;oe++)for(let ie=M-Z;ie<=M+Z;ie++)if(Math.max(Math.abs(oe-D),Math.abs(ie-M))===Z)for(let ee of h.get(p(oe,ie))||[]){if(g(ee)!==z)continue;let O=Math.hypot(i[ee*3]*1-R,i[ee*3+2]*.68-T)+zx*Math.abs(E[ee]-L);O<Q&&(Q=O,k=ee)}if(k<0){let Z=l.get(z);if(!Z)continue;k=Z[Math.floor(C*Z.length)]}let N=(Ll(n+w+461845907)-.5)*.9,W=Math.cos(N),$=Math.sin(N),J=u[w]*4,re=u[k]*4,q=s[w]*4;for(let Z=0;Z<q;Z+=4){let oe=A[re+Z],ie=A[re+Z+2];A[J+Z]=Math.round(W*oe+$*ie),A[J+Z+1]=A[re+Z+1],A[J+Z+2]=Math.round(W*ie-$*oe),m[J+Z]=m[re+Z],f[J+Z]=f[re+Z],f[J+Z+1]=f[re+Z+1],f[J+Z+2]=f[re+Z+2]}y++}return y}var Hl="ISOLA_meadow_codec",_x=843271497,Fl=11,M0=1<<Fl,Tm=1<<23,Q0=64,Nl=Q0+88,Fx=0,Nx=1,Hx=11,Gx=12,Px=13,Ox=14,Wx=24,Fm=32,Nm=Fm+128,Hm=Nm+64,Gm=Hm+48,zm=Gm+8;var Lm=e=>e>>>1^-(e&1),Ux=255/720,Pm=8192,Gl=32768,qx=e=>{let o=Math.imul(e^e>>>16^1013904242,73244475);return o=Math.imul(o^o>>>15,739982445),o^=o>>>14,(o>>>8)%65535};function R0(e,o,n){e[o]=n-.5,e[o+1]=n+.5}function D0(e,o,n,t){return Math.round((n-(e[o]+e[o+1])*.5)*t)}function k0(e,o,n,t,r){let s=D0(e,o,n,r),c=n-.5-s*t,i=n+.5-s*t,d=c>e[o]?c:e[o],A=i<e[o+1]?i:e[o+1];return d<A?(e[o]=d,e[o+1]=A,!0):(e[o]=c,e[o+1]=i,!1)}var Vx=(e,o)=>e>>o&1&&e>>o+1===0;function _l(e,o,n,t,r,s,c){let i=new Float64Array(2),d=!1;for(let A=0;A<n;A++){if(Vx(c,A))continue;if(!d){R0(i,0,e[(o+A)*4+t]),d=!0;continue}let m=e[(o+A)*4+t],f=D0(i,0,m,s),u=Math.round(f*r+i[0]),h=Math.round(f*r+i[1]);if(m!==u&&(m!==h||h===u)||!k0(i,0,m,r,s))return 0}return 1}function Kx(e,o,n){let t=255;for(let s=0;s<n;s++)e[(o+s)*4]<t&&(t=e[(o+s)*4]);let r=0;for(let s=0;s<n;s++)e[(o+s)*4]===t&&(r|=1<<s);return r}function Yx(e,o,n,t){let{nb:r,cnt:s,pat:c,root:i}=n,d=0,A=0,m=0;for(let u=0;u<r;u++){let h=s[u]=e.res(Fx,8,s[u]);c[u]=e.res(Nx+(h<9?h:9),0,c[u]),d=i[u*3]=e.res(Hx,d,i[u*3]),A=i[u*3+1]=e.res(Gx,A,i[u*3+1]),m=i[u*3+2]=e.res(Px,m,i[u*3+2])}let f=new Uint32Array(r+1);for(let u=0;u<r;u++)f[u+1]=f[u]+s[u];_m(e,n,t,f,!0),o&&_m(o,n,t,f,!1)}function _m(e,o,n,t,r){let{nb:s,cnt:c,pat:i,phase:d,pos:A,hf:m,col:f}=o,u=e.enc,h=n.w,l=n.cw,g=n.cs,p=[n.step[0],n.step[2],n.step[1]],b=p.map(I=>1/I),E=new Float64Array(24),x=new Float64Array(32),y=new Float64Array(6),w=new Float64Array(3),v=[];for(let I of Object.keys(h)){let S=new Float64Array(256);h[I].forEach((R,T)=>{R&&R.forEach((z,k)=>z.forEach((Q,D)=>{S[(T*4+k)*8+D]=Q}))}),v[I]=S}let a=128,B=128,C=128;for(let I=0;I<s;I++){if(d[I]<Pm!==r)continue;let S=t[I],R=c[I],T=i[I],z=T===0&&R===8?0:1,k=v[T],Q=l[T],D=e.res(Ox+(R<9?R:9),3,u?Kx(m,S,R):0),M=e.res(Wx+z,5,u?_l(A,S,R,0,p[0],b[0],D)|_l(A,S,R,1,p[1],b[1],D)<<1|_l(A,S,R,2,p[2],b[2],D)<<2:0),L=0,N=0,W=0,$=!1;for(let q=0;q<R;q++){let Z=(S+q)*4,oe=D>>q&1,ie=oe&&D>>q+1===0,ee=Fm+(z*8+(q<7?q:7))*8;if(ie)A[Z]=e.res(ee+6,-L,A[Z]),A[Z+2]=e.res(ee+6,-W,A[Z+2]),A[Z+1]=e.res(ee+6,-N,A[Z+1]);else{if(q===0)w[0]=0,w[1]=0,w[2]=0;else if(k){let V=E[0],P=E[1],F=E[2],_=q*32;for(let U=1;U<q;U++){let ne=x[U*4],se=x[U*4+1],te=x[U*4+2],ce=k[_+U-1],le=k[_+8+U-1];V+=ce*ne-le*te,F+=ce*te+le*ne,P+=k[_+16+U-1]*se+k[_+24+U-1]*x[U*4+3]}w[0]=V,w[1]=P,w[2]=F}else w[0]=E[(q-1)*3],w[1]=E[(q-1)*3+1],w[2]=E[(q-1)*3+2];for(let V=0;V<3;V++){let P=Z+V;if($&&M>>V&1){let F=p[V],_=e.res(ee+3+V,D0(y,V*2,w[V],b[V]),u?D0(y,V*2,A[P],b[V]):0),U=_*F+y[V*2],ne=_*F+y[V*2+1],se=Math.round(U),te=Math.round(ne);if(se===te)A[P]=se;else{let ce=(se+.5-U)/(ne-U),le=ce<0?0:ce>=1?7:Math.floor(ce*8);A[P]=se+e.res(Gm+le,0,A[P]-se)}}else A[P]=e.res(ee+V,Math.round(w[V]),A[P])}}let O=A[Z],Y=A[Z+1],G=A[Z+2];if(E[q*3]=O,E[q*3+1]=Y,E[q*3+2]=G,q){let V=O-E[0],P=G-E[2];x[q*4]=V,x[q*4+1]=Y-E[1],x[q*4+2]=P,x[q*4+3]=Math.sqrt(V*V+P*P)}oe&&(L+=O,N+=Y,W+=G),!ie&&($?(M&1&&k0(y,0,O,p[0],b[0]),M&2&&k0(y,2,Y,p[1],b[1]),M&4&&k0(y,4,G,p[2],b[2])):(R0(y,0,O),R0(y,2,Y),R0(y,4,G),$=!0))}let J=-1;for(let q=0;q<R;q++){let Z=(S+q)*4,oe=D>>q&1,ie=Nm+(z*8+(q<7?q:7))*4,ee;if(oe&&J>=0)ee=e.res(ie,J,m[Z]);else{let O=-1,Y=-1;for(let V=q-1;V>=0;V--){let P=m[(S+V)*4];if(P>0&&P<255){O=V;break}Y<0&&(Y=V)}let G=O>=0?1:2;if(O<0&&(O=Y),O>=0){let V=Math.round(m[(S+O)*4]+Ux*(E[q*3+1]-E[O*3+1]));V=V<0?0:V>255?255:V,ee=e.res(ie+G,V,m[Z])}else ee=e.res(ie+3,0,m[Z])}m[Z]=ee,oe&&J<0&&(J=ee)}let re=S*4;for(let q=0;q<R;q++){let Z=(S+q)*4,oe=z*8+(q<7?q:7),ie=Hm+oe*3,ee=Q&&Q[q],O,Y,G;if(q===0)O=B,Y=a,G=C;else if(ee){let ne=f[re],se=f[re+1],te=f[re+2],ce=ee[0],le=ee[1],pe=ee[2];Y=ne+ce[q-1],O=se+le[q-1],G=te+pe[q-1];for(let ge=1;ge<q;ge++){let ve=re+ge*4;Y+=ce[ge-1]*(f[ve]-ne),O+=le[ge-1]*(f[ve+1]-se),G+=pe[ge-1]*(f[ve+2]-te)}}else Y=f[Z-4],O=f[Z-3],G=f[Z-2];let V=e.res(ie+1,Math.round(O),f[Z+1]),P=V-O,F=g[oe],_=e.res(ie,Math.round(Y+F[0]*P),f[Z]),U=e.res(ie+2,Math.round(G+F[1]*P),f[Z+2]);f[Z]=_,f[Z+1]=V,f[Z+2]=U,q===0&&(a=_,B=V,C=U)}}}function Om(e){let o=0,n=()=>{let c=0,i=0,d;do d=e[o++],c+=(d&127)*2**i,i+=7;while(d&128);return c},t=new Uint32Array(zm*Nl),r=new Uint8Array(zm*M0),s=n();for(let c=0;c<s;c++){let i=n(),d=n(),A=0,m=0;for(let f=0;f<d;f++){A+=n();let u=n();t[i*Nl+A]=u|m<<16,r.fill(A,i*M0+m,i*M0+m+u),m+=u}}return{fc:t,lut:r}}var T0=class{constructor(o,n,t){this.enc=!1,this.fc=o.fc,this.lut=o.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=t,this.bp=0,this.acc=0,this.nacc=0}raw(o){for(;this.nacc<o;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<o)-1;return this.acc>>>=o,this.nacc-=o,n}res(o,n){let t=this.x,r=t&M0-1,s=this.lut[o<<Fl|r],c=this.fc[o*Nl+s];if(t=(c&65535)*(t>>>Fl)+r-(c>>>16),t<Tm){let A=this.buf;do t=(t<<8|A[this.p++])>>>0;while(t<Tm)}if(this.x=t,s<Q0)return n+Lm(s);let i=s-Q0,d=i>>2;return n+Lm(((4|i&3)<<d|this.raw(d))+Q0-4)}};function Wm(e){let o=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(o.buffer,o.byteOffset,o.byteLength);if(n.getUint32(0,!0)!==_x)throw new Error("meadow codec: not a packed meadow (or an older one)");let t=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(o.subarray(8,8+t)));return r.body=8+t,r}function jx(e,o){return{nb:e,nv:o,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(o*4),hf:new Uint8Array(o*4),col:new Uint8Array(o*4)}}function Um(e,o,n,t,r,s=!1){let c=jx(n.nb,n.nv);for(let i=0;i<n.nb;i++)c.phase[i]=qx(n.b0+i);return Yx(new T0(e,t.rans,t.bits),r?new T0(e,r.rans,r.bits):null,c,o),s&&!r&&Dm(c,Pm,n.b0,s===!0?65536:s),Jx(c)}var qm={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Jx(e){let{nb:o}=e,n=new Int16Array(o*4),t=new Uint16Array(o*2),r=new Uint8Array(o*4),s=new Uint8Array(o*4);for(let c=0;c<o;c++)n[c*4]=e.root[c*3],n[c*4+1]=e.root[c*3+1],n[c*4+2]=e.root[c*3+2],t[c*2]=e.phase[c],r[c*4]=e.cnt[c],s[c*4]=e.pat[c];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:t.buffer,count:r.buffer,pattern:s.buffer}}function Pl(e,o,n,t){let r=o instanceof Uint8Array?o:new Uint8Array(o),s=e.body+e.tablesLength+t.a,c={rans:r.subarray(s,s+t.aRans),bits:r.subarray(s+t.aRans,s+t.aRans+t.aBits)},i=null;if(n){let d=n instanceof Uint8Array?n:new Uint8Array(n);i={rans:d.subarray(t.b,t.b+t.bRans),bits:d.subarray(t.b+t.bRans,t.b+t.bRans+t.bBits)}}return{a:c,b:i}}function Ol(e,o){return(o instanceof Uint8Array?o:new Uint8Array(o)).subarray(e.body,e.body+e.tablesLength)}function Xx(e){let o={},n=[];for(let[t,[r,s,c]]of Object.entries(qm)){let i=r*s,d=c==="b",A=new Uint8Array((d?e.nb:e.nv)*i);n.push({name:t,dst:A,stride:i,blade:d}),o[t]=A.buffer}return{views:o,put(t,r){let s=e.segments[t];for(let{name:c,dst:i,stride:d,blade:A}of n)i.set(new Uint8Array(r[c]),(A?s.b0:s.v0)*d)}}}var Vm=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function $x(e,o,{workerUrl:n,workers:t=4,twins:r=!1}={}){let s=Wm(e),c=s.segments,i=Math.min(c.length,t),d=Xx(s),A=async()=>{let f=Om(Ol(s,e));for(let[u,h]of c.entries()){await new Promise(p=>setTimeout(p,0));let{a:l,b:g}=Pl(s,e,o,h);d.put(u,Um(f,s.params,h,l,g,r))}return{header:s,views:d.views}};if(!n||i<1||typeof Worker>"u")return A();let m=[];try{await new Promise((f,u)=>{let h=0,l=0,g=p=>{if(h>=c.length)return;let b=h++,{a:E,b:x}=Pl(s,e,o,c[b]),y={i:b,seg:c[b],params:s.params,twins:r,a:Vm(E),b:Vm(x)};p.tables||(y.tables=Ol(s,e).slice(),p.tables=!0),p.postMessage(y,[y.a.rans.buffer,y.a.bits.buffer,...y.b?[y.b.rans.buffer,y.b.bits.buffer]:[],...y.tables?[y.tables.buffer]:[]])};for(let p=0;p<i;p++){let b=new Worker(n,{type:"module"});b.onmessage=({data:E})=>{if(E.error){u(new Error("meadow worker: "+E.error));return}try{d.put(E.i,E.views)}catch(x){u(x);return}++l===c.length?f():g(b)},b.onerror=E=>u(E.error||new Error("meadow worker: "+(E.message||"failed to start"))),m.push(b),g(b)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),A()}finally{for(let f of m)f.terminate()}return{header:s,views:d.views}}var z0=class{constructor(o,n){this.name=Hl,this.parser=o,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(o){let n=this.parser.json.bufferViews[o].extensions?.[Hl];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(t=>{let r=performance.now();return $x(t,this.opts.rest,this.opts).then(s=>(this.ms=performance.now()-r,s))})),this.decoded.then(t=>t.views[n.stream])):null}};async function Km(e,o,n,t){let r=new Uint32Array(e.count+1),s=new Uint16Array(e.count),c=0;for(let i=0;i<e.count;i++){i&&!(i&16383)&&await t();let d=e.getX(i);r[i+1]=r[i]+d,s[i]=Math.round(o.getX(i)*65535),(!n||s[i]<32768||s[i]===65535)&&(c+=d)}return{fileStart:r,bph:s,capacity:c}}async function Ym(e,o,n,t,r=!1){let s=e.position,c=e.color,i=e._height4;if(Object.keys(e).length!==3||!s?.normalized||!c?.normalized||!i?.normalized||s.itemSize!==3||c.itemSize!==3||i.itemSize!==4||s.data?.stride!==4||c.data?.stride!==4||s.offset||c.offset||i.isInterleavedBufferAttribute||s.count!==c.count||s.count!==i.count||!(s.array instanceof Int16Array&&c.array instanceof Uint8Array&&i.array instanceof Uint8Array))return null;let d=s.array,A=c.array,m=i.array,f=o.length-1,u=o[f],h=r||u===s.count,l=h?d:new Int16Array(3*u),g=h?A:new Uint8Array(4*u);function p(b,E){let x=3*o[b],y=4*o[b];for(let w=b;w<E;w++){let v=4*o[w+1];for(let a=4*n[w];y<v;a+=4)l[x++]=d[a],l[x++]=d[a+1],l[x++]=d[a+2],g[y++]=A[a],g[y++]=A[a+1],g[y++]=A[a+2],g[y++]=m[a]}}for(let b=0;b<f;b+=8192)b&&await t(),p(b,Math.min(b+8192,f));return{position:new Se(l.subarray(0,3*u),3,!0),paint(b,E,x){let y=new pf(g.subarray(4*E,4*x),4);b.setAttribute("color",new ds(y,3,0,!0)),b.setAttribute("_height4",new ds(y,1,3,!0))}}}var Zx=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let o=this.workerCreator();o.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=o}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,o){let n=this.workersResolve[e];if(n&&n(o),this.queue.length){let{resolve:t,msg:r,transfer:s}=this.queue.shift();this.workersResolve[e]=t,this.workers[e].postMessage(r,s)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,o){return new Promise(n=>{let t=this._getIdleWorker();t!==-1?(this._initWorker(t),this.workerStatus|=1<<t,this.workersResolve[t]=n,this.workers[t].postMessage(e,o)):this.queue.push({resolve:n,msg:e,transfer:o})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},e5=0,jm=2,t5=1,Jm=2,o5=0,n5=1,r5=10,a5=0,Zm=9,ep=15,tp=16,op=22,np=37,rp=43,ap=76,sp=83,ip=97,cp=100,lp=103,Ap=109,fp=165,up=166,s5=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},Xs=class{constructor(e,o,n,t){this._dataView=new DataView(e.buffer,e.byteOffset+o,n),this._littleEndian=t,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,o=0){let n=this._offset,t=0;for(;this._dataView.getUint8(this._offset)!==o&&t<e;)t++,this._offset++;return t<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,t)}},m6=new Uint8Array([0]),po=[171,75,84,88,32,50,48,187,13,10,26,10];function Xm(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function i5(e){let o=new Uint8Array(e.buffer,e.byteOffset,po.length);if(o[0]!==po[0]||o[1]!==po[1]||o[2]!==po[2]||o[3]!==po[3]||o[4]!==po[4]||o[5]!==po[5]||o[6]!==po[6]||o[7]!==po[7]||o[8]!==po[8]||o[9]!==po[9]||o[10]!==po[10]||o[11]!==po[11])throw new Error("Missing KTX 2.0 identifier.");let n=new s5,t=17*Uint32Array.BYTES_PER_ELEMENT,r=new Xs(e,po.length,t,!0);n.vkFormat=r._nextUint32(),n.typeSize=r._nextUint32(),n.pixelWidth=r._nextUint32(),n.pixelHeight=r._nextUint32(),n.pixelDepth=r._nextUint32(),n.layerCount=r._nextUint32(),n.faceCount=r._nextUint32();let s=r._nextUint32();n.supercompressionScheme=r._nextUint32();let c=r._nextUint32(),i=r._nextUint32(),d=r._nextUint32(),A=r._nextUint32(),m=r._nextUint64(),f=r._nextUint64(),u=new Xs(e,po.length+t,3*s*8,!0);for(let D=0;D<s;D++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+u._nextUint64(),u._nextUint64()),uncompressedByteLength:u._nextUint64()});let h=new Xs(e,c,i,!0),l={vendorId:h._skip(4)._nextUint16(),descriptorType:h._nextUint16(),versionNumber:h._nextUint16(),descriptorBlockSize:h._nextUint16(),colorModel:h._nextUint8(),colorPrimaries:h._nextUint8(),transferFunction:h._nextUint8(),flags:h._nextUint8(),texelBlockDimension:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],bytesPlane:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],samples:[]},g=(l.descriptorBlockSize/4-6)/4;for(let D=0;D<g;D++){let M={bitOffset:h._nextUint16(),bitLength:h._nextUint8(),channelType:h._nextUint8(),samplePosition:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&M.channelType?(M.sampleLower=h._nextInt32(),M.sampleUpper=h._nextInt32()):(M.sampleLower=h._nextUint32(),M.sampleUpper=h._nextUint32()),l.samples[D]=M}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(l);let p=new Xs(e,d,A,!0);for(;p._offset<A;){let D=p._nextUint32(),M=p._scan(D),L=Xm(M),N=p._scan(D-M.byteLength);n.keyValue[L]=L.match(/^ktx/i)?Xm(N):N,p._offset%4&&p._skip(4-p._offset%4)}if(f<=0)return n;let b=new Xs(e,m,f,!0),E=b._nextUint16(),x=b._nextUint16(),y=b._nextUint32(),w=b._nextUint32(),v=b._nextUint32(),a=b._nextUint32(),B=[];for(let D=0;D<s;D++)B.push({imageFlags:b._nextUint32(),rgbSliceByteOffset:b._nextUint32(),rgbSliceByteLength:b._nextUint32(),alphaSliceByteOffset:b._nextUint32(),alphaSliceByteLength:b._nextUint32()});let C=m+b._offset,I=C+y,S=I+w,R=S+v,T=new Uint8Array(e.buffer,e.byteOffset+C,y),z=new Uint8Array(e.buffer,e.byteOffset+I,w),k=new Uint8Array(e.buffer,e.byteOffset+S,v),Q=new Uint8Array(e.buffer,e.byteOffset+R,a);return n.globalData={endpointCount:E,selectorCount:x,imageDescs:B,endpointsData:T,selectorsData:z,tablesData:k,extendedData:Q},n}var Wl,Kn,Jl,Ul={env:{emscripten_notify_memory_growth:function(e){Jl=new Uint8Array(Kn.exports.memory.buffer)}}},c5=class{init(){return Wl||(Wl=typeof fetch<"u"?fetch("data:application/wasm;base64,"+$m).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,Ul)).then(this._init):WebAssembly.instantiate(Buffer.from($m,"base64"),Ul).then(this._init),Wl)}_init(e){Kn=e.instance,Ul.env.emscripten_notify_memory_growth(0)}decode(e,o=0){if(!Kn)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,t=Kn.exports.malloc(n);Jl.set(e,t),o=o||Number(Kn.exports.ZSTD_findDecompressedSize(t,n));let r=Kn.exports.malloc(o),s=Kn.exports.ZSTD_decompress(r,o,t,n),c=Jl.slice(r,r+s);return Kn.exports.free(t),Kn.exports.free(r),c}},$m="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",ql=new WeakMap,Vl=0,Kl,Vr=class $s extends If{constructor(o){super(o),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Zx,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(o){return this.transcoderPath=o,this}setWorkerLimit(o){return this.workerPool.setWorkerLimit(o),this}async detectSupportAsync(o){return this.workerConfig={astcSupported:await o.hasFeatureAsync("texture-compression-astc"),etc1Supported:await o.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await o.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await o.hasFeatureAsync("texture-compression-bc"),bptcSupported:await o.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await o.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(o){return o.isWebGPURenderer===!0?this.workerConfig={astcSupported:o.hasFeature("texture-compression-astc"),etc1Supported:o.hasFeature("texture-compression-etc1"),etc2Supported:o.hasFeature("texture-compression-etc2"),dxtSupported:o.hasFeature("texture-compression-bc"),bptcSupported:o.hasFeature("texture-compression-bptc"),pvrtcSupported:o.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:o.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:o.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:o.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:o.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:o.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:o.extensions.has("WEBGL_compressed_texture_pvrtc")||o.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let o=new Ii(this.manager);o.setPath(this.transcoderPath),o.setWithCredentials(this.withCredentials);let n=o.loadAsync("basis_transcoder.js"),t=new Ii(this.manager);t.setPath(this.transcoderPath),t.setResponseType("arraybuffer"),t.setWithCredentials(this.withCredentials);let r=t.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,r]).then(([s,c])=>{let i=$s.BasisWorker.toString(),d=["/* constants */","let _EngineFormat = "+JSON.stringify($s.EngineFormat),"let _TranscoderFormat = "+JSON.stringify($s.TranscoderFormat),"let _BasisFormat = "+JSON.stringify($s.BasisFormat),"/* basis_transcoder.js */",s,"/* worker */",i.substring(i.indexOf("{")+1,i.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([d])),this.transcoderBinary=c,this.workerPool.setWorkerCreator(()=>{let A=new Worker(this.workerSourceURL),m=this.transcoderBinary.slice(0);return A.postMessage({type:"init",config:this.workerConfig,transcoderBinary:m},[m]),A})}),Vl>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Vl++}return this.transcoderPending}load(o,n,t,r){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let s=new Ii(this.manager);s.setResponseType("arraybuffer"),s.setWithCredentials(this.withCredentials),s.load(o,c=>{if(ql.has(c))return ql.get(c).promise.then(n).catch(r);this._createTexture(c).then(i=>n?n(i):null).catch(r)},t,r)}_createTextureFrom(o,n){let{faces:t,width:r,height:s,format:c,type:i,error:d,dfdFlags:A}=o;if(i==="error")return Promise.reject(d);let m;if(n.faceCount===6)m=new Ef(t,c,Bo);else{let f=t[0].mipmaps;m=n.layerCount>1?new wf(f,r,s,n.layerCount,c,Bo):new dc(f,r,s,c,Bo)}return m.minFilter=t[0].mipmaps.length===1?on:pi,m.magFilter=on,m.generateMipmaps=!1,m.needsUpdate=!0,m.colorSpace=dp(n),m.premultiplyAlpha=!!(A&t5),m}async _createTexture(o,n={}){let t=i5(new Uint8Array(o));if(t.vkFormat!==a5)return A5(t);let r=n,s=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:o,taskConfig:r},[o])).then(c=>this._createTextureFrom(c.data,t));return ql.set(o,{promise:s}),s}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Vl--,this}};Vr.BasisFormat={ETC1S:0,UASTC_4x4:1};Vr.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};Vr.EngineFormat={RGBAFormat:nn,RGBA_ASTC_4x4_Format:nf,RGBA_BPTC_Format:rf,RGBA_ETC2_EAC_Format:of,RGBA_PVRTC_4BPPV1_Format:ZA,RGBA_S3TC_DXT5_Format:XA,RGB_ETC1_Format:ef,RGB_ETC2_Format:tf,RGB_PVRTC_4BPPV1_Format:$A,RGBA_S3TC_DXT1_Format:JA};Vr.BasisWorker=function(){let e,o,n,t=_EngineFormat,r=_TranscoderFormat,s=_BasisFormat;self.addEventListener("message",function(l){let g=l.data;switch(g.type){case"init":e=g.config,c(g.transcoderBinary);break;case"transcode":o.then(()=>{try{let{faces:p,buffers:b,width:E,height:x,hasAlpha:y,format:w,dfdFlags:v}=i(g.buffer);self.postMessage({type:"transcode",id:g.id,faces:p,width:E,height:x,hasAlpha:y,format:w,dfdFlags:v},b)}catch(p){console.error(p),self.postMessage({type:"error",id:g.id,error:p.message})}});break}});function c(l){o=new Promise(g=>{n={wasmBinary:l,onRuntimeInitialized:g},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function i(l){let g=new n.KTX2File(new Uint8Array(l));function p(){g.close(),g.delete()}if(!g.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let b=g.isUASTC()?s.UASTC_4x4:s.ETC1S,E=g.getWidth(),x=g.getHeight(),y=g.getLayers()||1,w=g.getLevels(),v=g.getFaces(),a=g.getHasAlpha(),B=g.getDFDFlags(),{transcoderFormat:C,engineFormat:I}=f(b,E,x,a);if(!E||!x||!w)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let S=[],R=[];for(let T=0;T<v;T++){let z=[];for(let k=0;k<w;k++){let Q=[],D,M;for(let N=0;N<y;N++){let W=g.getImageLevelInfo(k,N,T);T===0&&k===0&&N===0&&(W.origWidth%4!==0||W.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),w>1?(D=W.origWidth,M=W.origHeight):(D=W.width,M=W.height);let $=new Uint8Array(g.getImageTranscodedSizeInBytes(k,N,0,C));if(!g.transcodeImage($,k,N,T,C,0,-1,-1))throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");Q.push($)}let L=h(Q);z.push({data:L,width:D,height:M}),R.push(L.buffer)}S.push({mipmaps:z,width:E,height:x,format:I})}return p(),{faces:S,buffers:R,width:E,height:x,hasAlpha:a,format:I,dfdFlags:B}}let d=[{if:"astcSupported",basisFormat:[s.UASTC_4x4],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[t.RGBA_ASTC_4x4_Format,t.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[s.ETC1S,s.UASTC_4x4],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[t.RGBA_BPTC_Format,t.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[s.ETC1S,s.UASTC_4x4],transcoderFormat:[r.BC1,r.BC3],engineFormat:[t.RGBA_S3TC_DXT1_Format,t.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[s.ETC1S,s.UASTC_4x4],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[t.RGB_ETC2_Format,t.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[s.ETC1S,s.UASTC_4x4],transcoderFormat:[r.ETC1],engineFormat:[t.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[s.ETC1S,s.UASTC_4x4],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[t.RGB_PVRTC_4BPPV1_Format,t.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],A=d.sort(function(l,g){return l.priorityETC1S-g.priorityETC1S}),m=d.sort(function(l,g){return l.priorityUASTC-g.priorityUASTC});function f(l,g,p,b){let E,x,y=l===s.ETC1S?A:m;for(let w=0;w<y.length;w++){let v=y[w];if(e[v.if]&&v.basisFormat.includes(l)&&!(b&&v.transcoderFormat.length<2)&&!(v.needsPowerOfTwo&&!(u(g)&&u(p))))return E=v.transcoderFormat[b?1:0],x=v.engineFormat[b?1:0],{transcoderFormat:E,engineFormat:x}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),E=r.RGBA32,x=t.RGBAFormat,{transcoderFormat:E,engineFormat:x}}function u(l){return l<=2?!0:(l&l-1)===0&&l!==0}function h(l){if(l.length===1)return l[0];let g=0;for(let E=0;E<l.length;E++){let x=l[E];g+=x.byteLength}let p=new Uint8Array(g),b=0;for(let E=0;E<l.length;E++){let x=l[E];p.set(x,b),b+=x.byteLength}return p}};var l5=new Set([nn,ia,sa]),Yl={[Ap]:nn,[ip]:nn,[np]:nn,[rp]:nn,[lp]:ia,[sp]:ia,[tp]:ia,[op]:ia,[cp]:sa,[ap]:sa,[ep]:sa,[Zm]:sa,[up]:Ac,[fp]:Ac},jl={[Ap]:ls,[ip]:Ro,[np]:Bo,[rp]:Bo,[lp]:ls,[sp]:Ro,[tp]:Bo,[op]:Bo,[cp]:ls,[ap]:Ro,[ep]:Bo,[Zm]:Bo,[up]:Bo,[fp]:Bo};async function A5(e){let{vkFormat:o}=e;if(Yl[o]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===jm&&(Kl||(Kl=new Promise(async s=>{let c=new c5;await c.init(),s(c)})),n=await Kl);let t=[];for(let s=0;s<e.levels.length;s++){let c=Math.max(1,e.pixelWidth>>s),i=Math.max(1,e.pixelHeight>>s),d=e.pixelDepth?Math.max(1,e.pixelDepth>>s):0,A=e.levels[s],m;if(e.supercompressionScheme===e5)m=A.levelData;else if(e.supercompressionScheme===jm)m=n.decode(A.levelData,A.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;jl[o]===ls?f=new Float32Array(m.buffer,m.byteOffset,m.byteLength/Float32Array.BYTES_PER_ELEMENT):jl[o]===Ro?f=new Uint16Array(m.buffer,m.byteOffset,m.byteLength/Uint16Array.BYTES_PER_ELEMENT):f=m,t.push({data:f,width:c,height:i,depth:d})}let r;if(l5.has(Yl[o]))r=e.pixelDepth===0?new fa(t[0].data,e.pixelWidth,e.pixelHeight):new Af(t[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");r=new dc(t,e.pixelWidth,e.pixelHeight)}return r.mipmaps=t,r.type=jl[o],r.format=Yl[o],r.colorSpace=dp(e),r.needsUpdate=!0,Promise.resolve(r)}function dp(e){let o=e.dataFormatDescriptor[0];return o.colorPrimaries===n5?o.transferFunction===Jm?Io:af:o.colorPrimaries===r5?o.transferFunction===Jm?sf:cf:o.colorPrimaries===o5?fc:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${o.colorPrimaries}"`),fc)}var Br=e=>+(e/1048576).toFixed(1),L0="isola-visit";function hp(e){let o=e.isInterleavedBufferAttribute?e.data:e;return o.array?o.array.BYTES_PER_ELEMENT:o.userData&&o.userData.bpe||(e.normalized?2:4)}function f5(e){let o=new Set,n=0,t={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let s=r.geometry,c=0;for(let d of Object.values(s.attributes)){let A=d.isInterleavedBufferAttribute?d.data:d;o.has(A)||(o.add(A),c+=(d.isInterleavedBufferAttribute?A.stride*A.count:d.count*d.itemSize)*hp(d))}s.index&&!o.has(s.index)&&(o.add(s.index),c+=s.index.count*hp(s.index)),n+=c;let i=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";t[i]=(t[i]||0)+c}),{bytes:n,by:t}}function u5(e,o=[]){let n=new Set,t=0,r=[],s=c=>{if(!c||!c.isTexture||c.isRenderTargetTexture||n.has(c)||!c.image)return;n.add(c);let i=c.image,d=i.width||0,A=i.height||0;if(!d||!A)return;let m=d*A*(c.isCompressedTexture?1:4)*(c.generateMipmaps||c.isCompressedTexture&&c.mipmaps&&c.mipmaps.length>1?4/3:1);t+=m,r.push({name:c.name||(i.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:A,mb:Br(m)})};e.traverse(c=>{let i=c.material?[].concat(c.material):[];for(let d of i){for(let A of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])s(d[A]);if(d.uniforms)for(let A of Object.values(d.uniforms))s(A&&A.value)}});for(let c of o)s(c);return r.sort((c,i)=>i.mb-c.mb),{bytes:t,list:r}}function mp(e){let{renderer:o,scene:n}=e,t=[],r=!1,s=null;try{let m=localStorage.getItem(L0);(m==="loading"||m==="ready")&&(s="died while "+m),localStorage.setItem(L0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(L0,"left")}catch{}});let c=null,i=-1e9,d=(m=!0)=>{let f=performance.now();(m||!c||f-i>1e4)&&(c={geo:f5(n),tex:u5(n,e.extraTextures||[])},i=f);let{geo:u,tex:h}=c,l=(e.targets?e.targets():[]).map(v=>({...v,mb:Br(v.w*v.h*v.bpp)})),g=+l.reduce((v,a)=>v+a.mb,0).toFixed(1),p=t.slice().sort((v,a)=>v-a),b=p.length?{median:+p[p.length>>1].toFixed(1),p90:+p[Math.floor(p.length*.9)].toFixed(1),n:p.length}:null,E=performance.memory?Br(performance.memory.usedJSHeapSize):null,x=e.load?e.load():{},y=v=>x[v]===void 0?null:Math.round(x[v]-x.t0),w=o.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+o.getPixelRatio().toFixed(2),canvas:[w.width,w.height],css:[innerWidth,innerHeight],geometryMB:Br(u.bytes),geometryBy:Object.fromEntries(Object.entries(u.by).sort((v,a)=>a[1]-v[1]).slice(0,12).map(([v,a])=>[v,Br(a)])),texturesMB:Br(h.bytes),textures:h.list.slice(0,12),targetsMB:g,targets:l,totalMB:+(Br(u.bytes)+Br(h.bytes)+g+(E||0)).toFixed(0),heapMB:E,frame:b,programs:(o.info.programs||[]).length,load:{fetched:y("fetched"),parsed:y("parsed"),meadow:y("meadow"),visited:y("visited"),ready:y("ready"),meadowFetched:y("meadowFetched"),meadowReady:y("meadowReady")},ready:r,lastVisit:s}};window.STATS=()=>d(!0);let A=null;if(e.overlay){A=document.createElement("pre"),A.id="stats",A.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(A);let m=()=>{let f=d(!1),u=f.tier||{};A.textContent=[`${f.build}  ${u.memory?"phone tier":"desktop tier"}${u.touch?" touch":""}  dpr ${f.dpr}  ${f.canvas[0]}x${f.canvas[1]}`,`gpu  geo ${f.geometryMB} + tex ${f.texturesMB} + targets ${f.targetsMB}${f.heapMB!=null?" + heap "+f.heapMB:""} = ${f.totalMB} MB`,`frame ${f.frame?f.frame.median+" ms (p90 "+f.frame.p90+")":"-"}  programs ${f.programs}${u.applied&&u.applied.length?"  ladder "+JSON.stringify(u.applied):""}`,`load  fetch ${f.load.fetched}  parse ${f.load.parsed}  build ${f.load.visited}  ready ${f.load.ready} ms  meadow ${f.load.meadowReady} ms`,f.lastVisit?`last visit: ${f.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(m,1e3),setTimeout(m,100)}return{frame(m){m>0&&m<500&&(t.push(m),t.length>240&&t.shift())},ready(){r=!0;try{localStorage.setItem(L0,"ready")}catch{}},snapshot:d}}var d5=.7,pp=.7,gp=1.3,h5=1.5,Xl=.25,m5=[2,3];function vp({camera:e,grid:o,eye:n=1.8,pad:t=d5}){let r={grid:o,boxes:[],lines:[],trunk:null,eye:n,pad:t,room:1,close:!1,hold:!1};function s(l){let p=l.geometry.attributes.position;l.updateWorldMatrix(!0,!1);let b=new X,E=new ht().setFromObject(l),x={N:112,x0:E.min.x,z0:E.min.z,cw:(E.max.x-E.min.x)/112,ch:(E.max.z-E.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let y=0;y<p.count;y++){b.fromBufferAttribute(p,y).applyMatrix4(l.matrixWorld);let w=Math.min(111,Math.max(0,Math.floor((b.x-x.x0)/x.cw))),a=Math.min(111,Math.max(0,Math.floor((b.z-x.z0)/x.ch)))*112+w;b.y>x.h[a]&&(x.h[a]=b.y)}for(let y=0;y<6;y++){let w=x.h.slice();for(let v=0;v<112;v++)for(let a=0;a<112;a++){let B=v*112+a;if(w[B]>-1e8)continue;let C=-1e9;for(let[I,S]of[[1,0],[-1,0],[0,1],[0,-1]]){let R=a+I,T=v+S;if(R<0||T<0||R>=112||T>=112)continue;let z=w[T*112+R];z>C&&(C=z)}C>-1e8&&(x.h[B]=C)}}for(let y=0;y<12544;y++)x.h[y]<-1e8&&(x.h[y]=0);r.grid=x}function c(l,g){let p=r.grid;if(!p)return 0;let b=(l-p.x0)/p.cw-.5,E=(g-p.z0)/p.ch-.5;if(b<-1||E<-1||b>p.N||E>p.N)return 0;let x=Math.min(p.N-2,Math.max(0,Math.floor(b))),y=Math.min(p.N-2,Math.max(0,Math.floor(E))),w=Math.min(1,Math.max(0,b-x)),v=Math.min(1,Math.max(0,E-y)),a=p.h,B=p.N,C=a[y*B+x]*(1-w)+a[y*B+x+1]*w,I=a[(y+1)*B+x]*(1-w)+a[(y+1)*B+x+1]*w;return C*(1-v)+I*v}let i=new X,d=new X;function A(l,g,p){l.updateWorldMatrix(!0,!1),l.geometry.computeBoundingBox();let b=new X;l.matrixWorld.decompose(new X,new Yt,b);let E=l.geometry.boundingBox.clone();E.min.x-=g/b.x,E.max.x+=g/b.x,E.min.y-=g/b.y,E.max.y+=g/b.y,E.min.z-=g/b.z,E.max.z+=g/b.z,r.boxes.push({mat:l.matrixWorld.clone(),inv:l.matrixWorld.clone().invert(),bb:E,tag:p})}function m(l,g){l.updateWorldMatrix(!0,!1);let p=l.geometry.attributes.position,b=new X,E=[],x=0,y=0,w=-1e9;for(let z=0;z<p.count;z+=Math.max(1,Math.floor(p.count/2e3)))b.fromBufferAttribute(p,z).applyMatrix4(l.matrixWorld),E.push([b.x,b.z]),x+=b.x,y+=b.z,w=Math.max(w,b.y);x/=E.length,y/=E.length;let v=0,a=0,B=0;for(let[z,k]of E)v+=(z-x)**2,a+=(z-x)*(k-y),B+=(k-y)**2;let C=.5*Math.atan2(2*a,v-B),I=Math.cos(C),S=Math.sin(C),R=1e9,T=-1e9;for(let[z,k]of E){let Q=(z-x)*I+(k-y)*S;R=Math.min(R,Q),T=Math.max(T,Q)}r.lines.push({ax:x+I*R,az:y+S*R,bx:x+I*T,bz:y+S*T,r:g,top:w+g})}function f(l,g){let p=l.dot(g);p<0&&l.addScaledVector(g,-p)}function u(l){let g=1e9;for(let b of r.boxes)g=Math.min(g,b.bb.clampPoint(i.copy(l).applyMatrix4(b.inv),i).applyMatrix4(b.mat).distanceTo(l));for(let b of r.lines){let E=b.bx-b.ax,x=b.bz-b.az,y=Math.min(1,Math.max(0,((l.x-b.ax)*E+(l.z-b.az)*x)/(E*E+x*x||1)));g=Math.min(g,Math.hypot(Math.max(0,Math.hypot(l.x-b.ax-y*E,l.z-b.az-y*x)-b.r),Math.max(0,l.y-b.top)))}let p=r.trunk;return p&&(g=Math.min(g,Math.hypot(Math.max(0,Math.hypot(l.x-p.x,l.z-p.z)-p.r),Math.max(0,l.y-p.top)))),g}function h(l){let g=e.position;for(let y of r.boxes){if(i.copy(g).applyMatrix4(y.inv),!y.bb.containsPoint(i))continue;let w=[i.x-y.bb.min.x,y.bb.max.x-i.x,1/0,y.bb.max.y-i.y,i.z-y.bb.min.z,y.bb.max.z-i.z],v=0;for(let a=1;a<6;a++)w[a]<w[v]&&(v=a);v===0?i.x=y.bb.min.x:v===1?i.x=y.bb.max.x:v===3?i.y=y.bb.max.y:v===4?i.z=y.bb.min.z:i.z=y.bb.max.z,g.copy(i.applyMatrix4(y.mat)),l&&(d.set(v===0?-1:v===1?1:0,v===3?1:0,v===4?-1:v===5?1:0).transformDirection(y.mat),f(l,d))}for(let y of r.lines){if(g.y>y.top)continue;let w=y.bx-y.ax,v=y.bz-y.az,a=w*w+v*v||1,B=Math.min(1,Math.max(0,((g.x-y.ax)*w+(g.z-y.az)*v)/a)),C=g.x-(y.ax+B*w),I=g.z-(y.az+B*v),S=Math.hypot(C,I);if(S<y.r){let R=y.r/Math.max(S,1e-4);g.x=y.ax+B*w+C*R,g.z=y.az+B*v+I*R,l&&S>1e-4&&f(l,d.set(C/S,0,I/S))}}let p=r.trunk;if(p&&g.y<p.top){let y=g.x-p.x,w=g.z-p.z,v=Math.hypot(y,w);if(v<p.r){let a=p.r/Math.max(v,1e-4);g.x=p.x+y*a,g.z=p.z+w*a,l&&v>1e-4&&f(l,d.set(y/v,0,w/v))}}let b=u(g);r.close=b<m5[r.close?1:0];let E=r.close?Math.min(e.near,Xl):r.was&&!r.hold?h5:e.near;r.was=r.close,E!==e.near&&(e.near=E,e.updateProjectionMatrix());let x=Math.max(1.2,c(g.x,g.z)+r.eye);g.y<x&&(g.y=x,l&&l.y<0&&(l.y=0))}return{COLLIDE:r,solid:u,groundY:c,registerBox:A,registerLine:m,buildGroundGrid:s,collideCamera:h}}function xp({camera:e,controls:o,canvas:n,hud:t,stickEl:r,turnEl:s,collideCamera:c,fov0:i,touchFirst:d,onHeroKey:A,groundY:m=null,locked:f=()=>!1}){let u=t,h=0,l={on:!0,vel:new X,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:i};function g(){let M=new X;e.getWorldDirection(M),l.pitch=Math.asin(ko.clamp(M.y,-1,1)),l.yaw=Math.atan2(-M.x,-M.z),l.roll=0,l.vel.set(0,0,0),l.lookX=l.lookY=0}let p={f:0,r:0},b=!1;function E(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),b=!0,u.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let x=M=>{M.pointerId===l.dragId&&(l.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",M=>{if(!(f()||!l.on||M.button>1)&&(M.pointerType==="touch"&&E(),!l.drag)){l.drag=!0,l.dragId=M.pointerId,l.lastX=M.clientX,l.lastY=M.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(M.pointerId)}catch{}}}),addEventListener("pointermove",M=>{if(f()||!l.on||!l.drag||M.pointerId!==l.dragId)return;let L=M.pointerType==="touch"?.003:.0016,N=W=>Math.max(-150,Math.min(150,W));l.lookX-=N(M.clientX-l.lastX)*L,l.lookY-=N(M.clientY-l.lastY)*L,l.lastX=M.clientX,l.lastY=M.clientY}),addEventListener("pointerup",x),addEventListener("pointercancel",x),n.addEventListener("lostpointercapture",x),n.addEventListener("contextmenu",M=>{M.preventDefault(),l.drag&&x({pointerId:l.dragId})});let y=r.querySelector(".knob"),w={id:-1,cx:0,cy:0,R:40};function v(M){let L=M.clientX-w.cx,N=M.clientY-w.cy,W=Math.hypot(L,N),$=Math.min(W/w.R,1),J=W>0?L/W:0,re=W>0?N/W:0,q=$<.12?0:($-.12)/.88;p.r=J*q,p.f=-re*q,y.style.transform=`translate(${(J*$*w.R).toFixed(1)}px, ${(re*$*w.R).toFixed(1)}px)`}function a(M){M&&M.pointerId!==w.id||(w.id=-1,p.f=p.r=0,r.classList.remove("live"),y.style.transform="")}r.addEventListener("pointerdown",M=>{if(f()||w.id>=0)return;E();let L=r.getBoundingClientRect();w.cx=L.left+L.width/2,w.cy=L.top+L.height/2,w.id=M.pointerId,r.classList.add("live");try{r.setPointerCapture(M.pointerId)}catch{}v(M),M.preventDefault()}),r.addEventListener("pointermove",M=>{M.pointerId===w.id&&v(M)}),r.addEventListener("pointerup",a),r.addEventListener("pointercancel",a),r.addEventListener("lostpointercapture",a),d&&E();function B(M){if(f())return;let N=M>0&&Math.abs(l.lookX)+Math.abs(l.lookY)<1e-7&&!D()?1:1-Math.exp(-M*14),W=l.lookX*N,$=l.lookY*N;l.lookX-=W,l.lookY-=$,l.yaw+=W,l.pitch=ko.clamp(l.pitch+$,-1.25,1.25);let J=l.yaw,re=l.pitch,q=Math.cos(re),Z=l.ground,oe=Z&&Z.update(e.position,M),ie=!!(oe&&oe.walk),ee=ie?T.set(-Math.sin(J),0,-Math.cos(J)):T.set(-Math.sin(J)*q,Math.sin(re),-Math.cos(J)*q),O=z.set(Math.cos(J),0,-Math.sin(J)),Y=k.set(0,0,0);S.w&&Y.add(ee),S.s&&Y.sub(ee),S.d&&Y.add(O),S.a&&Y.sub(O),(p.f||p.r)&&Y.addScaledVector(ee,p.f).addScaledVector(O,p.r);let G=Y.lengthSq()>0,V=m?m(e.position.x,e.position.z):0,P=V>.15?1-Math.min(1,Math.max(0,(e.position.y-V-6)/14)):0,F=oe?oe.speed:18,_=F+(Math.min(F,9)-F)*P;if(G){let ne=Y.length();Y.multiplyScalar(_*Math.min(ne,1)/ne)}let U=G?4:6;if(G&&(h+=M,h>=.65&&u.classList.add("used")),l.vel.lerp(Y,1-Math.exp(-M*U)),!G&&l.vel.lengthSq()<1e-4&&l.vel.set(0,0,0),e.position.addScaledVector(l.vel,M),ie)Z.constrain(e.position,l.vel,M);else{e.position.y<1.2&&(e.position.y=1.2,l.vel.y<0&&(l.vel.y=0));let ne=e.position.x-14.5,se=e.position.z,te=Math.hypot(ne,se);te>300&&(e.position.x=14.5+ne*300/te,e.position.z=se*300/te)}l.roll=0,e.rotation.set(re,J,0,"YXZ"),ie||c(l.vel),o.target.copy(e.position).addScaledVector(ee,60)}let C=new Set(["w","a","s","d"]);function I(M){return M instanceof Element&&!!M.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",M=>{if(f()||M.repeat||M.isComposing||M.metaKey||M.ctrlKey||M.altKey||I(M.target))return;let L=M.key.toLowerCase();if(L==="h"){l.ground?.guiding||A();return}C.has(L)&&(S[L]=!0,u.querySelector(`[data-key="${L}"]`).classList.add("held"),M.preventDefault())}),addEventListener("keyup",M=>{let L=M.key.toLowerCase();C.has(L)&&(S[L]=!1,u.querySelector(`[data-key="${L}"]`).classList.remove("held"))});let S={w:!1,a:!1,s:!1,d:!1};function R(){for(let M in S)S[M]=!1;u.querySelectorAll(".held").forEach(M=>M.classList.remove("held")),l.drag=!1,document.body.classList.remove("dragging"),l.lookX=l.lookY=0,l.vel.set(0,0,0),a()}addEventListener("blur",R),addEventListener("focusin",M=>{I(M.target)&&R()}),addEventListener("visibilitychange",()=>{document.hidden&&R()});let T=new X,z=new X,k=new X;function Q(M){if(f()||!(S.w||S.a||S.s||S.d)||(e.getWorldDirection(T),T.y=0,T.lengthSq()<1e-6))return;T.normalize(),z.set(-T.z,0,T.x);let L=Math.max(o.getDistance(),8)*.2*M;k.set(0,0,0),S.w&&k.addScaledVector(T,L),S.s&&k.addScaledVector(T,-L),S.d&&k.addScaledVector(z,L),S.a&&k.addScaledVector(z,-L),e.position.add(k),o.target.add(k);let N=o.target.x-14.5,W=o.target.z,$=Math.hypot(N,W);if($>260){let J=260/$,re=new X(N*(J-1),0,W*(J-1));o.target.add(re),e.position.add(re)}}function D(){return S.w||S.a||S.s||S.d||!!(p.f||p.r)||l.drag||l.vel.lengthSq()>1e-4||Math.abs(l.lookX)+Math.abs(l.lookY)>1e-4}return{FLY:l,MOVE:p,KEYS:S,syncFromCamera:g,fly:B,walk:Q,releaseMovement:R,enableTouch:E,active:D,get touchActive(){return b}}}function yp({renderer:e,q:o,touchFirst:n,dev:t,knobs:r,mirrorTarget:s,onDprChange:c,light:i=!1,hooks:d={}}){let A=n||o.get("tier")==="phone"||i;A&&(r.shadow=2048),t&&o.get("shadow")&&(r.shadow=+o.get("shadow"));let m=k=>Math.min(k,i?1:A?1.5:2),f=m(devicePixelRatio),u=()=>o.get("dpr")?Math.max(.5,Math.min(+o.get("dpr")||f,f)):f,h=u(),l=A?2e6:42e5,g=k=>{let Q=innerWidth*innerHeight*k*k;return Q>l?k*Math.sqrt(l/Q):k},p={on:!o.has("capture")&&o.get("tier")!=="full"&&!o.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:A?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},b=1/0;function E(){e.setDrawingBufferSize(innerWidth,innerHeight,g(h)),c()}function x(k){h=k,E()}let y,w=!1;function v(){clearTimeout(y),w=!1,y=setTimeout(()=>{w=innerWidth>0&&innerHeight>0},100)}function a(){return w?(w=!1,E(),!0):!1}function B(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{f=m(devicePixelRatio),h=Math.min(u(),b),v(),B()},{once:!0})}B();function C(k){let Q=[];if(k.dpr!==void 0){if(k.dpr>=h)return null;let D=b;b=k.dpr,x(Math.min(h,b)),Q.push(()=>{b=D,x(Math.min(u(),b))})}if(k.mirror){let D=s();if(!D)return null;let M=D.width;D.setSize(k.mirror,k.mirror),Q.push(()=>D.setSize(M,M))}if(k.shadow){let D=r.shadow;r.shadow=Math.min(r.shadow||4096,k.shadow),Q.push(()=>{r.shadow=D})}if(k.mirrorHalf){let D=r.mirrorHalf;r.mirrorHalf=!0,Q.push(()=>{r.mirrorHalf=D})}if(k.shadowHold){let D=r.shadowHold;r.shadowHold=!0,Q.push(()=>{r.shadowHold=D})}if(k.kuwHalf&&d.kuwHalf){let D=d.kuwHalf(!0);Q.push(()=>d.kuwHalf(D))}if(k.samples!==void 0&&d.samples){let D=d.samples(k.samples);Q.push(()=>d.samples(D))}if(k.bladeNear!==void 0&&d.bladeNear){let D=d.bladeNear(k.bladeNear);Q.push(()=>d.bladeNear(D))}return p.applied.push(k),console.info("tier: "+JSON.stringify(k)+" (late frames)"),()=>{for(let D of Q)D();p.applied.splice(p.applied.lastIndexOf(k),1),console.info("tier: back from "+JSON.stringify(k))}}let I=2e3,S=1e4;function R(k){return k.sort((Q,D)=>Q-D),k[Math.floor(k.length*.1)]}if(p.on&&typeof requestAnimationFrame=="function"){let k=[],Q=0,D=performance.now(),M=L=>{let N=L-D;D=L,N>0&&N<200&&(k.push(N),Q+=N),Q>=I&&k.length>=30&&(p.period=Math.min(p.period,R(k)),k.length=0,Q=0),!p.readyAt&&performance.now()-p.t0<6e4&&requestAnimationFrame(M)};requestAnimationFrame(L=>{D=L,requestAnimationFrame(M)})}function T(k,Q,D=20){if(k>=200||(p.dts.push(k),p.span+=k,p.span<I||p.dts.length<30))return;let M=p.dts;p.dts=[],p.span=0,p.period=Math.min(p.period,R(M));let L=Math.max(1.5*p.period,D),N=0;for(let $ of M)$>L&&N++;if(p.late=N/M.length,p.late>.2){if(p.calm=0,Q-p.lastDown<4e3&&p.lastStepUp<p.lastDown)return;for(;p.step<p.ladder.length;){let $=p.step++,J=C(p.ladder[$]);if(J){p.undo.push({i:$,undo:J}),p.lastDown=Q;break}}return}p.calm=p.late<.02?p.calm+I:0;let W=p.undo[p.undo.length-1];p.calm<S||!W||(p.ups[W.i]||0)>=2||(p.undo.pop(),W.undo(),p.step=W.i,p.ups[W.i]=(p.ups[W.i]||0)+1,p.calm=0,p.lastStepUp=Q)}return{memory:A,light:i,TIER:p,get dpr(){return h},fitDpr:g,applyDpr:x,tierApply:C,tierStep:T,wholeLadder:()=>{for(let k of p.ladder)C(k);p.step=p.ladder.length},requestResize:v,resizeForFrame:a,get resizePending(){return w}}}function $l(e,o){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(o,n)}function wp(e){let n=new Uint8Array(131072),t=30263;function r(f,u){let h=new Float32Array(f*u);for(let l=0;l<h.length;l++)t=Math.imul(t,1664525)+1013904223>>>0,h[l]=t/4294967296-.5;return(l,g)=>{let p=l*f/256,b=g*u/256,E=Math.floor(p),x=Math.floor(b),y=p-E,w=b-x,v=a=>h[a*f+E]*(1-y)+h[a*f+(E+1)%f]*y;return v(x)*(1-w)+v((x+1)%u)*w}}let s=r(256,256),c=r(108,132),i=r(36,95),d=r(21,18),A=f=>Math.min(255,Math.max(0,Math.round(127.5+255*f)));for(let f=0;f<256;f++)for(let u=0;u<256;u++){let h=2*(f*256+u),l=i(u,f);n[h]=A(.54*s(u,f)+.67*c(u,f)+.38*l),n[h+1]=A(1.08*d(u,f)+.46*l)}let m=new e.DataTexture(n,256,256,e.RGFormat);return m.wrapS=m.wrapT=e.RepeatWrapping,m.minFilter=m.magFilter=e.LinearFilter,m.needsUpdate=!0,m}function Ep({renderer:e,samples:o,halfKuwahara:n=!1}){let t=new tr(2,2,{minFilter:on,magFilter:on,colorSpace:Io,samples:o});t.depthTexture=new wi(2,2),t.depthTexture.type=jA;let r=new Aa,s=new df(-1,1,1,-1,0,1),c=new Lt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:wp(qe)},tDiffuse:{value:t.texture},tDepth:{value:t.depthTexture},tBox:{value:null},uRes:{value:new Qe(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new _e(new or(2,2),c));let i=n,d,A;function m(){let I=i?on:Mr,S={type:Ro,minFilter:I,magFilter:I,depthBuffer:!1,generateMipmaps:!1};d?.dispose(),A?.dispose(),d=new tr(2,2,{...S,minFilter:Mr,magFilter:Mr}),A=new tr(2,2,S)}m();let f=new Lt({glslVersion:uc,uniforms:{tA:{value:null},uStep:{value:new Qe}},vertexShader:`varying vec2 vUv;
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
      }`}),u=new Lt({glslVersion:uc,uniforms:{tA:{value:null},uStep:{value:new Qe}},vertexShader:f.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),h=new Aa,l=new Aa;h.add(new _e(new or(2,2),f)),l.add(new _e(new or(2,2),u));let g=(()=>{let I=e.getContext();return!!(I.getExtension("EXT_color_buffer_float")||I.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function p(){let I=e.getPixelRatio(),S=Math.floor(innerWidth*I),R=Math.floor(innerHeight*I);t.setSize(S,R);let T=i?.5:1;d.setSize(Math.ceil(S*T),Math.ceil(R*T)),A.setSize(d.width,d.height),c.uniforms.tDepth.value=t.depthTexture,c.uniforms.uRes.value.set(S,R)}p();let b=null,E=I=>{b=I};function x(I,S,R){c.uniforms.uNear.value=S.near,c.uniforms.uFar.value=S.far,e.setRenderTarget(t),e.render(I,S);let T=b?b(t,S):t.texture;c.uniforms.tDiffuse.value=T;let z=g&&!R.kuwLoop&&c.uniforms.uRadius.value===4&&c.uniforms.uMix.value>.001;if(z){let D=f.uniforms;D.tA.value=T,D.uStep.value.set(1/t.width,0),e.setRenderTarget(d),e.render(h,s),u.uniforms.tA.value=d.texture,u.uniforms.uStep.value.set(0,1/d.height),e.setRenderTarget(A),e.render(l,s),c.uniforms.tBox.value=A.texture}let k=c.defines,Q=c.uniforms.uCel.value>.001?1:0;(k.FAST!==+z||k.CEL!==Q)&&(k.FAST=+z,k.CEL=Q,c.needsUpdate=!0),e.setRenderTarget(null),e.render(r,s)}async function y(I,S,R=null,T=[]){let z=e.getRenderTarget(),k=I.fog;try{e.setRenderTarget(t);let Q=R?e.compileAsync(w(R),S,I):e.compileAsync(I,S),D=null;try{I.fog=null,D=T.length&&e.compileAsync(w(T),S,I)}finally{I.fog=k}let M=g&&Promise.all([h,l].map(N=>e.compileAsync(N,s)));e.setRenderTarget(null),c.defines.FAST=+g;let L=e.compileAsync(r,s);await Promise.all([Q,D,M,L])}finally{e.setRenderTarget(z)}}let w=I=>({traverse:S=>I.forEach(S),traverseVisible(){}});function v(I,S,R){let T=e.getRenderTarget();try{e.setRenderTarget(t),e.compile(w([I]),R,S)}finally{e.setRenderTarget(T)}}function a(I){t.samples!==I&&(t.samples=I,t.dispose())}function B(I){i!==!!I&&(i=!!I,m(),p())}return{material:c,resize:p,render:x,setDay:E,prepare:y,prepareOne:v,targets:()=>[{name:"painterly "+t.samples+"x",w:t.width,h:t.height,bpp:8*(t.samples+1)},{name:"kuwahara",w:d.width,h:d.height,bpp:16}],setSamples:a,setKuwaharaHalf:B,get kuwaharaHalf(){return i},get samples(){return t.samples},get target(){return t}}}function _0(e,o,n){let t=Math.max(0,Math.min(1,(n-e)/(o-e)));return t*t*(3-2*t)}function Bp(e,o){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let t=Math.max(n.x-o.x,0,o.x-n.x-n.z),r=Math.max(n.y-o.z,0,o.z-n.y-n.w),s=Math.hypot(t,r);return s<=8?1:1-_0(8,32,s)*(1-_0(.06,.16,(o.y-.02)/s))}function Ip(e,o,n,t){let r=e?.tex?.image,s=e?.uniforms?.uGroundBox?.value;if(!r?.data||!s||o.y>10||o.y<.5)return n;let{width:c,height:i,data:d}=r,A=(o.x-s.x)*c/s.z-1,m=(o.z-s.y)*i/s.w-1;if(!(A>=-.5&&m>=-.5&&A<c-1&&m<i-1))return n;let f=Math.max(0,A),u=Math.max(0,m),h=Math.floor(f),l=Math.floor(u),g=f-h,p=u-l,b=4*(h+l*c)+3,E=b+4*c,x=d[b]+(d[b+4]-d[b])*g,y=d[E]+(d[E+4]-d[E])*g,w=8-(x+(y-x)*p)*(16/255),v=_0(2.9,6.3,w)*(1-_0(5.5,10,o.y));return n+(Math.min(t?.085:.13,n)-n)*v}var Zs=class e extends _e{constructor(o,n={}){super(o),this.isReflector=!0,this.type="Reflector",this.camera=new xi;let t=this,r=n.color!==void 0?new at(n.color):new at(8355711),s=n.textureWidth||512,c=n.textureHeight||512,i=n.clipBias||0,d=n.shader||e.ReflectorShader,A=n.multisample!==void 0?n.multisample:4,m=new yi,f=new X,u=new X,h=new X,l=new We,g=new X(0,0,-1),p=new zt,b=new X,E=new X,x=new zt,y=new We,w=new We,v=this.camera,a=new tr(s,c,{samples:A,type:Ro}),B=new We;this.projectionInverse=B,n.soft&&(a.texture.generateMipmaps=!0,a.texture.minFilter=pi,a.depthTexture=new wi(s,c));let C=new Lt({name:d.name!==void 0?d.name:"unspecified",uniforms:uf.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});C.uniforms.tDiffuse.value=a.texture,C.uniforms.color.value=r,C.uniforms.textureMatrix.value=y,this.material=C,this.onBeforeRender=function(I,S,R){if(t.holdAll&&!t.holdDirection||(u.setFromMatrixPosition(t.matrixWorld),h.setFromMatrixPosition(R.matrixWorld),l.extractRotation(t.matrixWorld),f.set(0,0,1),f.applyMatrix4(l),b.subVectors(u,h),b.dot(f)>0))return;if(b.reflect(f).negate(),b.add(u),l.extractRotation(R.matrixWorld),g.set(0,0,-1),g.applyMatrix4(l),g.add(h),E.subVectors(u,g),E.reflect(f).negate(),E.add(u),v.position.copy(b),t.holdAll){v.updateMatrixWorld(),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(w),y.multiply(v.matrixWorldInverse),y.multiply(t.matrixWorld);return}if(v.up.set(0,1,0),v.up.applyMatrix4(l),v.up.reflect(f),v.lookAt(E),v.far=R.far,v.updateMatrixWorld(),v.projectionMatrix.copy(R.projectionMatrix),v.projectionMatrix.elements[8]*=-1,t.margin>1){let M=v.projectionMatrix.elements,L=t.margin;M[0]/=L,M[5]/=L,M[8]/=L,M[9]/=L}{let M=v.projectionMatrix.elements,L=M[14]/(M[10]-1),N=6e4;M[10]=-(N+L)/(N-L),M[14]=-2*N*L/(N-L)}w.copy(v.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(v.projectionMatrix),y.multiply(v.matrixWorldInverse),y.multiply(t.matrixWorld),m.setFromNormalAndCoplanarPoint(f,u),m.applyMatrix4(v.matrixWorldInverse),p.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let T=v.projectionMatrix;if(x.x=(Math.sign(p.x)+T.elements[8])/T.elements[0],x.y=(Math.sign(p.y)+T.elements[9])/T.elements[5],x.z=-1,x.w=(1+T.elements[10])/T.elements[14],p.multiplyScalar(2/p.dot(x)),T.elements[2]=p.x,T.elements[6]=p.y,T.elements[10]=p.z+1-i,T.elements[14]=p.w,t.holdTexture)return;B.copy(T).invert(),t.visible=!1;let z=I.getRenderTarget(),k=I.xr.enabled,Q=I.shadowMap.autoUpdate;I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(a),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(S,v),I.xr.enabled=k,I.shadowMap.autoUpdate=Q,I.setRenderTarget(z);let D=R.viewport;D!==void 0&&I.state.viewport(D),t.visible=!0},this.getRenderTarget=function(){return a},this.dispose=function(){a.dispose(),t.material.dispose()}}};Zs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function bp(e){let o=null,n=!1,t=!1,r=!1,s=0,c=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(i){return i||(t=r=!1,s=0),o&&!n&&e.getQueryParameter(o,e.QUERY_RESULT_AVAILABLE)&&(r=t&&!e.getQueryParameter(o,e.QUERY_RESULT),e.deleteQuery(o),o=null),r},begin(i){o||i<s||!e.createQuery||e.isContextLost()||(o=e.createQuery(),o&&(t=n=!0,e.beginQuery(c,o),s=i+(r?75:240)))},end(){n&&(e.endQuery(c),n=!1)}}}function Cp(e,o,n,t,r=!1){return e&&n>=0&&n<(o?330:r?125:t?63:32)}function Sp({renderer:e,camera:o,scene:n,memoryTier:t,time:r,shadow:s,boatWaterline:c,sun:i,dev:d=[],ground:A=null,mirror:{MIRROR:m,MIRROR_KEEP:f,LOD:u,knobs:h,applyBladeLod:l,skip:g=[],leaf:p=null,holdFrame:b=null,lods:E=null}}){let x=new Zs(new Bi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:t&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});x.margin=t?1.12:1;{let Q=e.getContext();!Q.getExtension("EXT_color_buffer_float")&&!Q.getExtension("EXT_color_buffer_half_float")&&(x.getRenderTarget().texture.type=Bo)}x.rotation.x=-Math.PI/2,x.position.set(14.5,.02,0);let y=x.material;y.uniforms.uTime=r,y.uniforms.uAway={value:0},Object.assign(y.uniforms,{uShMatrix:s.matrix,uShMap:s.map,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),y.uniforms.uBoatPointCount={value:0},y.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new X)},y.uniforms.uBoatCenter={value:new Qe},c.then(Q=>{p5(Q).forEach((D,M)=>y.uniforms.uBoatPlanes.value[M].set(...D)),y.uniforms.uBoatCenter.value.set(...Q.center),y.uniforms.uBoatPointCount.value=Q.polygon.length}).catch(Q=>console.error(Q));let w=x.getRenderTarget(),v=bp(e.getContext()),a=-1/0;Object.assign(y.uniforms,{tMirrorDepth:{value:w.depthTexture},uMirrorProjInv:{value:x.projectionInverse},uMirrorRad:{value:new Qe(1,1)},uMirrorSize:{value:new Qe(w.width,w.height)},uSoft:{value:new Qe(.008,1)}}),y.uniforms.uSun=i;let B=Array.from({length:6},()=>new zt(0,0,0,0));y.uniforms.uRip={value:B},y.uniforms.uGlitter={value:new zt(.1,1.05,.14,.78)},Object.assign(y.uniforms,{uBoatAxis:pt.axis,uBoatHeave:pt.heave,uBoatRoll:pt.roll,uBoatPitch:pt.pitch}),y.uniforms.uCamF={value:new Qe(0,-1)},y.uniforms.uVfov={value:ko.degToRad(o.fov)},y.uniforms.uCamPitch={value:0},A&&Object.assign(y.uniforms,A.uniforms,{uBedTile:da.bed}),t&&(y.defines=Object.assign(y.defines||{},{CHEAP_WATER:""}));for(let Q of d)y.defines=Object.assign(y.defines||{},{["WDEV_"+Q.toUpperCase()]:""});x.updateMatrixWorld(!0),y.uniforms.uSeaWorldInverse={value:x.matrixWorld.clone().invert()},y.polygonOffset=!1,A&&(y.blending=WA,y.blendSrcAlpha=UA,y.blendDstAlpha=qA),y.vertexShader=`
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
    }`,y.fragmentShader=`
    ${mo}
    ${A?`#define WATER_GROUND
`+kn+_f:""}
    ${wu}
    ${Uf}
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
    }`;{let Q=x.onBeforeRender,D=new Ao,M=new We,L=[];x.drawMirror=function(...W){if(h.noMirror)return;let $=h.mirrorHoldMode!=="texture";x.holdAll=I&&$,x.holdDirection=h.mirrorHoldMode==="direction",x.holdTexture=I&&!$;let J=()=>{Q.apply(this,W);let oe=x.camera.projectionMatrix.elements;y.uniforms.uMirrorRad.value.set(oe[0]/2,oe[5]/2),y.uniforms.uMirrorSize.value.set(w.width,w.height)};if(I){(!x.holdAll||x.holdDirection)&&J();return}S.copy(o.matrixWorld),R.copy(o.projectionMatrix),a=performance.now(),E&&E.mirror(),m.value=1;let re=s.lite.value;re&&h.mirrorPlain!==!1&&(s.lite.value=2);let q=f.value;h.mirrorKeep===void 0&&(f.value=Ip(A,o.position,q,t));let Z=h.mirrorKeep===void 0?Bp(A,o.position):0;l(o,f.value,u.value>=.5,h.lodRangeOff,!0,Z),p&&p.mirror();for(let oe of g)L.push(oe.visible),oe.visible=!1;try{J()}finally{m.value=0,s.lite.value=re,f.value=q;for(let oe=g.length-1;oe>=0;oe--)g[oe].visible=L.pop();p&&p.main(),E&&E.main(),l(o,1,u.value>=.5,h.lodRangeOff)}};let N=n.onAfterShadows;n.onAfterShadows=function(W,$,J){N&&N.apply(this,arguments),!(J!==o||!x.visible)&&(M.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),D.setFromProjectionMatrix(M),(!x.frustumCulled||D.intersectsObject(x))&&x.drawMirror(W,$,J))},x.onBeforeRender=function(W,$,J){J===o&&v.begin(performance.now())},x.onAfterRender=function(W,$,J){J===o&&v.end()}}x.renderOrder=1,n.add(x);let C=new X,I=!1,S=new We,R=new We,T=()=>h.mirrorHold!==void 0&&h.mirrorHold!==null?!!h.mirrorHold:(h.mirrorHalf!==void 0?h.mirrorHalf:t)&&!h.mirrorEveryFrame&&!!(b?b():(z++&1)===1),z=0;function k(Q,D,M=!1,L=null){let N=L?Math.hypot(Q.position.x-L.x,Q.position.z-L.z):1/0,W=M?0:ko.smoothstep(N,3.2,6.4);D.value=x.position.y=.02+W*(Of(y.uniforms.uTime.value)-.02),x.updateMatrixWorld(),y.uniforms.uSeaWorldInverse.value.copy(x.matrixWorld).invert(),Q.updateWorldMatrix(!0,!1);let $=S.equals(Q.matrixWorld)&&R.equals(Q.projectionMatrix),J=v.update($),re=performance.now()-a;h.mirrorHold!=null||h.mirrorEveryFrame||h.mirrorHalf===!1?I=T()&&(h.mirrorHold!=null||$):I=Cp($,J,re,t,T()),!(I&&h.mirrorHoldMode!=="texture")&&(Q.getWorldDirection(C),x.material.uniforms.uCamPitch.value=Math.min(Math.max(-C.y,0),1),x.material.uniforms.uVfov.value=ko.degToRad(Q.fov),C.y=0,C.lengthSq()>1e-6&&(C.normalize(),x.material.uniforms.uCamF.value.set(C.x,C.z)))}return{mesh:x,updateCamera:k,ripples:B}}function p5({polygon:e,center:o}){return e.map(([n,t],r)=>{let[s,c]=e[(r+1)%e.length],i=Math.hypot(s-n,c-t);if(!i)return[0,0,1];let d=(c-t)/i,A=(n-s)/i;return[d,A,d*(n-o[0])+A*(t-o[1])]})}var F0=.008333333333333333,Zl=e=>{let o=Math.sin(e*127.1+37.7)*43758.5453;return o-Math.floor(o)};function Mp(e,o,n,t){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:o,drag:n,stiffening:t}}function Rp(){return{remainder:0,trunk:Mp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,o)=>Mp(.53+.3*Zl(o),.3+.12*Zl(o+9),.95+.35*Zl(o+3),2.2))}}function Qp(e,o,n,t){let r=Math.hypot(...o),s=e.drag*r/(1+r*r/36),c=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let i=0;i<2;i++)e.a[i]=s*o[i]-c*e.d[i]-2*e.damping*e.w*e.v[i]-.24*(n?.[i]||0),e.v[i]+=e.a[i]*t,e.d[i]+=e.v[i]*t}function kp(e,o,n,t){if(!(!Number.isFinite(o)||o<=0))for(e.remainder+=Math.min(o,.1);e.remainder+1e-10>=F0;)Qp(e.trunk,n,null,F0),e.branches.forEach((r,s)=>Qp(r,t[s],e.trunk.a,F0)),e.remainder-=F0}var ei={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function Dp({wind:e,collide:o}){let n={base:3,height:17,cx:24,cz:3,tmp:new Qe,bbox:null,dynamics:Rp(),uTrunk:{value:new Qe},uBranch:{value:Array.from({length:6},()=>new Qe)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Qe},uWidth:{value:12},init(d){this.bbox?this.bbox.union(d):this.bbox=d.clone(),d=this.bbox,this.base=d.min.y,this.height=d.max.y-d.min.y,this.cx=(d.min.x+d.max.x)/2,this.cz=(d.min.z+d.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(d.max.x-d.min.x,d.max.z-d.min.z),o.trunk&&(o.trunk.top=this.base+.55*this.height)},step(d){let A=e();A.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let m=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let f=Array.from({length:6},(u,h)=>{let l=h*2.39996323;return A.at(this.cx+Math.cos(l)*this.uWidth.value*.3,this.base+this.height*(.42+h*.095),this.cz+Math.sin(l)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});kp(this.dynamics,d,m,f),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((u,h)=>u.fromArray(this.dynamics.branches[h].d))}},t={centers:{value:ei.centers.map(d=>new X(d[0],d[1],d[2]))},radii:{value:ei.radii.map(d=>new X(...d))},right:{value:new X(...ei.right)},depth:{value:new X(...ei.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function s(d){if(d&&d.isCompressedTexture){d.userData.bled=!0;return}if(!d||!d.image||d.userData.bled)return;let A=performance.now(),m=d.image.width,f=d.image.height,u=document.createElement("canvas");u.width=m,u.height=f;let h=u.getContext("2d",{willReadFrequently:!0});h.drawImage(d.image,0,0);let l=h.getImageData(0,0,m,f),g=l.data,p=m*f,b=new Float32Array(p),E=0,x=0,y=0,w=0;for(let I=0;I<p;I++){let S=g[I*4],R=g[I*4+1],T=g[I*4+2],z=(Math.max(S,R,T)-Math.min(S,R,T))/255,k=Math.min(Math.max((z-.05)/.07,0),1),Q=k*k*(3-2*k);b[I]=Q,Q>.95&&(E+=S,x+=R,y+=T,w++)}let v=E/Math.max(w,1),a=x/Math.max(w,1),B=y/Math.max(w,1),C=228;for(let I=0;I<p;I++){let S=b[I],R=I*4;if(S<.5)g[R]=v,g[R+1]=a,g[R+2]=B;else if(S<1)for(let T=0;T<3;T++)g[R+T]=Math.min(255,Math.max(0,(g[R+T]-(1-S)*C)/S));g[R+3]=Math.round(S*255)}h.putImageData(l,0,0),d.image=u,d.needsUpdate=!0,d.userData.bled=!0,console.info(`leaf atlas: ${w} leaf texels of ${p}, backdrop -> (${v|0},${a|0},${B|0}), ${(performance.now()-A).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:t,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:s,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function Tp({scene:e,oilSun:o,plasterLive:n,visibleSunOn:t,shadow:r,knobs:s}){let c=new Po,i={base:new X(-.84,-.242,-.485).normalize(),light:null,t:.5};{let u=new Sf("#ffedd2",.55);u.castShadow=!0,u.shadow.mapSize.set(4096,4096);let h=u.shadow.camera;h.left=-Fo.half,h.right=Fo.half,h.top=Fo.half,h.bottom=-Fo.half,h.near=Fo.near,h.far=Fo.far,u.shadow.bias=-8e-5,u.shadow.normalBias=.055;let l=new la;l.position.set(8,2,0),c.add(l),u.target=l,c.add(u),c.add(new Cf("#f4f2e8","#aeb492",.45)),i.light=u,d(.5)}function d(u){i.t=u;let h=(u-.5)*Math.PI*.85,l=i.base.clone().applyAxisAngle(new X(0,1,0),h);o.value.copy(l).negate(),i.light.position.copy(l.multiplyScalar(-420)).add(i.light.target.position)}function A(u){n.value=u?1:0,t.value=u?1:0,u?e.add(c):e.remove(c)}function m(){if(!i.light)return;let u=s.shadow||4096;if(u!==i.light.shadow.mapSize.x){i.light.shadow.mapSize.set(u,u),i.light.shadow.map&&(i.light.shadow.map.dispose(),i.light.shadow.map=null);let h=4096/u;i.light.shadow.bias=-8e-5*h,i.light.shadow.normalBias=.055*h}}function f(){i.light&&(i.light.shadow.map&&(r.map.value=i.light.shadow.map.texture,r.matrix.value.copy(i.light.shadow.matrix),r.size.value.copy(i.light.shadow.mapSize)),r.on.value=c.parent===e&&i.light.shadow.map?r.strength??1:0)}return{SUN:i,sunRig:c,placeSun:d,setLiveLight:A,updateShadowMapSize:m,updateShadowUniforms:f}}var N0=e=>e.userData.castIndex||e.geometry.index;function zp({renderer:e,light:o,knobs:n}){let t=e.shadowMap,r=t.render,s=e.getContext(),c=new Po,i=new WeakSet,d=new WeakMap,A=[],m=[],f=[],u=[],h=[],l=[],g=null,p=!0,b=[],E=new bo,x=new X,y=new We,w=new X,v=!0,a=null,B=2,C=.1,I=3;function S(q,Z,oe,ie,ee=!1){let O=q.geometry;if(!O||q.isInstancedMesh||q.isBatchedMesh||q.isSkinnedMesh||q.morphTargetInfluences||(!O.boundingSphere&&O.attributes.position?.array&&O.computeBoundingSphere(),!O.boundingSphere||!isFinite(O.boundingSphere.radius)||!Z.camera.isOrthographicCamera))return null;E.copy(O.boundingSphere).applyMatrix4(q.matrixWorld);let Y=Z.camera,G=oe*Y.zoom/(Y.right-Y.left),V=ie*Y.zoom/(Y.top-Y.bottom),P=O.attributes._flower_root&&O.attributes.flowerWind?.normalized,F=P||ee&&!q.customDepthMaterial?.52:B+C*E.radius,_,U;if((P||ee)&&O.boundingBox&&!O.boundingBox.isEmpty()){y.multiplyMatrices(Z.matrix,q.matrixWorld);let le=y.elements;O.boundingBox.getCenter(x).applyMatrix4(y),O.boundingBox.getSize(w).multiplyScalar(.5),_=(Math.abs(le[0])*w.x+Math.abs(le[4])*w.y+Math.abs(le[8])*w.z)*oe+F*G,U=(Math.abs(le[1])*w.x+Math.abs(le[5])*w.y+Math.abs(le[9])*w.z)*ie+F*V}else x.copy(E.center).applyMatrix4(Z.matrix),_=(E.radius+F)*G,U=(E.radius+F)*V;let ne=Math.max(0,Math.floor(x.x*oe-_)-I),se=Math.min(oe,Math.ceil(x.x*oe+_)+I),te=Math.max(0,Math.floor(x.y*ie-U)-I),ce=Math.min(ie,Math.ceil(x.y*ie+U)+I);return isFinite(ne+te+se+ce)?se>ne&&ce>te?[ne,te,se,ce]:[0,0,0,0]:null}let R=q=>(q[2]-q[0])*(q[3]-q[1]);function T(q,Z){q[0]=Math.min(q[0],Z[0]),q[1]=Math.min(q[1],Z[1]),q[2]=Math.max(q[2],Z[2]),q[3]=Math.max(q[3],Z[3])}function z(q,Z){if(!b.length)return 0;if(b.length===1)return R(b[0])/(q*Z);let oe=b[0].slice(),ie=0;for(let ee of b)T(oe,ee),ie+=R(ee);return b.length>1&&R(oe)<=ie&&(b.length=1,b[0]=oe,ie=R(oe)),ie/(q*Z)}let k={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},Q=()=>{},D=q=>!!(q.userData.shadowDynamic||q.customDepthMaterial&&!q.userData.shadowStatic||q.isSkinnedMesh||q.morphTargetInfluences||i.has(q));function M(q){A.length=m.length=u.length=h.length=0;let Z=o.shadow;h.push(Z.mapSize.x,Z.mapSize.y);for(let oe of Z.matrix.elements)h.push(oe);q.traverseVisible(oe=>{if(!oe.castShadow||!(oe.isMesh||oe.isLine||oe.isPoints))return;let ie=d.get(oe);if(ie&&!i.has(oe)&&!oe.matrixWorld.equals(ie.matrix)&&i.add(oe),D(oe)){u.push(oe);return}A.push(oe);let ee=oe.geometry,O=Array.isArray(oe.material)?oe.material:[oe.material];ie&&ie.index!==N0(oe)&&m.push(oe),h.push(oe,ee,ee.drawRange.start,ee.drawRange.count,oe.frustumCulled,oe.customDepthMaterial);for(let Y of O)h.push(Y,Y.visible,Y.side,Y.shadowSide,Y.alphaTest,Y.map,Y.alphaMap)}),k.staticCasters=A.length,k.dynamicCasters=u.length}let L=q=>q.isMesh&&!q.isInstancedMesh&&!q.isBatchedMesh&&!Array.isArray(q.material)&&!q.material.displacementMap&&(!q.customDepthMaterial||q.customDepthMaterial.userData.warped);function N(q,Z,oe){let ie=null;for(let ee of m){let O=ee.userData.lod,Y=d.get(ee).index,G=N0(ee);if(!L(ee)||!O||!O.far||!(Y===O.far&&G===O.near||Y===O.near&&G===O.far))return null;let V=S(ee,q,Z,oe,!0);if(!V||!R(V))return null;ie?T(ie,V):ie=V}return ie&&R(ie)<.5*Z*oe?ie:null}let W=()=>{if(h.length!==l.length)return!0;for(let q=0;q<h.length;q++)if(h[q]!==l[q])return!0;return!1},$=(q,Z)=>{let oe=new tr(q,Z,{minFilter:Mr,magFilter:Mr});return oe.texture.name="sun.shadowCache",oe},J=(q,Z)=>{let oe=e.info.render,ie=oe.triangles,ee=oe.calls;q(),Z.tris=oe.triangles-ie,Z.calls=oe.calls-ee};return t.render=function(q,Z,oe){let ie=n.shadowCache===!1||this.type===GA;if(ie&&g&&(g.dispose(),g=null,l.length=0),ie||!this.enabled||!this.autoUpdate&&!this.needsUpdate||q.length!==1||q[0]!==o)return r.call(this,q,Z,oe);let ee=o.shadow,O=ee.mapSize.x,Y=ee.mapSize.y,G=e.getRenderTarget(),V=e.getActiveCubeFace(),P=e.getActiveMipmapLevel();if(ee.map||(ee.map=$(O,Y),ee.map.texture.name=o.name+".shadowMap",ee.camera.updateProjectionMatrix()),ee.updateMatrices(o),(!g||g.width!==O||g.height!==Y)&&(g&&g.dispose(),g=$(O,Y),p=!0,k.reason="size"),M(Z),W()&&(p=!0,k.reason=k.reason||"casters"),p||m.length){let te=p||n.shadowPartial===!1?null:N(ee,O,Y);if(te){let[le,pe,ge,ve]=te;g.scissor.set(le,pe,ge-le,ve-pe),g.scissorTest=!0;for(let we of A){let xe=L(we)&&S(we,ee,O,Y,!0);xe&&(xe[0]>=ge||xe[1]>=ve||xe[2]<=le||xe[3]<=pe)&&f.push(we)}}let ce=ee.map;ee.map=g;for(let le of u)le.castShadow=!1;for(let le of f)le.castShadow=!1;try{this.needsUpdate=!0,J(()=>r.call(this,q,Z,oe),k.build)}finally{for(let le of u)le.castShadow=!0;for(let le of f)le.castShadow=!0;f.length=0,ee.map=ce,g.scissorTest=!1}for(let le of A){let pe=d.get(le);pe?(pe.matrix.copy(le.matrixWorld),pe.index=N0(le)):d.set(le,{matrix:le.matrixWorld.clone(),index:N0(le)})}l.length=0;for(let le of h)l.push(le);p=!1,k.builds++,k.builtAt=performance.now(),k.lastReason=k.reason||"indices",k.reason="",te?b.push(te):v=!0}let F=v||n.shadowPartial===!1||ee.map!==a?1:z(O,Y),_=F>.5;a=ee.map,k.copied=_?1:F,e.setRenderTarget(ee.map);let U=e.properties,ne=e.state;if(ne.setScissorTest(!1),ne.bindFramebuffer(s.READ_FRAMEBUFFER,U.get(g).__webglFramebuffer),ne.bindFramebuffer(s.DRAW_FRAMEBUFFER,U.get(ee.map).__webglFramebuffer),_)s.blitFramebuffer(0,0,O,Y,0,0,O,Y,s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT,s.NEAREST);else for(let te of b)s.blitFramebuffer(te[0],te[1],te[2],te[3],te[0],te[1],te[2],te[3],s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT,s.NEAREST);ne.bindFramebuffer(s.READ_FRAMEBUFFER,null),ne.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),b.length=0,v=!1;for(let te of u){let ce=S(te,ee,O,Y);if(!ce){v=!0;break}R(ce)&&b.push(ce)}c.children=u;let se=e.clear;e.clear=Q;try{this.needsUpdate=!0,J(()=>r.call(this,q,c,oe),k.frame)}finally{e.clear=se,c.children=[]}e.setRenderTarget(G,V,P),this.needsUpdate=!1},{stats:k,invalidate:(q="invalidate")=>{p=!0,k.reason=q},get cache(){return g}}}function Lp(e,o,n){if(!n.bbox||o.x<=0||!e.isPerspectiveCamera)return!1;let t=e.projectionMatrix.elements;if(!(t[0]>0&&t[5]>0)||t[1]||t[4])return!1;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements,s=r[0]/t[0],c=r[4]/t[5];if(!(-r[8]+s*t[8]+c*t[9]>Math.abs(s)+Math.abs(c)))return!1;let d=0;for(let m of n.uBranch.value)d=Math.max(d,m.length());let A=5+2*n.uTrunk.value.length()+4*d;return r[12]>n.bbox.max.x+A}var _p={type:"change"},eA={type:"start"},Fp={type:"end"},H0=new vi,Np=new yi,v5=Math.cos(70*ko.DEG2RAD),G0=class extends lf{constructor(o,n){super(),this.object=o,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cr.ROTATE,MIDDLE:Cr.DOLLY,RIGHT:Cr.PAN},this.touches={ONE:Sr.ROTATE,TWO:Sr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return i.phi},this.getAzimuthalAngle=function(){return i.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(j){j.addEventListener("keydown",Pe),this._domElementKeyEvents=j},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Pe),this._domElementKeyEvents=null},this.saveState=function(){t.target0.copy(t.target),t.position0.copy(t.object.position),t.zoom0=t.object.zoom},this.reset=function(){t.target.copy(t.target0),t.object.position.copy(t.position0),t.object.zoom=t.zoom0,t.object.updateProjectionMatrix(),t.dispatchEvent(_p),t.update(),s=r.NONE},this.update=(function(){let j=new X,me=new Yt().setFromUnitVectors(o.up,new X(0,1,0)),Ie=me.clone().invert(),Fe=new X,De=new Yt,yt=new X,ct=2*Math.PI;return function(At=null){let ot=t.object.position;j.copy(ot).sub(t.target),j.applyQuaternion(me),i.setFromVector3(j),t.autoRotate&&s===r.NONE&&R(I(At)),t.enableDamping?(i.theta+=d.theta*t.dampingFactor,i.phi+=d.phi*t.dampingFactor):(i.theta+=d.theta,i.phi+=d.phi);let Bt=t.minAzimuthAngle,Nt=t.maxAzimuthAngle;isFinite(Bt)&&isFinite(Nt)&&(Bt<-Math.PI?Bt+=ct:Bt>Math.PI&&(Bt-=ct),Nt<-Math.PI?Nt+=ct:Nt>Math.PI&&(Nt-=ct),Bt<=Nt?i.theta=Math.max(Bt,Math.min(Nt,i.theta)):i.theta=i.theta>(Bt+Nt)/2?Math.max(Bt,i.theta):Math.min(Nt,i.theta)),i.phi=Math.max(t.minPolarAngle,Math.min(t.maxPolarAngle,i.phi)),i.makeSafe(),t.enableDamping===!0?t.target.addScaledVector(m,t.dampingFactor):t.target.add(m),t.target.sub(t.cursor),t.target.clampLength(t.minTargetRadius,t.maxTargetRadius),t.target.add(t.cursor);let eo=!1;if(t.zoomToCursor&&v||t.object.isOrthographicCamera)i.radius=N(i.radius);else{let fe=i.radius;i.radius=N(i.radius*A),eo=fe!=i.radius}if(j.setFromSpherical(i),j.applyQuaternion(Ie),ot.copy(t.target).add(j),t.object.lookAt(t.target),t.enableDamping===!0?(d.theta*=1-t.dampingFactor,d.phi*=1-t.dampingFactor,m.multiplyScalar(1-t.dampingFactor)):(d.set(0,0,0),m.set(0,0,0)),t.zoomToCursor&&v){let fe=null;if(t.object.isPerspectiveCamera){let Ue=j.length();fe=N(Ue*A);let H=Ue-fe;t.object.position.addScaledVector(y,H),t.object.updateMatrixWorld(),eo=!!H}else if(t.object.isOrthographicCamera){let Ue=new X(w.x,w.y,0);Ue.unproject(t.object);let H=t.object.zoom;t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/A)),t.object.updateProjectionMatrix(),eo=H!==t.object.zoom;let K=new X(w.x,w.y,0);K.unproject(t.object),t.object.position.sub(K).add(Ue),t.object.updateMatrixWorld(),fe=j.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),t.zoomToCursor=!1;fe!==null&&(this.screenSpacePanning?t.target.set(0,0,-1).transformDirection(t.object.matrix).multiplyScalar(fe).add(t.object.position):(H0.origin.copy(t.object.position),H0.direction.set(0,0,-1).transformDirection(t.object.matrix),Math.abs(t.object.up.dot(H0.direction))<v5?o.lookAt(t.target):(Np.setFromNormalAndCoplanarPoint(t.object.up,t.target),H0.intersectPlane(Np,t.target))))}else if(t.object.isOrthographicCamera){let fe=t.object.zoom;t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/A)),fe!==t.object.zoom&&(t.object.updateProjectionMatrix(),eo=!0)}return A=1,v=!1,eo||Fe.distanceToSquared(t.object.position)>c||8*(1-De.dot(t.object.quaternion))>c||yt.distanceToSquared(t.target)>c?(t.dispatchEvent(_p),Fe.copy(t.object.position),De.copy(t.object.quaternion),yt.copy(t.target),!0):!1}})(),this.dispose=function(){t.domElement.removeEventListener("contextmenu",Dt),t.domElement.removeEventListener("pointerdown",se),t.domElement.removeEventListener("pointercancel",ce),t.domElement.removeEventListener("wheel",ge),t.domElement.removeEventListener("pointermove",te),t.domElement.removeEventListener("pointerup",ce),t.domElement.getRootNode().removeEventListener("keydown",we,{capture:!0}),t._domElementKeyEvents!==null&&(t._domElementKeyEvents.removeEventListener("keydown",Pe),t._domElementKeyEvents=null)};let t=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},s=r.NONE,c=1e-6,i=new hc,d=new hc,A=1,m=new X,f=new Qe,u=new Qe,h=new Qe,l=new Qe,g=new Qe,p=new Qe,b=new Qe,E=new Qe,x=new Qe,y=new X,w=new Qe,v=!1,a=[],B={},C=!1;function I(j){return j!==null?2*Math.PI/60*t.autoRotateSpeed*j:2*Math.PI/60/60*t.autoRotateSpeed}function S(j){let me=Math.abs(j*.01);return Math.pow(.95,t.zoomSpeed*me)}function R(j){d.theta-=j}function T(j){d.phi-=j}let z=(function(){let j=new X;return function(Ie,Fe){j.setFromMatrixColumn(Fe,0),j.multiplyScalar(-Ie),m.add(j)}})(),k=(function(){let j=new X;return function(Ie,Fe){t.screenSpacePanning===!0?j.setFromMatrixColumn(Fe,1):(j.setFromMatrixColumn(Fe,0),j.crossVectors(t.object.up,j)),j.multiplyScalar(Ie),m.add(j)}})(),Q=(function(){let j=new X;return function(Ie,Fe){let De=t.domElement;if(t.object.isPerspectiveCamera){let yt=t.object.position;j.copy(yt).sub(t.target);let ct=j.length();ct*=Math.tan(t.object.fov/2*Math.PI/180),z(2*Ie*ct/De.clientHeight,t.object.matrix),k(2*Fe*ct/De.clientHeight,t.object.matrix)}else t.object.isOrthographicCamera?(z(Ie*(t.object.right-t.object.left)/t.object.zoom/De.clientWidth,t.object.matrix),k(Fe*(t.object.top-t.object.bottom)/t.object.zoom/De.clientHeight,t.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),t.enablePan=!1)}})();function D(j){t.object.isPerspectiveCamera||t.object.isOrthographicCamera?A/=j:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function M(j){t.object.isPerspectiveCamera||t.object.isOrthographicCamera?A*=j:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function L(j,me){if(!t.zoomToCursor)return;v=!0;let Ie=t.domElement.getBoundingClientRect(),Fe=j-Ie.left,De=me-Ie.top,yt=Ie.width,ct=Ie.height;w.x=Fe/yt*2-1,w.y=-(De/ct)*2+1,y.set(w.x,w.y,1).unproject(t.object).sub(t.object.position).normalize()}function N(j){return Math.max(t.minDistance,Math.min(t.maxDistance,j))}function W(j){f.set(j.clientX,j.clientY)}function $(j){L(j.clientX,j.clientX),b.set(j.clientX,j.clientY)}function J(j){l.set(j.clientX,j.clientY)}function re(j){u.set(j.clientX,j.clientY),h.subVectors(u,f).multiplyScalar(t.rotateSpeed);let me=t.domElement;R(2*Math.PI*h.x/me.clientHeight),T(2*Math.PI*h.y/me.clientHeight),f.copy(u),t.update()}function q(j){E.set(j.clientX,j.clientY),x.subVectors(E,b),x.y>0?D(S(x.y)):x.y<0&&M(S(x.y)),b.copy(E),t.update()}function Z(j){g.set(j.clientX,j.clientY),p.subVectors(g,l).multiplyScalar(t.panSpeed),Q(p.x,p.y),l.copy(g),t.update()}function oe(j){L(j.clientX,j.clientY),j.deltaY<0?M(S(j.deltaY)):j.deltaY>0&&D(S(j.deltaY)),t.update()}function ie(j){let me=!1;switch(j.code){case t.keys.UP:j.ctrlKey||j.metaKey||j.shiftKey?T(2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Q(0,t.keyPanSpeed),me=!0;break;case t.keys.BOTTOM:j.ctrlKey||j.metaKey||j.shiftKey?T(-2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Q(0,-t.keyPanSpeed),me=!0;break;case t.keys.LEFT:j.ctrlKey||j.metaKey||j.shiftKey?R(2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Q(t.keyPanSpeed,0),me=!0;break;case t.keys.RIGHT:j.ctrlKey||j.metaKey||j.shiftKey?R(-2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Q(-t.keyPanSpeed,0),me=!0;break}me&&(j.preventDefault(),t.update())}function ee(j){if(a.length===1)f.set(j.pageX,j.pageY);else{let me=Je(j),Ie=.5*(j.pageX+me.x),Fe=.5*(j.pageY+me.y);f.set(Ie,Fe)}}function O(j){if(a.length===1)l.set(j.pageX,j.pageY);else{let me=Je(j),Ie=.5*(j.pageX+me.x),Fe=.5*(j.pageY+me.y);l.set(Ie,Fe)}}function Y(j){let me=Je(j),Ie=j.pageX-me.x,Fe=j.pageY-me.y,De=Math.sqrt(Ie*Ie+Fe*Fe);b.set(0,De)}function G(j){t.enableZoom&&Y(j),t.enablePan&&O(j)}function V(j){t.enableZoom&&Y(j),t.enableRotate&&ee(j)}function P(j){if(a.length==1)u.set(j.pageX,j.pageY);else{let Ie=Je(j),Fe=.5*(j.pageX+Ie.x),De=.5*(j.pageY+Ie.y);u.set(Fe,De)}h.subVectors(u,f).multiplyScalar(t.rotateSpeed);let me=t.domElement;R(2*Math.PI*h.x/me.clientHeight),T(2*Math.PI*h.y/me.clientHeight),f.copy(u)}function F(j){if(a.length===1)g.set(j.pageX,j.pageY);else{let me=Je(j),Ie=.5*(j.pageX+me.x),Fe=.5*(j.pageY+me.y);g.set(Ie,Fe)}p.subVectors(g,l).multiplyScalar(t.panSpeed),Q(p.x,p.y),l.copy(g)}function _(j){let me=Je(j),Ie=j.pageX-me.x,Fe=j.pageY-me.y,De=Math.sqrt(Ie*Ie+Fe*Fe);E.set(0,De),x.set(0,Math.pow(E.y/b.y,t.zoomSpeed)),D(x.y),b.copy(E);let yt=(j.pageX+me.x)*.5,ct=(j.pageY+me.y)*.5;L(yt,ct)}function U(j){t.enableZoom&&_(j),t.enablePan&&F(j)}function ne(j){t.enableZoom&&_(j),t.enableRotate&&P(j)}function se(j){t.enabled!==!1&&(a.length===0&&(t.domElement.setPointerCapture(j.pointerId),t.domElement.addEventListener("pointermove",te),t.domElement.addEventListener("pointerup",ce)),!Ee(j)&&(co(j),j.pointerType==="touch"?Ve(j):le(j)))}function te(j){t.enabled!==!1&&(j.pointerType==="touch"?Le(j):pe(j))}function ce(j){switch(Et(j),a.length){case 0:t.domElement.releasePointerCapture(j.pointerId),t.domElement.removeEventListener("pointermove",te),t.domElement.removeEventListener("pointerup",ce),t.dispatchEvent(Fp),s=r.NONE;break;case 1:let me=a[0],Ie=B[me];Ve({pointerId:me,pageX:Ie.x,pageY:Ie.y});break}}function le(j){let me;switch(j.button){case 0:me=t.mouseButtons.LEFT;break;case 1:me=t.mouseButtons.MIDDLE;break;case 2:me=t.mouseButtons.RIGHT;break;default:me=-1}switch(me){case Cr.DOLLY:if(t.enableZoom===!1)return;$(j),s=r.DOLLY;break;case Cr.ROTATE:if(j.ctrlKey||j.metaKey||j.shiftKey){if(t.enablePan===!1)return;J(j),s=r.PAN}else{if(t.enableRotate===!1)return;W(j),s=r.ROTATE}break;case Cr.PAN:if(j.ctrlKey||j.metaKey||j.shiftKey){if(t.enableRotate===!1)return;W(j),s=r.ROTATE}else{if(t.enablePan===!1)return;J(j),s=r.PAN}break;default:s=r.NONE}s!==r.NONE&&t.dispatchEvent(eA)}function pe(j){switch(s){case r.ROTATE:if(t.enableRotate===!1)return;re(j);break;case r.DOLLY:if(t.enableZoom===!1)return;q(j);break;case r.PAN:if(t.enablePan===!1)return;Z(j);break}}function ge(j){t.enabled===!1||t.enableZoom===!1||s!==r.NONE||(j.preventDefault(),t.dispatchEvent(eA),oe(ve(j)),t.dispatchEvent(Fp))}function ve(j){let me=j.deltaMode,Ie={clientX:j.clientX,clientY:j.clientY,deltaY:j.deltaY};switch(me){case 1:Ie.deltaY*=16;break;case 2:Ie.deltaY*=100;break}return j.ctrlKey&&!C&&(Ie.deltaY*=10),Ie}function we(j){j.key==="Control"&&(C=!0,t.domElement.getRootNode().addEventListener("keyup",xe,{passive:!0,capture:!0}))}function xe(j){j.key==="Control"&&(C=!1,t.domElement.getRootNode().removeEventListener("keyup",xe,{passive:!0,capture:!0}))}function Pe(j){t.enabled===!1||t.enablePan===!1||ie(j)}function Ve(j){switch(Ke(j),a.length){case 1:switch(t.touches.ONE){case Sr.ROTATE:if(t.enableRotate===!1)return;ee(j),s=r.TOUCH_ROTATE;break;case Sr.PAN:if(t.enablePan===!1)return;O(j),s=r.TOUCH_PAN;break;default:s=r.NONE}break;case 2:switch(t.touches.TWO){case Sr.DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;G(j),s=r.TOUCH_DOLLY_PAN;break;case Sr.DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;V(j),s=r.TOUCH_DOLLY_ROTATE;break;default:s=r.NONE}break;default:s=r.NONE}s!==r.NONE&&t.dispatchEvent(eA)}function Le(j){switch(Ke(j),s){case r.TOUCH_ROTATE:if(t.enableRotate===!1)return;P(j),t.update();break;case r.TOUCH_PAN:if(t.enablePan===!1)return;F(j),t.update();break;case r.TOUCH_DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;U(j),t.update();break;case r.TOUCH_DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;ne(j),t.update();break;default:s=r.NONE}}function Dt(j){t.enabled!==!1&&j.preventDefault()}function co(j){a.push(j.pointerId)}function Et(j){delete B[j.pointerId];for(let me=0;me<a.length;me++)if(a[me]==j.pointerId){a.splice(me,1);return}}function Ee(j){for(let me=0;me<a.length;me++)if(a[me]==j.pointerId)return!0;return!1}function Ke(j){let me=B[j.pointerId];me===void 0&&(me=new Qe,B[j.pointerId]=me),me.set(j.pageX,j.pageY)}function Je(j){let me=j.pointerId===a[0]?a[1]:a[0];return B[me]}t.domElement.addEventListener("contextmenu",Dt),t.domElement.addEventListener("pointerdown",se),t.domElement.addEventListener("pointercancel",ce),t.domElement.addEventListener("wheel",ge,{passive:!1}),t.domElement.getRootNode().addEventListener("keydown",we,{passive:!0,capture:!0}),this.update()}};var x5=18/36;function P0(e){return 2*Math.atan(x5/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(P0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var tA=-.135;function y5(e){let o=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(tA+o*(-.2068-tA))*n}var Hp=.122,Z6={w:3840,h:1600,ax:3840*(.5-tA),ay:1600*(.5+Hp)};function Gp({canvas:e}){let o=new xi(P0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:Hp,hold:1};function t(){o.setViewOffset(innerWidth,innerHeight,y5(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}t();let r=new X(3,4.45,120),s=new X(8,4.45,0);o.position.copy(r);let c=new G0(o,e);c.target.copy(s),c.enableDamping=!0,c.dampingFactor=.06,c.minDistance=6,c.maxDistance=320,c.maxPolarAngle=Math.PI*.495;let i=null,d=()=>{};function A(g){i=g.FLY,d=()=>g.syncFromCamera()}function m(g,p,b,E,x,y){return o.position.set(g,p,b),o.lookAt(E,x,y),d(),{eye:o.position.toArray(),yaw:i.yaw,pitch:i.pitch}}function f(g){if(i.on=g==="fly",i.on)c.update(),d(),c.enabled=!1;else{let b=new X;o.getWorldDirection(b),c.target.copy(o.position).addScaledVector(b,60),o.rotation.z=0,o.fov=i.fov0,t(),c.enabled=!0,c.update()}let p=document.getElementById("c-cam");p&&p.value!==g&&(p.value=g)}function u(){c.enabled=!1,o.position.copy(r),c.target.copy(s),o.up.set(0,1,0),o.lookAt(s),o.rotation.z=0,o.aspect=innerWidth/innerHeight,o.fov=i.fov0=P0(o.aspect),t(),o.updateProjectionMatrix(),i.on=!0,d();let g=document.getElementById("c-cam");g&&(g.value="fly")}let h=1.33;function l(){u(),o.position.lerpVectors(s,r,h),c.target.copy(s)}return{camera:o,controls:c,heroFov:P0,HORIZON:n,applyHorizon:t,HERO_POS:r,HERO_TARGET:s,DEFAULT_PULLBACK:h,LOOKAT:m,setCamMode:f,restoreHero:u,restoreDefault:l,bindFly:A}}var go=.008333333333333333,w5=go*go,oA=Math.exp(-.7*go),E5=28,ti=class{constructor({nx:o,ny:n,positions:t,pins:r}){this.nx=o,this.ny=n,this.rest=Float64Array.from(t),this.x=Float64Array.from(t),this.previous=Float64Array.from(t),this.velocity=new Float64Array(t.length),this.inv=new Float64Array(t.length/3).fill(1);for(let A of r)this.inv[A]=0;this.pins=r;let s=[];this.accumulator=0,this.time=0;let c=(A,m,f)=>{let u=Math.hypot(...[0,1,2].map(h=>t[A*3+h]-t[m*3+h]));s.push({a:A,b:m,length:u,compliance:f})};for(let A=0;A<n;A++)for(let m=0;m<o;m++){let f=A*o+m;m+1<o&&c(f,f+1,1e-8),A+1<n&&c(f,f+o,1e-8),m+1<o&&A+1<n&&(c(f,f+o+1,5e-8),c(f+1,f+o,5e-8)),m+2<o&&c(f,f+2,2e-4),A+2<n&&c(f,f+2*o,2e-4)}let i=s.filter(A=>this.inv[A.a]+this.inv[A.b]>0),d=i.length;this.ends=new Int32Array(d*2),this.length=new Float64Array(d),this.alpha=new Float64Array(d),this.lambda=new Float64Array(d),this.share=new Float64Array(d),this.give=new Float64Array(d*2),i.forEach((A,m)=>{this.give[m*2]=this.inv[A.a],this.give[m*2+1]=this.inv[A.b],this.ends[m*2]=A.a*3,this.ends[m*2+1]=A.b*3,this.length[m]=A.length,this.alpha[m]=A.compliance/w5,this.share[m]=1/(this.inv[A.a]+this.inv[A.b]+this.alpha[m])}),this.taut=s.filter(A=>A.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let A=0;A<this.inv.length;A++){let m=r[0],f=1/0;for(let u of r){let h=Math.hypot(...[0,1,2].map(l=>t[A*3+l]-t[u*3+l]));h<f&&(f=h,m=u)}this.tetherPin[A]=m*3,this.tetherLength[A]=f*1.015}}step(o,n,t=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(o,.1)),.1);this.accumulator+1e-10>=go;)this.substep(n,t),this.accumulator-=go}substep(o,n){let{x:t,previous:r,velocity:s,inv:c,rest:i,nx:d,ny:A}=this,m=c.length;r.set(t),this.time+=go;let f=this.time*2.6,u=this.time*4.3;for(let v=0,a=0,B=0;v<m;v++,++B===d&&(B=0,a++)){let C=v*3;if(!c[v]){t[C]=i[C],t[C+1]=i[C+1],t[C+2]=i[C+2],s[C]=s[C+1]=s[C+2]=0;continue}let I=B>0?C-3:C,S=B+1<d?C+3:C,R=a>0?C-3*d:C,T=a+1<A?C+3*d:C,z=r[S]-r[I],k=r[S+1]-r[I+1],Q=r[S+2]-r[I+2],D=r[T]-r[R],M=r[T+1]-r[R+1],L=r[T+2]-r[R+2],N=k*L-Q*M,W=Q*D-z*L,$=z*M-k*D,J=Math.sqrt(N*N+W*W+$*$)||1;N/=J,W/=J,$/=J;let re=o(r[C],r[C+1],r[C+2]),q=re[0],Z=re[1],oe=q-s[C],ie=-s[C+1],ee=Z-s[C+2],O=oe*N+ie*W+ee*$,Y=Math.sqrt(q*q+Z*Z),G=Math.max(0,Math.min(1,(3.5-Y)/1.5)),V=1+3*G*G*(3-2*G),P=i[C]*.72+i[C+2]*.61,F=G*Math.min(1.3,Y*1.35)*(.72*Math.sin(f+P+i[C+1]*.65)+.28*Math.sin(u+P*1.7-i[C+1]*1.2)),_=O+F,U=Math.max(-28,Math.min(28,1.05*V*_*Math.abs(_))),ne=(.06+.18*Math.min(10,Math.sqrt(oe*oe+ie*ie+ee*ee)))*(1+1.8*G);s[C]=(s[C]+(U*N+ne*(oe-O*N))*go)*oA,s[C+1]=(s[C+1]+(U*W+ne*(ie-O*W)-9.81)*go)*oA,s[C+2]=(s[C+2]+(U*$+ne*(ee-O*$))*go)*oA,t[C]+=s[C]*go,t[C+1]+=s[C+1]*go,t[C+2]+=s[C+2]*go}let{ends:h,give:l,length:g,alpha:p,lambda:b,share:E,tetherPin:x,tetherLength:y}=this,w=g.length;b.fill(0);for(let v=0;v<E5;v++){for(let a=0;a<w;a++){let B=h[a*2],C=h[a*2+1],I=t[C]-t[B],S=t[C+1]-t[B+1],R=t[C+2]-t[B+2],T=Math.sqrt(I*I+S*S+R*R)||1e-9,z=(g[a]-T-p[a]*b[a])*E[a];b[a]+=z;let k=z/T,Q=l[a*2]*k,D=l[a*2+1]*k;t[B]-=Q*I,t[B+1]-=Q*S,t[B+2]-=Q*R,t[C]+=D*I,t[C+1]+=D*S,t[C+2]+=D*R}for(let a=0;a<m;a++)if(c[a]){let B=a*3,C=x[a],I=y[a],S=t[B]-i[C],R=t[B+1]-i[C+1],T=t[B+2]-i[C+2],z=S*S+R*R+T*T;if(z>I*I){let k=I/Math.sqrt(z);t[B]=i[C]+S*k,t[B+1]=i[C+1]+R*k,t[B+2]=i[C+2]+T*k}t[B+1]<n&&(t[B+1]=n)}}for(let v=0;v<m;v++)if(c[v]){let a=v*3;s[a]=(t[a]-r[a])/go,s[a+1]=(t[a+1]-r[a+1])/go,s[a+2]=(t[a+2]-r[a+2])/go}}maxStretch(){return Math.max(...this.taut.map(o=>Math.hypot(...[0,1,2].map(n=>this.x[o.a*3+n]-this.x[o.b*3+n]))/o.length))}};function Pp(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),B5(e)}function B5(e){return(e.parent?e.parent.matrixWorld.clone().invert():new We).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new ht().setFromObject(e)}function Op(e,o){let n=new Map,t=[],r=new Float64Array(e.length);for(let s=0;s<o.length;s+=3){let[c,i,d]=[o[s]*3,o[s+1]*3,o[s+2]*3],A=(f,u,h)=>e[f+h]-e[u+h],m=[0,1,2].map(f=>{let u=(f+1)%3,h=(f+2)%3;return A(d,i,u)*A(c,i,h)-A(d,i,h)*A(c,i,u)});for(let f of[c,i,d])for(let u=0;u<3;u++)r[f+u]+=m[u]}for(let s=0;s<r.length;s+=3){let c=1/(Math.hypot(r[s],r[s+1],r[s+2])||1);r[s]*=c,r[s+1]*=c,r[s+2]*=c}for(let s=0;s<e.length/3;s++){let c=Math.round(e[s*3]*2e4)+","+Math.round(e[s*3+1]*2e4)+","+Math.round(e[s*3+2]*2e4),i=n.get(c);if(!i){n.set(c,[[s]]);continue}let d=i.find(([A])=>r[A*3]*r[s*3]+r[A*3+1]*r[s*3+1]+r[A*3+2]*r[s*3+2]>.15);d?d.push(s):i.push([s])}for(let s of n.values())for(let c of s)c.length>1&&t.push(c.length,...c);return Int32Array.from(t)}function Wp(e,o){for(let n=0;n<o.length;n+=o[n]+1){let t=0,r=0,s=0,c=n+1+o[n];for(let d=n+1;d<c;d++){let A=o[d]*3;t+=e[A],r+=e[A+1],s+=e[A+2]}let i=1/(Math.sqrt(t*t+r*r+s*s)||1);t*=i,r*=i,s*=i;for(let d=n+1;d<c;d++){let A=o[d]*3;e[A]=t,e[A+1]=r,e[A+2]=s}}}function I5(e){return e.garments.map(({patch:o,binding:n})=>{let t=new Int32Array(n.length),r=new Int32Array(4*t.length),s=new Float64Array(r.length),c=new Float64Array(t.length);for(let i=0;i<t.length;i++){let d=n[i];t[i]=d.id,c[i]=d.blend,r.set(d.keys,i*4),s.set(d.weights,i*4)}return{nx:o.nx,ny:o.ny,positions:Array.from(o.rest),pins:Array.from(o.pins),ids:t,keys:r,weights:s,blend:c}})}var b5=1/30;function Up(e,o,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(t){let r=this.bind(t);for(;!r.next().done;);},async prepare(t,r){let s=this.bind(t),c=performance.now();for(;!s.next().done;)performance.now()-c<4||(await r(),c=performance.now())},*bind(t){let r=t.geometry,s=r.attributes.position,c=Float32Array.from(s.array),i=s.count;t.updateWorldMatrix(!0,!1);for(let k=0;k<i;k++)c[k*3+1]=-s.getZ(k),c[k*3+2]=s.getY(k);let d=t.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),A=new e.Vector3(1,0,0).transformDirection(d),m=new e.Vector3(A.z,0,-A.x),f=k=>.208+.12*k*k,u=new Uint8Array(i),h=Int32Array.from({length:i},(k,Q)=>Q),l=k=>{for(;h[k]!==k;)h[k]=h[h[k]],k=h[k];return k},g=(k,Q)=>{u[k]&&u[Q]&&(h[l(k)]=l(Q))},p=new Map;for(let k=0;k<i;k++){k%2048||(yield);let Q=c[k*3],D=c[k*3+2];if(u[k]=Math.abs(Q)<.858&&D<f(Q)-.012,!u[k])continue;let M=Q>.704?1:0,L=Math.round(Q*1e4),N=Math.round(c[k*3+1]*1e4),W=Math.round(D*1e4),$=Math.abs(L)<5e4&&Math.abs(N)<5e4&&Math.abs(W)<5e4?(((L+5e4)*100001+(N+5e4))*100001+(W+5e4))*2+M:`${L},${N},${W},${M}`;p.has($)?g(k,p.get($)):p.set($,k)}let b=r.index?.array||Uint32Array.from({length:i},(k,Q)=>Q);for(let k=0;k<b.length;k+=3)for(let Q=0;Q<3;Q++){!Q&&!(k%6144)&&(yield);let D=b[k+Q],M=b[k+(Q+1)%3];c[D*3]>.704==c[M*3]>.704&&g(D,M)}let E=new Map;for(let k=0;k<i;k++){if(k%4096||(yield),!u[k])continue;let Q=l(k);E.has(Q)||E.set(Q,[]),E.get(Q).push(k)}let x=[...E.values()].filter(k=>k.length>150),y=.004,w=.003,v=new Map,a=new Uint8Array(i),B=(k,Q,D)=>Math.abs(k)<5e4&&Math.abs(Q)<5e4&&Math.abs(D)<5e4?((k+5e4)*100001+(Q+5e4))*100001+(D+5e4):`${k},${Q},${D}`,C=0;for(let k=0;k<x.length;k++)for(let Q of x[k]){C++%1024||(yield),a[Q]=1;let D=B(Math.floor(c[Q*3]/y),Math.floor(c[Q*3+1]/y),Math.floor(c[Q*3+2]/y));v.has(D)||v.set(D,[]),v.get(D).push({id:Q,garment:k})}for(let k=0;k<i;k++)if(u[k]&&!a[k]){C++%384||(yield);let Q=c[k*3],D=c[k*3+1],M=c[k*3+2],L=Math.floor(Q/y),N=Math.floor(D/y),W=Math.floor(M/y),$=-1,J=w*w;for(let re=-1;re<=1;re++)for(let q=-1;q<=1;q++)for(let Z=-1;Z<=1;Z++)for(let oe of v.get(B(L+re,N+q,W+Z))||[]){let ie=oe.id*3,ee=Q-c[ie],O=D-c[ie+1],Y=M-c[ie+2],G=ee*ee+O*O+Y*Y;G<J&&(J=G,$=oe.garment)}$>=0&&x[$].push(k)}yield,Pp(t),r.computeBoundingSphere(),t.boundingSphere=r.boundingSphere.clone(),t.boundingSphere.radius+=3,t.frustumCulled=!0;let I=new Int8Array(i).fill(-1);x.forEach((k,Q)=>{for(let D of k)I[D]=Q});let S=this.line=iu(r,k=>I[k]>=0);r.index&&r.setIndex(S.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let R=[];for(let k of x){let Q=1/0,D=-1/0,M=1/0;for(let oe of k)Q=Math.min(Q,c[oe*3]),D=Math.max(D,c[oe*3]),M=Math.min(M,c[oe*3+2]);let L=d.getMaxScaleOnAxis(),N=(D-Q)*L,W=Math.max(5,Math.ceil(N/.09)+1),$=Math.max(5,Math.ceil((f((Q+D)/2)-M)*L/.09)+1),J=[],re=new e.Vector3;for(let oe=0;oe<$;oe++)for(let ie=0;ie<W;ie++){let ee=Q+(D-Q)*ie/(W-1),O=oe/($-1);re.set(ee,0,f(ee)+(M-f(ee))*O).applyMatrix4(d),J.push(...re.toArray())}let q=new ti({nx:W,ny:$,positions:J,pins:[0,W-1]}),Z=[];for(let oe of k){C++%1024||(yield);let ie=c[oe*3],ee=c[oe*3+2],O=Math.max(0,Math.min(W-1.00001,(ie-Q)/(D-Q)*(W-1))),Y=Math.max(0,Math.min($-1.00001,(f(ie)-ee)/(f(ie)-M)*($-1))),G=Math.floor(O),V=Math.floor(Y),P=O-G,F=Y-V,_=[V*W+G,V*W+G+1,(V+1)*W+G,(V+1)*W+G+1],U=[(1-P)*(1-F),P*(1-F),(1-P)*F,P*F],ne=(f(ie)-ee)*L,se=Math.min(1,Math.max(0,(ne-.03)/.09));Z.push({id:oe,keys:_,weights:U,blend:se})}this.garments.push({patch:q,binding:Z,normal:m}),R.push({ids:k,w:(D-Q)*L,x:(Q+D)/2,at:oe=>[(c[oe*3]-Q)*L,(f(c[oe*3])-c[oe*3+2])*L]})}yield;let T=tu(i,R.sort((k,Q)=>k.x-Q.x),r.index?.array),z=R.map(k=>{let Q=Math.ceil(k.w*100)+1,D=new Float64Array(Q),M=new Uint16Array(Q);for(let L of k.ids)if(T[L*4+1]<900){let W=Math.min(Q-1,Math.floor(T[L*4]/100));D[W]+=T[L*4+2],M[W]++}return L=>{let N=L*100-.5,W=Math.floor(N),$=J=>{for(let re=0;re<9;re++)for(let q of[J-re,J+re])if(q>=0&&q<Q&&M[q])return D[q]/M[q];return 0};return $(W)+($(W+1)-$(W))*(N-W)}});for(let k of S.strays){let Q=-1,D=null,M=.1;R.forEach((L,N)=>{let W=L.at(k),$=Math.max(-W[0],W[0]-L.w,0);($<M||$===M&&Q>=0&&L.w<R[Q].w)&&(M=$,Q=N,D=[Math.min(L.w,Math.max(0,W[0])),Math.max(0,W[1])])}),Q>=0&&(T[k*4]=D[0]*1e4,T[k*4+1]=D[1]*1e4,T[k*4+2]=z[Q](D[0]),T[k*4+3]=Q+2)}r.setAttribute("aCloth",new e.BufferAttribute(T,4)),this.mesh=t,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((k,Q)=>k+Q.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(t){let r;try{r=new Worker(t.url,{type:"module"})}catch(m){console.warn("cloth worker unavailable, solving on the main thread",m);return}let s=this.mesh.geometry,c=s.index?Int32Array.from(s.index.array):Int32Array.from({length:this.position.count},(m,f)=>f);r.onmessage=m=>{let f=m.data;if(f.type==="ready"){this.affected=f.affected,this.normal.array.set(f.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(f.type==="result"){let u=new Float32Array(f.data),h=u.length,l=this.from;if(!this.to)this.from=u.slice();else if(this.alpha===1)this.from=this.to;else{let b=this.from,E=this.to,x=this.alpha;for(let y=0;y<h;y++)b[y]+=(E[y]-b[y])*x;l=E}let g=performance.now(),p=this.lastResultAt?(g-this.lastResultAt)/1e3:0;this.lastResultAt=g,this.to=u,this.alpha=0,this.blendDt=Math.max(f.dt||0,Math.min(p,.25),.001),this.buffer=l?l.buffer:null,this.inFlight=!1,this.lastMaxStretch=f.maxStretch}},r.onerror=m=>{console.warn("cloth worker failed, solving on the main thread",m.message||m),this.worker=null,this.workerReady=!1,this.inFlight=!1};let i=Float32Array.from(this.rest),d=I5(this),A=[c.buffer,i.buffer];for(let m of d)A.push(m.keys.buffer,m.weights.buffer,m.blend.buffer,m.ids.buffer);r.postMessage({type:"init",rest:i,index:c,garments:d,dir:t.dir,top:t.top},A),this.worker=r,this.cfg=t},step(t){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+t,b5);let c=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(c&&this.ran>8)){let[i,d]=this.cfg.state(),A=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:i,adv:d,buffer:A},A?[A]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+t/this.blendDt),c)return;let i=this.from,d=this.to,A=this.alpha,m=this.position.array,f=this.normal.array,u=this.affected;for(let h=0;h<u.length;h++){let l=u[h]*3,g=h*6;m[l]=i[g]+(d[g]-i[g])*A,m[l+1]=i[g+1]+(d[g+1]-i[g+1])*A,m[l+2]=i[g+2]+(d[g+2]-i[g+2])*A;let p=i[g+3]+(d[g+3]-i[g+3])*A,b=i[g+4]+(d[g+4]-i[g+4])*A,E=i[g+5]+(d[g+5]-i[g+5])*A,x=Math.sqrt(p*p+b*b+E*E)||1;f[l]=p/x,f[l+1]=b/x,f[l+2]=E/x}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,s=this.normal.array;for(let{patch:c,binding:i}of this.garments){c.step(t,o);for(let{id:d,keys:A,weights:m,blend:f}of i)for(let u=0;u<3;u++){let h=0;for(let l=0;l<4;l++)h+=(c.x[A[l]*3+u]-c.rest[A[l]*3+u])*m[l];r[d*3+u]=this.rest[d*3+u]+h*f,s[d*3+u]=this.restNormal[d*3+u]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Wp(this.normal.array,this.joined||=Op(this.rest,this.mesh.geometry.index.array))}}}function qp({islandTop:e,clothWorkerUrl:o,syncCloth:n,field:t=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new X(.9207,.3903,0)}},s=e;function c(E,x){let y=Math.sin(E*127.1+x*311.7)*43758.5453;return y-Math.floor(y)}let i=new Float64Array(256*6).fill(NaN);function d(E,x,y){i[E]=x,i[E+1]=y,i[E+2]=c(x,y),i[E+3]=c(x+1,y),i[E+4]=c(x,y+1),i[E+5]=c(x+1,y+1)}function A(E,x){let y=((x&15)*16+(E&15))*6;return(i[y]!==E||i[y+1]!==x)&&d(y,E,x),y+2}function m(E,x){let y=Math.floor(E),w=Math.floor(x),v=E-y,a=x-w;v=v*v*(3-2*v),a=a*a*(3-2*a);let B=A(y,w),C=i[B],I=i[B+1],S=i[B+2],R=i[B+3];return(C*(1-v)+I*v)*(1-a)+(S*(1-v)+R*v)*a}let f=fs.toHalfFloat;function u(){let E=0,x=0;for(;E===0;)E=Math.random();for(;x===0;)x=Math.random();return Math.sqrt(-2*Math.log(E))*Math.cos(2*Math.PI*x)}let h={x:NaN,y:NaN,z:NaN},l={dir:new Qe(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(E){let y=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*E+y*Math.sqrt(E)*u(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*E,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(E,x,y,w){return h.x=E,h.y=x,h.z=y,this.atPoint(h,w)},atPoint({x:E,y:x,z:y},w){let v=this.dir,a=E*v.x+y*v.y-this.adv,B=-E*v.y+y*v.x,C=m(a*.04,B*.1),I=m(a*.17+7.3,B*.24-3.1),S=.45+1*C+.35*(I-.5),R=.55+.45*Math.min(Math.max((x-s+.4)/5,0),1),T=this.U*S*R,z=(I-.5)*.45,k=Math.cos(z),Q=Math.sin(z);return w.x=T*(v.x*k-v.y*Q),w.y=T*(v.x*Q+v.y*k),w}},g={W:t[0],H:t[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Qe},uSize:{value:new Qe(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(E){this.box=E;let x=this.W*this.H;this.d=new Float32Array(x*2),this.v=new Float32Array(x*2),this.w0=new Float32Array(x);for(let y=0;y<this.H;y++)for(let w=0;w<this.W;w++)this.w0[y*this.W+w]=2*Math.PI*(1.15+.09*(m(w*.11,y*.13)-.5));this.data=new Uint16Array(x*4),this.tex=new fa(this.data,this.W,this.H,nn,Ro),this.tex.minFilter=this.tex.magFilter=on,this.tex.wrapS=this.tex.wrapT=YA,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(E.min.x,E.min.z),this.uSize.value.set(E.max.x-E.min.x,E.max.z-E.min.z)},step(E){if(!this.box)return;let{W:x,H:y,d:w,v,w0:a,data:B}=this,C=this.uSize.value.x/x,I=this.uSize.value.y/y,S=this.uMin.value.x,R=this.uMin.value.y,T=.38,z=.7,k=.16,Q=3,D=l.dir.x,M=l.dir.y,L=l.adv,N=l.U,W=.55+.45*Math.min(Math.max((s+.4-s+.4)/5,0),1),$=NaN,J=NaN,re=0,q=0,Z=0,oe=0,ie=NaN,ee=NaN,O=0,Y=0,G=0,V=0;for(let P=0;P<y;P++){let F=R+(P+.5)*I,_=F*M,U=F*D;for(let ne=0;ne<x;ne++){let se=P*x+ne,te=se*2,ce=S+(ne+.5)*C,le=ce*D+_-L,pe=-ce*M+U,ge=le*.04,ve=pe*.1,we=Math.floor(ge),xe=Math.floor(ve);if(ge-=we,ve-=xe,ge=ge*ge*(3-2*ge),ve=ve*ve*(3-2*ve),we!==$||xe!==J){$=we,J=xe;let ot=A(we,xe);re=i[ot],q=i[ot+1],Z=i[ot+2],oe=i[ot+3]}let Pe=(re*(1-ge)+q*ge)*(1-ve)+(Z*(1-ge)+oe*ge)*ve;if(ge=le*.17+7.3,ve=pe*.24-3.1,we=Math.floor(ge),xe=Math.floor(ve),ge-=we,ve-=xe,ge=ge*ge*(3-2*ge),ve=ve*ve*(3-2*ve),we!==ie||xe!==ee){ie=we,ee=xe;let ot=A(we,xe);O=i[ot],Y=i[ot+1],G=i[ot+2],V=i[ot+3]}let Ve=(O*(1-ge)+Y*ge)*(1-ve)+(G*(1-ge)+V*ge)*ve,Le=N*(.45+1*Pe+.35*(Ve-.5))*W,Dt=(Ve-.5)*.45,co=Math.cos(Dt),Et=Math.sin(Dt),Ee=Le*(D*co-M*Et),Ke=Le*(D*Et+M*co),Je=Math.sqrt(Ee*Ee+Ke*Ke),Ye=a[se],j=ne>0?te-2:te,me=ne<x-1?te+2:te,Ie=P>0?te-2*x:te,Fe=P<y-1?te+2*x:te,De=w[j]+w[me]+w[Ie]+w[Fe]-4*w[te],yt=w[j+1]+w[me+1]+w[Ie+1]+w[Fe+1]-4*w[te+1],ct=z*Je*Ee-Ye*Ye*w[te]-2*T*Ye*v[te]+Q*De,Ft=z*Je*Ke-Ye*Ye*w[te+1]-2*T*Ye*v[te+1]+Q*yt;v[te]+=ct*E,v[te+1]+=Ft*E,w[te]+=v[te]*E,w[te+1]+=v[te+1]*E;let At=Math.sqrt(w[te]*w[te]+w[te+1]*w[te+1]);At>k&&(w[te]*=k/At,w[te+1]*=k/At),B[se*4]=f(w[te]),B[se*4+1]=f(w[te+1]),B[se*4+2]=f(Je)}}this.tex.needsUpdate=!0}},p=new Qe,b=Up(qe,(E,x,y)=>(l.at(E,x,y,p),[p.x,p.y]),n?null:{url:o,dir:l.dir.toArray(),top:s,state:()=>[l.U,l.adv]});return{WIND:r,Wind:l,Grass:g,Cloth:b}}function Vp({onReport:e,onEnd:o}){let n=document.getElementById("loading"),t=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),s=-1,c=0,i=0,d=0,A="loading",m=h=>{if(!Number.isFinite(h))return;c=Math.max(c,Math.min(1,h));let l=c===1?100:Math.min(99,Math.round(c*100));l!==s&&(s=l,n?.report?.(l),t&&(t.style.transform="scaleX("+l/100+")"),r&&(r.textContent=l+"%"),n&&n.setAttribute("aria-valuenow",String(l)))},f=h=>{Number.isFinite(h)&&(i=Math.max(i,h),m(i))},u=h=>{clearInterval(d),d=setInterval(()=>{if(c>=h-5e-4){clearInterval(d);return}m(Math.max(i,c+(h-c)*.08))},120)};return m(.02),e(h=>{if(h.type==="progress"&&h.total)f(.02+.43*Math.min(1,h.loaded/h.total));else if(h.type==="stage"){let l={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[h.stage];l&&typeof h.frac=="number"?(clearInterval(d),f(l[0]+(l[1]-l[0])*Math.min(1,h.frac))):l&&(f(l[0]),u(h.stage==="warming"?.855:l[1]))}else h.type==="ready"&&(clearInterval(d),f(1))}),addEventListener("message",h=>{h.origin!==location.origin||h.source!==window.parent||!h.data||A==="done"||h.data.isola==="progress"&&typeof h.data.f=="number"&&f(Math.min(.99,h.data.f))}),{ready(){A!=="done"&&(A="done",clearInterval(d),o())},get state(){return A}}}var Kp=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Yp=e=>Math.atan2(Math.sin(e),Math.cos(e)),C5=1.9;function jp({camera:e,canvas:o,FLY:n,moving:t,groundY:r,trunk:s,onChange:c,enabled:i,lens:d=()=>{}}){let A={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},m=(G=innerWidth/innerHeight)=>{let V=Kp((G-.5)/1.1),P=A.tall,F=A.wide,_=P.fov+(F.fov-P.fov)*V,U=2*Math.atan(Math.tan(A.open*Math.PI/180)/G)*180/Math.PI;return{fov:Math.min(_,Math.max(32,U)),pitch:P.pitch+(F.pitch-P.pitch)*V}},f=0,u=G=>{G===f&&!G||(f=G,d(G,m().fov,A.near))},h=null,l=[],g="free",p=null,b=new Qf,E=new Qe;function x(G){G.updateWorldMatrix(!0,!1);let V=G.geometry;V.boundingBox||V.computeBoundingBox();let P=V.boundingBox.clone(),F=V.attributes.position,_=-1/0,U=new X,ne=(P.max.x-P.min.x)*.2,se=(P.min.z+P.max.z)/2;if(F&&F.array)for(let pe=0;pe<F.count;pe++)U.fromBufferAttribute(F,pe),Math.abs(U.x)<ne&&U.z>se&&U.y>_&&(_=U.y);Number.isFinite(_)||(_=P.min.y+(P.max.y-P.min.y)*.4);let te=G.matrixWorld.clone(),ce=new X(0,_,se+(P.max.z-se)*.15).applyMatrix4(te),le=new X().setFromMatrixColumn(te,2);le.y=0,le.normalize(),h={mat:te,inv:te.clone().invert(),bb:P,seat:ce,fwd:le}}function y(G,V=0){G.updateWorldMatrix(!0,!1);let P=G.geometry;P.boundingBox||P.computeBoundingBox();let F=P.boundingBox.clone();V&&F.expandByScalar(-V),l.push({inv:G.matrixWorld.clone().invert(),bb:F})}let w=new X,v=new X,a=new ht,B=new vi,C=new X;function I(G,V,P,F,_){if(w.copy(P.origin).applyMatrix4(G),v.copy(P.direction).transformDirection(G),a.copy(V),F){let U=new X().setFromMatrixColumn(_,0).length(),ne=new X().setFromMatrixColumn(_,1).length(),se=new X().setFromMatrixColumn(_,2).length();a.min.x-=F/U,a.max.x+=F/U,a.min.y-=F/ne,a.max.y+=F/ne,a.min.z-=F/se,a.max.z+=F/se}return B.set(w,v),B.intersectBox(a,C)?C.applyMatrix4(G.clone().invert()).distanceTo(P.origin):1/0}function S(G,V,P){if(!h||!i())return!1;let F=o.getBoundingClientRect();E.set((G-F.left)/F.width*2-1,-((V-F.top)/F.height)*2+1),e.updateMatrixWorld(),b.setFromCamera(E,e);let _=b.ray,U=h.seat.distanceTo(_.origin),ne=F.height/2/Math.tan(e.fov*Math.PI/360),se=Math.max(.05,(P?14:4)*U/ne),te=I(h.inv,h.bb,_,se,h.mat);if(!Number.isFinite(te))return!1;for(let ce of l)if(I(ce.inv,ce.bb,_,0,null)<te-.3)return!1;if(s()){let ce=s(),le=_.origin.x-ce.x,pe=_.origin.z-ce.z,ge=_.direction.x,ve=_.direction.z,we=ge*ge+ve*ve,xe=2*(le*ge+pe*ve),Pe=le*le+pe*pe-.6*.6,Ve=xe*xe-4*we*Pe;if(we>1e-9&&Ve>0){let Le=(-xe-Math.sqrt(Ve))/(2*we);if(Le>0&&Le<te-.3&&_.origin.y+_.direction.y*Le<ce.top)return!1}}return!0}let R=(G,V,P,F=new X)=>F.set(h.seat.x+h.fwd.x*P-h.fwd.z*G,h.seat.y+V,h.seat.z+h.fwd.z*P+h.fwd.x*G),T=()=>Math.atan2(-h.fwd.x,-h.fwd.z);function z(G,V,P=new X){R(0,A.up+Math.sin(V)*A.nod,A.ahead,P);let F=A.lean+A.dip*Kp((-V-.15)/.75);return P.x+=Math.sin(G)*F,P.z+=Math.cos(G)*F,P}let k=()=>{let G=T(),{pitch:V}=m();return{pos:z(G,V),yaw:G,pitch:V}};function Q(){let G=new X;h.mat.decompose(new X,new Yt,G);let V=h.seat.clone().applyMatrix4(h.inv),P=R(0,0,(h.bb.max.z-V.z)*G.z+C5+.35),F=s();if(F){let _=P.x-F.x,U=P.z-F.z,ne=Math.hypot(_,U);if(ne<F.r+.2){let se=(F.r+.2)/Math.max(ne,.001);P.x=F.x+_*se,P.z=F.z+U*se}}return P.y=Math.max(1.2,r(P.x,P.z)+1.8),{pos:P,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let D=G=>(G=Math.pow(G,.85),G*G*G*(G*(6*G-15)+10));function M(G){let V=0;for(let se=1;se<G.length;se++)V+=Math.hypot(G[se].x-G[se-1].x,G[se].z-G[se-1].z);let P=Math.min(600,Math.max(8,Math.ceil(V/.08))),F=V/P,_=[G[0]],U=1,ne=0;for(let se=1;se<P;se++){let te=G[U-1],ce=G[U],le=Math.hypot(ce.x-te.x,ce.z-te.z);for(;se*F-ne>le&&U<G.length-1;)ne+=le,U++,te=ce,ce=G[U],le=Math.hypot(ce.x-te.x,ce.z-te.z);let pe=(se*F-ne)/(le||1);_.push({x:te.x+(ce.x-te.x)*pe,z:te.z+(ce.z-te.z)*pe})}if(_.push(G.at(-1)),G.length>2)for(let se=Math.ceil(2*(.4/F)**2)+6;se--;){let te=_[0];for(let ce=1;ce<P;ce++){let le=_[ce];_[ce]={x:le.x*.5+(te.x+_[ce+1].x)*.25,z:le.z*.5+(te.z+_[ce+1].z)*.25},te=le}}return{p:_,L:V}}let L=.8,N=new X;function W(G,V,P,F,_=Yp(V.yaw-n.yaw)){let U=(F==="seated"?n.vel:N).clone().setY(0).clampLength(0,3);N.set(0,0,0),p={lens:f,T:P,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:_,end:V,way:P?M([{x:e.position.x,z:e.position.z},...G,{x:V.pos.x,z:V.pos.z}]):null,coast:U,t:0,next:F}}function $(G){let V=G.x-h.seat.x,P=G.z-h.seat.z,F=h.fwd,_=-V*F.z+P*F.x,U=V*F.x+P*F.z,ne=s(),se=_<0?-1:1,te=[];if(U<.9&&!(Math.abs(_)<1.2&&U>.2)){if(ne){let ce=R(se*2.1,0,-.3),le=ce.x-G.x,pe=ce.z-G.z,ge=Math.min(1,Math.max(0,((ne.x-G.x)*le+(ne.z-G.z)*pe)/(le*le+pe*pe||1)));Math.hypot(G.x+le*ge-ne.x,G.z+pe*ge-ne.z)<1.1&&(se=-se)}(Math.abs(_)<1.6||U<-.6)&&te.push(R(se*2.15,0,-.3)),te.push(R(se*1.35,0,.95))}else U>1.1&&te.push(R(Math.max(-.5,Math.min(.5,_)),0,.9));return{list:te,way:se}}function J(){let{list:G,way:V}=$(e.position),P=k(),F=Yp(P.yaw-n.yaw);Math.abs(F)>2.6&&F*V>0&&(F-=V*2*Math.PI);let _=0,U=e.position;for(let ne of[...G,P.pos])_+=Math.hypot(ne.x-U.x,ne.z-U.z),U=ne;W(G,P,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(_,.62),2.2+.75*Math.abs(F))),"seated",F)}function re(G){!h||g==="in"||g==="seated"||(g="in",c(!0),G?(W([],k(),0,"seated"),Z(0)):J())}function q(){if(g!=="seated"&&g!=="in")return;let G=g==="seated"||e.position.distanceTo(h.seat)<1.6,V=Q(),P=G?[]:$(e.position).list;W(P,V,G?1.7:2.2,"free"),g="out",c(!1)}function Z(G){if(g!=="free"){if((g==="seated"||g==="in")&&t()&&q(),n.vel.set(0,0,0),p){let V=p;V.t=Math.min(V.T,V.t+G);let P=V.T>0?V.t/V.T:1,F=D(P),{from:_,end:U}=V;if(P<1){let{p:ne}=V.way,se=V.t<L?V.t*(1-V.t/L)**3:0,te=F*(ne.length-1),ce=Math.min(ne.length-2,Math.floor(te)),le=te-ce;N.copy(e.position),e.position.set(ne[ce].x+(ne[ce+1].x-ne[ce].x)*le+V.coast.x*se,_.y+(U.pos.y-_.y)*F,ne[ce].z+(ne[ce+1].z-ne[ce].z)*le+V.coast.z*se),G>0&&N.subVectors(e.position,N).divideScalar(G),n.yaw=_.yaw+V.turn*F,n.pitch=_.pitch+(U.pitch-_.pitch)*F}else e.position.copy(U.pos),n.yaw=_.yaw+V.turn,n.pitch=U.pitch,N.set(0,0,0);n.lookX=n.lookY=0,u(V.lens+((V.next==="seated"?1:0)-V.lens)*F),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),V.t>=V.T&&(g=V.next,p=null);return}g==="seated"&&(u(1),n.pitch=Math.max(A.down,Math.min(A.high,n.pitch)),z(n.yaw,n.pitch,e.position),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let oe=null,ie=0,ee=0,O=!1;o.addEventListener("pointerdown",G=>{G.isPrimary&&G.button===0&&(oe={id:G.pointerId,x:G.clientX,y:G.clientY,t:performance.now()})}),addEventListener("pointerup",G=>{let V=oe;if(oe=null,!V||G.pointerId!==V.id)return;let P=G.pointerType!=="mouse",F=P?12:6;Math.hypot(G.clientX-V.x,G.clientY-V.y)>F||performance.now()-V.t>600||g==="free"&&S(G.clientX,G.clientY,P)&&re(!1)}),o.addEventListener("pointermove",G=>{if(G.pointerType!=="mouse"||G.buttons){O&&Y(!1);return}let V=G.clientX,P=G.clientY,F=()=>{ie=performance.now(),Y(g==="free"&&S(V,P,!1))};clearTimeout(ee),performance.now()-ie>60?F():ee=setTimeout(F,60)}),o.addEventListener("pointerleave",()=>Y(!1));function Y(G){G!==O&&(O=G,document.body.classList.toggle("over-bench",G))}return{addBench:x,addOccluder:y,tick:Z,sit:re,stand:q,pose:k,headAt:z,holds:()=>g!=="free",release(){g!=="free"&&(g="free",p=null,u(0),c(!1))},refit(){f&&d(f,m().fov,A.near)},lens:m,get state(){return g},ready:()=>!!h&&i(),far:G=>h?Math.hypot(G.x-h.seat.x,G.z-h.seat.z):1/0,get info(){return h&&{seat:h.seat.toArray(),fwd:h.fwd.toArray(),ground:r(h.seat.x,h.seat.z)}},LOOK:A}}function Jp(e,o){let n=e.matrixWorld.clone().invert(),t=new We,r=ki(n),s=new Ao,c=new ht,i=new X,d=new X,A=[],m=new WeakMap;function f(p){if(!p.isPerspectiveCamera||p.isArrayCamera||!e.visible)return 0;p.updateWorldMatrix(!0,!1),t.multiplyMatrices(n,p.matrixWorld),i.setFromMatrixPosition(t);let b=i.z>o.z[1]?1:i.z<o.z[0]?-1:0;if(!b||i.y<.2||i.y>3.2)return 0;let E=o.z[b>0?1:0];if(Math.abs(i.z-E)>5)return 0;t.multiply(p.projectionMatrixInverse);for(let x=0;x<4;x++)if(d.set(x&1?1:-1,x&2?1:-1,-1).applyMatrix4(t),(d.z-E)*b<.1||(d.sub(i),d.z*b>=0)||(d.multiplyScalar((E-.4*b-i.z)/d.z).add(i),!(d.x>o.x[0]+.6&&d.x<o.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return b}function u(p){p?.visible&&(p.visible=!1,A.push(p))}function h(p,b){if(!p.visible||p.castShadow||!p.geometry.boundingBox)return;let E=m.get(p);E||(p.updateWorldMatrix(!0,!1),E=p.geometry.boundingBox.clone().applyMatrix4(t.multiplyMatrices(n,p.matrixWorld)),m.set(p,E)),(b>0?E.max.z<o.z[1]-1.5:E.min.z>o.z[0]+1.5)&&u(p)}function l(p,b,E,x,y){let w=f(p);if(w){if(u(b),y){t.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(t);let v=o.z[w>0?1:0],a=(B,C)=>{!B.visible||!B.geometry.boundingBox||(c.copy(r.local(B,C)),w>0?c.min.z=Math.max(c.min.z,v-.45):c.max.z=Math.min(c.max.z,v+.45),(c.isEmpty()||!s.intersectsBox(c))&&r.omit(B))};for(let{mesh:B,drift:C}of y)a(B,C);for(let B of E)a(B.mesh,1.05);for(let B of x)for(let C of B.meshes)a(C,1.05);return}for(let v of E)h(v.mesh,w);for(let v of x)for(let a of v.meshes)h(a,w)}}function g(){for(r.end();A.length;)A.pop().visible=!0}return{covered:f,begin:l,end:g}}function Xp({world:e,camera:o,FLY:n,CTL:t,HORIZON:r,applyHorizon:s,doorButton:c,dev:i=!1}){let d={position:o.position.clone(),turn:o.quaternion.clone()},A=()=>new Promise(C=>{let I=setTimeout(C,120);requestAnimationFrame(()=>setTimeout(()=>{clearTimeout(I),C()},0))}),m=null,f=null,u=null,h=null,l=!1,g=!1,p=null,b=0,E=0,x=!1,y=document.createElement("style");y.textContent=".brush-in :is(.seat-chip, #fps, #hud, #turn) { display: none !important; }";let w=C=>{C.key==="Escape"&&l&&(C.stopImmediatePropagation(),C.preventDefault(),v.leave())},v={load:()=>import("./brush-R3XLPB5K.js"),onLeave:null,get ready(){return!!f},get active(){return l},get busy(){return l&&(g||f.shown<1||!!u?.twin.busy)},get held(){return l&&g},get world(){return f},get other(){return u},want(){let C=b;return m||=(async()=>{let[I,S]=await Promise.all([v.load(),e()]);h=I,x=!!S.touch;let R=await I.createBrush(S,A);return await R.prepare(),C!==b?(R.dispose(),!1):(R.room&&(u=I.createOtherSide({house:S.house,painted:R,camera:o,renderer:S.renderer,FLY:n,touch:x,onHome:()=>B()})),f=R,!0)})().catch(I=>(console.warn("the painted island stays shut",I),i&&(window.BRUSH_ERR=String(I?.stack||I)),C===b&&(m=null),!1))},enter(C={}){return f?a(C):v.want().then(I=>I&&a(C))},leave(){!l||g||u?.twin.busy||(g=!0,f.close(),c().hide(),t.releaseMovement())},forget(){return l?!1:(b++,f?.dispose(),f=u=null,m=null,!0)},draw(C){let I=E?Math.min(.1,(C-E)/1e3):0;E=C,f.draw(C),g?f.shown<=0&&B():u?.twin.busy&&u.twin.after(I)}};function a({onGone:C=null,at:I=null,eye:S,look:R}){if(l)return!1;if(f.under(!!C),p=C,y.isConnected||document.head.append(y),d.scroll=document.body.classList.contains("scroll-in"),document.body.classList.remove("scroll-in"),document.body.classList.add("brush-in"),Object.assign(d,{yaw:n.yaw,pitch:n.pitch,ground:n.ground,on:n.on,hold:r.hold,near:o.near,fov:o.fov}),d.position.copy(o.position),d.turn.copy(o.quaternion),t.releaseMovement(),n.on=!0,r.hold=1,o.fov=n.fov0,u?.pen(!0),E=0,u&&I&&!S)o.near=.08,s(),n.ground=u.walk,u.twin.step(I,window.SCROLL?.doors[1]?.through);else{let T=h.arrival(o.aspect);n.ground=u?.walk||null,o.near=1.5,s(),o.position.set(...S||T.eye),o.lookAt(...R||T.look),t.syncFromCamera()}return f.shown=0,f.open(),g=!1,l=!0,c().hide(),addEventListener("keydown",w,!0),!0}function B(){let C=p?f.veil():null,I=p;p=null,f.under(!1),l=g=!1,removeEventListener("keydown",w,!0),document.body.classList.remove("brush-in","scroll-in"),d.scroll&&document.body.classList.add("scroll-in"),t.releaseMovement(),u?.pen(!1),u?.twin.rest(),u?.walk.shut(),c().hide(),n.on=d.on,n.ground=d.ground,r.hold=d.hold,o.near=d.near,o.fov=d.fov,s(),o.position.copy(d.position),n.yaw=d.yaw,n.pitch=d.pitch,o.quaternion.copy(d.turn),o.updateMatrixWorld(),I?.({veil:C}),v.onLeave?.()}return v}var S5="6.0.21",M5="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function $p(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var n2=typeof window>"u";function Q5(e,o){if(!o)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),t=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,s=t?parseInt(t[1],10):void 0;return r!==void 0&&s!==void 0?r>=7&&s>r?s:r:r??s}var Yn=(()=>{if(n2)return;let{userAgent:e,platform:o,maxTouchPoints:n}=window.navigator,t=/(iphone|ipod|ipad)/i.test(e),r=o==="iPad"||o==="MacIntel"&&n>0,s=/android/i.test(e),c=Q5(e,t||r);return{isIpad:r,isMobile:s||t||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:c}})(),Zp=34962;function R5(e,o,n){if(!n)return[o];let t="801621810",r="8016218135",s="80162181161",c=Yn?.isIpad?[["a7",s,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",t,15],["a12x",t,15],["a12z",t,15],["a14",t,15],["a15",t,15],["a16",t,15],["a17 pro",t,15],["m1",t,15],["m2",t,15],["m3",t,15],["m4",t,15],["m5",t,15]]:[["a7",s,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",t,15],["a12",t,15],["a13",t,15],["a14",t,15],["a15",t,15],["a16",t,15],["a17 pro",t,15],["a18",t,15],["a18 pro",t,15],["a19",t,15],["a19 pro",t,15]];if(!(Yn?.iOSVersion!==void 0&&Yn.iOSVersion>=14)){let i=z5(e);if(i==="80162181255")c=c.filter(([,,d])=>d>=14);else{let d=c.filter(([,A])=>A===i);d.length&&(c=d)}}return c=T5(c,Yn?.iOSVersion,!!Yn?.isIpad),c.map(([i])=>`apple ${i} gpu`)}var k5=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function D5(e,o){let n=k5.findLast(t=>e>=t.minIOS);return n?o?n.ipad:n.iphone:0}function T5(e,o,n){if(!o)return e;let t=D5(o,n);return t?e.filter(([r])=>{if(r.startsWith("m"))return!0;let s=/^a(\d+)/.exec(r);return s?parseInt(s[1],10)>=t:!0}):e}function z5(e){let o=e.createShader(35633),n=e.createShader(35632),t=e.createProgram();if(!(n&&o&&t))return;e.shaderSource(o,`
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
  `),e.compileShader(o),e.compileShader(n),e.attachShader(t,o),e.attachShader(t,n),e.linkProgram(t),e.detachShader(t,o),e.detachShader(t,n),e.deleteShader(o),e.deleteShader(n),e.useProgram(t);let r=e.createBuffer();e.bindBuffer(Zp,r),e.bufferData(Zp,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let s=e.getAttribLocation(t,"aPosition");e.vertexAttribPointer(s,3,5126,!1,0,0),e.enableVertexAttribArray(s),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let c=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,c),e.deleteProgram(t),e.deleteBuffer(r),c.join("")}function L5(e,o,n){return o==="apple gpu"?R5(e,o,n):[o]}function oi(e){"@babel/helpers - typeof";return oi=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(o){return typeof o}:function(o){return o&&typeof Symbol=="function"&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},oi(e)}function _5(e,o){if(oi(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var t=n.call(e,o||"default");if(oi(t)!="object")return t;throw TypeError("@@toPrimitive must return a primitive value.")}return(o==="string"?String:Number)(e)}function F5(e){var o=_5(e,"string");return oi(o)=="symbol"?o:o+""}function N5(e,o,n){return(o=F5(o))in e?Object.defineProperty(e,o,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[o]=n,e}var e2=class extends Error{constructor(...e){super(...e),N5(this,"name","OutdatedBenchmarksError")}};function H5(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var nA=[],t2=[];function G5(e,o){if(e===o)return 0;let n=e;e.length>o.length&&(e=o,o=n);let t=e.length,r=o.length;for(;t>0&&e.charCodeAt(t-1)===o.charCodeAt(r-1);)t--,r--;let s=0;for(;s<t&&e.charCodeAt(s)===o.charCodeAt(s);)s++;if(t-=s,r-=s,t===0)return r;let c,i=0,d,A,m=0,f=0;for(;m<t;)t2[m]=e.charCodeAt(s+m),nA[m]=++m;for(;f<r;)for(c=o.charCodeAt(s+f),d=f++,i=f,m=0;m<t;m++)A=c===t2[m]?d:d+1,d=nA[m],i=nA[m]=d>i?A>i?i+1:A:A>d?d+1:A;return i}function P5(e){return e.split(/[.,()[\]/\s]/g).sort().filter((o,n,t)=>n===0||o!==t[n-1]).join(" ")}function O5(e,o=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:o,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function W5(e){return e!=null}var r2=async({mobileTiers:e=[0,15,30,60],desktopTiers:o=[0,15,30,60],override:n={},glContext:t,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:s=`https://unpkg.com/@pmndrs/detect-gpu@${S5}/dist/benchmarks`}={})=>{let c={},i=!1;if(n2)return{tier:0,type:"SSR"};let{isIpad:d=!!Yn?.isIpad,isMobile:A=!!Yn?.isMobile,screenSize:m=window.screen,loadBenchmarks:f=async v=>{let[a,...B]=await fetch(`${s}/${v}`).then(C=>C.json());if(parseInt(a.split(".")[0],10)<4)throw new e2("Detect GPU benchmark data is out of date. Please update to version 4x");return B}}=n,{renderer:u}=n,h=v=>{let a=A?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let B of a)if(v.includes(B))return B};async function l(v){let a=h(v);if(!a)return;let B=`${A?"m":"d"}-${a}${d?"-ipad":""}.json`,C=c[B]=c[B]??f(B),I;try{I=await C}catch(J){if(J instanceof e2)throw J;i=!0;return}let S=H5(v),R=I.filter(([,J])=>J===S);R.length||(R=I.filter(([J])=>J.includes(v)));let T=R.length;if(T===0)return;let z=P5(v),[k,,,,Q]=T>1?R.map(J=>[J,G5(z,J[2])]).sort(([,J],[,re])=>J-re)[0][0]:R[0],D=Number.MAX_VALUE,M,{devicePixelRatio:L}=window,N=m.width*L*m.height*L;for(let J of Q){let[re,q]=J,Z=re*q,oe=Math.abs(N-Z);oe<D&&(D=oe,M=J)}if(!M)return;let[,,W,$]=M;return[D,W,k,$]}let g=(v,a,B,C,I)=>({device:I,fps:C,gpu:B,isMobile:A,tier:v,type:a}),p,b="";if(u)u=$p(u),p=[u];else{let v=t||O5(Yn?.isSafari12,r);if(!v)return g(0,"WEBGL_UNSUPPORTED");let a=Yn?.isFirefox?null:v.getExtension("WEBGL_debug_renderer_info");if(u=a?v.getParameter(a.UNMASKED_RENDERER_WEBGL):v.getParameter(v.RENDERER),!u)return g(1,"FALLBACK");b=u,u=$p(u),p=L5(v,u,A)}if(!A&&u==="apple gpu")return g(o2(60,o),"BENCHMARK","apple m-series",60);let E=(await Promise.all(p.map(l))).filter(W5).sort(([v=Number.MAX_VALUE,a],[B=Number.MAX_VALUE,C])=>v===B?a-C:v-B);if(!E.length){let v=u.replace(/,/g,""),a=M5.find(B=>v.includes(B));return a?g(0,"BLOCKLISTED",a):i?g(1,"BENCHMARK_FETCH_FAILED",`${u} (${b})`):g(1,"FALLBACK",`${u} (${b})`)}let[,x,y,w]=E[0];return x===-1?g(0,"BLOCKLISTED",y,x,w):g(o2(x,A?e:o),"BENCHMARK",y,x,w)};function o2(e,o){for(let n=o.length-1;n>=0;n--)if(e>=o[n])return n;return 0}var rA=5e4,a2=e=>e.isInterleavedBufferAttribute?e.data:e,aA=e=>{let o=e.getWorldScale(new X);return Math.max(o.x,o.y,o.z)||1};function s2(e,o){let n=new Set;for(let r of o){for(let s of Object.values(r.geometry.attributes))n.add(a2(s));r.geometry.index&&n.add(r.geometry.index)}let t=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(s=>n.has(a2(s)))&&t.push(r)}),t}function i2(e,o,{workerUrl:n,ratio:t=.2,error:r=.03,far:s=null,farOnly:c=[],keep:i=new Set}){return new Promise((d,A)=>{let m;try{m=new Worker(n,{type:"module"})}catch(p){A(p);return}let f=[],u=performance.now(),h=0,l=(p,b,E,x)=>{let y=p.geometry,w=y.index,v=y.attributes.position;if(!w||!w.array||!v||y.groups.length)return;let a=v.count,B=new Float32Array(a*3);for(let I=0;I<a;I++)B[I*3]=v.getX(I),B[I*3+1]=v.getY(I),B[I*3+2]=v.getZ(I);let C=new Uint32Array(w.array);f.push({id:h,o:p,level:b,before:C.length/3,n:a}),m.postMessage({id:h++,index:C,positions:B,target:Math.max(3,Math.floor(C.length*E/3)*3),error:x/aA(p),lock:b==="near"},[C.buffer,B.buffer])};for(let p of e)l(p,"near",p.userData.lightenRatio||t,p.userData.lightenError||r),s&&l(p,"far",s.ratio,s.error);if(s)for(let p of c)l(p,"far",s.ratio,s.error);if(!f.length){m.terminate(),d([]);return}let g=new Map;m.onerror=p=>{m.terminate(),A(p.error||new Error(p.message))},m.onmessage=({data:{id:p,index:b}})=>{if(g.set(p,b),g.size<f.length)return;m.terminate();for(let y of o)y.geometry.dispose();let E=new Map;for(let y of f){let w=g.get(y.id),v=new Se(y.n<=65536?new Uint16Array(w):w,1),a=y.o.userData.lod||(y.o.userData.lod={near:y.o.geometry.index,far:null,on:"near"});y.level==="near"?(y.o.geometry.setIndex(v),a.near=v):a.far=v;let B=E.get(y.o)||E.set(y.o,[y.o.name,y.before,y.before,y.before]).get(y.o);B[y.level==="near"?2:3]=w.length/3}for(let y of o)i.has(y.geometry)||xa(y,new Set);let x=[...E.values()];x.forEach(y=>y.push(Math.round(performance.now()-u))),d(x)}})}function c2(e){return e.filter(o=>o.geometry.index&&o.geometry.index.array&&o.geometry.attributes.position&&!o.geometry.groups.length).map(o=>{let n=o.geometry.attributes.position,t=n.count,r=new Float32Array(t*3);for(let s=0;s<t;s++)r[s*3]=n.getX(s),r[s*3+1]=n.getY(s),r[s*3+2]=n.getZ(s);return{o,positions:r,index:new Uint32Array(o.geometry.index.array),n:t,scale:aA(o)}})}function l2(e,{workerUrl:o,ratio:n=.04,error:t=.4,fine:r=null}){return new Promise((s,c)=>{let i;try{i=new Worker(o,{type:"module"})}catch(u){c(u);return}let d=performance.now(),A=new Map,m=[];for(let u of e)if(u.before=u.index.length/3,m.push({j:u,ratio:n,error:t}),r)for(let h of r.errors)m.push({j:u,ratio:0,error:h,fine:!0});let f=m.length;if(!f){i.terminate(),s([]);return}i.onerror=u=>{i.terminate(),c(u.error||new Error(u.message))},i.onmessage=({data:{id:u,index:h}})=>{let{j:l,error:g,fine:p}=m[u],b=new Se(l.n<=65536?new Uint16Array(h):h,1),E=A.get(l)||A.set(l,[l.o.name,l.before,0]).get(l),x=l.o.userData.lod||(l.o.userData.lod={near:l.o.geometry.index,far:null,on:"near"});if(p?((E.fine||={})[g]=h.length/3,h.length<x.near.count/2&&((x.fine||=[]).push({error:g,index:b}),x.fine.sort((y,w)=>y.error-w.error))):(x.far=b,E[2]=h.length/3),--f===0){if(i.terminate(),r)for(let{o:w}of e){let{near:v,fine:a}=w.userData.lod;a&&q5(w,r.moving.includes(w)?a.at(-1).index:v)}let y=[...A.values()];y.forEach(w=>w.push(Math.round(performance.now()-d))),s(y)}},m.forEach(({j:u,ratio:h,error:l},g)=>{let p=m[g+1]?.j!==u,b=p?u.index:u.index.slice(),E=p?u.positions:u.positions.slice();i.postMessage({id:g,index:b,positions:E,target:Math.max(3,Math.floor(u.before*h)*3),error:l/u.scale,lock:!1},[b.buffer,E.buffer]),p&&(u.index=u.positions=null)})})}var U5=e=>{let o=e.getWorldScale(new X),n=Math.max(o.x,o.y,o.z);return n/Math.min(o.x,o.y,o.z)<1.01?null:o.toArray().map(t=>t/n)};function sA(e){return e.filter(o=>(o.userData.lod?.near||o.geometry.index)?.array&&o.geometry.attributes.position&&!o.geometry.groups.length).map(o=>{let n=o.geometry,t=n.attributes.position.count,r=s=>{let c=new Float32Array(t*s.itemSize);for(let i=0,d=0;i<t;i++)for(let A=0;A<s.itemSize;A++)c[d++]=s.getComponent(i,A);return c};return{o,n:t,index:new Uint32Array((o.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:aA(o),stretch:U5(o),attributes:Object.keys(n.attributes).filter(s=>s!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(s)).map(s=>({name:s,size:n.attributes[s].itemSize,array:r(n.attributes[s])}))}})}function iA(e,o=3e3,n=()=>!1){let t=new Map,r=[];e.traverse(c=>{c.isMesh&&t.set(c.geometry,(t.get(c.geometry)||0)+1)});let s=c=>{for(;c;c=c.parent)if(c.userData.graded)return!0;return!1};return e.traverse(c=>{let i=c.geometry;!c.isMesh||!c.frustumCulled||/grass/.test(c.name)||c.isSkinnedMesh||c.isInstancedMesh||c.isBatchedMesh||i.isInstancedBufferGeometry||Array.isArray(c.material)||!i.index||(c.userData.lod?.near||i.index).count<o*3||i.groups.length||i.morphAttributes.position||i.drawRange.start||i.drawRange.count!==1/0||c.onBeforeRender!==la.prototype.onBeforeRender||t.get(i)>1||i.userData.dynamic||c.userData.dynamic||c.userData.lod?.fine||Object.values(i.attributes).some(d=>d.isInstancedBufferAttribute||d.usage===gi)||s(c)||n(c)||r.push(c)}),r}function A2(e,{workerUrl:o,errors:n=[.003,.006,.01,.02],each:t=()=>{}}){return new Promise((r,s)=>{if(!e.length){r([]);return}let c;try{c=new Worker(o,{type:"module"})}catch(f){s(f);return}let i=[],d=performance.now(),A=0,m=()=>{let{o:f,index:u,positions:h,attributes:l,scale:g,stretch:p}=e[A];c.postMessage({mesh:{index:u,positions:h,attributes:l,scale:g,stretch:p,errors:n,keep:f.userData.keepThin??.5}})};c.onerror=f=>{c.terminate(),s(f.error||new Error(f.message))},c.onmessage=({data:f})=>{let u=e[A],h=u.o.userData.lod||={near:u.o.geometry.index,far:null,on:"near"},l=h.near.count,g=[u.o.name,u.index.length/3,l/3];f.forEach((p,b)=>{p.length>l/1.5||(l=p.length,g.push(l/3),(h.fine||=[]).push({error:n[b],index:new Se(u.n<=65536?new Uint16Array(p):p,1)}))}),i.push(g),t(u),u.index=u.positions=u.attributes=null,++A<e.length?m():(c.terminate(),i.ms=Math.round(performance.now()-d),r(i))},m()})}function q5(e,o){let n=null;e.userData.castIndex=o,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(o)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function Kr({at:e=80,back:o=65}){let n=[],t=new X,r=new X;function s(u){u.geometry.boundingSphere||u.geometry.computeBoundingSphere(),n.push(u)}let c=!1;function i(u){c=!1;for(let h of n){let l=h.userData.lod;if(!l||!l.far)continue;t.copy(h.geometry.boundingSphere.center).applyMatrix4(h.matrixWorld),h.getWorldScale(r);let g=t.distanceTo(u.position)-h.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);l.on==="near"&&g>e?(h.geometry.setIndex(l.far),l.on="far",c=!0):l.on==="far"&&g<o&&(h.geometry.setIndex(l.near),l.on="near",c=!0)}}function d(u){return i(u),c}function A(){for(let u of n){let h=u.userData.lod;h&&h.far&&h.on==="near"&&u.geometry.setIndex(h.far)}}function m(){for(let u of n){let h=u.userData.lod;if(h&&h.far&&h.on==="near"){let l=h.drawn||h.near;u.geometry.index!==l&&u.geometry.setIndex(l)}}}function f(u,h,l=1/3){for(let g of n){let p=g.userData.lod;if(!p.fine)continue;t.copy(g.geometry.boundingSphere.center).applyMatrix4(g.matrixWorld),g.getWorldScale(r);let b=t.distanceTo(u.position)-g.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),E=p.on==="far"?p.far:p.near;for(let{error:x,index:y}of p.fine)y.count<E.count&&b>(p.drawn===y?.9:1)*x*h/l&&(E=y);p.drawn=E,g.geometry.index!==E&&g.geometry.setIndex(E)}}return{add:s,update:d,meshes:n,mirror:A,main:m,eye:f}}var Zn=typeof WebAssembly=="object"&&pc.supported,Yo=Zn?pc:zo;Zn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Jo="v823",CA="v797",I2,V5=new Promise(e=>{I2=e}),tt=new URLSearchParams(location.search).has("dev");tt&&document.body.classList.add("dev");var b2=Promise.resolve(wh).then(yu),He=new URLSearchParams(location.search),Go=matchMedia("(hover: none) and (pointer: coarse)").matches,ft={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=ft;ft.slim=y1;var Me=(()=>{try{return new hf({powerPreference:Go?"high-performance":"default",antialias:He.has("aa"),preserveDrawingBuffer:He.has("capture")})}catch(e){throw Vn("This browser could not start WebGL 2 for the island."),e}})();Me.debug.checkShaderErrors=tt;var{WORLD_URL:C2,GLB_URL:S2,GLB_ABS:hA,GLB_BYTES:d2,MEADOW_URL:K5,MEADOW_ABS:M2,MEADOW_SOURCE:SA,MEADOW_REST_URL:Y5,MEADOW_REST_ABS:Q2}=O1(He,tt,Go&&Zn);window.WORLD_URL=C2;Go&&$l(Me,4);zf(Me,{size:Go?512:1024});var sc=Vp({onReport:Bh,onEnd:()=>{dn.readyAt||(dn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),d0?1800:300)}}),j5=performance.now(),R2=(async()=>{let e=d0?await Ih(hA,Jo,d2):null;return Ti({url:S2,abs:hA,blob:e,size:d2,cache:!C2&&!tt&&!e?"background":!1},(o,n)=>Jt({type:"progress",loaded:o,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),Vn("The island could not load."),null));xm(Me);Me.shadowMap.enabled=!0;Me.shadowMap.type=HA;var $n=!Go&&!He.get("tier")&&!He.has("capture")?await r2({glContext:Me.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,MA=!!($n&&$n.type==="BENCHMARK"&&$n.tier<=1),J5=MA||!Zn;Zn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");$n&&console.info(`gpu: ${$n.gpu||"?"} rank ${$n.tier} (${$n.type})${$n.fps?" (~"+$n.fps+" fps in the table)":""}${MA?" - the light tier":""}`);var k2=!1,mn=yp({renderer:Me,q:He,touchFirst:Go,dev:tt,knobs:ft,mirrorTarget:()=>$o&&$o.getRenderTarget(),onDprChange:()=>{k2&&xo.resize()},light:J5,hooks:{samples:e=>{let o=xo.samples;return xo.setSamples(e),o},kuwHalf:e=>{let o=xo.kuwaharaHalf;return xo.setKuwaharaHalf(e),o},bladeNear:e=>{let o=oc.value;return oc.value=e,Bc({near:e,far:LA.value,from:Ai.value.x,to:Ai.value.y,feet:_A.value}),o}}}),Ce=mn.memory,dn=mn.TIER;Ce&&$l(Me,4);window.TIER=dn;window.applyDpr=mn.applyDpr;Object.assign(Me.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Me.setDrawingBufferSize(innerWidth,innerHeight,mn.fitDpr(mn.dpr));addEventListener("resize",mn.requestResize);Me.toneMapping=VA;Me.outputColorSpace=Io;document.getElementById("app").appendChild(Me.domElement);var Re=new Aa;He.has("noorder")||k1(qe,Me,Re);var mA=null,no=sm(),D2=e=>{let o=window.HOUSE_WALK;return o?.ajar?o.windows?.glass(e)||null:ci?.from(e.position)?ci:null},X5=Jh(Re,cr,ft,D2,()=>xA,no,e=>ft.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>mA?.from(e.position)?mA:null);Re.background=new at("#8b95ab");Re.fog=new mf("#98a0b2",900,3400);var T2={value:null},ui={value:new X(.84,.242,.485).normalize()},QA={value:1},oa=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Jo)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);return xu(await e.arrayBuffer())}).catch(e=>{throw Vn("The island could not load."),e});mA=lm(oa.island);var ts={...oa.profile,originalGround:oa.ground},ro=s1?i1(oa.island,.02,{trunk:ps}):null,z2=ts.offsets[de.nodes.house],ze={state:"idle",pending:!1,door:null,load:()=>{}},Vt={value:1};for(let e of Object.values(u0.views))for(let o of["eye","target"])e[o][1]+=z2;var ea=[],ic={value:new bf().load("./interior-warm.webp?v="+CA)};Ce&&(ic.value.userData.halved=!0);ea.push(ic.value);ic.value.colorSpace=Io;var ss=He.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,$5=!Ce&&(!ss||tt||He.has("capture")),hn=Gf({scene:Re,build:CA,phone:Ce&&!(tt&&He.get("phonesky")==="0"),visibleSun:ui,visibleSunOn:QA,billow:$5,still:ss,halve:e=>{Ce?Di(e,1024):tt&&He.get("sky")==="half"&&Di(e,1024)}});ea.push(hn.panoTex);hn.billowTex&&ea.push(hn.billowTex);T2.value=hn.panoTex;window.SKY=hn;var L2=Gp({canvas:Me.domElement}),{camera:be,controls:RA,heroFov:_2,HORIZON:cc,applyHorizon:di,LOOKAT:kA,setCamMode:F2,restoreHero:DA,restoreDefault:N2}=L2,TA=e=>(...o)=>(wo.release(),e(...o));window.LOOKAT=TA(kA);window.restoreHero=TA(DA);window.restoreDefault=TA(N2);var{COLLIDE:jo,groundY:_t,registerBox:h2,registerLine:Z5,buildGroundGrid:ey,collideCamera:H2}=vp({camera:be,grid:oa.island}),ec=wm({groundY:_t});window.COLLIDE=jo;window.groundY=_t;var Xo=xp({camera:be,controls:RA,groundY:_t,locked:()=>ze.pending,canvas:Me.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{wo.holds()||H2(e)},fov0:_2(innerWidth/innerHeight),touchFirst:Go,onHeroKey:()=>{wo.release(),DA()}});L2.bindFly(Xo);var{FLY:yo,MOVE:pA,fly:gA,walk:G2}=Xo;await new Promise(e=>setTimeout(e,0));var $r=Fu({scene:Re,camera:be,groundY:_t,still:ss,lightTier:Ce,wind:()=>Kt.gust.value});window.LIFE=$r;await new Promise(e=>setTimeout(e,0));var P2=[],tc=null,cA=(e,...o)=>{tc?tc[e](...o):P2.push([e,o])},ty=()=>import("./songbird-BEJX3CZ7.js").then(async({createSongbird:e})=>{let o=e({scene:Re,camera:be,groundY:_t,obstacles:jo,still:He.has("capture"),calm:ss&&!He.has("capture"),sunward:ui,visitor:()=>({seated:wo.state==="seated"||Gt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:sc.state==="done"}),hour:()=>os?.dark?1:0});for(let[n,t]of P2)o[n](...t);o.root.visible=o.shade.visible=!1;for(let n of[o.root,o.shade])await Me.compileAsync(n,be,Re);window.SONGBIRD=tc=o}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=pA;var wo=jp({camera:be,canvas:Me.domElement,FLY:yo,groundY:_t,trunk:()=>jo.trunk,moving:()=>Xo.KEYS.w||Xo.KEYS.a||Xo.KEYS.s||Xo.KEYS.d||!!(pA.f||pA.r),enabled:()=>sc.state==="done"&&yo.on&&!ze.pending&&!ta.active,lens:(e,o,n)=>{cc.hold=1-e;{let t=jo.close?Xl:1.5;be.near=t+(n-t)*Math.min(1,e*2.4)}be.fov=yo.fov0+(o-yo.fov0)*e,di()},onChange:e=>{document.body.classList.toggle("seated",e),oy(e)}});tt&&(window.OPENING=sc,window.SEAT=wo);var os=null,m2=null;function oy(e){if(os)return os.sit(e);!e||!ns||(m2||=import("./hours-VAOU2Y3T.js").then(({createHours:o})=>{let n=[];return Re.traverse(t=>{t.material?.name?.startsWith(de.prefixes.houseWindow)&&t.geometry.attributes.position.count===4&&n.push(t)}),o({renderer:Me,scene:Re,camera:be,sky:hn,sea:$o,sun:Zr,oilSun:Ct,shadow:dt,post:xo,seat:wo,groundY:_t,panes:n,canvas:Me.domElement,house:()=>window.HOUSE_WALK,warpAt:Do.has("warp")?t=>Y2(t,si):null,life:$r,phone:Ce,touch:Go,still:ss})}).then(o=>{os=o,tt&&(window.HOURS=o),o.sit(wo.state==="in"||wo.state==="seated")}).catch(o=>{m2=null,console.warn("the hours did not load",o)}))}var ta=window.BRUSH=Xp({camera:be,FLY:yo,CTL:Xo,HORIZON:cc,applyHorizon:di,doorButton:Qn,dev:tt,world:async()=>{let e=null;return Re.traverse(o=>{o.isMesh&&o.material?.name===de.materials.ground&&(e||=o)}),{renderer:Me,scene:Re,camera:be,post:xo,sky:hn,names:de,home:Re.getObjectByName(de.nodes.house),island:e,ground:ro.uniforms,groundY:_t,crown:await W2,decoder:Yo,sea:$o,phone:Ce,still:ss,touch:Go,tree:ps,house:window.HOUSE_WALK?{room:window.INTERIOR,walk:window.HOUSE_WALK,bodies:no}:null}}}),lA=null,AA=!1;function ny(){let e=wo.far(be.position);if(lA)return lA.near(e);AA||e>16||!wo.ready()||(AA=!0,import("./bench-prompt-C5BOUKDF.js").then(({createBenchPrompt:o})=>{lA=o({seat:wo,touch:Go,taken:()=>!!Gt?.busy||!!window.HOUSE_WALK?.walking||Qn().asks||!!document.querySelector(".seat-chip.on")})}).catch(()=>{AA=!1}))}var Xa=[],ii=[],vo=[],vA,xA=[],ci=null,O0=null,Ir=Kr({at:38,back:32}),j0=Kr({at:54,back:51}),J0=Kr(Ce?{at:45,back:40}:{at:90,back:80}),Sn=Ce&&Zn&&!He.has("fulldetail")?[]:null,ni=Ce&&Zn&&!He.has("fulldetail"),Jr=!Ce&&Zn&&!(tt&&He.get("mirrorlod")==="0")?[]:null,ry=[.003,.01],yA=Jr?Kr({at:1/0,back:-1/0}):null,zA=Ce&&!He.has("fullmeadow"),Ko=[],$o=null,ns=null,O2=Ui(2.45,ts),{WIND:Kt,Wind:rs,Grass:$t,Cloth:ut}=qp({islandTop:O2,clothWorkerUrl:new URL("./cloth-worker.js?v="+Jo,import.meta.url).href,syncCloth:He.has("syncCloth"),field:Ce?[96,48]:[160,80]}),{Tree:Zt,TREE_VOLUME:W0,LEAF_CUTOUT:p2,BARK_DECL:ay,BARK_GIRTH:sy,bleedLeafAtlas:iy}=Dp({wind:()=>rs,collide:jo}),W2=fetch("./crown.bin?v="+Jo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),cy=fetch("./tree-foot.bin?v="+Jo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),ly={value:new at(.269,.1863,.1262)},g2=null,jn=null,as=mm(Ce?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),LA={value:Ce?.06:.25},Ai={value:new Qe(Ce?6:5,Ce?60:38)},oc={value:Ce?.25:1},U2={value:Ce?2.04:1e3},_A={value:Ce?.26:0};Bc({near:oc.value,far:LA.value,from:Ai.value.x,to:Ai.value.y,feet:_A.value});var lc=v1[Ce?"phone":"desk"],q2={value:new Qe(...lc.bare)},V2={value:new zt(...lc.kin)},Ay={value:new Qe(...lc.rise)};Ec(lc.bare);tt&&(window.NEARGRASS={BARE:q2,KIN:V2,setBare:Ec});var X0=Ce?pm({near:.6,far:.3,from:40,to:90}):null,Jn=Ce?Kr({at:80,back:65}):null,wA=Ce?Kr({at:1/0,back:-1/0}):null,ri=null;window.CROWN=jn;var br={level:{value:.02}};Nh(b2,br.level);var si=new ht,Ct=ui,dt={map:{value:null},matrix:{value:new We},size:{value:new Qe(2048,2048)},on:{value:0},lite:{value:Ce&&!He.has("fulldetail")&&!(tt&&He.get("shlite")==="0")?1:0}},K2={value:0},nc={value:1},FA={value:Ce?.35:.25},rc={c:{value:new X},h:{value:new X(1,1,1)}},$a=null,un={c:{value:new zt(0,0,1,0)},half:{value:new Qe(0,0)},hc:{value:new zt(0,0,1,0)},hh:{value:new Qe(0,0)}};function Y2(e,o){let n=[.6436,-.7654],t=[-.7654,-.6436],r=e.x+1.75,s=e.z+4.387,c=r*n[0]+s*n[1],i=r*t[0]+s*t[1],d=o.max.y-o.min.y,A=Math.min(1,Math.max(0,(e.y-o.min.y)/d)),m=(x,y,w)=>{let v=Math.min(1,Math.max(0,(w-x)/(y-x)));return v*v*(3-2*v)},f=c/6.87,u=i/4.63,h=x=>Math.min(1.2,Math.max(-1.2,x)),l=-.16*(1-f*f)*m(.45,1,A)+.045*Math.sin(f*5.1+1.3)*m(.4,.62,A),g=.055*A*(.6+.4*Math.sin(f*2.3+.7))*h(u),p=.04*A*(.6+.4*Math.sin(u*2.9+2.1))*h(f),b=t[0]*g+n[0]*p+.018*Math.sin(e.y*1.7+c*.9)*A,E=t[1]*g+n[1]*p+.018*Math.sin(e.y*1.3+i*1.1)*A;return new X(b,l,E)}var fy={value:yr.points.slice(0,-1).map((e,o)=>new zt(...e,...yr.points[o+1]))},uy=`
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
  const float ISLAND_TOP = ${O2.toFixed(2)};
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
`,v2=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,dy=`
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
  #endif`,hy=`
  { float near_=1.-smoothstep(24.,58.,length(cameraPosition.xz-vEntryRest)); vDeep=vec3(1.);
  if(near_>0.){ vec2 q=vEntryRest; float hill=sceneTurfHill(q), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vec3(1.),mix(vec3(.38,.51,.58),mix(vec3(.92,.96,.97),vec3(1.10,1.11,1.03),hill),open_),near_${Ce?"*mix(.22,1.,smoothstep(8.,22.,length(cameraPosition.xz-vEntryRest)))":""}); } }`,my="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Yr(e,o,n=!1,t=[1,1,1],r=!1,s=!1,c=!1,i=null){let[d,A,m]=t.map(f=>f.toFixed(4));e.onBeforeCompile=f=>{(o==="blade"||o==="tree")&&(f.uniforms.uGardenBrush=rn()),f.uniforms.uWt=Kt.t,o==="blade"&&(f.uniforms.uWindMean=Kt.spd,f.uniforms.uGustDir=Kt.gust,f.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+f.vertexShader),o==="tree"&&i&&Object.assign(f.uniforms,i),f.uniforms.uMirror=K2,f.uniforms.uLod=nc,f.uniforms.uLodFar=LA,f.uniforms.uLodNear=oc,f.uniforms.uLodFeet=_A,f.uniforms.uLodRamp=Ai,f.uniforms.uWidenMax=U2,f.uniforms.uBare=q2,f.uniforms.uKin=V2,f.uniforms.uRise=Ay,f.uniforms.uMirrorKeep=FA,f.uniforms.uMirrorScale=w1,f.uniforms.uStepC=un.c,f.uniforms.uStepHalf=un.half,f.uniforms.uHouseC=un.hc,f.uniforms.uHouseHalf=un.hh,ro&&(o==="blade"||o==="petal")&&(Object.assign(f.uniforms,ro.uniforms),f.vertexShader=ir+kn+(o==="blade"?Mi:"")+f.vertexShader,f.fragmentShader=ir+kn+f.fragmentShader),o==="tree"&&(f.vertexShader=f.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),o==="tree"&&n&&(f.vertexShader=Ad+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),o==="tree"&&(f.vertexShader=Nu+f.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),o==="blade"&&n&&(f.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+f.vertexShader),o==="petal"&&n&&(f.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+f.vertexShader),o==="petal"&&s&&(f.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+f.fragmentShader.replace("#include <map_fragment>",""),f.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+f.vertexShader,f.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+f.vertexShader),o==="blade"&&r&&(f.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+f.vertexShader),o==="blade"&&s&&c?(f.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+f.vertexShader,f.uniforms.uRootC=rc.c,f.uniforms.uRootH=rc.h,f.vertexShader=f.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):o==="blade"&&s&&(f.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+f.vertexShader),f.uniforms.uGrassLean=$t.uLean,f.uniforms.uGrassFlut=$t.uFlut,f.uniforms.uGrassTex=$t.uTex,f.uniforms.uGrassMin=$t.uMin,f.uniforms.uGrassSize=$t.uSize,f.uniforms.uTrunk=Zt.uTrunk,f.uniforms.uBranch=Zt.uBranch,o==="tree"&&(f.uniforms.uGustDir=Kt.gust),f.uniforms.uTreeBase=Zt.uBase,f.uniforms.uTreeH=Zt.uHeight,f.uniforms.uFlutter=Zt.uFlutter,f.uniforms.uTreeC=Zt.uCentre,f.uniforms.uTreeW=Zt.uWidth,f.uniforms.uLeafScale=as.uniforms.uLeafScale,f.uniforms.uShMatrix=dt.matrix,f.uniforms.uShMap=dt.map,f.uniforms.uShSize=dt.size,f.uniforms.uShOn=dt.on,f.uniforms.uShLite=dt.lite,(o==="blade"||o==="petal")&&(Object.assign(f.uniforms,ec.uniforms),f.vertexShader=`#define HAS_PART
`+I0()+f.vertexShader),o==="blade"&&(f.uniforms.uBladeSun=Ct,f.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+v2+Ls+f.vertexShader,f.fragmentShader=v2+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+f.fragmentShader),o!=="tree"&&(f.uniforms.uRearEntry=fy,f.uniforms.uRearEntryBounds={value:new zt(Math.min(...yr.points.map(u=>u[0]))-.6,Math.min(...yr.points.map(u=>u[1]))-.6,Math.max(...yr.points.map(u=>u[0]))+.6,Math.max(...yr.points.map(u=>u[1]))+.6)},f.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${o==="petal"?`${V1}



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
         ${dy}
         diffuseColor.rgb*=vDeep;
         ${my}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${o==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb, length(cameraPosition.xz - vEntryRest));":""} }`)),f.vertexShader=uy+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${d}, ${A}, ${m}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${A};
        #endif
        transformed += _root3 / vec3(${d}, ${A}, ${m});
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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${d},${A},${m});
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
                 ${o==="blade"?hy:""}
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
                 transformed.x += fromRoot.x / ${d};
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
      }`)},(o==="blade"||o==="petal"&&s)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function py(e,o,n){let t=e.geometry,r=t.attributes._height,s=t.attributes.position;if(r&&!t.userData.bladeRestBaked){let i=e.matrixWorld.elements,d=s.count,A=[];for(let g=0;g<8;g++){let p=o[g],b=o[g+1];A.push(p&&b?[p[0],p[1],b[0],b[1]]:[0,0,0,0])}let m=(g,p,b)=>{let E=Math.min(Math.max((b-g)/(p-g),0),1);return E*E*(3-2*E)},f=1/n.y,u=performance.now(),h=s.array,l=r.array;for(let g=0;g<d;g++){let p=h[g*3],b=h[g*3+1],E=h[g*3+2],x=i[0]*p+i[4]*b+i[8]*E+i[12],y=i[2]*p+i[6]*b+i[10]*E+i[14],w=Math.min(Math.max(l[g],0),1),v=1e3;for(let[Q,D,M,L]of A){let N=M-Q,W=L-D,$=Math.min(Math.max(((x-Q)*N+(y-D)*W)/Math.max(N*N+W*W,1e-5),0),1),J=x-(Q+$*N),re=y-(D+$*W);v=Math.min(v,Math.hypot(J,re))}let a=1-m(.3,1.05,v),B=w*.72*.78*a;w*=1-.78*a;let C=x+1.75014,I=y+4.38657,S=C*.6436-I*.7654,R=-C*.7654-I*.6436,T=Math.max(Math.abs(S)-6.45,0),z=Math.max(Math.abs(R)-4.26,0),k=1-m(.25,2.4,Math.hypot(T,z));B+=w*.72*.43*k,w*=1-.43*k,h[g*3+1]=b-B*f,l[g]=w}s.needsUpdate=!0,r.needsUpdate=!0,t.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${d} verts in ${(performance.now()-u).toFixed(0)} ms`)}for(let i of["normal","uv","_flower_flex"])t.attributes[i]&&t.deleteAttribute(i);let c=t.attributes.color;if(c&&c.array instanceof Float32Array){let i=new Uint8Array(c.count*c.itemSize);for(let d=0;d<i.length;d++)i[d]=Math.round(Math.min(Math.max(c.array[d],0),1)*255);t.setAttribute("color",new Se(i,c.itemSize,!0))}}function gy(e){let o=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!o||o.length<2||!n)return[e];let t=e.geometry,r=t.attributes.position,s=n.array,c=new X,i=o.map(A=>{let m=new et;for(let[u,h]of Object.entries(t.attributes))m.setAttribute(u,h);m.setIndex(new Se(s.subarray(A.start,A.start+A.count),1));let f=new ht;if(t.userData.meadowRepack&&A.min&&A.max)f.min.set(...A.min).divide(e.scale),f.max.set(...A.max).divide(e.scale);else for(let u=A.start;u<A.start+A.count;u++)f.expandByPoint(c.fromBufferAttribute(r,s[u]));return m.boundingBox=f,m.boundingSphere=f.getBoundingSphere(new bo),m.userData=t.userData,m});e.geometry=i[0],t.setIndex(null);for(let A of Object.keys(t.attributes))t.deleteAttribute(A);let d=[e];for(let A=1;A<i.length;A++){let m=new _e(i[A],e.material);m.name=e.name+"_c"+A,m.userData=e.userData,m.castShadow=e.castShadow,m.receiveShadow=e.receiveShadow,e.parent.add(m),m.position.copy(e.position),m.quaternion.copy(e.quaternion),m.scale.copy(e.scale),Xa.push(m),d.push(m)}return console.info(`blades: split into ${i.length} frustum-culled chunks`),d}var fi=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Yo.useWorkers?.(fi);var EA=1,vy=()=>{EA++===0&&Yo.useWorkers?.(fi);let e=!0;return()=>{e&&--EA===0&&Yo.useWorkers?.(0),e=!1}},j2=new MessageChannel,J2=[];j2.port1.onmessage=()=>J2.shift()();var Xn=()=>new Promise(e=>{J2.push(e),j2.port2.postMessage(0)}),BA=0,Mn=async e=>{performance.now()-BA<4||(e&&Jt(e),await Xn(),BA=performance.now())},Ge={t0:j5};if(tt){let e=(o,n,t)=>{let r=o[n];r&&(o[n]=function(...s){let c=performance.now();Ge[t+"First"]||(Ge[t+"First"]=c),Ge[t+"N"]=(Ge[t+"N"]||0)+1;let i=r.apply(this,s);return i&&i.then?i.then(d=>(Ge[t+"Last"]=performance.now(),d)):i})};e(Yo,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Za=new Si().setMeshoptDecoder(Yo),li=/island_world_phone/.test(S2)?new Vr().setWorkerLimit(fi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Me):null;li&&(Za.setKTX2Loader(li),li.init());var xt=He.get("fish")!=="0"?ld({scene:Re,time:Kt.t,light:e=>qo(e,Ct,dt,Vt)}):null;xt&&vo.push(xt.group);var IA=[],fA=[],Gt=null,$0=await R2;R2=null;Jt({type:"stage",stage:"decoding"});Ge.fetched=performance.now();var xy=tt&&He.has("meadowrest")&&!SA&&!zA,X2=()=>Promise.all([Ti({url:K5,abs:M2,cache:"background"},()=>{}),xy?Ti({url:Y5,abs:Q2,cache:"background"},()=>{}):null]);async function x2([e,o],n){Ge.meadowFetched=performance.now();let t={rest:o,twins:o?0:zA?Gl:65536,workerUrl:new URL("./meadow-worker.js?v="+Jo,import.meta.url).href,workers:n},r=SA?Za:new Si().register(s=>t.plugin=new z0(s,t));try{let s=await r.parseAsync(e,"./");return t.plugin&&(Ge.meadowDecode=Math.round(t.plugin.ms)),Ge.meadowParsed=performance.now(),s}finally{t.rest=null}}var U0,es=$0&&X2();es&&es.catch(()=>{});$0&&Za.parse($0,"./",async e=>{$0=null,Ge.parsed=performance.now(),!SA&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!He.has("interior")&&!navigator.connection?.saveData&&(U0=es.then(a=>x2(a,1)),U0.catch(()=>{}),es=null),await V5,Jt({type:"stage",stage:"building",frac:0}),await Xn();let o=e.scene;e=null,Hu(o,qe,ts);let n=o.getObjectByName(de.nodes.house);n?.updateWorldMatrix(!0,!1);let t=n?.matrixWorld.clone().invert().elements,r={},s=new Map;{let a=[];o.traverse(B=>{B.isMesh&&B.userData.lodOf!==void 0&&a.push(B)});for(let B of a){let C=s.get(B.userData.lodOf)||{};C[B.userData.lodLevel]=B.geometry.index,s.set(B.userData.lodOf,C),B.removeFromParent()}a.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let c=a=>{let B=a;for(;B.parent;)B=B.parent;return B},i=async a=>{if(!a.isMesh)return;let B=a.geometry.userData&&a.geometry.userData.quant;if(B&&!a.geometry.userData.dequantized){a.geometry.userData.dequantized=!0;let ee=performance.now();for(let[G,V]of Object.entries(B)){let P=performance.now(),F=G==="POSITION"?"position":G==="TEXCOORD_0"?"uv":G.startsWith("TEXCOORD_")?"uv"+G.slice(9):G.toLowerCase(),_=a.geometry.attributes[F];if(!_)continue;let U=_.isInterleavedBufferAttribute?_.data.array:_.array;if(!(U instanceof Int16Array))continue;let ne=_.itemSize,se=_.count,te=new Float32Array(se*ne),ce=_.isInterleavedBufferAttribute?_.data.stride:ne,le=_.isInterleavedBufferAttribute?_.offset:0,pe=V.c,ge=V.h.map(ve=>ve/32767);for(let ve=0;ve<se;ve+=16384){ve&&await Mn();let we=Math.min(se,ve+16384);for(let xe=ve,Pe=le+ve*ce;xe<we;xe++,Pe+=ce)for(let Ve=0;Ve<ne;Ve++){let Le=U[Pe+Ve];te[xe*ne+Ve]=pe[Ve]+ge[Ve]*(Le<-32767?-32767:Le)}}a.geometry.setAttribute(F,new Se(te,ne)),tt&&(Ge.dequantDetail=Ge.dequantDetail||[]).push([a.name,G,+(performance.now()-P).toFixed(1),_.isInterleavedBufferAttribute?"IL":"BA"])}let O=a.material?.name;if(O===de.materials.houseRoofBoards&&vd(a.geometry.attributes.position),O===de.materials.houseRoofBoards&&(th(a.geometry),eh(a.geometry)),(O===de.materials.houseRoofBoards||O===de.materials.houseRoofEdgeTrim||O?.startsWith(de.prefixes.housePlaster))&&Zd(a.geometry.attributes.position),O?.startsWith(de.prefixes.housePlaster)){let G=yh(a.geometry);tt&&G&&(Ge.posts=G),xh(a.geometry,Se)}let Y=performance.now();a.geometry.boundingBox=null,a.geometry.boundingSphere=null,a.geometry.attributes._tree_id||a.geometry.computeBoundingSphere(),tt&&(Ge.dequant=Ge.dequant||[]).push([a.name,Math.round(performance.now()-ee),"sphere",Math.round(performance.now()-Y)])}if(a.material?.name?.endsWith(de.substrings.oil)){if(!jn){a.visible=!1;return}a.geometry=a.material.name.includes(de.substrings.leaf)?jn.leaf:jn.wood;for(let ee=a;ee&&ee!==o;ee=ee.parent)ee.position.set(0,0,0),ee.quaternion.identity(),ee.scale.set(1,1,1),ee.updateMatrix();a.updateWorldMatrix(!0,!1)}if(a.name.includes(de.substrings.clothes)){let ee=a.geometry.attributes.normal;if(ee&&!(ee.array instanceof Float32Array)){let O=new Float32Array(ee.count*3);for(let Y=0;Y<ee.count;Y++)for(let G=0;G<3;G++)O[Y*3+G]=ee.getComponent(Y,G);a.geometry.setAttribute("normal",new Se(O,3))}}if(a.name.includes(de.substrings.bench)){a.position.set(26.8,a.position.y,-2.3),a.updateWorldMatrix(!0,!1),a.geometry.dispose();let ee=a.matrixWorld.elements,O=a.scale;a.geometry=dd(O,Ce,(Y,G)=>_t(ee[0]*Y/O.x+ee[8]*G/O.z+ee[12],ee[2]*Y/O.x+ee[10]*G/O.z+ee[14])-ee[13])}a.name.includes(de.substrings.clothes)&&Vh(a,_t),a.material?.name===de.materials.pier&&(a.geometry.dispose(),a.geometry=Uh(Ce)),a.material?.name===de.materials.boat&&(a.geometry.dispose(),a.geometry=_h(Ce));let C=a.material,I=C&&(C.emissiveMap||C.map)||null;I&&(I.colorSpace=Io,a.userData.uniformPlaster=!!C?.name?.startsWith(de.prefixes.housePlaster),C?.name?.startsWith(de.prefixes.housePart)&&(I.anisotropy=Math.min(8,Me.capabilities.getMaxAnisotropy()))),Do.has("warp")&&C?.name?.startsWith(de.prefixes.housePart)&&(a.userData.houseWarp=!0,a.updateWorldMatrix(!0,!1),a.geometry.boundingBox||a.geometry.computeBoundingBox(),si.union(a.geometry.boundingBox.clone().applyMatrix4(a.matrixWorld))),a.geometry.attributes.color_1&&(a.geometry.setAttribute("color",a.geometry.attributes.color_1),a.geometry.deleteAttribute("color_1"));let S=!!a.geometry.attributes.color,R=!!C?.name?.includes(de.substrings.bark),T=!!C?.name?.includes(de.substrings.leaf),z=!!C?.name?.endsWith(de.substrings.oil)&&(R||T);z&&T&&(I=Gu());let k=Object.keys(de.pictures).find(ee=>I?.name===de.pictures[ee]);k&&(I=Ou(k),I.anisotropy=Math.min(8,Me.capabilities.getMaxAnisotropy()));let Q=T,D=!Q&&C&&C.name&&C.name.includes(de.substrings.petal);if(a.name===de.nodes.water){ns=Sp({renderer:Me,camera:be,scene:Re,memoryTier:Ce,time:Kt.t,shadow:dt,boatWaterline:b2,sun:Ct,dev:tt&&He.get("wdev")?He.get("wdev").split(","):[],ground:ro,mirror:{MIRROR:K2,MIRROR_KEEP:FA,LOD:nc,knobs:ft,applyBladeLod:Ic,skip:Ko,leaf:as,holdFrame:()=>(bA&1)===1,lods:Jn||yA}}),$o=ns.mesh,$r.setRipples(ns.ripples),a.visible=!1,a.userData.replaced=!0;return}let M=new Qt({map:I,vertexColors:Q||R?S:S&&!I,side:rt,fog:!0});M.name=C?.name||"",C?.name===de.materials.pier&&qh(M,br.level),C?.userData.tint&&M.color.setRGB(...C.userData.tint);let L=C?.name===de.materials.housePaintRetint||C?.name===de.materials.houseRearDoor;if((L||C?.name?.startsWith(de.prefixes.houseWindow)&&a.geometry.attributes.position.count===4)&&(a.geometry.boundingBox||a.geometry.computeBoundingBox(),Bd(a.geometry.boundingBox,L)),(C?.name===de.materials.boat||C?.name===de.materials.rope)&&Gh(M,a,C.name===de.materials.rope),!I&&!S&&C&&M.color.copy(C.emissive&&C.emissive.getHex()?C.emissive:C.color),(D||Q)&&(a.renderOrder=1),Q&&(a.userData.treeCards=!0),R&&(a.userData.treeBark=!0),Q&&(M.alphaTest=.5,M.transparent=!1,I||console.warn("tree cards: no atlas texture in the GLB")),C?.name?.startsWith(de.prefixes.houseWindow)){a.geometry.boundingBox||a.geometry.computeBoundingBox();let ee=uu(a.geometry.boundingBox);a.geometry.attributes.position.count>4&&(M.polygonOffset=!0,M.polygonOffsetFactor=1,M.polygonOffsetUnits=0,a.renderOrder=.5),M.onBeforeCompile=O=>{O.uniforms.uWindowSky=T2,O.uniforms.uSkyShift=hn.shift,O.uniforms.uSkyNear=hn.near,O.uniforms.uVisibleSun=ui,O.uniforms.uVisibleSunOn=QA;let Y=u0.materials[C.name]||{reflection:1,blur:1};O.uniforms.uGlazing={value:new Qe(Y.reflection,Y.blur)},O.uniforms.uRoomPaint=ic,O.uniforms.uDrape={value:ee},O.uniforms.uRoomSettings={value:new Qe(Y.interior||0,Y.roomVariation||0)},O.uniforms.uBlindOpening={value:Y.blindOpening||0},O.uniforms.uFrontDaylight={value:Y.frontDaylight||0},O.uniforms.uRoomSun=Ct,O.uniforms.uFrontGlazing={value:Y.frontGlazing||0},O.uniforms.uSideCurtains={value:Y.sideCurtains||0},O.uniforms.uGlazingLift={value:Y.lift||0},O.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+O.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),O.fragmentShader=Ff+Nf+Hf+hu+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
            ${du}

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
          #include <opaque_fragment>`)},M.customProgramCacheKey=()=>"painted-window-glass-v368b"}a.userData.uniformPlaster&&Xd(M,qe,vl,Ct,dt,mo,Vt);let N=!!C?.name?.startsWith(de.prefixes.houseChimney),W=!!C?.name?.startsWith(de.prefixes.houseFlashing);N&&(a.geometry.dispose(),a.geometry=kd(Ce)),(N||W)&&zd(M,qe,Ct,dt,mo,Vt,W);let $=a.name.includes(de.substrings.bench);$&&md(M,Ct,dt,mo,Vt);let J=!!C?.name?.startsWith(de.prefixes.houseGarden);if(J&&o0(M,Ct,dt,mo,Vt,null,C.name===de.materials.doorStep),C?.name?.startsWith(de.materials.houseSillFlowers)&&(a.visible=!1,a.userData.replaced=!0),a.material=M,a.userData.basic=M,a.userData.oilTree=z,a.userData.keepPainted=J||$||N||W||a.userData.uniformPlaster||S&&!I||D||!z&&(R||T),Xa.push(a),Hd(a.name,C?.name)){if(a.castShadow=!(Ce&&(R||a.name.includes(de.substrings.clothes))),a.receiveShadow=!0,Ce&&(R||a.name.includes(de.substrings.clothes))&&Ko.push(a),Ce&&R&&(a.userData.lightenRatio=.1,a.userData.lightenError=.06),Ce&&a.name.includes(de.substrings.clothes)&&(a.userData.lightenRatio=.3),a.name.includes(de.substrings.house)?(h2(a,jo.pad,"house"),wo.addOccluder(a)):a.name.includes(de.substrings.bench)&&h2(a,jo.pad),a.name.includes(de.substrings.bench)){let ee=new X(1,0,0).transformDirection(a.matrixWorld),O=new X(0,0,1).transformDirection(a.matrixWorld),Y=a.geometry.boundingBox.getCenter(new X).applyMatrix4(a.matrixWorld),G=a.geometry.attributes.position,V=new X,P=-1e9;for(let _=0;_<G.count;_++)P=Math.max(P,V.fromBufferAttribute(G,_).applyMatrix4(a.matrixWorld).y);let F=new Map;for(let _=0;_<G.count;_++){if(V.fromBufferAttribute(G,_).applyMatrix4(a.matrixWorld),V.y<P-.12)continue;let U=V.clone().sub(Y).dot(ee),ne=Math.round(U/.05),se=F.get(ne);(!se||V.y>se.y)&&F.set(ne,{a:ne*.05,y:V.y,f:V.clone().sub(Y).dot(O)})}cA("setPerch",{c:Y,along:ee,front:O,bins:[...F.values()].sort((_,U)=>_.a-U.a)})}else a.name.includes(de.substrings.clothes)&&Z5(a,pp);a.name.includes(de.substrings.bench)&&wo.addBench(a)}else a.receiveShadow=!0;if(z&&T&&(a.receiveShadow=!0),a.name===de.nodes.meadow||a.parent?.name===de.nodes.meadow){let ot=function(fe,Ue){let H=1/0,K=1/0,ae=1/0,ue=-1/0,Ae=-1/0,Be=-1/0;for(let ye=fe*3;ye<Ue*3;ye+=3){let Te=j[ye],Ze=j[ye+1],gt=j[ye+2];H=Math.min(H,Te),K=Math.min(K,Ze),ae=Math.min(ae,gt),ue=Math.max(ue,Te),Ae=Math.max(Ae,Ze),Be=Math.max(Be,gt)}return{min:[H,K,ae],max:[ue,Ae,Be]}},ee=c(a).getObjectByName(de.nodes.meadowTable),O=ee&&(ee.geometry||ee.children[0]?.geometry);if(!O){console.warn("meadow repack: no WEB_meadow_table");return}let Y=a.geometry,G=Y.userData||{};Jt({type:"stage",stage:"expanding"});let V=G.patterns||[],P={root:O.attributes.position,col:O.attributes.color||null,ph:O.attributes._phase,cnt:O.attributes._count,pat:O.attributes._pattern},F=!!Y.attributes.color,_=P.root.count,U=Y.attributes.position.count,ne=performance.now();ee.updateWorldMatrix(!0,!1);let se=(ee.geometry?ee:ee.children[0]).matrixWorld,te=new X,ce=Uint16Array.from({length:_},(fe,Ue)=>P.pat.getX(Ue)),le=V.map(fe=>fe.join()===Ri),pe=V.map(fe=>fe.length/3),ge=V.map(fe=>fe.join()===Ri?x1:fe),ve=h1(Y,a.scale,t,ro,xt?.footprint),we=zA,{fileStart:xe,bph:Pe,capacity:Ve}=await Km(P.cnt,P.ph,we,Mn),Le=new Int16Array(Ve*4),Dt=F?null:new Uint8Array(Ve*3),co=new Uint16Array(Ve),Et=0,Ee=V.map(fe=>Sm(Math.max(...fe)+1,fe,Ri)),Ke=[],Je=[],Ye=new Uint32Array(_+1),j=new Float32Array(_*3);for(let fe=0;fe<_;fe++){(fe&16383)===0&&fe&&await Mn({type:"stage",stage:"expanding",frac:.6*fe/_});let Ue=Math.round(P.root.getX(fe)*32767),H=Math.round(P.root.getY(fe)*32767),K=Math.round(P.root.getZ(fe)*32767);te.set(Ue,H,K).divideScalar(32767).applyMatrix4(se),j[fe*3]=te.x,j[fe*3+1]=te.y,j[fe*3+2]=te.z;let ae=xe[fe+1]-xe[fe],ue=Pe[fe];if(Ye[fe]=Et,Pe[fe]=ue===65535?0:ue,we&&Pe[fe]>=Gl)continue;let Ae=ve(te.x,te.y,te.z,xe[fe],ae,Pe[fe]/65535),Be=Ae?ae:we?0:ae&1;if(!Be)continue;let ye=Ae?u1(te.x,te.y,te.z,t,_t,Y.attributes.position,xe[fe],a.scale):0;Ae&&!Ee[ce[fe]]&&(ye-=Qm(Y.attributes.position,xe[fe],ae,te.y+ye-_t(te.x,te.z),a.scale.y));let Te=H+Math.round(ye*(32767/se.elements[5]));Ae&&Ee[ce[fe]]&&(Ke.push(Et),Je.push(ae),Mm(Y.attributes.position,xe[fe],ae,te.y,_t(te.x,te.z),a.scale));let Ze=Cm(Ae,ae===8&&le[ce[fe]]);for(let gt=0;gt<Be;gt++){let Xe=(Et+gt)*4;Le[Xe]=Ue,Le[Xe+1]=Te,Le[Xe+2]=K,Le[Xe+3]=Ze,co[Et+gt]=ue}if(Dt){let gt=Math.round(P.col.getX(fe)*255),Xe=Math.round(P.col.getY(fe)*255),Zo=Math.round(P.col.getZ(fe)*255);for(let Pt=0;Pt<Be;Pt++)Dt[(Et+Pt)*3]=gt,Dt[(Et+Pt)*3+1]=Xe,Dt[(Et+Pt)*3+2]=Zo}Et+=Be}Ye[_]=Et,xe[_]!==U&&console.warn("meadow repack: vertex count mismatch",xe[_],U);let me=fe=>Ye[fe+1]>Ye[fe]&&Le[Ye[fe]*4+3]!==0;{let fe=new X,Ue=new Yt,H=new X;se.decompose(fe,Ue,H),Math.abs(Ue.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),rc.c.value.copy(fe),rc.h.value.copy(H)}Y.attributes._height&&!Y.attributes._height4&&(Y.setAttribute("_height4",Y.attributes._height),Y.deleteAttribute("_height"));let Ie={},Fe=fe=>{let Ue=fe.isInterleavedBufferAttribute?fe.data.array:fe.array,H=fe.itemSize,K=fe.isInterleavedBufferAttribute?fe.data.stride:H,ae=fe.isInterleavedBufferAttribute?fe.offset:0,ue=new Ue.constructor(Et*H);for(let Ae=0;Ae<_;Ae++){let Be=Ye[Ae+1]-Ye[Ae];if(!Be)continue;let ye=Ye[Ae]*H,Te=xe[Ae]*K+ae;for(let Ze=0;Ze<Be;Ze++,ye+=H,Te+=K)for(let gt=0;gt<H;gt++)ue[ye+gt]=Ue[Te+gt]}return new Se(ue,H,fe.normalized)},De=await Ym(Y.attributes,Ye,xe,Mn,!we);if(De){Ie.position=De.position,Rm(De.position.array,Ke,Je);for(let fe=0;fe<_;fe+=32768)km(De.position.array,Le,Ye[fe],Ye[Math.min(_,fe+32768)]),await Mn()}else for(let[fe,Ue]of Object.entries(Y.attributes))Ie[fe]=Et<U?Fe(Ue):Ue;we&&await Mn(),Ie._root3q=new Se(Le.subarray(0,Et*4),4,!0),Ie._phase=new Se(co.subarray(0,Et),1,!0),Dt&&(Ie.color=new Se(Dt.subarray(0,Et*3),3,!0));let yt=(fe,Ue,H)=>fe.isInterleavedBufferAttribute?new ds(fe.data,fe.itemSize,fe.offset+Ue*fe.data.stride,fe.normalized):new Se(fe.array.subarray(Ue*fe.itemSize,H*fe.itemSize),fe.itemSize,fe.normalized),ct=O.userData||{},Ft=Kh(Ie,Ye,a.scale,se,U2.value,ft),At=ct.bladeChunks&&ct.bladeChunks.length?ct.bladeChunks:[{bladeStart:0,bladeCount:_}],Bt=[];for(let fe=0;fe<At.length;fe++){let Ue=At[fe],H=Ue.bladeStart+Ue.bladeCount,{min:K,max:ae}=ot(Ue.bladeStart,H),ue=Ue.max?[0,1,2].map(Te=>Math.max(Ue.max[Te]-ae[Te],K[Te]-Ue.min[Te],0)):[1,1,1],Ae=Math.ceil(Ue.bladeCount/4),Be=we?Ye:xe,ye=Ue.bladeStart;for(;ye<H;){let Te=ye,Ze=0;for(;Te<H&&Te-ye<Ae;){let nt=Be[Te+1]-Be[Te];if(Ze+nt>65535)break;Ze+=nt,Te++}Te===ye&&(Te=ye+1);let gt=1048576,Xe=Ft(ye,Te),{tileOf:Zo}=Xe,Pt=new Float64Array(Te-ye),Eo=0,is=0,hi=0;for(let nt=ye;nt<Te;nt++)me(nt)&&(Pt[Eo++]=(Zo[nt-ye]*65536+Pe[nt])*gt+(nt-ye),is+=pe[ce[nt]]||0,hi+=ge[ce[nt]]?.length||0);Pt.subarray(0,Eo).sort();let en=new Uint16Array(is*3+hi),Oe=new Float32Array(Eo),It=new Uint32Array(Eo),to=new Uint32Array(Eo),Ht=is*3,Tt=Ye[ye],pn=Ye[Te],Qo=0,gn=0,na=Ht;Xe.first=new Uint32Array(Xe.groups[0].length+1).fill(Eo),delete Xe.tileOf;for(let nt=0;nt<Eo;nt++){let lo=ye+Pt[nt]%gt,er=Pe[lo];for(;gn<=Zo[lo-ye];)Xe.first[gn++]=nt;let ra=V[ce[lo]],cs=Ye[lo]-Tt;for(let tn=0;tn<ra.length;tn++)en[Qo++]=cs+ra[tn];Oe[nt]=Math.fround(er/65535),It[nt]=Qo;let aa=ge[ce[lo]];for(let tn=0;tn<aa.length;tn++)en[na++]=cs+aa[tn];to[nt]=na}let{min:mi,max:vn}=ot(ye,Te);for(let nt=0;nt<3;nt++)mi[nt]-=ue[nt],vn[nt]+=ue[nt];Bt.push({vA:Tt,vB:pn,index:en,min:mi,max:vn,lodR1:Oe,lodEnd:It,slimEnd:to,whole:Ht,cells:Xe}),ye=Te}await Mn({type:"stage",stage:"expanding",frac:.6+.4*(fe+1)/At.length})}ee.removeFromParent(),O.dispose(),Ge.meadow=performance.now(),console.info(`meadow repack: ${_} blades, ${Et+" of "+U+(we?" verts (phone: half the blades)":" verts")}, ${V.length} patterns, ${Bt.length} sub-chunks (uint16) expanded in ${(performance.now()-ne).toFixed(0)} ms`),a.updateWorldMatrix(!0,!1);let Nt=new X;a.matrixWorld.decompose(new X,new Yt,Nt),M.vertexColors=!0,M.needsUpdate=!0,Yr(M,"blade",!0,Nt.toArray(),!0,!0,!0);let eo=[];Bt.forEach((fe,Ue)=>{let H=new et;for(let[ue,Ae]of Object.entries(Ie))H.setAttribute(ue,yt(Ae,fe.vA,fe.vB));De&&De.paint(H,fe.vA,fe.vB),H.setIndex(new Se(fe.index,1)),fe.index=null;let K=new ht;K.min.set(...fe.min).divide(a.scale),K.max.set(...fe.max).divide(a.scale),H.boundingBox=K,H.boundingSphere=K.getBoundingSphere(new bo),H.userData=Y.userData;let ae;Ue===0?(ae=a,a.geometry=H):(ae=new _e(H,a.material),ae.name=a.name+"_c"+Ue,ae.userData=a.userData,ae.castShadow=a.castShadow,ae.receiveShadow=a.receiveShadow,a.parent.add(ae),ae.position.copy(a.position),ae.quaternion.copy(a.quaternion),ae.scale.copy(a.scale),Xa.push(ae)),eo.push(ae),cr.push({mesh:ae,c:fe})}),Y.dispose(),console.info(`blades: ${eo.length} frustum-culled sub-chunks`),a.userData.keepPainted=!0,a.userData.shadowRole={material:C?.name,cast:!1,receive:!0,response:"meadow"};return}if(a.name===de.nodes.meadowTable||a.parent?.name===de.nodes.meadowTable){a.visible=!1;return}let re=(C?.name||"").startsWith(de.prefixes.housePart);if(S&&!I&&!J&&!re){a.updateWorldMatrix(!0,!1);let ee=new X;a.matrixWorld.decompose(new X,new Yt,ee),py(a,yr.points,ee),Yr(M,"blade",!!a.geometry.attributes._height,ee.toArray(),!!a.geometry.attributes._phase,!!a.geometry.attributes._root),a.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),gy(a),a.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(D){a.updateWorldMatrix(!0,!1);let ee=new X;a.matrixWorld.decompose(new X,new Yt,ee);let O=await q1(a,Mn);if(O){if(M.map=null,M.transparent=!1,Yr(M,"petal",!0,ee.toArray(),!1,!0),X0){let G=a.geometry.attributes._flower_root;X0.attach(a,V=>{let P=Math.sin(G.getX(V)*12.9898+G.getZ(V)*78.233)*43758.5453;return P-Math.floor(P)})}a.castShadow=!1;let Y=U1(a,O,!!X0);Y&&(ii.push(Y),Xa.push(...Y.meshes)),Ce&&Ko.push(a,...Y?.meshes||[])}else M.alphaTest=.5,M.forceSinglePass=!0}else if(a.parent&&a.parent.name===de.nodes.island&&I&&!D){if(ro){let ee=m1(a,t,oa.island,br.level.value);qo(ee.material,Ct,dt,Vt,{leafy:!0,low:!0}),Re.add(ee),vo.push(ee)}xt&&xt.sampleGround(a),jo.grid||setTimeout(()=>{jo.grid||ey(a)},1500)}else if(a.name===de.nodes.tree||R){Zt.init(jn.box),IA.push(a),jo.trunk={x:ps[0]+.2,z:ps[2]+.03,r:gp,top:Zt.base+.55*Zt.height};let ee=gc(a.geometry);Yr(M,"tree",!1,[1,1,1],!1,!1,!1,ee);let O=new us({depthPacking:As,side:rt});Yr(O,"tree",!1,[1,1,1],!1,!1,!1,ee),O.customProgramCacheKey=()=>"wood-depth-v755";{let Y=M.onBeforeCompile;M.onBeforeCompile=G=>{Y(G),G.uniforms.uBarkFlat=ly,G.vertexShader=ay+G.vertexShader.replace("#include <project_vertex>",sy+"#include <project_vertex>"),G.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+G.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}a.customDepthMaterial=O}else if(Q){IA.push(a);let ee=gc(a.geometry);Yr(M,"tree",ms(a.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,ee),z&&T&&iy(I);let O=M.onBeforeCompile;if(M.onBeforeCompile=Y=>{if(O&&O(Y),z){Y.uniforms.uOilSun=Ct,Y.uniforms.uOilLive=Vt,Y.uniforms.uCanopyC=W0.centers,Y.uniforms.uCanopyR=W0.radii,Y.uniforms.uCanopyRight=W0.right,Y.uniforms.uCanopyDepth=W0.depth;let G=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
`+(V&&V+G+Ls),F=ms(a.geometry,"_leaf_seed");Y.vertexShader=P+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
`+Y.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${ms(a.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${F?"_leaf_seed":"0.5"};
             vClump = treeRow(4).w;
             vCrest = treeGust(_leaf_pivot,0.);
             ${V&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),Y.fragmentShader=mo+(V&&V+`varying float vShade;
`||G)+Wu+`const float NEAR_LEVEL=${(Ce?Gc.phone:Gc.full).toFixed(3)}; uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
            `+Y.fragmentShader.replace("#include <map_fragment>",p2).replace("#include <opaque_fragment>",`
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
#endif`)},z){let Y=new us({depthPacking:As,map:I,alphaTest:.5,side:rt});Yr(Y,"tree",ms(a.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,ee);let G=Y.onBeforeCompile;Y.onBeforeCompile=V=>{G(V),V.fragmentShader=V.fragmentShader.replace("#include <map_fragment>",p2)},Y.customProgramCacheKey=()=>"leaf-depth-v223-"+a.name,a.customDepthMaterial=Y}M.customProgramCacheKey=()=>"treecards-"+a.name,console.log(`tree cards: ${a.geometry.attributes.position.count} verts, tint ${S?"COLOR_0":"none"}, canopy ${Zt.height.toFixed(1)} m x ${Zt.uWidth.value.toFixed(1)} m`)}else a.name.includes(de.substrings.clothes)&&(a.userData.shadowDynamic=!0,ou(M),ut.pending=a);let q=S&&!I&&!J&&!(C?.name||"").startsWith(de.prefixes.housePart)||D,Z=a.userData.uniformPlaster||N||W||$||J||Q||q;Z||qo(M,Ct,dt,Vt,{wind:a.name===de.nodes.tree||R,turf:a.parent?.name===de.nodes.island,glass:!!C?.name?.startsWith(de.prefixes.houseWindow),roof:C?.name===de.materials.roofPaint1||C?.name===de.materials.roofPaint2,bark:R,soft:a.name.includes(de.substrings.clothes),stiff:Ce&&a.name.includes(de.substrings.clothes),skim:C?.name===de.materials.boat||C?.name===de.materials.pier,trim:C?.name===de.materials.houseRoofEdgeTrim,houseCentre:new X(...vl.center),ground:a.parent?.name===de.nodes.island?ro:null,bank:{level:br.level,time:Kt.t}}),a.userData.keepPainted=!0,a.userData.shadowRole={material:C?.name,cast:a.castShadow,receive:a.receiveShadow,response:Q?"translucent canopy":q?"meadow":Z?"authored sun/fill":"shared sun/fill"};let oe=a.geometry.userData.lod&&s.get(a.geometry.userData.lod.id),ie=a.userData.uniformPlaster?"walls":C?.name===de.materials.roofPaint1?"roof":null;if(ie){r[ie]=a;let ee=a.geometry.attributes.position;for(let O of new Set([a.geometry.index,oe?.near,oe?.far]))O?.array&&Q1(O.array,Y=>ee.getZ(Y)+3.52)}M1(r.roof,r.walls),C?.name===de.materials.ground&&M.side===rt&&(M.side=PA,M.shadowSide=rt,R1(a,M,qe)),oe&&Jn?oe.near?a.userData.lodPending={near:oe.near,far:oe.far||null}:oe.far&&(a.userData.lod={near:a.geometry.index,far:oe.far,on:"near"},Jn.add(a)):Sn&&!oe&&!q&&!Q&&!D&&a.geometry.index&&a.geometry.index.count>=rA*3&&Sn.push(a),Jr&&!q&&!Q&&!D&&a.geometry.index&&a.geometry.index.count>=rA*3&&Jr.push(a)},d=await W2;d&&await Yo.ready,jn=d&&$f(Xf(Yo,d),{keep:Ce?as.keep:1,phone:Ce});let A=[];o.traverse(a=>{a.isMesh&&A.push(a)});let m=[],f=performance.now();for(let a=0;a<A.length;a++){let B=A[a];performance.now()-f>4&&(Jt({type:"stage",stage:"building",frac:a/A.length}),await Xn(),f=performance.now()),BA=performance.now();let C=performance.now();await i(B),tt&&m.push([B.name,Math.round(performance.now()-C)])}tt&&(Ge.visits=m.sort((a,B)=>B[1]-a[1]).slice(0,8)),Ge.visited=performance.now(),Re.add(o),vo.push(o),ze.doors=(()=>{let a=o.getObjectByName(de.nodes.house);return a?nr.map(B=>a.localToWorld(new X(...B.at))):[]})(),n&&(ze.view=Jp(n,wt)),ze.door=ze.doors[0]||null;{let a=o.getObjectByName(de.nodes.house);if(a){a.updateWorldMatrix(!0,!1);let B=a.matrixWorld.clone().invert(),C=new X;$r.setKeepOut((I,S)=>(C.set(I,a.matrixWorld.elements[13],S).applyMatrix4(B),C.x>-5.3&&C.x<8.32&&C.z>-8.18&&C.z<1.16))}}let u,h=!1;ze.prefetch=()=>{if(h||He.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;h=!0;let a=P1(ni);u=caches.open("isola-world").then(async B=>{if(await B.match(a))return null;let C=await fetch(a,{priority:"low"});if(!C.ok)return null;let I=0,S=ni?1972848:1910088,T=await(C.body&&typeof TransformStream=="function"?new Response(C.body.pipeThrough(new TransformStream({transform(z,k){I+=z.byteLength,ze.state==="loading"&&(ze.progress=Math.max(ze.progress||0,.55*Math.min(I/S,1))),k.enqueue(z)}}))):C).blob();return T.size!==(ni?1972848:1910088)?null:(B.put(a,new Response(T)).catch(()=>{}),T)}).catch(()=>null),u.then(()=>setTimeout(()=>{u=null},15e3))},ze.load=async()=>{if(ze.state!=="idle"||He.has("nohouse"))return;ze.state="loading",ze.t0=performance.now();let a=ze.T={};ze.progress=0;let B=u;u=null;let C,I=Za;try{if(C=vy(),ni){let R=new Vr().setWorkerLimit(fi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Me);I=new Si().setMeshoptDecoder(Yo).setKTX2Loader(R)}let{loadInterior:S}=await import("./interior-SCFOPLJS.js");await S({approaching:B,yieldTask:Xn,THREE:qe,scene:Re,loader:I,phone:ni,still:no,levelsWorker:He.has("nolevels")?null:new URL("./simplify-worker.js?v="+Jo,import.meta.url).href,onProgress:R=>{ze.T===a&&ze.state==="loading"&&(ze.progress=Math.max(ze.progress,R))},root:o,collide:jo,memoryTier:Ce,marks:a,lookat:kA,pose:He.get("interior"),renderer:Me,camera:be,fly:yo,clipAlso:[de.nodes.meadow,de.nodes.island],roof:{box:si,names:de}}),ze.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-ze.t0)} ms`),ze.pending&&(Qn().show("100%",null),window.HOUSE_WALK.enter())}catch(S){ze.state="failed",Qn().hide(),console.error("the house failed to load",S)}finally{ze.pending&&(ze.pending=!1,Xo.releaseMovement()),C?.(),I!==Za&&I.ktx2Loader.dispose()}},(He.has("interior")||tt&&He.has("scroll"))&&ze.load();let l=()=>{--EA===0&&Yo.useWorkers?.(0),li&&li.dispose()},g=async()=>{let a=C=>Jt({type:"stage",stage:"warming",frac:C}),B;for(let C=0;C<2;C++)try{a(.035),B=await(U0||(es||X2()).then(I=>x2(I,fi)));break}catch(I){console.warn("meadow load",I),await Promise.allSettled([zi(M2),zi(Q2)])}finally{U0=es=null}if(l(),!B){ym("The meadow could not load.");return}{a(.09);let C=B.scene;B=null,C.userData.terrainProfile!==ts.version&&console.warn("meadow: terrain profile "+C.userData.terrainProfile+" vs the core's "+ts.version);let I=[];C.traverse(S=>{S.isMesh&&I.push(S)});for(let S of I)await Mn(),await i(S);if(a(.19),xt&&xt.clearMeadow(C,E1),xa(C,new Set),cr.length&&!He.has("capture")){C.updateMatrixWorld(!0);let S=cr[0].mesh,R=B1().filter(T=>T!==S.material).map(T=>D1(S,T));await bc(qe,Me,Re,C,R,"meadow",null,T=>a(.19+.19*T)).catch(T=>console.warn("meadow staging",T))}Re.add(C),vo.push(C),Ge.meadowReady=performance.now(),W1().then(S=>{S&&console.info(`cache: ${S} old world file${S>1?"s":""} removed`)})}};{let a=null,B=null;if(o.traverse(I=>{I.isMesh&&I.userData.treeBark&&(a=I),I.isMesh&&I.userData.treeCards&&(B=I)}),B&&jn){let I=Kf(B.geometry,"_leaf_seed");as.attach(B,S=>I.getX(S),!0)}a&&jn&&(a.userData.lod={near:a.geometry.index,far:jn.far,on:"near"},Ir.add(a));let C=a&&await cy;if(C&&(await Yo.ready,g2=Jf(a,jf(Yo,C),Ce)),a&&!a.castShadow){let I=lu(a.geometry.attributes.position,[31.38,Yf+.5,-3.01],10.5);I&&(Re.add(I),Ko.push(I))}}Ge.twigs=performance.now(),await Xn();let p=Vf(o,de);if(p){if(Do.has("warp"))for(let a of p.spots)a.add(Y2(a,si));cA("setRoof",p.spots,p.yaw)}o.traverse(a=>{a.isMesh&&a.material?.name===de.materials.chimneyFlue&&a.material.color.setHex(1971729)});{let a=o.getObjectByName(de.nodes.house),B=null;if(o.traverse(C=>{C.isMesh&&C.material?.name===de.materials.doorStep&&(B=C)}),a){a.updateWorldMatrix(!0,!1);let C,I,S=[];a.traverse(J=>{J.material?.name?.startsWith(de.prefixes.houseWindow)&&J.geometry.attributes.position.count===4&&S.push(J),J.material?.name===de.materials.houseRearDoor&&(C=J),J.material?.name===de.materials.housePaintRetint&&(I=J)}),tm(o,de,a);let R=Z1(),T=O0=eu(),z=new ca().setFromMatrix4(a.matrixWorld).invert();for(let J of[R,T])o0(J.material,Ct,dt,mo,Vt,null,J===T),J.userData.houseWarp=!0,J.castShadow=!0,J.userData.keepPainted=!0,a.add(J),Ir.add(J);R.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,R.geometry.boundingSphere.radius+=.09,R.customDepthMaterial=new us({depthPacking:As,side:rt});for(let J of[R.material,R.customDepthMaterial])Ed(J,$t,Kt.t,z);let k=J=>qo(J,Ct,dt,Vt);oh(qe,k,a,S,!0);{let J=a.getObjectByName("window_beads");J&&g0(J.geometry)}[I,C].forEach((J,re)=>{if(J)for(let q of fh(J,nr[re],k,a))wA?.add(q)});let{w:Q,d:D}=Dn,M=a.localToWorld(new X(Dn.x,0,Dn.z)),L=new X(1,0,0).transformDirection(a.matrixWorld),N=new X(0,0,1).transformDirection(a.matrixWorld),W=new Qe(L.x,L.z).normalize();un.c.value.set(M.x,M.z,W.x,W.y),un.half.value.set(Q/2+.06,D/2+.06),ro&&(ro.uniforms.uStoneFrame.value.copy(un.c.value),ro.uniforms.uStoneHalf.value.set(Q/2,D/2));let $=a.localToWorld(new X((wt.x[0]+wt.x[1])/2,0,(wt.z[0]+wt.z[1])/2));if(un.hc.value.set($.x,$.z,W.x,W.y),un.hh.value.set((wt.x[1]-wt.x[0])/2-.42,(wt.z[1]-wt.z[0])/2-.42),ro&&(ro.uniforms.uHomeFrame.value.copy(un.hc.value),ro.uniforms.uHomeHalf.value.copy(un.hh.value)),B){B.updateWorldMatrix(!0,!1);let J=B.geometry.index?B.geometry.toNonIndexed():B.geometry.clone(),re=a.matrixWorld.clone().invert().multiply(B.matrixWorld),q=J.attributes.position,Z=new X,oe=new X,ie=[],ee=-1e9,O=1e9;for(let G=0;G<q.count;G+=3){if([0,1,2].every(_=>(Z.fromBufferAttribute(q,G+_).applyMatrix4(re),Qc.old(Z.x,Z.y,Z.z))))continue;let V=0,P=0;for(let _=0;_<3;_++)Z.fromBufferAttribute(q,G+_).applyMatrix4(re),V+=Z.x/3,P+=Z.z/3;if(!(V>1.3&&V<3.16&&P>.62&&P<1.56)){ie.push(G);continue}for(let _=0;_<3;_++)oe.fromBufferAttribute(q,G+_).applyMatrix4(B.matrixWorld),ee=Math.max(ee,oe.y),O=Math.min(O,oe.y)}if(ee>-1e8){let G=new et;for(let[U,ne]of Object.entries(J.attributes)){let se=new ne.array.constructor(ie.length*3*ne.itemSize);ie.forEach((te,ce)=>se.set(ne.array.subarray(te*ne.itemSize,(te+3)*ne.itemSize),ce*3*ne.itemSize)),G.setAttribute(U,new Se(se,ne.itemSize,ne.normalized))}B.geometry.dispose(),B.geometry=G,O-=.23;let V=ee-O,P=xd(Q,V,D);P.applyMatrix4(new We().makeBasis(L,new X(0,1,0),N).setPosition(M.x,O+V/2,M.z)),P.applyMatrix4(B.matrixWorld.clone().invert());let F=B.material.clone();o0(F,Ct,dt,mo,Vt),yd(F);let _=new _e(P,F);_.name="IQ_door_step_stone",_.castShadow=B.castShadow,_.receiveShadow=B.receiveShadow,_.userData={...B.userData},_.position.copy(B.position),_.quaternion.copy(B.quaternion),_.scale.copy(B.scale),B.parent.add(_)}let Y=nr.find(G=>G.tint&&G.frame===de.materials.doorStep);if(Y){let G=B.geometry.index?B.geometry.toNonIndexed():B.geometry,V=G.attributes.position,P=a.matrixWorld.clone().invert().multiply(B.matrixWorld),F=new X,_=[],U=[];for(let ne=0;ne<V.count;ne+=3){let se=0,te=0,ce=0,le=1e9;for(let ge=0;ge<3;ge++)F.fromBufferAttribute(V,ne+ge).applyMatrix4(P),se+=F.x/3,te+=F.y/3,ce+=F.z/3,le=Math.min(le,F.y);(se>Y.x[0]-.08&&se<Y.x[1]+.08&&ce>Y.hinge[1]-.105&&ce<Y.hinge[1]+.035&&le>Y.y[0]-.025&&te>Y.y[0]+.01?U:_).push(ne)}if(U.length){let ne=pe=>{let ge=new et;for(let[ve,we]of Object.entries(G.attributes)){let xe=new we.array.constructor(pe.length*3*we.itemSize);pe.forEach((Pe,Ve)=>xe.set(we.array.subarray(Pe*we.itemSize,(Pe+3)*we.itemSize),Ve*3*we.itemSize)),ge.setAttribute(ve,new Se(xe,we.itemSize,we.normalized))}return ge},se=ne(_),te=ne(U);for(let pe of[se,te])pe.computeBoundingSphere(),pe.computeBoundingBox();G!==B.geometry&&G.dispose(),B.geometry.dispose(),B.geometry=se;let ce=B.material.clone();ce.onBeforeCompile=B.material.onBeforeCompile,ce.customProgramCacheKey=B.material.customProgramCacheKey,ce.color.multiply(new at(...Y.tint)),ce.name=B.material.name+"_frame";let le=new _e(te,ce);le.name="IQ_rear_door_frame",le.castShadow=B.castShadow,le.receiveShadow=B.receiveShadow,le.userData={...B.userData},le.position.copy(B.position),le.quaternion.copy(B.quaternion),le.scale.copy(B.scale),B.parent.add(le),g0(te)}}g0(B.geometry)}}}console.info("shadow-audit-v166 "+JSON.stringify(Xa.map(a=>({name:a.name,...a.userData.shadowRole,movingDepth:!!a.customDepthMaterial}))));{let a=o.getObjectByName(de.nodes.island),B=new ht().setFromObject(a||o);$t.init(B)}if(window.S=Re,window.RENDERER=Me,window.CAM=be,window.CTRL=RA,window.PHYS={Wind:rs,Grass:$t,Tree:Zt,Cloth:ut,Part:ec},tg(!0),Ge.halve0=performance.now(),Ce){let a=[];Cc(Re,B=>a.push(B),ea);for(let B of a)Di(B,1024)&&await Mn()}Ge.halve=performance.now();let b=Sn&&Sn.length?s2(Re,Sn):[],E=Jr&&Jr.length?c2(Jr):null,x=a=>!!a.material?.name?.includes(de.substrings.bark),y=a=>!!a.userData.sashRanges||(a.name===de.nodes.island||a.parent?.name===de.nodes.island)&&!a.userData.lod?.far||!!a.geometry.attributes._leaf_pivot||!!a.geometry.attributes._root3q||a===ut.mesh||a===ut.pending;if(Jn&&Zn&&!He.has("fulldetail")){ri=sA(iA(Re,1500,y));for(let{o:a}of ri)(x(a)||a.name===de.nodes.island||a.parent?.name===de.nodes.island)&&(a.userData.keepThin=0)}vA=C1(Xa,de),xA=[...vA,...ii.flatMap(a=>a.meshes).map(a=>({mesh:a,drift:.95}))],O0&&(O0.geometry.computeBoundingBox(),xA.push({mesh:O0,drift:.35}));{let a=o.getObjectByName(de.nodes.house);a&&(a.updateWorldMatrix(!0,!1),ci=xs(a.matrixWorld))}Re.traverse(a=>{let B=Ys(a,de);B&&no.add(a,B)});let w=xa(Re,new Set([(ut.mesh||ut.pending)&&(ut.mesh||ut.pending).geometry,...b.map(a=>a.geometry)]));if(console.info(`memory: ${(w/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Ge.release=performance.now(),Do.has("warp")){let a=si,B={uHB0:{value:a.min.clone()},uHB1:{value:a.max.clone()}},C=S=>{Object.assign(S.uniforms,B);let R=/uniform mat4 uShMatrix/.test(S.vertexShader)&&/vShCoord\s*=/.test(S.vertexShader);S.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},I=S=>{if(S.userData.warped)return;S.userData.warped=!0;let R=S.onBeforeCompile,T=S.customProgramCacheKey.bind(S);S.onBeforeCompile=(z,k)=>{R&&R(z,k),C(z)},S.customProgramCacheKey=()=>T()+"-warp",S.needsUpdate=!0};Re.traverse(S=>{if(!(!S.isMesh||!S.userData.houseWarp)){for(let R of Array.isArray(S.material)?S.material:[S.material])I(R);S.castShadow&&(S.customDepthMaterial?I(S.customDepthMaterial):(S.customDepthMaterial=new us({depthPacking:As}),I(S.customDepthMaterial),S.userData.shadowStatic=!0))}})}let v=g2;if(v&&(Re.add(v),vo.push(v),no.add(v,1),Ir.add(v)),ro&&Do.has("grass")){let a=Pd(_t,$t,t,xt?.footprint,oa.island);qo(a.material,Ct,dt,Vt,{leafy:!0}),Re.add(a),vo.push(a),no.add(a,Ys(a,de));{let I=Wd(_t,$t,(S,R,T)=>va(S,R,t,xt?.footprint)<T,Ce);qo(I.material,Ct,dt,Vt,{turf:!0}),Re.add(I),vo.push(I),no.add(I,.2),Ko.push(I)}if(He.get("turf")!=="0"){let I=ro.uniforms.uGroundBox.value;$a=bm(Ce?"phone":"desk",{...ro.uniforms,...ec.uniforms,uGardenBrush:rn(),uTurfSun:Ct,uWt:Kt.t,uWindMean:Kt.spd,uGustDir:Kt.gust,uGrassLean:$t.uLean,uGrassFlut:$t.uFlut,uGrassTex:$t.uTex,uGrassMin:$t.uMin,uGrassSize:$t.uSize,uShMatrix:dt.matrix,uShMap:dt.map,uShSize:dt.size,uShOn:dt.on,uShLite:dt.lite},Im(I,_t,(S,R)=>va(S,R,t,xt?.footprint)),I),Re.add($a.group),vo.push($a.group),tt&&(window.TURF=$a)}let B=t&&qd(_t,$t,t,Ce,!0,Df.map(I=>I.foot));B&&(qo(B.material,Ct,dt,Vt,{turf:!0}),Re.add(B),vo.push(B),J0.add(B),no.add(B,Ys(B,de)));let C=xt&&Yd((I,S)=>xt?.ground(I,S)??_t(I,S),$t,Ce);C&&(qo(C.material,Ct,dt,Vt,{turf:!0}),Re.add(C),vo.push(C),J0.add(C),no.add(C,Ys(C,de)),Ce&&Ko.push(C));{let I=vh(_t,br.level.value,(S,R,T)=>va(S,R,t,xt?.footprint)<T,Ce,xt?.SEAT);qo(I.material,Ct,dt,Vt),Re.add(I),vo.push(I),no.add(I,.05),Ce&&Ko.push(I)}{let I=zu(_t,{level:br.level,time:Kt.t},Ce);qo(I.material,Ct,dt,Vt,{leafy:!0}),Re.add(I),vo.push(I),I.userData.lod={near:I.geometry.index,far:new Se(new I.geometry.index.array.constructor(0),1),on:"near"},j0.add(I),Ko.push(I);let S=Lu(_t,{level:br.level},Ce);S.userData.lod={near:S.geometry.index,far:I.userData.lod.far,on:"near"},Re.add(S),vo.push(S),j0.add(S),Ko.push(S)}}(async()=>{Jt({type:"stage",stage:"warming"});let a=Promise.resolve(null);xt&&(a=xt.build().catch(Q=>(console.error("station failed",Q),null)));try{await g()}catch(Q){console.error("meadow",Q),Vn("The meadow could not load.");return}let B=await a;xt&&B&&(Ir.add(xt.picnic),Ir.add(xt.seat)),await Xn(),Ir.update(be),J0.update(be),j0.update(be);let C=_1(qe,Re,be,{hides:ci?.from(be.position)?(Q,D)=>!D.userData.houseWarp&&ci.hides(Q):null,boxes:Q=>no.boxesNow(Q)});try{await xo.prepare(Re,be,C.now,F1(Me,Re,Zr.light))}catch(Q){console.warn("compileAsync",Q)}Ge.compiled=performance.now();let I=[];if(Cc(Re,Q=>{!Q.isDataTexture&&!Q.isVideoTexture&&!Q.isCubeTexture&&Q.version&&Q.image?.width&&Q.image?.height&&Q.image.complete!==!1&&I.push(Q)}),await z1(Me,I,Q=>Jt({type:"stage",stage:"warming",frac:.415+.15*Q})),Ge.uploaded=performance.now(),Ge.programs=await H1(Me,Xn),Ge.bindings=performance.now(),!He.has("capture")){let Q=A.filter(D=>D.visible&&!D.isSkinnedMesh&&!D.geometry.userData.dynamic&&!Array.isArray(D.material)&&D.geometry.attributes.position?.count>=16e3);if(Q.length){let D=M=>Jt({type:"stage",stage:"warming",frac:.565+.185*M});await bc(qe,Me,Re,new Po,Q,"island",null,D).catch(M=>console.warn("island staging",M))}}Ge.staged=performance.now(),Jt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(Q=>requestAnimationFrame(Q));let S=performance.now();ac(),Ge.warm=[Math.round(performance.now()-S)],Jt({type:"stage",stage:"warming",frac:.94});let R=L1(Me.getContext());if(ut.pending){let Q=ut.pending;await ut.prepare(Q,Xn),ut.pending=null;let D=cu(L=>qo(L,Ct,dt,Vt));if(await xo.prepare(Re,be,[D]),Re.add(D),vo.push(D),Ir.add(D),Ce&&(D.castShadow=!1,Ko.push(D)),!Q.castShadow){let L=Au(ut);L&&(Re.add(L),Ko.push(L))}let M=Q.userData.lodPending;if(M&&Jn){Q.userData.lodPending=null;for(let L of["near","far"])M[L]&&(M[L]=ut.line.thin(M[L]));Q.userData.lod={near:M.near,far:M.far,on:"near"},Q.geometry.setIndex(M.near),Jn.add(Q)}}await R,Jt({type:"stage",stage:"warming",frac:1}),await Xn(),Ge.warmed=performance.now(),Sc(Re,Me,ea),setTimeout(()=>Sc(Re,Me,ea),15e3),Ge.ready=performance.now(),tt&&He.has("brush")&&ta.enter(),setTimeout(()=>N1(Me,C.later,Q=>xo.prepareOne(Q,Re,be)).then(Q=>{Ge.allPrograms=[Q,performance.now()]},Q=>console.warn("later shaders",Q)).then(()=>mu(Me,Go?512:1024)).then(()=>gu(Me,Go?512:1024)).catch(Q=>console.warn("the close tiles",Q)),250),!He.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let Q=document.querySelector("meta[name=rooms]")?.getAttribute("content");Q&&!He.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:Q,fetchPriority:"low"}))},4e3),xt&&xt.layout&&cA("setCamp",xt.SEAT,xt.layout),ty(),xt&&B&&import("./host-57APGFM4.js").then(({createSeat:Q})=>{Gt=Q({renderer:Me,camera:be,scene:Re,station:xt,sea:$o,pano:hn.panoTex,lens:(D,M,L)=>{cc.hold=1-D,be.near=1.5+(L-1.5)*D,be.fov=yo.fov0+(M-yo.fov0)*D,di()},onChange:D=>{$r.setQuiet(D),D?Xo.releaseMovement():Xo.syncFromCamera()}}),tt&&(window.FISHSEAT=Gt),Gt&&He.get("fish")==="seat"&&Gt.sit()}).catch(Q=>console.warn("the fishing seat did not load",Q)),xt&&tt&&(window.STATION=xt);let T=(Q,D)=>Math.round(Ge[D]-Ge[Q]);console.info(`load: fetch ${T("t0","fetched")} ms, parse ${T("fetched","parsed")} ms, build ${T("parsed","visited")} ms, finish ${T("visited","ready")} ms (warm-up included)`),window.T_LOAD=Ge;let z=document.getElementById("loading");if(z.style.opacity=0,setTimeout(()=>z.remove(),700),Jt({type:"ready"}),Z2.ready(),Jn&&!He.has("fulldetail")&&jh(Re),sc.ready(),tt&&He.get("off")){let Q=new Set(He.get("off").split(","));if(Q.has("post")&&eg(!1),Q.has("mirror")&&(ft.noMirror=!0),Q.has("shadow")&&(Me.shadowMap.enabled=!1),Q.has("meadow"))for(let{mesh:D}of cr)D.visible=!1;Q.has("tree")&&Re.traverse(D=>{D.isMesh&&D.geometry.attributes._tree_id&&(D.visible=!1)}),Q.has("water")&&$o&&($o.visible=!1),console.info("off: "+[...Q].join(", "))}if(Za.loadAsync("./fish.glb?v="+CA).then(Q=>{let D=null;Q.scene.traverse(M=>{M.isMesh&&!D&&(D=M)}),D&&$r.leap.setModel(D)}).catch(Q=>console.warn("fish.glb did not load; no fish leaps",Q)),E){for(let Q of E)no.has(Q.o)&&(Q.corners=Q.positions.slice());Ge.lightenPending=!0,l2(E,{workerUrl:new URL("./simplify-worker.js?v="+Jo,import.meta.url).href,ratio:.04,error:.4,fine:{errors:ry,moving:Jr.filter(Q=>Q.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||Q===ut.mesh||Q===ut.pending)}}).then(Q=>{Ge.mirrorFar=Q;for(let D of E)D.o.userData.lod&&yA.add(D.o),D.corners&&(no.levelsOf(D.o,D.corners),D.corners=null);console.info("mirror levels (desktop): "+Q.map(D=>`${D[0]} ${D[1]} -> ${D[2]}`).join("; ")+` in ${Q[0]?Q[0][3]:0} ms`)},Q=>console.warn("mirror levels failed; the mirror keeps every triangle",Q)).finally(()=>{Ge.lightenPending=!1})}let k=()=>{if(!ri)return;let Q=iA(Re,1500,M=>y(M)||ri.some(L=>L.o===M)).filter(M=>M.geometry.attributes.position.array),D=ut.mesh?.userData.lod?[ut.mesh]:[];A2([...ri,...sA([...Q,...D])],{workerUrl:new URL("./simplify-worker.js?v="+Jo,import.meta.url).href,each:M=>{M.o.userData.lod.fine&&wA.add(M.o),no.has(M.o)&&no.levelsOf(M.o,M.positions)}}).then(M=>{Ge.eyeLevels=M,console.info("eye levels (phone): "+M.map(L=>L.join(" ")).join("; ")+` in ${M.ms} ms`)},M=>console.warn("no eye levels; the near ones stay",M))};if(Sn?.length||k(),Sn&&Sn.length){Ge.lightenPending=!0;let Q=(ut.mesh||ut.pending)&&(ut.mesh||ut.pending).geometry;i2(Sn,b,{workerUrl:new URL("./simplify-worker.js?v="+Jo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([Q])}).then(D=>{Ge.lightened=D;for(let M of Sn)M.userData.lod&&(Jn.add(M),no.levelsOf(M));console.info("lightened (phone): "+D.map(M=>`${M[0]} ${M[1]} -> ${M[2]} near / ${M[3]} far tris`).join("; ")+` in ${D[0]?D[0][4]:0} ms`)},D=>{console.warn("lightening failed; the phone keeps every triangle",D),xa(Re,new Set([(ut.mesh||ut.pending)&&(ut.mesh||ut.pending).geometry]))}).finally(()=>{Ge.lightenPending=!1,Ge.lighten=performance.now(),k()})}if(dn.readyAt||(dn.readyAt=performance.now()),Ce){let Q=new Ao,D=new We,M=new bo;ut.seen=()=>{let L=ut.mesh;return!L||L.castShadow||!L.visible?!!L&&L.castShadow:(L.geometry.boundingSphere||L.geometry.computeBoundingSphere(),M.copy(L.geometry.boundingSphere).applyMatrix4(L.matrixWorld),M.radius+=1,D.multiplyMatrices(be.projectionMatrix,be.matrixWorldInverse),Q.setFromProjectionMatrix(D),Q.intersectsSphere(M))}}He.get("tier")==="phone"&&mn.wholeLadder()})()},e=>{zi(hA),console.error("island_world.glb failed to parse",e),Vn("The island could not load.")});var $2=!0,xo=Ep({renderer:Me,samples:tt&&+He.get("msaa")||(Ce&&!MA?4:2),halfKuwahara:!1});k2=!0;T1(xo.target);tt&&(window.POST=xo);var Z2=mp({renderer:Me,scene:Re,extraTextures:ea,build:Jo,overlay:He.has("stats"),tier:()=>({memory:Ce,touch:document.body.classList.contains("touch"),applied:dn.applied,ladderOn:dn.on}),load:()=>Ge,targets:()=>{let e=Me.domElement,o=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(o.push(...xo.targets()),$o){let n=$o.getRenderTarget();o.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Zr.light&&Zr.light.shadow.map&&o.push({name:"shadow",w:Zr.light.shadow.mapSize.x,h:Zr.light.shadow.mapSize.y,bpp:8}),Z0.cache&&o.push({name:"shadow cache",w:Z0.cache.width,h:Z0.cache.height,bpp:8}),o}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(Kt.on=!1);N2();function eg(e){$2=e}var{SUN:Zr,placeSun:yy,setLiveLight:tg,updateShadowMapSize:wy,updateShadowUniforms:Ey}=Tp({scene:Re,oilSun:Ct,plasterLive:Vt,visibleSunOn:QA,shadow:dt,knobs:ft}),Z0=zp({renderer:Me,light:Zr.light,knobs:ft});tt&&(window.SHADOW_CACHE=Z0);{let e=Me.shadowMap,o=e.render,n=Zt,t=new Qe,r=n.uBranch.value.map(()=>new Qe);e.render=function(...s){if(!(Ce&&ft.shadowHold&&ft.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return o.apply(this,s);let c=n.uFlutter.value,i=[pt.heave.value,pt.roll.value,pt.pitch.value];t.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((d,A)=>{r[A].copy(d),d.set(0,0)}),n.uFlutter.value=0,pt.heave.value=pt.roll.value=pt.pitch.value=0;try{return o.apply(this,s)}finally{n.uTrunk.value.copy(t),n.uBranch.value.forEach((d,A)=>d.copy(r[A])),n.uFlutter.value=c,[pt.heave.value,pt.roll.value,pt.pitch.value]=i}}}if(tt){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:X,MathUtils:ko,camera:be,FLY:yo,setCamMode:F2,restoreHero:DA,LOOKAT:kA,HOME_DROP:z2,postMat:xo.material,Wind:rs,WIND:Kt,placeSun:yy,HORIZON:cc,applyHorizon:di,COLLIDE:jo,groundY:_t,windowVariants:u0,TERRAIN_PROFILE:ts,setPainterly:eg,setLiveLight:tg,VISIBLE_SUN:ui,BUILD:Jo})}var By=document.getElementById("fps"),q0=0,uA=performance.now(),Xr=performance.now(),jr=0,ai=0,Ja=Go;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Xr=performance.now()},{passive:!0});var y2=0,V0=performance.now(),dA=new X;function og(){if(!ze.door||ze.state==="ready"||ze.pending||He.has("nohouse"))return;be.getWorldDirection(dA);let e=!1;for(let o of ze.doors){let n=o.x-be.position.x,t=o.z-be.position.z,r=Math.hypot(n,t);r>30||Math.abs(be.position.y-o.y)>3||(ze.state==="idle"&&r<20&&ze.prefetch(),r<4.5&&n*dA.x+t*dA.z>.35*r&&(e=!0))}ze.byDoor=e,e?Qn().show(ze.state==="failed"?"try again":Rf.in,()=>{yo.on||F2("fly"),Xo.releaseMovement(),ze.pending=!0,Qn().show("0%",null),ze.state==="failed"&&(ze.state="idle"),ze.load()}):Qn().hide()}var K0=G1(Me.getContext()),w2={position:new X,rotation:new Yt,projection:new We,w:0,h:0,remember(){this.position.copy(be.position),this.rotation.copy(be.quaternion),this.projection.copy(be.projectionMatrix),this.w=Me.domElement.width,this.h=Me.domElement.height},unchanged(){return this.w===Me.domElement.width&&this.h===Me.domElement.height&&this.position.distanceToSquared(be.position)<1e-8&&1-Math.abs(this.rotation.dot(be.quaternion))<1e-10&&this.projection.equals(be.projectionMatrix)}};Me.setAnimationLoop(e=>{if(!Ge.ready)return;let o=window.SCROLL;if(o?.busy&&!o.open&&(Xr=performance.now(),o.inside)){ai=jr=0,V0=Xr,o.frame(e);return}let n=K0.ready(),t=performance.now(),r=ze.pending&&ze.state==="loading";if(r&&(Qn().show(Math.min(99,Math.round(100*ze.progress))+"%",null),(!n||!mn.resizePending)&&w2.unchanged()&&(K0.slow||ze.view?.covered(be)))){ai=jr=0,V0=t;return}(Xo.active()||os?.busy||ta.busy||Gt&&Gt.moving)&&(Xr=t);let s=!(Gt&&Gt.busy)&&t-Xr>(Ja?2e4:2e3),c=ft.dragFps!==!1&&t-Xr<400,d=s&&window.HOUSE_WALK?.cat?.inAction()?Ja?1e3/30:1e3/60:Ja?1e3/20:1e3/30,A=r?1e3/12:s?d:Ja&&!c?1e3/30:0;if(tt&&(window.__rest={idle:s,minInterval:A,sinceInput:Math.round(t-Xr),touch:Ja}),e>0||(e=t),A||(jr=0),A){if(e<jr-4)return;jr=e-jr>A?e+A:jr+A}let m=performance.now(),f=ai?e-ai:m-V0;ai=e;let u=f/1e3,h=Math.min(u,s?1/15:1/30),l=Math.min(u,.1);if(dn.on&&dn.readyAt&&m-dn.readyAt>3e3&&!s&&!r&&mn.tierStep(f,m,Ja?40:20),dn.readyAt&&Z2.frame(f),V0=m,ta.active){Kt.on&&(rs.step(h),ut.step(h)),ta.held||gA(l),n&&(q0++,ac(e));return}Kt.on&&(y2+=h,rs.step(h),$t.step(h),Zt.step(h),ut.step(h)),Kt.t.value=y2,hn.update(l),$r.update(l),tc?.update(l),n&&ng(),Gt&&Gt.busy?Gt.tick(l):(yo.on?gA(l):G2(l),og(),wo.tick(l)),os?.tick(l),ec.update(be.position,m/1e3),m-uA>=500&&(By.textContent=`${Math.round(q0*1e3/(m-uA))} fps \xB7 wind ${rs.U.toFixed(1)} m/s`,q0=0,uA=m),!yo.on&&!(Gt&&Gt.busy)&&(RA.update(),H2(null)),Gt&&Gt.near(be.position),ny(),n&&(q0++,ac(e),o?.busy&&o.after(h),ze.state==="loading"||ze.state==="idle"&&ze.byDoor?(w2.remember(),K0.submitted()):K0.clear())});var Y0=!0,E2=-1,B2=0,bA=0;function ng(){mn.resizeForFrame()&&(be.aspect=innerWidth/innerHeight,yo.fov0=_2(be.aspect),Gt?.busy||(be.fov=yo.fov0),di(),wo.refit())}function ac(e=performance.now()){if(mn.resizePending&&ng(),ta.active)return ta.draw(e);window.HOUSE_WALK?.cat?.advance(e),bA++;let o=.5*Me.domElement.height*Math.abs(be.projectionMatrix.elements[5]),n=as.update(Math.hypot(be.position.x-Zt.cx,be.position.z-Zt.cz),o);if(as.main(),Ce){X0.update(be);let i=Jn.update(be),d=performance.now();(ft.shadowHold&&ft.shadowEveryFrame!==!0?i||Math.abs(n-E2)>.05||d-B2>4e3:ft.shadowEveryFrame!==!1||(bA&1)===1)&&(Y0=!0,E2=n,B2=d),Me.shadowMap.autoUpdate=!1,Me.shadowMap.needsUpdate=Y0,Y0=!1}Ir.update(be)&&(Y0=!0),ft.eyeLevel!==!1&&(yA||wA)?.eye(be,o,ft.eyePx),J0.update(be),j0.update(be);for(let i of ii)i.update(be);ns&&ns.updateCamera(be,br.level,Gt?.busy,Gt&&xt.SEAT),wy(),Ey(),Hh(Kt.t.value),nc.value=ft.lodOff?0:1,ft.mirrorKeep!==void 0&&(FA.value=ft.mirrorKeep),Ic(be,1,nc.value>=.5,ft.lodRangeOff),$a?.update(be,Me);let t=window.HOUSE_WALK,r=(t?t.byClosedWall:ze.byDoor)&&ft.doorView!==!1&&ze.view,s=ft.roomView!==!1&&t?.windows,c=Gt?.seated&&!Ce&&Me.shadowMap.autoUpdate&&ft.bankShadows!==!1&&Lp(be,Ct.value,Zt);try{if(c)for(let d of IA)d.castShadow&&(fA.push(d),d.castShadow=!1);let i=ft.sightLines===!1?null:vA;r&&r.begin(be,$o,cr,ii,i),s&&s.begin(be,t.doors,Me.shadowMap,vo,$o,cr,ii,ft.roomInMirror?null:Ko,ft.roomRanges!==!1,i,ze.view,ft.storeys!==!1?t.storeys:null),ft.turfCut!==!1&&$a?.cut(D2(be)),$2?xo.render(Re,be,ft):Me.render(Re,be)}finally{for(;fA.length;)fA.pop().castShadow=!0;X5(),s&&s.end(),r&&r.end()}}window.RENDER_ONCE=ac;tt&&(window.BODIES=no);window.STEP=e=>{yo.on?gA(e):G2(e),og()};window.HOUSE=ze;I2();
