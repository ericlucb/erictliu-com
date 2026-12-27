import{a as us,b as Hf,c as lc,d as ds,e as Nf,f as Gf,g as Pf,h as Of,k as Wf}from"./chunk-K36UW3AO.js";import{c as If,d as Ff,e as o1,f as Dn,g as fc,h as n1,i as ma,j as r1,k as a1,m as s1}from"./chunk-B5UGPIXU.js";import{b as Df,d as Tf,e as Ct,f as Lf,g as zf,h as bi,i as _f,j as Do,l as jf,m as Xf,q as $f,r as Zf,s as e1,t as t1,u as ir,v as kn}from"./chunk-NISKKRWN.js";import{a as Mf,b as Qf,c as Rf,e as kf,f as ha,g as uc,h as i1,i as c1}from"./chunk-HGGQYDNN.js";import{B as E1,D as B1,F as I1,H as gc,I as b1,J as C1,K as S1,L as M1,M as Q1,N as R1,O as k1,Q as pa,R as vc,S as Qi,T as xc,U as D1,V as T1,W as Ri,X as L1,Y as ki,a as Ci,b as cr,c as dc,d as l1,e as hc,f as mc,g as Si,h as A1,i as f1,j as u1,k as d1,l as h1,m as pc,n as m1,o as p1,p as g1,q as Mi,t as v1,x as x1,y as y1,z as w1}from"./chunk-CWU6PNP7.js";import{a as he,b as lt,c as fs,d as Bf,f as rr,h as ar,i as sr,j as ua,k as da}from"./chunk-G22YY3GO.js";import{a as ic,b as nr,c as Et,d as Ef,e as Qn,h as on,i as Ei}from"./chunk-EVWLQNS2.js";import{a as so,d as Aa}from"./chunk-OJGBSJQO.js";import{a as fa,b as bf,c as Bi,d as Cf,e as Sf}from"./chunk-IDLLTQ5B.js";import{a as Ii,b as cc,c as Uf,d as Ac,e as qf,f as nn,g as Rn,h as Vf,i as Kf,j as Yf,k as Jf}from"./chunk-JVPKPBVD.js";import{$ as $A,A as di,Aa as of,B as Bo,Ba as $e,C as PA,Ca as ct,D as ss,Da as He,Db as pf,E as Ro,Eb as wi,F as tn,Fa as nf,Fb as gf,G as ra,Ga as zt,Gb as vf,H as aa,Ha as pi,I as OA,Ia as gi,J as WA,Ja as Ao,Jb as xf,K as UA,Ka as or,L as qA,Lb as yf,M as VA,Ma as rf,N as KA,Na as vi,O as YA,Oa as ls,Ob as wf,P as JA,Pa as Go,Pb as sc,Q as oc,Qa as af,Qb as Ve,R as jA,Ra as sf,Sa as ca,Ta as cf,Ua as As,X as is,Y as nc,Ya as la,Z as Io,_ as XA,_a as lf,a as Ir,aa as ZA,ab as Af,b as br,bb as ff,c as kA,ca as hi,d as DA,da as rc,e as TA,ea as ef,fa as ko,fb as uf,g as nt,ga as Me,ha as sa,hb as ac,i as LA,ib as df,jb as hf,k as zA,ka as Lt,kb as xi,la as tr,ma as tf,na as Jt,nb as yi,o as _A,oa as X,ob as mf,pa as mt,q as FA,qa as bo,r as HA,ra as mi,s as NA,sa as Ue,t as GA,ua as ia,v as Cr,va as rt,xa as Rt,y as en,ya as cs,za as Qe}from"./chunk-5WR7HPKS.js";import"./chunk-WOT6VMZA.js";var ga=[7,17];function z1(e,o,n=!0){let t=e.geometry,r=t.attributes._flower_root,a=t.index;if(!r||!a)return null;let s=[],c=[],u=new Map,h=t.attributes.position,m=new X;for(let I=0;I<a.count;I+=3){let w=a.getX(I),x=Math.floor(r.getX(w)/12)*128+Math.floor(r.getZ(w)/12),E=u.get(x);E||(E={box:new mt,indices:[],ordinal:[],far:[],starts:[]},u.set(x,E));let y=o?.get(w);if(y){for(let v=0;v<y.length;v+=3)c.push(I),E.starts.push(I);E.far.push(...y),s.push(...y)}E.ordinal.push(I);for(let v=I;v<I+3;v++){let i=a.getX(v);E.box.expandByPoint(m.fromBufferAttribute(h,i)),E.indices.push(i)}}if(u.size<2)return null;let f=s.length?Uint32Array.from(c):null;f&&t.setIndex(new Qe(new a.array.constructor(s),1));let d=e.matrixWorld.getMaxScaleOnAxis(),A=[];for(let[I,w]of u){let x=new ct;for(let[C,b]of Object.entries(t.attributes))x.setAttribute(C,b);let E=w.indices.length,y=new a.array.constructor(E+w.far.length);y.set(w.indices),y.set(w.far,E),x.setIndex(new Qe(y,1)),x.setDrawRange(0,E),x.boundingBox=w.box,x.boundingSphere=w.box.getBoundingSphere(new bo);let v=w.box.clone().applyMatrix4(e.matrixWorld).getSize(m);x.boundingSphere.radius=(v.length()*.5+.52)/d;let i=new He(x,e.material);i.name=e.name+"_field_"+I,i.position.copy(e.position),i.quaternion.copy(e.quaternion),i.scale.copy(e.scale),i.updateMatrix(),i.matrixAutoUpdate=!1,i.customDepthMaterial=e.customDepthMaterial,i.castShadow=e.castShadow,i.receiveShadow=e.receiveShadow,i.renderOrder=e.renderOrder,i.userData=e.userData,e.parent.add(i);let B=w.box.clone().applyMatrix4(e.matrixWorld);A.push({mesh:i,ordinal:Uint32Array.from(w.ordinal),offset:E,region:B,far:w.starts.length?Uint32Array.from(w.starts):null,small:!1})}t.boundingSphere||t.computeBoundingSphere();let l=t.boundingSphere.clone().applyMatrix4(e.matrixWorld);function p(I,w){let x=0,E=I.length;for(;x<E;){let y=x+E>>>1;I[y]<w?x=y+1:E=y}return x*3}function g(I){let w=n?t.drawRange.count:1/0,x=I.position.distanceTo(l.center)>l.radius+21;e.visible=x,x&&f&&t.setDrawRange(0,p(f,w));for(let E of A){let{mesh:y,ordinal:v,offset:i,region:B,far:C}=E;if(x){E.small=!!C,y.visible=!1;continue}let b=C?B.distanceToPoint(I.position):0;if(n&&C&&b>ga[0]&&b<ga[1]){let R=C[Math.min(C.length-1,Math.floor(C.length*(b-ga[0])/(ga[1]-ga[0])))],T=p(v,R),L=p(C,R);E.small=!1,y.geometry.setDrawRange(T,i-T+L),y.visible=!0;continue}E.small=C&&b>(n?ga[1]-.01:E.small?15:19);let S=p(E.small?C:v,w);y.geometry.setDrawRange(E.small?i:0,S),y.visible=S!==0}}return{meshes:A.map(I=>I.mesh),update:g}}var hs=2*Math.PI,{sin:rn,cos:va}=Math,Sr=e=>e-Math.floor(e),xa=e=>Math.min(1,Math.max(0,e));function O2(e){let o=atob(e),n=new Uint8Array(o.length);for(let a=0;a<o.length;a++)n[a]=o.charCodeAt(a);let t=new Float32Array(n.buffer),r=[];for(let a=0;a<t.length;a+=8)r.push({x:t[a],y:t[a+1],z:t[a+2],n:t[a+3],dx:t[a+4],h:t[a+5],dz:t[a+6],yellow:t[a+7]<0?void 0:t[a+7]>0});return r}async function _1(e,o){let n=e.geometry;if(!n.userData.plants)return!1;let t=new Map,r=O2(n.userData.plants),a=new X,s=e.matrixWorld.clone().invert(),c=r.length*86,u=new Float32Array(c*3),h=new Float32Array(c*3),m=new Uint16Array(c*2),f=new Uint16Array(c),d=new Uint8Array(c),A=new Uint8Array(c),l=new Uint8Array(c),p=new Uint32Array(r.length*3*80),g=0,I=0,w=0;function x(y,v,i){p[I++]=y,p[I++]=v,p[I++]=i}for(let y of r){let j=function(Ee,Ke,je,Ye,J,me,Ie,Ne){let Te=g++;return a.set(Ee,Ke,je).applyMatrix4(s),u[Te*3]=a.x,u[Te*3+1]=a.y,u[Te*3+2]=a.z,h[Te*3]=v,h[Te*3+1]=i,h[Te*3+2]=B,m[2*Te]=Math.round(65535*xa(me)),m[2*Te+1]=Math.round(65535*xa(Ie)),f[Te]=Math.round(65535*xa(Ye)),d[Te]=J,l[Te]=re,A[Te]=Math.round(255*xa(Ne/1.5)),Te},O=function(Ee,Ke,je,Ye,J){let me=j(Ee,Ke,je,Ye,0,0,J,.74);j(Ee,Ke,je,Ye,0,1,J,1.08),H>=0&&(x(H,H+1,me),x(me,H+1,me+1)),(J===0||J===.61||J===.95||J===1)&&G.push(me),H=me},ce=function(Ee,Ke,je,Ye,J,me,Ie,Ne){let Te=va(Ee),wt=rn(Ee),it=Ke*Te-je*wt,Ft=Ke*wt+je*Te,At=it*ie+Ye*oe;return j(ee+Y*(T*At-L*Ft),_+Y*(Ye*ie-it*oe),F+Y*(L*At+T*Ft),1,J,me,Ie,Ne)};w&&!(w%32)&&await o(),w++;let{x:v,y:i,z:B}=y,C=Sr(rn(21.92*v+43.17*B)*31415.926),b=Sr(C*23.47),S=Sr(C*137.16),R=Sr(C*317.13)*hs,T=va(R),L=rn(R),k=rn(1.13*v+.62*B)*rn(.84*B-.45*v),Q=C<.1+.15*Math.max(0,k)?3:C>.96+.1*Math.min(0,k)?4:y.yellow??b>.5?2:1,D=Q===4,M=Q===2,z=Q===3,N=y.n&&y.h/y.n>.13&&y.h/y.n<.65,$=.62*(N?y.h/y.n:.32+.1*b)*(.96+.28*(S-.42)+.068*k+(D?.19:M?-.04:z?-.08:0)),Y=(.046+.018*b)*xa($*3.8+.14)*(D?.66:z?.77:M?.87:1),re=Math.round(255*xa($*2.45)),U=N?Math.min(.76,.57*$/Math.max(.001,Math.hypot(y.dx,y.dz)/y.n)):0,Z=N?y.dx*U/y.n:.07*T,te=N?y.dz*U/y.n:.07*L,se=(D?.07:.022)+.012*b,ee=v+Z+T*se,_=i+$,F=B+te+L*se,K=g,V=[],G=[];t.set(K,V);let H=-1;for(let Ee of[0,.32,.61,.82]){let Ke=Ee*Ee,je=Ee*(1.16-.16*Ee),Ye=D?.028*Ke:se*Ke,J=v+Z*je+T*Ye,me=i+Ee*$,Ie=B+te*je+L*Ye;if(O(J,me,Ie,Ke,Ee),Ee===0||Ee>.7)continue;let Ne=R+(Ee<.5?2.56:-.42)+S*.8,Te=va(Ne),wt=rn(Ne),it=(Ee<.5?.096:.072)*(.71+.49*b),Ft=(Ae,qe,P,q)=>j(J+(Te*Ae-wt*qe)*it,me+P*it,Ie+(wt*Ae+Te*qe)*it,Ke,6,.5+qe*1.98,Ae,q),At=Ft(0,0,0,.67),tt=Ft(.51,-.24,.37,.87),It=Ft(.52,0,.31,1.18),Ht=Ft(.55,.22,.4,.74),to=Ft(1,0,.73+S*.19,1.21);V.push(At,tt,to,At,to,Ht),x(At,tt,It),x(At,It,Ht),x(tt,to,It),x(It,to,Ht)}D&&(O(ee-.073*T,_+.002,F-.073*L,.86,.91),O(ee-.046*T,_+.026,F-.046*L,.96,.95),O(ee-.022*T,_+.014,F-.022*L,.995,.98)),O(ee,_,F,1,1);for(let Ee=1;Ee<G.length;Ee++){let Ke=G[Ee-1],je=G[Ee];V.push(Ke,Ke+1,je,je,Ke+1,je+1)}let ne=D?1.85+.28*b:.108+.5*Sr(C*52.1),ie=va(ne),oe=rn(ne),ue=ce(0,0,0,-.145,7,.5,0,.68),we=g;for(let Ee=0;Ee<5;Ee++)ce(Ee*hs/5,.306,0,.066,7,Ee/4,1,.89+.19*rn(Ee*3+R));for(let Ee=0;Ee<5;Ee++)x(ue,we+Ee,we+(Ee+1)%5);let ve=D||M||z?5:8,pe=D?1.25:M?.71:z?.28:.31+.12*S,ye=ce(0,0,0,0,Q,.5,0,.73),ge=[];for(let Ee=0;Ee<ve;Ee++){let Ke=C*hs+hs*Ee/ve,je=.91+.167*Sr(C*27+9.13*Ee),Ye=(z?.335:D?.548:M?.5:.271)*je,J=pe*(.77+.47*Sr(Ee*4.31+17*C)),me=.99+.161*va(Ke+R-.45)+.103*rn(Ee*71.3+C),Ie=(tt,It,Ht,to)=>ce(Ke,tt*je,It*Ye,Ht,Q,.5+.5*It,tt,to*me),Ne=Ie(.43,-.89,.39*J,.85),Te=Ie(.45,.91,.42*J,.98),wt=Ie(.748,-1,.8*J+.09,1.12),it=Ie(.787,.98,.82*J+.073,.96),Ft=Ie(.96,-.491,J+.032,1.18),At=Ie(1,.4,.906*J,1.02);if(ge.push(wt,At),M||D){let tt=Ie(.591,0,.34*J,.81);x(ye,Ne,tt),x(ye,tt,Te),x(Ne,wt,tt),x(wt,Ft,tt),x(tt,Ft,At),x(tt,At,it),x(tt,it,Te)}else x(ye,Ne,Te),x(Ne,wt,Ft),x(Ne,Ft,Te),x(Te,Ft,At),x(Te,At,it)}for(let Ee=0;Ee<ge.length;Ee++)V.push(ye,ge[Ee],ge[(Ee+1)%ge.length]);let Se=ce(0,0,0,0,5,.5,.5,.48),Le=ce(0,0,0,D?.53:M?.302:.244,5,.5,.5,1.19),ze=g,ht=D?5:M?6:8,Yt=D?.107:M?.163:.193+.022*b,Bt=D?.344:M?.192:.122;for(let Ee=0;Ee<ht;Ee++){let Ke=hs*Ee/ht;ce(Ke,Yt,0,Bt+.025*(Ee%2),5,.5+.5*va(Ke),.5+.5*rn(Ke),.89+.137*rn(Ke))}for(let Ee=0;Ee<ht;Ee++){let Ke=ze+Ee,je=ze+(Ee+1)%ht;x(Le,Ke,je),x(Se,je,Ke)}}if(g>c||I>p.length)throw Error("Flower field exceeded its bounds");let E=(y,v,i,B=!1)=>n.setAttribute(y,new Qe(v.subarray(0,g*i),i,B));return E("position",u,3),E("_flower_root",h,3),E("uv",m,2,!0),E("_flower_flex",f,1,!0),E("flowerForm",d,1),E("flowerWind",l,1,!0),E("flowerTone",A,1,!0),n.deleteAttribute("normal"),n.setIndex(new Qe(g<=65535?Uint16Array.from(p.subarray(0,I)):p.subarray(0,I),1)),n.computeBoundingBox(),n.computeBoundingSphere(),t}var F1=`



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
`;var W2=.35,U2=.7,ms={top:7.75,fall:.812,ridge:-3.52};function q2(e=0){let o=W2+e,[n,t]=Et.x,[r,a]=Et.z,s=Math.SQRT1_2,c=Math.hypot(1,ms.fall),u=[[1,0,0,t-o],[-1,0,0,-n-o],[0,0,1,a-o],[0,0,-1,-r-o],[0,-1,0,-.05]];for(let h of[1,-1])for(let m of[1,-1]){let f=h>0?t-o:n+o,d=m>0?a-o:r+o;u.push([h*s,0,m*s,s*(h*f+m*d-U2)])}for(let h of[1,-1])u.push([0,1/c,h*ms.fall/c,(ms.top-1.3*e+h*ms.fall*ms.ridge)/c]);return u}var V2=.55;function ps(e,o=0){let n=o?null:ps(e,V2),t=new sa().setFromMatrix4(e),r=new X().setFromMatrixPosition(e),a=new X,s=q2(o).map(([w,x,E,y])=>(a.set(w,x,E).applyMatrix3(t),[a.x,a.y,a.z,y+a.dot(r)])),c=s.length,u=new Float64Array(c),h=Float64Array.from(s.flat()),m=e.clone().invert(),f=0,d=0,A=0;function l(w){if(a.copy(w).applyMatrix4(m),a.x>Et.x[0]-.1&&a.x<Et.x[1]+.1&&a.z>Et.z[0]-.1&&a.z<Et.z[1]+.1)return!1;n?.from(w),f=w.x,d=w.y,A=w.z;for(let x=0;x<c;x++)u[x]=s[x][0]*f+s[x][1]*d+s[x][2]*A-s[x][3];return!0}function p(w,x,E){let y=0,v=1;for(let i=0,B=0;i<c;i++,B+=4){let C=u[i],b=h[B]*w+h[B+1]*x+h[B+2]*E-h[B+3];if(C>0){if(b>=0)return!1;let S=C/(C-b);S>y&&(y=S)}else if(b>0){let S=C/(C-b);S<v&&(v=S)}if(y>=v)return!1}return!0}function g({min:w,max:x}){if(!p((w.x+x.x)/2,(w.y+x.y)/2,(w.z+x.z)/2))return!1;for(let E=0;E<8;E++)if(!p(E&1?x.x:w.x,E&2?x.y:w.y,E&4?x.z:w.z))return!1;return!0}function I({min:w,max:x}){for(let E=0,y=0;E<c;E++,y+=4)if(u[E]>0&&h[y]*(h[y]>0?w.x:x.x)+h[y+1]*(h[y+1]>0?w.y:x.y)+h[y+2]*(h[y+2]>0?w.z:x.z)-h[y+3]>=0)return!0;return!1}return{from:l,hides:g,apart:I,through:p,solid:!0,self:n}}var{cos:Di,sin:ya,abs:H1,PI:K2}=Math,Tn=-1.921;function N1(e,o,n){function c(m,f,d,A,l,p,g=.004){let I=he(...m),w=he(...f).sub(I),x=w.length();w.normalize();let E=(H1(w.y)>.92?he(0,0,1):he(0,1,0)).cross(w).normalize(),y=w.clone().cross(E),v=d/2,i=A/2,B=g,C=[[-v,-i+B],[-v+B,-i],[v-B,-i],[v,-i+B],[v,i-B],[v-B,i],[-v+B,i],[-v,i-B]],b=ya(8*p)*.246,S=Di(7*p)*.726,R=(L,k)=>{let[Q,D]=C[k%8],M=I.clone().addScaledVector(w,x*L).addScaledVector(E,Q).addScaledVector(y,D),z=M.z<.798?.63:1,N=.53+.29*(1+D/i)+.18*H1(Q)/v+.06*Di(p);return o(M,l,z*N,x*(L-.5)+b,S+.73*D+.64*Q,-42,p)},T=e.mark().vertex;for(let L=0;L<8;L++)R(0,L),R(1,L);for(let L=0;L<8;L++){let k=T+L*2,Q=T+(L+1)%8*2;e.face(k,Q,k+1,Q+1,!1),L>0&&L<7&&(e.face(T,Q,k,void 0,!1),e.face(T+1,k+1,Q+1,void 0,!1))}for(let L=0;L<16;L+=4){let k=T+L,Q=T+(L+4)%16;e.farFace(k,Q,k+1,Q+1)}e.farFace(T,T+12,T+4,T+8),e.farFace(T+1,T+5,T+13,T+9)}function u(m,f,d,A){e.grid(3,8,(l,p)=>{let g=lt*l,I=A*(1-.93*p*p*p),w=he(m+I*Di(g),f+I*ya(g),d+A*(1.71*p-1.56*p*p)-.001);o(w,p===1?5650464:p>0?13215074:5390387,.95+.31*ya(g))},!1)}let h=Tn;for(let m of[-1,1]){let f=h+m*.322;c([f,.239,.746],[f,.436,.746],.049,.093,6571570,2),c([f,.386,.738],[f,.386,1.062],.062,.034,7557691,5),c([f,.267,.77],[f,.379,.997],.041,.036,7557691,6),u(f,.252,.793,.007)}c([h-.482,.413,.888],[h+.482,.413,.888],.328,.028,7557691,4),c([h-.478,.504,.769],[h+.478,.504,.769],.031,.153,6571570,1);for(let m of[-1,1]){let f=h+m*.474;c([f,.497,.747],[f,.497,1.023],.036,.177,8476727,m+4),c([f,.59,.74],[f,.59,1.028],.058,.03,9727815,m+7)}c([h-.492,.459,1.038],[h+.492,.459,1.038],.038,.084,8476727,3),c([h-.492,.544,1.038],[h+.492,.544,1.038],.038,.084,8476727,6),c([h-.5,.421,1.042],[h+.5,.421,1.042],.049,.021,6767919,8),c([h-.512,.59,1.043],[h+.512,.59,1.043],.058,.03,9727815,7);for(let m of[-1,1])for(let f of[.461,.536])u(h+m*.466,f,1.057,.006);e.grid(5,21,(m,f)=>{let d=.562+.008*ya(K2*f)+.004*ya(27*m+4*f)+.003*Di(28*f+m),A=he(h+(m-.5)*.932,d,1.026-.247*f);o(A,n(4732704,6309936,f),.64+.18*ya(13*m+6*f),2*m-1,f,-85,0)},[3,2])}var{cos:Je,sin:De,abs:Ti,PI:fo}=Math,Y2=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],yc=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],J2=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function wa(e,o,n,t){return r=>{let a=1-r;return e.clone().multiplyScalar(a*a*a).addScaledVector(o,3*a*a*r).addScaledVector(n,3*a*r*r).addScaledVector(t,r*r*r)}}function G1(e,o=[]){let n=[],t=new rt,r=new rt,a=[{vertex:0,near:0,far:0}],s=(x,E,y)=>t.set(x).lerp(r.set(E),y),c=he(0,0,0),u=0,h=0;function m(x,E,y=1,v=0,i=0,B=0,C=0){let b=e.point(c.set(x.x+u,x.y-h,x.z),E,y);return n.push(Math.round(127*v),Math.round(127*i),B,Math.round(125*De(C*19.3))),b}function f(x,E,y,v,i){let B,C,b;e.grid(v,4,(S,R,T)=>{if(!T){B=x(R);let D=x(R+.001).sub(x(R-.001)).normalize();C=D.clone().cross(he(1,0,.47)).normalize(),b=D.cross(C)}let L=lt*S,k=E+(y-E)*R,Q=B.clone().addScaledVector(C,k*Je(L)).addScaledVector(b,k*De(L));m(Q,s(4608817,9349972,R),.86+.26*Je(L+.5),2*S-1,R,0,i)},[1,v>7?4:3])}function d(x,E,y,v,i,B,C=!1){let b=Je(E),S=De(E),R=.59*De(B*7),T=De(B*3.4)>.26,L=C?T?5276754:9675598:T?7379288:10990417,k=C?4:y>.105?7:5,Q=C?2:4;e.grid(k,Q,(D,M)=>{let z=2*D-1,N=Ti(z),W=De(fo*(.005+.99*M)),$=.96+.046*De(M*27+B)+.043*De(M*35+z),Y=C?1+.13*De(11*M+B)+.086*Je(7*M):1,re=v*Y*W**(C?.62:.86)*(.54+.97*M)*z*$,U=M*y,Z=.218*y*De(B*4)*M*M,te=R+.53*De(B*6+.7)*M+.128*De(7*M+B),se=re*Je(te)+Z,ee=i*M+y*(.26*De(M*fo*.97)-.095*M*M)+re*De(te)+v*W*(.163*N+.132*De(M*8+B)*z),_=x.clone().add(he(b*U-S*se,ee,S*U+b*se));_.z=Math.max(.818,_.z);let F=T?1129520:1327920,j=(.192+.73*M)*(.93+.15*De(B)),K=.61+.28*M+.23*Je(E),V=(C?.98:1.06)*K*(1-.22*z+.14*N+.09*De(M*7+B))*(.58+.51*Math.min(1,Math.max(0,(_.y-.54)*6.9)));m(_,s(F,L,j),V,z,M,42,B)},[Q,Math.ceil(k/2)])}function A(x,E,y){let[v,i,B,C,b,S,R,T,L,k]=x,Q=k>1,D=he(Tn+v,i,B),M=he(C,b,S).normalize(),z=he(0,1,0).cross(M).normalize(),N=M.clone().cross(z),W=_=>z.clone().multiplyScalar(Je(_)).addScaledVector(N,De(_)),$=(_,F,j)=>D.clone().addScaledVector(M,R*F).addScaledVector(W(_),R*j),Y=y*3.81,re=E.clone().lerp(D,.43).add(he(.03*De(y),.024,-.019*Je(y*4))),U=wa(E,re,$(0,-1.06,0),D);f(U,.0039,.0027,8,y);let Z=Math.atan2(B-E.z,Tn+v-E.x);for(let _=0;_<(Q?1:3);_++){let F=.229+_*.176+.026*De(y),j=.096+.021*Je(y*7+_)-.017*_,K=Z+(_%2?1:-1)*(1.14+.45*Je(y+_));d(U(F),K,j,j*(.298-.022*_),.034-.005*_+.022*Je(y*6+_),y+2.16*_)}for(let _=0;_<5;_++){let F=Y+_*lt/5,j=W(F-fo/2);e.grid(4,2,(K,V)=>{let G=2*K-1,H=-.195+.255*V+(Q?.56*V*V:-.082*V*V),O=.036+(Q?.388:.516)*De(V*1.78),ne=$(F,H,O).addScaledVector(j,R*.15*G*(.04+De(V*fo)));m(ne,s(3167288,9083457,V),K===.5?1.14:.81,G,V,0,F)},!1)}let[te,se,ee]=Y2[T];for(let _=0;_<L;_++){let F=Y+2.49*_,j=Y+_*lt/L+.078*Je(F*6),K=W(j-fo/2),V=W(j),G=.973+.064*Je(F*3),H=(Q?.317:De(fo/L)*.99)*(.94+.14*De(F*7)),O=k+.11*De(F*4)+.103*(_%2),ne=.129*Je(F*5);e.grid(Q?4:8,Q?4:8,(ie,oe)=>{let ce=2*ie-1,ue=Ti(ce),we=ce*ce,ve=H*(.049+De(fo*(.009+.958*oe))**.59)*(.61+.798*oe),pe=oe*oe*oe,ye=.045*(1-ue)**3,ge=.021*Je(ce*6+F)+.011*De(ce*14+F*4)-ye,Se=.038+G*oe+pe*(ge-.044*we),Le=.012+oe*(.14+O*oe)+pe*(ne+.063*De(ce*6+F)-.19)+we*ve*(.33+.14*Je(F))+.119*ve*ce*(De(F*8)+.61)+.011*oe*De(9*ce+F*3);Q&&(Se=.032+.38*De(2.55*oe),Le=.012+oe*1.04-.079*pe*we);let ze=D.clone().addScaledVector(V,R*Se).addScaledVector(K,R*ve*ce).addScaledVector(M,R*Le),ht=oe<.5?s(te,se,Math.min(1,2.3*oe)):s(se,ee,2*oe-1),Yt=(.86+.052*oe+.081*Je(j))*(.96+.129*ce+.087*Je(2*fo*ce+F)*oe-.172*ue**4);m(ze,ht,Yt,ce,oe,85,F)},Q?[2,2]:[4,3])}if(Q){e.grid(3,8,(_,F)=>{let j=$(_*lt,.788+.279*F,.245*Je(fo*.5*F));m(j,s(te,se,F),.69+.26*F)},[2,3]);return}e.grid(4,12,(_,F)=>{let j=_*lt,K=$(j,.026+.172*De(fo*.5*F),.186*Je(fo*.5*F));m(K,s(9782044,T===0?16761134:16230950,F),.76+.42*F+.12*De(j),2*_-1,F,127,Y)},[3,2]);for(let _=0;_<15;_++){let F=Y+_*lt/15+.066*De(_*7),j=.029+.008*Je(F*8),K=$(F,.145+.044*De(F*7),.234+.035*Je(F*7+Y)),V=$(F,.032,.14),G=W(F-fo/2),H=K.clone().addScaledVector(M,R*.034),O=K.clone().addScaledVector(M,-R*.034),ne=m(V.clone().addScaledVector(G,-R*.013),11883814),ie=m(V.clone().addScaledVector(G,R*.013),11883814),oe=m(K.clone().addScaledVector(G,-R*.013),16766055),ce=m(K.clone().addScaledVector(G,R*.013),16766055);e.face(ne,ie,oe,ce,!1);let ue=m(H,16772225,1.34),we=m(O,12938258),ve=_%3===1?16759848:16765510;for(let pe=0;pe<4;pe++)m(K.clone().addScaledVector(W(F+pe*fo/2),j*R),ve,.98+.14*De(F+pe));for(let pe=0;pe<4;pe++){let ye=we+1+pe,ge=we+1+(pe+1)%4;e.face(ye,ge,ue,void 0,!1),e.face(ge,ye,we,void 0,!1)}}}function l(x,E,y){let[v,i,B]=E,C=Math.atan2(B,v),b=he(x.x+v,i,x.z+B),S=wa(x,x.clone().add(he(.065*v,.104,.017)),b.clone().add(he(-.36*v,.027,-.26*B)),b);f(S,.004,.0021,5,y);for(let R=0;R<6;R++){let T=R*2.4+y,L=R>>1,k=.387+.227*L+.037*(R%2),Q=.113+.023*Je(T)-.009*L,D=.052-.011*L+.038*De(4*T),M=C+(R%2?1:-1)*(.765+.481*Je(T)+.26*L)+.298*De(y);d(S(k),M,Q,Q*(.287+.059*Je(3*T)),D,T)}d(b,C+.132*De(y),.097+.028*De(y*8),.03,.016+.027*Je(y),y)}function p(x){for(let{x:y,z:v,seed:i,shoots:B,heads:C,buds:b}of x){a.push(e.mark());let S=he(Tn+y,.541,v),R=wa(S,he(S.x,.584,v+.011),he(S.x-.025*De(i),.617,v),he(S.x+.025*Je(i),.655,v+.026));f(R,.0061,.0042,5,i);for(let T=0;T<B.length;T++){let L=i+T*.896,k=S.clone().add(he(.043*Je(L*3),0,.048*De(L)));l(k,B[T],L)}for(let T=0;T<b.length;T++)A([...b[T],5,1.18],R(.46+T*.16),i+2.35+T);for(let T=0;T<C.length;T++)A(C[T],R(.52+.148*T),i+.91*T)}for(let y=0;y<8;y++){let v=y*2.48+(x===yc?.9:1.8),i=he(Tn-.397+.112*y,.548,.969+.019*De(v)),B=i.clone().add(he(.026*Je(v),.097+.025*De(v*23),.051)),C=wa(i,i.clone().add(he(0,.059,.01)),B.clone().add(he(.021,0,-.03)),B);f(C,.0029,.0023,4,v);for(let b=0;b<5;b++){let S=v+b*2.379;d(C(.641+.089*b),1.57+2.49*Je(S),.096+.022*De(S),.032,.017+.013*Je(S*3),S,!0)}}a.push(e.mark());let E=x===yc?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[y,v,i,B]of E){let C=he(Tn+y,.548,.951),b=he(C.x+.332*i,.623,1.094),S=wa(C,C.clone().add(he(.014,.151,.061)),b.clone().add(he(-.005,.046,0)),b),R=he(C.x+i,v,1.104+.021*Je(B)),T=wa(b,b.clone().add(he(.017,.48*(v-.623),.021)),R.clone().add(he(.035*De(B),.031,.013)),R);f(S,.003,.0026,6,B),f(T,.0026,.0013,6,B);for(let k=0;k<3;k++){let Q=B+2.4*k;d(S(.31+.189*k),1.57+De(Q),.094+.019*De(Q),.033,.006+.026*Je(Q),Q)}let L=Math.ceil((.66-v)*29);for(let k=0;k<=L;k++){let Q=k/L,D=T(Q),M=B+3.71*k,z=(.054+.014*Je(M))*(1-.32*Q),N=k===L?.21*De(M):(k%2?1:-1)*(.794+.35*De(M)),W=-.143+.63*Je(M*3);e.grid(5,4,($,Y)=>{let re=2*$-1,U=re*.413*z*De(fo*(.005+.99*Y))**.66*(1.36-.767*Y),Z=z*Y-.29*Ti(U),te=he(D.x+De(N)*Z+Je(N)*U,D.y-Je(N)*Z+De(N)*U,D.z+.28*z*De(fo*Y)+.24*Ti(U)+W*U+.25*Z),ee=k>=L-2?10795347:Je(M)>.49?7442767:6133577;m(te,s(1654311,ee,.36+.63*Y),.834-.197*re+.127*De(M*7),re,Y,42,M)},[4,3])}}N1(e,m,s)}p(yc),u=5.838-Tn,h=.043,p(J2);let g=e.finish("Kitchen wildflowers"),I=g.geometry,w=new Int8Array(4*I.attributes.position.count);w.set(n,a[1].vertex*4);for(let x=0;x<o.length;x+=5)w.set([Math.round(127*o[x+1]),Math.round(127*Math.min(1,o[x+2])),o[x+3],Math.round(125*De(o[x+4]*19.3))],o[x]*4);return I.setAttribute("floret",new of(w,4,!0)),j2(g,a,e.mark()),g}function j2(e,o,n){let t=e.geometry,r=t.attributes.position,a=he(0,0,0),s=new Ue,c=new Ao;for(let y=0;y<o.length;y++){let v=o[y],i=(o[y+1]??n).vertex;v.box=new mt;for(let B=v.vertex;B<i;B++)v.box.expandByPoint(a.fromBufferAttribute(r,B));v.box.expandByScalar(.195),v.wide=v.box.clone().expandByScalar(.15)}let u=null;e.onBeforeShadow=()=>{let y=e.userData.lod;y.near===t.index&&!t.drawRange.start&&t.drawRange.count===1/0&&(u=t.index,t.setIndex(y.far))},e.onAfterShadow=()=>{u&&t.setIndex(u),u=null};let{near:h,far:m}=e.userData.lod,f=o[1].near-o[1].far,d=new Qe(new h.array.constructor(m.count+f),1);d.array.set(h.array.subarray(0,o[1].near)),d.array.set(m.array.subarray(o[1].far),o[1].near);for(let y of[...o,n])y.mixed=y.far?y.far+f:0;let A=he(Tn,.705,.924),l=he(5.838,.662,.924),p=he(0,0,0),g=!1,I=!1,w=null,x=he(4.666,1.216,-8.097),E=(y,v)=>a.copy(y).applyMatrix4(e.matrixWorld).distanceToSquared(p)>v*v;e.onBeforeRender=(y,v,i)=>{if(t.drawRange.start||t.drawRange.count!==1/0||i.isArrayCamera||t.index!==h&&t.index!==m)return;let B=t.index===h?"near":"far";p.setFromMatrixPosition(i.matrixWorld),B==="near"&&E(A,6)&&E(l,6)&&(B=E(x,6)?"far":"mixed",t.setIndex(B==="far"?m:d),I=!0),s.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(e.matrixWorld),c.setFromProjectionMatrix(s);let C=0,b=o.length;w||=ps(new Ue);let S=!e.userData.seenThrough?.()&&w.from(a.copy(p).applyMatrix4(s.copy(e.matrixWorld).invert())),R=L=>!c.intersectsBox(L.box)||S&&w.self.hides(L.wide);for(;C<b&&R(o[C]);)C++;for(;b>C+1&&R(o[b-1]);)b--;if(!C&&b===o.length)return;let T=(o[C]??n)[B];t.setDrawRange(T,(o[b]??n)[B]-T),g=!0},e.onAfterRender=()=>{I&&t.setIndex(h),I=!1,g&&t.setDrawRange(0,1/0),g=!1}}function P1(e){e.uniforms.uGardenBrush=on(),e.uniforms.uTimber=rr(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=Ei+ar+`varying vec4 vFloret;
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
    }`)}var{sin:Ge,cos:kt,abs:X2,PI:Mr}=Math,gs={x:1.466,y:2.511,z:-8.026,pitch:.36},$2=[.12,.42,.68,.88,.99,1,.86,.4],Z2=[.1,.42,.74,.93,.97,.78,.46,.02];function W1(e,o,n,t,r,a,s,c,u,h=!1){let m=h?$2:Z2,f=m.length-1;e.grid(f,4,(d,A,l,p)=>{let g=2*d-1,I=Math.abs(g),w=h?0:.05*Ge(A*23+u)+.04*Ge(A*37+g*2),x=m[p]*(1+w*I),E=A*A*A,y=h?A+E*(.05*I-.075*(1-I)**2+.02*Ge(g*7+u)):A-.03*I*A,v=h?(.52*g*g*x+A*A)*.64+E*(.1*Ge(g*4+u)-.16*I*I)+.06*Ge(u*3)*g:(.3*I*x+A*A)*.64+.1*I*Ge(A*15+u+g*2)*x,i=n.clone().addScaledVector(t,y).addScaledVector(r,g*x).addScaledVector(a,v);o(e.point(i,Li(s,c,A),(h?.98+.05*g:1.04-.09*g-.05*I)*(.78+.3*A)),g,A,h?85:42,u)},[4,h?5:4])}var eg=new rt,tg=new rt,Li=(e,o,n)=>eg.set(e).lerp(tg.set(o),Math.min(1,n*1.55)),O1=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function og(e,o,n,t,r,a,s,c,u,h){e.grid(O1.length-1,2,(m,f,d,A)=>{let[l,p]=O1[A],g=2*m-1,I=d===1?Math.max(0,l):l,w=.2*Ge(Mr*Math.max(0,l))-.17*l*l,x=n.clone().addScaledVector(r,s*I).addScaledVector(t,s*p*g).addScaledVector(a,s*(w-.24*p*Math.abs(g)));o(e.point(x,Li(c,u,.18+.62*p*Math.abs(g)+.3*Math.max(0,l)),(d===1?1.26:.88+.14*g)*(.86+.12*kt(h*5))),g,Math.max(0,l),42,h)},[2,3])}function ng(e,o,n,t,r,a,s,c=5){let u=t.clone().normalize(),h=he(0,1,0).cross(u).normalize(),m=u.clone().cross(h);for(let d=0;d<c;d++){let A=lt*d/c+s,l=r*(c===5?.54:.31),p=h.clone().multiplyScalar(kt(A)).addScaledVector(m,Ge(A)).multiplyScalar(r*(1+.13*Ge(d*13+s))),g=m.clone().multiplyScalar(kt(A)*l).addScaledVector(h,-Ge(A)*l);W1(e,o,n,p,g,u.clone().multiplyScalar(r*(.39+.26*kt(5*d+s))),...a,s+d*2.4,!0)}let f=(d,A,l)=>n.clone().addScaledVector(u,r*A).addScaledVector(h,r*l*kt(d)).addScaledVector(m,r*l*Ge(d));e.grid(3,8,(d,A)=>{let l=d*lt;o(e.point(f(l,.02+.17*Ge(Mr*.5*A),.19*kt(Mr*.5*A)),Li(10115614,15905340,A),.78+.36*A+.1*Ge(l)),2*d-1,A,127,s)},[2,3]);for(let d=0;d<11;d++){let A=d*lt/11+s,l=.17+.05*Ge(d*7),p=.27+.04*kt(d*5+s),g=e.point(f(A,l-.03,p-.045),14257954,.9),I=e.point(f(A-.13,l+.02,p),16764764,1),w=e.point(f(A+.13,l+.02,p),15773754,1),x=e.point(f(A,l+.05,p+.045),16770442,1.1);e.face(g,I,w,x,!1)}}function U1(){let e=fs({lod:!0}),o=[],n=(s,c,u,h,m)=>o.push(s,c,u,h,m),t=[14268539,16773589],r=[12546915,15314325],a=1.09;e.grid(3,24,(s,c)=>{n(e.point(he(3.71+1.91*s,a+.007*Ge(Mr*c)+.0035*Ge(41*s+4*c)+.003*kt(29*c+23*s),-8.178+.332*c),Li(4140828,5915949,c),.62+.17*Ge(31*s+6*c)),2*s-1,c,-85,0)},[3,3]);for(let[s,c,u,h,m]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let f=he(s,1.137,-8.051+.034*Ge(h)),d=he(s,a-.004,f.z);for(let A=0;A<18;A++){let l=h+A*2.4,p=.095+.07*(.5+.5*Ge(A*4+h)),g=he(p*Ge(l)+u*.5,c*(.48+.48*kt(A*3.7))+.055,p*kt(l)-.042),I=f.clone().addScaledVector(g,.31);e.tube(d,I,.0038,.0024,6844732,4,!1);let w=.029+.012*(.5+.5*Ge(A*2.3+h));W1(e,n,I,g,he(w*kt(l),.012*Ge(A),-w*Ge(l)),he(.002,-.105,-.029),A%3?4807993:4875079,A%3?9281112:9218677,l)}for(let A of m){let l=f.clone().add(he(u*.36+.055*kt(A),.141,-.06+.033*Ge(A))),p=l.clone().add(he(.073*Ge(A)+u,c+.053*kt(4*A),-.084+.063*kt(A)));e.tube(d,l,.004,.003,7963731,5,!1),e.tube(l,p,.003,.002,9543773,5,!1),Bf(e,l,A,.017,.054,.083,5598023,10200425,.019);let g=h===3||h===5||h===7||h===15;ng(e,n,p,he(.72*Ge(A),.61+.44*Ge(3*A),-.87),.037+.011*kt(7*A),g?r:t,A,g?5:8)}}for(let[s,c,u,h]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let m=d=>he(s+u*d+.024*Ge(d*6+s*4),1.205+.035*Ge(Mr*Math.min(1,d*5))-c*d,-8.185-.095*Math.min(1,d*5)-.012*Ge(d*7+s*9)),f=m(0);e.tube(he(s-.01,a-.004,-8.115),f,.0036,.0034,7039551,4,!1);for(let d=1;d<=h;d++){let A=d/h,l=m(A),p=d*2.4+s*31,g=d%2?1:-1;e.tube(f,l,.0034-.0016*A,.0032-.0018*A,7039551,4,!1);let I=(.066-.026*A)*(1+.16*Ge(p)),w=g*(.62+.34*Ge(p*1.7))*(1-.45*(d===h)),x=he(kt(w),-Ge(w),.16*Ge(p*2.3)).normalize(),E=he(.25*g*kt(p),.34+.16*Ge(p*3),-1).normalize(),y=E.clone().cross(x).normalize();y.y>0&&y.negate();let v=l.clone().addScaledVector(x,g*(.026-.012*A)).add(he(0,.006,-.012-.006*Ge(p)));og(e,n,v,x,y,E,I,A>.8?6586943:d%2?2902581:4088640,A>.8?11846760:d%2?6061385:9415004,p),f=l}}return G1(e,o)}var wc={x:[3.966,5.366],old:(e,o,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&o>.64&&o<.87&&n>-8.09&&n<-7.8};function q1(){let e=fs({lod:!0}),o=5260085,n=8743241;function t(s,c,u,h,m,f,d,A=0){let l=[];for(let g of[-1,1])for(let I of[-1,1])for(let w of[-1,1]){let x=I*m*.5,E=w*f*.5;l.push(he(s+g*h*.5,c+x*kt(A)-E*Ge(A),u+E*kt(A)+x*Ge(A)))}function p(g,I,w,x,E){let y=e.point(l[g],d,E),v=e.point(l[I],d,E);e.face(y,v,e.point(l[w],d,E),e.point(l[x],d,E))}p(0,2,4,6,1),p(1,5,3,7,.68),p(0,1,2,3,.61),p(4,6,5,7,.84),p(2,3,6,7,1.23),p(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let s of[4.6655,-1.6345])for(let c of[-1,1]){let u=s+c*.857,h=2.815+.011*Ge(6*u);for(let m=0;m<5;m++){let f=m*13+u,d=u+(m-2)*.099,A=h+.009*kt(f*4),l=1.277+.012*Ge(f*7);t(d,A+l*.5,-7.854,.097,l,.061,r[(m+(c===1?2:0))%5]);for(let p=0;p<7;p++){let g=d+.043*Ge(7*p+f),I=A+(p%2?1.276:0),w=(p%2?-1:1)*(.062+.057*Ge(3*p+f)),x=-7.8856,E=e.point(he(g-.008,I,x),11442037),y=e.point(he(g+.006,I,x),11836280);e.face(E,y,e.point(he(g+.003,I+w,x),9011560))}}for(let m of[.19,1.071]){let f=h+m;t(u,f,-7.901,.5,.079,.039,7633766),t(u,f+.038,-7.926,.5,.009,.009,10921346),t(u-c*.117,f,-7.926,.31,.028,.011,o),e.tube(he(u-c*.267,f-.038,-7.92),he(u-c*.267,f+.038,-7.92),.014,.014,o,7);for(let d of[0,.19])e.blob(u-c*d,f,-7.935,.01,.01,.005,10059869,0,4)}}let a=gs.x;for(let s of[-1,1]){let c=a+.643*s;t(c,2.33,-7.837,.063,.394,.081,6902584),t(c,2.449,-8.046,.058,.062,.47,8020550,-gs.pitch),t(c,2.321,-8.036,.064,.063,.428,n,.56)}for(let s=0;s<10;s++){let c=a+(s-4.5)*.165,u=.011*kt(s*1.35)-.016*Ge(s*Mr/9);t(c,gs.y+u*.4,gs.z,.163,.044,.598+.016*Ge(s*3),[8744275,9599835,9008734][s%3],-gs.pitch)}t(a,2.373,-8.289,1.683,.079,.054,7757896),t(a,2.417,-8.302,1.695,.019,.058,10127725);for(let s of wc.x){t(s,.706,-7.806,.062,.3,.052,6046258),t(s,.836,-7.964,.056,.04,.3,6703670);let c=7,u=.021,h=[];for(let m=0;m<=c;m++){let f=m/c*Mr/2,d=.232,A=.594+d*Ge(f),l=-7.826-.25*(1-kt(f)),p=he(0,.25*Ge(f),d*kt(f)).normalize(),g=.019+.007*X2(2*m/c-1);h.push([-1,1].map(I=>[-1,1].map(w=>he(s+w*u,A+I*g*p.y,l+I*g*p.z))))}for(let m=0;m<c;m++){let[f,d]=[h[m],h[m+1]],A=6440757,l=.62+.4*m/c,p=(g,I,w,x,E)=>e.face(e.point(g,A,E),e.point(I,A,E),e.point(w,A,E),e.point(x,A,E));p(f[0][0],f[0][1],d[0][0],d[0][1],1.25-l*.5),p(f[1][1],f[1][0],d[1][1],d[1][0],l),p(f[0][1],f[1][1],d[0][1],d[1][1],.88),p(f[1][0],f[0][0],d[1][0],d[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var zi=1e-4,Ln=48;function V1(e,o,n=[]){let t=new Int16Array(e*4);for(let s=0;s<e;s++)t[s*4+3]=1;let r=new Int8Array(e).fill(-1),a=new Uint32Array(e);return o.forEach(({ids:s},c)=>s.forEach((u,h)=>{r[u]=c,a[u]=h})),o.forEach(({ids:s,at:c},u)=>{let h=s.map(c),m=0,f=0;for(let[v,i]of h)m=Math.max(m,v),f=Math.max(f,i);let d=new Float32Array(Ln).fill(-1),A=new Float32Array(Ln).fill(9),l=new Float32Array(Ln).fill(-9),p=(v,i)=>Math.min(Ln-1,Math.max(0,Math.floor(v/i*Ln))),g=(v,i)=>{let B=p(v,m),C=p(i,f);d[B]=Math.max(d[B],i),A[C]=Math.min(A[C],v),l[C]=Math.max(l[C],v)};for(let[v,i]of h)g(v,i);for(let v=0;v<n.length;v++){let i=n[v],B=n[v%3===2?v-2:v+1];if(i>B||r[i]!==u||r[B]!==u)continue;let[C,b]=h[a[i]],[S,R]=h[a[B]],T=Math.ceil(2*Ln*Math.max(Math.abs(S-C)/m,Math.abs(R-b)/f));for(let L=1;L<T;L++)g(C+(S-C)*L/T,b+(R-b)*L/T)}let I=v=>v.map((i,B)=>{let C=[v[B-1],i,v[B+1]].filter(b=>b!==void 0&&Math.abs(b-i)<.03);return C.reduce((b,S)=>b+S,0)/C.length}),w=I(d),x=I(A),E=I(l),y=(v,i,B)=>{let C=Math.min(Ln-1,Math.max(0,i/B*Ln-.5)),b=Math.floor(C),S=Math.min(Ln-1,b+1);return Math.abs(v[b]-v[S])>.05?v[p(i,B)]:v[b]+(v[S]-v[b])*(C-b)};h.forEach(([v,i],B)=>{let C=Math.max(0,Math.min(y(w,v,m)-i,v-y(x,i,f),y(E,i,f)-v)),b=s[B]*4;t[b]=v/zi,t[b+1]=i/zi,t[b+2]=C/zi,t[b+3]=u+2})}),t}var rg=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${If}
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
`;function K1(e){let o=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(t,r)=>{o?.call(e,t,r),t.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${zi}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);`),t.fragmentShader=`varying highp vec4 vCloth;
`+rg+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-bare",e}var{sin:Qr,cos:Ea,PI:X1,min:Rr,max:Ia,abs:Ba,hypot:Y1,asin:ag,floor:sg}=Math,Ec=X1*2,Bc=(e,o,n)=>{let t=Rr(1,Ia(0,(n-e)/(o-e)));return t*t*(3-2*t)},jt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},ig=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],_i=e=>{let o=Rr(21.9999,Ia(0,(e+2.75)/.25)),n=sg(o),t=o-n,r=h=>ig[Rr(22,Ia(0,h))],[a,s,c,u]=[r(n-1),r(n),r(n+1),r(n+2)];return s+.5*t*(c-a+t*(2*a-5*s+4*c-u+t*(3*(s-c)+u-a)))},Ic=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],zn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},cg=(e,o,n)=>{let t=e-jt.mid[0],r=n-jt.mid[1],a=t*jt.along[0]+r*jt.along[1];return[a,t*jt.across[0]+r*jt.across[1]-jt.off,o-_i(a)]},Fi=(e,o,n)=>[jt.mid[0]+e*jt.along[0]+(o+jt.off)*jt.across[0],n+_i(e),jt.mid[1]+e*jt.along[1]+(o+jt.off)*jt.across[1]];function $1(e,o){let n=e.attributes.position,t=n.count,r=new Uint8Array(t),a=[];for(let s=0;s<t;s++){let[c,u,h]=cg(n.getX(s),n.getY(s),n.getZ(s));if(Ba(c)>2.6||h<-.2||h>.075||Ba(u)>.11)continue;let m=Ic[0];for(let g of Ic)Ba(g[0]-c)<Ba(m[0]-c)&&(m=g);let f=Ba(c-m[0]),d=o(s),A=c>2.262||c<-2.475,l=(!d||A)&&Y1(u,h)<(A?.024:.0175),p=!d&&f<.034&&h>.004;if(l||p){r[s]=1;let g=Rr(1,.0028/Ia(1e-4,Y1(u,h))),I=f<(A?.3:.17)?m[0]+Math.sign(c-m[0])*Rr(f,.016):c;n.setXYZ(s,...Fi(I,u*g,h*g))}else{let g=(1-Bc(.013,.062,f))*(1-Bc(-.08,-.165,h));if(g>0){let I=Ia(-zn.nip,Rr(zn.nip,u*.16));n.setXYZ(s,...Fi(c,u+(I-u)*g,h))}}!d&&f<(Ba(c)>2.45?.07:.3)&&a.push(s)}return n.needsUpdate=!0,{strays:a,gone:r,thin:s=>{let c=s.array,u=[];for(let h=0;h<c.length;h+=3)r[c[h]]&&r[c[h+1]]&&r[c[h+2]]||u.push(c[h],c[h+1],c[h+2]);return new Qe(new c.constructor(u),1)}}}var J1=0,j1=1,lg=2,Ag=3;function fg(){let e=Aa(),o=zn.r,n=s=>{let c=s?14:6;Ic.forEach(([m,f,d],A)=>{e.id=A;let l=1+.05*Qr(A*5.1),p=Ea(f),g=Qr(f),I=Ea(d),w=Qr(d);e.shift=([y,v,i])=>{let B=y*p-i*g,C=y*g+i*p;return Fi(m+B,v*I-C*w,v*w+C*I+_i(m)-_i(m+B))};let x=zn.head*l,E=s?[[x,1e-4],[x-6e-4,.004],[x-.0024,.0073],[x-.0054,.0094],[x-.0086,.0098],[x-.0118,.0088],[x-.0142,.007],[x-.0162,.0064],[x-.0184,.0067],[x-.022,.008],[.019,o],[.015,o],[zn.crotch,o]]:[[x,1e-4],[x-.004,.0088],[x-.01,.0096],[x-.016,.0064],[zn.crotch,o]];e.net(E.length-1,c,(y,v,i,B)=>{let[C,b]=E[B],S=y*Ec;e.put([b*Ea(S),b*Qr(S),C],y,C,J1)}),s&&e.net(3,c,(y,v,i,B)=>{let C=y*Ec,b=o+[2e-4,.001,.001,2e-4][B];e.put([b*Ea(C),b*Qr(C),[.0108,.011,.0182,.0184][B]],y,B/3,lg)});for(let y of[-1,1]){let v=s?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],i=(B,C)=>{let b=zn.crotch+(zn.foot*l-zn.crotch)*B,S=o*(1-.1*B)*(B>.9?Math.sqrt(Ia(.1,1-((B-.9)/.108)**2)):1),R=.004+.003*Bc(.55,1,B),T=ag(Rr(.94,.003/S)),L=T+(X1-2*T)*C;return[S*Ea(L),y*(R+S*Qr(L)-.003),b]};e.net(v.length-1,s?10:4,(B,C,b,S)=>e.put(i(v[S],B),.5+y*(.05+.4*B),i(v[S],B)[2],J1)),e.net(v.length-1,1,(B,C,b,S)=>e.put(i(v[S],B),B,i(v[S],B)[2],j1)),s&&e.net(1,10,(B,C)=>{let b=i(1,B),S=i(1,.5);e.put(C?[0,(b[1]+S[1])/2,b[2]-8e-4]:b,B,C,j1)})}}),e.shift=m=>m,e.id=20;let u=s?150:40,h=s?9:4;e.net(u,h,(m,f)=>{let d=jt.end*(2*f-1),A=m*Ec;e.put(Fi(d,jt.r*Ea(A),jt.r*Qr(A)),m,d,Ag)})};n(!0);let t=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,a=r.index.array;return{geometry:r,near:new Qe(a.slice(0,t),1),far:new Qe(a.slice(t),1)}}var ug=`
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
`;function Z1(e){let{geometry:o,near:n,far:t}=fg(),r=new Rt({side:nt,fog:!0});o.setIndex(n),o.computeBoundingSphere(),r.name="line-pegs",e(r);let a=r.onBeforeCompile,s=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(u,h)=>{a.call(r,u,h),u.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),u.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+ug+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>s()+"|line-pegs";let c=new He(o,r);return c.name="The line and its pegs",c.castShadow=!0,c.receiveShadow=!1,c.userData.keepPainted=!0,c.userData.lod={near:n,far:t,on:"near"},c}var Hi=.5,lr=8;function dg(e,o,n){let[t,r,a]=o,s=Array.from({length:Math.ceil((n-r)/Hi)},()=>[]);for(let f=0;f<e.count;f++){let d=e.getY(f);if(d<=r||d>=n)continue;let A=e.getX(f),l=e.getZ(f);Math.hypot(A-t,l-a)<4&&s[Math.floor((d-r)/Hi)]?.push(A,l)}let c=[],u=t,h=a,m=1;return s.forEach((f,d)=>{for(let A=0;A<4;A++){let l=[];for(let I=0;I<f.length;I+=2)Math.hypot(f[I]-u,f[I+1]-h)<m*1.45+.08&&l.push(f[I],f[I+1]);if(l.length<16)return;let p=I=>{let w=l.filter((x,E)=>E%2===I).sort((x,E)=>x-E);return(w[Math.floor(w.length*.03)]+w[Math.floor(w.length*.97)])/2};u=p(0),h=p(1);let g=[];for(let I=0;I<l.length;I+=2)g.push(Math.hypot(l[I]-u,l[I+1]-h));m=g.sort((I,w)=>I-w)[g.length>>1]}c.push([u,r+(d+.5)*Hi,h,m])}),c}function eu(e,o,n){let t=dg(e,o,n);if(t.length<4)return null;let[r,a]=[t[0],t[t.length-1]];t.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),t.push([a[0],a[1]+Hi,a[2],a[3]*.8]);let s=[],c=[];return t.forEach(([u,h,m,f],d)=>{for(let A=0;A<lr;A++){let l=A/lr*Math.PI*2;if(s.push(u+f*Math.cos(l),h,m+f*Math.sin(l)),!d)continue;let p=(d-1)*lr+A,g=(d-1)*lr+(A+1)%lr;c.push(p,p+lr,g,g,p+lr,g+lr)}}),ou("Trunk shade",s,c)}function tu({garments:e,rest:o}){if(!e.length)return null;let n=[],t=[],r=new Set;for(let{patch:h,binding:m}of e){let{nx:f,ny:d}=h,A=n.length/3,l=new Set;for(let{id:p,keys:g,blend:I}of m)r.add(p),I>.3&&l.add(g[0]);n.push(...h.rest);for(let p=0;p<d-1;p++)for(let g=0;g<f-1;g++){let I=p*f+g;l.has(I)&&t.push(A+I,A+I+f,A+I+1,A+I+1,A+I+f,A+I+f+1)}}let a=o.length/3,s=[[],[]],c=1/0,u=-1/0;for(let h=0;h<a;h++)c=Math.min(c,o[h*3]),u=Math.max(u,o[h*3]);for(let h=0;h<a;h++){let m=o[h*3];!r.has(h)&&(m-c<.16||u-m<.16)&&s[m-c<.16?0:1].push(h)}for(let h of s){if(h.length<8)continue;let m=w=>{let x=h.map(E=>o[E*3+w]).sort((E,y)=>E-y);return[x[Math.floor(x.length*.05)],x[Math.floor(x.length*.95)],x[0],x[x.length-1]]},[f,d]=m(0),[,,A,l]=m(1),[p,g]=m(2),I=n.length/3;for(let w of[A,l])n.push(f,w,p,d,w,p,d,w,g,f,w,g);for(let w=0;w<4;w++){let x=(w+1)%4;t.push(I+w,I+w+4,I+x,I+x,I+w+4,I+x+4)}t.push(I+4,I+7,I+5,I+5,I+7,I+6)}return ou("Laundry shade",n,t)}function ou(e,o,n){let t=new ct;t.setAttribute("position",new $e(o,3)),t.setIndex(n);let r=new He(t,new Rt({colorWrite:!1,depthWrite:!1,side:nt}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function nu(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var ru=`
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
`;var au=`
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
`;function su(e,o,n=0){let t=new Int32Array(o*o),r=t.length,a=0,s=0,c=0;for(;c<r;){for(;s<24;)a|=(e[n++]|0)<<24-s,s+=8;let u=a>>>28,h=c+16<r?c+16:r;for(a<<=4,s-=4;c<h;c++){let m=0,f;for(;s<24;)a|=(e[n++]|0)<<24-s,s+=8;for(;(f=Math.clz32(~a))>=s;)for(m+=s,a=s=0;s<24;)a|=(e[n++]|0)<<24-s,s+=8;for(m+=f,a=a<<f<<1,s-=f+1;s<24;)a|=(e[n++]|0)<<24-s,s+=8;let d=u?m<<u|a>>>32-u:m;a<<=u,s-=u;let A=c%o;t[c]=(d&1?-(d+1>>1):d>>1)+(c<o?A?t[c-1]:0:A?t[c-1]+t[c-o]-t[c-o-1]:t[c-o])}}return t}function iu(e){let o=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,o)).trimEnd()),t=new Uint8Array(e,4+o),r=su(t,n.island.N),a=su(t,n.ground.N,n.island.bytes),s=({N:c,x0:u,z0:h,cw:m,ch:f},d)=>{let A=new Float32Array(r.length);for(let l=0;l<A.length;l++)A[l]=(r[l]+(d?d[l]:0))/n.scale;return{N:c,x0:u,z0:h,cw:m,ch:f,h:A}};return{island:s(n.island),ground:s(n.ground,a),profile:n.profile}}var Lo={};Lo.supported=!0;Lo.ready=Promise.resolve();function To(e){if(!e)throw new Error("Assertion failed")}function Ni(e){return(e&1)!==0?~(e>>>1):e>>>1}Lo.decodeVertexBuffer=(e,o,n,t,r)=>{To(t[0]===160||t[0]===161);let a=t[0]&15,s=Math.min(8192/n&-16,256),c=new Uint8Array(s*n),u=a===0?n:n+n/4,h=t.length-u,m=t.slice(h,h+n),f=a===0?null:t.slice(h+n,h+u),d=1,A=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let p=0;p<o;p+=s){let g=Math.min(o-p,s),I=(g+15&-16)>>>4,w=(I+3&-4)>>>2,x=d;d+=a===0?0:n/4,c.fill(0);for(let E=0;E<n;E++){let y=E*g,v=a===0?0:t[x+(E>>>2)]>>>((E&3)<<1)&3;if(v===2)continue;if(v===3){c.set(t.subarray(d,d+g),y),d+=g;continue}let i=d;d+=w;for(let B=0;B<I;B++){let C=t[i+(B>>>2)]>>>((B&3)<<1)&3,b=A[a===0?0:v+1][C],S=y+(B<<4);if(b!==0)if(b===1){let R=d;d+=2;for(let T=0;T<16;T++){let L=T&7,k=t[R+(T>>>3)]>>>L&1;k===1&&(k=t[d++]),c[S+T]=k}}else if(b===2){let R=d;d+=4;for(let T=0;T<16;T++){let L=6-((T&3)<<1),k=t[R+(T>>>2)]>>>L&3;k===3&&(k=t[d++]),c[S+T]=k}}else if(b===4){let R=d;d+=8;for(let T=0;T<16;T++){let L=4-((T&1)<<2),k=t[R+(T>>>1)]>>>L&15;k===15&&(k=t[d++]),c[S+T]=k}}else c.set(t.subarray(d,d+16),S),d+=16}}for(let E=0;E<g;E++){let y=p+E;for(let v=0;v<n;v+=4){let i=a===0?0:f[v>>>2]&3;if(To(i!==3),i===0)for(let B=v;B<v+4;B++){let C=Ni(c[B*g+E]),b=m[B]+C&255,S=y*n+B;e[S]=m[B]=b}else if(i===1)for(let B=v;B<v+4;B+=2){let C=Ni(c[B*g+E]+(c[(B+1)*g+E]<<8)),b=m[B]+(m[B+1]<<8);b=b+C&65535;let S=y*n+B;e[S]=m[B]=b&255,e[S+1]=m[B+1]=b>>>8}else if(i===2){let B=v,C=c[B*g+E]+(c[(B+1)*g+E]<<8)+(c[(B+2)*g+E]<<16)+(c[(B+3)*g+E]<<24),b=m[B]+(m[B+1]<<8)+(m[B+2]<<16)+(m[B+3]<<24),S=f[v>>>2]>>>4;b=b^(C>>>S|C<<32-S);let R=y*n+B;e[R]=m[B]=b&255,e[R+1]=m[B+1]=b>>>8&255,e[R+2]=m[B+2]=b>>>16&255,e[R+3]=m[B+3]=b>>>24}}}}let l=Math.max(u,a===0?32:24);if(To(d==t.length-l),r==="OCTAHEDRAL"){To(n===4||n===8);let p=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),g=n===4?127:32767;for(let I=0;I<4*o;I+=4){let w=p[I+0],x=p[I+1],E=p[I+2];w/=E,x/=E;let y=1-Math.abs(w)-Math.abs(x),v=Math.max(-y,0);w-=w>=0?v:-v,x-=x>=0?v:-v;let i=g/Math.hypot(w,x,y);p[I+0]=Math.round(w*i),p[I+1]=Math.round(x*i),p[I+2]=Math.round(y*i)}}else if(r==="QUATERNION"){To(n===8);let p=new Int16Array(e.buffer);for(let g=0;g<4*o;g+=4){let I=p[g+3],w=I&3,x=Math.SQRT1_2/(I|3),E=p[g+0]*x,y=p[g+1]*x,v=p[g+2]*x,i=Math.sqrt(Math.max(0,1-E**2-y**2-v**2));p[g+(w+1)%4]=Math.round(E*32767),p[g+(w+2)%4]=Math.round(y*32767),p[g+(w+3)%4]=Math.round(v*32767),p[g+(w+0)%4]=Math.round(i*32767)}}else if(r==="EXPONENTIAL"){To((n&3)===0);let p=new Int32Array(e.buffer),g=new Float32Array(e.buffer);for(let I=0;I<n*o/4;I++){let w=p[I],x=w>>24,E=w<<8>>8;g[I]=2**x*E}}else if(r==="COLOR"){To(n===4||n===8);let p=(1<<n*2)-1,g=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,o*4),I=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,o*4);for(let w=0;w<o*4;w+=4){let x=g[w+0],E=I[w+1],y=I[w+2],v=g[w+3],B=(1<<31-Math.clz32(v)+1)-1,C=x+E-y,b=x+y,S=x-E-y,R=v&B>>1;R=R<<1|R&1;let T=p/B;g[w+0]=Math.round(C*T),g[w+1]=Math.round(b*T),g[w+2]=Math.round(S*T),g[w+3]=Math.round(R*T)}}};function Ot(e,o){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=o}Lo.decodeIndexBuffer=(e,o,n,t)=>{To(t[0]===225),To(o%3===0),To(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let a=o/3,s=1,c=s+a,u=t.length-16;function h(){let g=0;for(let I=0;;I+=7){let w=t[c++];if(g|=(w&127)<<I,w<128)return g}}let m=0,f=0,d=new Uint32Array(32),A=new Uint32Array(16);function l(g){return f+=Ni(g)}let p=0;for(let g=0;g<a;g++){let I=t[s++],w=I>>>4,x=I&15;if(w<15){let E=d[(w<<1)+0],y=d[(w<<1)+1],v=-1;if(x===0)v=m++,Ot(A,v);else if(x<13)v=A[x];else if(x===13)v=--f,Ot(A,v);else if(x===14)v=++f,Ot(A,v);else if(x===15){let i=h();v=l(i),Ot(A,v)}Ot(d,y),Ot(d,v),Ot(d,v),Ot(d,E),r[p++]=E,r[p++]=y,r[p++]=v}else{let E=-1,y=-1,v=-1;if(x<14){let i=t[u+x],B=i>>>4,C=i&15;E=m++,B===0?y=m++:y=A[B-1],C===0?v=m++:v=A[C-1],Ot(A,E),B===0&&Ot(A,y),C===0&&Ot(A,v)}else{let i=t[c++];i===0&&(m=0);let B=i>>>4,C=i&15;x===14?E=m++:E=l(h()),B===0?y=m++:B===15?y=l(h()):y=A[B-1],C===0?v=m++:C===15?v=l(h()):v=A[C-1],Ot(A,E),(B===0||B===15)&&Ot(A,y),(C===0||C===15)&&Ot(A,v)}Ot(d,E),Ot(d,y),Ot(d,y),Ot(d,v),Ot(d,v),Ot(d,E),r[p++]=E,r[p++]=y,r[p++]=v}}};Lo.decodeIndexSequence=(e,o,n,t)=>{To(t[0]===209),To(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let a=1;function s(){let u=0;for(let h=0;;h+=7){let m=t[a++];if(u|=(m&127)<<h,m<128)return u}}let c=new Uint32Array(2);for(let u=0;u<o;u++){let h=s(),m=h&1,f=Ni(h>>>1);r[u]=c[m]+=f}};Lo.decodeGltfBuffer=(e,o,n,t,r,a)=>{let s={ATTRIBUTES:Lo.decodeVertexBuffer,TRIANGLES:Lo.decodeIndexBuffer,INDICES:Lo.decodeIndexSequence};To(s[r]!==void 0),s[r](e,o,n,t,a)};Lo.decodeGltfBufferAsync=(e,o,n,t,r)=>{let a=new Uint8Array(e*o);return Lo.decodeGltfBuffer(a,e,o,n,t,r),Promise.resolve(a)};function cu(e){let o=e?.polygon;if(!Array.isArray(o)||o.length<3||o.length>32||!o.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!hg(e.center,o)||o.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function hg(e,o){return o.every((n,t)=>{let r=o[(t+1)%o.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var lu=`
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
`;var _n=.02,ba=9.8,Au=new X(.84,.24,.485).normalize(),mg=`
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
  }`,pg=`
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
  }`,fu=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,gg=`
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
  }`,vg=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${fu}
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
  }`,xg=`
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
  }`,yg=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,wg=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,Eg=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Bg=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${fu}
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
  }`;function uu({scene:e,camera:o,rand:n=Math.random}){let t=(G,H)=>G+(H-G)*n(),r=0,a=[0,1,2].map(()=>{let G={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:Au},uSea:{value:_n},uWet:{value:1}},H=new He(new ct,new zt({uniforms:G,vertexShader:mg,fragmentShader:pg,side:nt,fog:!1}));return H.visible=!1,H.frustumCulled=!1,e.add(H),{mesh:H,u:G,leap:null}}),s=a[0].mesh,c=!1;function u(G){G.material.map&&(G.material.map.colorSpace=Io);for(let H of a)H.mesh.geometry=G.geometry,H.u.uMap.value=G.material.map;c=!0}let h=new mf(1,1,1,48,8,!0),m=Array.from({length:6},()=>{let G={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:Au},uC:{value:new X}},H=new He(h,new zt({uniforms:G,vertexShader:gg,fragmentShader:vg,transparent:!0,depthWrite:!1,side:nt,fog:!1}));return H.visible=!1,H.frustumCulled=!1,e.add(H),{mesh:H,u:G,t0:-1e9,life:1}}),f=new yi(.5,40).rotateX(-Math.PI/2),d=Array.from({length:6},()=>{let G={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new X}},H=new He(f,new zt({uniforms:G,vertexShader:Eg,fragmentShader:Bg,transparent:!0,depthWrite:!1,fog:!1}));return H.visible=!1,H.frustumCulled=!1,H.renderOrder=-1,e.add(H),{mesh:H,u:G,t0:-1e9,life:1,r:.5}}),A=new or(1,1),l=Array.from({length:8},()=>{let G={uAge:{value:0},uOpacity:{value:.2}},H=new He(A,new zt({uniforms:G,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:wg,transparent:!0,depthWrite:!1,fog:!1}));return H.visible=!1,H.frustumCulled=!1,e.add(H),{mesh:H,u:G,t0:-1e9,life:1.3,p:new X,size:.4}}),p=160,g=new ct,I=new Float32Array(p*12),w=[];for(let G=0;G<p;G++){I.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],G*12);let H=G*4;w.push(H,H+1,H+2,H,H+2,H+3)}g.setAttribute("position",new Qe(I,3)),g.setIndex(w),g.userData.dynamic=!0;let x=new Qe(new Float32Array(p*12),3),E=new Qe(new Float32Array(p*12),3),y=new Qe(new Float32Array(p*4).fill(-1e9),1),v=new Qe(new Float32Array(p*4),1);g.setAttribute("aP0",x),g.setAttribute("aV0",E),g.setAttribute("aT0",y),g.setAttribute("aSize",v);let i={uT:{value:0},uPx:{value:.001},uSea:{value:_n}},B=new He(g,new zt({uniforms:i,vertexShader:xg,fragmentShader:yg,transparent:!0,depthWrite:!1,side:nt,fog:!1}));B.frustumCulled=!1,B.visible=!1,e.add(B);let C=0,b=-1;function S(G,H,O,ne=r){let ie=C;C=(C+1)%p;for(let oe=ie*4;oe<ie*4+4;oe++)x.setXYZ(oe,G.x,G.y,G.z),E.setXYZ(oe,H.x,H.y,H.z),y.setX(oe,ne),v.setX(oe,O);x.needsUpdate=E.needsUpdate=y.needsUpdate=v.needsUpdate=!0,b=Math.max(b,ne+1.7)}let R=null,T=0,L=[-1e9,-1e9,-1e9,-1e9];function k(G){R=G}let Q=G=>G.reduce((H,O)=>r-O.t0>O.life?O:r-H.t0>r-O.t0?H:O,G[0]),D=new X,M=new X;function z(G,H,O,ne,ie=0){let oe=O?1+.6*ie:.45,ce=O?.8:.4,ue=Q(m);ue.t0=r,ue.life=ce,ue.mesh.position.set(G,_n-.01,H),ue.mesh.visible=!0,ue.u.uR0.value=O?.08:.04,ue.u.uR1.value=O?.15*oe:.08,ue.u.uH.value=O?t(.4,.52)*oe:t(.22,.3),ue.u.uSeed.value=n(),ue.u.uC.value.set(G,_n,H);let we=Q(d);we.t0=r,we.life=O?3.2:2,we.r=O?.55*oe:.3,we.mesh.position.set(G,_n+.004,H),we.mesh.visible=!0,we.u.uSeed.value=n(),we.u.uC.value.set(G,_n,H);let ve=Math.round(O?t(22,34)*Math.min(oe,1.4):t(8,12)),pe=ue.u.uR1.value;for(let ye=0;ye<ve;ye++){let ge=t(0,Math.PI*2),Se=t(55,80)*Math.PI/180,Le=O?t(1.5,3):t(1.1,2.2);D.set(G+Math.cos(ge)*pe*.8,_n+t(.02,.12),H+Math.sin(ge)*pe*.8),M.set(Math.cos(ge)*Math.cos(Se)*Le+ne.x*.15,Math.sin(Se)*Le,Math.sin(ge)*Math.cos(Se)*Le+ne.z*.15),S(D,M,t(.015,.03),r+(O?.06:0)+t(0,.05))}if(O)for(let ye=0;ye<3;ye++){let ge=Q(l);ge.t0=r+.05*ye,ge.life=t(1,1.5),ge.size=t(.35,.6)*oe,ge.p.set(G+t(-.15,.15),_n+t(.1,.25),H+t(-.15,.15)),ge.u.uOpacity.value=t(.05,.1)}if(R){let ye=T;T=(T+1)%4,R[ye].set(G,H,0,O?1:.6),L[ye]=r}}let N=new Jt,W=new Jt,$=new Ue,Y=new X(0,1,0),re=new X(0,0,1),U=new X,Z=new X,te=new X;function se(G,H,O=t(0,Math.PI*2)){let ne=c&&a.find(ze=>!ze.leap);if(!ne)return!1;let ie=t(.5,.66),oe=t(.4,.75),ce=.55*ie,ue=oe+ce,we=Math.sqrt(2*ue/ba),ve=2*we,pe=ba*we,ye=t(1.7,2.6),ge=ye/ve,Se=(pe-Math.sqrt(pe*pe-2*ba*ce))/ba,Le=n()<.55?t(.6,1):t(0,.3);return ne.leap={t0:r,L:ie,dur:ve,vy:pe,vh:ge,dir:new X(Math.cos(O),0,Math.sin(O)),x0:G,z0:H,depth:ce,tOut:Se,tIn:ve-Se,roll:(n()<.5?-1:1)*(.15+.75*Le),slap:Le,kick:n()<.5?-1:1,phase:t(0,6.28),crossed:0},ne.mesh.scale.setScalar(ie),ne.mesh.visible=!0,!0}let ee=[];function _(G){if(!c)return!1;let H=r,O=t(0,Math.PI*2),ne=null;for(let ie of G){let oe=ie===ne;ne=ie,oe||(O=t(0,Math.PI*2)),ee.push({at:H,x:ie.x+(oe?t(-1.6,1.6):0),z:ie.z+(oe?t(-1.6,1.6):0),a:O+t(-.5,.5)}),H+=oe?t(.25,1.1):t(.4,2.2)}return!0}function F(G,H,O){return O.set(G.x0+G.dir.x*G.vh*H,_n-G.depth+G.vy*H-.5*ba*H*H,G.z0+G.dir.z*G.vh*H)}function j(G,H){let O=G.leap,ne=r-O.t0,ie=G.u;if(ne>O.dur+.25){G.leap=null,G.mesh.visible=!1;return}F(O,ne,G.mesh.position);let oe=Math.max(0,ne-.05);Z.set(O.dir.x*O.vh,O.vy-ba*oe,O.dir.z*O.vh),$.lookAt(Z,U,Y),N.setFromRotationMatrix($);let ce=Math.min(1,Math.max(0,(ne-O.tOut)/Math.max(O.tIn-O.tOut,.01)));N.multiply(W.setFromAxisAngle(re,O.roll*(ce*ce*(3-2*ce)))),G.mesh.quaternion.copy(N);let ue=ne-O.tOut,we=ne<O.tOut?1:Math.exp(-Math.max(0,ue)/.12);O.phase+=H*(ne<O.tOut?8:5)*6.2832,ie.uPhase.value=O.phase,ie.uAmp.value=.1*we+.012,ie.uFlex.value=O.kick*.5*(.15*K(.55,.95,ce)-.1*Math.exp(-Math.max(0,ue)/.1)*(ne>O.tOut?1:0)),ue>0&&ue<.22&&n()<Math.min(1,H*50)&&(G.mesh.localToWorld(te.set(0,0,-.42)),S(te,Z.clone().multiplyScalar(.5).add(M.set(t(-.4,.4),t(-.2,.5),t(-.4,.4))),t(.025,.045))),O.crossed===0&&ne>=O.tOut&&(O.crossed=1,F(O,O.tOut,D),z(D.x,D.z,!1,Z)),O.crossed===1&&ne>=O.tIn&&(O.crossed=2,F(O,O.tIn,D),z(D.x,D.z,!0,Z,O.slap))}function K(G,H,O){let ne=Math.min(1,Math.max(0,(O-G)/(H-G)));return ne*ne*(3-2*ne)}function V(G){r+=G;for(let H=ee.length-1;H>=0;H--)if(r>=ee[H].at){let O=ee.splice(H,1)[0];se(O.x,O.z,O.a)}for(let H of a)H.leap&&j(H,G);for(let H of m){let O=(r-H.t0)/H.life;H.mesh.visible=O>=0&&O<=1,H.mesh.visible&&(H.u.uAge.value=O)}for(let H of d){let O=(r-H.t0)/H.life;H.mesh.visible=O>=0&&O<=1,H.mesh.visible&&(H.u.uAge.value=O,H.mesh.scale.setScalar(2*H.r*(.45+.55*(1-Math.pow(1-Math.min(1,O*3),2)))))}for(let H of l){let O=(r-H.t0)/H.life;H.mesh.visible=O>=0&&O<=1,H.mesh.visible&&(H.u.uAge.value=O,H.mesh.position.copy(H.p).y+=.12*O*H.life,H.mesh.quaternion.copy(o.quaternion),H.mesh.scale.setScalar(H.size*(.7+.6*O)))}if(B.visible=r<b,i.uT.value=r,B.visible&&(i.uPx.value=2*Math.tan(o.fov*Math.PI/360)/(globalThis.innerHeight||720)),R)for(let H=0;H<4;H++){let O=r-L[H];O>4.5?R[H].w=0:R[H].z=O}}return{fish:s,fishes:a.map(G=>G.mesh),setModel:u,setRipples:k,start:se,school:_,update:V,splash:z,parts:{crowns:m,foams:d,mists:l,drops:B},get active(){return ee.length>0||a.some(G=>G.leap)},get ready(){return c}}}var{sin:Ca,cos:vs,PI:Sa,min:kr,max:Dr,hypot:Ig,abs:mu}=Math,bc=2*Sa,bg=(e,o,n)=>e+(o-e)*n;var Co=6,Ma=7,du=[.9,1.02,1.08,1.04,.92,.66],Cg=.088,hu={full:[0,3,1,4,0,2,5,Co,Co,Co,Co,Co,Ma,Ma],light:[0,3,1,4,2,Co,Co,Co,Ma,Ma]},Sg=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Mg=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],Qg=(e,o)=>{let n=e.length-1,t=kr(n-1e-6,Dr(0,o*n)),r=Math.floor(t),a=t-r,s=c=>e[Dr(0,kr(n,c))];return[0,1].map(c=>{let u=s(r-1)[c],h=s(r)[c],m=s(r+1)[c],f=s(r+2)[c];return .5*(2*h+(m-u)*a+(2*u-5*h+4*m-f)*a*a+(3*h-u-3*m+f)*a*a*a)})};function Rg(e,o,n){let t=Qg(o?Mg:Sg,n),r=(c,u)=>Dr(0,1-mu(n-c)/u),a=Dr(0,kr(1,(t[0]-.35)/.3)),s=1;return e===1&&(s+=o?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(s+=a*(o?.022*vs(n*bc*11)+(e===2?0:.1*r(.5,.06)):.016*vs(n*bc*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(s-=o?.05:.03*r(.4,.2)),[t[0]*s,t[1]*s]}function kg(e){let o={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},t=(s,c,u,h,m)=>(s.pos.push(...c),s.nor.push(...u),s.part.push(...h),s.ink.push(...m),s.pos.length/3-1);e.forEach((s,c)=>{let u=c*7%10/10,h=(f,d)=>f.forEach(([A,l,p,g,I],w)=>{let x=f[Dr(0,w-1)],E=f[kr(f.length-1,w+1)],y=-(E[1]-x[1])/(mu(E[0]-x[0])+1e-6);for(let v=0;v<d;v++){let i=v/d*bc,B=Ig(1,y),C=t(o,[l*vs(i),g+p*Ca(i),A],[vs(i)/B,Ca(i)/B,y/B],[c,0,u,s],I);if(w){let b=C-d,S=C-v+(v+1)%d;o.index.push(b,S-d,C,S-d,S,C)}}}),m=(f,d,A)=>f.forEach((l,p)=>{let g=t(o,[l[0]-d,l[1],l[2]],[0,1,0],[c,0,u,s],A);t(o,[l[0]+d,l[1]+d,l[2]],[0,1,0],[c,0,u,s],A),p&&o.index.push(g-2,g-1,g,g-1,g+1,g)});if(s<6){let f=Cg*du[s],d=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][s],A=d.map(p=>p*.42),l=du[s];h([[-.03,3e-4,3e-4,0,A],[-.0285,.0026,.0024,0,A],[-.024,.0033,.003,0,A],[-.0205,.0024,.0024,0,A],[-.016,.0044,.0044,4e-4,d],[-.008,.0054,.0052,6e-4,d],[-.001,.004,.004,0,d],[.004,.0032,.0031,0,A],[.014,.0036,.0034,-4e-4,A],[.026,.0026,.0025,-.0012,A],[.035,4e-4,4e-4,-.002,A]].map(([p,g,I,w,x])=>[p*l,g*l,I*l,w*l,x]),8);for(let p of[-1,1]){m([[p*.0014,.002,-.0275],[p*.007,.006,-.0385],[p*.012,.0085,-.048]].map(g=>g.map(I=>I*l)),42e-5*l,[.1,.075,.055]),m([[p*.0118,.0084,-.0476],[p*.013,.009,-.05]].map(g=>g.map(I=>I*l)),.0011*l,[.16,.1,.05]);for(let g of[-.016,-.009,-.003])m([[p*.003,-.003,g],[p*.009,-.004,g-.003],[p*.012,-.013,g-.001]].map(I=>I.map(w=>w*l)),4e-4*l,[.08,.06,.045])}for(let p of[-1,1])for(let g of[1,0]){let w=[.34,.72,1],x=g?5e-4:-.0085,E=t(o,[p*.0028*l,.0016,x*l],[0,1,0],[c,p*(1+g),0,s],[0,0,0]),y=w.map(v=>Array.from({length:27},(i,B)=>{let[C,b]=Rg(s,g,B/26).map(R=>R*v),S=.055*Ca(kr(1,C)*Sa)+(g?0:.01);return t(o,[p*(.0028*l+C*f),.0016+S*f,x*l-b*f],[-p*.16*vs(kr(1,C)*Sa),1,0],[c,p*(1+g),v,s],[C,b,B/26])}));for(let v=0;v<26;v++){o.index.push(E,y[0][v],y[0][v+1]);for(let i of[0,1])o.index.push(y[i][v],y[i+1][v],y[i][v+1],y[i][v+1],y[i+1][v],y[i+1][v+1])}}}else if(s===Co){let f=[.016,.014,.013],d=[.62,.37,.03],A=[.72,.68,.58];h([[-.018,3e-4,3e-4,-.001,f],[-.0172,.0034,.0032,-.001,f],[-.0135,.0043,.0042,-6e-4,f],[-.0112,.004,.004,0,d],[-.0085,.0068,.0066,8e-4,d],[-.0062,.0077,.0075,.001,f],[-.001,.0076,.0074,8e-4,f],[.0015,.0066,.0064,4e-4,d],[.004,.008,.0076,2e-4,d],[.0058,.0085,.0081,0,f],[.011,.0084,.0079,-8e-4,f],[.0128,.0078,.0074,-.0012,A],[.0168,.0052,.005,-.0024,A],[.019,4e-4,4e-4,-.0032,A]],10);for(let l of[-1,1]){m([[l*.0012,.0016,-.0168],[l*.0036,.0052,-.0205],[l*.0052,.0034,-.0238]],45e-5,f),[-.008,-.004,.001].forEach((p,g)=>m([[l*.0045,-.004,p],[l*.0085,-.0075,p+.001+.002*g],[l*.0075,-.0125,p+.003+.003*g]],g===2?.0013:7e-4,g===2?[.42,.22,.02]:f));for(let p of[0,1])r(c,l,p,p?.0125:.0185,p?.0052:.0068,[l*.0052,.0062,p?-.001:-.004],s,.28)}}else{let f=[.1,.3,.06],d=[.02,.2,.52],A=[.012,.022,.03],l=[.03,.16,.12],p=[[-.033,4e-4,4e-4,0,l],[-.032,.0048,.0036,0,l],[-.0285,.0062,.0046,0,l],[-.025,.005,.004,0,l],[-.0238,.0022,.0022,0,A],[-.0215,.0046,.0048,2e-4,f],[-.014,.0062,.0068,8e-4,f],[-.007,.0052,.0056,4e-4,f],[-.003,.0034,.0034,0,A]];for(let g=0;g<=18;g++){let I=g/18;p.push([I*.078,bg(.0032,.0021,I**.6)*(1+.22*Dr(0,I-.8)*5),.0024,-.0016*Ca(I*Sa*.9)-.004*I*I,g%2?d:g%4?[.016,.11,.3]:A])}p.push([.08,3e-4,3e-4,-.004,A]),h(p,8);for(let g of[-1,1]){m([[g*.001,-.004,.078],[g*.0026,-.0042,.0865]],9e-4,A);for(let I of[0,1])r(c,g,I,.064,I?.0185:.015,[g*.003,.0062,I?-.005:-.015],s,I?-.1:.1)}}});function r(s,c,u,h,m,f,d,A){let l=d===Co?7:12,p=-1;for(let g=0;g<=l;g++){let I=g/l,w=m*(d===Co?Ca(Sa*(.08+.88*I))**.7:kr(1,.22+3.2*I)**.7*(1-Dr(0,(I-.72)/.28)**2.2)**.5*(u?1-.25*I:.78+.22*I)),x=-A*h*I,E=[.38,-.62].map(y=>t(n,[f[0]+c*I*h,f[1]+.04*h*Ca(I*Sa),f[2]+x-y*w],[0,1,0],[s,c*(1+u),I,d],[I*h,y*w,y>0?0:1]));p>=0&&n.index.push(p,p+1,E[0],p+1,E[1],E[0]),p=E[0]}}let a=s=>{let c=new ct;for(let[u,h,m]of[["position",3,s.pos],["normal",3,s.nor],["part",4,s.part],["ink",3,s.ink]])c.setAttribute(u,new $e(m,h));return c.setIndex(s.index),c.boundingSphere=new bo(new X,1e4),c};return{solid:a(o),clear:a(n)}}var Dg=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,pu=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,Tg=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,Lg=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${pu}
${Tg}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),zg=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${pu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function gu({scene:e,phone:o=!1}){let n=o?hu.light:hu.full,t=n.length,r=Array.from({length:t},()=>new Lt),a=Array.from({length:t},()=>new Lt),s={value:0},{solid:c,clear:u}=kg(n),h={flyAt:{value:r},flyHow:{value:a},flyClock:s},m=(p,g,I)=>{let w=new He(p,new zt({uniforms:h,vertexShader:Dg(t),fragmentShader:g,side:nt,fog:!1,...I}));return w.frustumCulled=!1,w.visible=!1,w.matrixAutoUpdate=!1,e.add(w),w},f=m(c,Lg,{}),d=m(u,zg,{transparent:!0,depthWrite:!1});f.name="insects",d.name="insect_wings",d.renderOrder=3;let A=p=>n.flatMap((g,I)=>(p==="butterfly"?g<6:g===p)?[I]:[]);function l(p,g,I,w,x,E,y,v,i=1){r[p].set(g,I,w,x),a[p].set(E,y,v,i)}return{mesh:f,wings:d,roll:n,of:A,pose:l,at:r,how:a,clock:s,held:!1,away:p=>{a[p].w=0},show(){f.visible=a.some(p=>p.w>0),d.visible=n.some((p,g)=>p>=Co&&a[g].w>0)}}}var{sin:zo,cos:Ar,PI:Sc,min:_g,max:Fg,abs:Mc,hypot:vu,sqrt:yu}=Math,Qa=2*Sc,Hg=(e,o,n)=>e+(o-e)*n,Gi=[36,52],vn=.02,Qc=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],Ng=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],Gg=(e,o)=>{let n=e-Ct.centre[0],t=o-Ct.centre[1];return Mc(n*Ct.axis[0]+t*Ct.axis[1])<5.5&&Mc(t*Ct.axis[0]-n*Ct.axis[1])<2.4},xu=[-.72,-.17];function wu(e){let o=5190,n=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,t=[];for(let r of Qc){let a=[];for(let s=0;s<9e3&&a.length<r.pads;s++){let c=n()*Qa,u=r.r*yu(n()),h=r.at[0]+Ar(c)*u*1.25,m=r.at[1]+zo(c)*u,f=n()*Qa,d=n(),A=e(h,m);if(A==null||A<xu[0]||A>xu[1]||Ng.some(([p,g,I])=>vu(h-p,m-g)<I)||Gg(h,m))continue;let l=.085+.085*d**1.3;a.some(p=>vu(p[0]-h,p[2]-m)<.98*(p[3]+l))||a.push([h,A,m,l,f,d])}t.push(...a)}return{pads:t}}function Eu(e,{level:o,time:n},t=!1){let r=wu(e).pads,a=[],s=[],c=[],u=[],h=t?16:22,m=(p,g,I)=>(a.push(...p),s.push(g[0],g[1]),c.push(...I),a.length/3-1);for(let[p,,g,I,w,x]of r){let E=x>.82?.02:.004,y=[0,.5,.86,1],v=a.length/3;y.forEach((i,B)=>{for(let C=0;C<=h;C++){let b=w+.2+(Qa-.4)*C/h,S=1+.03*zo(b*5+x*30)+.02*zo(b*9),R=I*i*(B?S:0),T=B?1:0;m([p+Ar(b)*R*T,vn+.007+E*i**4*(1+.5*zo(b*3+x*9))+.0025*i*i*zo(b*4+x*20),g+zo(b)*R*T],[p,g],[x*.9,(b-w)/Qa,i])}});for(let i=0;i<y.length-1;i++)for(let B=0;B<h;B++){let C=v+i*(h+1)+B;i&&u.push(C,C+1,C+h+1),u.push(C+1,C+h+2,C+h+1)}}let f=r.filter((p,g)=>g%4===1&&p[5]<.8);f.forEach(([p,,g,I,w,x],E)=>{let y=w+3,v=p+Ar(y)*I*1.05,i=g+zo(y)*I*1.05,B=.07+.02*(x*7.3%1),C=E%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([S,R,T,L,k],Q)=>{for(let D=0;D<S;D++){let M=w+(D+Q*.37)/S*Qa,z=B*R,N=Hg(1.35,T,C),W=Ar(M),$=zo(M),Y=a.length/3;for(let re=0;re<=3;re++)for(let U=-1;U<=1;U++){let Z=re/3,te=L/.024*.3*B*zo(Sc*_g(1,.12+Z*.8))**.8*(re===3?.1:1)*U,se=z*zo(N)*Z+z*.22*Z*Z-z*.16*(1-Mc(U))*zo(Sc*Z);m([v+W*(z*Ar(N)*Z+.006)-$*te,vn+.012+.004*Q+se,i+$*(z*Ar(N)*Z+.006)+W*te],[p,g],[k+x*.9,U,Z])}for(let re=0;re<3;re++)for(let U=0;U<2;U++){let Z=Y+re*3+U;u.push(Z,Z+1,Z+3,Z+1,Z+4,Z+3)}}}),C===1)for(let S=0;S<14;S++){let R=S*2.4,T=.004+.016*yu(S/14),L=Ar(R),k=zo(R),Q=vn+.03+.014*(1-S/20),D=a.length/3;m([v+L*T*.5-k*.002,vn+.018,i+k*T*.5+L*.002],[p,g],[3,0,0]),m([v+L*T*.5+k*.002,vn+.018,i+k*T*.5-L*.002],[p,g],[3,0,0]),m([v+L*T*1.3,Q,i+k*T*1.3],[p,g],[3,0,1]),u.push(D,D+1,D+2)}});let d=new ct;d.setAttribute("position",new $e(a,3)),d.setAttribute("floats",new $e(s,2)),d.setAttribute("made",new $e(c,3)),d.setIndex(u),d.computeVertexNormals();{let p=d.attributes.normal;for(let g=0;g<p.count;g++)p.getY(g)<0&&p.setXYZ(g,-p.getX(g),-p.getY(g),-p.getZ(g))}let A=new Rt({side:nt});A.name="water_lilies",A.customProgramCacheKey=()=>"water-lilies",A.onBeforeCompile=p=>{Object.assign(p.uniforms,{lilyLevel:o,lilyTime:n}),p.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+p.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${vn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(vn-.05).toFixed(3)}, floats.y), smoothstep(${Gi[0].toFixed(1)}, ${Gi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),p.fragmentShader=`varying vec3 vLily;
`+p.fragmentShader.replace("#include <color_fragment>",Pg)};let l=new He(d,A);return l.name="water_lilies",l.userData.pads=r.length,l.userData.flowers=f.length,d.computeBoundingSphere(),l}var Cc={toward:[-.866,-.5],run:1.02};function Bu(e,{level:o},n=!1){let t=n?9:14,r=[],a=[],s=[];for(let[m,,f,d,A]of wu(e).pads){let l=Fg(.03,vn-e(m,f)),p=l*Cc.run;for(let[g,I,w,x,E,y]of[[-.012,-.008,1.02,1.2,0,.34],[Cc.toward[0]*p,Cc.toward[1]*p,.84,1.1+.35*l,l/1.33,.52*Math.exp(-l*.9)]]){let v=r.length/3,i=m+g,B=f+I,C=(b,S,R)=>{r.push(i+Ar(S)*d*b,vn+.0035,B+zo(S)*d*b),a.push(E,R)};C(0,0,y);for(let[b,S]of[[w*.82,y],[w*x,0]])for(let R=0;R<t;R++)C(b,A+R/t*Qa,S);for(let b=0;b<t;b++){let S=v+1+b,R=v+1+(b+1)%t;s.push(v,R,S,S,R,S+t,R,R+t,S+t)}}}let c=new ct;c.setAttribute("position",new $e(r,3)),c.setAttribute("shade",new $e(a,2)),c.setIndex(s),c.computeBoundingSphere();let u=new zt({uniforms:{lilyLevel:o},transparent:!0,depthWrite:!1,fog:!1,side:nt,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${vn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Gi[0]*.7).toFixed(1)}, ${Gi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),h=new He(c,u);return h.name="lily_shade",h.renderOrder=2,h}var Pg=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var xs=.02,Rc=new X(14,0,0),Ra={c:new X(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Iu(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let n=o;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var ka=(e,o,n)=>{let t=Math.min(1,Math.max(0,(n-e)/(o-e)));return t*t*(3-2*t)};function Og(e,o={},{side:n=nt,blending:t=LA}={}){return new zt({uniforms:{uColor:{value:new rt},uColor2:{value:new rt},uAlpha:{value:1},uT:{value:0},...o},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:t,fog:!1})}function bu({scene:e,camera:o,groundY:n,still:t=!1,lightTier:r=!1,wind:a=null,seed:s=Math.random()*1e9|0}){let c=Iu(s),u=(P,q)=>P+(q-P)*c(),h=0,m=new X,f=new X;function d(P,q,ae=.7){o.getWorldDirection(m),m.y=0,m.lengthSq()<1e-6&&m.set(0,0,-1),m.normalize();let fe=Math.atan2(m.x,m.z)+(c()-.5)*ae,le=u(P,q);return new X(o.position.x+Math.sin(fe)*le,0,o.position.z+Math.cos(fe)*le)}let A=gu({scene:e,phone:r}),l=A.of("butterfly").map(P=>({id:P,ph:c()*10,pos:new X,vel:new X,goal:null,rest:0,h:.85,yaw:c()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),p=[],g={x0:-14,x1:38,z0:-20,z1:18},I=()=>!1;function w(P,q,ae){for(let fe=0;fe<30;fe++){let le=P?new X(P.x+u(-ae,ae),0,P.z+u(-ae,ae)):new X(u(g.x0,g.x1),0,u(g.z0,g.z1));if(!(P&&Math.hypot(le.x-P.x,le.z-P.z)<q)&&n(le.x,le.z)>.25&&!I(le.x,le.z))return le}return null}let x=!1,E=!1,y=u(15,35);function v(P){let q=l[0],ae=P?new X(P.x,0,P.z):w(d(5,8,.3),0,1.5);return ae?(q.pos.set(ae.x,n(ae.x,ae.z)+q.h,ae.z),q.goal=w(ae,1,3),E=!0,!0):!1}let i=(P,q)=>(P[0]-q[0])**2+(P[1]-q[1])**2+(P[2]-q[2])**2;function B(P,q){let ae=p.filter(fe=>fe[3]>1&&!l.some(le=>le!==P&&le.perch&&i(le.perch,fe)<.06));return ae.length?(P.perch=q||ae[Math.floor(c()*ae.length)],P.sat=0,P.stay=u(9,26),!0):!1}function C(P,q,ae,fe){let le=P.perch,Be=f.set(le[0]-P.pos.x,0,le[2]-P.pos.z),xe=Be.length(),_e=le[1]+.012;if(P.sat){P.sat+=q,P.pos.lerp(f.set(le[0],_e,le[2]),Math.min(1,q*5));let Ze=.16+1.3*ka(-.1,.75,Math.sin(ae*.55)+.35*Math.sin(ae*1.9));P.open+=(Ze-P.open)*Math.min(1,q*3.2),(P.sat>P.stay||o.position.distanceToSquared(P.pos)<.12)&&(P.perch=null,P.rest=0,P.goal=w(P.pos,2,6)||w()||P.goal,P.vel.set(0,0,.6))}else{let Ze=Math.min(1.1,.25+xe*.9),vt=Math.atan2(Be.z,Be.x)+Math.min(1,xe)*(.8*Math.sin(ae*.9)+.5*Math.sin(ae*2.3));P.vel.lerp(f.set(Math.cos(vt)*Ze,0,Math.sin(vt)*Ze),Math.min(1,q*4)),xe<.25?(P.pos.x+=(le[0]-P.pos.x)*Math.min(1,q*3.5),P.pos.z+=(le[2]-P.pos.z)*Math.min(1,q*3.5)):P.pos.addScaledVector(P.vel,q);let Xe=_e+Math.min(.7,xe*.6)+.06*Math.sin(ae*3.1)*Math.min(1,xe);P.pos.y+=(Xe-P.pos.y)*Math.min(1,q*3),P.vel.lengthSq()>1e-4&&xe>.12&&(P.yaw=Math.atan2(-P.vel.x,-P.vel.z)),P.open=.22+1.02*(.5+.5*Math.sin(ae*24)),xe<.02&&Math.abs(_e-P.pos.y)<.02&&(P.sat=.001)}A.pose(P.id,P.pos.x,P.pos.y,P.pos.z,P.yaw,.03*Math.sin(ae*1.3),P.sat?.22:.1,P.open,fe)}let b=A.of(Co).map(P=>({id:P,from:null,to:null,t0:0,fly:1,hold:1,ph:c()*9,yaw:0}));function S(P){let q=P.to||p[Math.floor(c()*p.length)],ae=null;for(let fe=0;fe<14;fe++){let le=p[Math.floor(c()*p.length)],Be=i(le,q);Be>.004&&!b.some(xe=>xe.to===le)&&(!ae||Be<i(ae,q)&&c()<.85)&&(ae=le)}P.from=q,P.to=ae||q,P.t0=h,P.fly=.7+Math.sqrt(i(P.from,P.to))/.85,P.hold=u(1.2,5)}function R(){if(!p.length||t&&!T){b.forEach(P=>A.away(P.id));return}for(let P of b){(!P.to||h-P.t0>P.fly+P.hold)&&S(P);let q=Math.min(1,(h-P.t0)/P.fly),ae=ka(0,1,q),fe=Math.sin(q*Math.PI),le=h*1.7+P.ph,Be=[0,1,2].map(Ze=>P.to[Ze]-P.from[Ze]),xe=q>=1,_e=xe?.9*Math.sin(le*.8):0;if(q<.85&&Be[0]*Be[0]+Be[2]*Be[2]>1e-4){let Ze=Math.atan2(-Be[0],-Be[2]);P.yaw+=Math.atan2(Math.sin(Ze-P.yaw),Math.cos(Ze-P.yaw))*.12}A.pose(P.id,P.from[0]+Be[0]*ae+.05*fe*Math.sin(le*3.1),P.from[1]+Be[1]*ae+.012+fe*(.07+.05*Math.sin(le*2.3)),P.from[2]+Be[2]*ae+.05*fe*Math.cos(le*2.7),P.yaw+_e,.1*fe*Math.sin(le*3.1),xe?.35+.08*Math.sin(le*4):-.12,xe?0:1)}}let T=!1;function L(P){if(x||(x=!0,l.forEach(q=>{let ae=w();ae&&(q.pos.set(ae.x,n(ae.x,ae.z)+.85,ae.z),q.goal=w(ae,2,8))})),t&&!E){l.forEach(q=>A.away(q.id));return}if(!t&&h>=y){let q=l[Math.floor(c()*l.length)],ae=w(d(4,9,.5),0,1.5);ae&&(q.goal=ae),y=h+u(30,70)}l.forEach((q,ae)=>{if(!q.goal)return;let fe=h+q.ph,le=!t||q===l[0]||q.stay>1e5?1:0;if(q.perch){C(q,P,fe,le);return}let Be=f.set(q.goal.x-q.pos.x,0,q.goal.z-q.pos.z),xe=Be.length();if(xe<.6&&(q.rest+=P,q.rest>u(.5,3))){if(p.length&&c()<.3&&B(q))return;q.goal=c()<.75?w(q.pos,2,7)||q.goal:w()||q.goal,q.rest=0}let _e=Math.atan2(Be.z,Be.x)+1.1*Math.sin(fe*.9)+.6*Math.sin(fe*2.3+ae),Ze=(xe<.6?.35:1.1)*(.75+.35*Math.sin(fe*3.1));if(q.vel.lerp(new X(Math.cos(_e)*Ze,0,Math.sin(_e)*Ze),Math.min(1,P*3)),I(q.pos.x,q.pos.z)){let Pt=w();Pt&&(q.pos.set(Pt.x,n(Pt.x,Pt.z)+q.h,Pt.z),q.goal=w(Pt,2,8)||Pt)}else I(q.pos.x+q.vel.x*P,q.pos.z+q.vel.z*P)?(q.vel.multiplyScalar(-.6),q.goal=w(q.pos,2,7)||w()||q.goal):q.pos.addScaledVector(q.vel,P);I(q.goal.x,q.goal.z)&&(q.goal=w(q.pos,2,7)||w()||q.goal);let vt=Math.sin(fe*24)*(Math.sin(fe*.7+ae)>-.55?1:.12),Xe=n(q.pos.x,q.pos.z);!(Xe>.1)&&q.goal&&(q.goal=w(q.pos,0,4)||w()),q.pos.y+=(Math.max(Xe,.02)+q.h+.3*Math.sin(fe*.8+ae)+.08*vt-q.pos.y)*Math.min(1,P*4),q.vel.lengthSq()>1e-6&&(q.yaw=Math.atan2(-q.vel.x,-q.vel.z)),q.open=.22+1.02*(.5+.5*vt),A.pose(q.id,q.pos.x,q.pos.y,q.pos.z,q.yaw,.15*Math.sin(fe*1.7),.12,q.open,le)})}let k=A.of(Ma).map(P=>({id:P,pos:new X,yaw:0,from:new X,to:new X,t0:0,hold:0})),Q=null,D=u(8,18);function M(){o.getWorldDirection(m);let P=Qc.filter(({at:[q,ae]})=>{let fe=q-o.position.x,le=ae-o.position.z,Be=Math.hypot(fe,le);return Be>2&&Be<24&&(fe*m.x+le*m.z)/Be>.3});if(P.length){let{at:[q,ae]}=P[Math.floor(c()*P.length)];return new X(q,xs,ae)}for(let q=0;q<24;q++){let ae=d(3,16,1.1),fe=n(ae.x,ae.z);if(fe>-.25&&fe<.18)return ae.y=Math.max(fe,xs),ae}return null}function z(P){let q=P||M();if(!q)return!1;let ae=c()<.6?1:2;return Q={t0:h,dur:u(26,48),c:q,n:ae},k.forEach((fe,le)=>{fe.from.set(q.x+u(-1,1),q.y+u(.9,1.4),q.z+u(-1,1)),fe.to.copy(fe.from),fe.t0=h,fe.hold=u(.6,2),fe.pos.copy(fe.from),le>=ae&&A.away(fe.id)}),!0}function N(){if(!Q){!t&&h>=D&&!z()&&(D=h+10);return}let P=h-Q.t0;if(P>Q.dur){Q=null,k.forEach(q=>A.away(q.id)),D=h+u(14,40);return}k.forEach((q,ae)=>{if(ae>=Q.n)return;let fe=(h-q.t0)/.45;if(fe>=1&&h-q.t0>.45+q.hold){q.from.copy(q.pos);let _e=Q.c;q.to.set(_e.x+u(-2.2,2.2),0,_e.z+u(-2.2,2.2)),q.to.y=Math.max(n(q.to.x,q.to.z),xs)+u(.85,1.5),P>Q.dur-2&&(q.to.y+=6),q.t0=h,q.hold=u(.5,2.2)}let le=ka(0,1,Math.min(1,fe));q.pos.lerpVectors(q.from,q.to,le),q.pos.y+=.02*Math.sin(h*7+ae);let Be=q.to.clone().sub(q.from);if(Be.lengthSq()>1e-6){let _e=Math.atan2(-Be.x,-Be.z);q.yaw+=Math.atan2(Math.sin(_e-q.yaw),Math.cos(_e-q.yaw))*.2}let xe=fe>0&&fe<1?Math.sin(fe*Math.PI):0;A.pose(q.id,q.pos.x,q.pos.y,q.pos.z,q.yaw,.12*Math.sin(h*2.1+ae)*(1-xe),-.3*xe,1,Math.max(0,Math.min(1,P/.8,(Q.dur-P)/.8)))})}let W=uu({scene:e,camera:o,rand:c}),$=u(4,7),Y=new Ao,re=new Ue,U=new X(10,xs+.4,0),Z=(P,q)=>{let ae=n(P,q);return ae===0||ae<-.2},te=[0,1,2,3,4,5,6,7].map(P=>[7*Math.cos(P*Math.PI/4),7*Math.sin(P*Math.PI/4)]),se=[10.75,15.08],ee=P=>Z(P.x,P.z)&&Math.hypot(P.x-se[0],P.z-se[1])>20&&te.every(([q,ae])=>n(P.x+q,P.z+ae)<.05),_=P=>[0,1,2,3,4,5,6,7].some(q=>{let ae=q*Math.PI/4;return[11,16,21].some(fe=>n(P.x+Math.cos(ae)*fe,P.z+Math.sin(ae)*fe)>.05)});function F(){for(let P=0;P<80;P++){let q=new X(u(-40,62),xs+.4,u(-38,48)),ae=q.distanceTo(o.position);if(Y.containsPoint(q)&&ae>8&&ae<U.distanceTo(o.position)+4&&ee(q)&&_(q))return q}for(let P=0;P<24;P++){let q=d(12,40,.8);if(ee(q))return q}return null}function j(P){o.updateMatrixWorld(),re.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),Y.setFromProjectionMatrix(re);let q=P||F();if(!q)return!1;let ae=c()<.35?1:c()<.55?2:3,fe=[q];for(let le=1;le<ae;le++)fe.push(c()<.45?fe[le-1]:F()||fe[le-1]);return W.school(fe)}let K=!1;function V(P){if(K=P,P)for(let q of[...W.fishes,...Object.values(W.parts).flat().map(ae=>ae.mesh)])q&&(q.visible=!1)}function G(P){K||(W.update(P),!W.active&&!t&&h>=$&&($=h+(j()?u(12,22):2)))}let H=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,O=Array.from({length:5},()=>{let P=Og(H),q=new He(new or(.13,.21),P);return q.visible=!1,e.add(q),{l:q,m:P,st:null}}),ne=u(4,10);function ie(P){let q=O.find(Be=>!Be.st);if(!q)return;let ae=u(0,Math.PI*2),fe=Ra.r*Math.sqrt(c()),le=P||new X(Ra.c.x+Math.cos(ae)*fe,u(Ra.y0,Ra.y1),Ra.c.z+Math.sin(ae)*fe);q.st={t0:h,p0:le.clone(),fall:u(.55,.85),sway:u(.25,.5),per:u(1.3,2.2),ph:u(0,6),spin:u(2,5),drift:new Me(u(.15,.45),u(-.15,.15)),landed:-1},q.m.uniforms.uColor.value.set(c()<.6?"#7d9a3c":c()<.5?"#b7a640":"#a7863a"),q.l.visible=!0,q.l.position.copy(le)}function oe(){!t&&h>=ne&&(o.position.distanceTo(Ra.c)<70&&ie(),ne=h+u(6,16)),O.forEach(P=>{let q=P.st;if(!q)return;let ae=h-q.t0;if(q.landed<0){let fe=q.p0.y-q.fall*ae,le=q.p0.x+q.drift.x*ae+q.sway*Math.sin(ae*6.283/q.per+q.ph),Be=q.p0.z+q.drift.y*ae+q.sway*.6*Math.cos(ae*6.283/q.per+q.ph),xe=n(le,Be)+.03;P.l.position.set(le,Math.max(fe,xe),Be),P.l.rotation.set(ae*q.spin,ae*q.spin*.7+q.ph,.9*Math.sin(ae*6.283/q.per+q.ph)),fe<=xe&&(q.landed=h,P.l.rotation.set(-Math.PI/2+u(-.3,.3),0,u(0,6)))}else{let fe=(h-q.landed)/6;P.m.uniforms.uAlpha.value=1-ka(.5,1,fe),fe>1&&(P.st=null,P.l.visible=!1,P.m.uniforms.uAlpha.value=1)}})}let ce=1.45;function ue(){let P=[],q=[],ae=[],fe=[],le=[],Be=We=>new rt(We),xe=Be("#f3f4f2"),_e=Be("#a4adb5"),Ze=Be("#e9bd3c"),vt=Be("#1c1c1c");function Xe(We,bt,oo,Nt){return P.push(We[0],We[1],We[2]),q.push(bt.r,bt.g,bt.b),ae.push(oo),fe.push(Nt[0],Nt[1],Nt[2]),P.length/3-1}function Xo(We,bt,oo,Nt,Tt,mn,Qo=12,pn=10,ta=0){let ui=P.length/3;for(let gn=0;gn<=pn;gn++){let ot=gn/pn*Math.PI,lo=Math.cos(ot),er=Math.sin(ot);for(let oa=0;oa<=Qo;oa++){let as=oa/Qo*Math.PI*2,na=er*Math.cos(as),Zo=er*Math.sin(as),N2=typeof mn=="function"?mn(na,Zo,lo):mn,RA=1-ta*Math.max(0,-lo);Xe([na*Nt*RA,bt+Zo*Tt*RA,We+lo*oo],N2,-9,[na/Nt,Zo/Tt,lo/oo].map((G2,J5,P2)=>G2/Math.hypot(...P2)))}}for(let gn=0;gn<pn;gn++)for(let ot=0;ot<Qo;ot++){let lo=ui+gn*(Qo+1)+ot,er=lo+Qo+1;le.push(lo,er,lo+1,lo+1,er,er+1)}}Xo(0,0,.26,.062,.06,(We,bt)=>bt>.35&&Math.abs(We)<.85?_e:xe,12,10,.45),Xo(.265,.04,.06,.042,.045,(We,bt,oo)=>oo>.2&&bt>.25&&Math.abs(We)>.55&&Math.abs(We)<.85?vt:xe,8,6),Xo(.345,.03,.05,.012,.016,Ze,6,5);{let We=P.length/3,bt=[0,1,0];Xe([0,.012,-.18],xe,-9,bt),Xe([-.065,.006,-.33],xe,-9,bt),Xe([.065,.006,-.33],xe,-9,bt),Xe([0,.006,-.315],xe,-9,bt),le.push(We,We+1,We+3,We,We+3,We+2)}let Pt=ce/2,Eo=.36,rs=We=>We<Eo?.06+.04*We/Eo:.1-.62*(We-Eo),fi=We=>We<Eo?-.12+.005*We/Eo:-.115-.3*(We-Eo);for(let We of[1,-1]){let bt=P.length/3,oo=14;for(let Nt=0;Nt<=oo;Nt++){let Tt=.05+(Pt-.05)*Nt/oo,mn=rs(Tt),Qo=fi(Tt),pn=Math.max(0,(Tt-(Pt-.16))/.16),ta=Qo+(mn-Qo)*Math.pow(pn,1.5)*.92;Xe([We*Tt,.03,mn],xe,We*Tt,[0,1,0]),Xe([We*Tt,.03,ta],xe,We*Tt,[0,1,0])}for(let Nt=0;Nt<oo;Nt++){let Tt=bt+2*Nt;le.push(Tt,Tt+1,Tt+2,Tt+1,Tt+3,Tt+2)}}for(let We=0;We<le.length;We+=3){let[bt,oo,Nt]=[le[We],le[We+1],le[We+2]];if(ae[bt]===-9)continue;let Tt=P[oo*3]-P[bt*3],mn=P[oo*3+2]-P[bt*3+2],Qo=P[Nt*3]-P[bt*3],pn=P[Nt*3+2]-P[bt*3+2];mn*Qo-Tt*pn<0&&(le[We+1]=Nt,le[We+2]=oo)}let $o=new ct;return $o.setAttribute("position",new $e(P,3)),$o.setAttribute("color",new $e(q,3)),$o.setAttribute("span",new $e(ae,1)),$o.setAttribute("normal",new $e(fe,3)),$o.setIndex(le),$o.boundingSphere=new bo(new X,1),$o}let we=`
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
    }`,ve=`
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
    }`,pe=ue(),ye=5,ge=new zt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new X(.84,.24,.485).normalize()}},vertexShader:we,fragmentShader:ve,side:nt,fog:!1}),Se=new Go;Se.visible=!1,e.add(Se);let Le=Array.from({length:ye},()=>{let P=ge.clone(),q=new He(pe,P);return q.frustumCulled=!1,Se.add(q),{g:q,m:P,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:c()*6.28}}),ze=null,ht=u(6,12),Yt=new X,Bt=new X,Ee=new X,Ke=new X,je=new X,Ye=new X,J=new Ue,me=new X(0,1,0),Ie=new Jt,Ne=new X(0,0,1);function Te(){o.getWorldDirection(m),m.y=0,m.lengthSq()<1e-6&&m.set(0,0,-1),m.normalize();let P=Rc.clone().sub(o.position).setY(0);P.lengthSq()<1&&P.copy(m),P.normalize();let q=new X(-P.z,0,P.x),ae=Rc.clone().addScaledVector(P,u(80,110)).addScaledVector(q,u(-5,15)).setY(0),fe=c()<.35,le=Rc.clone().addScaledVector(q,fe?u(2,16):u(24,34)).addScaledVector(P,u(-8,8)).setY(0),Be=2+Math.floor(c()*(ye-2)),xe=ae.distanceTo(le),_e=q.clone().multiplyScalar(.12).addScaledVector(P,-1).normalize(),Ze=u(3.4,4.4),vt=u(5,9);ze={t0:h,n:Be,from:ae,mid:le,L1:xe,on:_e,speed:Ze,hold:vt,h0:u(12,16),h1:u(9,13),dur:vt+3+(xe+60)/Ze},Le.forEach((Xe,Xo)=>{Xe.g.visible=Xo<Be,Xe.r=u(5,10),Xe.w=(c()<.75?1:-1)*u(6.5,8.5)/Xe.r,Xe.ph=u(0,6.28),Xe.y=u(-2,2),Xe.bout=h+u(0,6),Xe.boutLen=u(1.6,3.2),Xe.off=[u(-6,6),u(-6,6)]}),Se.visible=!0}function wt(P,q,ae){let fe=q-ze.hold,le=.3*q+(fe<=0?0:fe<6?ze.speed*fe*fe/12:ze.speed*(fe-3)),Be=le<ze.L1?ze.from.clone().lerp(ze.mid,le/ze.L1):ze.mid.clone().addScaledVector(ze.on,le-ze.L1),xe=Math.min(1,le/ze.L1),_e=ze.h0+(ze.h1-ze.h0)*xe*xe*(3-2*xe),Ze=P.ph+P.w*q;return ae.set(Be.x+P.off[0]+P.r*Math.cos(Ze),_e+P.y+.8*Math.sin(q*.4+P.ph),Be.z+P.off[1]+P.r*Math.sin(Ze))}function it(){if(!ze)if(!t&&h>=ht)Te();else return;let P=h-ze.t0;if(P>ze.dur){ze=null,Se.visible=!1,ht=h+u(25,50);return}for(let q=0;q<ze.n;q++){let ae=Le[q];wt(ae,P,ae.g.position),wt(ae,P-.1,Yt),wt(ae,P+.1,Bt),Ye.subVectors(Bt,Yt).multiplyScalar(5),Ee.copy(Bt).add(Yt).addScaledVector(ae.g.position,-2).multiplyScalar(100),J.lookAt(Ye,je,me),ae.g.quaternion.setFromRotationMatrix(J),Ke.setFromMatrixColumn(J,0),ae.g.quaternion.multiply(Ie.setFromAxisAngle(Ne,-Math.atan2(Ee.dot(Ke),9.8))),ae.g.scale.setScalar(Math.min(1.5,Math.max(1,ae.g.position.distanceTo(o.position)/90))),h>ae.bout+ae.boutLen&&(ae.bout=h+u(3,9),ae.boutLen=u(1.4,3));let fe=ka(ae.bout,ae.bout+.3,h)*(1-ka(ae.bout+ae.boutLen-.3,ae.bout+ae.boutLen,h)),le=(h-ae.bout)*2.6*6.283+ae.flapPh,Be=Math.sin(le);ae.m.uniforms.uArm.value=.13+.03*Math.sin(h*.7+q)+fe*.48*Be,ae.m.uniforms.uHand.value=-.22+fe*(.3*Math.sin(le-.7)-.05)}}for(let P of[A.mesh,A.wings])P.userData.soon=!0;function Ft(P){W.setRipples(P)}let At=null,tt=!1;function It(){let P=o.position,q=(!t||tt)&&!K&&P.x>6&&P.x<39&&P.y<9&&Math.abs(P.z)<18;if(!At&&q){let ae=Iu(361),fe=[];for(let Be=0;Be<(r?44:92);Be++){let xe=12+17*ae(),_e=15*ae()-8,Ze=n(xe,_e);Ze>.2&&fe.push(xe,Ze+.33,_e)}if(!fe.length)return;let le=new ct;le.setAttribute("position",new $e(fe,3)),le.computeBoundingSphere(),le.boundingSphere.radius+=2.5,At=new uf(le,new zt({uniforms:{seconds:{value:h}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),At.name="meadow_seeds",e.add(At)}At&&(At.visible=q,At.material.uniforms.seconds.value=h)}function Ht(P){A.held||(A.clock.value=h%512,L(P),R(),N(),A.show())}function to(P){t||(h+=P),It(),Ht(P),G(t?0:P),oe(),it()}function Ae(P,q){P==="seeds"?(tt=!0,It()):P==="butterflies"?v(q&&new X(...q)):P==="bees"?T=!0:P==="settle"?l.forEach((ae,fe)=>{let le=p.filter(Be=>Be[3]>1)[fe*9+3];le&&(E=!0,ae.goal=new X(...le),ae.pos.set(le[0],le[1]+.012,le[2]),ae.yaw=fe*2.1,B(ae,le),ae.sat=.001,ae.stay=1e6,ae.pos.y=le[1])}):P==="dragonflies"?z(q&&new X(...q)):P==="fish"?j(q&&new X(...q)):P==="leaf"?ie(q&&new X(...q)):P==="flock"&&Te()}function qe(P){h+=P,It(),Ht(P),G(P),oe(),it()}return{update:to,show:Ae,step:qe,setRipples:Ft,setQuiet:V,setKeepOut(P){I=P},setPerches(P){p=P},insects:A,get t(){return h},leap:W,parts:{flies:l,darters:k,bees:b,fish:W.fish,leaves:O,flock:Se}}}var Cu=`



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
`;function Pi(e,o){let[n,t]=o.transition,r=Math.max(0,Math.min(1,(e-n)/(t-n)));return e*(1-o.reduction*r*r*(3-2*r))}function Wg(e,o,n){let t=n.originalGround,r=Math.max(0,Math.min(t.N-1,(e-t.x0)/t.cw-.5)),a=Math.max(0,Math.min(t.N-1,(o-t.z0)/t.ch-.5)),s=Math.min(t.N-2,Math.floor(r)),c=Math.min(t.N-2,Math.floor(a)),u=r-s,h=a-c,m=t.h[c*t.N+s],f=t.h[c*t.N+s+1],d=t.h[(c+1)*t.N+s],A=t.h[(c+1)*t.N+s+1];return(m+(f-m)*u)*(1-h)+(d+(A-d)*u)*h}function Su(e,o,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[a,s]of Object.entries(n.offsets)){let c=e.getObjectByName(a);if(!c)throw Error("Missing grounded landmark: "+a);let u=new o.Vector3(0,s,0);if(c.parent){let h=c.parent.matrixWorld.clone().invert();u.applyMatrix3(new o.Matrix3().setFromMatrix4(h))}c.position.add(u)}e.updateMatrixWorld(!0);let t=e.getObjectByName("WEB_island");if(!t)throw Error("Missing island");let r=new o.Vector3;t.traverse(a=>{if(!a.isMesh)return;let s=a.material.name==="WEB_island_mat",c=a.matrixWorld.clone().invert(),u=a.geometry.attributes.position;for(let h=0;h<u.count;h++){if(r.fromBufferAttribute(u,h).applyMatrix4(a.matrixWorld),s)r.y=Pi(r.y,n);else{let m=Wg(r.x,r.z,n);r.y+=Pi(m,n)-m}r.applyMatrix4(c),u.setXYZ(h,r.x,r.y,r.z)}u.needsUpdate=!0,s&&a.geometry.computeVertexNormals(),a.geometry.computeBoundingBox(),a.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function Mu(){let e=document.createElement("canvas");e.width=e.height=1152;let o=e.getContext("2d");o.scale(1.5,1.5);let n=366,t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(c,u,h,m,f,d){o.beginPath(),o.moveTo(c,u),o.lineTo(h,m),o.lineWidth=f,o.strokeStyle=d,o.stroke()}function a(c,u,h,m,f){let d=Math.hypot(h-c,m-u),A=(t()-.5)*f*.79;o.save(),o.translate(c,u),o.rotate(Math.atan2(m-u,h-c));let l=g=>A*4*g*(1-g),p=47+t()*24;for(let g of[-1,1]){let I=g<0?1.21:.85,w=f*(.84+.26*t()),x=v=>w*Math.pow(Math.sin(Math.PI*Math.pow(v,.86)),.74)*(1.14-.28*v);o.beginPath(),o.moveTo(0,0);for(let v=1;v<=20;v++){let i=v/20;o.lineTo(i*d,l(i)+g*x(i)*(v%2?.95+t()*.05:1))}o.quadraticCurveTo(d*.5,A*2,-1,0);let E=o.createLinearGradient(0,0,d,0),y=(v,i,B)=>"rgb("+p*I*v+","+p*I*i+","+p*I*B+")";E.addColorStop(0,y(1.34,1.96,1.05)),E.addColorStop(.56,y(1.9,2.36,1.09)),E.addColorStop(1,y(2.55,2.78,1.23)),o.fillStyle=E,o.fill(),o.save(),o.clip();for(let v=0;v<17;v++){let i=t()*.8,B=g*f*t()*.8;r(i*d,l(i)+B,(i+.25)*d,l(i+.25)+B+g*f*.4,.8+t()*5,v%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let v=1;v<5;v++){let i=v*.15;o.beginPath(),o.moveTo(i*d,l(i)),o.quadraticCurveTo((i+.073)*d,l(i)+g*x(i)*.65,(i+.26)*d,l(i+.26)+g*x(i+.26)),o.lineWidth=.93,o.strokeStyle=g>0?"#9cb85699":"#e1df8899",o.stroke()}o.restore()}o.beginPath(),o.moveTo(-1,0),o.quadraticCurveTo(d*.5,A*2,d*.88,l(.88)),o.strokeStyle="#c6ca6b",o.lineWidth=1.65,o.stroke(),o.restore()}for(let c=0;c<16;c++){o.save(),o.translate(c%4*192,Math.floor(c/4)*192);let u=(t()-.5)*29,h=c%3===0?2:3,m=f=>96+u*Math.sin((186-f)*.018);for(let f=186;f>83;f-=4)r(m(f),f,m(f-4),f-4,2.9,"#826533");for(let f=0;f<h;f++)for(let d of f%2?[1,-1]:[-1,1]){let A=f/(h-1),l=166-66*A-t()*12,p=(1-.24*A)*(.86+.22*t());a(m(l),l,96+d*84*p,l-(18+26*t()+24*A)*p,(17+7*t())*(1-.16*A))}a(m(88),88,70+t()*52,6+t()*12,17+t()*7),o.restore()}let s=new xi(e);return s.anisotropy=2,s.flipY=!1,s.colorSpace=Io,s.userData.bled=!0,s}var uo=512,Ug={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},qg=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Qu=e=>e-uo*Math.round(e/uo);function Vg(e,o){let{ground:n,tones:t,knots:r,cracks:a,worn:s=0,bare:c}=Ug[o],u=756,h=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,m=(A,l)=>A+(l-A)*h(),f=(A,l)=>{let p=l;for(let[g,I,w]of r){let x=Qu(A-g)/(w*3.4),E=Qu(l-I);p+=Math.sign(E||1)*w*1.05*Math.exp(-x*x)*Math.exp(-Math.abs(E)/(w*1.7))}return p},d=(A,l,p)=>{for(let g of[-uo,0,uo])for(let I of[-uo,0,uo])if(!(A.every(([w,x])=>w+g<-20||x+I<-20)||A.every(([w])=>w+g>uo+20)||A.every(([,w])=>w+I>uo+20))){e.beginPath(),A.forEach(([w,x],E)=>e.lineTo(w+g,x+I-l(E)/2));for(let w=A.length-1;w>=0;w--)e.lineTo(A[w][0]+g,A[w][1]+I+l(w)/2*p);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,uo,uo);for(let[A,l,p,g,I,w]of qg)for(let x=0;x<A;x++){let E=h()*uo,y=h()*uo,v=m(l,p),i=m(g,I),B=(h()-.5)*5,C=9;e.fillStyle=`rgba(${t[Math.floor(h()*t.length)]},${(w*m(.55,1)).toFixed(2)})`,d(Array.from({length:C+1},(b,S)=>{let R=E+(S/C-.5)*v;return[R,f(R,y+B*(S/C-.5))]}),b=>i*Math.sin(Math.PI*(.06+.88*b/C))**.6,1)}for(let A=0;A<s;A++){let l=h()*uo,p=h()*uo,g=m(40,120),I=m(3,14);for(let w=0;w<26;w++){let x=h()+h()-1,E=h()+h()-1,y=m(10,62)*(1-.5*Math.abs(E)),v=m(.5,1.7),i=l+x*g,B=p+E*I;e.fillStyle=`rgba(${c[Math.floor(h()*c.length)]},${m(.35,.8).toFixed(2)})`,d(Array.from({length:6},(C,b)=>[i+(b/5-.5)*y,B+(h()-.5)*.7]),C=>v*Math.sin(Math.PI*(.08+.84*C/5)),1)}}for(let[A,l,p]of r)for(let g=5;g>0;g--)e.fillStyle=g>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(A+g*.4,l,p*g*.22,p*g*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[A,l,p]of a){let g=0,I=26,w=Array.from({length:I+1},(E,y)=>{let v=A+(y/I-.5)*p;return h()<.34&&(g+=(h()-.5)*3.4),[v,f(v,l+g+(y/I-.5)*9)]}),x=w.map((E,y)=>Math.max(.35,Math.sin(Math.PI*y/I)*m(.8,2.5)));d(w,E=>x[E],1)}}var kc={};function Ru(e){if(kc[e])return kc[e];let o=document.createElement("canvas");o.width=o.height=uo,Vg(o.getContext("2d"),e);let n=kc[e]=new xi(o);return n.name="painted "+e,n.wrapS=n.wrapT=NA,n.colorSpace=Io,n}var Dc={full:-.095,phone:-.14},ku=`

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
`;var{sin:Mt,cos:yn,PI:Es,min:Bs,max:Ui,abs:Kg,exp:qi,hypot:Yg}=Math,Tr=Es*2,Tc=(e,o,n)=>e+(o-e)*n,Wi=(e,o,n)=>{let t=Bs(1,Ui(0,(n-e)/(o-e)));return t*t*(3-2*t)},Lc=e=>e-Tr*Math.round(e/Tr),Du=0,Tu=1,Oi=2,ys=8,ws=9,zc=10,Oo=nn.log.len/2,Jg=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],Da={x:-.21,long:.22,wide:.56},Po={x:-.43,a:.98,r:.044,out:.036},jg=(e,o)=>qi(-(((e-Da.x)/Da.long)**4)-(o/Da.wide)**4);function xn(e,o){o=Lc(o);let n=Ui(0,e),t=Bs(Oo-e,Oo+e),r=Ui(0,-yn(o)),a=jg(e,o),s=nn.log.r+.01*n+.055*n*n+.026*r*r-.01*Wi(-.35,-.72,e);for(let[u,h,m]of Jg)s+=h*Wi(.2,.76,e)**1.35*qi(-((Lc(o-u)/m)**2));s+=.011*yn(o-.8)*(1-2.1*(e/Oo)**2),s+=(1-a)*(.0048*Mt(3*o+1.3+e*2.1)+.0036*Mt(5*o-e*3.4)+.0042*Mt(11*o+1.8*Mt(e*5.1+o)+e*2.3)*(.55+.45*Mt(e*6.3+o*3)))-.0065*a;let c=Yg((e-Po.x)*.9,Lc(o-Po.a)*nn.log.r)/.1;return s+=.03*qi(-c*c),s-.009*Wi(.022,0,t)}var Xg=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function Lu(e,o,n){let t=n?38:8,r=n?64:16;e.id=0,e.net(t,r,(a,s)=>{let c=2*s-1,u=Oo*(n?Math.sign(c)*(1-(1-Kg(c))**1.25):c),h=Es-a*Tr;e.put(o(u,h,xn(u,h)),u,h,Du)});for(let a of[-1,1])e.id=a<0?0:1,e.net(n?3:1,n?64:16,(s,c)=>{let u=s*Tr*a-Es,h=xn(a*Oo,u)*c;e.put(o(a*(Oo+.003*(1-c*c)),u,h),c,u,Tu)});{let a=n?16:6,s=xn(Po.x,Po.a)-.04,c=new X(...o(Po.x,Po.a,s)),u=new X(...o(Po.x-.03,Po.a-.1,s+.1)).sub(c).normalize(),h=.04+Po.out;e.id=2,e.turned(c.toArray(),u.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[h-.005,Po.r],[h,Po.r-.004]],Du,a,d=>1+.05*Mt(3*d+1)+.03*Mt(5*d)),e.id=3;let[m,f]=$g(u);e.net(n?2:1,a,(d,A)=>{let l=d*Tr,p=(Po.r-.004)*A*(1+.05*Mt(3*l+1)+.03*Mt(5*l)),g=c.clone().addScaledVector(u,h+.002*(1-A)).addScaledVector(m,yn(l)*p).addScaledVector(f,Mt(l)*p);e.put(g.toArray(),A,l,Tu+.5)})}n&&Xg.forEach(([a,s,c,u,h],m)=>{e.id=m;let f=5,d=20,A=g=>1+.13*Mt(3*g+m*2.1)+.09*Mt(5*g+m)+.05*Mt(8*g+m*1.7),l=(g,I)=>{let w=I*A(g),x=Ui(-Oo+.004,Bs(Oo-.004,a+c*w*yn(g))),E=s+u*w*Mt(g),y=h*(1-I**2.4)*(.8+.12*Mt(x*61+m)+.12*Mt(E*15+x*23))-.004*I**4;return[x,E,y]};e.net(f,d,(g,I)=>{let[w,x,E]=l(-g*Tr,I);e.put(o(w,x,xn(w,x)+E),1-I,so(m*7.7+g*d),Oi)});let p=Math.round(20+200*c);for(let g=0;g<p;g++){let I=(g+.6*so(g+m*31))/p*Tr,w=.72+.26*so(g*3.1+m),[x,E,y]=l(I,w),v=xn(x,E)+y,i=.013+.014*so(g*5.3+m*3),B=.0034+.0022*so(g*9.1),C=new X(...o(x,E,v-.002)),b=new X(...o(x,E,v+.01)).sub(C).normalize(),S=new X(...o(x+.012*yn(I),E+.05*Mt(I),v)).sub(C).normalize(),R=b.clone().cross(S).normalize(),T=C.clone().addScaledVector(S,i*.78).addScaledVector(b,i*.55);T.y-=i*.3;let L=e.count;e.put(C.clone().addScaledVector(R,B).toArray(),.3,so(g),Oi+.5),e.put(C.clone().addScaledVector(R,-B).toArray(),.3,so(g),Oi+.5),e.put(T.toArray(),.95,so(g),Oi+.5),e.index.push(L,L+1,L+2)}})}var $g=e=>{let o=new X(0,0,1).addScaledVector(e,-e.z).normalize();return[o,new X().crossVectors(e,o)]};function zu(e,o,n){for(let r=0;r<7;r++){let a=-.55+2.7*(r/6)+.2*(so(r)-.5),s=.13+.08*so(r*3+1),c=.15+.07*so(r*5+2),u=[yn(a),Mt(a)],h=10,m=d=>{let A=o[0]+u[0]*s*d,l=o[1]+u[1]*s*d;return new X(A,n(o[0],o[1])-.01+c*(1.62*d-1.02*d*d),l)};e.id=r;let f=new X(-u[1],0,u[0]);for(let d of[-1,1])for(let A=1;A<=h;A++){let l=.1+.88*A/h,p=m(l),g=m(Bs(1,l+.085)).sub(p),I=.056*Mt(Es*Bs(1,.18+.82*l))**.7+.004,w=e.count,x=p.clone().addScaledVector(f,d*I).addScaledVector(g,.9);x.y-=I*.3;let E=.5+.5*so(A+r*11);e.put(p.toArray(),l,E*.55,ws),e.put(p.clone().add(g).toArray(),l,E*.7,ws),e.put(x.toArray(),l,E,ws),d<0?e.index.push(w,w+1,w+2):e.index.push(w+1,w,w+2)}}}function _u(e,o,n){o.forEach(([t,r,a,s,c,u],h)=>{for(let m=0;m<u;m++){let f=v=>so(h*17.3+m*5.9+v),d=t+.05*(f(1)-.5),A=r+.05*(f(2)-.5),l=Math.atan2(s,a)+2.3*(f(3)-.5),p=c*1.3*(.5+.62*f(4)),g=p*(.22+.55*f(5)),I=.0044+.0034*f(6),w=l+1.57+.8*(f(7)-.5),x=n(d,A)-.008,E=e.count,y=(v,i,B,C)=>e.put([d+yn(l)*g*v+yn(w)*I*B*C,x+p*i,A+Mt(l)*g*v+Mt(w)*I*B*C],i,f(8),zc);e.id=h+m;for(let[v,i,B]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let C of[-1,1])y(v,i,B,C);y(1,1-.12*f(9),0,1),e.index.push(E,E+1,E+2,E+1,E+3,E+2,E+2,E+3,E+4,E+3,E+5,E+4,E+4,E+5,E+6)}})}function Fu(e,o,n){let t=new X(-Mt(o.rod.az),0,yn(o.rod.az)),r=n?8:4;o.rests.forEach((a,s)=>{let c=new X(a.f,a.g+a.h,a.r),u=s?[-.055,.035]:[-.02,.03],h=a.h+.1,m=s?1:1.25,f=n?s?9:5:2,d=Array.from({length:f+1},(l,p)=>{let g=p/f,I=1-g,w=Mt(Es*g)*h*.03;return[c.x+u[0]*I+w*Mt(g*6+s*2),c.y-.01-h*I,c.z+u[1]*I+w*yn(g*5+s)]}),A=l=>1+(n?.16*qi(-(((l-.46)/.05)**2))+.22*Wi(.86,1,l):0);e.id=10+s,e.cord(d,l=>Tc(.0148,.0112,l)*A(l),ys,r);for(let[l,p,g]of[[-1,s?.105:.058,1],[1,s?.072:.074,1.12]]){let I=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*p],[.03+.012*p*8,p]].map(([E,y])=>{let v=c.clone().addScaledVector(t,l*E*g*m);return v.y+=y,v.toArray()});e.id=12+s*2+(l>0?1:0),e.cord(n?I:[I[0],I[2],I[4]],E=>Tc(.0104,.0064,E),ys,r);let w=new X(...I[4]),x=w.clone().sub(new X(...I[3])).normalize();n&&e.turned(w.toArray(),x.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],ys+.5,r)}if(s&&n){let p=new X(...d[5]);e.id=17,e.cord([p.toArray(),[p.x-.012,p.y+.013,p.z-.016],[p.x-.02,p.y+.03,p.z-.025]],g=>Tc(.0075,.005,g),ys,6),e.turned([p.x-.02,p.y+.03,p.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],ys+.5,6)}})}var Hu=`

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
      float ragged = cwNoise(q * vec2(16., 40.) + 5.), dx = (x - (${Da.x.toFixed(3)})) / ${Da.long.toFixed(3)}, da = a / ${Da.wide.toFixed(3)};

      float damp = smoothstep(.25, -.75, n.x) * smoothstep(-.75, .25, n.y) + .55 * smoothstep(.62, .74, abs(x)); c = mix(c, vec3(.150, .178, .048), .50 * damp * smoothstep(.40, .72, cwNoise(q * vec2(7., 13.) + 11.) + .16 * (ragged - .5)));

      float rub = 1. - smoothstep(.12, 1.25, pow(dx * dx + da * da, 1.5) + .75 * (ragged - .5) + .35 * (cwBark(q) - .8)), grain = cwNoise(q * vec2(4., 88.)); vec3 wood = mix(vec3(.330, .208, .116), vec3(.560, .395, .228), .25 + .45 * grain + .35 * smoothstep(.55, 1., n.y)); c = mix(c, wood, rub * .86);

      float beside = min(abs(x + .100), abs(x - .522)); c *= 1. - .34 * (1. - smoothstep(0., .030, beside)) * smoothstep(-.75, -.35, n.y);
      c *= 1. - .35 * smoothstep(${(Oo-.012).toFixed(3)}, ${Oo.toFixed(3)}, abs(x));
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
`;var{sin:fr,cos:_c,tan:Zg,max:Nc,min:Fc,abs:Hc,hypot:e3,atan2:t3}=Math,o3=(e,o,n)=>{let t=Fc(1,Nc(0,(n-e)/(o-e)));return t*t*(3-2*t)},io={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},Nu=(e,o)=>{let n=0;for(let t of[-.034,0,.034])for(let r of[-.15,0,.15])n=Nc(n,xn(e+t,o+r)-.1*Hc(t)-.012*Hc(r));return n};function Gc(e,o,n){let t=(n-.5)*2*io.half+.03*_c(o*9),r=Hc(t),a=Math.sign(t),s=io.from+io.wide*o+.012*fr(n*5.2+o*3)*(1-.4*o),c=Fc(o,1-o)<.004||Fc(n,1-n)<.004?-.0055:0,u=o*6.2832,h=a>0?1.1:3.4,m=o3(.75,1.95,r),f=(.0022+.0165*m)*(.62*fr(u*3.35+h+.7*fr(u*1.3+h))+.38*fr(u*6.2+h*2+1.1*n)),d=.0046*fr(u*1.6+t*2.1)*fr(u*.9-t*1.7+1),A=.0105+.0125*m+f+d+c,l,p;if(r<=io.turn){let g=Nu(s,t)+A;l=g*fr(t),p=g*_c(t)}else{let g=Nu(s,a*io.turn),I=(r-io.turn)*io.down;l=a*g*fr(io.turn)+a*A*(1+.5*m)+a*.05*I*I,p=g*_c(io.turn)-I;let w=t3(l,p),x=xn(s,w)+.005+Nc(0,A*.5),E=e3(l,p);E<x&&(l*=x/E,p>0&&(p*=x/E))}return he(l,p+e.axisY+s*Zg(e.pitch),s)}var n3=he(.8,.55,.24).normalize(),Gu=e=>{let o=e.dot(n3)*.5+.5;return .56+.78*o*o*(3-2*o)},{sin:ho,cos:_o,PI:Pu}=Math,Pc=24,r3=5.5/Pc;function a3({net:e,log:o}){let n=he(_o(e.up),ho(e.up),0),t=he(0,ho(o.pitch),_o(o.pitch));t.addScaledVector(n,-t.dot(n)).normalize();let r=he(e.butt.f,e.butt.y,e.butt.r),a=c=>r.clone().addScaledVector(n,c),s=e.hoop*.5;return{axis:n,across:t,normal:n.clone().cross(t),on:a,r:s,center:a(e.handle+s)}}var s3=.33;function Is({axis:e,across:o,center:n,r:t},r,a){a=Math.max(0,a);let s=he(e.x,0,e.z).normalize(),c=Math.min(1,a*1.25),u=e.clone().lerp(s,c*c*(3-2*c)),h=t*(1-.1*a)*Math.sqrt(1-.972*a**3.2),m=n.clone().addScaledVector(u,h*_o(r)).addScaledVector(o,h*ho(r));return m.y-=s3*a**.92+.01*ho(3*r+1)*a,m}function Ou(e,o){let n=a3(o),{axis:t,across:r,normal:a,on:s,r:c,center:u}=n,{handle:h}=o.net,m=[.31,.56,.83],f=p=>.0065*ho(Pu*p)*ho(3.1*p+.6),d=p=>{let g=ho(p*127.1)*43758.5453;return g-Math.floor(g)};e.grid(10,21,(p,g)=>{let I=lt*p,w=Math.round(p*10)%10,x=m.reduce((B,C,b)=>B+.0032*Math.exp(-(((g-C)/.03)**2))*(.45+.55*_o(I-b*2.2)),0),E=.0162-.0038*g+x,y=s((h+.02)*g).addScaledVector(r,E*_o(I)+f(g)).addScaledVector(a,E*ho(I)),v=.5*d(w*7.3)+.3*d(w*3.1+Math.floor(g*5+w*.37))+.2*d(w+Math.floor(g*13)*1.7),i=m.reduce((B,C,b)=>B+Math.exp(-(((g-C)/.022)**2))*Math.max(0,_o(I-b*2.2))**3,0);e.point(y,11039807,(.74+.46*v)*(1-.52*Math.min(1,i))*(.86+.16*Math.min(1,Math.abs(g-.42)*3))*Gu(r.clone().multiplyScalar(_o(I)).addScaledVector(a,ho(I))))}),e.tube(s(-.004),s(.225),.0205,.019,6241831,12),e.tube(s(-.01),s(.004),.017,.0215,12159566,12);for(let p=0;p<5;p++)e.tube(s(.226+p*.0052),s(.2312+p*.0052),.0198,.0198,p%2?13214052:14333564,10,!1);for(let p of[-1,1])e.tube(s(h-.125).addScaledVector(r,p*.012),s(h+.012).addScaledVector(r,p*.026),.0085,.0115,11040069,8);for(let p=0;p<9;p++)e.tube(s(h-.108+p*.006),s(h-.1022+p*.006),.0225,.0228,p%2?13214052:14663044,10,!1);e.grid(48,8,(p,g)=>{let I=lt*g,w=-lt*p,x=c+.0125*_o(w),E=u.clone().addScaledVector(t,x*_o(I)).addScaledVector(r,x*ho(I)).addScaledVector(a,.0125*ho(w)),y=.5+.5*ho(w*2+.7),v=d(Math.round(p*8)*5.1+Math.floor(g*9+p*3));e.point(E,11369029,(.76+.22*y+.2*v)*Gu(t.clone().multiplyScalar(_o(w)*_o(I)).addScaledVector(r,_o(w)*ho(I)).addScaledVector(a,ho(w))))});let A=12;for(let p of[-1,1])for(let g=0;g<Pc;g++)e.grid(A,1,(I,w,x,E)=>{let y=lt*(g/Pc+p*r3*w),v=Is(n,y,w),i=Is(n,y+p*.04,Math.min(1,w+.02)).sub(Is(n,y,w-.02)).normalize(),B=he(v.x-u.x,.15,v.z-u.z).normalize(),C=i.clone().cross(B).normalize();v.addScaledVector(C,(I-.5)*.0044).addScaledVector(B,p*.001),E===0&&v.lerp(u.clone().addScaledVector(t,c*_o(y)).addScaledVector(r,c*ho(y)),.8),e.point(v,p>0?13216626:11242071,1-.34*w)},g%2?!1:[1,5]);let l=Is(n,0,1).add(Is(n,Pu,1)).multiplyScalar(.5);e.blob(l.x,l.y+.004,l.z,.046,.008,.046,11769184,0,8)}var{sin:So,cos:an}=Math,bs=-.23,Wu=11102266,Lr=13933150,i3=6109732,Fn=14265176,c3=7027234;function Uu(e,o,n,t){let r=o.yaw+.27,a=o.f+.012,s=o.r-.095,c=n(a,s),u=(l,p,g)=>{let I=l*an(r)-g*So(r),w=l*So(r)+g*an(r);return he(a+I,c+p+I*Math.tan(o.tiltF)+w*Math.tan(o.tiltR),s+w)},h=(l,p)=>{let g=e.mark().vertex;p();for(let I=g;I<e.mark().vertex;I++)t[I]=[-1,l]},m=0;function f(l,p,g,I,w,x,E,{tilt:y=0,coat:v=null,far:i=!0}={}){let B=[],C=[I,w,x],b=C.indexOf(Math.max(I,w,x));v===null&&m++;for(let S of[-.5,.5])for(let R of[-.5,.5])for(let T of[-.5,.5])B.push(u(l+S*I*an(y)-R*w*So(y),p+R*w*an(y)+S*I*So(y),g+T*x));for(let[S,R,T,L,k]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[S,R,T,L].map(Q=>{let D=e.point(B[Q],E,k),M=[Q&4?.5:-.5,Q&2?.5:-.5,Q&1?.5:-.5].map((z,N)=>z*C[N]);return t[D]=v===null?[M[b]-20-m*.37%5,M[0]+M[1]+M[2]-M[b]+m*.119]:[-1,v],D}),i)}let d=(l,p)=>[.176-So(bs)*l+an(bs)*p,.216+an(bs)*l+So(bs)*p],A=(l,p,g,I,w,x,E,y)=>f(...d(l,p),g,w,I,x,E,{tilt:bs,...y});f(0,.012,0,.3,.02,.508,i3),f(0,.15,0,.284,.01,.49,8015665);for(let l of[-1,1]){for(let p=0;p<2;p++)f(.151*l,.054+p*.1075,0,.02,.1055,.506,[10247989,Wu][p]);f(0,.1075,.256*l,.29,.213,.02,10641976),f(.151*l,.2195,0,.027,.011,.536,Lr),f(0,.2195,.2565*l,.276,.011,.024,Lr);for(let p of[-1,1])for(let g=0;g<6;g++){let I=.0205+g*.0352;g%2?f(.1555*p,I,.2565*l,.0125,.0335,.0205,8145963,{far:!1}):f(.151*p,I,.261*l,.0208,.0335,.0125,8868911,{far:!1})}for(let p of[-1,1])h(2,()=>{f(.147*p,.0195,.2675*l,.034,.037,.003,Fn,{coat:2,far:!1}),f(.1625*p,.0195,.252*l,.003,.037,.034,Fn,{coat:2,far:!1})});f(.1625,.196,.165*l,.003,.036,.052,Fn,{coat:2,far:!1}),h(2,()=>e.tube(u(.1665,.2205,.165*l-.028),u(.1665,.2205,.165*l+.028),.0062,.0062,Fn,8))}A(.15,0,0,.262,.014,.492,Wu);for(let l of[-1,1]){A(.15,0,.2555*l,.3,.03,.025,Lr);for(let p of[.014,.286])A(p,.0165,.2505*l,.034,.003,.039,Fn,{coat:2,far:!1})}A(.0115,0,0,.023,.03,.488,Lr),A(.2885,0,0,.023,.03,.488,Lr),h(3,()=>e.grid(12,6,(l,p)=>{let g=-l*lt,I=(p-.5)*.172,w=.0105+.03*So(Math.PI*p)**.55,x=.0062+.003*So(Math.PI*p)**2,[E,y]=d(.158+1.5*x*an(g),w+x*So(g));e.point(u(E,y,I),c3,.92+.22*So(g))}));for(let l of[-1,1])A(.158,.01,.086*l,.03,.006,.024,Fn,{coat:2,far:!1});f(-.163,.186,0,.004,.046,.04,Fn,{coat:2}),h(2,()=>{e.tube(u(-.166,.176,0),u(-.173,.176,0),.0072,.006,Fn,8)}),A(.3,-.006,0,.026,.004,.034,Fn,{coat:2,far:!1}),f(-.012,.186,.018,.276,.062,.01,Lr),f(-.02,.18,.136,.01,.05,.226,Lr);for(let[l,p,g,I]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let w=e.mark().vertex;e.grid(9,14,(x,E,y,v)=>{let[i,B]=[[1e-4,.156],[.054,.156],[.055,.164],[.046,.172],[.044,.214],[.046,.236],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][v],C=-x*lt;e.point(u(l+i*an(C),B,p+i*So(C)),v===3||v===4||v===5?g:v===9?3810327:I,.94+.1*an(C))}),e.tube(u(l+.046,.18,p),u(l+.066,.16,p+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([l,p],g)=>{let I=g===2?.03:.034,w=g===2?1.12:.92,x=[[.0012,0,9398850],[.004,.002,9398850],[.0045,.05,9398850],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.098,16181448],[.0238,.101,p],[.0205,.12,p],[.011,.134,p],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],E=e.mark().vertex;e.grid(x.length-1,10,(y,v,i,B)=>{let[C,b,S]=x[B],R=-y*lt;e.point(u(l+w*C*an(R),.158+.0238*w+w*C*So(R),I+w*b+.012),S,.96+.06*So(R))});for(let y=E;y<e.mark().vertex;y++)t[y]=[-1,3]}),A(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([l,p,g,I],w)=>{let x=(E,y,v)=>{let[i,B]=d(p+E,-.0112-y);return u(i,B,l+v)};e.tube(x(-.017,.004,0),x(.016,.006,.002),.0032,.006,g,5,!1);for(let E=0;E<5;E++){let y=-.9+E*.45,v=e.point(x(.01,.004,0),I,.82);e.point(x(.012-.036*an(y),.013+.005*(E%2),.038*So(y)),I,1.12),e.point(x(.002,.006,.012*(E<2?-1:1)),I,.95),e.face(v,v+1,v+2,void 0,!1)}})}var l3=`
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
`,xt={f:-1.21,r:-.865,halfF:.568,halfR:.824},A3={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},f3=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],Oc=.235,zr=.0135;function Vu(e,o,n,t){let r=fs({lod:!0}),{sin:a,cos:s,hypot:c,min:u,max:h,exp:m,PI:f}=Math,d=[],A=(V,G,H,O)=>{let ne=r.grid(V,G,H,O);return d.push([ne,V,G]),ne},l=(V,G)=>o(e.x+V,e.z+G),{hat:p,mug:g,kettle:I,book:w}=A3,x=(V,G,H)=>{let O=u(1,h(0,(H-V)/(G-V)));return O*O*(3-2*O)},E=[n.kit.f+.012,n.kit.r-.095],y=n.kit.yaw+.27,v=(V,G)=>{let H=0;for(let[ce,ue,we]of[p,g,I,w])H=h(H,1-x(we,we+.1,c(V-ce,G-ue)));let O=V-E[0],ne=G-E[1],ie=O*s(y)+ne*a(y),oe=ne*s(y)-O*a(y);return h(H,1-x(0,.09,c(h(0,Math.abs(ie)-.165),h(0,Math.abs(oe)-.27))))},i=(V,G)=>{let H=1-v(V,G),O=u(xt.halfF-Math.abs(V-xt.f),xt.halfR-Math.abs(G-xt.r)),ne=.0205+.0022*a(11*V+7*G)+.0016*a(17*G-9*V);for(let[ie,oe,ce,ue,we,ve]of f3){let pe=ce-ie,ye=ue-oe,ge=c(pe,ye),Se=((V-ie)*pe+(G-oe)*ye)/(ge*ge),Le=((V-ie)*ye-(G-oe)*pe)/ge+.018*a(Se*5+ie*9);Se>-.15&&Se<1.15&&(ne+=H*we*m(-Le*Le/(ve*ve*(Le>0?.6:1.5)))*a(f*u(1,h(0,(Se+.15)/1.3)))**.8)}return l(V,G)+ne-.0095*(1-x(0,.055,O))};function B(V,G){let H=xt.f+xt.halfF*(2*G-1)+.03*(2*V-1)+.014*a(V*13+G*4),O=xt.r+xt.halfR*(2*V-1)-.03*(2*G-1)+.012*a(17*G+V*3),ne=0,ie=(Oc-2*xt.halfF*(1-G)-2*xt.halfR*(1-V))/Math.SQRT2;if(ie>0){let oe=u(f,ie/zr),ce=zr*a(oe)-h(0,ie-f*zr),ue=ie-ce;ne=zr*(1-s(oe))+.006*x(f*zr,.11,ie),H-=ue/Math.SQRT2,O-=ue/Math.SQRT2}return he(H,i(H,O)+ne,O)}let C=[],b=(V,G)=>{let H=r.mark().vertex;G();for(let O=H;O<r.mark().vertex;O++)C[O]=[-1,V]};r.grid(28,40,(V,G)=>{C[r.point(B(V,G),16048049,.97+.03*a(9*V+G*7))]=[V,G]});for(let V of[0,1])for(let G=0;G<49;G++){let H=(G+.5)/49,O=.026+.007*a(G*17);r.grid(2,1,(ne,ie)=>{let oe=B(H+(ne-.5)*.0085*(1-.45*ie)+.004*a(G*5)*ie,V+(2*V-1)*O*ie);oe.y-=.007*ie,r.point(oe,G%3?14796439:12878945,1-.23*ie)})}let S=[0,.012],R=[0,.007];for(let V=1;V<30;V++)S.push(.012+.976*V/30);S.push(.988,1);for(let V=1;V<28;V++)R.push(.007+.986*V/28);R.push(.993,1),r.grid(R.length-1,S.length-1,(V,G,H,O)=>{let ne=Gc(n.log,S[H],R[O]);C[r.point(ne,16777215,1)]=[S[H]-3,R[O]]});for(let V of[0,1])for(let G=0;G<31;G++){let H=Gc(n.log,.012+.976*(G+.5)/31,V),O=V?1:-1;r.grid(1,2,(ne,ie)=>{let oe=H.clone(),ce=ne*lt;oe.x+=O*(.003+.006*ie*a(G*7))+.0062*(1-.25*ie)*s(ce),oe.y+=.004-ie*(.05+.008*a(G*5)),oe.z+=.0072*(1-.25*ie)*a(ce)+.008*a(G*3)*ie,r.point(oe,G%4?15521448:6263440,1.04-.2*ie)})}let[T,L]=p,k=i(T,L),Q=(l(T+.18,L)-l(T-.18,L))/.36,D=(l(T,L+.18)-l(T,L-.18))/.36;function M(V,G,H){let O=G*s(V),ne=G*1.065*a(V);return he(T+O,k+H+O*Q+ne*D,L+ne)}A(16,40,(V,G,H,O)=>{let ne=lt*V,ie=.233*G*(1+.029*a(3*ne)+.016*s(5*ne)),oe=.01+G*G*(.022+.019*a(2*ne+.6)+.017*a(ne*3));r.point(M(ne,ie,oe),O===16?13080658:15779444,(O%2?.92:1)*(.88+.06*a(11*ne)+.13*G)*(1-.24*x(.8,.52,G)*x(.44,.52,G))),C[r.mark().vertex-1]=[.233*G-9,1.2*V]});let z=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],N=0;A(z.length-1,36,(V,G,H,O)=>{let[ne,ie]=z[O],oe=-lt*V;!H&&O&&(N+=c(ne-z[O-1][0],ie-z[O-1][1]));let ce=r.point(M(oe,ne*(1+.027*a(3*oe)),ie+.003*s(2*oe)),O===1||O===2?9913399:15251816,.89+.085*a(oe*19)+.08*s(oe*5)+.1*G);O>2&&(C[ce]=[N-8.7,1.2*V])});for(let V of[-1,1])r.grid(7,2,(G,H)=>{let O=2.53+V*H*.42;r.point(M(O,.117+.021*(G-.5)+.062*H,.061-.017*H+.009*a(5*H)),11227201,.9+.17*a(H*4))});let[W,$]=g,Y=i(W,$)-.002,re=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];b(1,()=>{A(re.length-1,28,(V,G,H,O)=>{let[ne,ie]=re[O],oe=-lt*V;r.point(he(W+ne*s(oe),Y+ie,$+ne*a(oe)),O>=11?9061660:O>=5&&O<=8?3431268:16773072,O<9?.96+.08*s(oe)+.04*a(oe):O<11?.7:.78+.16*s(oe))}),A(12,8,(V,G)=>{let H=G*3.5-.18,O=-V*lt,ne=.034+.0075*s(O);r.point(he(W+.0075*1.45*a(O),Y+.058+ne*s(H),$+.054+ne*a(H)),16771013,.94+.08*s(O))})}),d3(r,w,i,C),Ou(r,n),Uu(r,n.kit,i,C),b(1,()=>h3(r,A,I[0],i(I[0],I[1])-.002,I[1]));let U=r.finish("Tea on the fishing bank"),Z=U.geometry.attributes.normal,te=new X,se=new X;for(let[V,G,H]of d)for(let O=0;O<=G;O++){let ne=V+O*(H+1),ie=ne+H;te.fromBufferAttribute(Z,ne).add(se.fromBufferAttribute(Z,ie)).normalize(),Z.setXYZ(ne,te.x,te.y,te.z),Z.setXYZ(ie,te.x,te.y,te.z)}U.position.set(e.x,0,e.z),U.castShadow=!0;let ee=new Float32Array(U.geometry.attributes.position.count*2).fill(-1);C.forEach((V,G)=>ee.set(V,2*G)),U.geometry.setAttribute("blanket",new Qe(ee,2));let _=U.material;t(_);let F=_.onBeforeCompile,j=_.customProgramCacheKey.bind(_),K=(V,G,H)=>`near_=max(near_,1.-smoothstep(0.,${H.toFixed(3)},length(vBankAt-vec2(${V[0].toFixed(3)},${V[1].toFixed(3)}))-${G.toFixed(3)}));`;return _.onBeforeCompile=(V,G)=>{F.call(_,V,G),V.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),V.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+l3+u3+V.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 thread=vBlanket*vec2(8.,5.5);
      float blur=max(.016,length(fwidth(thread))*.37);
      if(vBlanket.x>=0.){
        vec2 k=abs(fract(thread)-.5), in_=min(vBlanket,1.-vBlanket)*vec2(${(2*xt.halfR).toFixed(3)},${(2*xt.halfF).toFixed(3)});
        vec2 band=1.-smoothstep(.155-blur,.155+blur,k);
        vec2 pin=1.-smoothstep(.014,.014+blur,abs(k-.253));
        vec3 dye=vec3(.85,.324,.248);
        vec3 weave=mix(vec3(1.),dye,.87*band.x)*mix(vec3(1.),dye,.87*band.y);
        weave*=1.-.43*max(pin.x,pin.y);
        diffuseColor.rgb*=mix(weave,vec3(.85,.60,.54),smoothstep(.09,.42,blur));

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*xt.halfF).toFixed(3)},${(2*xt.halfR).toFixed(3)}); float crease=${Oc.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(zr*1.6*Math.SQRT2).toFixed(4)},${(zr*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(Oc-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${K(p,.205,.085)} ${K(g,.05,.05)} ${K(I,.1,.085)}
        { vec2 q=vBankAt-vec2(${E.map(H=>H.toFixed(3)).join(",")}); q=vec2((${s(y).toFixed(4)})*q.x+(${a(y).toFixed(4)})*q.y,(${s(y).toFixed(4)})*q.y-(${a(y).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${w[0].toFixed(3)},${w[1].toFixed(3)}); q=vec2((${s(Ta).toFixed(4)})*q.x+(${a(Ta).toFixed(4)})*q.y,(${s(Ta).toFixed(4)})*q.y-(${a(Ta).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},_.customProgramCacheKey=()=>j()+"-blanket",U}var qu=(2*io.half-2*io.turn)*io.down+2*io.turn*.262,u3=`

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));
  vec3 c=base*(1.+.52*broad+.30*dab+.26*hair); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${io.wide.toFixed(2)},${qu.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${qu.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${io.wide.toFixed(2)}-m.x);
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
`,Ta=.62;function d3(e,[o,n],t,r){let{sin:a,cos:s}=Math,c=s(Ta),u=a(Ta),h=(d,A,l)=>{let p=o+d*c-l*u,g=n+d*u+l*c;return he(p,t(o,n)+A,g)},m=(d,A)=>{let l=Math.abs(d);return[.08*d*(1-.03*l),A+.034*(1-l**1.7)-.004*l]},f=e.mark().vertex;e.grid(1,12,(d,A)=>{let[l,p]=m(2*d-1,.01);e.point(h(l,p,(A-.5)*.205),Math.abs(d-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*d-1)))});for(let d of[-1,1])e.grid(1,12,(A,l)=>{let[p,g]=m(d*(2*A-1),.01-.0032*l);e.point(h(p,g,d*.1025),5003312,.85)}),e.grid(1,12,(A,l)=>{let[p,g]=m(.94*d*(2*A-1),.0068-.0062*l);e.point(h(p,Math.max(8e-4,g-.012*l*(1-(2*A-1)**2)),d*.0985),15917757,1-.22*l)}),e.grid(1,1,(A,l)=>{let p=d*(.36+.3*A),[g,I]=m(p,.0106);e.point(h(g,I,d*(l-.5)*.12),14267754,1)});for(let d=f;d<e.mark().vertex;d++)r[d]=[-1,0];e.grid(5,1,(d,A)=>e.point(h(.01+(d-.5)*.007+.02*A*A,.014*(1-A)+.002,.1+.055*A),11026479,1.05-.2*A))}function h3(e,o,n,t,r){let{sin:a,cos:s}=Math,c=15785138,u=3693920,h=7619623,m=[[1e-4,.002,u],[.09,0,u],[.112,.006,u],[.117,.011,u],[.1235,.018,c],[.133,.04,c],[.139,.074,c],[.139,.107,c],[.1345,.142,c],[.124,.172,c],[.108,.191,c],[.099,.1965,c],[.1025,.2,u],[.1035,.205,u],[.1005,.21,u],[.09,.217,c],[.062,.229,c],[.03,.2345,c],[0,.235,c]];o(m.length-1,32,(f,d,A,l)=>{let[p,g,I]=m[l],w=-f*lt;e.point(he(n+p*s(w),t+g,r+p*a(w)),I,.97+.06*s(w)+.03*a(2*w))}),e.tube(he(n,t+.228,r),he(n,t+.256,r),.015,.019,h),e.blob(n,t+.261,r,.035,.015,.035,h),o(12,12,(f,d)=>{let A=f*lt,l=.052-.032*d+.006*d**12;e.point(he(n-.091-.144*d+.69*l*a(A),t+.073+.13*d-.021*a(lt*d)+.73*l*a(A),r+l*s(A)),d>.95?u:c,.98+.04*a(A))}),e.tube(he(n-.235,t+.203,r),he(n-.237,t+.205,r),.019,.019,3944484),o(28,8,(f,d)=>{let A=Math.PI*d,l=-lt*f,p=d>.33&&d<.67,g=p?.0155:.0055;e.point(he(n+s(l)*g,t+.15+(.209+g*a(l))*a(A),r+(.132+g*a(l))*s(A)),p?h:u,.95+.12*a(l))});for(let f of[-1,1])e.tube(he(n,t+.15,r+f*.131),he(n,t+.15,r+f*.143),.0115,.0095,u,8,!1)}var{sin:Ut,cos:co,PI:Wo,min:Ki,max:Vc,abs:Wc}=Math,wn=Wo*2,ur=(e,o,n)=>new X(e,o,n),Yi=(e,o,n)=>e+(o-e)*n,Vi=3,Uc=4,m3=5,Ku=6,qc=7,Kc={r:.24,rim:.375,lid:.05,stakes:28,rows:29},dr=e=>{let o=e/Kc.rim;return Yi(.176,.214,o)+.064*Ut(Wo*Ki(1,o**.8))**.9-.006};function p3(e){let o=[],n=(u,h)=>{let m=0;for(let f=1.2;f<2.2;f+=.1)m=Vc(m,xn(u,h*f)*Ut(f));return h*m};for(let[u,h,m,f]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])o.push([n(u,h),u,h,.5*(so(u*9)-.5),m,f]);for(let[u,h]of[[-.15,.13],[.02,.09],[.15,.12]])o.push([u,Oo+.03,.2,1,h,6]);let{f:t,r,halfF:a,halfR:s}=xt,c=.022;for(let[u,h,m]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])o.push(h===0?[t-a-c,r+u*s,1,.2,m,7]:h===1?[t+u*a,r-s-c,.2,1,m,7]:[t+u*a,r+s+c,.1,-1,m,6]);for(let[u,h]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])o.push([e.creel.f+.205*co(u),e.creel.r+.205*Ut(u),co(u),Ut(u),h,7]);return o}function g3(e,o=()=>e.creel.y){let n=Aa(),t=e.log.pitch,r=ur(0,Ut(t),co(t)),a=ur(0,co(t),-Ut(t)),s=ur(0,e.log.axisY,0),c=(v,i,B)=>{let C=s.clone().addScaledVector(r,v).addScaledVector(a,B*co(i));return C.x+=B*Ut(i),[C.x,C.y,C.z]},u=e.creel,h=ur(co(u.yaw),Math.tan(u.tiltF),Ut(u.yaw)).normalize(),m=ur(-Ut(u.yaw),Math.tan(u.tiltR),co(u.yaw)).normalize(),f=m.clone().cross(h).normalize(),d=h.clone().cross(f).normalize(),A=d.clone().cross(f),l=(v,i,B)=>{let C=ur(u.f,u.y,u.r).addScaledVector(d,i*co(v)).addScaledVector(f,B).addScaledVector(A,i*Ut(v));return[C.x,C.y,C.z]},p=Math.atan2(-A.x*.85-A.z*-.3,-d.x*.85-d.z*-.3),g=v=>{Lu(n,c,v),v&&(zu(n,[.265,-.61],o),_u(n,p3(e),o)),Fu(n,e,v);let{rim:i,stakes:B,rows:C}=Kc;n.id=0,n.net(v?6:3,v?28:12,(S,R)=>{let T=Yi(.004,i,R);n.put(l(-S*wn,dr(T)-.0085,T),S,R,v?m3:Vi+.5)});let b=S=>i+.01+Kc.lid*(1-(S/.222)**2);if(!v)n.net(3,12,(S,R)=>{let T=.226*(1-R);n.put(l(-S*wn,T,b(T)),S,R,Vi+.5)});else{let S=(i-.016)/C,R=2,T=2,L=(D,M,z,N,W,$)=>{n.id=D,n.net(R,N,(Y,re)=>{let U=Y*wn,Z=co(Wo*(B*Y+D)),te=(re-.5)*Wo,[se,ee,_,F]=z,j=$*Z;n.put(l(-U,se(ee)+(_?j+.0052*co(te):W*Ut(te)*.5),ee+(_?Ut(te)*W*.56:0)+(_?0:j+.005*co(te))),Y*se(ee)*wn,re,Vi+.49*(.5+.5*Z))})};for(let D=0;D<C;D++)L(D,0,[dr,.01+S*(D+.5),1,0],B*T,S,.0042);for(let D=0;D<B;D++){let M=-D/B*wn;n.id=D,n.cord(Array.from({length:6},(z,N)=>{let W=.004+(i-.004)*N/5;return l(M,dr(W),W)}),.004,Uc,4)}for(let[D,M,z,N]of[[dr(i)-.001,i+.001,.0068,15],[.224,i+.014,.0056,14]])for(let W=0;W<3;W++)n.id=40+W,n.cord(Array.from({length:57},($,Y)=>{let re=Y/56*wn,U=re*N+W*wn/3;return l(-re,D+z*.72*co(U),M+z*.72*Ut(U))}),z*.78,Uc,3);for(let D=0;D<12;D++){let M=.216-D*.0172;n.id=60+D,n.net(2,B*T,(z,N)=>{let W=z*wn,$=co(Wo*(B*z+D)),Y=(N-.5)*Wo,re=Vc(.002,M+Ut(Y)*.0098);n.put(l(W,re,b(M)+.0034*$*Ki(1,M/.06)+.0046*co(Y)+(M-re)*.3),z*M*wn,N,Vi+.49*(.5+.5*$))})}for(let D=0;D<2;D++)n.id=80+D,n.cord(Array.from({length:33},(M,z)=>{let N=z/32,W=.01+.056*Ut(Wo*N)**.62,$=(N-.5)*.17,Y=N*26+D*Wo,re=p+Wo/2,U=.0052*co(Y),Z=b(Wc($))-.008+W+.0052*Ut(Y);return l(re+Math.atan2(U,$),Math.hypot($,U),Z)}),.0052,Uc,5);let k=(D,M,z,N)=>{n.id=N;let W=D.length-1,$=0,Y=D.map(re=>ur(...re));n.net(W,5,(re,U,Z,te)=>{let se=Y[Ki(W,te+1)].clone().sub(Y[Vc(0,te-1)]).normalize(),ee=ur(u.f,u.y+.2,u.r),_=Y[te].clone().sub(ee);_.addScaledVector(se,-_.dot(se)).normalize();let F=se.clone().cross(_);!Z&&te&&($+=Y[te].distanceTo(Y[te-1]));let[j,K]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][Z],V=Y[te].clone().addScaledVector(F,j*M).addScaledVector(_,K);n.put([V.x,V.y,V.z],$,j,z)})},Q=[];for(let D=0;D<=26;D++){let M=Yi(-.222,.222,D/26);Q.push(l(M<0?p+Wo:p,Wc(M),b(Wc(M))+.0105))}for(let D of[-.017,0,.02,.045,.073,.099,.121]){let M=i-D;Q.push(l(p,dr(Ki(M,i))+(D<.005?.015:.0118)+(D>.11?.003:0),M))}k(Q,.0135,Ku,0);{let D=i-.063,M=dr(D)+.015,z=.0205/M,N=[[-z,-.0125],[z,-.0125],[z,.0125],[-z,.0125],[-z,-.0125]];n.id=0,n.cord(N.map(([W,$])=>l(p+W,M,D+$)),.0021,qc,6),n.cord([[-z*.1,.0125],[0,0],[z*.05,-.014]].map(([W,$])=>l(p+W,M+.0022,D+$)),.0014,qc,5)}k(Array.from({length:41},(D,M)=>{let z=M/40,N=p+Yi(-1.62,1.5,z),W=i-.017-.225*Ut(Wo*z)**.75-.018*z;return l(N,dr(W)+.011+.006*Ut(Wo*z),W)}),.0125,Ku,1);for(let[D,M]of[[p-1.62,i-.017],[p+1.5,i-.035]])n.id=1,n.cord(Array.from({length:17},(z,N)=>{let W=N/16*wn;return l(D+co(W)*.0165/.22,dr(M)+.0125,M+Ut(W)*.0165)}),.0023,qc,6)}};g(!0);let I=n.index.length;g(!1);let w=n.mesh("","",null,"","").geometry,x=w.attributes.made,E=w.attributes.normal;for(let v=0;v<x.count;v++)x.getZ(v)>=ws&&E.setXYZ(v,.46,.8,.39);let y=w.index.array;return{geometry:w,near:new Qe(y.slice(0,I),1),far:new Qe(y.slice(I),1)}}var v3=` if (made.z > ${zc-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function Yu(e,o,n,t,r={value:0}){let{geometry:a,near:s,far:c}=g3(o,t),u=new Rt({side:nt,fog:!0});a.setIndex(s),u.name="log-and-creel",n(u);let h=u.onBeforeCompile,m=u.customProgramCacheKey.bind(u);u.onBeforeCompile=(d,A)=>{h.call(u,d,A),d.uniforms.uTuftTime=r,d.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+v3+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),d.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+x3+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},u.customProgramCacheKey=()=>m()+"|log-and-creel";let f=new He(a,u);return f.name="The log and the creel",f.position.set(e.x,0,e.z),f.castShadow=!0,f.receiveShadow=!1,f.userData.lod={near:s,far:c,on:"near"},f}var x3=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${Hu}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var y3=e=>.8*Math.min(1,5/Math.max(e,.1)),at={x:42.45,z:-12.6},En={x0:at.x-4.5,x1:at.x+9.5,z0:at.z-12,z1:at.z+12},Ji=nn.log.len/2,no={f:.42,r:.32,w:.28},La={f:2.6,r:.15,w:.45},Cs=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,w3=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${at.x.toFixed(3)}, ${at.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Ji).toFixed(3)}), vec2(0.0, ${Ji.toFixed(3)})) - ${(nn.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Cs(Rn.creel)}), dKit = length(q - ${Cs(Rn.kit)});
  float dPath = stationSeg(q, vec2(${no.f}, 0.0), vec2(${La.f}, ${La.r})) - ${La.w};
  vec2 rug = abs(q - ${Cs(xt)}) - vec2(${xt.halfF}, ${xt.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${no.f}, ${-no.r}), vec2(${no.f}, ${no.r})) - ${no.w},
              min(dRug,min(dCreel - ${(nn.creel.w/2+.02).toFixed(3)}, dKit - ${(nn.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,_r=(e,o,n,t,r,a)=>{let s=r-n,c=a-t,u=Math.max(0,Math.min(1,((e-n)*s+(o-t)*c)/(s*s+c*c)));return Math.hypot(e-n-s*u,o-t-c*u)};function ji(e,o){let n=e-at.x,t=o-at.z,r=_r(n,t,0,-Ji,0,Ji)-nn.log.r-.04,a=Math.hypot(n-Rn.creel.f,t-Rn.creel.r),s=Math.hypot(n-Rn.kit.f,t-Rn.kit.r),c=Math.max(Math.abs(n-xt.f)-xt.halfF,Math.abs(t-xt.r)-xt.halfR),u=_r(n,t,no.f,-no.r,no.f,no.r)-no.w;return{things:Math.min(r,a-nn.creel.w/2-.02,c),feet:u,edge:Math.min(r-.75,_r(n,t,no.f,0,La.f,La.r)-La.w,a-.6,s-.8,c-.28,_r(n,t,-2.55,.32,-.08,.58)-.24)}}function E3(e,o){let n=_r(e,o,no.f,-no.r,no.f,no.r)-no.w,t=_r(e,o,-.21,.55,2.3,-.09)-.18,r=_r(e,o,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,t,r)+.08)/.5)))}var B3="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",Ju="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",ju="// STATION_ROOT_SCALE";function Xu({scene:e,light:o,water:n=.02,time:t={value:0}}){let r=(y,v,i)=>new X(at.x+y,v,at.z+i),a=[],c=Math.ceil((En.x1-En.x0)/.5),u=Math.ceil((En.z1-En.z0)/.5),h=Array.from({length:c*u},()=>[]),m=(y,v)=>[Math.floor((y-En.x0)/.5),Math.floor((v-En.z0)/.5)];function f(y){let v=y.geometry.attributes.position,i=y.geometry.index;if(!v)return;y.updateWorldMatrix(!0,!1);let B=[new X,new X,new X],C=i?i.count:v.count;for(let b=0;b<C;b+=3){for(let N=0;N<3;N++)B[N].fromBufferAttribute(v,i?i.getX(b+N):b+N).applyMatrix4(y.matrixWorld);let S=Math.min(B[0].x,B[1].x,B[2].x),R=Math.max(B[0].x,B[1].x,B[2].x),T=Math.min(B[0].z,B[1].z,B[2].z),L=Math.max(B[0].z,B[1].z,B[2].z);if(R<En.x0||S>En.x1||L<En.z0||T>En.z1)continue;let k=a.length;a.push(B.map(N=>[N.x,N.y,N.z]));let[Q,D]=m(S,T),[M,z]=m(R,L);for(let N=Math.max(0,Q);N<=Math.min(c-1,M);N++)for(let W=Math.max(0,D);W<=Math.min(u-1,z);W++)h[W*c+N].push(k)}}function d(y,v,i=!1){let[B,C]=m(y,v);if(B<0||C<0||B>=c||C>=u)return i?n:null;let b=-1/0,S=1/0,R=n;for(let T of h[C*c+B]){let[L,k,Q]=a[T],D=(k[2]-Q[2])*(L[0]-Q[0])+(Q[0]-k[0])*(L[2]-Q[2]);if(Math.abs(D)>1e-12){let M=((k[2]-Q[2])*(y-Q[0])+(Q[0]-k[0])*(v-Q[2]))/D,z=((Q[2]-L[2])*(y-Q[0])+(L[0]-Q[0])*(v-Q[2]))/D,N=1-M-z;M>=-1e-6&&z>=-1e-6&&N>=-1e-6&&(b=Math.max(b,M*L[1]+z*k[1]+N*Q[1]))}if(i)for(let M of a[T]){let z=(M[0]-y)**2+(M[2]-v)**2;z<S&&(S=z,R=M[1])}}return b>-1/0?b:i?R:null}let A=(y,v)=>d(y,v,!0),l=(y,v=16777215)=>{let i=new Rt({map:y,color:v,side:nt,fog:!0});return o(i),i},p=(y,v)=>{let i=[],B=[],C=[],b=[],S=new X,R=new sa;for(let Q of v)Q.updateMatrixWorld(!0),Q.traverse(D=>{if(!D.isMesh)return;let{position:M,normal:z,color:N}=D.geometry.attributes,W=i.length/3,$=D.material.color;R.getNormalMatrix(D.matrixWorld);for(let Y=0;Y<M.count;Y++)i.push(...S.fromBufferAttribute(M,Y).applyMatrix4(D.matrixWorld)),B.push(...S.fromBufferAttribute(z,Y).applyMatrix3(R).normalize()),C.push($.r*(N?N.getX(Y):1),$.g*(N?N.getY(Y):1),$.b*(N?N.getZ(Y):1));for(let Y of D.geometry.index.array)b.push(W+Y);D.geometry.dispose()});let T=new ct;T.setIndex(b),T.setAttribute("position",new $e(i,3)),T.setAttribute("normal",new $e(B,3)),T.setAttribute("color",new $e(C,3));let L=l(null);L.vertexColors=!0;let k=new He(T,L);return k.name=y,k},g=new Go;g.name="fishing_station";async function I(){if(!a.length)return console.warn("station: no turf sampled round the seat"),null;let y=Vf((D,M)=>A(at.x+D,at.z+M),n);g.add(E.seat=Yu(at,y,o,(D,M)=>A(at.x+D,at.z+M),t));let v=Jf(E.finish);v.draw((D,M)=>{let z=y.rod.at(D);return M.set(at.x+z.f,z.y,at.z+z.r)});let i=[[.1,.03],...Kf.map(D=>[D,Yf(D)+.004])].map(([D,M])=>{let z=y.rod.at(D);return r(z.f,z.y-M,z.r)}),B=new ff(new ct().setFromPoints([...i,...y.line.pts.map(D=>r(D.f,D.y,D.r))]),new Af({color:15920868,transparent:!0,opacity:.8,fog:!0})),C=r(y.line.pts[0].f,y.line.pts[0].y,y.line.pts[0].r),b=new X;B.onBeforeRender=(D,M,z)=>{B.material.opacity=y3(b.setFromMatrixPosition(z.matrixWorld).distanceTo(C))};let S=new He(qf(12),new Rt({color:16777215})),R=y.line.pts[1];S.scale.setScalar(Ac),S.position.copy(r(R.f,R.y-Uf*Ac,R.r));let T=v.group.children[0];v.group.remove(T);let L=p("rod_fittings",[v.group,S]);for(let D of[T,L])D.castShadow=!0;T.frustumCulled=!0,g.add(T,L,B),E.resting=[T,L,B];let k=[],Q=[];for(let D of a){let M=D.map(z=>E3(z[0]-at.x,z[2]-at.z));if(!(Math.max(...M)<.01&&!D.some(z=>Math.abs(z[0]-at.x)<2.2&&Math.abs(z[2]-at.z)<2.1)))for(let z=0;z<3;z++)k.push(D[z][0],D[z][1]+.012,D[z][2]),Q.push(M[z])}if(k.length){let D=new ct;D.setAttribute("position",new $e(k,3)),D.setAttribute("aWorn",new $e(Q,1)),D.computeVertexNormals();let M=new Rt({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});o(M);let z=M.onBeforeCompile,N=M.customProgramCacheKey.bind(M);M.onBeforeCompile=($,Y)=>{z.call(M,$,Y),$.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+$.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),$.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+$.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${at.x},${at.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${Cs(xt)}) - vec2(${xt.halfF},${xt.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Cs(Rn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},M.customProgramCacheKey=()=>N()+"|worn";let W=new He(D,M);W.renderOrder=1,g.add(W)}return E.picnic=Vu(at,A,y,o),g.add(E.picnic),e.add(g),E.picnic.updateWorldMatrix(!0,!1),E.layout=y,console.info(`station: seat ${y.seat.y.toFixed(2)} m (${(y.seat.y-A(at.x,at.z)).toFixed(2)} over the turf), log pitched ${(y.log.pitch*57.3).toFixed(1)} deg, net at ${(y.net.up*57.3).toFixed(0)} deg, rod ${(y.rod.pitch*57.3).toFixed(0)} deg, ${a.length} turf triangles`),y}function w(y,v=()=>null){let i=0,B=(b,S)=>{if(!b||b.userData.station)return;b.userData.station=!0;let R=b.onBeforeCompile,T=b.customProgramCacheKey.bind(b);b.onBeforeCompile=(L,k)=>{R.call(b,L,k);for(let[Q,D]of S){if(!L.vertexShader.includes(Q)){console.warn("station: meadow anchor missing in",b.name||b.type,Q);continue}L.vertexShader=L.vertexShader.replace(Q,Q+D)}L.vertexShader=w3+L.vertexShader,S[0][0]===ju&&L.fragmentShader?.includes("vEntryRest")&&(L.fragmentShader=L.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${at.x}, ${at.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},b.customProgramCacheKey=()=>T()+"|station",b.needsUpdate=!0,i++},C=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return y.traverse(b=>{if(!b.isMesh)return;let S=b.material?.name||"";if(/blade/i.test(S))for(let R of[b.material,v(b.material)])B(R,[[ju,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[B3," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(S)&&(B(b.material,[[Ju,C]]),B(b.customDepthMaterial,[[Ju,C]]))}),i}let E={finish:{material:y=>new Rt({...y,fog:!0}),light:o},sampleGround:f,build:I,clearMeadow:w,ground:A,turfAt:d,group:g,layout:null,resting:[],SEAT:at,footprint:{...at,rug:xt,creel:Rn.creel}};return E}var $u=`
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
`;var{sin:Zu,cos:Yc,tan:I3,abs:b3,min:Xi,max:C3}=Math,Qt=(e,o,n)=>new X(e,o,n),za=.3176,$i=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,o])=>({y:-.1575,z:e,w:o,t:.0605,l:1.0776})),ed=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,o)=>({...e,l:1.063-.004*o})),Hn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},hr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},qt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Nn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},S3=90,M3=sr;function td(e=Qt(1,1,1),o=!1,n=()=>qt.foot){let{piece:t,bolt:r,mesh:a}=ua(e,o,S3),s=Qt(1,0,0),c=Qt(0,Yc(za),-Zu(za));$i.forEach((f,d)=>t(1+d,Qt(-f.l+.004*d,f.y,f.z),Qt(f.l-.003*d,f.y,f.z),Qt(0,0,1),f.w,f.t,{r:.014,rows:26,dark:(A,l,p,g)=>{let I=g>.3?d<2:g<-.3?d>0:!1,w=(l+f.t)/(2*f.t);return(I?1-.72*Xi(1,w*1.8):1)*(l>0?.72:1)}})),ed.forEach((f,d)=>t(4+d,Qt(-f.l,f.y,f.z),Qt(f.l,f.y,f.z),c,f.w,f.t,{r:.014,rows:d?26:46,dark:(A,l,p,g)=>g<-.3&&d<2?.62:g>.3&&d>0?.8:1}));for(let f of[-1,1]){let d=I3(za),A=l=>Qt(f*Hn.x,l,Hn.z0-d*1.013*l);t(f>0?7:8,A(Hn.y[0]),A(Hn.y[1]),s,Hn.w,Hn.t,{rows:14,r:.013,dark:(l,p,g,I,w)=>((Hn.y[0]+Hn.y[1])/2+g*Yc(za)<-.1?.72:1)*(w<-.3||w>.3?1:.94)}),t(f>0?9:10,Qt(f*hr.x,hr.y,hr.z[0]),Qt(f*hr.x,hr.y,hr.z[1]),s,hr.w,hr.t,{rows:8,dark:()=>.62}),qt.z.forEach(([l,p],g)=>{let I=y=>Qt(f*qt.x,y,l+p*(qt.from-y)),w=()=>{let y=qt.foot;for(let v=0;v<4;v++)y=C3(qt.foot-.6,Xi(qt.foot,n(f*qt.x,l+p*(qt.from-y))-.05));return y},x=w(),E=I(qt.top).distanceTo(I(x))/2;t(11+g*2+(f>0?0:1),I(qt.top),I(x),s,qt.w,qt.t,{rows:8,r:.013,dark:(y,v,i)=>.66+.34*Xi(1,(i+E)/.1)})}),t(f>0?15:16,Qt(f*Nn.x,Nn.y,Nn.z[0]),Qt(f*Nn.x,Nn.y,Nn.z[1]),s,Nn.w,Nn.t,{rows:7,r:.01,caps:[0,0],dark:(l,p,g)=>.7+.3*Xi(1,(.2875-b3(g)-.055)/.05)})}let u=0,h=Qt(0,Zu(za),Yc(za));for(let f of[-1,1]){for(let[d,A]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let l of A)r(Qt(f*(.872+.006*M3(u)),$i[d].y+$i[d].t-4e-4,$i[d].z+l),Qt(0,1,0),u++);ed.forEach((d,A)=>{for(let l of A<2?[-.055,.055]:[0])r(Qt(f*Hn.x,d.y,d.z).addScaledVector(c,l).addScaledVector(h,d.t-4e-4),h,u++)});for(let d of[-.288])for(let[A,l]of qt.z)r(Qt(f*(qt.x+qt.w-4e-4),d,A+l*(qt.from-d)),Qt(f,0,0),u++);for(let d of[-.119,.426])r(Qt(f*(qt.x+qt.w-4e-4),Nn.y,d),Qt(f,0,0),u++)}let m=a();return m.computeBoundingSphere(),m.boundingBox=new mt(Qt(-1.081,-.841,-.567),Qt(1.08,.839,.564)).applyMatrix4(new Ue().makeScale(1/e.x,1/e.y,1/e.z)),m}var od=da+`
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
`;function nd(e,o,n,t,r){e.onBeforeCompile=a=>{Object.assign(a.uniforms,{uBenchSun:o,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),a.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+od+t+a.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v759"}var{abs:Fr,sin:_a,cos:rd,pow:ad,max:Ss}=Math;function sd(e){let o=0;for(let n=0;n<e.count;n++){if(Fr(e.getY(n))>.002)continue;let t=e.getX(n),r=e.getZ(n),a=Et.x[t<0?0:1],s=Et.z[r<0?0:1];Fr(t-a)>.17||Fr(r-s)>.13||(e.setX(n,a+(t<0?.082:-.082)),e.setZ(n,s+(r<0?.082:-.082)),o++)}return o&&(e.needsUpdate=!0),o}function id(e,o,n){let s=[],c=[],u=[];function h(l,p,g,I,w){let x=l*e*.5,E=p*n*.5,y=Fr(x),v=Fr(E),i=.082,B=Ss(0,y-e*.5+i),C=Ss(0,v-n*.5+i),b=1-i/Ss(i,Math.sqrt(B*B+C*C)),S=Math.exp(-10*(x-.034)*(x-.034)),R=ad(Ss(0,p),6),T=($,Y)=>Ss(0,1-Fr(x-$)/Y),L=R*(.023*T(-.49,.094)+.012*T(-.254,.042)+.027*T(.49,.061)+.009*T(.394,.092)),k=.0029*_a(17*x+7*E)+.002*_a(4*x-22*E+.7),Q=ad(Fr(l),6),D=o*.5-I+k-.007*S-.003*R-L*w,M=.0023*rd(32*x+3*E)+.003*_a(12*x+7*E),z=x-l*(g+B*b)-l*Q*(.006+.008*rd(14*E)+.002*_a(19*E+D*74)),N=E-p*(g+C*b)-R*(.006+.01*S+M+L*w*.69);s.push(z,D,N);let W=(.94+.027*_a(16*x+3*p)+.034*_a(3*x-8*E)+S*.106)*(1-.27*L/.024)*(1+.092*w);return c.push(.52*W,.437*W,.32*W),s.length/3-1}for(let l=0;l<=16;l++)for(let p=0;p<=36;p++){let g=h(2*p/36-1,2*l/16-1,.034,0,0);!p||!l||(p===1&&l===1||p===36&&l===16?u.push(g-37-1,g-1,g,g-37-1,g,g-37):u.push(g-37-1,g-1,g-37,g-37,g-1,g))}let m=[];for(let l=0;l<36;l++)m.push(l);for(let l=0;l<16;l++)m.push(l*37+36);for(let l=36;l>0;l--)m.push(592+l);for(let l=16;l>0;l--)m.push(l*37);let f=m;for(let[l,p,g]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,o,0]]){let I=m.map(w=>h(2*(w%37)/36-1,2*Math.floor(w/37)/16-1,l,p,g));for(let w=0;w<I.length;w++){let x=(w+1)%I.length;u.push(f[w],f[x],I[w],f[x],I[x],I[w])}f=I}let d=h(0,0,0,o,0);for(let l=0;l<f.length;l++)u.push(f[l],f[(l+1)%f.length],d);let A=new ct;return A.setAttribute("position",new $e(s,3)),A.setAttribute("color",new $e(c,3)),A.setIndex(u),A.computeVertexNormals(),A}function cd(e){let o=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=t=>{o(t),t.uniforms.uGardenBrush=on(),t.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var ld=`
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
}`;var Q3=`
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
}`,R3=`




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
}`;function Zi(e,o,n,t,r,a=null,s=!1){e.onBeforeCompile=c=>{Object.assign(c.uniforms,{uGardenSun:o,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s&&(c.uniforms.uTimber=rr(),c.vertexShader=`varying vec3 vPlank;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),c.fragmentShader=`uniform mat4 modelMatrix;
`+ha+ar+ld+R3+Q3+`varying vec3 vPlank;
`+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),s&&(c.uniforms.uGardenBrush=on()),a&&(c.uniforms.uSillFlowerDetail={value:a},c.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),c.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+c.fragmentShader),c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),c.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+c.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),c.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+t+c.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!a+"-"+s}var k3=`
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
`;function Ad(e,o,n,t){let r=e.onBeforeCompile,a=e.customProgramCacheKey.bind(e);e.onBeforeCompile=s=>{r(s),e.isMeshDepthMaterial||P1(s),Object.assign(s.uniforms,{uSillField:o.uTex,uSillFieldMin:o.uMin,uSillFieldSize:o.uSize,uSillTime:n,uSillWorldToLocal:{value:t}}),s.vertexShader=k3+s.vertexShader,s.vertexShader=s.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>a()+"-sill-wind-v369g"}var Fa=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,Hr=16,sn={rect:{value:Array.from({length:Hr},()=>new Lt(0,0,-1,-1))},no:{value:new Float32Array(Hr)},span:{value:Array.from({length:4},()=>new Me(0,0))},kind:{value:new Float32Array(Hr)},n:0},Ms=[];function fd(e,o=!1,n=-3.52,t=1.47){if(sn.n>=Hr)return;let r=e.max.x-e.min.x,a=e.max.z-e.min.z,s={rect:null,wall:0,kind:o?1:0,no:sn.n++};a<r?(s.rect=[e.min.x,e.min.y,e.max.x,e.max.y],s.wall=e.min.z>n?0:1):(s.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],s.wall=e.min.x<t?2:3),Ms.push(s),Ms.sort((c,u)=>c.wall-u.wall||c.no-u.no),Ms.forEach((c,u)=>{sn.rect.value[u].fromArray(c.rect),sn.kind.value[u]=c.kind,sn.no.value[u]=c.no}),sn.span.value.forEach((c,u)=>c.set(Ms.filter(h=>h.wall<u).length,Ms.filter(h=>h.wall<=u).length))}var ud=`uniform vec4 uHwOpen[${Hr}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Hr}], uHwOpenKind[${Hr}];
`,dd=`{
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
}`,hd=`{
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
}`,md=`{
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
}`,pd=`{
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
}`;var gd=Do.has("house");function vd(e,o,n,t,r,a,s=!1){let c=u=>new o.Color(...u.map(h=>h/255)).convertSRGBToLinear();e.onBeforeCompile=u=>{Object.assign(u.uniforms,{uChimneySun:n,uChimneyLive:a,uChimneyLit:{value:c(s?[103,106,98]:gd?[152,120,92]:[169,155,128])},uChimneyShade:{value:c(s?[43,47,43]:gd?[54,41,26]:[49,54,45])},uChimneyMedian:{value:c(s?[147,151,149]:[197,177,151])},uShMatrix:t.matrix,uShMap:t.map,uShSize:t.size,uShOn:t.on,uShLite:t.lite}),u.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),u.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Fa+r+u.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${s?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${s?"":pd}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+s}var xd=`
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
`;var Fo={half:55,near:200,far:700},yd={tan:.012,max:.5},e0=e=>e.toFixed(4),Qs="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Ed=`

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
 float shK=4096./uShSize.x,texM=${e0(2*Fo.half)}/uShSize.x,rFar=${e0(yd.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${e0(Fo.far-Fo.near)}*${e0(yd.tan)}/texM;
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
`,mo=ir+Ei+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Ed}vec3 sceneShadeTint(float lit){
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
`,D3=`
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
`,T3=`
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
`,wd="vec3(.97815,0.,.20791)",Rs=`
#ifdef SHADE_AT_POINTS
${ir}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Ed}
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
`;function Uo(e,o,n,t,{wind:r=!1,turf:a=!1,glass:s=!1,roof:c=!1,bark:u=!1,soft:h=!1,stiff:m=!1,skim:f=!1,trim:d=!1,leafy:A=!1,low:l=!1,houseCentre:p=null,bank:g=null,ground:I=null}={}){let w=!!e.userData.glints,x=e.onBeforeCompile,E=e.customProgramCacheKey.bind(e);e.onBeforeCompile=y=>{x(y),(a||u||d)&&(y.uniforms.uGardenBrush=on()),c&&(y.uniforms.uLimeTile=fa.lime),y.vertexShader=y.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(y.uniforms,{uSceneSun:o,uSceneLive:t,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),d&&(y.uniforms.uHouseCentre={value:p},y.uniforms.uTimber=rr()),a&&I&&Object.assign(y.uniforms,I.uniforms),a&&I&&g&&Object.assign(y.uniforms,{uSea:g.level,uBankTime:g.time});let v=f&&g;v&&Object.assign(y.uniforms,{uSkimSea:g.level,uSkimTime:g.time});let i=a&&I&&!r;y.vertexShader=(i?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Qs+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(c?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+y.vertexShader.replace("#include <project_vertex>",`${c?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${c?".012":f?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${m?"+uSceneSun*.9":""},1.);`}
   ${i?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(m||f)&&(y.vertexShader=`uniform vec3 uSceneSun;
`+y.vertexShader),u&&(y.vertexShader=`varying vec3 vWoodRest;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),y.fragmentShader=`varying vec3 vWoodRest;
`+D3+T3+y.fragmentShader);let B=a&&I?`uniform mat4 uShMatrix;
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
`:"",b=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${u?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${a||u||A||w?"":`shFaces=${c?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${c?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${a&&I?"apronShadow(vSceneGround)":f?"timberShadow()":u||m?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${a?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${a&&I?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${a&&I&&g?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${u?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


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
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:h?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive);

      vec3 look=vSceneWorld-cameraPosition; float away=length(look); look/=away; vec3 toEye=vSceneNormal/max(length(vSceneNormal),1e-4);
      if(dot(toEye,look)>0.)toEye=-toEye;

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${wd})*sign(dot(sceneKey,${wd}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*(1.-smoothstep(16.,40.,away))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:A?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${l?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${l?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${a?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${a?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${a&&I?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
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
   ${c?`{


    float distRoof=length(cameraPosition-vSceneWorld);
    float roofFar=smoothstep(17.,78.,distRoof);
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.22,.99,roofFar)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    ${Do.has("house")?hd:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${md}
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
  `,S=s?"vec2 q = vGlassUv;":"#include <opaque_fragment>";y.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(d?ar+" uniform vec3 uHouseCentre;":"")+(c?" varying vec3 vRoofLocal, vSlopeNormal;"+Ci+Fa+Bi+Cf:"")+`
`+mo+(a&&I?kn:"")+(a&&I&&g?_f:"")+(v?xd:"")+B+C+y.fragmentShader.replace(S,b+S)},e.customProgramCacheKey=()=>E()+"-scene-light-v713-"+(c?"hw-":"")+(m?"stiff-":"")+(f?"skim-":"")+(A?"leafy-":"")+(l?"low-":"")+(w?"glints-":"")+[r,a,s,c,u,h,d,!!I,!!(a&&I&&g)].join("-"),e.needsUpdate=!0}function Bd(e,o=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(o)||/^WEB_Illustrated(Bark|Leaf)/.test(o)||/^WEB_petal_/.test(o)}var t0=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,Id=mo.slice(mo.indexOf("vec3 sceneTurfTint("),mo.indexOf("float sceneFacing("));function bd(e,o,n,t,r){let a=[],s=[],c=[],u=[],h=[-1,1],m=2477,f=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296;function d(A,l){let p=Df(A,l),g=r1(A,l);if(p>.46||f()+.92*p>1.13*g-.28||ma(A,l,n,t)<.63)return;let I=e(A-.18,l)-e(A+.18,l),w=e(A,l-.18)-e(A,l+.18),x=Math.atan2(w,I),E=x+.8*(f()-.5),y=Math.cos(x),v=Math.sin(x),i=.62+.25*g+.36*f(),B=new rt(6260064),C=new rt(13752944).lerp(new rt(10009956),f());for(let b=0;b<4;b++){let S=E+(b-1.5)*.69+.46*(f()-.5),R=Math.cos(S),T=Math.sin(S),L=(f()-.5)*.11,k=.039+.043*(b%2),Q=A-y*k-v*L,D=l-v*k+y*L,M=e(Q,D)-.017,z=i*(.094+.097*f()),N=i*(.154+.184*f()),W=i*(.009+.007*f()),$=(.95+.2*f())*z,Y=Math.min(.57,Math.sqrt(2.2*$)),re=C.clone().multiplyScalar(.85+.32*f()),U=B.clone().lerp(re,.26),Z=B.clone().lerp(re,.61),te=a.length/3,se=b%2?.6:-.6,ee=(_,F,j,K,V)=>{let G=j+se*_*(1-V)*.28;a.push(Q+R*_-T*G,M+F+se*j,D+T*_+R*G);let H=j<0?.89:1.06;s.push(K.r*H,K.g*H,K.b),c.push(Q,M,D,V*Y)};for(let _ of h)ee(0,0,_*W*.12,B,0);for(let _ of h)ee(.23*N,.41*z,_*W*.89,U,.33);for(let _ of h)ee(.56*N,.755*z,_*W*.53,Z,.66);ee(N,$,0,re,1);for(let _=te;_<te+4;_+=2)u.push(_,_+2,_+1,_+1,_+2,_+3);u.push(te+4,te+6,te+5)}}if(r){let{N:A,x0:l,z0:p,cw:g,ch:I,h:w}=r,x=.0225;for(let E=0;E<A-1;E++)for(let y=0;y<A-1;y++){let v=y+A*E,i=w[v],B=w[v+1],C=w[v+A],b=l+(y+.5)*g,S=p+(E+.5)*I;i<x!=B<x&&d(b+g*(x-i)/(B-i),S),i<x!=C<x&&d(b,S+I*(x-i)/(C-i))}}return ks(a,s,c,u,o,"path_grass")}function ks(e,o,n,t,r,a,s=null){let c=new ct;c.setAttribute("position",new $e(e,3)),c.setAttribute("color",new $e(o,3)),c.setAttribute("baseAndT",new $e(n,4)),c.setIndex(t);let u=new Float32Array(e.length);for(let f=1;f<u.length;f+=3)u[f]=1;c.setAttribute("normal",new Qe(u,3));let h=new Rt({side:nt,vertexColors:!0});h.customProgramCacheKey=()=>s?"verge-near-"+s:"verge",h.onBeforeCompile=f=>{f.fragmentShader&&(f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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

    `)};let m=new He(c,h);return m.name=a,m}var{sin:Gn,cos:Nr,PI:Cd,hypot:L3,sqrt:z3}=Math,Jc=2*Cd,_3=[9,17],F3=[6,18],H3=[[0,.16,1,.06,.26],[0,.4,1,.02,.34],[0,.43,1,.1,.2],[0,.6,-1,.04,.32],[0,.73,1,.04,.28],[1,.16,-1,.04,.26],[1,.36,1,.04,.32],[1,.4,1,.12,.18],[1,.62,-1,.04,.3],[1,.8,1,.06,.26]];function N3([e,o,n,t]){let r=e?e1:Zf,a=Math.min(r.length-2,Math.floor(o*(r.length-1))),s=r[a],c=r[a+1],u=L3(c[0]-s[0],c[1]-s[1])||1,h=n*(jf(o*18,e)*.92+.2+t);return[s[0]-(c[1]-s[1])/u*h,s[1]+(c[0]-s[0])/u*h]}var jc=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function Sd(e,o,n=()=>!1,t=!1){let r=764,a=()=>{r=r+1831565813|0;let l=Math.imul(r^r>>>15,1|r);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296},s=[],c=[],u=[],h=[],m=(l,p,g,I,w,x)=>(s.push(l,p,g),c.push(...I),u.push(...w,x),s.length/3-1),f=0,d=0;for(let l of H3){let[p,g]=N3(l),I=l[4],w=Math.round(I*I*(t?520:1050));for(let x=0;x<w;x++){let E=z3((x+.5)/w),y=x*2.39996+.5*a(),v=1+.22*Gn(3*y+p)+.12*Gn(5*y+g),i=p+I*E*v*Nr(y)*1.2,B=g+I*E*v*Gn(y),C=e(i,B);if(C==null||C<.1||n(i,B,.06))continue;let b=E<.8&&a()<.035,S=(b?.17:.026+.105*(1-E*E))*(.8+.4*a()),R=[i,C,B],T=a()*Jc,L=.86+.28*a(),k=a()<.1?1:0,Q=.035*Nr(T),D=.035*Gn(T),M=i+Q,z=C+S,N=B+D,W=m(i-.0022*Gn(T),C-.01,B+.0022*Nr(T),[.05,.11,.035],R,0),$=m(i+.0022*Gn(T),C-.01,B-.0022*Nr(T),[.05,.11,.035],R,0),Y=m(M,z,N,[.17,.3,.09],R,.5);if(h.push(W,$,Y),b){d++;let ee=.0125,_=3,F=7,j=s.length/3;for(let K=0;K<=_;K++)for(let V=0;V<F;V++){let G=K/_*Cd*.92,H=V/F*Jc+K*.45,O=ee*Gn(G+.06)*(1+.2*((V+K)%2)),ne=K/_;m(M+O*Nr(H),z+ee*(1-Nr(G))-.004,N+O*Gn(H),[.52+.28*ne,.42+.32*ne,.36+.26*ne],R,.5)}for(let K=0;K<_;K++)for(let V=0;V<F;V++){let G=j+K*F+V,H=j+K*F+(V+1)%F;h.push(G,H,G+F,H,H+F,G+F)}continue}f++;let re=(.036+.017*a())*(1-.18*E),U=.1+.22*a(),Z=[.115*L,.285*L,.08*L],te=[(.205+.07*k)*L,.425*L,(.11-.02*k)*L],se=[.4*L,.56*L,.25*L];for(let ee=0;ee<3;ee++){let _=T+ee/3*Jc+.12*(a()-.5),F=Nr(_),j=Gn(_),K=(H,O,ne,ie)=>m(M+re*(F*O-j*H),z+re*ne,N+re*(j*O+F*H),ie,R,.5),V=s.length/3,G=K(0,.52,U*.52-.1,se);for(let[H,O]of jc)K(H,O,U*O+.22*Math.abs(H)-.16*O*O,O<.05?Z:te);for(let H=0;H<jc.length;H++)h.push(G,V+1+H,V+1+(H+1)%jc.length)}}}let A=ks(s,c,u,h,o,"path_clover",t?F3:_3);return A.userData.leaves=f,A.userData.heads=d,A}var mr={x:-7.86,z:-19.78,half:[.622,2.778]};function G3(e,o){let n=e-mr.x,t=o-mr.z;return Math.hypot(o0(0,pr(.849*n+.529*t)-mr.half[0]),o0(0,pr(.529*n-.849*t)-mr.half[1]))}function P3(e,o,n){let t=G3(e,o),r=Gr(1,o0(0,(n-.036)/.014));if(t<.01||t>.72||!r)return 0;for(let[a,s]of t1)if((e-a)**2+(o-s)**2<.52**2)return 0;return r*(.8+.2*Gr(1,t/.45))}var{min:Gr,max:o0,abs:pr,sin:Ds,cos:Ts,sqrt:Xc,PI:$c}=Math,O3=.62;function Md(e,o){return pr(e-Dn.x)<Dn.w/2+.2&&o>0||pr(e-1.466)<1.16&&o<-7?0:o>0&&Gr(pr(e+1.921),pr(e-5.838))<.62?.55:1}var Zc=[new rt(6063680),new rt(10011234)],Qd=[new rt(7310652),new rt(11979872)],W3=[new rt(6457918),new rt(9942611)],U3=[new rt(9075524),new rt(15519882)],q3=[28,44];function el(e,o){let n=[],t=[],r=[],a=[],s=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function c(h,m,f,d,A,l,p,g,[I,w],x){let E=n.length/3,y=-A,v=d,i=.86+.28*s(),B=(S,R)=>{let T=g*S*S,L=p*R*(S<.01?.45:1),k=I.clone().lerp(w,S**1.2);n.push(h+d*T+y*L,m+l*S*(1-.13*S*g/l),f+A*T+v*L);let Q=i*(R<0?.9:1.05)*(.78+.22*Gr(1,S*2.4));t.push(k.r*Q,k.g*Q,k.b*Q),r.push(h,m,f,S*x)},C=o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[S,R]of C)B(S,-R),B(S,R);B(1,0);let b=E+C.length*2-2;for(let S=E;S<b;S+=2)a.push(S,S+2,S+1,S+1,S+2,S+3);a.push(b,b+2,b+1)}return{rand:s,blade:c,sown:(h,m)=>{let f=ks(n,t,r,a,h,m,o?q3:null),d=f.geometry.index;return f.userData.lod={near:d,far:new Qe(new d.array.constructor(0),1),on:"near"},f}}}function Rd(e,o,n,t=!1,r=!1){let a=new Ue().fromArray(n).invert(),s=new X,c=new X,{rand:u,blade:h,sown:m}=el(4127,t),{x:[f,d],z:[A,l]}=Et;for(let[p,g,I,w,x,E,y]of[[f,l,1,0,0,1,d-f],[f,A,1,0,0,-1,d-f],[f,A,0,1,-1,0,l-A],[d,A,0,1,1,0,l-A]])for(let v=-.04;v<y+.04;v+=.06+.085*u()){let i=.5+.5*Ds(v*2.1+p*3+g)*Ts(v*.83+g*2+1),B=.015+.1*u()*u(),C=p+I*v+x*B,b=g+w*v+E*B,S=Md(C,b),R=u()>.34+.8*i,T=u()<.13,L=u()<.1,k=u();if(!S)continue;s.set(C,0,b).applyMatrix4(a);let Q=e(s.x,s.z)+fc(s.x,e(s.x,s.z),s.z,n)-.03,D=R?.1+.07*u():S*(.17+.28*i*(.45+.55*u())),M=t||R?3:T?4:5;for(let z=0;z<M;z++){let N=((z+.5)/M-.5)*$c*.92+(u()-.5)*.35,W=x*Ts(N)+I*Ds(N),$=E*Ts(N)+w*Ds(N);c.set(W,0,$).transformDirection(a);let Y=L&&z===1,re=D*(Y?1.45:.62+.55*u())*(T?.62:1),U=Y?.0045:T?.03+.014*u():.014+.013*u();h(s.x+(u()-.5)*.05*c.z,Q,s.z-(u()-.5)*.05*c.x,c.x,c.z,re,U*(t?T?.8:1.25:1),re*(Y?.22:T?.95:.34+.5*u()),Y?U3:k+.3*u()>.58?Qd:Zc,Gr(.42,Xc(o0(.02,re))*.62))}}for(let[p,g,I,w,x,E,y]of[[f,l,1,0,0,1,d-f],[f,A,1,0,0,-1,d-f],[f,A,0,1,-1,0,l-A],[d,A,0,1,1,0,l-A]]){let v=Math.round(y*(t?30:34));for(let i=0;i<v;i++){let B=-.5+(y+1)*u(),C=.1+O3*u(),b=p+I*B+x*C,S=g+w*B+E*C,R=2*$c*u(),T=u(),L=u(),k=u();if(!Md(b,S)||E>0&&pr(b-Dn.x)<Dn.w/2+.4+.5*C||E<0&&pr(b-1.466)<1.3)continue;s.set(b,0,S).applyMatrix4(a);let Q=e(s.x,s.z),D=Q+fc(s.x,Q,s.z,n)-.03,M=(.13+.17*L)*(.7+.55*C);c.set(Ts(R),0,Ds(R)),h(s.x,D,s.z,c.x,c.z,M,(.015+.014*L)*(t?1.4:1),M*(.25+.45*k),T>.55?Qd:Zc,Gr(.42,Xc(M)*.62))}}if(r)for(let p=0,g=t?2600:4200;p<g;p++){let I=(2*u()-1)*(mr.half[0]+.8),w=(2*u()-1)*(mr.half[1]+.8),x=mr.x+.849*I+.529*w,E=mr.z+.529*I-.849*w,y=2*$c*u(),v=u(),i=u(),B=u(),C=e(x,E),b=P3(x,E,C);if(!b)continue;let S=b*(.12+.15*i);h(x,C-.012,E,Ts(y),Ds(y),S,(.0075+.0075*i)*(t?1.5:1),S*(.25+.5*B),v>.5?W3:Zc,Gr(.42,Xc(S)*.62))}return m(o,"wall_grass")}var Dd=e=>[[8826192,13886588],[8102990,11850088]].map(([o,n])=>[new rt(o).multiplyScalar(1+.5*e),new rt(n).multiplyScalar(1+.7*e)]),V3=Dd(1),K3=Dd(.12),{min:kd,max:tl,sin:Y3,cos:J3,sqrt:j3,PI:X3}=Math,Ha={f:[-3.1,3.2],r:[-3.2,2.6]};function $3(e,o,n){let{things:t,feet:r,edge:a}=ji(e,o),s=kd(1,tl(0,(n-.07)/.1));return t<.015||a>.16||!s?0:s*(.66+.34*kd(1,tl(0,(a+.3)/.55)))*(r<0?.55:1)}function Td(e,o,n=!1){let{rand:t,blade:r,sown:a}=el(7841,!0),s=n?12500:24e3;for(let c=0;c<s;c++){let u=at.x+Ha.f[0]+(Ha.f[1]-Ha.f[0])*t(),h=at.z+Ha.r[0]+(Ha.r[1]-Ha.r[0])*t(),m=2*X3*t(),f=t(),d=t(),A=t(),l=t(),p=e(u,h),g=p==null?0:$3(u,h,p);if(!g||l>1.1-4*tl(0,ji(u,h).edge))continue;let I=g*(.065+.065*d);r(u,p-.006,h,J3(m),Y3(m),I,(.004+.0036*d)*(n?1.6:1),I*(.22+.55*A),(ji(u,h).edge<-.24+.16*l?V3:K3)[f>.45?0:1],.3*j3(I))}return a(o,"camp_grass")}var Ld=`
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
`;var Z3=Do.has("house"),zd={front:4.24,rear:4.28};function _d(e,o,n,t,r,a,s){let c=h=>new o.Color(...h.map(m=>m/255)).convertSRGBToLinear(),u={uPlasterCenter:{value:new o.Vector3(...n.center)},uPlasterLit:{value:c(n.lit_srgb)},uFrontLit:{value:c(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:c(n.shade_srgb)},uRearShade:{value:c(n.rear_shade_srgb)},uPlasterMedian:{value:c(n.source_median_srgb)},uWearBounds:{value:new o.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:c([127,128,110])},uPlasterSun:t,uPlasterLive:s,uLimeTile:fa.lime,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:sn.rect,uHwOpenSpan:sn.span,uHwOpenNo:sn.no,uHwOpenKind:sn.kind};e.onBeforeCompile=h=>{Object.assign(h.uniforms,u),h.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis)*(1.-smoothstep(22.,42.,1./gl_FragCoord.w)));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),h.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint; uniform vec3 uGableMedian; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+Ci+Bi+Fa+ud+ha+Ld+a.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+h.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${dd}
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
      ${Z3?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${zd.rear},${zd.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var ev={z:.958,top:4.55},tv={z:.99,top:4.538};function Fd({v:e,tri:o,grain:n}){let t=nr[0],r=(t.x[0]+t.x[1])/2,a=9794382,s=7096885,c=(d,A,l,p,g)=>{o(d,A,l,g),o(d,l,p,g)};function u(d,A,l,p,g,I,w,x,E,y,v=!1){let i=b=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,R])=>{let T=S*g/2,L=R*I/2,k=d(A+T,l+L,p+b);return k.uv=v?[L+l,T+A+b,.8]:[T+A,L+l+b,.8],k}),B=i(0),C=i(w);n(b=>b.uv),c(...C,x),c(...B.slice().reverse(),E);for(let b=0;b<4;b++){let S=(b+1)%4;c(B[b],B[S],C[S],C[b],b===2?y:E)}n(null)}function h(d,A){let l=-6.91+.558*A,p=4.218,g=.683*A,I=(B,C=0)=>{let b=.043-C;return[d(l-b,p+C,B),d(l+b,p+C,B),d(l+b,p+.144,B),d(l-b,p+.144,B)]},w=I(.01),x=I(.244),E=I(.25,.005);for(let B of[0,1,3]){let C=(B+1)%4;n(b=>[b.z+g,(B?b.y:b.x)+.59*g,.8]),c(w[B],w[C],x[C],x[B],s),c(x[B],x[C],E[C],E[B],a)}let y=.33*Math.sin(A*2.64);n(B=>{let C=B.x-r-l,b=C/.038+y;return[g+1.6*C,.37*g+.87*(B.y-p)-.016*b*b,.9]});let v=E[0],i=E[3];for(let B=1;B<=4;B++){let C=E[0].clone().lerp(E[1],B/4),b=E[3].clone().lerp(E[2],B/4);c(v,C,b,i,a),v=C,i=b}n(null)}function m(){let d=(A,l,p)=>e(r+A,l,t.hinge[1]+p);for(let A=0;A<23;A++)h(d,A);f(e,ev)}function f(d,{z:A,top:l}){let p=-5.355,g=0;for(;p<8.285;){let I=Math.min(.36+.13*(.5+.5*Math.sin(g*2.39)),8.285-p),w=l+.006*Math.sin(g*1.73),x=.004*Math.sin(g*3.1+.6);u(d,p+I/2,(w+l-.08)/2,A-.03+x,I+.001,w-l+.08,.03,[10324588,10982517,9732452][g%3],8219731,11574396),p+=I,g++}u(d,1.465,l-.041,A-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:m,rear:()=>f((d,A,l)=>e(2.93-d,A,-7.025-l),tv)}}function Hd(e){for(let o=0;o<e.count;o++){let n=e.getZ(o),t=e.getY(o),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;t>r&&t>4.3&&e.setY(o,r)}}var Pn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Na={v:.508,height:.056,run:.42};function Nd(e){let{position:o,uv:n}=e.attributes,t=e.index,r=new Set,a=new Set;for(let c=0;c<t.count;c+=3){let u=[t.getX(c),t.getX(c+1),t.getX(c+2)],h=u.every(m=>(o.getX(m)<-4.95||o.getX(m)>7.87)&&o.getY(m)>4.3&&n.getY(m)>.74&&n.getY(m)<.775);u.forEach(m=>(h?r:a).add(m))}let s=0;for(let c of r)if(!a.has(c)){let u=o.getX(c),h=o.getY(c),m=o.getZ(c),f=h+.8167*Math.abs(m+3.5125)-8.057,d=Math.min(1,Math.max(0,u<0?-4.98-u:u-7.91)/.4);n.setXY(c,m*Na.run,Na.v+Na.height*Math.min(1,Math.max(0,d>.9?.5+f*3.2:d*.5))),s++}return{count:s,shared:r.size-s}}function Gd(e){let{position:o,uv:n}=e.attributes,t=e.index,r=d=>{let A=o.getX(d),l=o.getY(d),p=o.getZ(d);return(A<Pn.x[0]||A>Pn.x[1])&&l>Pn.y[0]&&l<Pn.y[1]&&p>Pn.z[0]&&p<Pn.z[1]},a=d=>o.getX(d)>7.89&&o.getY(d)>.004&&o.getY(d)<.09&&o.getZ(d)>-5.85&&o.getZ(d)<-4.57,s=d=>o.getX(d)>7.88&&o.getX(d)<7.915&&o.getZ(d)>.705&&o.getZ(d)<.74&&o.getY(d)>3.9&&o.getY(d)<4.74,c=new Set,u=new Set,h=0,m=0;for(let d=0;d<t.count;d+=3){let A=[t.getX(d),t.getX(d+1),t.getX(d+2)];if(A.every(a)){for(let p=1;p<3;p++)t.setX(d+p,A[0]);h++}if(A.every(s)){for(let p=1;p<3;p++)t.setX(d+p,A[0]);m++}let l=A.every(r)?c:u;A.forEach(p=>l.add(p))}let f=0;for(let d of c)if(!u.has(d)){let A=o.getX(d),l=o.getY(d),p=o.getZ(d);n.setXY(d,(A+p)*Na.run,Na.v+Na.height*(l-Pn.y[0])/(Pn.y[1]-Pn.y[0])),f++}return{count:f,shared:c.size-f,planks:h,ribbons:m}}function Pd(e,o,n,t=[],r=!1){let a=(w,x,E)=>new e.Vector3(w,x,E),s=[],c=[],u=[],h=null;function m(w,x,E,y){let v=new e.Color(y);for(let i of[w,x,E])s.push(i.x,i.y,i.z),c.push(v.r,v.g,v.b),h?u.push(...h(i)):u.push(0,0,0)}function f(w,x,E,y){let v=x.clone().sub(w).normalize(),i=v.clone().cross(Math.abs(v.z)<.9?a(0,0,1):a(0,1,0)).normalize(),B=v.clone().cross(i),C=b=>i.clone().multiplyScalar(E*Math.cos(b*Math.PI/3)).addScaledVector(B,E*Math.sin(b*Math.PI/3));for(let b=0;b<6;b++){let S=C(b),R=C(b+1),T=w.clone().add(S),L=x.clone().add(S),k=w.clone().add(R),Q=x.clone().add(R);m(T,k,L,y),m(k,Q,L,y),m(x,L,Q,y)}}function d(w){let x=new e.BufferGeometry;x.setAttribute("position",new e.Float32BufferAttribute(s,3)),x.setAttribute("color",new e.Float32BufferAttribute(c,3)),x.computeVertexNormals(),x.computeBoundingBox(),x.computeBoundingSphere();let E=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});x.setAttribute("mill",new e.Float32BufferAttribute(u,3)),E.customProgramCacheKey=()=>"painted-sills",E.onBeforeCompile=v=>{v.uniforms.uTimber=rr(),v.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),v.fragmentShader=ar+`varying vec3 vMill;
`+v.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)},o(E);let y=new e.Mesh(x,E);return y.name=w,y.userData.doorHardware=!1,y.userData.houseWarp=!0,y.userData.keepPainted=!0,y.receiveShadow=!0,n.add(y),y}let A=w=>{let x=w.geometry.boundingBox;return x.max.x-x.min.x<x.max.z-x.min.z?"gable":x.min.z>-3.52?"front":"rear"},l=0;function p(w,x,E,{door:y,pair:v,wall:i,underEave:B,sunk:C=0}){let b=x/2,S=E/2,R=y?.092:.066,T=[4601385,11045210,7760717,11835493,5589042];function L(M,z,N,W,$,Y,re,U=T){let Z=$/2,te=Math.min(.011,Z*.42),se=[[-Z,Y],[-Z,re-te],[-Z+te,re],[Z-te,re],[Z,re-te],[Z,Y]],ee=++l*.381;function _(K){return se.map(([V,G])=>{let H=M?w(z+V,N+K,G):w(z+K,N+V,G);return H.boardUV=[K+ee,V+G*.46+ee*.37,1],H})}let F=_((M?-1:1)*W/2),j=_((M?1:-1)*W/2);h=K=>K.boardUV;for(let K=0;K<5;K++)m(F[K],F[K+1],j[K],U[K]),m(j[K],F[K+1],j[K+1],U[K]),K>0&&K<5&&(m(F[0],F[K],F[K+1],6047541),m(j[0],j[K],j[K+1],7559744));h=null}let k=[3615524,7821113,5325358,8874305,4272676],Q=b+(y?.006:-.025),D=2*(Q+R);for(let M of[-1,1]){let z=M*(Q+R/2);L(!0,z,0,E,R,-.028,.053-C),L(!0,M*(Q+.008),0,E,.016,.049,.067,k);for(let N of[S-.072,.082-S])f(w(z,N,.05),w(z,N,.058),.007,5193004)}if(B)i==="front"?(L(!1,0,S+.028,D,.056,-.026,.065),l+=2,L(!1,0,S+.064,D+.056,.022,.008,.094,k)):(l+=3,L(!1,0,S+.069,D+.104,.022,.008,.118,k));else{if(L(!1,0,S+.031,D,.062,-.026,.064),L(!1,0,S+.069,D+.044,.018,-.019,.077,k),L(!1,0,S+.095,D+.106,.034,-.025,y?.16:.108),v&&L(!0,0,0,E,.082,-.012,.063),y||v)return;L(!1,0,S+.117,D+.119,.013,.008,.116,k)}for(let M of[-S*.685,S*.67]){let z=Q-.011;f(w(z,M-.042,.071),w(z,M+.042,.071),.012,5784622),f(w(z,M+.028,.071),w(z,M+.043,.071),.013,12095838)}if(i==="front"){L(!1,0,-S-.026,D,.055,-.026,.053);return}L(!1,0,-S-.063,D-.071,.072,-.032,.054,k),L(!1,0,-S-.015,D+.102,.049,-.036,.157),L(!1,0,-S-.047,D+.067,.017,.021,.135,k);for(let M of[-1,1]){let z=M*(b-.053),N=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],W=re=>N.map(([U,Z])=>w(z+re*.025,U-S,Z)),$=W(-1),Y=W(1);for(let re=1;re<$.length;re++)m($[re-1],Y[re-1],$[re],5323305),m(Y[re],Y[re-1],$[re],6769974),re>1&&(m($[0],$[re-1],$[re],5654063),m(Y[0],Y[re-1],Y[re],8480330))}}let g=Fd({v:a,tri:m,grain:w=>{h=w}}),I={};for(let w of[...t].sort((x,E)=>A(x).localeCompare(A(E)))){let T=function(k,Q,D,M,z){let N=D*.5,W=[[-M,-.003],[-M,z-.005],[-M*.65,z],[M*.65,z],[M,z-.005],[M,-.003]],$=W.map(([U,Z])=>k?R(Q+U,-N,Z):R(-N,Q+U,Z)),Y=W.map(([U,Z])=>k?R(Q+U,N,Z):R(N,Q+U,Z)),re=k?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let U=0;U<5;U++)m($[U],$[U+1],Y[U],re[U]),m(Y[U],$[U+1],Y[U+1],re[U])},x=A(w),E=I[x]??={start:s.length/3,count:0};if(!E.count&&r&&x!=="gable"){x==="front"?g.porch():g.rear();let k=nr[x==="front"?0:1];p((Q,D,M)=>a((k.x[0]+k.x[1])/2+k.side*Q,(k.y[0]+k.y[1])/2+D,k.hinge[1]+k.side*M),k.x[1]-k.x[0],k.y[1]-k.y[0],{door:!0,sunk:x==="rear"?.035:0})}let y=w.geometry.boundingBox,v=y.getCenter(a()),i=y.getSize(a()),B=i.z>i.x,C=B?a(Math.sign(v.x-1.47),0,0):a(0,0,Math.sign(v.z+3.52)),b=a(0,1,0).cross(C),S=Math.max(i.x,i.z),R=(k,Q,D)=>v.clone().addScaledVector(b,k).addScaledVector(C,D).setY(v.y+Q);f(R(-.038,.005,.036),R(.022,.005,.036),.009,6705206),f(R(.018,.005,.036),R(.03,.028,.04),.01,11962696),T(!0,0,.94*i.y,.016*S,.026),T(!1,0,.91*S,.009*i.y,.02);for(let k of[-1,1])T(!0,k*.452*S,.94*i.y,.012*S,.022),T(!1,k*.462*i.y,.92*S,.008*i.y,.023);x==="rear"&&v.y<2.4&&v.x>3?v.x<4.666&&p((k,Q,D)=>R(k-S*.5,Q,D),2*S,i.y,{pair:!0}):p(R,S,i.y,{wall:x,underEave:!B&&v.y>2.4}),E.count=s.length/3-E.start}s.length&&(d("window_beads").userData.sashRanges=I)}var{sin:cn,cos:Pr,PI:Bn,min:Ga,max:n0,hypot:Od}=Math,ol=2*Bn,qd=100,Vd=200,ov={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},st=ov,nl={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},Kd=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function Yd(e,o){let[n,t]=Kd(o),r=(h,m,f)=>[o.x[0]+h,o.y[0]+m,o.hinge[1]+o.side*f],a=[],s=e.count;e.shift=h=>{let m=r(...h);return a.push(m),m};function c(h,m){let f=e.index.length,d=r(...h);m();let A=0;for(let l=f;l<e.index.length;l+=3){let[p,g,I]=[0,1,2].map(w=>a[e.index[l+w]-s].map((x,E)=>x-d[E]));A+=p[0]*(g[1]*I[2]-g[2]*I[1])+p[1]*(g[2]*I[0]-g[0]*I[2])+p[2]*(g[0]*I[1]-g[1]*I[0])}if(A<0)for(let l=f;l<e.index.length;l+=3){let p=e.index[l+1];e.index[l+1]=e.index[l+2],e.index[l+2]=p}}function u(h,[m,f],d,A,{r:l=.005,id:p=1,kind:g=st.wood,edges:I=[g,g],rows:w=4,dip:x=0,ends:E=!0}={}){let y=(d[0]+d[1])/2,v=(d[1]-d[0])/2,i=(m+f)/2,B=(L,k)=>x&&k>y?x*n0(0,1-((L-i)/(.4*(f-m)))**2)**2:0,C=(L,k,Q)=>{let D=k-B(L,k);return h==="y"?[k,L,Q]:[L,D,Q]},b=l>0,S=b?[[[d[0]+l,A[1]],[d[1]-l,A[1]],g],[[d[1]-l,A[1]],[d[1],A[1]-l],st.arris],[[d[1],A[1]-l],[d[1],A[0]+l],I[1]],[[d[1],A[0]+l],[d[1]-l,A[0]],st.arris],[[d[1]-l,A[0]],[d[0]+l,A[0]],g],[[d[0]+l,A[0]],[d[0],A[0]+l],st.arris],[[d[0],A[0]+l],[d[0],A[1]-l],I[0]],[[d[0],A[1]-l],[d[0]+l,A[1]],st.arris]]:[[[d[0],A[1]],[d[1],A[1]],g],[[d[1],A[1]],[d[1],A[0]],I[1]],[[d[1],A[0]],[d[0],A[0]],g],[[d[0],A[0]],[d[0],A[1]],I[0]]],R=([L,k])=>[Ga(d[1]-l,n0(d[0]+l,L)),Ga(A[1]-l,n0(A[0]+l,k))],T=b?[[m,m+l,1,0],[m+l,f-l,w],[f-l,f,1,1]]:[[m,f,w]];e.id=p,c(C(i,y,(A[0]+A[1])/2),()=>{for(let[L,k,Q]of S)for(let[D,M,z,N]of T)e.net(z,1,(W,$)=>{let Y=[L[0]+(k[0]-L[0])*W,L[1]+(k[1]-L[1])*W],re=D+(M-D)*$;(N===0&&$===0||N===1&&$===1)&&(Y=R(Y)),e.put(C(re,...Y),re-i,Y[0]-y,N===void 0?Q:st.arris)});if(E)for(let L of[m,f])e.net(1,1,(k,Q)=>e.put(C(L,d[0]+l+k*2*(v-l),A[0]+l+Q*(A[1]-A[0]-2*l)),k*2*v,Q*(A[1]-A[0]),st.end));if(E){let L=e.index.length;for(let k=L-6;k<L;k+=3){let Q=e.index[k+1];e.index[k+1]=e.index[k+2],e.index[k+2]=Q}}})}return{W:n,H:t,at:r,solid:c,stock:u}}function Wd(e,o,n){let{a:t,y:r,w:a,tall:s}=e,c=a+n;if(!s)return Array.from({length:o+1},(m,f)=>[t+c*Pr(f/o*ol),r+c*cn(f/o*ol)]);let u=Array.from({length:o-5},(m,f)=>[t+c*Pr(f/(o-6)*Bn),r+.04+c*cn(f/(o-6)*Bn)]),h=r-s-n;return[...u,u.at(-1),[t-c,h],[t-c,h],[t+c,h],[t+c,h],u[0]]}function nv(e,o,n){let t=nl[o.id],{W:r,H:a,solid:s,stock:c}=Yd(e,o),u=-ic,h=0;t.planks.forEach((g,I)=>{let w=I===t.planks.length-1,x=w?r:h+g,E=.0011*cn(I*2.4+1);c("y",[.004,a],[h,x],[u-E,E],{r:n?.0058:0,id:I+1,edges:[I?st.dark:st.wood,w?st.wood:st.dark],rows:4}),h=x});for(let[g,I]of t.straps.entries()){c("a",[.046,r-.046],[I-t.ledge,I+t.ledge],[u-.03,u+.001],{r:n?.009:0,id:8+g,rows:4});let w=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],x=n?w:w.filter((E,y)=>[0,1,4,6,9,11,13].includes(y));if(e.id=20+g,s([.11,I,-.002],()=>{for(let E=0;E<(n?4:1);E++)e.net(x.length-1,1,(y,v,i,B)=>{let[C,b]=x[B],S=Ga(.0042,b*.45),R=.0062-.0016*C/.23,T=n?[[-b,-.002],[-b+S,R],[0,R+(C>.176?.0036:.0012)],[b-S,R],[b,-.002]][E+i]:[i?b:-b,.005];e.put([C,I+T[0],T[1]],C,T[0],st.iron)})}),s([0,I,0],()=>e.turned([0,I,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],st.iron,n?8:5)),n)for(let E of[.046,.118])s([E,I,.004],()=>e.turned([E,I,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],st.iron,7));if(n)for(let E=0;E<5;E++){let y=.105+E*(r-.21)/4;s([y,I,u-.029],()=>e.turned([y,I,u-.029],[0,0,-1],[[0,.008],[.0046,0]],st.iron,6))}}let{light:m}=t,f=n?m.tall?30:28:14;for(let[g,I]of[[.001,1],[u-.001,-1]]){e.id=30+I;let w=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],x=0,E=w.map(([B])=>Wd(m,f,B));s([m.a,m.y,g],()=>e.net(w.length-1,E[0].length-1,(B,C,b,S)=>{b||(x=S?x+Od(w[S][0]-w[S-1][0],w[S][1]-w[S-1][1]):0),e.put([...E[S][b],g+I*w[S][1]],B*(m.tall?1.05:.75),x,st.turned)}));let y=Wd(m,f,.001),v=g+I*.003;s([m.a,m.y,g-I*.02],()=>{let B=e.put([m.a,m.y,v],0,0,st.pane),C=y.map(([b,S])=>e.put([b,S,v],b-m.a,S-m.y,st.pane));for(let b=1;b<C.length;b++)e.index.push(B,C[b-1],C[b])});let i=(B,C,b)=>c(B,C,[b-.0055,b+.0055],I>0?[v-.002,v+.0105]:[v-.0105,v+.002],{r:n?.003:0,id:40,kind:st.turned,rows:1,ends:!1});m.tall?(i("y",[m.y-m.tall,m.y+.04+m.w],m.a),i("a",[m.a-m.w,m.a+m.w],m.y+.012)):(i("y",[m.y-m.w,m.y+m.w],m.a),i("a",[m.a-m.w,m.a+m.w],m.y))}let[d,A]=t.hand;for(let[g,I]of[[.001,1],[u-.001,-1]]){e.id=50;let w=(x,E)=>1+(E<.45?(t.ring?.115:.05)*Pr((t.ring?4:6)*x):0);if(s([d,A,g],()=>e.turned([d,A,g],[0,0,I],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],st.iron,n?20:8,w)),n){let x=A-.118;s([d,x,g],()=>e.turned([d,x,g],[0,0,I],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],st.iron,18,E=>1/Od(Pr(E)/.62,cn(E)/1.25)*1)),s([d,x,g],()=>e.turned([d,x+.006,g+I*.0046],[0,0,I],[[0,.0058],[2e-4,0]],st.dark,10)),s([d,x,g],()=>e.net(1,1,(E,y)=>e.put([d+(E-.5)*(.004+.004*(1-y)),x-.013+y*.018,g+I*.0048],0,0,st.dark)))}if(e.id=50+qd,s([d,A,g+I*.019],()=>e.turned([d,A,g+I*.019],[0,0,I],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],st.iron,n?12:6)),t.ring){let E=n?20:10,y=Array.from({length:E+1},(v,i)=>{let B=i/E*ol+Bn/2;return[d+.046*Pr(B),A-.046+.006+.046*cn(B),g+I*(.03-.012*(1-cn(B)))]});s([d,A-.046,g+I*.03],()=>e.cord(y,v=>.0056+.0026*cn(Bn*v)**4,st.iron,n?6:4,null,[0,0,1]))}else{let x=n?15:6,E=Array.from({length:x+1},(y,v)=>{let i=v/x,B=n0(0,i-.8)/.2;return[d-.15*Ga(i/.8,1)-.013*cn(B*Bn*.9),A+.01*cn(i*Bn)-.005*i-.016*(1-Pr(B*Bn*.9)),g+I*(.034+.01*cn(Ga(1,i*2.2)*Bn/2))]});s([d-.07,A,g+I*.04],()=>e.cord(E,y=>y<.001||y>.999?4e-4:.0118-.0052*y+.0022*cn(Bn*Ga(1,y/.8))**2,st.iron,n?8:5,y=>1+.16*Pr(2*y),[0,0,1]))}}let l=u-.003,p=A+.064;if(c("a",[r-.315,r-.031],[p-.0085,p+.0085],[l-.0085,l],{r:n?.0022:0,id:60+Vd,kind:st.iron,rows:2}),e.id=61,n){s([r-.315,p,u],()=>e.turned([r-.305,p,u],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],st.iron,12));let g=r-.165;s([g,p+.012,u-.008],()=>e.cord([[g,p-.024,u+.002],[g,p-.024,u-.012],[g,p-.016,u-.0185],[g,p+.032,u-.0185],[g,p+.04,u-.012],[g,p+.04,u+.002]],.0048,st.iron,6,null,[1,0,0]))}}function rv(e,o,n){let t=nl[o.id],{W:r,solid:a,stock:s}=Yd(e,o),c=-ic,u=t.hand[1]+.064;s("a",[-.055,r+.055],[-.052,-.0015],[-.118,o.side>0?.03:.034],{r:n?.008:.004,id:70,kind:st.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,s("y",[u-.038,u+.034],[r-.0275,r-.024],[c-.036,c-.004],{r:.001,id:71,kind:st.iron,rows:1}),s("y",[u-.02,u-.009],[r-.04,r-.026],[c-.03,c-.003],{r:.002,id:71,kind:st.iron,rows:1}),a([r-.038,u,c-.016],()=>e.cord([[r-.036,u-.014,c-.016],[r-.043,u-.008,c-.016],[r-.046,u+.006,c-.016]],m=>.0045-.0015*m,st.iron,5,null,[0,0,1])));let h=uc[o.id];e.shift=m=>m,i1(e,h,o.side,n)}function Jd(e,o,n){let t=Aa();o(t,e,!0);let r=t.index.length;o(t,e,!1);let a=t.geometry(),s=a.index.array,c=new Qe(s.slice(0,r),1),u=new Qe(s.slice(r),1);return a.setIndex(c),a.computeBoundingBox(),a.computeBoundingSphere(),{geometry:a,lod:{near:c,far:null,on:"near",fine:[{error:n,index:u}]}}}var av=e=>Jd(e,nv,.006),sv=e=>Jd(e,rv,.006),iv=`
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
${c1}

vec3 doorPaint(vec3 p,vec4 m,vec3 n,vec3 e,float px,out float shine,out float lit){
  float kind=m.z, id=m.w, outer=smoothstep(-.044,-.010,p.z), fine=1.-smoothstep(.0012,.0060,px); shine=0.; lit=0.;
  if(kind>2.5&&kind<3.5||kind>8.5&&kind<9.5){
    float beat=drNoise(p.xy*140.+p.z*90.), warm=drNoise(p.xy*23.+p.z*17.+id);
    shine=.55+.5*beat*fine;
    if(kind>8.5){ shine=.8; return mix(mix(vec3(.225,.110,.052),vec3(.330,.168,.080),warm),vec3(.170,.215,.165),.55*smoothstep(.52,.80,drNoise(p.xy*31.+p.z*44.))*smoothstep(-.2,.7,n.y)); }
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

`;function Ud(e,o,n,t){let r=nl[e.id],[a,s]=Kd(e),c=uc[e.id],u=(A,l,p,g)=>({value:new Lt(A,l,p,g)}),h=new Rt({name:n?"door "+e.id+" still":e.paint}),m={uDoorAt:u(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Me(a,s)},uDoorLight:u(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:u(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new Me(...r.straps)},uDoorPale:{value:new X(...r.pale)},uDoorDeep:{value:new X(...r.deep)},uDoorLamp:{value:new X(c.x,c.y,c.z)},uDoorMoves:t};h.onBeforeCompile=A=>{Object.assign(A.uniforms,m),A.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+A.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${qd}.?0.:own<${Vd}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),A.fragmentShader=ha+iv+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},h.customProgramCacheKey=()=>"the doors",o(h);let f=h.onBeforeCompile,d=h.customProgramCacheKey.bind(h);return h.onBeforeCompile=(A,l)=>{f(A,l),A.fragmentShader=A.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},h.customProgramCacheKey=()=>d()+"-doors",h}function jd(e,o,n,t){let r={value:new X},a=av(o),s=sv(o);e.geometry.dispose(),e.geometry=a.geometry,e.material=Ud(o,n,!1,r);let c=new He(s.geometry,Ud(o,n,!0,r));c.name="IQ_door_"+o.id;for(let[u,h]of[[e,a.lod],[c,s.lod]])Object.assign(u.userData,{lod:h,houseWarp:!0,keepPainted:!0,basic:u.material,doorMoves:r.value,doorHardware:u!==e}),u.receiveShadow=!0;return e.userData.beside=c,t.add(c),[e,c]}var{sin:Ls,cos:r0,PI:rl,max:Xd,sqrt:cv}=Math,zs=2*rl;function Zd(e){let o=[],n=e()*zs,t=(a,s,c)=>{let u=cv(1-s*s);o.push([u*r0(a),s,u*Ls(a),c])};t(n,.93+.06*e(),.7+.14*e());let r=6+Math.floor(e()*2.99);for(let a=0;a<r;a++)t(n+(a+.7*(e()-.5))/r*zs,-.04+.3*e(),.76+.22*e());for(let a=0;a<4;a++)t(n+.6+(a+.8*(e()-.5))/4*zs,.46+.26*e(),.78+.13*e());for(let a=0;a<5;a++)t(e()*zs,.05+.8*e(),.9+.06*e());return o}function lv(e,o,n,t,r=20){let a=0,s=0,c=0;for(let[u,h,m,f]of e){let d=Xd(0,(u*o+h*n+m*t)/f);a+=d**r,d>s?(c=s,s=d):d>c&&(c=d)}return[a**(-1/r),Xd(0,1-(s-c)/s/.1)]}var $d=-.42;function eh(e,o,n,t,r,a){let s=(h,m,f)=>{let d=r0(m)*r0(h),A=Ls(m),l=r0(m)*Ls(h),[p,g]=lv(e,d,A,l),I=1+.012*Ls(9*d+5*A+e[0][3]*40)*Ls(7*l-8*A+e[1][3]*50);r(d*p*I,A*p*I,l*p*I,g,f)};for(let h=0;h<n;h++)for(let m=0;m<o;m++)s((m+h%2*.5)/o*zs,$d+(rl/2-$d)*h/n,h);s(0,rl/2,n);for(let h=0;h+1<n;h++)for(let m=0;m<o;m++){let f=(m+1)%o,d=t+h*o;h%2?a.push(d+m,d+o+m,d+o+f,d+m,d+o+f,d+f):a.push(d+m,d+o+m,d+f,d+f,d+o+m,d+o+f)}let c=t+(n-1)*o,u=t+n*o;for(let h=0;h<o;h++)a.push(c+h,u,c+(h+1)%o)}var th=`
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
`;var{sin:al,cos:sl,PI:Av,hypot:il,abs:cl}=Math,_s=2*Av,gr=[10,-1],Pa={near:320,far:520,last:46,big:92},fv=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],oh=9;function uv(e,o){if(fv.some(([r,a,s])=>il(e-r,o-a)<s))return 0;let n=e-Ct.centre[0],t=o-Ct.centre[1];return cl(n*Ct.axis[0]+t*Ct.axis[1])<3.4&&cl(t*Ct.axis[0]-n*Ct.axis[1])<.95?0:1}function nh(e,o,n=()=>!1,t=!1,r=null){let a=7610,s=()=>{a=a+1831565813|0;let v=Math.imul(a^a>>>15,1|a);return v=v+Math.imul(v^v>>>7,61|v)^v,((v^v>>>14)>>>0)/4294967296},c=[],u=[],h=[],m=[],f=[],d=[],A=(v,i)=>{let B=e(v,i);return B??null},l=0,p=0;function g(v,i,B,C,b=.72,S=!1){let R=A(v,i),T=s()*.3,L=.62+.28*s(),k=.56+.34*s(),Q=(l*.618034+.21)%1,D=Zd(s);if(R===null||R<o-.34||R>o+.3||n(v,i,B)||!uv(v,i)||d.some(([U,Z,te])=>il(v-U,i-Z)<b*(B+te)))return!1;if(d.push([v,i,B]),S)return l++,!0;let M=B>.115,z=B>.06,N=M?t?20:34:z?t?12:22:t?8:12,W=M?t?8:13:z?t?5:8:t?3:5,$=sl(C),Y=al(C),re=c.length/3;return eh(D,N,W,re,(U,Z,te,se)=>{let ee=B*U,_=B*L*te,F=v+$*ee-Y*_,j=i+Y*ee+$*_,K=R-.1*B+B*k*(Z+T*U*.5);c.push(F,K,j),u.push(B),h.push(Q,se),m.push(K-(A(F,j)??R))},f),l++,M&&p++,!0}let I=v=>{let i=sl(v),B=al(v),C=12,b=12;for(;b<60;){let S=A(gr[0]+i*b,gr[1]+B*b);if(S===null||S<o)break;C=b,b+=.4}if(b>=60)return null;for(let S=0;S<9;S++){let R=(C+b)/2,T=A(gr[0]+i*R,gr[1]+B*R);T!==null&&T>=o?C=R:b=R}return[gr[0]+i*C,gr[1]+B*C]},w=r?[-1,1].map(v=>Math.atan2(r.z+v*3.1-gr[1],r.x+1.4-gr[0])):[],x=v=>w.slice(0,2).some(i=>cl(Math.atan2(al(v-i),sl(v-i)))<.26);for(let v=0;v<oh;v++){let i=(v+.5+.62*(s()-.5))/oh*_s;(!r||!x(i))&&w.push(i)}for(let v of w){let i=I(v),B=I(v+.015);if(!i||!B)continue;let C=il(B[0]-i[0],B[1]-i[1])||1,b=[(B[0]-i[0])/C,(B[1]-i[1])/C],S=[b[1],-b[0]],R=Math.atan2(b[1],b[0]),T=(Q,D)=>[i[0]+b[0]*Q+S[0]*D,i[1]+b[1]*Q+S[1]*D],L=.19+.09*s(),k=s()<.5?-1:1;if(g(...T(0,.1+.22*s()),L,R+.8*(s()-.5))){g(...T(k*L*(1.1+.3*s()),.04+.22*s()),L*(.62+.22*s()),R+1.4*(s()-.5)),g(...T(-k*L*(1.05+.4*s()),.2+.22*s()),L*(.4+.2*s()),s()*_s),s()<.75&&g(...T(k*L*(1.9+.8*s()),.1+.4*s()),L*(.38+.22*s()),s()*_s),s()<.6&&g(...T(-k*L*(2.6+1.6*s()),.28+.5*s()),L*(.45+.25*s()),s()*_s);for(let Q=0;Q<9;Q++){let D=(s()+s()+s()-1.5)*1.5;g(...T(D,.02+.6*s()),.022+.042*s()*s()+.012*s(),s()*_s,.9,t&&Q%2>0)}}}let E=new ct;for(let[v,i,B]of[["position",c,3],["girth",u,1],["worn",h,2],["foot",m,1]])E.setAttribute(v,new $e(i,B));E.setIndex(f),E.computeVertexNormals();let y=new He(E,new Rt);return y.name="shore_stones",y.userData.stones=l,y.userData.boulders=p,y.userData.lain=d,dv(y.material,o),y}function dv(e,o){e.customProgramCacheKey=()=>"crag-v795",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(Pa.far/Pa.last).toFixed(2)}, ${(Pa.far/Pa.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Pa.near}., ${Pa.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+o1+th+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), .62)), vCrag.xyz, vCragAt.y - (${o.toFixed(4)}), vCrag.w);`)}}function rh(e,o){let n=e.index,t=e.attributes.position;if(!n)return 0;let r=new Map,a=[],s=new Int32Array(t.count);for(let x=0;x<t.count;x++){let E=[t.getX(x),t.getY(x),t.getZ(x)],y=E.map(v=>Math.round(v*1e4)).join();r.has(y)||(r.set(y,a.length),a.push(E)),s[x]=r.get(y)}let c=a.length,u=(x,E)=>x<E?x*c+E:E*c+x,h=new Map;for(let x=0;x<n.count;x+=3)for(let E=0;E<3;E++){let y=s[n.getX(x+E)],v=s[n.getX(x+(E+1)%3)];y!==v&&h.set(u(y,v),(h.get(u(y,v))||0)+1)}let m=[...h].filter(([,x])=>x===1).map(([x])=>[Math.floor(x/c),x%c]),f=[...new Set(m.flat())],d=new Map;for(let[x,E]of m){let y=a[x],v=a[E].map((C,b)=>C-y[b]),i=Math.hypot(...v);if(i<2*.004)continue;let B=[];for(let C of f){let b=[a[C][0]-y[0],a[C][1]-y[1],a[C][2]-y[2]],S=(b[0]*v[0]+b[1]*v[1]+b[2]*v[2])/i/i;S*i<.004||(1-S)*i<.004||Math.hypot(b[0]-S*v[0],b[1]-S*v[1],b[2]-S*v[2])<.001&&B.push(C)}B.length&&d.set(u(x,E),B)}if(!d.size)return 0;let A=[],l=[...s],p=[],g=x=>a[l[x]],I=x=>{for(let E=0;E<3;E++){let y=x[E],v=x[(E+1)%3],i=x[(E+2)%3],B=g(y),C=g(v),b=d.get(u(l[y],l[v]))||d.get(x.cut?.[E]);if(!b)continue;let S=C.map((W,$)=>W-B[$]),R=S[0]**2+S[1]**2+S[2]**2,T=W=>((a[W][0]-B[0])*S[0]+(a[W][1]-B[1])*S[1]+(a[W][2]-B[2])*S[2])/R,L=b.map(W=>[T(W),W]).filter(([W])=>W>1e-4&&W<1-1e-4).sort((W,$)=>W[0]-$[0]);if(!L.length)continue;let[k,Q]=L[L.length>>1],D=t.count+A.length,M=x.cut?.[E]??u(l[y],l[v]);A.push([y,v,k]),l.push(Q);let z=[y,D,i],N=[D,v,i];z.cut=[M,void 0,x.cut?.[(E+2)%3]],N.cut=[M,x.cut?.[(E+1)%3],void 0],I(z),I(N);return}p.push(x[0],x[1],x[2])};for(let x=0;x<n.count;x+=3)I([n.getX(x),n.getX(x+1),n.getX(x+2)]);let w=t.count+A.length;for(let[x,E]of Object.entries(e.attributes)){let y=E.itemSize,v=new o(new E.array.constructor(w*y),y,E.normalized);for(let i=0;i<t.count;i++)for(let B=0;B<y;B++)v.setComponent(i,B,E.getComponent(i,B));A.forEach(([i,B,C],b)=>{let S=t.count+b;for(let R=0;R<y;R++)v.setComponent(S,R,x==="position"?a[l[S]][R]:v.getComponent(i,R)*(1-C)+v.getComponent(B,R)*C)}),e.setAttribute(x,v)}return e.setIndex(new o(new(w>65535?Uint32Array:Uint16Array)(p),1)),A.length}function ah(e){let o=e.index,n=e.attributes.position;if(!o)return 0;let t=new Map,r=Int32Array.from({length:n.count},(m,f)=>f),a=m=>{for(;r[m]!==m;)m=r[m]=r[r[m]];return m};for(let m=0;m<n.count;m++){let f=[n.getX(m),n.getY(m),n.getZ(m)].map(d=>Math.round(d*1e3)).join();t.has(f)?r[a(m)]=a(t.get(f)):t.set(f,m)}for(let m=0;m<o.count;m+=3){let f=a(o.getX(m));r[a(o.getX(m+1))]=f,r[a(o.getX(m+2))]=f}let s=new Map;for(let m=0;m<o.count;m+=3){let f=a(o.getX(m)),d=s.get(f)||s.set(f,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(f);d.n++;for(let A=0;A<3;A++){let l=o.getX(m+A);[n.getX(l),n.getY(l),n.getZ(l)].forEach((p,g)=>{d.lo[g]=Math.min(d.lo[g],p),d.hi[g]=Math.max(d.hi[g],p)})}}let c=m=>{let f=s.get(m),[d,A,l]=f.hi.map((p,g)=>p-f.lo[g]);return f.n<=24&&d<.4&&l<.4&&d>.1&&l>.1&&A>4},u=[];for(let m=0;m<o.count;m+=3)c(a(o.getX(m)))||u.push(o.getX(m),o.getX(m+1),o.getX(m+2));let h=(o.count-u.length)/3;return h&&e.setIndex(new o.constructor(new o.array.constructor(u),1)),h}var sh={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var ll={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var a0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var vr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var de={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var s0=new URLSearchParams(location.search).has("embed")&&window.parent!==window,ih=[],ch=e=>{ih.push(e)},Xt=e=>{for(let o of ih)o(e);s0&&window.parent.postMessage({isola:"v1",...e},location.origin)},xv={opening:!1};function lh(e,o,n){return new Promise(t=>{let r=null,a=!1,s=()=>{clearTimeout(c),removeEventListener("message",u),t(r)},c=setTimeout(()=>{a||s()},2500);function u(h){h.origin!==location.origin||!h.data||(h.data.isola==="ack"?(a=!0,xv.opening=!!h.data.opening):h.data.isola==="go"&&(h.data.world instanceof Blob&&(r=h.data.world),s()))}addEventListener("message",u),Xt({type:"hello",glb:e,build:o,bytes:n})})}function Ah(e){let o=e.geometry,{position:n,uv:t}=o.attributes;if(t?.count!==288||n.count!==t.count)return null;let r=Array.from({length:32},()=>new X),a=new Uint8Array(32),s=new X,c=new Qe(new Float32Array(t.count*3),3);for(let l=0;l<t.count;l++){let p=Math.round(31*t.getX(l));if(p<0||p>31)return null;t.getY(l)<.99&&(r[p].add(s.fromBufferAttribute(n,l).applyMatrix4(e.matrixWorld)),a[p]++)}if(a.some(l=>l!==8))return null;let u=new X(.006,0,.06),h=new Float32Array(32),m=new X,f=0,d=0,A=0;for(let l=0;l<r.length;l++){let p=Math.max(0,(l-2)/29),g=4*p*(1-p);r[l].multiplyScalar(1/a[l]).addScaledVector(u,ko.smoothstep(p,.9,1)),l&&(s.subVectors(r[l],r[l-1]),h[l]=h[l-1]+s.length(),s.normalize(),m.addScaledVector(s,p-d),f+=s.y*(g-A)),d=p,A=g}if(Math.abs(f)<.01)return null;for(let l=0;l<t.count;l++){let p=Math.round(31*t.getX(l));c.setXYZ(l,Math.max(0,(p-2)/29),h[p],t.getY(l))}return o.setAttribute("cord",c),{eye:r[2],sag:m.divideScalar(f),tie:u}}var fh=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,uh=`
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
`;var{sin:Oa,cos:i0,PI:Fs,abs:qo,min:$t,max:Dt,hypot:Hs,floor:fl,sign:yv}=Math,pt=(e,o,n)=>new X(e,o,n),dh={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},wv=1,Ev=2,hh=3,Bv=4,mh=5,Iv=6,ph=7,gh=8,vh=9,xh=10,bv=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Cv={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Wa=e=>e<=0?0:e>=12?13:e+.5,Sv=[-1,...Array.from({length:11},(e,o)=>(o-5)*.19),1],yh=(e,o,n,t,r)=>o+.5*r*(n-e+r*(2*e-5*o+4*n-t+r*(3*(o-n)+t-e))),Gs=(e,o)=>{if(e<0){let t=Gs(0,o),r=Gs(1,o);return t.map((a,s)=>2*a-r[s])}if(e>12){let t=Gs(12,o),r=Gs(11,o);return t.map((a,s)=>2*a-r[s])}if(e===0||e===12){let t=Cv[e?1:-1][o];return[t[0],.0175,t[1]]}let n=bv[qo(e-6)][o];return[Sv[e],n[0],n[1]]},Mv=Array.from({length:7},(e,o)=>Array.from({length:15},(n,t)=>Gs(t-1,o))),ln=(e,o)=>{let n=$t(12.99999,Dt(0,o*13)),t=$t(11,Dt(0,n<1.5?0:fl(n-.5))),r=Wa(t),a=Wa(t+1),s=a-r,c=(n-r)/s,u=Mv[e],h=(m,f)=>{let d=m?Wa(m)-Wa(m-1):1.5,A=m<12?Wa(m+1)-Wa(m):1.5,l=(u[m+1][f]-u[m][f])/d,p=(u[m+2][f]-u[m+1][f])/A;return(l*A+p*d)/(d+A)};return[0,1,2].map(m=>{let f=u[t+1][m],d=u[t+2][m],A=h(t,m)*s,l=h(t+1,m)*s,p=c*c,g=p*c;return(2*g-3*p+1)*f+(g-2*p+c)*A+(3*p-2*g)*d+(g-p)*l})},Qv=(e,o)=>e<0?ln(0,o).map((n,t)=>2*n-ln(1,o)[t]):e>6?ln(6,o).map((n,t)=>2*n-ln(5,o)[t]):ln(e,o),On=(e,o)=>{let n=$t(5,fl(o)),t=o-n,r=[-1,0,1,2].map(a=>Qv(n+a,e));return[0,1,2].map(a=>yh(r[0][a],r[1][a],r[2][a],r[3][a],t))},Ps=(e,o)=>{let t=On(Dt(0,e-.004),o),r=On($t(1,e+.004),o),a=On(e,Dt(0,o-.05)),s=On(e,$t(6,o+.05)),c=pt(r[0]-t[0],r[2]-t[2],r[1]-t[1]);return pt(s[0]-a[0],s[2]-a[2],s[1]-a[1]).cross(c).normalize().multiplyScalar(-1)},Al=e=>{let o=0,n=1;for(let t=0;t<24;t++){let r=(o+n)/2;ln(4,r)[0]<e?o=r:n=r}return(o+n)/2},Or=.027,c0=(e,o,n=Or)=>{let t=On(e,o),r=Ps(e,o);return pt(t[0]-r.x*n,t[2]-r.y*n,Dt(.004,t[1]-r.z*n))},Ns=e=>{let o=0,n=1;for(let t=0;t<24;t++){let r=(o+n)/2;ln(6,r)[0]<e?o=r:n=r}return ln(6,(o+n)/2)},Mo={x:.48,w:.05,y:.058,t:.0175};function wh(e=!1){let{put:o,index:n,mesh:t}=ua(pt(1,1,1),e,900),[r,a]=dh.c,[s,c]=dh.axis,u=(w,x)=>x?pt(w.x*s-w.z*c,w.y,w.x*c+w.z*s):pt(r+w.x*s-w.z*c,.02+w.y,a+w.x*c+w.z*s),h=(w,x,E,y,v)=>v?n.push(w,E,x,w,y,E):n.push(w,x,E,w,E,y),m=(w,x)=>w*20+x,f=(w,x,E=0)=>{let y=Dt(0,$t(1,(Ns(Dt(-1.2,$t(1.2,w)))[2]-x)/.2)),v=x<Mo.y-.01?.3*Dt(0,1-Dt(0,qo(qo(w)-Mo.x)-Mo.w)/.07):0,i=.26*Dt(0,$t(1,(qo(w)-.8)/.25));return Dt(.25,1-.38*y-v-i*(.4+.6*y))},d=e?26:46,A=.0062;for(let w of[1,-1])for(let x=0;x<6;x++)for(let E of[0,1]){let y=e?[0,.5,1]:[0,.33,.67,1],v=[],i=E?[...y.map(B=>[B,-Or-A*.8*(1-B),0]),[1,-Or-A*.8,1]]:[[0,-.001,1],[0,A-.0014,1],...y.map(B=>[B+(B?0:.02),A*(1-B),0])];for(let[B,C,b]of i){let S=[];for(let R=0;R<=d;R++){let T=R/d,L=T,k=$t(6,x+B),Q=On(L,k),D=Ps(L,k),M=$t(1,$t(L,1-L)*14),z=E?C:C*M,N=pt(Q[0]+D.x*z,Q[2]+D.y*z,Dt(E?.003:0,Q[1]+D.z*z)),W=pt(0,1,0).addScaledVector(D,-D.y).normalize(),$=E?b?W.clone():D.clone().multiplyScalar(-1):b?W.clone().multiplyScalar(-1).addScaledVector(D,.35):D.clone();$.normalize(),N.z*=w,$.z*=w;let Y=Q[0],re=(B-.5)*2,U=Hs(...ln(x+1,L).map((Z,te)=>Z-ln(x,L)[te]))/2;S.push(o(u(N),u($,1),[Y,re*U,b?1:0,m(E?Ev:wv,x+(w<0?6:0))],[U,1,1.2,E?f(Y,Q[2])*(b?.62:1):b?.5:1]))}v.push(S)}for(let B=0;B+1<v.length;B++){if(!E&&B===1)continue;let C=E&&B===v.length-2?w>0:w>0!=!!E;for(let b=0;b<d;b++)h(v[B][b],v[B+1][b],v[B+1][b+1],v[B][b+1],C)}}function l(w,x,E,y,v,{r:i=.004,caps:B=[1,1],shade:C=()=>1,h:b=null}={}){let S=e?1:2,R=4*(S+1),T=[],L=[];for(let N=0;N<=x;N++)L.push(E(N/x));let k=0,Q=L.map(([N,W],$)=>{let Y=L[Dt(0,$-1)][0],re=L[$t(x,$+1)][0],U=re.clone().sub(Y).normalize(),Z=W.clone().addScaledVector(U,-W.dot(U)).normalize();return[N,U,Z,U.clone().cross(Z)]}),D=L.reduce((N,W,$)=>N+($?W[0].distanceTo(L[$-1][0]):0),0),M=(N,W)=>{let[$,Y,re,U]=Q[N],[Z,te]=b?b(N/x):[y,v],se=[],ee=$t(i,Z*.8,te*.8),_=W?ee*.45:0;for(let F=0;F<4;F++)for(let j=0;j<=S;j++){let K=(F+j/S)*Fs/2,V=[1,-1,-1,1][F],G=[1,1,-1,-1][F],H=i0(K),O=Oa(K),ne=V*(Z-ee-_)+H*ee,ie=G*(te-ee-_)+O*ee,oe=$.clone().addScaledVector(re,ne).addScaledVector(U,ie),ce=re.clone().multiplyScalar(H).addScaledVector(U,O).addScaledVector(Y,W*.8).normalize();se.push(o(u(oe),u(ce,1),[k-D/2,ne,ie,w],[Z,te,D/2,C(oe,ce)]))}return se},z=$t(.0035,D/x*.3);for(let N=0;N<=x;N++)if(N&&(k+=L[N][0].distanceTo(L[N-1][0])),N===0&&B[0])T.push(M(0,-1)),Q[0][0]=Q[0][0].clone().addScaledVector(Q[0][1],z),T.push(M(0,0));else if(N===x&&B[1]){let W=Q[x][0].clone();Q[x][0]=W.clone().addScaledVector(Q[x][1],-z),T.push(M(x,0)),Q[x][0]=W,T.push(M(x,1))}else T.push(M(N,0));for(let N=0;N+1<T.length;N++)for(let W=0;W<R;W++)h(T[N][W],T[N][(W+1)%R],T[N+1][(W+1)%R],T[N+1][W]);for(let N of[0,1])if(B[N]){let W=T[N?T.length-1:0],[$,Y]=Q[N?x:0],re=Y.clone().multiplyScalar(N?1:-1),U=o(u($),u(re,1),[(N?1:-1)*D/2,0,0,w],[y,v,D/2,C($,re)]);for(let Z=0;Z<R;Z++)N?n.push(U,W[Z],W[(Z+1)%R]):n.push(U,W[(Z+1)%R],W[Z])}}let p=pt(0,0,1),g=pt(0,1,0);{let w=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],x=w.length-1,E=i=>{let B=$t(x-1e-6,i*x),C=fl(B),b=B-C,S=T=>w[Dt(0,$t(x,T))];return[0,1].map(T=>yh(S(C-1)[T],S(C)[T],S(C+1)[T],S(C+2)[T],b))},y=i=>.026+.012*Dt(0,$t(1,(qo(i)-.8)/.3)),v=i=>{let B=E(Dt(0,i-.01)),C=E($t(1,i+.01)),b=Hs(C[0]-B[0],C[1]-B[1]);return[-(C[1]-B[1])/b,(C[0]-B[0])/b]};l(m(ph,0),e?40:70,i=>{let B=E(i),C=v(i),b=y(B[0]);return[pt(B[0]+C[0]*b,B[1]+C[1]*b,0),p]},.0175,.03,{r:.006,h:i=>[.0175+.002*Dt(0,qo(i-.5)*2-.93)/.07,y(E(i)[0])]});for(let i of[1,-1])l(m(ph,i>0?1:2),9,B=>{let C=i>0?1:0,b=B*5.9+.05,S=On(C,b);return[pt(S[0]-i*(.04-.006*B),S[2]+.012*(1-B),0),p]},.023,.016,{r:.004,shade:B=>f(B.x,B.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((w,x)=>{let E=Al(w);l(m(hh,x),e?18:30,y=>{let v=y*2-1,i=qo(v)*5.88,B=c0(E,i,Or+.0085);if(i<.9){let C=c0(E,.9,Or+.0085);B.y=Dt(B.y,C.y)}return B.z*=yv(v)||1,qo(v)<.02&&(B.z=0),[B,pt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:y=>f(y.x,y.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([w,x],E)=>{let y=v=>-.0585+.078*v*v+.002*Oa(E*2.1);l(m(Bv,E),e?6:12,v=>{let i=(v*2-1)*x;return[pt(i+.008*Oa(E*3),y(i),w*(1-.1*(i/x)**2)),p]},.048,.0065,{r:.0035,shade:(v,i)=>f(v.x,v.y+.03)*(i.y<-.3?.5:1)*(1-.22*Dt(0,(qo(v.z)-.2)/.06))})});for(let w of[1,-1])l(m(hh,w>0?10:11),e?10:18,x=>{let E=(x*2-1)*.74,y=Al(E),v=3,i=6;for(let C=0;C<18;C++){let b=(v+i)/2;On(y,b)[2]<.029?v=b:i=b}let B=c0(y,v,Or+.021);return B.y=.029,B.z*=w,[B,g]},.0125,.0065,{r:.003,shade:x=>f(x.x,x.y)});for(let w of[1,-1]){let x=Al(w*Mo.x),E=4,y=6;for(let i=0;i<18;i++){let B=(E+y)/2;On(x,B)[2]<Mo.y?E=B:y=B}let v=c0(x,E,Or+.004).z;l(m(gh,w>0?1:0),12,i=>[pt(w*Mo.x,Mo.y+.003*i0((i-.5)*Fs),(i*2-1)*v),pt(1,0,0)],Mo.w,Mo.t,{r:.006,shade:(i,B)=>(B.y<-.3?.42:1)*(1-.34*Dt(0,(qo(i.z)-.28)/.13))});for(let i of[1,-1]){let B=Ns(w*Mo.x);l(m(gh,2+(w>0?2:0)+(i>0?1:0)),6,C=>{let b=C*Fs/2,S=B[2]-Mo.y-.012;return[pt(w*Mo.x,Mo.y+Mo.t+.004+S*(1-i0(b))*.92,i*(v-.004-.07*(1-Oa(b))+.01*C)),pt(1,0,0)]},.0095,.009,{r:.003,h:C=>[.0095,.007+.009*Oa(C*Fs)],shade:()=>.86})}}for(let w of[1,-1]){let x=(E,y,v)=>{let i=E,B=ln(6,i),C=Ps(i,5.9),b=Hs(C.x,C.z)||1,S=pt(C.x/b,0,C.z/b);return pt(B[0]+S.x*y,B[2]+v,Dt(.012,B[1]+S.z*y)*w)};l(m(mh,w>0?0:1),e?30:54,E=>{let y=Ps(E,5.9),v=Hs(y.x,y.z)||1;return[x(E,-.0145,.0275),pt(y.x/v,.12,w*y.z/v)]},.0295,.0265,{r:.007,shade:(E,y)=>{let v=y.z*w<-.3;return y.y<-.4?.5:v?.74:1}}),l(m(Iv,w>0?0:1),e?30:54,E=>{let y=Ps(E,5.8),v=Hs(y.x,y.z)||1;return[x(E,.0065,-.0165),pt(0,1,0).addScaledVector(pt(y.x/v,0,w*y.z/v),-.12)]},.0125,.0085,{r:.006,shade:(E,y)=>y.y<-.4?.72:1})}for(let[w,x,E]of[[1,.945,1.225],[-1,.93,1.262]]){let y=e?5:9,v=e?4:8,i=b=>Dt(.003,Ns(w*b)[1]-.03),B=(b,S)=>Ns(w*b)[2]+.03+.008*(1-S*S),C=[];for(let b=0;b<=y;b++){let S=x+(E-x)*b/y,R=[];for(let T=0;T<=v;T++){let L=T/v*2-1,k=b===0?.035*(1-L*L):.035*(1-L*L)*(1-b/y)**2;R.push(o(u(pt(w*(S+k),B(S,L),L*i(S))),u(pt(0,1,.06*L).normalize(),1),[w*(S+k),L*i(S),0,m(vh,w>0?0:1)],[i(S),1,1.3,1-.3*Dt(0,qo(L)-.72)/.28]))}C.push(R)}for(let b=0;b<y;b++)for(let S=0;S<v;S++)h(C[b][S],C[b][S+1],C[b+1][S+1],C[b+1][S],w<0);l(m(vh,w>0?2:3),e?6:12,b=>{let S=b*2-1;return[pt(w*(x+.035*(1-S*S)),B(x,S)-.01,S*(i(x)+.006)),g]},.0125,.007,{r:.004,shade:(b,S)=>S.y<-.3?.5:.95})}for(let w of[1,-1]){let E=Ns(.15),y=E[2]+.054,v=w*(E[1]-.016);l(m(mh,w>0?2:3),4,B=>[pt(.15+(B-.5)*.17,y+.0045,v),p],.023,.0085,{r:.005});let i=B=>{let C=(B-.5)*1.36*Fs;return pt(.15+.024*Oa(C)*(1+.1*qo(B-.5)*2),y+.052-.03*i0(C),v)};l(m(xh,0),e?9:16,B=>[i(B),p],.0052,.0046,{r:.0044}),l(m(xh,1),2,B=>[pt(.15,y+.008+.016*B,v),p],.0064,.0064,{r:.006})}return t()}var Eh=`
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
`;var gt={c:{value:new X(0,.02,0)},axis:{value:new Me(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Bh(e,o={value:.02}){gt.level=o,e.then(n=>{gt.c.value.set(n.center[0],.02,n.center[1]);let t=0,r=[1,0];for(let a of n.polygon)for(let s of n.polygon){let c=s[0]-a[0],u=s[1]-a[1],h=c*c+u*u;h>t&&(t=h,r=[c,u])}gt.axis.value.set(r[0],r[1]).normalize(),gt.ready=!0}).catch(()=>{})}var Ua=e=>2*Math.PI/e;function Ih(e,o=gt.level.value){gt.heave.value=o-.02+.02*Math.sin(e*Ua(4.3))+.008*Math.sin(e*Ua(3.1)+1.3),gt.roll.value=.021*Math.sin(e*Ua(4.7)+.7)+.009*Math.sin(e*Ua(3.3)),gt.pitch.value=.012*Math.sin(e*Ua(3.9)+2)+.005*Math.sin(e*Ua(5)+.4)}function bh(e,o,n){o.updateWorldMatrix(!0,!1);let t=n&&Ah(o),r={value:o.matrixWorld.clone().invert()},a=e.onBeforeCompile;e.onBeforeCompile=s=>{a&&a.call(e,s),Object.assign(s.uniforms,{uBoatC:gt.c,uBoatAxis:gt.axis,uBoatHeave:gt.heave,uBoatRoll:gt.roll,uBoatPitch:gt.pitch,uBoatInv:r}),t&&Object.assign(s.uniforms,{uEye:{value:t.eye},uSag:{value:t.sag},uTie:{value:t.tie}}),n||(s.uniforms.uBoatSea=gt.level);let c=t?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";s.vertexShader=c+(t?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${t?fh:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),s.fragmentShader=c+(n?"":da+Eh)+s.fragmentShader.replace("#include <opaque_fragment>",(t?uh:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(t?"mooring":n?"rope":"hull-v482")}var{sin:Wn,cos:l0,PI:Rv,abs:Os,min:Ch,max:Sh}=Math,In=(e,o,n)=>new X(e,o,n),ul=Rv*2,qn={s:[-2.735,2.7],t:.446,top:.342,thick:.058},bn={t:.335,w:.083,y:[.118,.283]},Un={t:.372,w:.078,y:[.34,.418]},xr={r:.086,top:.876,foot:-1.25},Wr={r:.097,top:.868,tie:.735},dl={s:.092,t:.052,foot:-1.15},Ho={s:.128,w:.04,y:[.04,.116],t:.7},Mh=200,hl=150,ml=100,kv=()=>{let e=[],[o,n]=qn.s,t=29,r=o,a=Array.from({length:t},(u,h)=>.15+.062*sr(h+3)),s=Array.from({length:t-1},(u,h)=>.007+.01*sr(h+71)),c=(n-o-s.reduce((u,h)=>u+h,0))/a.reduce((u,h)=>u+h,0);return a.forEach((u,h)=>{e.push({s:r+u*c/2,w:u*c/2,k:h}),r+=u*c+(s[h]||0)}),e};function Qh(e=!1){let{piece:o,bolt:n,put:t,index:r,mesh:a}=ua(In(1,1,1),e,Mh),[s,c]=Ct.centre,[u,h]=Ct.axis,m=In(u,0,h),f=In(-h,0,u),d=In(0,1,0),A=(x,E,y)=>In(s+u*x-h*E,y,c+h*x+u*E),l=1;for(let x of[-1,1])o(l++,A(qn.s[0]+.035,x*bn.t,(bn.y[0]+bn.y[1])/2),A(qn.s[1]-.04,x*bn.t,(bn.y[0]+bn.y[1])/2),d,(bn.y[1]-bn.y[0])/2,bn.w,{rows:14,r:.012,dark:(E,y)=>E>.02?.62:y*x>0?.8:.92});l=10;for(let{s:x,w:E,k:y}of kv()){let v=C=>sr(y*7+C)-.5,i=qn.top-qn.thick/2+.004*v(1),B=qn.t;o(l++,A(x+.006*v(2),-B+.02*v(3),i+.003*v(4)),A(x-.006*v(2),B+.02*v(5),i-.003*v(4)),m,E,qn.thick/2,{rows:9,r:.009,dark:(C,b,S,R)=>Os(S)>B-.014?.5:(Os(R)>.5?.5:1)*(b>0?.55:1)*(1-.3*Sh(0,Ch(1,(Os(S)-.25)/.05)))})}l=50;for(let x of[-1,1]){let E=x<0?.42:-.36,y=(Un.y[0]+Un.y[1])/2;for(let[v,i]of[[qn.s[0]-.012,E-.004],[E+.004,qn.s[1]+.012]]){let B=sr(l*3)-.5;o(l++,A(v,x*Un.t+.006*B,y),A(i,x*Un.t-.006*B,y+.003*B),f,Un.w,(Un.y[1]-Un.y[0])/2,{rows:16,r:.013,dark:(b,S)=>S>.01?.66:1});let C=Math.round((i-v)/.85);for(let b=0;b<C;b++)n(A(v+(i-v)*(b+.5)/C+.05*(sr(l*5+b)-.5),x*Un.t,Un.y[1]-6e-4),d,l*9+b-450)}}l=60;for(let x of[-1,1])for(let E of[-1,1])o(l++,A(x*Ct.end[0],E*Ct.end[1],dl.foot),A(x*Ct.end[0],E*Ct.end[1],bn.y[0]+.004),m,dl.s,dl.t,{rows:6,r:.012,dark:(y,v,i)=>i>.52?.62:1});for(let x of[-1,1])o(l++,A(x*Ho.s,-Ho.t-.012*x,(Ho.y[0]+Ho.y[1])/2),A(x*Ho.s,Ho.t-.01*x,(Ho.y[0]+Ho.y[1])/2),m,Ho.w,(Ho.y[1]-Ho.y[0])/2,{rows:9,r:.01,dark:(E,y,v)=>Os(v)<.44?.52:1});let p=60;for(let x of[-1,1])for(let E of[-1,1])n(A(x*(Ho.s+Ho.w-4e-4),E*Ct.middle,.078),m.clone().multiplyScalar(x),p++);l=ml;let g=[[.01,-.006],[-.008,.01]];[-1,1].forEach((x,E)=>o(l++,A(0,x*Ct.middle,xr.foot),A(g[E][0],x*Ct.middle+g[E][1],xr.top-.02*E),m,xr.r,xr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(y,v,i)=>{let B=(xr.foot+xr.top)/2+i;return B<.42&&B>.1&&v*x<0?.74:1}}));let[I,w]=Ct.mooring;o(l++,A(I,w,xr.foot),A(I-.004,w+.006,Wr.top),m,Wr.r,Wr.r,{round:!0,taper:.03,rows:14,r:.016,dark:(x,E,y)=>{let v=(xr.foot+Wr.top)/2+y;return Os(v-Wr.tie+.03)<.075?.66:1}});{let E=e?40:76,y=e?5:8,v=Wr.r*.985+.0135*.82,i=2.62,B=Math.atan2(.48-w,2.645-I),C=[],b=0,S=null,R=null;for(let k=0;k<=E;k++){let Q=k/E,D=B-Q*i*ul,M=In(I+l0(D)*(v+.004*Wn(Q*40)),w+Wn(D)*(v+.004*Wn(Q*40)),Wr.tie-.003-Q*i*.0135*1.92+.004*Wn(D*2+1));C.push(M)}{let k=C[E],Q=B-i*ul,D=In(l0(Q),Wn(Q),0),M=In(Wn(Q),-l0(Q),0);for(let z=1;z<=10;z++){let N=z/10;C.push(k.clone().addScaledVector(D,.016*Wn(N*2.4)).addScaledVector(M,.04*Wn(N*1.6)).add(In(0,0,-.19*N*(.45+.55*N))))}}let T=[];C.forEach((k,Q)=>{let D=A(k.x,k.y,k.z),M=C[Ch(Q+1,C.length-1)],z=C[Sh(Q-1,0)],N=A(M.x,M.y,M.z).sub(A(z.x,z.y,z.z)).normalize(),W=In(0,0,0);R=(R||d.clone()).addScaledVector(N,-(R||d).dot(N)).normalize(),W.crossVectors(N,R),S&&(b+=D.distanceTo(S)),S=D;let $=Q===C.length-1,Y=Q>C.length-3?1.22:1;for(let re=0;re<y;re++){let U=re/y*ul,Z=R.clone().multiplyScalar(l0(U)).addScaledVector(W,Wn(U));T.push(t(D.clone().addScaledVector(Z,.0135*($?.55:Y)),Z,[b,U,0,hl],[.0135,.0135,1,Q<E?.86:1]))}});for(let k=0;k+1<C.length;k++)for(let Q=0;Q<y;Q++){let D=T[k*y+Q],M=T[k*y+(Q+1)%y],z=T[(k+1)*y+Q],N=T[(k+1)*y+(Q+1)%y];r.push(D,M,z,M,N,z)}let L=(C.length-1)*y;for(let k=1;k+1<y;k++)r.push(T[L],T[L+k+1],T[L+k])}return a()}var Dv=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${Mh-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${hl-.5}&&id<${hl+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${ml-.5}&&id<${ml+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function Rh(e,o){let n=e.onBeforeCompile;e.onBeforeCompile=t=>{n.call(e,t),t.uniforms.uPierSea=o,t.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),t.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Lf+da+Dv+t.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v701"}function kh(e,o){let{geometry:n}=e,{position:t,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements;if(Math.abs(a[1])+Math.abs(a[9])+Math.abs(a[4])+Math.abs(a[6])>.001||a[5]<=0)return;let s=1.538,c=.31,u=s+c,h=0;for(let m=0;m<t.count;m++){let f=t.getY(m)*a[5]+a[13];if(f>u||f<s-.002)continue;let d=t.getX(m)*a[0]+t.getZ(m)*a[8]+a[12],A=t.getX(m)*a[2]+t.getZ(m)*a[10]+a[14],l=s-o(d,A)+.045;if(!(l<=0||l>.61)){if(t.setY(m,t.getY(m)-l*(u-f)/(c*a[5])),r){let p=r.getX(m),g=r.getY(m)/(1+l/c),I=r.getZ(m),w=1/Math.max(1e-4,Math.sqrt(p*p+g*g+I*I));r.setXYZ(m,p*w,g*w,I*w)}h++}}return h&&(t.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),h}function Dh(e,o,n,t,r,a){let s=e.position,c=e._root3q,u=t.elements,h=s.array,m=c.array;if(!(h instanceof Int16Array&&s.normalized&&m instanceof Int16Array))return()=>null;let f=s.isInterleavedBufferAttribute?s.data.stride:s.itemSize,d=s.offset||0,A=n.x/32767,l=n.y/32767,p=n.z/32767,g=u[0]/32767,I=u[5]/32767,w=u[10]/32767,x=r<=2.04?[2.04]:[1,4,8];function E(y,v,i,B,C,b,S){for(let R=y;R<v;R++){let T=o[R],L=o[R+1];if(T===L)continue;let k=m[T*4+3]*(8/32767);if(!k)continue;let Q=u[12]+m[T*4]*g,D=u[13]+m[T*4+1]*I,M=u[14]+m[T*4+2]*w,z=(m[4*T]+32768>>11)*32+(m[4*T+2]+32768>>11),N=i[z];if(!N){N=new Float64Array(2+x.length*4);for(let se=0;se<N.length;se+=2)N[se]=1/0,N[se+1]=-1/0;i[z]=N,N.number=B.push(N)-1}S[R-y]=N.number,C[0]=Math.min(C[0],Q),C[2]=Math.min(C[2],M),b[0]=Math.max(b[0],Q),b[2]=Math.max(b[2],M);let W=0,$=0,Y=0,re=0,U=0,Z=0;for(let se=T*f+d,ee=L*f+d;se<ee;se+=f){let _=h[se],F=h[se+2];W=Math.min(W,_),$=Math.max($,_),Y=Math.min(Y,F),re=Math.max(re,F);let j=h[se+1];U=Math.min(U,j),Z=Math.max(Z,j)}let te=l*Math.min(1,k);N[0]=Math.min(N[0],D+U*te),N[1]=Math.max(N[1],D+Z*te);for(let se=0;se<x.length;se++){let ee=Math.min(k,x[se]),_=2+se*4;N[_]=Math.min(N[_],Q+W*A*ee),N[_+1]=Math.max(N[_+1],Q+$*A*ee),N[_+2]=Math.min(N[_+2],M+Y*p*ee),N[_+3]=Math.max(N[_+3],M+re*p*ee)}}}return(y,v)=>{let i=[],B=x.map(()=>[]),C=[1/0,0,1/0],b=[-1/0,0,-1/0],S=new Uint16Array(v-y);E(y,v,[],i,C,b,S);for(let R of i)for(let T=0;T<x.length;T++){let L=new mt,k=2+T*4;L.min.set(R[k]-.39,R[0]-.19,R[k+2]-.39),L.max.set(R[k+1]+.39,R[1]+.02,R[k+3]+.39),B[T].push(L)}return{min:C,max:b,groups:B,knobs:a,tileOf:S}}}var Th={path_shale:.08,path_grass:.07,rod_fittings:.08},Ws=[],pl=new bo;function Lh(e){return Ws.length=0,e.traverse(o=>{o.isMesh&&Th[o.name]&&Ws.push(o)}),Ws}function Tv(e,o,n){let t=e.geometry;return t.boundingSphere||t.computeBoundingSphere(),pl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),pl.center.distanceTo(o)-pl.radius>Th[e.name]*n}function zh(e,o,n,t=()=>null,r=()=>[],a=null,s=()=>null,c=()=>null){let u=new Ue,h=new Ao,m=[],f=new Ue,d=new Ao,A=new X,l=new Me,p=0,g=[];function I(B,C,b,S){let R=g[p-1]||={at:new Ue().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return C&&R.look&&R.at.equals(B)&&R.block===b&&R.bank===S&&(!b||b.solid)||(R.n++,R.at.copy(B),R.look=C,R.block=b,R.bank=S),R.n}let w=Mi(new Ue);function x(){for(;m.length;)m.pop().isolaOccluded=!1}function E(B,C=!1){if(a)for(let b of a.bodies)b.mesh.isolaRanges=!C&&B>0&&b.shown?.[B-1]||null;for(let b of o)b.mesh.isolaRanges=B>0&&b.runs?.[B-1]?.live?b.runs[B-1]:null}let y=e.onBeforeRender,v=e.onAfterShadows,i=e.onAfterRender;return e.onBeforeRender=function(B,C,b){y.apply(this,arguments),p++;let S=n.bladeView!==!1&&!n.lodRangeOff&&b.isPerspectiveCamera&&!b.isArrayCamera;S&&h.setFromProjectionMatrix(u.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse));let R=S&&n.houseHides!==!1?t(b):null,T=S&&n.bankHides!==!1?c(b):null,L=T?R?{hides:M=>T.hides(M)||R.hides(M)}:T:R,k=S&&a?s(b):null,Q=I(u,S,R,T);for(let M of o){let{mesh:z,c:N,width:W}=M;if(!N.cells)continue;let $=(M.runs||=[])[p-1]||={starts:new Int32Array(N.cells.first.length),counts:new Int32Array(N.cells.first.length),count:0,live:!1};if($.live=!n.lodRangeOff,!$.live||!z.visible||z.isolaOccluded)continue;let Y=N.cells.groups[W];($.sight!==Q||$.boxes!==Y||$.culled!==z.frustumCulled||!m1($.pass,M.pass))&&(p1(M,Y,S&&z.frustumCulled?h:null,z.frustumCulled?L:null,$),$.sight=Q,$.boxes=Y,$.culled=z.frustumCulled,$.pass=M.pass),!$.count&&S&&z.frustumCulled&&(z.isolaOccluded=!0,m.push(z))}let D=null;if(a)for(let M of a.bodies){let{mesh:z}=M,N=M.shown||=[];S&&M.frame&&M.frame!==D&&(D=M.frame,d.setFromProjectionMatrix(f.copy(M.frame).invert().premultiply(u)),B?.getDrawingBufferSize&&n.roomLevels!==!1?(A.setFromMatrixPosition(b.matrixWorld).applyMatrix4(M.frame),A.grain=v1.px/(.5*b.projectionMatrix.elements[5]*B.getDrawingBufferSize(l).y)):A.grain=0),S&&z.userData.early&&z.visible&&z.onBeforeRender(B,C,b);let W=S&&n.bodyRuns!==!1&&z.visible&&!z.isolaOccluded?a.pass(M,p-1,M.frame?d:h,M.indoors?k:M.house&&R?.solid?n.houseSelf===!1?null:R.self||null:R,M.frame?A:null,k||R&&!R.solid?0:Q):null;N[p-1]=W,W&&!W.count&&(z.isolaOccluded=!0,m.push(z))}if(S&&Ws.length&&B?.getDrawingBufferSize&&n.faint!==!1){A.setFromMatrixPosition(b.matrixWorld);let M=.5*Math.abs(b.projectionMatrix.elements[5])*(B.getRenderTarget()?.height||B.getDrawingBufferSize(l).y);for(let z of Ws)z.visible&&!z.isolaOccluded&&Tv(z,A,M)&&(z.isolaOccluded=!0,m.push(z))}if(R?.solid)for(let{mesh:M,drift:z}of r())M.visible&&!M.isolaOccluded&&M.geometry.boundingBox&&R.hides(w.local(M,z))&&(M.isolaOccluded=!0,m.push(M));E(p,!0)},e.onAfterShadows=function(){x(),E(p),v&&v.apply(this,arguments)},e.onAfterRender=function(){i&&i.apply(this,arguments),p=Math.max(0,p-1),E(p)},()=>{x(),p=0,E(0)}}function A0(e){let o=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||o.some(([,h])=>h.isInterleavedBufferAttribute||h.isInstancedBufferAttribute||h.isGLBufferAttribute||!h.array||h.count!==n))return e;let t=o.map(([,h])=>({bytes:new Uint8Array(h.array.buffer,h.array.byteOffset,h.array.byteLength),size:h.itemSize*h.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),a=r.length-1,s=new(n>65535?Uint32Array:Uint16Array)(n),c=[],u=(h,m)=>{for(let{bytes:f,size:d}of t)for(let A=0,l=h*d,p=m*d;A<d;A++)if(f[l+A]!==f[p+A])return!1;return!0};for(let h=0;h<n;h++){let m=2166136261;for(let{bytes:d,size:A}of t)for(let l=h*A,p=l+A;l<p;l++)m=Math.imul(m^d[l],16777619);let f=(m^m>>>15)&a;for(;r[f]>=0&&!u(h,c[r[f]]);)f=f+1&a;r[f]<0&&(r[f]=c.length,c.push(h)),s[h]=r[f]}if(c.length>n*.9)return e;for(let[h,m]of o){let f=new m.array.constructor(c.length*m.itemSize);c.forEach((d,A)=>f.set(m.array.subarray(d*m.itemSize,(d+1)*m.itemSize),A*m.itemSize)),e.setAttribute(h,new Qe(f,m.itemSize,m.normalized))}return e.setIndex(new Qe(s,1)),e}var Us=-3.52,_h=.812,f0=.28,Lv=.015,{abs:zv,floor:Fh,max:_v,min:Hh,round:Nh}=Math;function Fv(e){let o=Et.x[0]+.12,n=Et.x[1]-.12,t=Hh(Us-Et.z[0],Et.z[1]-Us)-.12,r=Nh((n-o)/f0),a=Nh((t-.06)/f0),s=new X,c=[],u=[],h=[0,1].map(()=>new Float32Array((r+1)*(a+1)).fill(1/0));for(let[m,f]of e)for(let d=0;d<m.count;d++){s.fromBufferAttribute(m,d).applyMatrix4(f);let A=zv(s.z-Us),l=Fh((s.x-o)/f0),p=Fh((A-.06)/f0),g=s.y+_h*A,I=h[s.z>Us?1:0];for(let w of[l,l+1])for(let x of[p,p+1])w>=0&&w<=r&&x>=0&&x<=a&&(I[x*(r+1)+w]=Hh(I[x*(r+1)+w],g))}return h.forEach((m,f)=>{let d=c.length/3,A=0;for(let l of m)l<1/0&&(A=_v(A,l));if(A)for(let l=0;l<=a;l++)for(let p=0;p<=r;p++){let g=m[l*(r+1)+p],I=.06+(t-.06)*l/a;if(c.push(o+(n-o)*p/r,(g<1/0?g:A-.25)-_h*I-Lv,Us+(f?I:-I)),p&&l){let w=d+l*(r+1)+p;u.push(w,w-1,w-r-1,w-1,w-r-2,w-r-1)}}}),{pos:c,index:u}}function Gh(e,o,n){let t=new Ue().copy(n.matrixWorld).invert(),r=[];e.traverse(h=>{let m=h.material?.name,f=h.isMesh&&h.geometry.attributes.position;f&&(m===o.materials.roofPaint1||m===o.materials.roofPaint2)&&(f.array||f.data?.array)&&(h.updateWorldMatrix(!0,!1),r.push([f,t.clone().multiply(h.matrixWorld)]))});let{pos:a,index:s}=Fv(r);if(!s.length)return null;let c=new ct;c.setAttribute("position",new $e(a,3)),c.setAttribute("normal",new $e(a.map((h,m)=>m%3===1?1:0),3)),c.setIndex(s);let u=new He(c,new Rt({color:3809557,side:nt}));return u.name="The boards under the tiles",u.userData.houseWarp=u.userData.keepPainted=!0,n.add(u),u}var Hv=({planes:e},{min:o,max:n})=>!!e&&e.every(({normal:{x:t,y:r,z:a},constant:s})=>t*(t>0?o.x:n.x)+r*(r>0?o.y:n.y)+a*(a>0?o.z:n.z)+s>=1e-6),gl=128,Uh=2400,Ph=2;function Nv(e,o=Uh){let n=e.geometry,t=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&t&&!t.isGLBufferAttribute&&(t.isInterleavedBufferAttribute?t.data.array:t.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:t.count)>=o*3)}var Gv=new Ue;function Oh(e,o,n,t=e.geometry.attributes.position,r=null){let a=(r?Gv.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,s=o?o.length:t.count,c=t.isInterleavedBufferAttribute?t.data.array:t.array,u=t.isInterleavedBufferAttribute?t.data.stride:t.itemSize,h=t.offset||0,m=t.normalized?c instanceof Int16Array?1/32767:c instanceof Uint16Array?1/65535:c instanceof Int8Array?1/127:1/255:1,f=[];for(let d=0;d<s;d+=gl*3){let A=new mt,{min:l,max:p}=A;for(let g=d,I=Math.min(s,d+gl*3);g<I;g++){let w=(o?o[g]:g)*u+h,x=c[w]*m,E=c[w+1]*m,y=c[w+2]*m,v=a[0]*x+a[4]*E+a[8]*y+a[12],i=a[1]*x+a[5]*E+a[9]*y+a[13],B=a[2]*x+a[6]*E+a[10]*y+a[14];v<l.x&&(l.x=v),v>p.x&&(p.x=v),i<l.y&&(l.y=i),i>p.y&&(p.y=i),B<l.z&&(l.z=B),B>p.z&&(p.z=B)}f.push(A.expandByScalar(n))}return f}function qh(){let e=[],o=new WeakSet,n=[],t={};function r(f,d=.02,A=!1){if(o.has(f)||!Nv(f,A||f.userData.houseWarp?1:Uh))return null;o.add(f),f.updateWorldMatrix(!0,!1);let l=f.geometry,p=new Map,g=f.matrixWorld.clone(),I=A?.isMatrix4?n.find(x=>x.equals(A))||n[n.push(A.clone())-1]:null;for(let x of new Set([l.index,f.userData.lod?.near,f.userData.lod?.far,...(f.userData.lod?.fine||[]).map(E=>E.index)])){if(x===void 0||x&&!x.array)continue;let E=Oh(f,x?x.array:null,d,void 0,I),y=new mt;for(let v of E)y.union(v),I&&(v.room=!0,v.slack=Math.max(0,d-.02));p.set(x||t,{boxes:E,all:y,bytes:x?x.array.BYTES_PER_ELEMENT:1,count:x?x.count:l.attributes.position.count})}let w={mesh:f,g:l,at:g,levels:p,runs:[],stray:d,indoors:!!A,frame:I,house:!!f.userData.houseWarp,own:f.onBeforeRender!==ia.prototype.onBeforeRender&&!f.userData.early,most:Math.max(...[...p.values()].map(x=>x.boxes.length))};return e.push(w),w}function a(f,d=null){let A=e.find(I=>I.mesh===f),l=f.userData.lod,p=f.geometry.attributes.position;if(!A||!l||!A.at.equals(f.matrixWorld))return;let g=d?{array:d,itemSize:3,count:d.length/3}:p;if(g.isInterleavedBufferAttribute?g.data.array:g.array){for(let I of[l.near,l.far,...(l.fine||[]).map(w=>w.index)])if(I?.array&&!A.levels.has(I)){let w=Oh(f,I.array,A.stray,g,A.frame),x=new mt;for(let E of w)x.union(E),A.frame&&(E.room=!0,E.slack=Math.max(0,A.stray-.02));A.levels.set(I,{boxes:w,all:x,bytes:I.array.BYTES_PER_ELEMENT,count:I.count}),w.length>A.most&&(A.most=w.length,A.runs.length=0)}}}function s(f,d,{whole:A,ranges:l,boxes:p,levels:g},I){let w=e.find(y=>y.mesh===f);if(!w||!w.frame||w.own||!w.levels.has(f.geometry.index))return!1;let x=[],E=new mt;for(let y=0;y<p.length;y+=6){let v=new mt;v.min.fromArray(p,y),v.max.fromArray(p,y+3),v.expandByScalar(w.stray),v.room=!0,v.slack=Math.max(0,w.stray-.02),x.push(v),E.union(v)}return w.levels.set(d,{boxes:x,all:E,bytes:d.array.BYTES_PER_ELEMENT,count:A,ranges:l,levels:g,errors:I}),x.length>w.most&&(w.most=x.length,w.runs.length=0),f.geometry.setIndex(d),f.geometry.setDrawRange(0,A),!0}let c={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function u(f,d,A,l,p=null,g=0){let{mesh:I,g:w,at:x}=f,E=I.geometry===w?f.levels.get(w.index||t):null;if(!E||!I.frustumCulled||!x.equals(I.matrixWorld))return null;let{count:y}=E,v=f.runs[d]||={starts:new Int32Array(f.most),counts:new Int32Array(f.most),count:0,drawn:0},i=Math.max(0,w.drawRange.start),B=Math.min(y,i+w.drawRange.count),C=p?p.grain:0;return g&&v.sight===g&&v.level===E&&v.block===l&&v.grain===C&&v.from===i&&v.upto===B?v.said:(v.sight=g,v.level=E,v.block=l,v.grain=C,v.from=i,v.upto=B,v.said=h(f,E,v,A,l,p,i,B))}function h(f,d,A,l,p,g,I,w){let{boxes:x,bytes:E}=d;if(A.count=A.drawn=0,!l.intersectsBox(d.all))return A;let y=Hv(l,d.all);if(p?.apart?.(d.all)&&(p=null),f.own)return x.some(b=>(y||l.intersectsBox(b))&&!(p&&p.hides(b)))?null:c;if(d.ranges){let{ranges:b,levels:S,errors:R}=d,T=0,L=-1;for(let k=0;k<x.length;k++){let Q=x[k];if(!(y||l.intersectsBox(Q))||p&&p.hides(Q))continue;let D=0;if(g){let N=Math.max(Q.min.x-g.x,0,g.x-Q.max.x),W=Math.max(Q.min.y-g.y,0,g.y-Q.max.y),$=Math.max(Q.min.z-g.z,0,g.z-Q.max.z),Y=Math.sqrt(N*N+W*W+$*$)*g.grain;for(;D<R.length&&R[D]<=Y;)D++}let M=b[(k*S+D)*2],z=b[(k*S+D)*2+1];z&&(M===L?A.counts[T-1]+=z:(A.starts[T]=M*E,A.counts[T++]=z),L=M+z,A.drawn+=z)}return A.count=T,A}let v=gl*3,i=0,B=-Ph-2,C=0;for(let b=Math.floor(I/v),S=Math.min(x.length,Math.ceil(w/v));b<S;b++){if(!(y||l.intersectsBox(x[b]))||p&&p.hides(x[b]))continue;let R=Math.max(I,b*v),T=Math.min(w,(b+1)*v);i&&b-B<=Ph+1?A.counts[i-1]+=T-C:(A.starts[i]=R*E,A.counts[i++]=T-R),B=b,C=T}A.count=i;for(let b=0;b<i;b++)A.drawn+=A.counts[b];return A}return{add:r,boxesNow:f=>e.find(A=>A.mesh===f&&!A.frame)?.levels.get(f.geometry.index||t)?.boxes||null,has:f=>e.some(d=>d.mesh===f),levelsOf:a,graded:s,pass:u,bodies:e}}var Wh={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function qs(e,o){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Wh[e.name])return Wh[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===o.materials.pier||n==="WEB_island_mat"?.15:0}var{abs:u0,atan2:d0,ceil:Vh,cos:vl,floor:Vs,max:Ks,min:Pv,PI:xl,sin:yl,sqrt:Kh}=Math,h0=(e,o)=>Kh(e*e+o*o),No=300,qa=.5,Ov=84,yr=Vh(Ov/qa),Wv=.06,Uv=.1,wl=.06,qv=0;function Yh(e,o=.02){let{N:n,x0:t,z0:r,cw:a,ch:s,h:c}=e,u=new Float32Array(No*yr),h=new Float32Array(No),m=NaN,f=0,d=0,A=0,l=2*xl/No,p=0,g=!0,I=0,w=new Float64Array(n*n).fill(-9);for(let b=0;b<n-1;b++)for(let S=0;S<n-1;S++){let R=b*n+S;w[R]=Pv(c[R],c[R+1],c[R+n],c[R+n+1])}let x=new Float64Array(yr),E=new Float64Array(yr),y=new Int32Array(No);function v(b){y[b]=I;let S=n-1,R=o+Wv,T=vl(A+b*l),L=yl(A+b*l),k=-1/0,Q=g,D=0;for(let M=0,z=b*yr;M<yr;M++,z++){let N=x[M],W=Vs((m+T*N-t)/a-.5),$=Vs((d+L*N-r)/s-.5),Y=W<0||$<0||W>=S||$>=S?-9:w[$*n+W];if(Y<R)k=-1/0,Q=!1;else{let re=(Y-Uv-f)/E[M];re>k&&(k=re),Q&&(D=E[M])}u[z]=k}h[b]=D}function i(b){if(!(b.y<o-.2))return!1;if(u0(b.x-m)+u0(b.y-f)+u0(b.z-d)<wl)return!0;m=b.x,f=b.y,d=b.z,I=++qv;let S=t+n*a,R=r+n*s;if(p=Vs(h0(Ks(t-m,0,m-S),Ks(r-d,0,d-R))/qa)*qa,g=p<4,A=-xl,l=2*xl/No,!g){let T=d0((r+R)/2-d,(t+S)/2-m),L=vl(T),k=yl(T),Q=0;for(let D of[t-m,S-m])for(let M of[r-d,R-d])Q=Ks(Q,u0(d0(L*M-k*D,L*D+k*M)));A=T-Q,l=2*Q/(No-1)}for(let T=0;T<yr;T++)x[T]=p+(T+.5)*qa,E[T]=p+(T+1)*qa;return!0}function B(b){return b.bank>>1!==I&&(b.bank=I*2+(C(b)?1:0)),(b.bank&1)===1}function C({min:b,max:S}){let R=Ks(b.x-m,0,m-S.x),T=Ks(b.z-d,0,d-S.z),L=h0(R,T)-wl,k=Vs((L-p)/qa)-2;if(k<0||k>=yr)return!1;let Q=(b.x+S.x)/2-m,D=(b.z+S.z)/2-d,M=d0(D,Q),z=h0(S.x-b.x,S.z-b.z)/2,N=h0(Q,D);if(N<2*z)return!1;let W=z/Kh(N*N-z*z),$=N+z,Y=(S.y-f+wl)/L,re=g?M-A:d0(yl(M-A-l*No/2),vl(M-A-l*No/2))+l*No/2,U=Vs((re-W)/l)-1,Z=Vh((re+W)/l)+1;if(!g&&(U<0||Z>=No))return!1;for(let te=U;te<=Z;te++){let se=(te%No+No)%No;if(y[se]!==I&&v(se),!(u[se*yr+k]>Y)||h[se]&&$>h[se]-1)return!1}return!0}return{from:i,hides:B}}var Jh=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],Vv=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],Kv=[7,4,9,9,4,11,4,0,11,11,0,13],m0=[Jh,Vv,Kv];function jh(e,o){let n=0,t=e.length*16;for(;n<t;){let r=n+t>>1;e[r>>4]>o?t=r:n=r+1}return n*3}function Xh(e,o,n){let t=e.index.array,r=t.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let a=new Uint32Array(r),s=new Float32Array(r);for(let d=0;d<r;d++){let A=d*48,l=t[A];for(let g=1;g<48;g++)if(t[A+g]!==l+Jh[g])return null;let p=Math.min(4095,Math.max(0,o(l)*4096|0));a[d]=p<<16|d}a.sort();for(let d=0;d<r;d++)s[d]=o(t[(a[d]&65535)*48]);let c=jh(s,n),u=c/48,h=[],m=0;for(let d of m0)h.push(m),m+=u*d.length;let f=new t.constructor(m);for(let d=0;d<u;d++){let A=t[(a[d]&65535)*48];m0.forEach((l,p)=>{for(let g=0;g<l.length;g++)f[h[p]+d*l.length+g]=A+l[g]})}return e.setIndex(new e.index.constructor(f,1)),{split:c,seeds:s,at:h}}function El(e,{split:o,seeds:n,at:t},r,a,s){let c=jh(n,r)/48,u=s?2:Math.min(2,Math.floor(a)),h=m0[u].length,m=u<2&&c*48===o?Math.floor(c*(a-u)):0;e.setDrawRange(t[u]+m*h,(c-m)*h+(m?m*m0[u+1].length:0))}function $h(e,o){let n=e.index.array,t=n.length/3,r=new Float32Array(t);for(let m=0;m<t;m++)r[m]=o(n[m*3]);let a=4096,s=new Uint32Array(a+1),c=m=>Math.min(a-1,Math.max(0,m*a|0));for(let m=0;m<t;m++)s[c(r[m])+1]++;for(let m=0;m<a;m++)s[m+1]+=s[m];let u=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),h=new Float32Array(t);for(let m=0;m<t;m++){let f=s[c(r[m])]++;u[f*3]=n[m*3],u[f*3+1]=n[m*3+1],u[f*3+2]=n[m*3+2],h[f]=r[m]}return e.setIndex(new Qe(u,1)),h}var Zh=(e,o)=>{let n=0,t=e.length;for(;n<t;){let r=n+t>>1;e[r]>o?t=r:n=r+1}return n*3},Va=(e,o,n)=>{let t=Math.min(Math.max((n-e)/(o-e),0),1);return t*t*(3-2*t)};function em({keep:e=.76,mirrorKeep:o=.76,scale:n=1,mirrorScale:t=1,far:r=null}){let a={uLeafKeep:{value:e},uLeafScale:{value:n}},s=null,c=null,u=e,h=n,m=null,f=0;function d(p,g,I=!1){let w=p.geometry.index.count;if(m=I?Xh(p.geometry,g,e):null,c=m?null:$h(p.geometry,g),s=p,A(u,h),m){let x=null,E=p.geometry;p.onBeforeShadow=()=>{x={...E.drawRange},El(E,m,u,1,!0)},p.onAfterShadow=()=>{x&&E.setDrawRange(x.start,x.count),x=null}}console.info(`leaf cards: ${w/3} triangles sorted by seed; the main pass draws ${(p.geometry.drawRange.count/w*100).toFixed(0)} %`)}function A(p,g,I=!1){a.uLeafKeep.value=p,a.uLeafScale.value=g,m?El(s.geometry,m,p,f,I):s&&s.geometry.setDrawRange(0,Zh(c,p))}function l(p,g=0){if(f=r?Va(10,17,p)+Va(18,30,p):Va(Math.max(10,.017*g),Math.max(18,.034*g),p)+Va(Math.max(28,.049*g),Math.max(52,.096*g),p),r){let I=Va(r.from,r.to,p);u=e+(r.keep-e)*I,h=Math.min(Math.sqrt(.76/u),n)}return u}return{uniforms:a,attach:d,update:l,main:()=>A(u,h),mirror:()=>A(Math.min(o,u*(o/e)),r?h:t,!0),keep:e}}function tm({near:e=1,far:o=.3,from:n=40,to:t=90}){let r=[];function a(c,u){let h=$h(c.geometry,u);c.geometry.computeBoundingSphere(),r.push({o:c,seeds:h})}function s(c){for(let{o:u,seeds:h}of r){let m=u.geometry.boundingSphere.center.clone().applyMatrix4(u.matrixWorld),f=Math.hypot(c.position.x-m.x,c.position.z-m.z)-u.geometry.boundingSphere.radius*u.getWorldScale(new X).x;u.geometry.setDrawRange(0,Zh(h,e+(o-e)*Va(n,t,f)))}}return{attach:a,update:s}}var om=!1;function Vn(e){om||(om=!0,Xt({type:"error",message:e}));let o=document.getElementById("loading");o||(o=document.createElement("div"),o.id="loading",document.body.appendChild(o)),o.style.opacity=1,o.classList.add("failed"),o.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),o.appendChild(n)}function nm(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function rm(e){addEventListener("error",()=>{nm()&&Vn("The island could not load.")}),addEventListener("unhandledrejection",()=>{nm()&&Vn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),Vn("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function am(e,o=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},o)}var p0=8;function sm({groundY:e,every:o=.2,radius:n=.7,fade:t=1.5}){let r=Array.from({length:p0},()=>new Lt(0,0,-1e4,0)),a={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new Lt(1,1,-1,-1)}},s=-1e9,c=NaN,u=NaN,h=()=>{for(let f of r)f.set(0,0,-1e4,0);s=-1e9};function m(f,d){if(a.uPartNow.value=d,Math.hypot(f.x-c,f.z-u)>2.5&&h(),c=f.x,u=f.z,f.y-e(f.x,f.z)>2.6)r[0].w=0;else{if(d-s>o&&r[0].w>0&&Math.hypot(f.x-r[1].x,f.z-r[1].y)>.05){for(let l=p0-1;l>1;l--)r[l].copy(r[l-1]);r[1].set(f.x,f.z,d,1),s=d}r[0].set(f.x,f.z,d,1)}let A=a.uPartBox.value;A.set(1e9,1e9,-1e9,-1e9);for(let l of r)l.w>0&&d-l.z<t&&(A.x=Math.min(A.x,l.x-n),A.y=Math.min(A.y,l.y-n),A.z=Math.max(A.z,l.x+n),A.w=Math.max(A.w,l.y+n))}return{uniforms:a,update:m,clear:h,on:a.uPartOn}}var g0=(e=.7,o=1.5)=>`
uniform vec4 uPart[${p0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${p0-1}; i++) {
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
`;var im=3,Wt=1,Il={desk:2.2,phone:4},Yv=(e,o="desk")=>Math.pow(Il[o]/Math.max(e,Il[o]),1.45),Bl=30,Jv={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,4],[4.4,3],[5.8,3],[7.6,3],[10.5,2],[16,2]]},cm={desk:2300,phone:760},jv=e=>Jv[e].map(([o,n],t,r)=>{let a=t?r[t-1][0]:0;return{to:o,pairs:n,from:a,blades:Math.ceil(cm[e]*Yv(a,e))}}),v0=(e,o,n)=>{let t=Math.imul(e,374761393)+Math.imul(o,668265263)+Math.imul(n,1274126177)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},x0=(e,o,n)=>{let t=Math.floor(e),r=Math.floor(o),a=e-t,s=o-r,c=a*a*(3-2*a),u=s*s*(3-2*s),h=(m,f,d)=>m+(f-m)*d;return h(h(v0(t,r,n),v0(t+1,r,n),c),h(v0(t,r+1,n),v0(t+1,r+1,n),c),u)};function Xv(e,o){let n=.42*x0(.23*e+.11*o,.23*o-.11*e,1)+.33*x0(.61*e-.34*o,.61*o+.34*e,2)+.25*x0(.9*e+1.25*o,.9*o-1.25*e,3);return[Math.min(1,Math.max(0,(n-.5)*1.9+.5)),x0(.31*e-.2*o,.31*o+.2*e,4)]}function lm(e,o,n,t=320){let r=new Uint16Array(t*t*4),a=cs.toHalfFloat;for(let c=0,u=0;c<t;c++)for(let h=0;h<t;h++){let m=e.x+(h+.5)/t*e.z,f=e.y+(c+.5)/t*e.w,d=o(m,f);r[u++]=a(d),r[u++]=a(d>-.06?Math.max(-.5,Math.min(1,n(m,f))):-.5);let[A,l]=Xv(m,f);r[u++]=a(A),r[u++]=a(l)}let s=new la(r,t,t,tn,Ro);return s.magFilter=s.minFilter=en,s.generateMipmaps=!1,s.needsUpdate=!0,s.name="turf-map",s}var $v=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${Bl} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${Bl}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.155,.045,sqrt(float(whose)/${Bl}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
  vec2 root=aSquare.xy+fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910))+.10*(h.xy-.5);
  if(g.z>.40){ from=wide*pow(h.x,.62)*vec2(cos(turn),sin(turn)); root=heart+from; } else { from=vec2(0.); tuft=vec3(h.y,h.z,.55*g.x+.15); }
  vec2 off=root-cameraPosition.xz; vec4 soil=texture2D(uTurf,(root-uGroundBox.xy)/uGroundBox.zw);
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(uFull/max(length(vec3(clamp(root,aSquare.xy,aSquare.xy+1.)-cameraPosition.xz,cameraPosition.y-soil.r)),uFull),1.45);
  #ifdef EASED
  float grow=clamp((share-rank)/(.90*share),0.,1.)*(1.-smoothstep(.40,1.,d/uReach));
  #else
  float grow=clamp((share-rank)/(.30*share),0.,1.)*(1.-smoothstep(.62,1.,d/uReach));
  #endif
  if(grow<=0.||soil.g<=.01)return;
  float sink, slim, held=groundBladeScale(root,d,sink,slim);

  vec2 trod=footTraffic(root); float worn=dot(trod,vec2(.69,.31)), tough=.55*tuft.y+.45*h.x;
  if(worn>.002){ if(worn>.215+.24*tough*tough*tough+.09*tough)return; held=mix(1.,.46,smoothstep(.02,.36,worn))*(.72+.56*tuft.y); sink=-.05*smoothstep(.23,.69,worn); }
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05)return;

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.130+.17*h.y*h.y+.060*h.x)*(.56+.86*tuft.z*tuft.z+.18*tuft.x)*(.64+.72*swell)*mix(.74,1.12,hill)*held*smoothstep(.0,.28,soil.g)*mix(.66,1.,smoothstep(.05,.36,soil.r))*mix(.55,1.,rim);

  #ifndef EASED
  L*=grow;
  #endif
  if(L<mix(.045,.012,smoothstep(.06,.14,soil.r)))return;
  #ifdef EASED
  float seen=smoothstep(0.,1.,grow); L*=min(1.,3.*grow)*(.55+.45*grow);
  #endif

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
  broad*=1.08*look.x;
  #else
  broad*=(1.-pow(t,2.2))*mix(.62,1.,smoothstep(0.,.30,t));
  #endif

  float bare=smoothstep(.13,.32,worn)*(1.-smoothstep(.02,.36,t)); broad*=1.-.62*bare;
  at.xz+=normalize(mix(flat_,cross_,.45))*side*broad;
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);

  vec3 c=mix(vec3(.205,.375,.100),vec3(.330,.455,.125),.55*h.y+.45*tuft.y); c=mix(c,vec3(.52,.47,.20),step(.955,h.x)*.7);
  c=groundPaint(sceneMeadowPigment(c,root),root);
  float deep=smoothstep(.02,mix(.92,.66,hill),t), lit_=t*t, thick=smoothstep(.10,.45,held)*(1.-.75*smoothstep(.35,.95,d/uReach)), most=mix(.45,1.,thick);
  #ifdef EASED
  deep=look.y; lit_=look.z*seen; most*=seen;
  #endif
  c*=mix(vec3(1.),mix(vec3(.17,.28,.27),mix(vec3(1.02,1.12,.98),vec3(1.52,1.49,1.08),hill),deep),most); c+=vec3(.044,.060,.018)*lit_*(.5+.5*h.y)*(.4+.6*hill); c=mix(c,vec3(.56,.375,.165),.80*bare);
  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.24,.36,.10)*through*through*through*t;
  c*=1.+.16*t*dot(way,normalize(sun.xz)); c*=1.+gust*vec3(.62,.52,.30)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);
  vC=sceneTurfSoft(c*sceneTurfLight(lit)*sceneTurfTint(lit),0.);
}
`,Zv=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,ex=[],y0=[],tx=(e,o)=>e.d-o.d;function ox(e,o,n,t,r){for(let a=0;a<e.length;a++){let{normal:s,constant:c}=e[a];if(!(s.x*(o+(s.x>0?Wt+.35:-.35))+s.y*(s.y>0?r+.35:t)+s.z*(n+(s.z>0?Wt+.35:-.35))+c>0))return!1}return!0}function nx(e,o,n,t,r,a){let s=n.at(-1).to,c=Math.floor((e.x-s)/Wt),u=Math.floor((e.x+s)/Wt),h=Math.floor((e.z-s)/Wt),m=Math.floor((e.z+s)/Wt),f=0;for(let d=c;d<=u;d++)for(let A=h;A<=m;A++){let l=d*Wt,p=A*Wt,g=Math.max(l-e.x,0,e.x-l-Wt),I=Math.max(p-e.z,0,e.z-p-Wt);if(g*g+I*I>s*s*1.0001)continue;let w=t(l,p),x=r(l,p);if(x<w)continue;let E=Math.max(w-e.y,0,e.y-x),y=Math.sqrt(g*g+E*E+I*I);if(y>=s||o&&!ox(o,l,p,w,x))continue;let v=ex[f]||={x:.5,z:.5,d:.5,level:0},i=0;for(;i<n.length&&!(y<n[i].to);)i++;v.x=l,v.z=p,v.d=y,v.level=i,y0[f++]=v}y0.length=f,y0.sort(tx);for(let d=0;d<f;d++)a(y0[d]);return f}function Am(e,o,n,t){o.uTurf.value=n;let r=jv(e),a=new Go,s=new Ue,c=new Ao,u=new Me;a.name="fine_turf";let h=new zt({side:nt,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:ir+kn+bi+g0()+Rs+Id+t0+$v,fragmentShader:Zv,uniforms:{...o,uMost:{value:cm[e]},uReach:{value:r.at(-1).to},uFull:{value:Il[e]},uPx:{value:.001}}});h.name="fine turf";let m=n.image.width,f=cs.fromHalfFloat,d=new Map,A=(v,i)=>Math.round(v/Wt)*4096+Math.round(i/Wt);{let v=n.image.data;for(let i=0;i<m;i++)for(let B=0;B<m;B++){let C=(i*m+B)*4,b=f(v[C]);if(f(v[C+1])<=0||b<.05)continue;let S=t.x+(B+.5)/m*t.z,R=t.y+(i+.5)/m*t.w,T=A(Math.floor(S/Wt)*Wt,Math.floor(R/Wt)*Wt),L=d.get(T);L?(L[0]=Math.min(L[0],b),L[1]=Math.max(L[1],b)):d.set(T,[b,b])}}let l=(v,i)=>d.get(A(v,i))?.[0]??1,p=(v,i)=>d.get(A(v,i))?.[1]??0,g=r.map((v,i)=>{let B=new yf,C=r[i+1],b=e==="phone"?v.to+100*v.pairs+(C&&C.pairs<v.pairs?1e3*C.pairs:0):0,S=[],R=[],T=Math.ceil(Math.PI*((v.to/Wt+1.5)**2-Math.max(0,v.from/Wt-1)**2));for(let Q=0;Q<v.pairs;Q++){let D=Q/(v.pairs-1);S.push(D,-1,b,D,1,b),Q&&(R.push(Q*2-2,Q*2-1,Q*2),Q<v.pairs-1&&R.push(Q*2-1,Q*2+1,Q*2))}B.setAttribute("position",new $e(S,3)),B.setIndex(R);let L=new lf(new Float32Array(T*4),4,!1,v.blades);L.setUsage(hi),B.setAttribute("aSquare",L),B.instanceCount=0;let k=new He(B,h);return k.name="fine_turf",k.frustumCulled=k.castShadow=k.matrixAutoUpdate=!1,k.raycast=()=>{},k.renderOrder=-1,k.layers.set(im),a.add(k),{m:k,g:B,squares:L,most:T,count:0,blades:v.blades}}),I=()=>{for(let v of g)v.m.visible=v.count>0,v.g.instanceCount=v.count*v.blades,v.count&&(v.squares.clearUpdateRanges(),v.squares.addUpdateRange(0,v.count*4),v.squares.needsUpdate=!0)},w=({x:v,z:i,level:B})=>{let C=g[B];if(C.count>=C.most)return;let b=Math.sin(v*12.9898+i*78.233)*43758.5453,S=C.squares.array,R=C.count++*4;S[R]=v,S[R+1]=i,S[R+2]=b-Math.floor(b),S[R+3]=C.blades},x=new Map,E=(v,i)=>{let B=A(v,i),C=x.get(B);return C||x.set(B,C=new mt(new X(v-.35,l(v,i)-.05,i-.35),new X(v+Wt+.35,p(v,i)+.5,i+Wt+.35))),C},y={group:a,levels:r,material:h,on:!0,squares:0,update(v,i){if(a.visible=y.on&&v.position.y<24,!!a.visible){v.layers.enable(im),v.updateMatrixWorld(),c.setFromProjectionMatrix(s.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse)),i.getDrawingBufferSize(u),h.uniforms.uPx.value=2/(v.projectionMatrix.elements[5]*u.y);for(let B of g)B.count=0;y.squares=nx(v.position,c.planes,r,l,p,w),I()}},cut(v){if(!(!v||!a.visible)){y.squares=0;for(let i of g){let B=i.squares.array,C=0;for(let b=0;b<i.count;b++){let S=b*4;v.hides(E(B[S],B[S+1]))||(C!==b&&B.copyWithin(C*4,S,S+4),C++)}i.count=C,y.squares+=C}I()}}};return y}var rx=e=>e!==0&&(e&1)===0,fm=(e,o)=>e?o?Math.max(2,e&-2):e|1:0,um=(e,o,n)=>(e===4||e===6)&&o.length===(e-2)*3&&n.startsWith(o.join()+",");function dm(e,o,n,t,r,a){if(e.getY(o+n-1)===e.getY(o)&&e.getX(o+n-1)===e.getX(o))return 0;let s=t+Math.min(e.getY(o),e.getY(o+1))*a.y-r;if(!(s>.05&&s<.8))return 0;for(let c=o;c<o+2;c++)e.setY(c,e.getY(c)-(s+.02)/a.y);return s}function hm(e,o,n,t,r){let a=1/0,s=-1/0;for(let u=o;u<o+n;u++){let h=e.getY(u);h<a&&(a=h),h>s&&(s=h)}let c=t+a*r;return c>.03&&c<1&&(s-a)*r>.02?c+.02:0}function mm(e,o,n){let t=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<o.length;r++){let a=3*(o[r]+n[r]-2),s=a+3,c=a-6,u=a-3,h=0,m=0;for(let d=0;d<3;d++){let A=e[a+d]+e[s+d]-e[c+d]-e[u+d],l=e[s+d]-e[a+d];h+=A*A/4,m+=l*l}let f=Math.min(.8,.9*Math.sqrt(m)/Math.max(1,Math.sqrt(h)));for(let d=0;d<3;d++){let A=(e[a+d]+e[s+d])/2,l=A+f*(A-(e[c+d]+e[u+d])/2),p=.03*(e[s+d]-e[a+d]);e[a+d]=t(l-p),e[s+d]=t(l+p)}}}var ax=.27,sx=.23,bl=.22;function pm(e,o,n,t){let r=0,a=[0,0,0,0];for(let s=n;s<t;){if(!rx(o[s*4+3])){s++;continue}let c=s*3;s+=8;let u=0,h=0,m=!1,f=0,d=0,A=0,l=0,p=0,g=0;for(let y=0;y<4;y++){let v=c+y*6,i=e[v+3]-e[v],B=e[v+4]-e[v+1],C=e[v+5]-e[v+2],b=(e[v]+e[v+3])/2,S=(e[v+1]+e[v+4])/2,R=(e[v+2]+e[v+5])/2;a[y]=Math.sqrt(i*i+B*B+C*C),a[y]>h&&(h=a[y]),y&&(u+=Math.sqrt((b-l)**2+(S-p)**2+(R-g)**2),i*f+B*d+C*A<0&&(m=!0)),f=i,d=B,A=C,l=b,p=S,g=R}if(!u||!m&&h<=ax*u&&a[3]<=bl*1.6*h)continue;r++;let I=Math.min(1,sx*u/h),w=0,x=0,E=0;for(let y=0;y<4;y++){let v=c+y*6,i=(e[v+3]-e[v])*w+(e[v+4]-e[v+1])*x+(e[v+5]-e[v+2])*E<0?-1:1,B=i*.5*I*(y===3&&a[3]>bl*h?bl*h/a[3]:1);for(let C=0;C<3;C++){let b=(e[v+C]+e[v+C+3])/2,S=B*(e[v+C+3]-e[v+C]);e[v+C]=Math.round(b-S),e[v+C+3]=Math.round(b+S)}w=e[v+3]-e[v],x=e[v+4]-e[v+1],E=e[v+5]-e[v+2]}}return r}var ix=2.823529411764706,cx=2,lx=130,Cl=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function gm(e,o,n=0,t=65536){let{nb:r,cnt:a,pat:s,root:c,phase:u,pos:h,hf:m,col:f}=e,d=new Uint32Array(r+1),A=new Map,l=new Map;for(let y=0;y<r;y++)d[y+1]=d[y]+a[y];let p=y=>s[y]*16+a[y],g=(y,v)=>(y+512)*1024+v+512,I=y=>[c[y*3]*1,c[y*3+2]*.68];for(let y=0;y<r;y++)if(u[y]<o){let[v,i]=I(y),B=g(Math.floor(v/256),Math.floor(i/256)),C=A.get(B);C||A.set(B,C=[]),C.push(y),C=l.get(p(y)),C||l.set(p(y),C=[]),C.push(y)}let w=new Float32Array(r);for(let y=0;y<r;y++)if(u[y]<o){let v=255;for(let i=d[y];i<d[y+1];i++)v=Math.min(v,m[i*4]);w[y]=v*ix}let x=(y,v,i)=>{let B=c[y*3+1]*.033,C=Math.floor(v/256),b=Math.floor(i/256),S=0,R=0;for(let T=C-1;T<=C+1;T++)for(let L=b-1;L<=b+1;L++)for(let k of A.get(g(T,L))||[]){if(w[k]>600)continue;let Q=c[k*3]*1-v,D=c[k*3+2]*.68-i,M=1/(Q*Q+D*D+900);S+=M*(c[k*3+1]*.033-w[k]),R+=M}return R?B-S/R:0},E=0;for(let y=0;y<r;y++){if(u[y]<o||u[y]>=t)continue;let[v,i]=I(y),B=Cl(n+y),C=Cl(n+y+1540483477),b=B*6.283185307179586,S=380+380*C,R=v+S*Math.cos(b),T=i+S*Math.sin(b),L=p(y),k=-1,Q=1/0,D=Math.floor(R/256),M=Math.floor(T/256),z=x(y,v,i);if(z>lx)continue;for(let Z=0;Z<=3&&(Z-1)*256<Q;Z++)for(let te=D-Z;te<=D+Z;te++)for(let se=M-Z;se<=M+Z;se++)if(Math.max(Math.abs(te-D),Math.abs(se-M))===Z)for(let ee of A.get(g(te,se))||[]){if(p(ee)!==L)continue;let _=Math.hypot(c[ee*3]*1-R,c[ee*3+2]*.68-T)+cx*Math.abs(w[ee]-z);_<Q&&(Q=_,k=ee)}if(k<0){let Z=l.get(L);if(!Z)continue;k=Z[Math.floor(C*Z.length)]}let N=(Cl(n+y+461845907)-.5)*.9,W=Math.cos(N),$=Math.sin(N),Y=d[y]*4,re=d[k]*4,U=a[y]*4;for(let Z=0;Z<U;Z+=4){let te=h[re+Z],se=h[re+Z+2];h[Y+Z]=Math.round(W*te+$*se),h[Y+Z+1]=h[re+Z+1],h[Y+Z+2]=Math.round(W*se-$*te),m[Y+Z]=m[re+Z],f[Y+Z]=f[re+Z],f[Y+Z+1]=f[re+Z+1],f[Y+Z+2]=f[re+Z+2]}E++}return E}var Rl="ISOLA_meadow_codec",Ax=843271497,Ml=11,w0=1<<Ml,vm=1<<23,E0=64,Ql=E0+88,fx=0,ux=1,dx=11,hx=12,mx=13,px=14,gx=24,Em=32,Bm=Em+128,Im=Bm+64,bm=Im+48,xm=bm+8;var ym=e=>e>>>1^-(e&1),vx=255/720,Cm=8192,kl=32768,xx=e=>{let o=Math.imul(e^e>>>16^1013904242,73244475);return o=Math.imul(o^o>>>15,739982445),o^=o>>>14,(o>>>8)%65535};function B0(e,o,n){e[o]=n-.5,e[o+1]=n+.5}function b0(e,o,n,t){return Math.round((n-(e[o]+e[o+1])*.5)*t)}function I0(e,o,n,t,r){let a=b0(e,o,n,r),s=n-.5-a*t,c=n+.5-a*t,u=s>e[o]?s:e[o],h=c<e[o+1]?c:e[o+1];return u<h?(e[o]=u,e[o+1]=h,!0):(e[o]=s,e[o+1]=c,!1)}var yx=(e,o)=>e>>o&1&&e>>o+1===0;function Sl(e,o,n,t,r,a,s){let c=new Float64Array(2),u=!1;for(let h=0;h<n;h++){if(yx(s,h))continue;if(!u){B0(c,0,e[(o+h)*4+t]),u=!0;continue}let m=e[(o+h)*4+t],f=b0(c,0,m,a),d=Math.round(f*r+c[0]),A=Math.round(f*r+c[1]);if(m!==d&&(m!==A||A===d)||!I0(c,0,m,r,a))return 0}return 1}function wx(e,o,n){let t=255;for(let a=0;a<n;a++)e[(o+a)*4]<t&&(t=e[(o+a)*4]);let r=0;for(let a=0;a<n;a++)e[(o+a)*4]===t&&(r|=1<<a);return r}function Ex(e,o,n,t){let{nb:r,cnt:a,pat:s,root:c}=n,u=0,h=0,m=0;for(let d=0;d<r;d++){let A=a[d]=e.res(fx,8,a[d]);s[d]=e.res(ux+(A<9?A:9),0,s[d]),u=c[d*3]=e.res(dx,u,c[d*3]),h=c[d*3+1]=e.res(hx,h,c[d*3+1]),m=c[d*3+2]=e.res(mx,m,c[d*3+2])}let f=new Uint32Array(r+1);for(let d=0;d<r;d++)f[d+1]=f[d]+a[d];wm(e,n,t,f,!0),o&&wm(o,n,t,f,!1)}function wm(e,o,n,t,r){let{nb:a,cnt:s,pat:c,phase:u,pos:h,hf:m,col:f}=o,d=e.enc,A=n.w,l=n.cw,p=n.cs,g=[n.step[0],n.step[2],n.step[1]],I=g.map(b=>1/b),w=new Float64Array(24),x=new Float64Array(32),E=new Float64Array(6),y=new Float64Array(3),v=[];for(let b of Object.keys(A)){let S=new Float64Array(256);A[b].forEach((R,T)=>{R&&R.forEach((L,k)=>L.forEach((Q,D)=>{S[(T*4+k)*8+D]=Q}))}),v[b]=S}let i=128,B=128,C=128;for(let b=0;b<a;b++){if(u[b]<Cm!==r)continue;let S=t[b],R=s[b],T=c[b],L=T===0&&R===8?0:1,k=v[T],Q=l[T],D=e.res(px+(R<9?R:9),3,d?wx(m,S,R):0),M=e.res(gx+L,5,d?Sl(h,S,R,0,g[0],I[0],D)|Sl(h,S,R,1,g[1],I[1],D)<<1|Sl(h,S,R,2,g[2],I[2],D)<<2:0),z=0,N=0,W=0,$=!1;for(let U=0;U<R;U++){let Z=(S+U)*4,te=D>>U&1,se=te&&D>>U+1===0,ee=Em+(L*8+(U<7?U:7))*8;if(se)h[Z]=e.res(ee+6,-z,h[Z]),h[Z+2]=e.res(ee+6,-W,h[Z+2]),h[Z+1]=e.res(ee+6,-N,h[Z+1]);else{if(U===0)y[0]=0,y[1]=0,y[2]=0;else if(k){let K=w[0],V=w[1],G=w[2],H=U*32;for(let O=1;O<U;O++){let ne=x[O*4],ie=x[O*4+1],oe=x[O*4+2],ce=k[H+O-1],ue=k[H+8+O-1];K+=ce*ne-ue*oe,G+=ce*oe+ue*ne,V+=k[H+16+O-1]*ie+k[H+24+O-1]*x[O*4+3]}y[0]=K,y[1]=V,y[2]=G}else y[0]=w[(U-1)*3],y[1]=w[(U-1)*3+1],y[2]=w[(U-1)*3+2];for(let K=0;K<3;K++){let V=Z+K;if($&&M>>K&1){let G=g[K],H=e.res(ee+3+K,b0(E,K*2,y[K],I[K]),d?b0(E,K*2,h[V],I[K]):0),O=H*G+E[K*2],ne=H*G+E[K*2+1],ie=Math.round(O),oe=Math.round(ne);if(ie===oe)h[V]=ie;else{let ce=(ie+.5-O)/(ne-O),ue=ce<0?0:ce>=1?7:Math.floor(ce*8);h[V]=ie+e.res(bm+ue,0,h[V]-ie)}}else h[V]=e.res(ee+K,Math.round(y[K]),h[V])}}let _=h[Z],F=h[Z+1],j=h[Z+2];if(w[U*3]=_,w[U*3+1]=F,w[U*3+2]=j,U){let K=_-w[0],V=j-w[2];x[U*4]=K,x[U*4+1]=F-w[1],x[U*4+2]=V,x[U*4+3]=Math.sqrt(K*K+V*V)}te&&(z+=_,N+=F,W+=j),!se&&($?(M&1&&I0(E,0,_,g[0],I[0]),M&2&&I0(E,2,F,g[1],I[1]),M&4&&I0(E,4,j,g[2],I[2])):(B0(E,0,_),B0(E,2,F),B0(E,4,j),$=!0))}let Y=-1;for(let U=0;U<R;U++){let Z=(S+U)*4,te=D>>U&1,se=Bm+(L*8+(U<7?U:7))*4,ee;if(te&&Y>=0)ee=e.res(se,Y,m[Z]);else{let _=-1,F=-1;for(let K=U-1;K>=0;K--){let V=m[(S+K)*4];if(V>0&&V<255){_=K;break}F<0&&(F=K)}let j=_>=0?1:2;if(_<0&&(_=F),_>=0){let K=Math.round(m[(S+_)*4]+vx*(w[U*3+1]-w[_*3+1]));K=K<0?0:K>255?255:K,ee=e.res(se+j,K,m[Z])}else ee=e.res(se+3,0,m[Z])}m[Z]=ee,te&&Y<0&&(Y=ee)}let re=S*4;for(let U=0;U<R;U++){let Z=(S+U)*4,te=L*8+(U<7?U:7),se=Im+te*3,ee=Q&&Q[U],_,F,j;if(U===0)_=B,F=i,j=C;else if(ee){let ne=f[re],ie=f[re+1],oe=f[re+2],ce=ee[0],ue=ee[1],we=ee[2];F=ne+ce[U-1],_=ie+ue[U-1],j=oe+we[U-1];for(let ve=1;ve<U;ve++){let pe=re+ve*4;F+=ce[ve-1]*(f[pe]-ne),_+=ue[ve-1]*(f[pe+1]-ie),j+=we[ve-1]*(f[pe+2]-oe)}}else F=f[Z-4],_=f[Z-3],j=f[Z-2];let K=e.res(se+1,Math.round(_),f[Z+1]),V=K-_,G=p[te],H=e.res(se,Math.round(F+G[0]*V),f[Z]),O=e.res(se+2,Math.round(j+G[1]*V),f[Z+2]);f[Z]=H,f[Z+1]=K,f[Z+2]=O,U===0&&(i=H,B=K,C=O)}}}function Sm(e){let o=0,n=()=>{let s=0,c=0,u;do u=e[o++],s+=(u&127)*2**c,c+=7;while(u&128);return s},t=new Uint32Array(xm*Ql),r=new Uint8Array(xm*w0),a=n();for(let s=0;s<a;s++){let c=n(),u=n(),h=0,m=0;for(let f=0;f<u;f++){h+=n();let d=n();t[c*Ql+h]=d|m<<16,r.fill(h,c*w0+m,c*w0+m+d),m+=d}}return{fc:t,lut:r}}var C0=class{constructor(o,n,t){this.enc=!1,this.fc=o.fc,this.lut=o.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=t,this.bp=0,this.acc=0,this.nacc=0}raw(o){for(;this.nacc<o;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<o)-1;return this.acc>>>=o,this.nacc-=o,n}res(o,n){let t=this.x,r=t&w0-1,a=this.lut[o<<Ml|r],s=this.fc[o*Ql+a];if(t=(s&65535)*(t>>>Ml)+r-(s>>>16),t<vm){let h=this.buf;do t=(t<<8|h[this.p++])>>>0;while(t<vm)}if(this.x=t,a<E0)return n+ym(a);let c=a-E0,u=c>>2;return n+ym(((4|c&3)<<u|this.raw(u))+E0-4)}};function Mm(e){let o=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(o.buffer,o.byteOffset,o.byteLength);if(n.getUint32(0,!0)!==Ax)throw new Error("meadow codec: not a packed meadow (or an older one)");let t=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(o.subarray(8,8+t)));return r.body=8+t,r}function Bx(e,o){return{nb:e,nv:o,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(o*4),hf:new Uint8Array(o*4),col:new Uint8Array(o*4)}}function Qm(e,o,n,t,r,a=!1){let s=Bx(n.nb,n.nv);for(let c=0;c<n.nb;c++)s.phase[c]=xx(n.b0+c);return Ex(new C0(e,t.rans,t.bits),r?new C0(e,r.rans,r.bits):null,s,o),a&&!r&&gm(s,Cm,n.b0,a===!0?65536:a),Ix(s)}var Rm={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Ix(e){let{nb:o}=e,n=new Int16Array(o*4),t=new Uint16Array(o*2),r=new Uint8Array(o*4),a=new Uint8Array(o*4);for(let s=0;s<o;s++)n[s*4]=e.root[s*3],n[s*4+1]=e.root[s*3+1],n[s*4+2]=e.root[s*3+2],t[s*2]=e.phase[s],r[s*4]=e.cnt[s],a[s*4]=e.pat[s];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:t.buffer,count:r.buffer,pattern:a.buffer}}function Dl(e,o,n,t){let r=o instanceof Uint8Array?o:new Uint8Array(o),a=e.body+e.tablesLength+t.a,s={rans:r.subarray(a,a+t.aRans),bits:r.subarray(a+t.aRans,a+t.aRans+t.aBits)},c=null;if(n){let u=n instanceof Uint8Array?n:new Uint8Array(n);c={rans:u.subarray(t.b,t.b+t.bRans),bits:u.subarray(t.b+t.bRans,t.b+t.bRans+t.bBits)}}return{a:s,b:c}}function Tl(e,o){return(o instanceof Uint8Array?o:new Uint8Array(o)).subarray(e.body,e.body+e.tablesLength)}function bx(e){let o={},n=[];for(let[t,[r,a,s]]of Object.entries(Rm)){let c=r*a,u=s==="b",h=new Uint8Array((u?e.nb:e.nv)*c);n.push({name:t,dst:h,stride:c,blade:u}),o[t]=h.buffer}return{views:o,put(t,r){let a=e.segments[t];for(let{name:s,dst:c,stride:u,blade:h}of n)c.set(new Uint8Array(r[s]),(h?a.b0:a.v0)*u)}}}var km=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function Cx(e,o,{workerUrl:n,workers:t=4,twins:r=!1}={}){let a=Mm(e),s=a.segments,c=Math.min(s.length,t),u=bx(a),h=async()=>{let f=Sm(Tl(a,e));for(let[d,A]of s.entries()){await new Promise(g=>setTimeout(g,0));let{a:l,b:p}=Dl(a,e,o,A);u.put(d,Qm(f,a.params,A,l,p,r))}return{header:a,views:u.views}};if(!n||c<1||typeof Worker>"u")return h();let m=[];try{await new Promise((f,d)=>{let A=0,l=0,p=g=>{if(A>=s.length)return;let I=A++,{a:w,b:x}=Dl(a,e,o,s[I]),E={i:I,seg:s[I],params:a.params,twins:r,a:km(w),b:km(x)};g.tables||(E.tables=Tl(a,e).slice(),g.tables=!0),g.postMessage(E,[E.a.rans.buffer,E.a.bits.buffer,...E.b?[E.b.rans.buffer,E.b.bits.buffer]:[],...E.tables?[E.tables.buffer]:[]])};for(let g=0;g<c;g++){let I=new Worker(n,{type:"module"});I.onmessage=({data:w})=>{if(w.error){d(new Error("meadow worker: "+w.error));return}try{u.put(w.i,w.views)}catch(x){d(x);return}++l===s.length?f():p(I)},I.onerror=w=>d(w.error||new Error("meadow worker: "+(w.message||"failed to start"))),m.push(I),p(I)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),h()}finally{for(let f of m)f.terminate()}return{header:a,views:u.views}}var S0=class{constructor(o,n){this.name=Rl,this.parser=o,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(o){let n=this.parser.json.bufferViews[o].extensions?.[Rl];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(t=>{let r=performance.now();return Cx(t,this.opts.rest,this.opts).then(a=>(this.ms=performance.now()-r,a))})),this.decoded.then(t=>t.views[n.stream])):null}};async function Dm(e,o,n,t){let r=new Uint32Array(e.count+1),a=new Uint16Array(e.count),s=0;for(let c=0;c<e.count;c++){c&&!(c&16383)&&await t();let u=e.getX(c);r[c+1]=r[c]+u,a[c]=Math.round(o.getX(c)*65535),(!n||a[c]<32768||a[c]===65535)&&(s+=u)}return{fileStart:r,bph:a,capacity:s}}async function Tm(e,o,n,t,r=!1){let a=e.position,s=e.color,c=e._height4;if(Object.keys(e).length!==3||!a?.normalized||!s?.normalized||!c?.normalized||a.itemSize!==3||s.itemSize!==3||c.itemSize!==4||a.data?.stride!==4||s.data?.stride!==4||a.offset||s.offset||c.isInterleavedBufferAttribute||a.count!==s.count||a.count!==c.count||!(a.array instanceof Int16Array&&s.array instanceof Uint8Array&&c.array instanceof Uint8Array))return null;let u=a.array,h=s.array,m=c.array,f=o.length-1,d=o[f],A=r||d===a.count,l=A?u:new Int16Array(3*d),p=A?h:new Uint8Array(4*d);function g(I,w){let x=3*o[I],E=4*o[I];for(let y=I;y<w;y++){let v=4*o[y+1];for(let i=4*n[y];E<v;i+=4)l[x++]=u[i],l[x++]=u[i+1],l[x++]=u[i+2],p[E++]=h[i],p[E++]=h[i+1],p[E++]=h[i+2],p[E++]=m[i]}}for(let I=0;I<f;I+=8192)I&&await t(),g(I,Math.min(I+8192,f));return{position:new Qe(l.subarray(0,3*d),3,!0),paint(I,w,x){let E=new cf(p.subarray(4*w,4*x),4);I.setAttribute("color",new As(E,3,0,!0)),I.setAttribute("_height4",new As(E,1,3,!0))}}}var Sx=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let o=this.workerCreator();o.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=o}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,o){let n=this.workersResolve[e];if(n&&n(o),this.queue.length){let{resolve:t,msg:r,transfer:a}=this.queue.shift();this.workersResolve[e]=t,this.workers[e].postMessage(r,a)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,o){return new Promise(n=>{let t=this._getIdleWorker();t!==-1?(this._initWorker(t),this.workerStatus|=1<<t,this.workersResolve[t]=n,this.workers[t].postMessage(e,o)):this.queue.push({resolve:n,msg:e,transfer:o})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},Mx=0,Lm=2,Qx=1,zm=2,Rx=0,kx=1,Dx=10,Tx=0,Hm=9,Nm=15,Gm=16,Pm=22,Om=37,Wm=43,Um=76,qm=83,Vm=97,Km=100,Ym=103,Jm=109,jm=165,Xm=166,Lx=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},Ys=class{constructor(e,o,n,t){this._dataView=new DataView(e.buffer,e.byteOffset+o,n),this._littleEndian=t,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,o=0){let n=this._offset,t=0;for(;this._dataView.getUint8(this._offset)!==o&&t<e;)t++,this._offset++;return t<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,t)}},kE=new Uint8Array([0]),po=[171,75,84,88,32,50,48,187,13,10,26,10];function _m(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function zx(e){let o=new Uint8Array(e.buffer,e.byteOffset,po.length);if(o[0]!==po[0]||o[1]!==po[1]||o[2]!==po[2]||o[3]!==po[3]||o[4]!==po[4]||o[5]!==po[5]||o[6]!==po[6]||o[7]!==po[7]||o[8]!==po[8]||o[9]!==po[9]||o[10]!==po[10]||o[11]!==po[11])throw new Error("Missing KTX 2.0 identifier.");let n=new Lx,t=17*Uint32Array.BYTES_PER_ELEMENT,r=new Ys(e,po.length,t,!0);n.vkFormat=r._nextUint32(),n.typeSize=r._nextUint32(),n.pixelWidth=r._nextUint32(),n.pixelHeight=r._nextUint32(),n.pixelDepth=r._nextUint32(),n.layerCount=r._nextUint32(),n.faceCount=r._nextUint32();let a=r._nextUint32();n.supercompressionScheme=r._nextUint32();let s=r._nextUint32(),c=r._nextUint32(),u=r._nextUint32(),h=r._nextUint32(),m=r._nextUint64(),f=r._nextUint64(),d=new Ys(e,po.length+t,3*a*8,!0);for(let D=0;D<a;D++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+d._nextUint64(),d._nextUint64()),uncompressedByteLength:d._nextUint64()});let A=new Ys(e,s,c,!0),l={vendorId:A._skip(4)._nextUint16(),descriptorType:A._nextUint16(),versionNumber:A._nextUint16(),descriptorBlockSize:A._nextUint16(),colorModel:A._nextUint8(),colorPrimaries:A._nextUint8(),transferFunction:A._nextUint8(),flags:A._nextUint8(),texelBlockDimension:[A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8()],bytesPlane:[A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8()],samples:[]},p=(l.descriptorBlockSize/4-6)/4;for(let D=0;D<p;D++){let M={bitOffset:A._nextUint16(),bitLength:A._nextUint8(),channelType:A._nextUint8(),samplePosition:[A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&M.channelType?(M.sampleLower=A._nextInt32(),M.sampleUpper=A._nextInt32()):(M.sampleLower=A._nextUint32(),M.sampleUpper=A._nextUint32()),l.samples[D]=M}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(l);let g=new Ys(e,u,h,!0);for(;g._offset<h;){let D=g._nextUint32(),M=g._scan(D),z=_m(M),N=g._scan(D-M.byteLength);n.keyValue[z]=z.match(/^ktx/i)?_m(N):N,g._offset%4&&g._skip(4-g._offset%4)}if(f<=0)return n;let I=new Ys(e,m,f,!0),w=I._nextUint16(),x=I._nextUint16(),E=I._nextUint32(),y=I._nextUint32(),v=I._nextUint32(),i=I._nextUint32(),B=[];for(let D=0;D<a;D++)B.push({imageFlags:I._nextUint32(),rgbSliceByteOffset:I._nextUint32(),rgbSliceByteLength:I._nextUint32(),alphaSliceByteOffset:I._nextUint32(),alphaSliceByteLength:I._nextUint32()});let C=m+I._offset,b=C+E,S=b+y,R=S+v,T=new Uint8Array(e.buffer,e.byteOffset+C,E),L=new Uint8Array(e.buffer,e.byteOffset+b,y),k=new Uint8Array(e.buffer,e.byteOffset+S,v),Q=new Uint8Array(e.buffer,e.byteOffset+R,i);return n.globalData={endpointCount:w,selectorCount:x,imageDescs:B,endpointsData:T,selectorsData:L,tablesData:k,extendedData:Q},n}var Ll,Kn,Pl,zl={env:{emscripten_notify_memory_growth:function(e){Pl=new Uint8Array(Kn.exports.memory.buffer)}}},_x=class{init(){return Ll||(Ll=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Fm).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,zl)).then(this._init):WebAssembly.instantiate(Buffer.from(Fm,"base64"),zl).then(this._init),Ll)}_init(e){Kn=e.instance,zl.env.emscripten_notify_memory_growth(0)}decode(e,o=0){if(!Kn)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,t=Kn.exports.malloc(n);Pl.set(e,t),o=o||Number(Kn.exports.ZSTD_findDecompressedSize(t,n));let r=Kn.exports.malloc(o),a=Kn.exports.ZSTD_decompress(r,o,t,n),s=Pl.slice(r,r+a);return Kn.exports.free(t),Kn.exports.free(r),s}},Fm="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",_l=new WeakMap,Fl=0,Hl,Ur=class Js extends pf{constructor(o){super(o),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Sx,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(o){return this.transcoderPath=o,this}setWorkerLimit(o){return this.workerPool.setWorkerLimit(o),this}async detectSupportAsync(o){return this.workerConfig={astcSupported:await o.hasFeatureAsync("texture-compression-astc"),etc1Supported:await o.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await o.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await o.hasFeatureAsync("texture-compression-bc"),bptcSupported:await o.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await o.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(o){return o.isWebGPURenderer===!0?this.workerConfig={astcSupported:o.hasFeature("texture-compression-astc"),etc1Supported:o.hasFeature("texture-compression-etc1"),etc2Supported:o.hasFeature("texture-compression-etc2"),dxtSupported:o.hasFeature("texture-compression-bc"),bptcSupported:o.hasFeature("texture-compression-bptc"),pvrtcSupported:o.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:o.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:o.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:o.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:o.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:o.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:o.extensions.has("WEBGL_compressed_texture_pvrtc")||o.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let o=new wi(this.manager);o.setPath(this.transcoderPath),o.setWithCredentials(this.withCredentials);let n=o.loadAsync("basis_transcoder.js"),t=new wi(this.manager);t.setPath(this.transcoderPath),t.setResponseType("arraybuffer"),t.setWithCredentials(this.withCredentials);let r=t.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,r]).then(([a,s])=>{let c=Js.BasisWorker.toString(),u=["/* constants */","let _EngineFormat = "+JSON.stringify(Js.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(Js.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(Js.BasisFormat),"/* basis_transcoder.js */",a,"/* worker */",c.substring(c.indexOf("{")+1,c.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([u])),this.transcoderBinary=s,this.workerPool.setWorkerCreator(()=>{let h=new Worker(this.workerSourceURL),m=this.transcoderBinary.slice(0);return h.postMessage({type:"init",config:this.workerConfig,transcoderBinary:m},[m]),h})}),Fl>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Fl++}return this.transcoderPending}load(o,n,t,r){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let a=new wi(this.manager);a.setResponseType("arraybuffer"),a.setWithCredentials(this.withCredentials),a.load(o,s=>{if(_l.has(s))return _l.get(s).promise.then(n).catch(r);this._createTexture(s).then(c=>n?n(c):null).catch(r)},t,r)}_createTextureFrom(o,n){let{faces:t,width:r,height:a,format:s,type:c,error:u,dfdFlags:h}=o;if(c==="error")return Promise.reject(u);let m;if(n.faceCount===6)m=new hf(t,s,Bo);else{let f=t[0].mipmaps;m=n.layerCount>1?new df(f,r,a,n.layerCount,s,Bo):new ac(f,r,a,s,Bo)}return m.minFilter=t[0].mipmaps.length===1?en:di,m.magFilter=en,m.generateMipmaps=!1,m.needsUpdate=!0,m.colorSpace=$m(n),m.premultiplyAlpha=!!(h&Qx),m}async _createTexture(o,n={}){let t=zx(new Uint8Array(o));if(t.vkFormat!==Tx)return Hx(t);let r=n,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:o,taskConfig:r},[o])).then(s=>this._createTextureFrom(s.data,t));return _l.set(o,{promise:a}),a}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Fl--,this}};Ur.BasisFormat={ETC1S:0,UASTC_4x4:1};Ur.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};Ur.EngineFormat={RGBAFormat:tn,RGBA_ASTC_4x4_Format:JA,RGBA_BPTC_Format:jA,RGBA_ETC2_EAC_Format:YA,RGBA_PVRTC_4BPPV1_Format:qA,RGBA_S3TC_DXT5_Format:WA,RGB_ETC1_Format:VA,RGB_ETC2_Format:KA,RGB_PVRTC_4BPPV1_Format:UA,RGBA_S3TC_DXT1_Format:OA};Ur.BasisWorker=function(){let e,o,n,t=_EngineFormat,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(l){let p=l.data;switch(p.type){case"init":e=p.config,s(p.transcoderBinary);break;case"transcode":o.then(()=>{try{let{faces:g,buffers:I,width:w,height:x,hasAlpha:E,format:y,dfdFlags:v}=c(p.buffer);self.postMessage({type:"transcode",id:p.id,faces:g,width:w,height:x,hasAlpha:E,format:y,dfdFlags:v},I)}catch(g){console.error(g),self.postMessage({type:"error",id:p.id,error:g.message})}});break}});function s(l){o=new Promise(p=>{n={wasmBinary:l,onRuntimeInitialized:p},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(l){let p=new n.KTX2File(new Uint8Array(l));function g(){p.close(),p.delete()}if(!p.isValid())throw g(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let I=p.isUASTC()?a.UASTC_4x4:a.ETC1S,w=p.getWidth(),x=p.getHeight(),E=p.getLayers()||1,y=p.getLevels(),v=p.getFaces(),i=p.getHasAlpha(),B=p.getDFDFlags(),{transcoderFormat:C,engineFormat:b}=f(I,w,x,i);if(!w||!x||!y)throw g(),new Error("THREE.KTX2Loader:	Invalid texture");if(!p.startTranscoding())throw g(),new Error("THREE.KTX2Loader: .startTranscoding failed");let S=[],R=[];for(let T=0;T<v;T++){let L=[];for(let k=0;k<y;k++){let Q=[],D,M;for(let N=0;N<E;N++){let W=p.getImageLevelInfo(k,N,T);T===0&&k===0&&N===0&&(W.origWidth%4!==0||W.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),y>1?(D=W.origWidth,M=W.origHeight):(D=W.width,M=W.height);let $=new Uint8Array(p.getImageTranscodedSizeInBytes(k,N,0,C));if(!p.transcodeImage($,k,N,T,C,0,-1,-1))throw g(),new Error("THREE.KTX2Loader: .transcodeImage failed.");Q.push($)}let z=A(Q);L.push({data:z,width:D,height:M}),R.push(z.buffer)}S.push({mipmaps:L,width:w,height:x,format:b})}return g(),{faces:S,buffers:R,width:w,height:x,hasAlpha:i,format:b,dfdFlags:B}}let u=[{if:"astcSupported",basisFormat:[a.UASTC_4x4],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[t.RGBA_ASTC_4x4_Format,t.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[t.RGBA_BPTC_Format,t.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.BC1,r.BC3],engineFormat:[t.RGBA_S3TC_DXT1_Format,t.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[t.RGB_ETC2_Format,t.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.ETC1],engineFormat:[t.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[t.RGB_PVRTC_4BPPV1_Format,t.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],h=u.sort(function(l,p){return l.priorityETC1S-p.priorityETC1S}),m=u.sort(function(l,p){return l.priorityUASTC-p.priorityUASTC});function f(l,p,g,I){let w,x,E=l===a.ETC1S?h:m;for(let y=0;y<E.length;y++){let v=E[y];if(e[v.if]&&v.basisFormat.includes(l)&&!(I&&v.transcoderFormat.length<2)&&!(v.needsPowerOfTwo&&!(d(p)&&d(g))))return w=v.transcoderFormat[I?1:0],x=v.engineFormat[I?1:0],{transcoderFormat:w,engineFormat:x}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),w=r.RGBA32,x=t.RGBAFormat,{transcoderFormat:w,engineFormat:x}}function d(l){return l<=2?!0:(l&l-1)===0&&l!==0}function A(l){if(l.length===1)return l[0];let p=0;for(let w=0;w<l.length;w++){let x=l[w];p+=x.byteLength}let g=new Uint8Array(p),I=0;for(let w=0;w<l.length;w++){let x=l[w];g.set(x,I),I+=x.byteLength}return g}};var Fx=new Set([tn,aa,ra]),Nl={[Jm]:tn,[Vm]:tn,[Om]:tn,[Wm]:tn,[Ym]:aa,[qm]:aa,[Gm]:aa,[Pm]:aa,[Km]:ra,[Um]:ra,[Nm]:ra,[Hm]:ra,[Xm]:oc,[jm]:oc},Gl={[Jm]:ss,[Vm]:Ro,[Om]:Bo,[Wm]:Bo,[Ym]:ss,[qm]:Ro,[Gm]:Bo,[Pm]:Bo,[Km]:ss,[Um]:Ro,[Nm]:Bo,[Hm]:Bo,[Xm]:Bo,[jm]:Bo};async function Hx(e){let{vkFormat:o}=e;if(Nl[o]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===Lm&&(Hl||(Hl=new Promise(async a=>{let s=new _x;await s.init(),a(s)})),n=await Hl);let t=[];for(let a=0;a<e.levels.length;a++){let s=Math.max(1,e.pixelWidth>>a),c=Math.max(1,e.pixelHeight>>a),u=e.pixelDepth?Math.max(1,e.pixelDepth>>a):0,h=e.levels[a],m;if(e.supercompressionScheme===Mx)m=h.levelData;else if(e.supercompressionScheme===Lm)m=n.decode(h.levelData,h.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;Gl[o]===ss?f=new Float32Array(m.buffer,m.byteOffset,m.byteLength/Float32Array.BYTES_PER_ELEMENT):Gl[o]===Ro?f=new Uint16Array(m.buffer,m.byteOffset,m.byteLength/Uint16Array.BYTES_PER_ELEMENT):f=m,t.push({data:f,width:s,height:c,depth:u})}let r;if(Fx.has(Nl[o]))r=e.pixelDepth===0?new la(t[0].data,e.pixelWidth,e.pixelHeight):new tf(t[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");r=new ac(t,e.pixelWidth,e.pixelHeight)}return r.mipmaps=t,r.type=Gl[o],r.format=Nl[o],r.colorSpace=$m(e),r.needsUpdate=!0,Promise.resolve(r)}function $m(e){let o=e.dataFormatDescriptor[0];return o.colorPrimaries===kx?o.transferFunction===zm?Io:XA:o.colorPrimaries===Dx?o.transferFunction===zm?$A:ZA:o.colorPrimaries===Rx?nc:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${o.colorPrimaries}"`),nc)}var wr=e=>+(e/1048576).toFixed(1),M0="isola-visit";function Zm(e){let o=e.isInterleavedBufferAttribute?e.data:e;return o.array?o.array.BYTES_PER_ELEMENT:o.userData&&o.userData.bpe||(e.normalized?2:4)}function Nx(e){let o=new Set,n=0,t={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let a=r.geometry,s=0;for(let u of Object.values(a.attributes)){let h=u.isInterleavedBufferAttribute?u.data:u;o.has(h)||(o.add(h),s+=(u.isInterleavedBufferAttribute?h.stride*h.count:u.count*u.itemSize)*Zm(u))}a.index&&!o.has(a.index)&&(o.add(a.index),s+=a.index.count*Zm(a.index)),n+=s;let c=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";t[c]=(t[c]||0)+s}),{bytes:n,by:t}}function Gx(e,o=[]){let n=new Set,t=0,r=[],a=s=>{if(!s||!s.isTexture||s.isRenderTargetTexture||n.has(s)||!s.image)return;n.add(s);let c=s.image,u=c.width||0,h=c.height||0;if(!u||!h)return;let m=u*h*(s.isCompressedTexture?1:4)*(s.generateMipmaps||s.isCompressedTexture&&s.mipmaps&&s.mipmaps.length>1?4/3:1);t+=m,r.push({name:s.name||(c.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:u,h,mb:wr(m)})};e.traverse(s=>{let c=s.material?[].concat(s.material):[];for(let u of c){for(let h of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])a(u[h]);if(u.uniforms)for(let h of Object.values(u.uniforms))a(h&&h.value)}});for(let s of o)a(s);return r.sort((s,c)=>c.mb-s.mb),{bytes:t,list:r}}function ep(e){let{renderer:o,scene:n}=e,t=[],r=!1,a=null;try{let m=localStorage.getItem(M0);(m==="loading"||m==="ready")&&(a="died while "+m),localStorage.setItem(M0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(M0,"left")}catch{}});let s=null,c=-1e9,u=(m=!0)=>{let f=performance.now();(m||!s||f-c>1e4)&&(s={geo:Nx(n),tex:Gx(n,e.extraTextures||[])},c=f);let{geo:d,tex:A}=s,l=(e.targets?e.targets():[]).map(v=>({...v,mb:wr(v.w*v.h*v.bpp)})),p=+l.reduce((v,i)=>v+i.mb,0).toFixed(1),g=t.slice().sort((v,i)=>v-i),I=g.length?{median:+g[g.length>>1].toFixed(1),p90:+g[Math.floor(g.length*.9)].toFixed(1),n:g.length}:null,w=performance.memory?wr(performance.memory.usedJSHeapSize):null,x=e.load?e.load():{},E=v=>x[v]===void 0?null:Math.round(x[v]-x.t0),y=o.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+o.getPixelRatio().toFixed(2),canvas:[y.width,y.height],css:[innerWidth,innerHeight],geometryMB:wr(d.bytes),geometryBy:Object.fromEntries(Object.entries(d.by).sort((v,i)=>i[1]-v[1]).slice(0,12).map(([v,i])=>[v,wr(i)])),texturesMB:wr(A.bytes),textures:A.list.slice(0,12),targetsMB:p,targets:l,totalMB:+(wr(d.bytes)+wr(A.bytes)+p+(w||0)).toFixed(0),heapMB:w,frame:I,programs:(o.info.programs||[]).length,load:{fetched:E("fetched"),parsed:E("parsed"),meadow:E("meadow"),visited:E("visited"),ready:E("ready"),meadowFetched:E("meadowFetched"),meadowReady:E("meadowReady")},ready:r,lastVisit:a}};window.STATS=()=>u(!0);let h=null;if(e.overlay){h=document.createElement("pre"),h.id="stats",h.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(h);let m=()=>{let f=u(!1),d=f.tier||{};h.textContent=[`${f.build}  ${d.memory?"phone tier":"desktop tier"}${d.touch?" touch":""}  dpr ${f.dpr}  ${f.canvas[0]}x${f.canvas[1]}`,`gpu  geo ${f.geometryMB} + tex ${f.texturesMB} + targets ${f.targetsMB}${f.heapMB!=null?" + heap "+f.heapMB:""} = ${f.totalMB} MB`,`frame ${f.frame?f.frame.median+" ms (p90 "+f.frame.p90+")":"-"}  programs ${f.programs}${d.applied&&d.applied.length?"  ladder "+JSON.stringify(d.applied):""}`,`load  fetch ${f.load.fetched}  parse ${f.load.parsed}  build ${f.load.visited}  ready ${f.load.ready} ms  meadow ${f.load.meadowReady} ms`,f.lastVisit?`last visit: ${f.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(m,1e3),setTimeout(m,100)}return{frame(m){m>0&&m<500&&(t.push(m),t.length>240&&t.shift())},ready(){r=!0;try{localStorage.setItem(M0,"ready")}catch{}},snapshot:u}}function tp({camera:e,grid:o,eye:n=1.8,pad:t=1.3}){let r={grid:o,boxes:[],lines:[],trunk:null,eye:n,pad:t};function a(A){let p=A.geometry.attributes.position;A.updateWorldMatrix(!0,!1);let g=new X,I=new mt().setFromObject(A),w={N:112,x0:I.min.x,z0:I.min.z,cw:(I.max.x-I.min.x)/112,ch:(I.max.z-I.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let x=0;x<p.count;x++){g.fromBufferAttribute(p,x).applyMatrix4(A.matrixWorld);let E=Math.min(111,Math.max(0,Math.floor((g.x-w.x0)/w.cw))),v=Math.min(111,Math.max(0,Math.floor((g.z-w.z0)/w.ch)))*112+E;g.y>w.h[v]&&(w.h[v]=g.y)}for(let x=0;x<6;x++){let E=w.h.slice();for(let y=0;y<112;y++)for(let v=0;v<112;v++){let i=y*112+v;if(E[i]>-1e8)continue;let B=-1e9;for(let[C,b]of[[1,0],[-1,0],[0,1],[0,-1]]){let S=v+C,R=y+b;if(S<0||R<0||S>=112||R>=112)continue;let T=E[R*112+S];T>B&&(B=T)}B>-1e8&&(w.h[i]=B)}}for(let x=0;x<12544;x++)w.h[x]<-1e8&&(w.h[x]=0);r.grid=w}function s(A,l){let p=r.grid;if(!p)return 0;let g=(A-p.x0)/p.cw-.5,I=(l-p.z0)/p.ch-.5;if(g<-1||I<-1||g>p.N||I>p.N)return 0;let w=Math.min(p.N-2,Math.max(0,Math.floor(g))),x=Math.min(p.N-2,Math.max(0,Math.floor(I))),E=Math.min(1,Math.max(0,g-w)),y=Math.min(1,Math.max(0,I-x)),v=p.h,i=p.N,B=v[x*i+w]*(1-E)+v[x*i+w+1]*E,C=v[(x+1)*i+w]*(1-E)+v[(x+1)*i+w+1]*E;return B*(1-y)+C*y}let c=new X,u=new X;function h(A,l,p){A.updateWorldMatrix(!0,!1),A.geometry.computeBoundingBox();let g=new X;A.matrixWorld.decompose(new X,new Jt,g);let I=A.geometry.boundingBox.clone();I.min.x-=l/g.x,I.max.x+=l/g.x,I.min.y-=l/g.y,I.max.y+=l/g.y,I.min.z-=l/g.z,I.max.z+=l/g.z,r.boxes.push({mat:A.matrixWorld.clone(),inv:A.matrixWorld.clone().invert(),bb:I,tag:p})}function m(A,l){A.updateWorldMatrix(!0,!1);let p=A.geometry.attributes.position,g=new X,I=[],w=0,x=0,E=-1e9;for(let T=0;T<p.count;T+=Math.max(1,Math.floor(p.count/2e3)))g.fromBufferAttribute(p,T).applyMatrix4(A.matrixWorld),I.push([g.x,g.z]),w+=g.x,x+=g.z,E=Math.max(E,g.y);w/=I.length,x/=I.length;let y=0,v=0,i=0;for(let[T,L]of I)y+=(T-w)**2,v+=(T-w)*(L-x),i+=(L-x)**2;let B=.5*Math.atan2(2*v,y-i),C=Math.cos(B),b=Math.sin(B),S=1e9,R=-1e9;for(let[T,L]of I){let k=(T-w)*C+(L-x)*b;S=Math.min(S,k),R=Math.max(R,k)}r.lines.push({ax:w+C*S,az:x+b*S,bx:w+C*R,bz:x+b*R,r:l,top:E+l})}function f(A,l){let p=A.dot(l);p<0&&A.addScaledVector(l,-p)}function d(A){let l=e.position;for(let I of r.boxes){if(c.copy(l).applyMatrix4(I.inv),!I.bb.containsPoint(c))continue;let w=[c.x-I.bb.min.x,I.bb.max.x-c.x,1/0,I.bb.max.y-c.y,c.z-I.bb.min.z,I.bb.max.z-c.z],x=0;for(let E=1;E<6;E++)w[E]<w[x]&&(x=E);x===0?c.x=I.bb.min.x:x===1?c.x=I.bb.max.x:x===3?c.y=I.bb.max.y:x===4?c.z=I.bb.min.z:c.z=I.bb.max.z,l.copy(c.applyMatrix4(I.mat)),A&&(u.set(x===0?-1:x===1?1:0,x===3?1:0,x===4?-1:x===5?1:0).transformDirection(I.mat),f(A,u))}for(let I of r.lines){if(l.y>I.top)continue;let w=I.bx-I.ax,x=I.bz-I.az,E=w*w+x*x||1,y=Math.min(1,Math.max(0,((l.x-I.ax)*w+(l.z-I.az)*x)/E)),v=l.x-(I.ax+y*w),i=l.z-(I.az+y*x),B=Math.hypot(v,i);if(B<I.r){let C=I.r/Math.max(B,1e-4);l.x=I.ax+y*w+v*C,l.z=I.az+y*x+i*C,A&&B>1e-4&&f(A,u.set(v/B,0,i/B))}}let p=r.trunk;if(p&&l.y<p.top){let I=l.x-p.x,w=l.z-p.z,x=Math.hypot(I,w);if(x<p.r){let E=p.r/Math.max(x,1e-4);l.x=p.x+I*E,l.z=p.z+w*E,A&&x>1e-4&&f(A,u.set(I/x,0,w/x))}}let g=Math.max(1.2,s(l.x,l.z)+r.eye);l.y<g&&(l.y=g,A&&A.y<0&&(A.y=0))}return{COLLIDE:r,groundY:s,registerBox:h,registerLine:m,buildGroundGrid:a,collideCamera:d}}function op({camera:e,controls:o,canvas:n,hud:t,stickEl:r,turnEl:a,collideCamera:s,fov0:c,touchFirst:u,onHeroKey:h,groundY:m=null,locked:f=()=>!1}){let d=t,A=0,l={on:!0,vel:new X,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:c,hand:1};function p(){let M=new X;e.getWorldDirection(M),l.pitch=Math.asin(ko.clamp(M.y,-1,1)),l.yaw=Math.atan2(-M.x,-M.z),l.roll=0,l.vel.set(0,0,0),l.lookX=l.lookY=0}let g={f:0,r:0},I=!1;function w(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),I=!0,d.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let x=M=>{M.pointerId===l.dragId&&(l.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",M=>{if(!(f()||!l.on||M.button>1)&&(M.pointerType==="touch"&&w(),!l.drag)){l.drag=!0,l.dragId=M.pointerId,l.lastX=M.clientX,l.lastY=M.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(M.pointerId)}catch{}}}),addEventListener("pointermove",M=>{if(f()||!l.on||!l.drag||M.pointerId!==l.dragId)return;let z=M.pointerType==="touch"?.003:.0016,N=W=>Math.max(-150,Math.min(150,W));l.lookX-=N(M.clientX-l.lastX)*z,l.lookY-=N(M.clientY-l.lastY)*z,l.lastX=M.clientX,l.lastY=M.clientY}),addEventListener("pointerup",x),addEventListener("pointercancel",x),n.addEventListener("lostpointercapture",x),n.addEventListener("contextmenu",M=>{M.preventDefault(),l.drag&&x({pointerId:l.dragId})});let E=r.querySelector(".knob"),y={id:-1,cx:0,cy:0,R:40};function v(M){let z=M.clientX-y.cx,N=M.clientY-y.cy,W=Math.hypot(z,N),$=Math.min(W/y.R,1),Y=W>0?z/W:0,re=W>0?N/W:0,U=$<.12?0:($-.12)/.88;g.r=Y*U,g.f=-re*U,E.style.transform=`translate(${(Y*$*y.R).toFixed(1)}px, ${(re*$*y.R).toFixed(1)}px)`}function i(M){M&&M.pointerId!==y.id||(y.id=-1,g.f=g.r=0,r.classList.remove("live"),E.style.transform="")}r.addEventListener("pointerdown",M=>{if(f()||y.id>=0)return;w();let z=r.getBoundingClientRect();y.cx=z.left+z.width/2,y.cy=z.top+z.height/2,y.id=M.pointerId,r.classList.add("live");try{r.setPointerCapture(M.pointerId)}catch{}v(M),M.preventDefault()}),r.addEventListener("pointermove",M=>{M.pointerId===y.id&&v(M)}),r.addEventListener("pointerup",i),r.addEventListener("pointercancel",i),r.addEventListener("lostpointercapture",i),u&&w();function B(M){if(f())return;let N=M>0&&Math.abs(l.lookX)+Math.abs(l.lookY)<1e-7&&!D()?1:1-Math.exp(-M*14),W=l.lookX*N,$=l.lookY*N;l.lookX-=W,l.lookY-=$,l.yaw+=W*l.hand,l.pitch=ko.clamp(l.pitch+$,-1.25,1.25);let Y=l.yaw,re=l.pitch,U=Math.cos(re),Z=l.ground,te=Z&&Z.update(e.position,M),se=!!(te&&te.walk),ee=se?T.set(-Math.sin(Y),0,-Math.cos(Y)):T.set(-Math.sin(Y)*U,Math.sin(re),-Math.cos(Y)*U),_=L.set(Math.cos(Y)*l.hand,0,-Math.sin(Y)*l.hand),F=k.set(0,0,0);S.w&&F.add(ee),S.s&&F.sub(ee),S.d&&F.add(_),S.a&&F.sub(_),(g.f||g.r)&&F.addScaledVector(ee,g.f).addScaledVector(_,g.r);let j=F.lengthSq()>0,K=m?m(e.position.x,e.position.z):0,V=K>.15?1-Math.min(1,Math.max(0,(e.position.y-K-6)/14)):0,G=te?te.speed:18,H=G+(Math.min(G,9)-G)*V;if(j){let ne=F.length();F.multiplyScalar(H*Math.min(ne,1)/ne)}let O=j?4:6;if(j&&(A+=M,A>=.65&&d.classList.add("used")),l.vel.lerp(F,1-Math.exp(-M*O)),!j&&l.vel.lengthSq()<1e-4&&l.vel.set(0,0,0),e.position.addScaledVector(l.vel,M),se)Z.constrain(e.position,l.vel,M);else{e.position.y<1.2&&(e.position.y=1.2,l.vel.y<0&&(l.vel.y=0));let ne=e.position.x-14.5,ie=e.position.z,oe=Math.hypot(ne,ie);oe>300&&(e.position.x=14.5+ne*300/oe,e.position.z=ie*300/oe)}l.roll=0,e.rotation.set(re,Y,0,"YXZ"),se||s(l.vel),o.target.copy(e.position).addScaledVector(ee,60)}let C=new Set(["w","a","s","d"]);function b(M){return M instanceof Element&&!!M.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",M=>{if(f()||M.repeat||M.isComposing||M.metaKey||M.ctrlKey||M.altKey||b(M.target))return;let z=M.key.toLowerCase();if(z==="h"){l.ground?.guiding||h();return}C.has(z)&&(S[z]=!0,d.querySelector(`[data-key="${z}"]`).classList.add("held"),M.preventDefault())}),addEventListener("keyup",M=>{let z=M.key.toLowerCase();C.has(z)&&(S[z]=!1,d.querySelector(`[data-key="${z}"]`).classList.remove("held"))});let S={w:!1,a:!1,s:!1,d:!1};function R(){for(let M in S)S[M]=!1;d.querySelectorAll(".held").forEach(M=>M.classList.remove("held")),l.drag=!1,document.body.classList.remove("dragging"),l.lookX=l.lookY=0,l.vel.set(0,0,0),i()}addEventListener("blur",R),addEventListener("focusin",M=>{b(M.target)&&R()}),addEventListener("visibilitychange",()=>{document.hidden&&R()});let T=new X,L=new X,k=new X;function Q(M){if(f()||!(S.w||S.a||S.s||S.d)||(e.getWorldDirection(T),T.y=0,T.lengthSq()<1e-6))return;T.normalize(),L.set(-T.z,0,T.x);let z=Math.max(o.getDistance(),8)*.2*M;k.set(0,0,0),S.w&&k.addScaledVector(T,z),S.s&&k.addScaledVector(T,-z),S.d&&k.addScaledVector(L,z),S.a&&k.addScaledVector(L,-z),e.position.add(k),o.target.add(k);let N=o.target.x-14.5,W=o.target.z,$=Math.hypot(N,W);if($>260){let Y=260/$,re=new X(N*(Y-1),0,W*(Y-1));o.target.add(re),e.position.add(re)}}function D(){return S.w||S.a||S.s||S.d||!!(g.f||g.r)||l.drag||l.vel.lengthSq()>1e-4||Math.abs(l.lookX)+Math.abs(l.lookY)>1e-4}return{FLY:l,MOVE:g,KEYS:S,syncFromCamera:p,fly:B,walk:Q,releaseMovement:R,enableTouch:w,active:D,get touchActive(){return I}}}function np({renderer:e,q:o,touchFirst:n,dev:t,knobs:r,mirrorTarget:a,onDprChange:s,light:c=!1,hooks:u={}}){let h=n||o.get("tier")==="phone"||c;h&&(r.shadow=2048),t&&o.get("shadow")&&(r.shadow=+o.get("shadow"));let m=k=>Math.min(k,c?1:h?1.5:2),f=m(devicePixelRatio),d=()=>o.get("dpr")?Math.max(.5,Math.min(+o.get("dpr")||f,f)):f,A=d(),l=h?2e6:42e5,p=k=>{let Q=innerWidth*innerHeight*k*k;return Q>l?k*Math.sqrt(l/Q):k},g={on:!o.has("capture")&&o.get("tier")!=="full"&&!o.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:h?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},I=1/0;function w(){e.setDrawingBufferSize(innerWidth,innerHeight,p(A)),s()}function x(k){A=k,w()}let E,y=!1;function v(){clearTimeout(E),y=!1,E=setTimeout(()=>{y=innerWidth>0&&innerHeight>0},100)}function i(){return y?(y=!1,w(),!0):!1}function B(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{f=m(devicePixelRatio),A=Math.min(d(),I),v(),B()},{once:!0})}B();function C(k){let Q=[];if(k.dpr!==void 0){if(k.dpr>=A)return null;let D=I;I=k.dpr,x(Math.min(A,I)),Q.push(()=>{I=D,x(Math.min(d(),I))})}if(k.mirror){let D=a();if(!D)return null;let M=D.width;D.setSize(k.mirror,k.mirror),Q.push(()=>D.setSize(M,M))}if(k.shadow){let D=r.shadow;r.shadow=Math.min(r.shadow||4096,k.shadow),Q.push(()=>{r.shadow=D})}if(k.mirrorHalf){let D=r.mirrorHalf;r.mirrorHalf=!0,Q.push(()=>{r.mirrorHalf=D})}if(k.shadowHold){let D=r.shadowHold;r.shadowHold=!0,Q.push(()=>{r.shadowHold=D})}if(k.kuwHalf&&u.kuwHalf){let D=u.kuwHalf(!0);Q.push(()=>u.kuwHalf(D))}if(k.samples!==void 0&&u.samples){let D=u.samples(k.samples);Q.push(()=>u.samples(D))}if(k.bladeNear!==void 0&&u.bladeNear){let D=u.bladeNear(k.bladeNear);Q.push(()=>u.bladeNear(D))}return g.applied.push(k),console.info("tier: "+JSON.stringify(k)+" (late frames)"),()=>{for(let D of Q)D();g.applied.splice(g.applied.lastIndexOf(k),1),console.info("tier: back from "+JSON.stringify(k))}}let b=2e3,S=1e4;function R(k){return k.sort((Q,D)=>Q-D),k[Math.floor(k.length*.1)]}if(g.on&&typeof requestAnimationFrame=="function"){let k=[],Q=0,D=performance.now(),M=z=>{let N=z-D;D=z,N>0&&N<200&&(k.push(N),Q+=N),Q>=b&&k.length>=30&&(g.period=Math.min(g.period,R(k)),k.length=0,Q=0),!g.readyAt&&performance.now()-g.t0<6e4&&requestAnimationFrame(M)};requestAnimationFrame(z=>{D=z,requestAnimationFrame(M)})}function T(k,Q,D=20){if(k>=200||(g.dts.push(k),g.span+=k,g.span<b||g.dts.length<30))return;let M=g.dts;g.dts=[],g.span=0,g.period=Math.min(g.period,R(M));let z=Math.max(1.5*g.period,D),N=0;for(let $ of M)$>z&&N++;if(g.late=N/M.length,g.late>.2){if(g.calm=0,Q-g.lastDown<4e3&&g.lastStepUp<g.lastDown)return;for(;g.step<g.ladder.length;){let $=g.step++,Y=C(g.ladder[$]);if(Y){g.undo.push({i:$,undo:Y}),g.lastDown=Q;break}}return}g.calm=g.late<.02?g.calm+b:0;let W=g.undo[g.undo.length-1];g.calm<S||!W||(g.ups[W.i]||0)>=2||(g.undo.pop(),W.undo(),g.step=W.i,g.ups[W.i]=(g.ups[W.i]||0)+1,g.calm=0,g.lastStepUp=Q)}return{memory:h,light:c,TIER:g,get dpr(){return A},fitDpr:p,applyDpr:x,tierApply:C,tierStep:T,wholeLadder:()=>{for(let k of g.ladder)C(k);g.step=g.ladder.length},requestResize:v,resizeForFrame:i,get resizePending(){return y}}}function Ol(e,o){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(o,n)}function rp(e){let n=new Uint8Array(131072),t=30263;function r(f,d){let A=new Float32Array(f*d);for(let l=0;l<A.length;l++)t=Math.imul(t,1664525)+1013904223>>>0,A[l]=t/4294967296-.5;return(l,p)=>{let g=l*f/256,I=p*d/256,w=Math.floor(g),x=Math.floor(I),E=g-w,y=I-x,v=i=>A[i*f+w]*(1-E)+A[i*f+(w+1)%f]*E;return v(x)*(1-y)+v((x+1)%d)*y}}let a=r(256,256),s=r(108,132),c=r(36,95),u=r(21,18),h=f=>Math.min(255,Math.max(0,Math.round(127.5+255*f)));for(let f=0;f<256;f++)for(let d=0;d<256;d++){let A=2*(f*256+d),l=c(d,f);n[A]=h(.54*a(d,f)+.67*s(d,f)+.38*l),n[A+1]=h(1.08*u(d,f)+.46*l)}let m=new e.DataTexture(n,256,256,e.RGFormat);return m.wrapS=m.wrapT=e.RepeatWrapping,m.minFilter=m.magFilter=e.LinearFilter,m.needsUpdate=!0,m}function ap({renderer:e,samples:o,halfKuwahara:n=!1}){let t=new tr(2,2,{minFilter:en,magFilter:en,colorSpace:Io,samples:o});t.depthTexture=new vi(2,2),t.depthTexture.type=PA;let r=new ca,a=new rf(-1,1,1,-1,0,1),s=new zt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:rp(Ve)},tDiffuse:{value:t.texture},tDepth:{value:t.depthTexture},tBox:{value:null},uRes:{value:new Me(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new He(new or(2,2),s));let c=n,u,h;function m(){let b=c?en:Cr,S={type:Ro,minFilter:b,magFilter:b,depthBuffer:!1,generateMipmaps:!1};u?.dispose(),h?.dispose(),u=new tr(2,2,{...S,minFilter:Cr,magFilter:Cr}),h=new tr(2,2,S)}m();let f=new zt({glslVersion:rc,uniforms:{tA:{value:null},uStep:{value:new Me}},vertexShader:`varying vec2 vUv;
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
      }`}),d=new zt({glslVersion:rc,uniforms:{tA:{value:null},uStep:{value:new Me}},vertexShader:f.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),A=new ca,l=new ca;A.add(new He(new or(2,2),f)),l.add(new He(new or(2,2),d));let p=(()=>{let b=e.getContext();return!!(b.getExtension("EXT_color_buffer_float")||b.getExtension("EXT_color_buffer_half_float"))})();p||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function g(){let b=e.getPixelRatio(),S=Math.floor(innerWidth*b),R=Math.floor(innerHeight*b);t.setSize(S,R);let T=c?.5:1;u.setSize(Math.ceil(S*T),Math.ceil(R*T)),h.setSize(u.width,u.height),s.uniforms.tDepth.value=t.depthTexture,s.uniforms.uRes.value.set(S,R)}g();let I=null,w=b=>{I=b};function x(b,S,R){s.uniforms.uNear.value=S.near,s.uniforms.uFar.value=S.far,e.setRenderTarget(t),e.render(b,S);let T=I?I(t,S):t.texture;s.uniforms.tDiffuse.value=T;let L=p&&!R.kuwLoop&&s.uniforms.uRadius.value===4&&s.uniforms.uMix.value>.001;if(L){let D=f.uniforms;D.tA.value=T,D.uStep.value.set(1/t.width,0),e.setRenderTarget(u),e.render(A,a),d.uniforms.tA.value=u.texture,d.uniforms.uStep.value.set(0,1/u.height),e.setRenderTarget(h),e.render(l,a),s.uniforms.tBox.value=h.texture}let k=s.defines,Q=s.uniforms.uCel.value>.001?1:0;(k.FAST!==+L||k.CEL!==Q)&&(k.FAST=+L,k.CEL=Q,s.needsUpdate=!0),e.setRenderTarget(null),e.render(r,a)}async function E(b,S,R=null,T=[]){let L=e.getRenderTarget(),k=b.fog;try{e.setRenderTarget(t);let Q=R?e.compileAsync(y(R),S,b):e.compileAsync(b,S),D=null;try{b.fog=null,D=T.length&&e.compileAsync(y(T),S,b)}finally{b.fog=k}let M=p&&Promise.all([A,l].map(N=>e.compileAsync(N,a)));e.setRenderTarget(null),s.defines.FAST=+p;let z=e.compileAsync(r,a);await Promise.all([Q,D,M,z])}finally{e.setRenderTarget(L)}}let y=b=>({traverse:S=>b.forEach(S),traverseVisible(){}});function v(b,S,R){let T=e.getRenderTarget();try{e.setRenderTarget(t),e.compile(y([b]),R,S)}finally{e.setRenderTarget(T)}}function i(b){t.samples!==b&&(t.samples=b,t.dispose())}function B(b){c!==!!b&&(c=!!b,m(),g())}return{material:s,resize:g,render:x,setDay:w,prepare:E,prepareOne:v,targets:()=>[{name:"painterly "+t.samples+"x",w:t.width,h:t.height,bpp:8*(t.samples+1)},{name:"kuwahara",w:u.width,h:u.height,bpp:16}],setSamples:i,setKuwaharaHalf:B,get kuwaharaHalf(){return c},get samples(){return t.samples},get target(){return t}}}function Q0(e,o,n){let t=Math.max(0,Math.min(1,(n-e)/(o-e)));return t*t*(3-2*t)}function sp(e,o){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let t=Math.max(n.x-o.x,0,o.x-n.x-n.z),r=Math.max(n.y-o.z,0,o.z-n.y-n.w),a=Math.hypot(t,r);return a<=8?1:1-Q0(8,32,a)*(1-Q0(.06,.16,(o.y-.02)/a))}function ip(e,o,n,t){let r=e?.tex?.image,a=e?.uniforms?.uGroundBox?.value;if(!r?.data||!a||o.y>10||o.y<.5)return n;let{width:s,height:c,data:u}=r,h=(o.x-a.x)*s/a.z-1,m=(o.z-a.y)*c/a.w-1;if(!(h>=-.5&&m>=-.5&&h<s-1&&m<c-1))return n;let f=Math.max(0,h),d=Math.max(0,m),A=Math.floor(f),l=Math.floor(d),p=f-A,g=d-l,I=4*(A+l*s)+3,w=I+4*s,x=u[I]+(u[I+4]-u[I])*p,E=u[w]+(u[w+4]-u[w])*p,y=8-(x+(E-x)*g)*(16/255),v=Q0(2.9,6.3,y)*(1-Q0(5.5,10,o.y));return n+(Math.min(t?.085:.13,n)-n)*v}var js=class e extends He{constructor(o,n={}){super(o),this.isReflector=!0,this.type="Reflector",this.camera=new pi;let t=this,r=n.color!==void 0?new rt(n.color):new rt(8355711),a=n.textureWidth||512,s=n.textureHeight||512,c=n.clipBias||0,u=n.shader||e.ReflectorShader,h=n.multisample!==void 0?n.multisample:4,m=new gi,f=new X,d=new X,A=new X,l=new Ue,p=new X(0,0,-1),g=new Lt,I=new X,w=new X,x=new Lt,E=new Ue,y=new Ue,v=this.camera,i=new tr(a,s,{samples:h,type:Ro}),B=new Ue;this.projectionInverse=B,n.soft&&(i.texture.generateMipmaps=!0,i.texture.minFilter=di,i.depthTexture=new vi(a,s));let C=new zt({name:u.name!==void 0?u.name:"unspecified",uniforms:nf.clone(u.uniforms),fragmentShader:u.fragmentShader,vertexShader:u.vertexShader});C.uniforms.tDiffuse.value=i.texture,C.uniforms.color.value=r,C.uniforms.textureMatrix.value=E,this.material=C,this.onBeforeRender=function(b,S,R){if(t.holdAll&&!t.holdDirection||(d.setFromMatrixPosition(t.matrixWorld),A.setFromMatrixPosition(R.matrixWorld),l.extractRotation(t.matrixWorld),f.set(0,0,1),f.applyMatrix4(l),I.subVectors(d,A),I.dot(f)>0))return;if(I.reflect(f).negate(),I.add(d),l.extractRotation(R.matrixWorld),p.set(0,0,-1),p.applyMatrix4(l),p.add(A),w.subVectors(d,p),w.reflect(f).negate(),w.add(d),v.position.copy(I),t.holdAll){v.updateMatrixWorld(),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(y),E.multiply(v.matrixWorldInverse),E.multiply(t.matrixWorld);return}if(v.up.set(0,1,0),v.up.applyMatrix4(l),v.up.reflect(f),v.lookAt(w),v.far=R.far,v.updateMatrixWorld(),v.projectionMatrix.copy(R.projectionMatrix),v.projectionMatrix.elements[8]*=-1,t.margin>1){let M=v.projectionMatrix.elements,z=t.margin;M[0]/=z,M[5]/=z,M[8]/=z,M[9]/=z}{let M=v.projectionMatrix.elements,z=M[14]/(M[10]-1),N=6e4;M[10]=-(N+z)/(N-z),M[14]=-2*N*z/(N-z)}y.copy(v.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(v.projectionMatrix),E.multiply(v.matrixWorldInverse),E.multiply(t.matrixWorld),m.setFromNormalAndCoplanarPoint(f,d),m.applyMatrix4(v.matrixWorldInverse),g.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let T=v.projectionMatrix;if(x.x=(Math.sign(g.x)+T.elements[8])/T.elements[0],x.y=(Math.sign(g.y)+T.elements[9])/T.elements[5],x.z=-1,x.w=(1+T.elements[10])/T.elements[14],g.multiplyScalar(2/g.dot(x)),T.elements[2]=g.x,T.elements[6]=g.y,T.elements[10]=g.z+1-c,T.elements[14]=g.w,t.holdTexture)return;B.copy(T).invert(),t.visible=!1;let L=b.getRenderTarget(),k=b.xr.enabled,Q=b.shadowMap.autoUpdate;b.xr.enabled=!1,b.shadowMap.autoUpdate=!1,b.setRenderTarget(i),b.state.buffers.depth.setMask(!0),b.autoClear===!1&&b.clear(),b.render(S,v),b.xr.enabled=k,b.shadowMap.autoUpdate=Q,b.setRenderTarget(L);let D=R.viewport;D!==void 0&&b.state.viewport(D),t.visible=!0},this.getRenderTarget=function(){return i},this.dispose=function(){i.dispose(),t.material.dispose()}}};js.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function cp(e){let o=null,n=!1,t=!1,r=!1,a=0,s=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(c){return c||(t=r=!1,a=0),o&&!n&&e.getQueryParameter(o,e.QUERY_RESULT_AVAILABLE)&&(r=t&&!e.getQueryParameter(o,e.QUERY_RESULT),e.deleteQuery(o),o=null),r},begin(c){o||c<a||!e.createQuery||e.isContextLost()||(o=e.createQuery(),o&&(t=n=!0,e.beginQuery(s,o),a=c+(r?75:240)))},end(){n&&(e.endQuery(s),n=!1)}}}function lp(e,o,n,t,r=!1){return e&&n>=0&&n<(o?330:r?125:t?63:32)}function Ap({renderer:e,camera:o,scene:n,memoryTier:t,time:r,shadow:a,boatWaterline:s,sun:c,dev:u=[],ground:h=null,mirror:{MIRROR:m,MIRROR_KEEP:f,LOD:d,knobs:A,applyBladeLod:l,skip:p=[],leaf:g=null,holdFrame:I=null,lods:w=null}}){let x=new js(new yi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:t&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});x.margin=t?1.12:1;{let Q=e.getContext();!Q.getExtension("EXT_color_buffer_float")&&!Q.getExtension("EXT_color_buffer_half_float")&&(x.getRenderTarget().texture.type=Bo)}x.rotation.x=-Math.PI/2,x.position.set(14.5,.02,0);let E=x.material;E.uniforms.uTime=r,E.uniforms.uAway={value:0},Object.assign(E.uniforms,{uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),E.uniforms.uBoatPointCount={value:0},E.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new X)},E.uniforms.uBoatCenter={value:new Me},s.then(Q=>{Px(Q).forEach((D,M)=>E.uniforms.uBoatPlanes.value[M].set(...D)),E.uniforms.uBoatCenter.value.set(...Q.center),E.uniforms.uBoatPointCount.value=Q.polygon.length}).catch(Q=>console.error(Q));let y=x.getRenderTarget(),v=cp(e.getContext()),i=-1/0;Object.assign(E.uniforms,{tMirrorDepth:{value:y.depthTexture},uMirrorProjInv:{value:x.projectionInverse},uMirrorRad:{value:new Me(1,1)},uMirrorSize:{value:new Me(y.width,y.height)},uSoft:{value:new Me(.008,1)}}),E.uniforms.uSun=c;let B=Array.from({length:6},()=>new Lt(0,0,0,0));E.uniforms.uRip={value:B},E.uniforms.uGlitter={value:new Lt(.1,1.05,.14,.78)},Object.assign(E.uniforms,{uBoatAxis:gt.axis,uBoatHeave:gt.heave,uBoatRoll:gt.roll,uBoatPitch:gt.pitch}),E.uniforms.uCamF={value:new Me(0,-1)},E.uniforms.uVfov={value:ko.degToRad(o.fov)},E.uniforms.uCamPitch={value:0},h&&Object.assign(E.uniforms,h.uniforms,{uBedTile:fa.bed}),t&&(E.defines=Object.assign(E.defines||{},{CHEAP_WATER:""}));for(let Q of u)E.defines=Object.assign(E.defines||{},{["WDEV_"+Q.toUpperCase()]:""});x.updateMatrixWorld(!0),E.uniforms.uSeaWorldInverse={value:x.matrixWorld.clone().invert()},E.polygonOffset=!1,h&&(E.blending=zA,E.blendSrcAlpha=_A,E.blendDstAlpha=FA),E.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${h?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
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
      ${h?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*Fo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,E.fragmentShader=`
    ${mo}
    ${h?`#define WATER_GROUND
`+kn+Sf:""}
    ${lu}
    ${zf}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Qs}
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
      gl_FragColor = vec4(srgb2lin(col), (1.-transmission)*(1.-uAway*(1.-smoothstep(14.,30.,length(toP.xz)))));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;{let Q=x.onBeforeRender,D=new Ao,M=new Ue,z=[];x.drawMirror=function(...W){if(A.noMirror)return;let $=A.mirrorHoldMode!=="texture";x.holdAll=b&&$,x.holdDirection=A.mirrorHoldMode==="direction",x.holdTexture=b&&!$;let Y=()=>{Q.apply(this,W);let te=x.camera.projectionMatrix.elements;E.uniforms.uMirrorRad.value.set(te[0]/2,te[5]/2),E.uniforms.uMirrorSize.value.set(y.width,y.height)};if(b){(!x.holdAll||x.holdDirection)&&Y();return}S.copy(o.matrixWorld),R.copy(o.projectionMatrix),i=performance.now(),w&&w.mirror(),m.value=1;let re=a.lite.value;re&&A.mirrorPlain!==!1&&(a.lite.value=2);let U=f.value;A.mirrorKeep===void 0&&(f.value=ip(h,o.position,U,t));let Z=A.mirrorKeep===void 0?sp(h,o.position):0;l(o,f.value,d.value>=.5,A.lodRangeOff,!0,Z),g&&g.mirror();for(let te of p)z.push(te.visible),te.visible=!1;try{Y()}finally{m.value=0,a.lite.value=re,f.value=U;for(let te=p.length-1;te>=0;te--)p[te].visible=z.pop();g&&g.main(),w&&w.main(),l(o,1,d.value>=.5,A.lodRangeOff)}};let N=n.onAfterShadows;n.onAfterShadows=function(W,$,Y){N&&N.apply(this,arguments),!(Y!==o||!x.visible)&&(M.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),D.setFromProjectionMatrix(M),(!x.frustumCulled||D.intersectsObject(x))&&x.drawMirror(W,$,Y))},x.onBeforeRender=function(W,$,Y){Y===o&&v.begin(performance.now())},x.onAfterRender=function(W,$,Y){Y===o&&v.end()}}x.renderOrder=1,n.add(x);let C=new X,b=!1,S=new Ue,R=new Ue,T=()=>A.mirrorHold!==void 0&&A.mirrorHold!==null?!!A.mirrorHold:(A.mirrorHalf!==void 0?A.mirrorHalf:t)&&!A.mirrorEveryFrame&&!!(I?I():(L++&1)===1),L=0;function k(Q,D,M=!1,z=null){let N=z?Math.hypot(Q.position.x-z.x,Q.position.z-z.z):1/0,W=M?0:ko.smoothstep(N,3.2,6.4);D.value=x.position.y=.02+W*(Tf(E.uniforms.uTime.value)-.02),x.updateMatrixWorld(),E.uniforms.uSeaWorldInverse.value.copy(x.matrixWorld).invert(),Q.updateWorldMatrix(!0,!1);let $=S.equals(Q.matrixWorld)&&R.equals(Q.projectionMatrix),Y=v.update($),re=performance.now()-i;A.mirrorHold!=null||A.mirrorEveryFrame||A.mirrorHalf===!1?b=T()&&(A.mirrorHold!=null||$):b=lp($,Y,re,t,T()),!(b&&A.mirrorHoldMode!=="texture")&&(Q.getWorldDirection(C),x.material.uniforms.uCamPitch.value=Math.min(Math.max(-C.y,0),1),x.material.uniforms.uVfov.value=ko.degToRad(Q.fov),C.y=0,C.lengthSq()>1e-6&&(C.normalize(),x.material.uniforms.uCamF.value.set(C.x,C.z)))}return{mesh:x,updateCamera:k,ripples:B}}function Px({polygon:e,center:o}){return e.map(([n,t],r)=>{let[a,s]=e[(r+1)%e.length],c=Math.hypot(a-n,s-t);if(!c)return[0,0,1];let u=(s-t)/c,h=(n-a)/c;return[u,h,u*(n-o[0])+h*(t-o[1])]})}var R0=.008333333333333333,Wl=e=>{let o=Math.sin(e*127.1+37.7)*43758.5453;return o-Math.floor(o)};function fp(e,o,n,t){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:o,drag:n,stiffening:t}}function dp(){return{remainder:0,trunk:fp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,o)=>fp(.53+.3*Wl(o),.3+.12*Wl(o+9),.95+.35*Wl(o+3),2.2))}}function up(e,o,n,t){let r=Math.hypot(...o),a=e.drag*r/(1+r*r/36),s=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let c=0;c<2;c++)e.a[c]=a*o[c]-s*e.d[c]-2*e.damping*e.w*e.v[c]-.24*(n?.[c]||0),e.v[c]+=e.a[c]*t,e.d[c]+=e.v[c]*t}function hp(e,o,n,t){if(!(!Number.isFinite(o)||o<=0))for(e.remainder+=Math.min(o,.1);e.remainder+1e-10>=R0;)up(e.trunk,n,null,R0),e.branches.forEach((r,a)=>up(r,t[a],e.trunk.a,R0)),e.remainder-=R0}var Xs={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function mp({wind:e,collide:o}){let n={base:3,height:17,cx:24,cz:3,tmp:new Me,bbox:null,dynamics:dp(),uTrunk:{value:new Me},uBranch:{value:Array.from({length:6},()=>new Me)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Me},uWidth:{value:12},init(u){this.bbox?this.bbox.union(u):this.bbox=u.clone(),u=this.bbox,this.base=u.min.y,this.height=u.max.y-u.min.y,this.cx=(u.min.x+u.max.x)/2,this.cz=(u.min.z+u.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(u.max.x-u.min.x,u.max.z-u.min.z),o.trunk&&(o.trunk.top=this.base+.55*this.height)},step(u){let h=e();h.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let m=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let f=Array.from({length:6},(d,A)=>{let l=A*2.39996323;return h.at(this.cx+Math.cos(l)*this.uWidth.value*.3,this.base+this.height*(.42+A*.095),this.cz+Math.sin(l)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});hp(this.dynamics,u,m,f),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((d,A)=>d.fromArray(this.dynamics.branches[A].d))}},t={centers:{value:Xs.centers.map(u=>new X(u[0],u[1],u[2]))},radii:{value:Xs.radii.map(u=>new X(...u))},right:{value:new X(...Xs.right)},depth:{value:new X(...Xs.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function a(u){if(u&&u.isCompressedTexture){u.userData.bled=!0;return}if(!u||!u.image||u.userData.bled)return;let h=performance.now(),m=u.image.width,f=u.image.height,d=document.createElement("canvas");d.width=m,d.height=f;let A=d.getContext("2d",{willReadFrequently:!0});A.drawImage(u.image,0,0);let l=A.getImageData(0,0,m,f),p=l.data,g=m*f,I=new Float32Array(g),w=0,x=0,E=0,y=0;for(let b=0;b<g;b++){let S=p[b*4],R=p[b*4+1],T=p[b*4+2],L=(Math.max(S,R,T)-Math.min(S,R,T))/255,k=Math.min(Math.max((L-.05)/.07,0),1),Q=k*k*(3-2*k);I[b]=Q,Q>.95&&(w+=S,x+=R,E+=T,y++)}let v=w/Math.max(y,1),i=x/Math.max(y,1),B=E/Math.max(y,1),C=228;for(let b=0;b<g;b++){let S=I[b],R=b*4;if(S<.5)p[R]=v,p[R+1]=i,p[R+2]=B;else if(S<1)for(let T=0;T<3;T++)p[R+T]=Math.min(255,Math.max(0,(p[R+T]-(1-S)*C)/S));p[R+3]=Math.round(S*255)}A.putImageData(l,0,0),u.image=d,u.needsUpdate=!0,u.userData.bled=!0,console.info(`leaf atlas: ${y} leaf texels of ${g}, backdrop -> (${v|0},${i|0},${B|0}), ${(performance.now()-h).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:t,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:a,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function pp({scene:e,oilSun:o,plasterLive:n,visibleSunOn:t,shadow:r,knobs:a}){let s=new Go,c={base:new X(-.84,-.242,-.485).normalize(),light:null,t:.5};{let d=new xf("#ffedd2",.55);d.castShadow=!0,d.shadow.mapSize.set(4096,4096);let A=d.shadow.camera;A.left=-Fo.half,A.right=Fo.half,A.top=Fo.half,A.bottom=-Fo.half,A.near=Fo.near,A.far=Fo.far,d.shadow.bias=-8e-5,d.shadow.normalBias=.055;let l=new ia;l.position.set(8,2,0),s.add(l),d.target=l,s.add(d),s.add(new vf("#f4f2e8","#aeb492",.45)),c.light=d,u(.5)}function u(d){c.t=d;let A=(d-.5)*Math.PI*.85,l=c.base.clone().applyAxisAngle(new X(0,1,0),A);o.value.copy(l).negate(),c.light.position.copy(l.multiplyScalar(-420)).add(c.light.target.position)}function h(d){n.value=d?1:0,t.value=d?1:0,d?e.add(s):e.remove(s)}function m(){if(!c.light)return;let d=a.shadow||4096;if(d!==c.light.shadow.mapSize.x){c.light.shadow.mapSize.set(d,d),c.light.shadow.map&&(c.light.shadow.map.dispose(),c.light.shadow.map=null);let A=4096/d;c.light.shadow.bias=-8e-5*A,c.light.shadow.normalBias=.055*A}}function f(){c.light&&(c.light.shadow.map&&(r.map.value=c.light.shadow.map.texture,r.matrix.value.copy(c.light.shadow.matrix),r.size.value.copy(c.light.shadow.mapSize)),r.on.value=s.parent===e&&c.light.shadow.map?r.strength??1:0)}return{SUN:c,sunRig:s,placeSun:u,setLiveLight:h,updateShadowMapSize:m,updateShadowUniforms:f}}var k0=e=>e.userData.castIndex||e.geometry.index;function gp({renderer:e,light:o,knobs:n}){let t=e.shadowMap,r=t.render,a=e.getContext(),s=new Go,c=new WeakSet,u=new WeakMap,h=[],m=[],f=[],d=[],A=[],l=[],p=null,g=!0,I=[],w=new bo,x=new X,E=new Ue,y=new X,v=!0,i=null,B=2,C=.1,b=3;function S(U,Z,te,se,ee=!1){let _=U.geometry;if(!_||U.isInstancedMesh||U.isBatchedMesh||U.isSkinnedMesh||U.morphTargetInfluences||(!_.boundingSphere&&_.attributes.position?.array&&_.computeBoundingSphere(),!_.boundingSphere||!isFinite(_.boundingSphere.radius)||!Z.camera.isOrthographicCamera))return null;w.copy(_.boundingSphere).applyMatrix4(U.matrixWorld);let F=Z.camera,j=te*F.zoom/(F.right-F.left),K=se*F.zoom/(F.top-F.bottom),V=_.attributes._flower_root&&_.attributes.flowerWind?.normalized,G=V||ee&&!U.customDepthMaterial?.52:B+C*w.radius,H,O;if((V||ee)&&_.boundingBox&&!_.boundingBox.isEmpty()){E.multiplyMatrices(Z.matrix,U.matrixWorld);let ue=E.elements;_.boundingBox.getCenter(x).applyMatrix4(E),_.boundingBox.getSize(y).multiplyScalar(.5),H=(Math.abs(ue[0])*y.x+Math.abs(ue[4])*y.y+Math.abs(ue[8])*y.z)*te+G*j,O=(Math.abs(ue[1])*y.x+Math.abs(ue[5])*y.y+Math.abs(ue[9])*y.z)*se+G*K}else x.copy(w.center).applyMatrix4(Z.matrix),H=(w.radius+G)*j,O=(w.radius+G)*K;let ne=Math.max(0,Math.floor(x.x*te-H)-b),ie=Math.min(te,Math.ceil(x.x*te+H)+b),oe=Math.max(0,Math.floor(x.y*se-O)-b),ce=Math.min(se,Math.ceil(x.y*se+O)+b);return isFinite(ne+oe+ie+ce)?ie>ne&&ce>oe?[ne,oe,ie,ce]:[0,0,0,0]:null}let R=U=>(U[2]-U[0])*(U[3]-U[1]);function T(U,Z){U[0]=Math.min(U[0],Z[0]),U[1]=Math.min(U[1],Z[1]),U[2]=Math.max(U[2],Z[2]),U[3]=Math.max(U[3],Z[3])}function L(U,Z){if(!I.length)return 0;if(I.length===1)return R(I[0])/(U*Z);let te=I[0].slice(),se=0;for(let ee of I)T(te,ee),se+=R(ee);return I.length>1&&R(te)<=se&&(I.length=1,I[0]=te,se=R(te)),se/(U*Z)}let k={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},Q=()=>{},D=U=>!!(U.userData.shadowDynamic||U.customDepthMaterial&&!U.userData.shadowStatic||U.isSkinnedMesh||U.morphTargetInfluences||c.has(U));function M(U){h.length=m.length=d.length=A.length=0;let Z=o.shadow;A.push(Z.mapSize.x,Z.mapSize.y);for(let te of Z.matrix.elements)A.push(te);U.traverseVisible(te=>{if(!te.castShadow||!(te.isMesh||te.isLine||te.isPoints))return;let se=u.get(te);if(se&&!c.has(te)&&!te.matrixWorld.equals(se.matrix)&&c.add(te),D(te)){d.push(te);return}h.push(te);let ee=te.geometry,_=Array.isArray(te.material)?te.material:[te.material];se&&se.index!==k0(te)&&m.push(te),A.push(te,ee,ee.drawRange.start,ee.drawRange.count,te.frustumCulled,te.customDepthMaterial);for(let F of _)A.push(F,F.visible,F.side,F.shadowSide,F.alphaTest,F.map,F.alphaMap)}),k.staticCasters=h.length,k.dynamicCasters=d.length}let z=U=>U.isMesh&&!U.isInstancedMesh&&!U.isBatchedMesh&&!Array.isArray(U.material)&&!U.material.displacementMap&&(!U.customDepthMaterial||U.customDepthMaterial.userData.warped);function N(U,Z,te){let se=null;for(let ee of m){let _=ee.userData.lod,F=u.get(ee).index,j=k0(ee);if(!z(ee)||!_||!_.far||!(F===_.far&&j===_.near||F===_.near&&j===_.far))return null;let K=S(ee,U,Z,te,!0);if(!K||!R(K))return null;se?T(se,K):se=K}return se&&R(se)<.5*Z*te?se:null}let W=()=>{if(A.length!==l.length)return!0;for(let U=0;U<A.length;U++)if(A[U]!==l[U])return!0;return!1},$=(U,Z)=>{let te=new tr(U,Z,{minFilter:Cr,magFilter:Cr});return te.texture.name="sun.shadowCache",te},Y=(U,Z)=>{let te=e.info.render,se=te.triangles,ee=te.calls;U(),Z.tris=te.triangles-se,Z.calls=te.calls-ee};return t.render=function(U,Z,te){let se=n.shadowCache===!1||this.type===DA;if(se&&p&&(p.dispose(),p=null,l.length=0),se||!this.enabled||!this.autoUpdate&&!this.needsUpdate||U.length!==1||U[0]!==o)return r.call(this,U,Z,te);let ee=o.shadow,_=ee.mapSize.x,F=ee.mapSize.y,j=e.getRenderTarget(),K=e.getActiveCubeFace(),V=e.getActiveMipmapLevel();if(ee.map||(ee.map=$(_,F),ee.map.texture.name=o.name+".shadowMap",ee.camera.updateProjectionMatrix()),ee.updateMatrices(o),(!p||p.width!==_||p.height!==F)&&(p&&p.dispose(),p=$(_,F),g=!0,k.reason="size"),M(Z),W()&&(g=!0,k.reason=k.reason||"casters"),g||m.length){let oe=g||n.shadowPartial===!1?null:N(ee,_,F);if(oe){let[ue,we,ve,pe]=oe;p.scissor.set(ue,we,ve-ue,pe-we),p.scissorTest=!0;for(let ye of h){let ge=z(ye)&&S(ye,ee,_,F,!0);ge&&(ge[0]>=ve||ge[1]>=pe||ge[2]<=ue||ge[3]<=we)&&f.push(ye)}}let ce=ee.map;ee.map=p;for(let ue of d)ue.castShadow=!1;for(let ue of f)ue.castShadow=!1;try{this.needsUpdate=!0,Y(()=>r.call(this,U,Z,te),k.build)}finally{for(let ue of d)ue.castShadow=!0;for(let ue of f)ue.castShadow=!0;f.length=0,ee.map=ce,p.scissorTest=!1}for(let ue of h){let we=u.get(ue);we?(we.matrix.copy(ue.matrixWorld),we.index=k0(ue)):u.set(ue,{matrix:ue.matrixWorld.clone(),index:k0(ue)})}l.length=0;for(let ue of A)l.push(ue);g=!1,k.builds++,k.builtAt=performance.now(),k.lastReason=k.reason||"indices",k.reason="",oe?I.push(oe):v=!0}let G=v||n.shadowPartial===!1||ee.map!==i?1:L(_,F),H=G>.5;i=ee.map,k.copied=H?1:G,e.setRenderTarget(ee.map);let O=e.properties,ne=e.state;if(ne.setScissorTest(!1),ne.bindFramebuffer(a.READ_FRAMEBUFFER,O.get(p).__webglFramebuffer),ne.bindFramebuffer(a.DRAW_FRAMEBUFFER,O.get(ee.map).__webglFramebuffer),H)a.blitFramebuffer(0,0,_,F,0,0,_,F,a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);else for(let oe of I)a.blitFramebuffer(oe[0],oe[1],oe[2],oe[3],oe[0],oe[1],oe[2],oe[3],a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);ne.bindFramebuffer(a.READ_FRAMEBUFFER,null),ne.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),I.length=0,v=!1;for(let oe of d){let ce=S(oe,ee,_,F);if(!ce){v=!0;break}R(ce)&&I.push(ce)}s.children=d;let ie=e.clear;e.clear=Q;try{this.needsUpdate=!0,Y(()=>r.call(this,U,s,te),k.frame)}finally{e.clear=ie,s.children=[]}e.setRenderTarget(j,K,V),this.needsUpdate=!1},{stats:k,invalidate:(U="invalidate")=>{g=!0,k.reason=U},get cache(){return p}}}function vp(e,o,n){if(!n.bbox||o.x<=0||!e.isPerspectiveCamera)return!1;let t=e.projectionMatrix.elements;if(!(t[0]>0&&t[5]>0)||t[1]||t[4])return!1;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements,a=r[0]/t[0],s=r[4]/t[5];if(!(-r[8]+a*t[8]+s*t[9]>Math.abs(a)+Math.abs(s)))return!1;let u=0;for(let m of n.uBranch.value)u=Math.max(u,m.length());let h=5+2*n.uTrunk.value.length()+4*u;return r[12]>n.bbox.max.x+h}var xp={type:"change"},Ul={type:"start"},yp={type:"end"},D0=new mi,wp=new gi,Wx=Math.cos(70*ko.DEG2RAD),T0=class extends ef{constructor(o,n){super(),this.object=o,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ir.ROTATE,MIDDLE:Ir.DOLLY,RIGHT:Ir.PAN},this.touches={ONE:br.ROTATE,TWO:br.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return c.phi},this.getAzimuthalAngle=function(){return c.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(J){J.addEventListener("keydown",Se),this._domElementKeyEvents=J},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Se),this._domElementKeyEvents=null},this.saveState=function(){t.target0.copy(t.target),t.position0.copy(t.object.position),t.zoom0=t.object.zoom},this.reset=function(){t.target.copy(t.target0),t.object.position.copy(t.position0),t.object.zoom=t.zoom0,t.object.updateProjectionMatrix(),t.dispatchEvent(xp),t.update(),a=r.NONE},this.update=(function(){let J=new X,me=new Jt().setFromUnitVectors(o.up,new X(0,1,0)),Ie=me.clone().invert(),Ne=new X,Te=new Jt,wt=new X,it=2*Math.PI;return function(At=null){let tt=t.object.position;J.copy(tt).sub(t.target),J.applyQuaternion(me),c.setFromVector3(J),t.autoRotate&&a===r.NONE&&R(b(At)),t.enableDamping?(c.theta+=u.theta*t.dampingFactor,c.phi+=u.phi*t.dampingFactor):(c.theta+=u.theta,c.phi+=u.phi);let It=t.minAzimuthAngle,Ht=t.maxAzimuthAngle;isFinite(It)&&isFinite(Ht)&&(It<-Math.PI?It+=it:It>Math.PI&&(It-=it),Ht<-Math.PI?Ht+=it:Ht>Math.PI&&(Ht-=it),It<=Ht?c.theta=Math.max(It,Math.min(Ht,c.theta)):c.theta=c.theta>(It+Ht)/2?Math.max(It,c.theta):Math.min(Ht,c.theta)),c.phi=Math.max(t.minPolarAngle,Math.min(t.maxPolarAngle,c.phi)),c.makeSafe(),t.enableDamping===!0?t.target.addScaledVector(m,t.dampingFactor):t.target.add(m),t.target.sub(t.cursor),t.target.clampLength(t.minTargetRadius,t.maxTargetRadius),t.target.add(t.cursor);let to=!1;if(t.zoomToCursor&&v||t.object.isOrthographicCamera)c.radius=N(c.radius);else{let Ae=c.radius;c.radius=N(c.radius*h),to=Ae!=c.radius}if(J.setFromSpherical(c),J.applyQuaternion(Ie),tt.copy(t.target).add(J),t.object.lookAt(t.target),t.enableDamping===!0?(u.theta*=1-t.dampingFactor,u.phi*=1-t.dampingFactor,m.multiplyScalar(1-t.dampingFactor)):(u.set(0,0,0),m.set(0,0,0)),t.zoomToCursor&&v){let Ae=null;if(t.object.isPerspectiveCamera){let qe=J.length();Ae=N(qe*h);let P=qe-Ae;t.object.position.addScaledVector(E,P),t.object.updateMatrixWorld(),to=!!P}else if(t.object.isOrthographicCamera){let qe=new X(y.x,y.y,0);qe.unproject(t.object);let P=t.object.zoom;t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/h)),t.object.updateProjectionMatrix(),to=P!==t.object.zoom;let q=new X(y.x,y.y,0);q.unproject(t.object),t.object.position.sub(q).add(qe),t.object.updateMatrixWorld(),Ae=J.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),t.zoomToCursor=!1;Ae!==null&&(this.screenSpacePanning?t.target.set(0,0,-1).transformDirection(t.object.matrix).multiplyScalar(Ae).add(t.object.position):(D0.origin.copy(t.object.position),D0.direction.set(0,0,-1).transformDirection(t.object.matrix),Math.abs(t.object.up.dot(D0.direction))<Wx?o.lookAt(t.target):(wp.setFromNormalAndCoplanarPoint(t.object.up,t.target),D0.intersectPlane(wp,t.target))))}else if(t.object.isOrthographicCamera){let Ae=t.object.zoom;t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/h)),Ae!==t.object.zoom&&(t.object.updateProjectionMatrix(),to=!0)}return h=1,v=!1,to||Ne.distanceToSquared(t.object.position)>s||8*(1-Te.dot(t.object.quaternion))>s||wt.distanceToSquared(t.target)>s?(t.dispatchEvent(xp),Ne.copy(t.object.position),Te.copy(t.object.quaternion),wt.copy(t.target),!0):!1}})(),this.dispose=function(){t.domElement.removeEventListener("contextmenu",ht),t.domElement.removeEventListener("pointerdown",ie),t.domElement.removeEventListener("pointercancel",ce),t.domElement.removeEventListener("wheel",ve),t.domElement.removeEventListener("pointermove",oe),t.domElement.removeEventListener("pointerup",ce),t.domElement.getRootNode().removeEventListener("keydown",ye,{capture:!0}),t._domElementKeyEvents!==null&&(t._domElementKeyEvents.removeEventListener("keydown",Se),t._domElementKeyEvents=null)};let t=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},a=r.NONE,s=1e-6,c=new sc,u=new sc,h=1,m=new X,f=new Me,d=new Me,A=new Me,l=new Me,p=new Me,g=new Me,I=new Me,w=new Me,x=new Me,E=new X,y=new Me,v=!1,i=[],B={},C=!1;function b(J){return J!==null?2*Math.PI/60*t.autoRotateSpeed*J:2*Math.PI/60/60*t.autoRotateSpeed}function S(J){let me=Math.abs(J*.01);return Math.pow(.95,t.zoomSpeed*me)}function R(J){u.theta-=J}function T(J){u.phi-=J}let L=(function(){let J=new X;return function(Ie,Ne){J.setFromMatrixColumn(Ne,0),J.multiplyScalar(-Ie),m.add(J)}})(),k=(function(){let J=new X;return function(Ie,Ne){t.screenSpacePanning===!0?J.setFromMatrixColumn(Ne,1):(J.setFromMatrixColumn(Ne,0),J.crossVectors(t.object.up,J)),J.multiplyScalar(Ie),m.add(J)}})(),Q=(function(){let J=new X;return function(Ie,Ne){let Te=t.domElement;if(t.object.isPerspectiveCamera){let wt=t.object.position;J.copy(wt).sub(t.target);let it=J.length();it*=Math.tan(t.object.fov/2*Math.PI/180),L(2*Ie*it/Te.clientHeight,t.object.matrix),k(2*Ne*it/Te.clientHeight,t.object.matrix)}else t.object.isOrthographicCamera?(L(Ie*(t.object.right-t.object.left)/t.object.zoom/Te.clientWidth,t.object.matrix),k(Ne*(t.object.top-t.object.bottom)/t.object.zoom/Te.clientHeight,t.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),t.enablePan=!1)}})();function D(J){t.object.isPerspectiveCamera||t.object.isOrthographicCamera?h/=J:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function M(J){t.object.isPerspectiveCamera||t.object.isOrthographicCamera?h*=J:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function z(J,me){if(!t.zoomToCursor)return;v=!0;let Ie=t.domElement.getBoundingClientRect(),Ne=J-Ie.left,Te=me-Ie.top,wt=Ie.width,it=Ie.height;y.x=Ne/wt*2-1,y.y=-(Te/it)*2+1,E.set(y.x,y.y,1).unproject(t.object).sub(t.object.position).normalize()}function N(J){return Math.max(t.minDistance,Math.min(t.maxDistance,J))}function W(J){f.set(J.clientX,J.clientY)}function $(J){z(J.clientX,J.clientX),I.set(J.clientX,J.clientY)}function Y(J){l.set(J.clientX,J.clientY)}function re(J){d.set(J.clientX,J.clientY),A.subVectors(d,f).multiplyScalar(t.rotateSpeed);let me=t.domElement;R(2*Math.PI*A.x/me.clientHeight),T(2*Math.PI*A.y/me.clientHeight),f.copy(d),t.update()}function U(J){w.set(J.clientX,J.clientY),x.subVectors(w,I),x.y>0?D(S(x.y)):x.y<0&&M(S(x.y)),I.copy(w),t.update()}function Z(J){p.set(J.clientX,J.clientY),g.subVectors(p,l).multiplyScalar(t.panSpeed),Q(g.x,g.y),l.copy(p),t.update()}function te(J){z(J.clientX,J.clientY),J.deltaY<0?M(S(J.deltaY)):J.deltaY>0&&D(S(J.deltaY)),t.update()}function se(J){let me=!1;switch(J.code){case t.keys.UP:J.ctrlKey||J.metaKey||J.shiftKey?T(2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Q(0,t.keyPanSpeed),me=!0;break;case t.keys.BOTTOM:J.ctrlKey||J.metaKey||J.shiftKey?T(-2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Q(0,-t.keyPanSpeed),me=!0;break;case t.keys.LEFT:J.ctrlKey||J.metaKey||J.shiftKey?R(2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Q(t.keyPanSpeed,0),me=!0;break;case t.keys.RIGHT:J.ctrlKey||J.metaKey||J.shiftKey?R(-2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Q(-t.keyPanSpeed,0),me=!0;break}me&&(J.preventDefault(),t.update())}function ee(J){if(i.length===1)f.set(J.pageX,J.pageY);else{let me=je(J),Ie=.5*(J.pageX+me.x),Ne=.5*(J.pageY+me.y);f.set(Ie,Ne)}}function _(J){if(i.length===1)l.set(J.pageX,J.pageY);else{let me=je(J),Ie=.5*(J.pageX+me.x),Ne=.5*(J.pageY+me.y);l.set(Ie,Ne)}}function F(J){let me=je(J),Ie=J.pageX-me.x,Ne=J.pageY-me.y,Te=Math.sqrt(Ie*Ie+Ne*Ne);I.set(0,Te)}function j(J){t.enableZoom&&F(J),t.enablePan&&_(J)}function K(J){t.enableZoom&&F(J),t.enableRotate&&ee(J)}function V(J){if(i.length==1)d.set(J.pageX,J.pageY);else{let Ie=je(J),Ne=.5*(J.pageX+Ie.x),Te=.5*(J.pageY+Ie.y);d.set(Ne,Te)}A.subVectors(d,f).multiplyScalar(t.rotateSpeed);let me=t.domElement;R(2*Math.PI*A.x/me.clientHeight),T(2*Math.PI*A.y/me.clientHeight),f.copy(d)}function G(J){if(i.length===1)p.set(J.pageX,J.pageY);else{let me=je(J),Ie=.5*(J.pageX+me.x),Ne=.5*(J.pageY+me.y);p.set(Ie,Ne)}g.subVectors(p,l).multiplyScalar(t.panSpeed),Q(g.x,g.y),l.copy(p)}function H(J){let me=je(J),Ie=J.pageX-me.x,Ne=J.pageY-me.y,Te=Math.sqrt(Ie*Ie+Ne*Ne);w.set(0,Te),x.set(0,Math.pow(w.y/I.y,t.zoomSpeed)),D(x.y),I.copy(w);let wt=(J.pageX+me.x)*.5,it=(J.pageY+me.y)*.5;z(wt,it)}function O(J){t.enableZoom&&H(J),t.enablePan&&G(J)}function ne(J){t.enableZoom&&H(J),t.enableRotate&&V(J)}function ie(J){t.enabled!==!1&&(i.length===0&&(t.domElement.setPointerCapture(J.pointerId),t.domElement.addEventListener("pointermove",oe),t.domElement.addEventListener("pointerup",ce)),!Ee(J)&&(Yt(J),J.pointerType==="touch"?Le(J):ue(J)))}function oe(J){t.enabled!==!1&&(J.pointerType==="touch"?ze(J):we(J))}function ce(J){switch(Bt(J),i.length){case 0:t.domElement.releasePointerCapture(J.pointerId),t.domElement.removeEventListener("pointermove",oe),t.domElement.removeEventListener("pointerup",ce),t.dispatchEvent(yp),a=r.NONE;break;case 1:let me=i[0],Ie=B[me];Le({pointerId:me,pageX:Ie.x,pageY:Ie.y});break}}function ue(J){let me;switch(J.button){case 0:me=t.mouseButtons.LEFT;break;case 1:me=t.mouseButtons.MIDDLE;break;case 2:me=t.mouseButtons.RIGHT;break;default:me=-1}switch(me){case Ir.DOLLY:if(t.enableZoom===!1)return;$(J),a=r.DOLLY;break;case Ir.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(t.enablePan===!1)return;Y(J),a=r.PAN}else{if(t.enableRotate===!1)return;W(J),a=r.ROTATE}break;case Ir.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(t.enableRotate===!1)return;W(J),a=r.ROTATE}else{if(t.enablePan===!1)return;Y(J),a=r.PAN}break;default:a=r.NONE}a!==r.NONE&&t.dispatchEvent(Ul)}function we(J){switch(a){case r.ROTATE:if(t.enableRotate===!1)return;re(J);break;case r.DOLLY:if(t.enableZoom===!1)return;U(J);break;case r.PAN:if(t.enablePan===!1)return;Z(J);break}}function ve(J){t.enabled===!1||t.enableZoom===!1||a!==r.NONE||(J.preventDefault(),t.dispatchEvent(Ul),te(pe(J)),t.dispatchEvent(yp))}function pe(J){let me=J.deltaMode,Ie={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(me){case 1:Ie.deltaY*=16;break;case 2:Ie.deltaY*=100;break}return J.ctrlKey&&!C&&(Ie.deltaY*=10),Ie}function ye(J){J.key==="Control"&&(C=!0,t.domElement.getRootNode().addEventListener("keyup",ge,{passive:!0,capture:!0}))}function ge(J){J.key==="Control"&&(C=!1,t.domElement.getRootNode().removeEventListener("keyup",ge,{passive:!0,capture:!0}))}function Se(J){t.enabled===!1||t.enablePan===!1||se(J)}function Le(J){switch(Ke(J),i.length){case 1:switch(t.touches.ONE){case br.ROTATE:if(t.enableRotate===!1)return;ee(J),a=r.TOUCH_ROTATE;break;case br.PAN:if(t.enablePan===!1)return;_(J),a=r.TOUCH_PAN;break;default:a=r.NONE}break;case 2:switch(t.touches.TWO){case br.DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;j(J),a=r.TOUCH_DOLLY_PAN;break;case br.DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;K(J),a=r.TOUCH_DOLLY_ROTATE;break;default:a=r.NONE}break;default:a=r.NONE}a!==r.NONE&&t.dispatchEvent(Ul)}function ze(J){switch(Ke(J),a){case r.TOUCH_ROTATE:if(t.enableRotate===!1)return;V(J),t.update();break;case r.TOUCH_PAN:if(t.enablePan===!1)return;G(J),t.update();break;case r.TOUCH_DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;O(J),t.update();break;case r.TOUCH_DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;ne(J),t.update();break;default:a=r.NONE}}function ht(J){t.enabled!==!1&&J.preventDefault()}function Yt(J){i.push(J.pointerId)}function Bt(J){delete B[J.pointerId];for(let me=0;me<i.length;me++)if(i[me]==J.pointerId){i.splice(me,1);return}}function Ee(J){for(let me=0;me<i.length;me++)if(i[me]==J.pointerId)return!0;return!1}function Ke(J){let me=B[J.pointerId];me===void 0&&(me=new Me,B[J.pointerId]=me),me.set(J.pageX,J.pageY)}function je(J){let me=J.pointerId===i[0]?i[1]:i[0];return B[me]}t.domElement.addEventListener("contextmenu",ht),t.domElement.addEventListener("pointerdown",ie),t.domElement.addEventListener("pointercancel",ce),t.domElement.addEventListener("wheel",ve,{passive:!1}),t.domElement.getRootNode().addEventListener("keydown",ye,{passive:!0,capture:!0}),this.update()}};var Ux=18/36;function L0(e){return 2*Math.atan(Ux/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(L0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var ql=-.135;function qx(e){let o=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(ql+o*(-.2068-ql))*n}var Ep=.122,m6={w:3840,h:1600,ax:3840*(.5-ql),ay:1600*(.5+Ep)};function Bp({canvas:e}){let o=new pi(L0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:Ep,hold:1};function t(){o.setViewOffset(innerWidth,innerHeight,qx(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}t();let r=new X(3,4.45,120),a=new X(8,4.45,0);o.position.copy(r);let s=new T0(o,e);s.target.copy(a),s.enableDamping=!0,s.dampingFactor=.06,s.minDistance=6,s.maxDistance=320,s.maxPolarAngle=Math.PI*.495;let c=null,u=()=>{};function h(p){c=p.FLY,u=()=>p.syncFromCamera()}function m(p,g,I,w,x,E){return o.position.set(p,g,I),o.lookAt(w,x,E),u(),{eye:o.position.toArray(),yaw:c.yaw,pitch:c.pitch}}function f(p){if(c.on=p==="fly",c.on)s.update(),u(),s.enabled=!1;else{let I=new X;o.getWorldDirection(I),s.target.copy(o.position).addScaledVector(I,60),o.rotation.z=0,o.fov=c.fov0,t(),s.enabled=!0,s.update()}let g=document.getElementById("c-cam");g&&g.value!==p&&(g.value=p)}function d(){s.enabled=!1,o.position.copy(r),s.target.copy(a),o.up.set(0,1,0),o.lookAt(a),o.rotation.z=0,o.aspect=innerWidth/innerHeight,o.fov=c.fov0=L0(o.aspect),t(),o.updateProjectionMatrix(),c.on=!0,u();let p=document.getElementById("c-cam");p&&(p.value="fly")}let A=1.33;function l(){d(),o.position.lerpVectors(a,r,A),s.target.copy(a)}return{camera:o,controls:s,heroFov:L0,HORIZON:n,applyHorizon:t,HERO_POS:r,HERO_TARGET:a,DEFAULT_PULLBACK:A,LOOKAT:m,setCamMode:f,restoreHero:d,restoreDefault:l,bindFly:h}}var go=.008333333333333333,Vx=go*go,Vl=Math.exp(-.7*go),Kx=28,$s=class{constructor({nx:o,ny:n,positions:t,pins:r}){this.nx=o,this.ny=n,this.rest=Float64Array.from(t),this.x=Float64Array.from(t),this.previous=Float64Array.from(t),this.velocity=new Float64Array(t.length),this.inv=new Float64Array(t.length/3).fill(1);for(let h of r)this.inv[h]=0;this.pins=r;let a=[];this.accumulator=0,this.time=0;let s=(h,m,f)=>{let d=Math.hypot(...[0,1,2].map(A=>t[h*3+A]-t[m*3+A]));a.push({a:h,b:m,length:d,compliance:f})};for(let h=0;h<n;h++)for(let m=0;m<o;m++){let f=h*o+m;m+1<o&&s(f,f+1,1e-8),h+1<n&&s(f,f+o,1e-8),m+1<o&&h+1<n&&(s(f,f+o+1,5e-8),s(f+1,f+o,5e-8)),m+2<o&&s(f,f+2,2e-4),h+2<n&&s(f,f+2*o,2e-4)}let c=a.filter(h=>this.inv[h.a]+this.inv[h.b]>0),u=c.length;this.ends=new Int32Array(u*2),this.length=new Float64Array(u),this.alpha=new Float64Array(u),this.lambda=new Float64Array(u),this.share=new Float64Array(u),this.give=new Float64Array(u*2),c.forEach((h,m)=>{this.give[m*2]=this.inv[h.a],this.give[m*2+1]=this.inv[h.b],this.ends[m*2]=h.a*3,this.ends[m*2+1]=h.b*3,this.length[m]=h.length,this.alpha[m]=h.compliance/Vx,this.share[m]=1/(this.inv[h.a]+this.inv[h.b]+this.alpha[m])}),this.taut=a.filter(h=>h.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let h=0;h<this.inv.length;h++){let m=r[0],f=1/0;for(let d of r){let A=Math.hypot(...[0,1,2].map(l=>t[h*3+l]-t[d*3+l]));A<f&&(f=A,m=d)}this.tetherPin[h]=m*3,this.tetherLength[h]=f*1.015}}step(o,n,t=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(o,.1)),.1);this.accumulator+1e-10>=go;)this.substep(n,t),this.accumulator-=go}substep(o,n){let{x:t,previous:r,velocity:a,inv:s,rest:c,nx:u,ny:h}=this,m=s.length;r.set(t),this.time+=go;let f=this.time*2.6,d=this.time*4.3;for(let v=0,i=0,B=0;v<m;v++,++B===u&&(B=0,i++)){let C=v*3;if(!s[v]){t[C]=c[C],t[C+1]=c[C+1],t[C+2]=c[C+2],a[C]=a[C+1]=a[C+2]=0;continue}let b=B>0?C-3:C,S=B+1<u?C+3:C,R=i>0?C-3*u:C,T=i+1<h?C+3*u:C,L=r[S]-r[b],k=r[S+1]-r[b+1],Q=r[S+2]-r[b+2],D=r[T]-r[R],M=r[T+1]-r[R+1],z=r[T+2]-r[R+2],N=k*z-Q*M,W=Q*D-L*z,$=L*M-k*D,Y=Math.sqrt(N*N+W*W+$*$)||1;N/=Y,W/=Y,$/=Y;let re=o(r[C],r[C+1],r[C+2]),U=re[0],Z=re[1],te=U-a[C],se=-a[C+1],ee=Z-a[C+2],_=te*N+se*W+ee*$,F=Math.sqrt(U*U+Z*Z),j=Math.max(0,Math.min(1,(3.5-F)/1.5)),K=1+3*j*j*(3-2*j),V=c[C]*.72+c[C+2]*.61,G=j*Math.min(1.3,F*1.35)*(.72*Math.sin(f+V+c[C+1]*.65)+.28*Math.sin(d+V*1.7-c[C+1]*1.2)),H=_+G,O=Math.max(-28,Math.min(28,1.05*K*H*Math.abs(H))),ne=(.06+.18*Math.min(10,Math.sqrt(te*te+se*se+ee*ee)))*(1+1.8*j);a[C]=(a[C]+(O*N+ne*(te-_*N))*go)*Vl,a[C+1]=(a[C+1]+(O*W+ne*(se-_*W)-9.81)*go)*Vl,a[C+2]=(a[C+2]+(O*$+ne*(ee-_*$))*go)*Vl,t[C]+=a[C]*go,t[C+1]+=a[C+1]*go,t[C+2]+=a[C+2]*go}let{ends:A,give:l,length:p,alpha:g,lambda:I,share:w,tetherPin:x,tetherLength:E}=this,y=p.length;I.fill(0);for(let v=0;v<Kx;v++){for(let i=0;i<y;i++){let B=A[i*2],C=A[i*2+1],b=t[C]-t[B],S=t[C+1]-t[B+1],R=t[C+2]-t[B+2],T=Math.sqrt(b*b+S*S+R*R)||1e-9,L=(p[i]-T-g[i]*I[i])*w[i];I[i]+=L;let k=L/T,Q=l[i*2]*k,D=l[i*2+1]*k;t[B]-=Q*b,t[B+1]-=Q*S,t[B+2]-=Q*R,t[C]+=D*b,t[C+1]+=D*S,t[C+2]+=D*R}for(let i=0;i<m;i++)if(s[i]){let B=i*3,C=x[i],b=E[i],S=t[B]-c[C],R=t[B+1]-c[C+1],T=t[B+2]-c[C+2],L=S*S+R*R+T*T;if(L>b*b){let k=b/Math.sqrt(L);t[B]=c[C]+S*k,t[B+1]=c[C+1]+R*k,t[B+2]=c[C+2]+T*k}t[B+1]<n&&(t[B+1]=n)}}for(let v=0;v<m;v++)if(s[v]){let i=v*3;a[i]=(t[i]-r[i])/go,a[i+1]=(t[i+1]-r[i+1])/go,a[i+2]=(t[i+2]-r[i+2])/go}}maxStretch(){return Math.max(...this.taut.map(o=>Math.hypot(...[0,1,2].map(n=>this.x[o.a*3+n]-this.x[o.b*3+n]))/o.length))}};function Ip(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),Yx(e)}function Yx(e){return(e.parent?e.parent.matrixWorld.clone().invert():new Ue).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new mt().setFromObject(e)}function bp(e,o){let n=new Map,t=[],r=new Float64Array(e.length);for(let a=0;a<o.length;a+=3){let[s,c,u]=[o[a]*3,o[a+1]*3,o[a+2]*3],h=(f,d,A)=>e[f+A]-e[d+A],m=[0,1,2].map(f=>{let d=(f+1)%3,A=(f+2)%3;return h(u,c,d)*h(s,c,A)-h(u,c,A)*h(s,c,d)});for(let f of[s,c,u])for(let d=0;d<3;d++)r[f+d]+=m[d]}for(let a=0;a<r.length;a+=3){let s=1/(Math.hypot(r[a],r[a+1],r[a+2])||1);r[a]*=s,r[a+1]*=s,r[a+2]*=s}for(let a=0;a<e.length/3;a++){let s=Math.round(e[a*3]*2e4)+","+Math.round(e[a*3+1]*2e4)+","+Math.round(e[a*3+2]*2e4),c=n.get(s);if(!c){n.set(s,[[a]]);continue}let u=c.find(([h])=>r[h*3]*r[a*3]+r[h*3+1]*r[a*3+1]+r[h*3+2]*r[a*3+2]>.15);u?u.push(a):c.push([a])}for(let a of n.values())for(let s of a)s.length>1&&t.push(s.length,...s);return Int32Array.from(t)}function Cp(e,o){for(let n=0;n<o.length;n+=o[n]+1){let t=0,r=0,a=0,s=n+1+o[n];for(let u=n+1;u<s;u++){let h=o[u]*3;t+=e[h],r+=e[h+1],a+=e[h+2]}let c=1/(Math.sqrt(t*t+r*r+a*a)||1);t*=c,r*=c,a*=c;for(let u=n+1;u<s;u++){let h=o[u]*3;e[h]=t,e[h+1]=r,e[h+2]=a}}}function Jx(e){return e.garments.map(({patch:o,binding:n})=>{let t=new Int32Array(n.length),r=new Int32Array(4*t.length),a=new Float64Array(r.length),s=new Float64Array(t.length);for(let c=0;c<t.length;c++){let u=n[c];t[c]=u.id,s[c]=u.blend,r.set(u.keys,c*4),a.set(u.weights,c*4)}return{nx:o.nx,ny:o.ny,positions:Array.from(o.rest),pins:Array.from(o.pins),ids:t,keys:r,weights:a,blend:s}})}var jx=1/30;function Sp(e,o,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(t){let r=this.bind(t);for(;!r.next().done;);},async prepare(t,r){let a=this.bind(t),s=performance.now();for(;!a.next().done;)performance.now()-s<4||(await r(),s=performance.now())},*bind(t){let r=t.geometry,a=r.attributes.position,s=Float32Array.from(a.array),c=a.count;t.updateWorldMatrix(!0,!1);for(let k=0;k<c;k++)s[k*3+1]=-a.getZ(k),s[k*3+2]=a.getY(k);let u=t.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),h=new e.Vector3(1,0,0).transformDirection(u),m=new e.Vector3(h.z,0,-h.x),f=k=>.208+.12*k*k,d=new Uint8Array(c),A=Int32Array.from({length:c},(k,Q)=>Q),l=k=>{for(;A[k]!==k;)A[k]=A[A[k]],k=A[k];return k},p=(k,Q)=>{d[k]&&d[Q]&&(A[l(k)]=l(Q))},g=new Map;for(let k=0;k<c;k++){k%2048||(yield);let Q=s[k*3],D=s[k*3+2];if(d[k]=Math.abs(Q)<.858&&D<f(Q)-.012,!d[k])continue;let M=Q>.704?1:0,z=Math.round(Q*1e4),N=Math.round(s[k*3+1]*1e4),W=Math.round(D*1e4),$=Math.abs(z)<5e4&&Math.abs(N)<5e4&&Math.abs(W)<5e4?(((z+5e4)*100001+(N+5e4))*100001+(W+5e4))*2+M:`${z},${N},${W},${M}`;g.has($)?p(k,g.get($)):g.set($,k)}let I=r.index?.array||Uint32Array.from({length:c},(k,Q)=>Q);for(let k=0;k<I.length;k+=3)for(let Q=0;Q<3;Q++){!Q&&!(k%6144)&&(yield);let D=I[k+Q],M=I[k+(Q+1)%3];s[D*3]>.704==s[M*3]>.704&&p(D,M)}let w=new Map;for(let k=0;k<c;k++){if(k%4096||(yield),!d[k])continue;let Q=l(k);w.has(Q)||w.set(Q,[]),w.get(Q).push(k)}let x=[...w.values()].filter(k=>k.length>150),E=.004,y=.003,v=new Map,i=new Uint8Array(c),B=(k,Q,D)=>Math.abs(k)<5e4&&Math.abs(Q)<5e4&&Math.abs(D)<5e4?((k+5e4)*100001+(Q+5e4))*100001+(D+5e4):`${k},${Q},${D}`,C=0;for(let k=0;k<x.length;k++)for(let Q of x[k]){C++%1024||(yield),i[Q]=1;let D=B(Math.floor(s[Q*3]/E),Math.floor(s[Q*3+1]/E),Math.floor(s[Q*3+2]/E));v.has(D)||v.set(D,[]),v.get(D).push({id:Q,garment:k})}for(let k=0;k<c;k++)if(d[k]&&!i[k]){C++%384||(yield);let Q=s[k*3],D=s[k*3+1],M=s[k*3+2],z=Math.floor(Q/E),N=Math.floor(D/E),W=Math.floor(M/E),$=-1,Y=y*y;for(let re=-1;re<=1;re++)for(let U=-1;U<=1;U++)for(let Z=-1;Z<=1;Z++)for(let te of v.get(B(z+re,N+U,W+Z))||[]){let se=te.id*3,ee=Q-s[se],_=D-s[se+1],F=M-s[se+2],j=ee*ee+_*_+F*F;j<Y&&(Y=j,$=te.garment)}$>=0&&x[$].push(k)}yield,Ip(t),r.computeBoundingSphere(),t.boundingSphere=r.boundingSphere.clone(),t.boundingSphere.radius+=3,t.frustumCulled=!0;let b=new Int8Array(c).fill(-1);x.forEach((k,Q)=>{for(let D of k)b[D]=Q});let S=this.line=$1(r,k=>b[k]>=0);r.index&&r.setIndex(S.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let R=[];for(let k of x){let Q=1/0,D=-1/0,M=1/0;for(let te of k)Q=Math.min(Q,s[te*3]),D=Math.max(D,s[te*3]),M=Math.min(M,s[te*3+2]);let z=u.getMaxScaleOnAxis(),N=(D-Q)*z,W=Math.max(5,Math.ceil(N/.09)+1),$=Math.max(5,Math.ceil((f((Q+D)/2)-M)*z/.09)+1),Y=[],re=new e.Vector3;for(let te=0;te<$;te++)for(let se=0;se<W;se++){let ee=Q+(D-Q)*se/(W-1),_=te/($-1);re.set(ee,0,f(ee)+(M-f(ee))*_).applyMatrix4(u),Y.push(...re.toArray())}let U=new $s({nx:W,ny:$,positions:Y,pins:[0,W-1]}),Z=[];for(let te of k){C++%1024||(yield);let se=s[te*3],ee=s[te*3+2],_=Math.max(0,Math.min(W-1.00001,(se-Q)/(D-Q)*(W-1))),F=Math.max(0,Math.min($-1.00001,(f(se)-ee)/(f(se)-M)*($-1))),j=Math.floor(_),K=Math.floor(F),V=_-j,G=F-K,H=[K*W+j,K*W+j+1,(K+1)*W+j,(K+1)*W+j+1],O=[(1-V)*(1-G),V*(1-G),(1-V)*G,V*G],ne=(f(se)-ee)*z,ie=Math.min(1,Math.max(0,(ne-.03)/.09));Z.push({id:te,keys:H,weights:O,blend:ie})}this.garments.push({patch:U,binding:Z,normal:m}),R.push({ids:k,w:(D-Q)*z,x:(Q+D)/2,at:te=>[(s[te*3]-Q)*z,(f(s[te*3])-s[te*3+2])*z]})}yield;let T=V1(c,R.sort((k,Q)=>k.x-Q.x),r.index?.array),L=R.map(k=>{let Q=Math.ceil(k.w*100)+1,D=new Float64Array(Q),M=new Uint16Array(Q);for(let z of k.ids)if(T[z*4+1]<900){let W=Math.min(Q-1,Math.floor(T[z*4]/100));D[W]+=T[z*4+2],M[W]++}return z=>{let N=z*100-.5,W=Math.floor(N),$=Y=>{for(let re=0;re<9;re++)for(let U of[Y-re,Y+re])if(U>=0&&U<Q&&M[U])return D[U]/M[U];return 0};return $(W)+($(W+1)-$(W))*(N-W)}});for(let k of S.strays){let Q=-1,D=null,M=.1;R.forEach((z,N)=>{let W=z.at(k),$=Math.max(-W[0],W[0]-z.w,0);($<M||$===M&&Q>=0&&z.w<R[Q].w)&&(M=$,Q=N,D=[Math.min(z.w,Math.max(0,W[0])),Math.max(0,W[1])])}),Q>=0&&(T[k*4]=D[0]*1e4,T[k*4+1]=D[1]*1e4,T[k*4+2]=L[Q](D[0]),T[k*4+3]=Q+2)}r.setAttribute("aCloth",new e.BufferAttribute(T,4)),this.mesh=t,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((k,Q)=>k+Q.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(t){let r;try{r=new Worker(t.url,{type:"module"})}catch(m){console.warn("cloth worker unavailable, solving on the main thread",m);return}let a=this.mesh.geometry,s=a.index?Int32Array.from(a.index.array):Int32Array.from({length:this.position.count},(m,f)=>f);r.onmessage=m=>{let f=m.data;if(f.type==="ready"){this.affected=f.affected,this.normal.array.set(f.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(f.type==="result"){let d=new Float32Array(f.data),A=d.length,l=this.from;if(!this.to)this.from=d.slice();else if(this.alpha===1)this.from=this.to;else{let I=this.from,w=this.to,x=this.alpha;for(let E=0;E<A;E++)I[E]+=(w[E]-I[E])*x;l=w}let p=performance.now(),g=this.lastResultAt?(p-this.lastResultAt)/1e3:0;this.lastResultAt=p,this.to=d,this.alpha=0,this.blendDt=Math.max(f.dt||0,Math.min(g,.25),.001),this.buffer=l?l.buffer:null,this.inFlight=!1,this.lastMaxStretch=f.maxStretch}},r.onerror=m=>{console.warn("cloth worker failed, solving on the main thread",m.message||m),this.worker=null,this.workerReady=!1,this.inFlight=!1};let c=Float32Array.from(this.rest),u=Jx(this),h=[s.buffer,c.buffer];for(let m of u)h.push(m.keys.buffer,m.weights.buffer,m.blend.buffer,m.ids.buffer);r.postMessage({type:"init",rest:c,index:s,garments:u,dir:t.dir,top:t.top},h),this.worker=r,this.cfg=t},step(t){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+t,jx);let s=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(s&&this.ran>8)){let[c,u]=this.cfg.state(),h=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:c,adv:u,buffer:h},h?[h]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+t/this.blendDt),s)return;let c=this.from,u=this.to,h=this.alpha,m=this.position.array,f=this.normal.array,d=this.affected;for(let A=0;A<d.length;A++){let l=d[A]*3,p=A*6;m[l]=c[p]+(u[p]-c[p])*h,m[l+1]=c[p+1]+(u[p+1]-c[p+1])*h,m[l+2]=c[p+2]+(u[p+2]-c[p+2])*h;let g=c[p+3]+(u[p+3]-c[p+3])*h,I=c[p+4]+(u[p+4]-c[p+4])*h,w=c[p+5]+(u[p+5]-c[p+5])*h,x=Math.sqrt(g*g+I*I+w*w)||1;f[l]=g/x,f[l+1]=I/x,f[l+2]=w/x}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,a=this.normal.array;for(let{patch:s,binding:c}of this.garments){s.step(t,o);for(let{id:u,keys:h,weights:m,blend:f}of c)for(let d=0;d<3;d++){let A=0;for(let l=0;l<4;l++)A+=(s.x[h[l]*3+d]-s.rest[h[l]*3+d])*m[l];r[u*3+d]=this.rest[u*3+d]+A*f,a[u*3+d]=this.restNormal[u*3+d]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Cp(this.normal.array,this.joined||=bp(this.rest,this.mesh.geometry.index.array))}}}function Mp({islandTop:e,clothWorkerUrl:o,syncCloth:n,field:t=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new X(.9207,.3903,0)}},a=e;function s(w,x){let E=Math.sin(w*127.1+x*311.7)*43758.5453;return E-Math.floor(E)}let c=new Float64Array(256*6).fill(NaN);function u(w,x,E){c[w]=x,c[w+1]=E,c[w+2]=s(x,E),c[w+3]=s(x+1,E),c[w+4]=s(x,E+1),c[w+5]=s(x+1,E+1)}function h(w,x){let E=((x&15)*16+(w&15))*6;return(c[E]!==w||c[E+1]!==x)&&u(E,w,x),E+2}function m(w,x){let E=Math.floor(w),y=Math.floor(x),v=w-E,i=x-y;v=v*v*(3-2*v),i=i*i*(3-2*i);let B=h(E,y),C=c[B],b=c[B+1],S=c[B+2],R=c[B+3];return(C*(1-v)+b*v)*(1-i)+(S*(1-v)+R*v)*i}let f=cs.toHalfFloat;function d(){let w=0,x=0;for(;w===0;)w=Math.random();for(;x===0;)x=Math.random();return Math.sqrt(-2*Math.log(w))*Math.cos(2*Math.PI*x)}let A={x:NaN,y:NaN,z:NaN},l={dir:new Me(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(w){let E=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*w+E*Math.sqrt(w)*d(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*w,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(w,x,E,y){return A.x=w,A.y=x,A.z=E,this.atPoint(A,y)},atPoint({x:w,y:x,z:E},y){let v=this.dir,i=w*v.x+E*v.y-this.adv,B=-w*v.y+E*v.x,C=m(i*.04,B*.1),b=m(i*.17+7.3,B*.24-3.1),S=.45+1*C+.35*(b-.5),R=.55+.45*Math.min(Math.max((x-a+.4)/5,0),1),T=this.U*S*R,L=(b-.5)*.45,k=Math.cos(L),Q=Math.sin(L);return y.x=T*(v.x*k-v.y*Q),y.y=T*(v.x*Q+v.y*k),y}},p={W:t[0],H:t[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Me},uSize:{value:new Me(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(w){this.box=w;let x=this.W*this.H;this.d=new Float32Array(x*2),this.v=new Float32Array(x*2),this.w0=new Float32Array(x);for(let E=0;E<this.H;E++)for(let y=0;y<this.W;y++)this.w0[E*this.W+y]=2*Math.PI*(1.15+.09*(m(y*.11,E*.13)-.5));this.data=new Uint16Array(x*4),this.tex=new la(this.data,this.W,this.H,tn,Ro),this.tex.minFilter=this.tex.magFilter=en,this.tex.wrapS=this.tex.wrapT=GA,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(w.min.x,w.min.z),this.uSize.value.set(w.max.x-w.min.x,w.max.z-w.min.z)},step(w){if(!this.box)return;let{W:x,H:E,d:y,v,w0:i,data:B}=this,C=this.uSize.value.x/x,b=this.uSize.value.y/E,S=this.uMin.value.x,R=this.uMin.value.y,T=.38,L=.7,k=.16,Q=3,D=l.dir.x,M=l.dir.y,z=l.adv,N=l.U,W=.55+.45*Math.min(Math.max((a+.4-a+.4)/5,0),1),$=NaN,Y=NaN,re=0,U=0,Z=0,te=0,se=NaN,ee=NaN,_=0,F=0,j=0,K=0;for(let V=0;V<E;V++){let G=R+(V+.5)*b,H=G*M,O=G*D;for(let ne=0;ne<x;ne++){let ie=V*x+ne,oe=ie*2,ce=S+(ne+.5)*C,ue=ce*D+H-z,we=-ce*M+O,ve=ue*.04,pe=we*.1,ye=Math.floor(ve),ge=Math.floor(pe);if(ve-=ye,pe-=ge,ve=ve*ve*(3-2*ve),pe=pe*pe*(3-2*pe),ye!==$||ge!==Y){$=ye,Y=ge;let tt=h(ye,ge);re=c[tt],U=c[tt+1],Z=c[tt+2],te=c[tt+3]}let Se=(re*(1-ve)+U*ve)*(1-pe)+(Z*(1-ve)+te*ve)*pe;if(ve=ue*.17+7.3,pe=we*.24-3.1,ye=Math.floor(ve),ge=Math.floor(pe),ve-=ye,pe-=ge,ve=ve*ve*(3-2*ve),pe=pe*pe*(3-2*pe),ye!==se||ge!==ee){se=ye,ee=ge;let tt=h(ye,ge);_=c[tt],F=c[tt+1],j=c[tt+2],K=c[tt+3]}let Le=(_*(1-ve)+F*ve)*(1-pe)+(j*(1-ve)+K*ve)*pe,ze=N*(.45+1*Se+.35*(Le-.5))*W,ht=(Le-.5)*.45,Yt=Math.cos(ht),Bt=Math.sin(ht),Ee=ze*(D*Yt-M*Bt),Ke=ze*(D*Bt+M*Yt),je=Math.sqrt(Ee*Ee+Ke*Ke),Ye=i[ie],J=ne>0?oe-2:oe,me=ne<x-1?oe+2:oe,Ie=V>0?oe-2*x:oe,Ne=V<E-1?oe+2*x:oe,Te=y[J]+y[me]+y[Ie]+y[Ne]-4*y[oe],wt=y[J+1]+y[me+1]+y[Ie+1]+y[Ne+1]-4*y[oe+1],it=L*je*Ee-Ye*Ye*y[oe]-2*T*Ye*v[oe]+Q*Te,Ft=L*je*Ke-Ye*Ye*y[oe+1]-2*T*Ye*v[oe+1]+Q*wt;v[oe]+=it*w,v[oe+1]+=Ft*w,y[oe]+=v[oe]*w,y[oe+1]+=v[oe+1]*w;let At=Math.sqrt(y[oe]*y[oe]+y[oe+1]*y[oe+1]);At>k&&(y[oe]*=k/At,y[oe+1]*=k/At),B[ie*4]=f(y[oe]),B[ie*4+1]=f(y[oe+1]),B[ie*4+2]=f(je)}}this.tex.needsUpdate=!0}},g=new Me,I=Sp(Ve,(w,x,E)=>(l.at(w,x,E,g),[g.x,g.y]),n?null:{url:o,dir:l.dir.toArray(),top:a,state:()=>[l.U,l.adv]});return{WIND:r,Wind:l,Grass:p,Cloth:I}}function Qp({onReport:e,onEnd:o}){let n=document.getElementById("loading"),t=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),a=-1,s=0,c=0,u=0,h="loading",m=A=>{if(!Number.isFinite(A))return;s=Math.max(s,Math.min(1,A));let l=s===1?100:Math.min(99,Math.round(s*100));l!==a&&(a=l,n?.report?.(l),t&&(t.style.transform="scaleX("+l/100+")"),r&&(r.textContent=l+"%"),n&&n.setAttribute("aria-valuenow",String(l)))},f=A=>{Number.isFinite(A)&&(c=Math.max(c,A),m(c))},d=A=>{clearInterval(u),u=setInterval(()=>{if(s>=A-5e-4){clearInterval(u);return}m(Math.max(c,s+(A-s)*.08))},120)};return m(.02),e(A=>{if(A.type==="progress"&&A.total)f(.02+.43*Math.min(1,A.loaded/A.total));else if(A.type==="stage"){let l={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[A.stage];l&&typeof A.frac=="number"?(clearInterval(u),f(l[0]+(l[1]-l[0])*Math.min(1,A.frac))):l&&(f(l[0]),d(A.stage==="warming"?.855:l[1]))}else A.type==="ready"&&(clearInterval(u),f(1))}),addEventListener("message",A=>{A.origin!==location.origin||A.source!==window.parent||!A.data||h==="done"||A.data.isola==="progress"&&typeof A.data.f=="number"&&f(Math.min(.99,A.data.f))}),{ready(){h!=="done"&&(h="done",clearInterval(u),o())},get state(){return h}}}var Kl=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Xx=e=>Math.atan2(Math.sin(e),Math.cos(e)),$x=1.9;function Rp({camera:e,canvas:o,FLY:n,moving:t,groundY:r,trunk:a,onChange:s,enabled:c,lens:u=()=>{}}){let h={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},m=(_=innerWidth/innerHeight)=>{let F=Kl((_-.5)/1.1),j=h.tall,K=h.wide,V=j.fov+(K.fov-j.fov)*F,G=2*Math.atan(Math.tan(h.open*Math.PI/180)/_)*180/Math.PI;return{fov:Math.min(V,Math.max(32,G)),pitch:j.pitch+(K.pitch-j.pitch)*F}},f=0,d=_=>{_===f&&!_||(f=_,u(_,m().fov,h.near))},A=null,l=[],p="free",g=null,I=new wf,w=new Me;function x(_){_.updateWorldMatrix(!0,!1);let F=_.geometry;F.boundingBox||F.computeBoundingBox();let j=F.boundingBox.clone(),K=F.attributes.position,V=-1/0,G=new X,H=(j.max.x-j.min.x)*.2,O=(j.min.z+j.max.z)/2;if(K&&K.array)for(let ce=0;ce<K.count;ce++)G.fromBufferAttribute(K,ce),Math.abs(G.x)<H&&G.z>O&&G.y>V&&(V=G.y);Number.isFinite(V)||(V=j.min.y+(j.max.y-j.min.y)*.4);let ne=_.matrixWorld.clone(),ie=new X(0,V,O+(j.max.z-O)*.15).applyMatrix4(ne),oe=new X().setFromMatrixColumn(ne,2);oe.y=0,oe.normalize(),A={mat:ne,inv:ne.clone().invert(),bb:j,seat:ie,fwd:oe}}function E(_,F=0){_.updateWorldMatrix(!0,!1);let j=_.geometry;j.boundingBox||j.computeBoundingBox();let K=j.boundingBox.clone();F&&K.expandByScalar(-F),l.push({inv:_.matrixWorld.clone().invert(),bb:K})}let y=new X,v=new X,i=new mt,B=new mi,C=new X;function b(_,F,j,K,V){if(y.copy(j.origin).applyMatrix4(_),v.copy(j.direction).transformDirection(_),i.copy(F),K){let G=new X().setFromMatrixColumn(V,0).length(),H=new X().setFromMatrixColumn(V,1).length(),O=new X().setFromMatrixColumn(V,2).length();i.min.x-=K/G,i.max.x+=K/G,i.min.y-=K/H,i.max.y+=K/H,i.min.z-=K/O,i.max.z+=K/O}return B.set(y,v),B.intersectBox(i,C)?C.applyMatrix4(_.clone().invert()).distanceTo(j.origin):1/0}function S(_,F,j){if(!A||!c())return!1;let K=o.getBoundingClientRect();w.set((_-K.left)/K.width*2-1,-((F-K.top)/K.height)*2+1),e.updateMatrixWorld(),I.setFromCamera(w,e);let V=I.ray,G=A.seat.distanceTo(V.origin),H=K.height/2/Math.tan(e.fov*Math.PI/360),O=Math.max(.05,(j?14:4)*G/H),ne=b(A.inv,A.bb,V,O,A.mat);if(!Number.isFinite(ne))return!1;for(let ie of l)if(b(ie.inv,ie.bb,V,0,null)<ne-.3)return!1;if(a()){let ie=a(),oe=V.origin.x-ie.x,ce=V.origin.z-ie.z,ue=V.direction.x,we=V.direction.z,ve=ue*ue+we*we,pe=2*(oe*ue+ce*we),ye=oe*oe+ce*ce-.6*.6,ge=pe*pe-4*ve*ye;if(ve>1e-9&&ge>0){let Se=(-pe-Math.sqrt(ge))/(2*ve);if(Se>0&&Se<ne-.3&&V.origin.y+V.direction.y*Se<ie.top)return!1}}return!0}let R=(_,F,j,K=new X)=>K.set(A.seat.x+A.fwd.x*j-A.fwd.z*_,A.seat.y+F,A.seat.z+A.fwd.z*j+A.fwd.x*_),T=()=>Math.atan2(-A.fwd.x,-A.fwd.z);function L(_,F,j=new X){R(0,h.up+Math.sin(F)*h.nod,h.ahead,j);let K=h.lean+h.dip*Kl((-F-.15)/.75);return j.x+=Math.sin(_)*K,j.z+=Math.cos(_)*K,j}let k=()=>{let _=T(),{pitch:F}=m();return{pos:L(_,F),yaw:_,pitch:F}};function Q(){let _=new X;A.mat.decompose(new X,new Jt,_);let F=A.seat.clone().applyMatrix4(A.inv),j=R(0,0,(A.bb.max.z-F.z)*_.z+$x+.35),K=a();if(K){let V=j.x-K.x,G=j.z-K.z,H=Math.hypot(V,G);if(H<K.r+.2){let O=(K.r+.2)/Math.max(H,.001);j.x=K.x+V*O,j.z=K.z+G*O}}return j.y=Math.max(1.2,r(j.x,j.z)+1.8),{pos:j,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function D(_){for(let F=1;F<_.length;F++)_[F].yaw=_[F-1].yaw+Xx(_[F].yaw-_[F-1].yaw);return Object.fromEntries([["x",F=>F.pos.x],["y",F=>F.pos.y],["z",F=>F.pos.z],["yaw",F=>F.yaw],["pitch",F=>F.pitch]].map(([F,j])=>{let K={t:_.map(O=>O.t),v:_.map(j),m:null},{t:V,v:G}=K,H=G.length-1;return K.m=G.map((O,ne)=>{if(!ne||ne===H)return 0;let ie=(G[ne]-G[ne-1])/(V[ne]-V[ne-1]),oe=(G[ne+1]-G[ne])/(V[ne+1]-V[ne]);return ie*oe<=0?0:3*(V[ne+1]-V[ne-1])/((2*V[ne+1]-V[ne]-V[ne-1])/ie+(V[ne+1]+V[ne]-2*V[ne-1])/oe)}),[F,K]}))}function M(_,F){let{t:j,v:K,m:V}=_,G=0;for(;G<j.length-2&&F>j[G+1];)G++;let H=j[G+1]-j[G],O=Math.min(1,Math.max(0,(F-j[G])/H)),ne=O*O*(3-2*O),ie=O*O*O;return K[G]+(K[G+1]-K[G])*ne+H*((ie-2*O*O+O)*V[G]+(ie-O*O)*V[G+1])}function z(_,F){g={lens:f,T:_.at(-1).t,line:_.at(-1).t>0?D(_):null,end:_.at(-1),t:0,next:F}}let N=()=>({t:0,pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch});function W(){let _=N(),F=_.pos,j=F.x-A.seat.x,K=F.z-A.seat.z,V=A.fwd,G=-j*V.z+K*V.x,H=j*V.x+K*V.z,O=k(),ne=[_],ie=Se=>Math.atan2(Se.x-A.seat.x,Se.z-A.seat.z),oe=G<0?-1:1,ce=0,ue=a(),we=(Se,Le,ze,ht)=>ne.push({t:ce+=Se,pos:Le,yaw:ze,pitch:ht}),ve=()=>ne.at(-1).pos,pe=Se=>Math.min(2.6,.35+Math.pow(ve().distanceTo(Se),.62)*.42);if(H<.9&&!(Math.abs(G)<1.2&&H>.2)){if(ue){let Le=R(oe*1.95,0,-.1),ze=Le.x-F.x,ht=Le.z-F.z,Yt=Math.min(1,Math.max(0,((ue.x-F.x)*ze+(ue.z-F.z)*ht)/(ze*ze+ht*ht||1)));Math.hypot(F.x+ze*Yt-ue.x,F.z+ht*Yt-ue.z)<1.1&&(oe=-oe)}if(Math.abs(G)<1.6||H<-.6){let Le=R(oe*1.95,1.02,-.15);we(pe(Le),Le,ie(Le),-.3)}let Se=R(oe*1.15,1.03,.95);we(pe(Se),Se,O.yaw+oe*.85,-.42)}else{if(Math.abs(G)>1.4&&(oe=Math.sign(G)),H>1.9){let Le=R(Math.max(-2,Math.min(2,G*.45+oe*.5)),1.1,Math.max(1.5,Math.min(3,H*.4)));we(pe(Le),Le,ie(Le),-.36)}let Se=R(oe*Math.min(.9,Math.abs(G)),1.03,1.05);we(pe(Se),Se,O.yaw+oe*1,-.4)}let ye=-.92,ge=L(O.yaw,ye);return ge.y-=.035,we(1.25,ge,O.yaw,ye),we(1.7,O.pos,O.yaw,O.pitch),ne}function $(_){!A||p==="in"||p==="seated"||(p="in",s(!0),z(_?[{t:0,...k()}]:W(),"seated"),_&&re(0))}function Y(){if(p!=="seated"&&p!=="in")return;let _=N(),F=Q(),j=p==="seated"||e.position.distanceTo(A.seat)<1.6;p="out",s(!1),z(j?[_,{t:.55,pos:R(0,1,.75),yaw:_.yaw,pitch:Math.max(-.32,Math.min(_.pitch,F.pitch)-.1)},{t:1.35,...F}]:[_,{t:1,...F}],"free")}function re(_){if(p!=="free"){if((p==="seated"||p==="in")&&t()&&Y(),n.vel.set(0,0,0),g){let F=g,j=F.line;F.t=Math.min(F.T,F.t+_);let K=F.T>0?Kl(F.t/F.T):1;j?(e.position.set(M(j.x,F.t),M(j.y,F.t),M(j.z,F.t)),n.yaw=M(j.yaw,F.t),n.pitch=M(j.pitch,F.t)):(e.position.copy(F.end.pos),n.yaw=F.end.yaw,n.pitch=F.end.pitch),n.lookX=n.lookY=0,d(F.lens+((F.next==="seated"?1:0)-F.lens)*K),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),F.t>=F.T&&(p=F.next,g=null);return}p==="seated"&&(d(1),n.pitch=Math.max(h.down,Math.min(h.high,n.pitch)),L(n.yaw,n.pitch,e.position),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let U=null,Z=0,te=0,se=!1;o.addEventListener("pointerdown",_=>{_.isPrimary&&_.button===0&&(U={id:_.pointerId,x:_.clientX,y:_.clientY,t:performance.now()})}),addEventListener("pointerup",_=>{let F=U;if(U=null,!F||_.pointerId!==F.id)return;let j=_.pointerType!=="mouse",K=j?12:6;Math.hypot(_.clientX-F.x,_.clientY-F.y)>K||performance.now()-F.t>600||p==="free"&&S(_.clientX,_.clientY,j)&&$(!1)}),o.addEventListener("pointermove",_=>{if(_.pointerType!=="mouse"||_.buttons){se&&ee(!1);return}let F=_.clientX,j=_.clientY,K=()=>{Z=performance.now(),ee(p==="free"&&S(F,j,!1))};clearTimeout(te),performance.now()-Z>60?K():te=setTimeout(K,60)}),o.addEventListener("pointerleave",()=>ee(!1));function ee(_){_!==se&&(se=_,document.body.classList.toggle("over-bench",_))}return{addBench:x,addOccluder:E,tick:re,sit:$,stand:Y,pose:k,headAt:L,holds:()=>p!=="free",release(){p!=="free"&&(p="free",g=null,d(0),s(!1))},refit(){f&&u(f,m().fov,h.near)},lens:m,get state(){return p},ready:()=>!!A&&c(),far:_=>A?Math.hypot(_.x-A.seat.x,_.z-A.seat.z):1/0,get info(){return A&&{seat:A.seat.toArray(),fwd:A.fwd.toArray(),ground:r(A.seat.x,A.seat.z)}},LOOK:h}}function kp(e,o){let n=e.matrixWorld.clone().invert(),t=new Ue,r=Mi(n),a=new Ao,s=new mt,c=new X,u=new X,h=[],m=new WeakMap;function f(g){if(!g.isPerspectiveCamera||g.isArrayCamera||!e.visible)return 0;g.updateWorldMatrix(!0,!1),t.multiplyMatrices(n,g.matrixWorld),c.setFromMatrixPosition(t);let I=c.z>o.z[1]?1:c.z<o.z[0]?-1:0;if(!I||c.y<.2||c.y>3.2)return 0;let w=o.z[I>0?1:0];if(Math.abs(c.z-w)>5)return 0;t.multiply(g.projectionMatrixInverse);for(let x=0;x<4;x++)if(u.set(x&1?1:-1,x&2?1:-1,-1).applyMatrix4(t),(u.z-w)*I<.1||(u.sub(c),u.z*I>=0)||(u.multiplyScalar((w-.4*I-c.z)/u.z).add(c),!(u.x>o.x[0]+.6&&u.x<o.x[1]-.6&&u.y>-.35&&u.y<3.3)))return 0;return I}function d(g){g?.visible&&(g.visible=!1,h.push(g))}function A(g,I){if(!g.visible||g.castShadow||!g.geometry.boundingBox)return;let w=m.get(g);w||(g.updateWorldMatrix(!0,!1),w=g.geometry.boundingBox.clone().applyMatrix4(t.multiplyMatrices(n,g.matrixWorld)),m.set(g,w)),(I>0?w.max.z<o.z[1]-1.5:w.min.z>o.z[0]+1.5)&&d(g)}function l(g,I,w,x,E){let y=f(g);if(y){if(d(I),E){t.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse).multiply(e.matrixWorld),a.setFromProjectionMatrix(t);let v=o.z[y>0?1:0],i=(B,C)=>{!B.visible||!B.geometry.boundingBox||(s.copy(r.local(B,C)),y>0?s.min.z=Math.max(s.min.z,v-.45):s.max.z=Math.min(s.max.z,v+.45),(s.isEmpty()||!a.intersectsBox(s))&&r.omit(B))};for(let{mesh:B,drift:C}of E)i(B,C);for(let B of w)i(B.mesh,1.05);for(let B of x)for(let C of B.meshes)i(C,1.05);return}for(let v of w)A(v.mesh,y);for(let v of x)for(let i of v.meshes)A(i,y)}}function p(){for(r.end();h.length;)h.pop().visible=!0}return{covered:f,begin:l,end:p}}function Dp({world:e,camera:o,FLY:n,CTL:t,HORIZON:r,applyHorizon:a,doorButton:s,dev:c=!1}){let u={position:o.position.clone(),turn:o.quaternion.clone()},h=()=>new Promise(C=>{let b=setTimeout(C,120);requestAnimationFrame(()=>setTimeout(()=>{clearTimeout(b),C()},0))}),m=null,f=null,d=null,A=null,l=!1,p=!1,g=null,I=0,w=0,x=!1,E=document.createElement("style");E.textContent=".brush-in :is(.seat-chip, #fps, #hud, #turn) { display: none !important; }";let y=C=>{C.key==="Escape"&&l&&(C.stopImmediatePropagation(),C.preventDefault(),v.leave())},v={load:()=>import("./brush-BV2IUJXA.js"),onLeave:null,get ready(){return!!f},get active(){return l},get busy(){return l&&(p||f.shown<1||!!d?.twin.busy)},get held(){return l&&p},get world(){return f},get other(){return d},want(){let C=I;return m||=(async()=>{let[b,S]=await Promise.all([v.load(),e()]);A=b,x=!!S.touch;let R=await b.createBrush(S,h);return await R.prepare(),C!==I?(R.dispose(),!1):(R.room&&(d=b.createOtherSide({house:S.house,painted:R,camera:o,renderer:S.renderer,FLY:n,touch:x,onHome:()=>B()})),f=R,!0)})().catch(b=>(console.warn("the painted island stays shut",b),c&&(window.BRUSH_ERR=String(b?.stack||b)),C===I&&(m=null),!1))},enter(C={}){return f?i(C):v.want().then(b=>b&&i(C))},leave(){!l||p||d?.twin.busy||(p=!0,f.close(),s().hide(),t.releaseMovement())},forget(){return l?!1:(I++,f?.dispose(),f=d=null,m=null,!0)},draw(C){let b=w?Math.min(.1,(C-w)/1e3):0;w=C,f.draw(C),p?f.shown<=0&&B():d?.twin.busy&&d.twin.after(b)}};function i({onGone:C=null,at:b=null,eye:S,look:R}){if(l)return!1;if(f.under(!!C),g=C,E.isConnected||document.head.append(E),u.scroll=document.body.classList.contains("scroll-in"),document.body.classList.remove("scroll-in"),document.body.classList.add("brush-in"),Object.assign(u,{yaw:n.yaw,pitch:n.pitch,ground:n.ground,on:n.on,hold:r.hold,near:o.near,fov:o.fov}),u.position.copy(o.position),u.turn.copy(o.quaternion),t.releaseMovement(),n.on=!0,n.hand=-1,r.hold=1,o.fov=n.fov0,d?.pen(!0),w=0,d&&b&&!S)o.near=.08,a(),n.ground=d.walk,d.twin.step(b,window.SCROLL?.doors[1]?.through);else{let T=A.arrival(o.aspect);n.ground=d?.walk||null,o.near=1.5,a(),o.position.set(...S||T.eye),o.lookAt(...R||T.look),t.syncFromCamera()}return f.shown=0,f.open(),p=!1,l=!0,s().hide(),addEventListener("keydown",y,!0),!0}function B(){let C=g?f.veil():null,b=g;g=null,f.under(!1),l=p=!1,removeEventListener("keydown",y,!0),document.body.classList.remove("brush-in","scroll-in"),u.scroll&&document.body.classList.add("scroll-in"),t.releaseMovement(),d?.pen(!1),d?.twin.rest(),d?.walk.shut(),s().hide(),n.on=u.on,n.ground=u.ground,n.hand=1,r.hold=u.hold,o.near=u.near,o.fov=u.fov,a(),o.position.copy(u.position),n.yaw=u.yaw,n.pitch=u.pitch,o.quaternion.copy(u.turn),o.updateMatrixWorld(),b?.({veil:C}),v.onLeave?.()}return v}var Zx="6.0.21",e5="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Tp(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var Hp=typeof window>"u";function t5(e,o){if(!o)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),t=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,a=t?parseInt(t[1],10):void 0;return r!==void 0&&a!==void 0?r>=7&&a>r?a:r:r??a}var Yn=(()=>{if(Hp)return;let{userAgent:e,platform:o,maxTouchPoints:n}=window.navigator,t=/(iphone|ipod|ipad)/i.test(e),r=o==="iPad"||o==="MacIntel"&&n>0,a=/android/i.test(e),s=t5(e,t||r);return{isIpad:r,isMobile:a||t||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:s}})(),Lp=34962;function o5(e,o,n){if(!n)return[o];let t="801621810",r="8016218135",a="80162181161",s=Yn?.isIpad?[["a7",a,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",t,15],["a12x",t,15],["a12z",t,15],["a14",t,15],["a15",t,15],["a16",t,15],["a17 pro",t,15],["m1",t,15],["m2",t,15],["m3",t,15],["m4",t,15],["m5",t,15]]:[["a7",a,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",t,15],["a12",t,15],["a13",t,15],["a14",t,15],["a15",t,15],["a16",t,15],["a17 pro",t,15],["a18",t,15],["a18 pro",t,15],["a19",t,15],["a19 pro",t,15]];if(!(Yn?.iOSVersion!==void 0&&Yn.iOSVersion>=14)){let c=s5(e);if(c==="80162181255")s=s.filter(([,,u])=>u>=14);else{let u=s.filter(([,h])=>h===c);u.length&&(s=u)}}return s=a5(s,Yn?.iOSVersion,!!Yn?.isIpad),s.map(([c])=>`apple ${c} gpu`)}var n5=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function r5(e,o){let n=n5.findLast(t=>e>=t.minIOS);return n?o?n.ipad:n.iphone:0}function a5(e,o,n){if(!o)return e;let t=r5(o,n);return t?e.filter(([r])=>{if(r.startsWith("m"))return!0;let a=/^a(\d+)/.exec(r);return a?parseInt(a[1],10)>=t:!0}):e}function s5(e){let o=e.createShader(35633),n=e.createShader(35632),t=e.createProgram();if(!(n&&o&&t))return;e.shaderSource(o,`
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
  `),e.compileShader(o),e.compileShader(n),e.attachShader(t,o),e.attachShader(t,n),e.linkProgram(t),e.detachShader(t,o),e.detachShader(t,n),e.deleteShader(o),e.deleteShader(n),e.useProgram(t);let r=e.createBuffer();e.bindBuffer(Lp,r),e.bufferData(Lp,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let a=e.getAttribLocation(t,"aPosition");e.vertexAttribPointer(a,3,5126,!1,0,0),e.enableVertexAttribArray(a),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let s=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,s),e.deleteProgram(t),e.deleteBuffer(r),s.join("")}function i5(e,o,n){return o==="apple gpu"?o5(e,o,n):[o]}function Zs(e){"@babel/helpers - typeof";return Zs=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(o){return typeof o}:function(o){return o&&typeof Symbol=="function"&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},Zs(e)}function c5(e,o){if(Zs(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var t=n.call(e,o||"default");if(Zs(t)!="object")return t;throw TypeError("@@toPrimitive must return a primitive value.")}return(o==="string"?String:Number)(e)}function l5(e){var o=c5(e,"string");return Zs(o)=="symbol"?o:o+""}function A5(e,o,n){return(o=l5(o))in e?Object.defineProperty(e,o,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[o]=n,e}var zp=class extends Error{constructor(...e){super(...e),A5(this,"name","OutdatedBenchmarksError")}};function f5(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var Yl=[],_p=[];function u5(e,o){if(e===o)return 0;let n=e;e.length>o.length&&(e=o,o=n);let t=e.length,r=o.length;for(;t>0&&e.charCodeAt(t-1)===o.charCodeAt(r-1);)t--,r--;let a=0;for(;a<t&&e.charCodeAt(a)===o.charCodeAt(a);)a++;if(t-=a,r-=a,t===0)return r;let s,c=0,u,h,m=0,f=0;for(;m<t;)_p[m]=e.charCodeAt(a+m),Yl[m]=++m;for(;f<r;)for(s=o.charCodeAt(a+f),u=f++,c=f,m=0;m<t;m++)h=s===_p[m]?u:u+1,u=Yl[m],c=Yl[m]=u>c?h>c?c+1:h:h>u?u+1:h;return c}function d5(e){return e.split(/[.,()[\]/\s]/g).sort().filter((o,n,t)=>n===0||o!==t[n-1]).join(" ")}function h5(e,o=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:o,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function m5(e){return e!=null}var Np=async({mobileTiers:e=[0,15,30,60],desktopTiers:o=[0,15,30,60],override:n={},glContext:t,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:a=`https://unpkg.com/@pmndrs/detect-gpu@${Zx}/dist/benchmarks`}={})=>{let s={},c=!1;if(Hp)return{tier:0,type:"SSR"};let{isIpad:u=!!Yn?.isIpad,isMobile:h=!!Yn?.isMobile,screenSize:m=window.screen,loadBenchmarks:f=async v=>{let[i,...B]=await fetch(`${a}/${v}`).then(C=>C.json());if(parseInt(i.split(".")[0],10)<4)throw new zp("Detect GPU benchmark data is out of date. Please update to version 4x");return B}}=n,{renderer:d}=n,A=v=>{let i=h?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let B of i)if(v.includes(B))return B};async function l(v){let i=A(v);if(!i)return;let B=`${h?"m":"d"}-${i}${u?"-ipad":""}.json`,C=s[B]=s[B]??f(B),b;try{b=await C}catch(Y){if(Y instanceof zp)throw Y;c=!0;return}let S=f5(v),R=b.filter(([,Y])=>Y===S);R.length||(R=b.filter(([Y])=>Y.includes(v)));let T=R.length;if(T===0)return;let L=d5(v),[k,,,,Q]=T>1?R.map(Y=>[Y,u5(L,Y[2])]).sort(([,Y],[,re])=>Y-re)[0][0]:R[0],D=Number.MAX_VALUE,M,{devicePixelRatio:z}=window,N=m.width*z*m.height*z;for(let Y of Q){let[re,U]=Y,Z=re*U,te=Math.abs(N-Z);te<D&&(D=te,M=Y)}if(!M)return;let[,,W,$]=M;return[D,W,k,$]}let p=(v,i,B,C,b)=>({device:b,fps:C,gpu:B,isMobile:h,tier:v,type:i}),g,I="";if(d)d=Tp(d),g=[d];else{let v=t||h5(Yn?.isSafari12,r);if(!v)return p(0,"WEBGL_UNSUPPORTED");let i=Yn?.isFirefox?null:v.getExtension("WEBGL_debug_renderer_info");if(d=i?v.getParameter(i.UNMASKED_RENDERER_WEBGL):v.getParameter(v.RENDERER),!d)return p(1,"FALLBACK");I=d,d=Tp(d),g=i5(v,d,h)}if(!h&&d==="apple gpu")return p(Fp(60,o),"BENCHMARK","apple m-series",60);let w=(await Promise.all(g.map(l))).filter(m5).sort(([v=Number.MAX_VALUE,i],[B=Number.MAX_VALUE,C])=>v===B?i-C:v-B);if(!w.length){let v=d.replace(/,/g,""),i=e5.find(B=>v.includes(B));return i?p(0,"BLOCKLISTED",i):c?p(1,"BENCHMARK_FETCH_FAILED",`${d} (${I})`):p(1,"FALLBACK",`${d} (${I})`)}let[,x,E,y]=w[0];return x===-1?p(0,"BLOCKLISTED",E,x,y):p(Fp(x,h?e:o),"BENCHMARK",E,x,y)};function Fp(e,o){for(let n=o.length-1;n>=0;n--)if(e>=o[n])return n;return 0}var Jl=5e4,Gp=e=>e.isInterleavedBufferAttribute?e.data:e,jl=e=>{let o=e.getWorldScale(new X);return Math.max(o.x,o.y,o.z)||1};function Pp(e,o){let n=new Set;for(let r of o){for(let a of Object.values(r.geometry.attributes))n.add(Gp(a));r.geometry.index&&n.add(r.geometry.index)}let t=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(a=>n.has(Gp(a)))&&t.push(r)}),t}function Op(e,o,{workerUrl:n,ratio:t=.2,error:r=.03,far:a=null,farOnly:s=[],keep:c=new Set}){return new Promise((u,h)=>{let m;try{m=new Worker(n,{type:"module"})}catch(g){h(g);return}let f=[],d=performance.now(),A=0,l=(g,I,w,x)=>{let E=g.geometry,y=E.index,v=E.attributes.position;if(!y||!y.array||!v||E.groups.length)return;let i=v.count,B=new Float32Array(i*3);for(let b=0;b<i;b++)B[b*3]=v.getX(b),B[b*3+1]=v.getY(b),B[b*3+2]=v.getZ(b);let C=new Uint32Array(y.array);f.push({id:A,o:g,level:I,before:C.length/3,n:i}),m.postMessage({id:A++,index:C,positions:B,target:Math.max(3,Math.floor(C.length*w/3)*3),error:x/jl(g),lock:I==="near"},[C.buffer,B.buffer])};for(let g of e)l(g,"near",g.userData.lightenRatio||t,g.userData.lightenError||r),a&&l(g,"far",a.ratio,a.error);if(a)for(let g of s)l(g,"far",a.ratio,a.error);if(!f.length){m.terminate(),u([]);return}let p=new Map;m.onerror=g=>{m.terminate(),h(g.error||new Error(g.message))},m.onmessage=({data:{id:g,index:I}})=>{if(p.set(g,I),p.size<f.length)return;m.terminate();for(let E of o)E.geometry.dispose();let w=new Map;for(let E of f){let y=p.get(E.id),v=new Qe(E.n<=65536?new Uint16Array(y):y,1),i=E.o.userData.lod||(E.o.userData.lod={near:E.o.geometry.index,far:null,on:"near"});E.level==="near"?(E.o.geometry.setIndex(v),i.near=v):i.far=v;let B=w.get(E.o)||w.set(E.o,[E.o.name,E.before,E.before,E.before]).get(E.o);B[E.level==="near"?2:3]=y.length/3}for(let E of o)c.has(E.geometry)||pa(E,new Set);let x=[...w.values()];x.forEach(E=>E.push(Math.round(performance.now()-d))),u(x)}})}function Wp(e){return e.filter(o=>o.geometry.index&&o.geometry.index.array&&o.geometry.attributes.position&&!o.geometry.groups.length).map(o=>{let n=o.geometry.attributes.position,t=n.count,r=new Float32Array(t*3);for(let a=0;a<t;a++)r[a*3]=n.getX(a),r[a*3+1]=n.getY(a),r[a*3+2]=n.getZ(a);return{o,positions:r,index:new Uint32Array(o.geometry.index.array),n:t,scale:jl(o)}})}function Up(e,{workerUrl:o,ratio:n=.04,error:t=.4,fine:r=null}){return new Promise((a,s)=>{let c;try{c=new Worker(o,{type:"module"})}catch(d){s(d);return}let u=performance.now(),h=new Map,m=[];for(let d of e)if(d.before=d.index.length/3,m.push({j:d,ratio:n,error:t}),r)for(let A of r.errors)m.push({j:d,ratio:0,error:A,fine:!0});let f=m.length;if(!f){c.terminate(),a([]);return}c.onerror=d=>{c.terminate(),s(d.error||new Error(d.message))},c.onmessage=({data:{id:d,index:A}})=>{let{j:l,error:p,fine:g}=m[d],I=new Qe(l.n<=65536?new Uint16Array(A):A,1),w=h.get(l)||h.set(l,[l.o.name,l.before,0]).get(l),x=l.o.userData.lod||(l.o.userData.lod={near:l.o.geometry.index,far:null,on:"near"});if(g?((w.fine||={})[p]=A.length/3,A.length<x.near.count/2&&((x.fine||=[]).push({error:p,index:I}),x.fine.sort((E,y)=>E.error-y.error))):(x.far=I,w[2]=A.length/3),--f===0){if(c.terminate(),r)for(let{o:y}of e){let{near:v,fine:i}=y.userData.lod;i&&g5(y,r.moving.includes(y)?i.at(-1).index:v)}let E=[...h.values()];E.forEach(y=>y.push(Math.round(performance.now()-u))),a(E)}},m.forEach(({j:d,ratio:A,error:l},p)=>{let g=m[p+1]?.j!==d,I=g?d.index:d.index.slice(),w=g?d.positions:d.positions.slice();c.postMessage({id:p,index:I,positions:w,target:Math.max(3,Math.floor(d.before*A)*3),error:l/d.scale,lock:!1},[I.buffer,w.buffer]),g&&(d.index=d.positions=null)})})}var p5=e=>{let o=e.getWorldScale(new X),n=Math.max(o.x,o.y,o.z);return n/Math.min(o.x,o.y,o.z)<1.01?null:o.toArray().map(t=>t/n)};function Xl(e){return e.filter(o=>(o.userData.lod?.near||o.geometry.index)?.array&&o.geometry.attributes.position&&!o.geometry.groups.length).map(o=>{let n=o.geometry,t=n.attributes.position.count,r=a=>{let s=new Float32Array(t*a.itemSize);for(let c=0,u=0;c<t;c++)for(let h=0;h<a.itemSize;h++)s[u++]=a.getComponent(c,h);return s};return{o,n:t,index:new Uint32Array((o.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:jl(o),stretch:p5(o),attributes:Object.keys(n.attributes).filter(a=>a!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(a)).map(a=>({name:a,size:n.attributes[a].itemSize,array:r(n.attributes[a])}))}})}function $l(e,o=3e3,n=()=>!1){let t=new Map,r=[];e.traverse(s=>{s.isMesh&&t.set(s.geometry,(t.get(s.geometry)||0)+1)});let a=s=>{for(;s;s=s.parent)if(s.userData.graded)return!0;return!1};return e.traverse(s=>{let c=s.geometry;!s.isMesh||!s.frustumCulled||/grass/.test(s.name)||s.isSkinnedMesh||s.isInstancedMesh||s.isBatchedMesh||c.isInstancedBufferGeometry||Array.isArray(s.material)||!c.index||(s.userData.lod?.near||c.index).count<o*3||c.groups.length||c.morphAttributes.position||c.drawRange.start||c.drawRange.count!==1/0||s.onBeforeRender!==ia.prototype.onBeforeRender||t.get(c)>1||c.userData.dynamic||s.userData.dynamic||s.userData.lod?.fine||Object.values(c.attributes).some(u=>u.isInstancedBufferAttribute||u.usage===hi)||a(s)||n(s)||r.push(s)}),r}function qp(e,{workerUrl:o,errors:n=[.003,.006,.01,.02],each:t=()=>{}}){return new Promise((r,a)=>{if(!e.length){r([]);return}let s;try{s=new Worker(o,{type:"module"})}catch(f){a(f);return}let c=[],u=performance.now(),h=0,m=()=>{let{o:f,index:d,positions:A,attributes:l,scale:p,stretch:g}=e[h];s.postMessage({mesh:{index:d,positions:A,attributes:l,scale:p,stretch:g,errors:n,keep:f.userData.keepThin??.5}})};s.onerror=f=>{s.terminate(),a(f.error||new Error(f.message))},s.onmessage=({data:f})=>{let d=e[h],A=d.o.userData.lod||={near:d.o.geometry.index,far:null,on:"near"},l=A.near.count,p=[d.o.name,d.index.length/3,l/3];f.forEach((g,I)=>{g.length>l/1.5||(l=g.length,p.push(l/3),(A.fine||=[]).push({error:n[I],index:new Qe(d.n<=65536?new Uint16Array(g):g,1)}))}),c.push(p),t(d),d.index=d.positions=d.attributes=null,++h<e.length?m():(s.terminate(),c.ms=Math.round(performance.now()-u),r(c))},m()})}function g5(e,o){let n=null;e.userData.castIndex=o,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(o)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function qr({at:e=80,back:o=65}){let n=[],t=new X,r=new X;function a(d){d.geometry.boundingSphere||d.geometry.computeBoundingSphere(),n.push(d)}let s=!1;function c(d){s=!1;for(let A of n){let l=A.userData.lod;if(!l||!l.far)continue;t.copy(A.geometry.boundingSphere.center).applyMatrix4(A.matrixWorld),A.getWorldScale(r);let p=t.distanceTo(d.position)-A.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);l.on==="near"&&p>e?(A.geometry.setIndex(l.far),l.on="far",s=!0):l.on==="far"&&p<o&&(A.geometry.setIndex(l.near),l.on="near",s=!0)}}function u(d){return c(d),s}function h(){for(let d of n){let A=d.userData.lod;A&&A.far&&A.on==="near"&&d.geometry.setIndex(A.far)}}function m(){for(let d of n){let A=d.userData.lod;if(A&&A.far&&A.on==="near"){let l=A.drawn||A.near;d.geometry.index!==l&&d.geometry.setIndex(l)}}}function f(d,A,l=1/3){for(let p of n){let g=p.userData.lod;if(!g.fine)continue;t.copy(p.geometry.boundingSphere.center).applyMatrix4(p.matrixWorld),p.getWorldScale(r);let I=t.distanceTo(d.position)-p.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),w=g.on==="far"?g.far:g.near;for(let{error:x,index:E}of g.fine)E.count<w.count&&I>(g.drawn===E?.9:1)*x*A/l&&(w=E);g.drawn=w,p.geometry.index!==w&&p.geometry.setIndex(w)}}return{add:a,update:u,meshes:n,mirror:h,main:m,eye:f}}var Zn=typeof WebAssembly=="object"&&cc.supported,Ko=Zn?cc:Lo;Zn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Yo="v818",gA="v797",a2,v5=new Promise(e=>{a2=e}),et=new URLSearchParams(location.search).has("dev");et&&document.body.classList.add("dev");var s2=Promise.resolve(sh).then(cu),Pe=new URLSearchParams(location.search),hn=matchMedia("(hover: none) and (pointer: coarse)").matches,ft={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=ft;ft.slim=f1;var Re=(()=>{try{return new af({powerPreference:hn?"high-performance":"default",antialias:Pe.has("aa"),preserveDrawingBuffer:Pe.has("capture")})}catch(e){throw Vn("This browser could not start WebGL 2 for the island."),e}})();Re.debug.checkShaderErrors=et;var{WORLD_URL:i2,GLB_URL:c2,GLB_ABS:aA,GLB_BYTES:Yp,MEADOW_URL:x5,MEADOW_ABS:l2,MEADOW_SOURCE:vA,MEADOW_REST_URL:y5,MEADOW_REST_ABS:A2}=T1(Pe,et,hn&&Zn);window.WORLD_URL=i2;hn&&Ol(Re,4);bf(Re,{size:hn?512:1024});var Z0=Qp({onReport:ch,onEnd:()=>{fn.readyAt||(fn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),s0?1800:300)}}),w5=performance.now(),f2=(async()=>{let e=s0?await lh(aA,Yo,Yp):null;return Ri({url:c2,abs:aA,blob:e,size:Yp,cache:!i2&&!et&&!e?"background":!1},(o,n)=>Xt({type:"progress",loaded:o,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),Vn("The island could not load."),null));rm(Re);Re.shadowMap.enabled=!0;Re.shadowMap.type=kA;var $n=!hn&&!Pe.get("tier")&&!Pe.has("capture")?await Np({glContext:Re.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,xA=!!($n&&$n.type==="BENCHMARK"&&$n.tier<=1),E5=xA||!Zn;Zn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");$n&&console.info(`gpu: ${$n.gpu||"?"} rank ${$n.tier} (${$n.type})${$n.fps?" (~"+$n.fps+" fps in the table)":""}${xA?" - the light tier":""}`);var u2=!1,dn=np({renderer:Re,q:Pe,touchFirst:hn,dev:et,knobs:ft,mirrorTarget:()=>jo&&jo.getRenderTarget(),onDprChange:()=>{u2&&xo.resize()},light:E5,hooks:{samples:e=>{let o=xo.samples;return xo.setSamples(e),o},kuwHalf:e=>{let o=xo.kuwaharaHalf;return xo.setKuwaharaHalf(e),o},bladeNear:e=>{let o=J0.value;return J0.value=e,mc({near:e,far:CA.value,from:ii.value.x,to:ii.value.y,feet:SA.value}),o}}}),Ce=dn.memory,fn=dn.TIER;Ce&&Ol(Re,4);window.TIER=fn;window.applyDpr=dn.applyDpr;Object.assign(Re.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Re.setDrawingBufferSize(innerWidth,innerHeight,dn.fitDpr(dn.dpr));addEventListener("resize",dn.requestResize);Re.toneMapping=HA;Re.outputColorSpace=Io;document.getElementById("app").appendChild(Re.domElement);var ke=new ca;Pe.has("noorder")||E1(Ve,Re,ke);var sA=null,ro=qh(),d2=e=>{let o=window.HOUSE_WALK;return o?.ajar?o.windows?.glass(e)||null:ai?.from(e.position)?ai:null},B5=zh(ke,cr,ft,d2,()=>AA,ro,e=>ft.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>sA?.from(e.position)?sA:null);ke.background=new rt("#8b95ab");ke.fog=new sf("#98a0b2",900,3400);var h2={value:null},li={value:new X(.84,.242,.485).normalize()},yA={value:1},ea=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Yo)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);return iu(await e.arrayBuffer())}).catch(e=>{throw Vn("The island could not load."),e});sA=Yh(ea.island);var $a={...ea.profile,originalGround:ea.ground},ao=Xf?$f(ea.island,.02,{trunk:ds}):null,m2=$a.offsets[de.nodes.house],Fe={state:"idle",pending:!1,door:null,load:()=>{}},Vt={value:1};for(let e of Object.values(a0.views))for(let o of["eye","target"])e[o][1]+=m2;var $r=[],ec={value:new gf().load("./interior-warm.webp?v="+gA)};Ce&&(ec.value.userData.halved=!0);$r.push(ec.value);ec.value.colorSpace=Io;var ns=Pe.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,I5=!Ce&&(!ns||et||Pe.has("capture")),un=kf({scene:ke,build:gA,phone:Ce&&!(et&&Pe.get("phonesky")==="0"),visibleSun:li,visibleSunOn:yA,billow:I5,still:ns,halve:e=>{Ce?Qi(e,1024):et&&Pe.get("sky")==="half"&&Qi(e,1024)}});$r.push(un.panoTex);un.billowTex&&$r.push(un.billowTex);h2.value=un.panoTex;window.SKY=un;var p2=Bp({canvas:Re.domElement}),{camera:be,controls:wA,heroFov:g2,HORIZON:tc,applyHorizon:Ai,LOOKAT:EA,setCamMode:v2,restoreHero:BA,restoreDefault:x2}=p2,IA=e=>(...o)=>(wo.release(),e(...o));window.LOOKAT=IA(EA);window.restoreHero=IA(BA);window.restoreDefault=IA(x2);var{COLLIDE:Mn,groundY:_t,registerBox:Jp,registerLine:b5,buildGroundGrid:C5,collideCamera:y2}=tp({camera:be,grid:ea.island}),K0=sm({groundY:_t});window.COLLIDE=Mn;window.groundY=_t;var Jo=op({camera:be,controls:wA,groundY:_t,locked:()=>Fe.pending,canvas:Re.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{wo.holds()||y2(e)},fov0:g2(innerWidth/innerHeight),touchFirst:hn,onHeroKey:()=>{wo.release(),BA()}});p2.bindFly(Jo);var{FLY:yo,MOVE:iA,fly:cA,walk:w2}=Jo;await new Promise(e=>setTimeout(e,0));var jr=bu({scene:ke,camera:be,groundY:_t,still:ns,lightTier:Ce,wind:()=>Kt.gust.value});window.LIFE=jr;await new Promise(e=>setTimeout(e,0));var E2=[],Y0=null,Zl=(e,...o)=>{Y0?Y0[e](...o):E2.push([e,o])},S5=()=>import("./songbird-LZHMZUXS.js").then(async({createSongbird:e})=>{let o=e({scene:ke,camera:be,groundY:_t,obstacles:Mn,still:Pe.has("capture"),calm:ns&&!Pe.has("capture"),sunward:li,visitor:()=>({seated:wo.state==="seated"||Gt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:Z0.state==="done"}),hour:()=>Za?.dark?1:0});for(let[n,t]of E2)o[n](...t);o.root.visible=o.shade.visible=!1;for(let n of[o.root,o.shade])await Re.compileAsync(n,be,ke);window.SONGBIRD=Y0=o}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=iA;var wo=Rp({camera:be,canvas:Re.domElement,FLY:yo,groundY:_t,trunk:()=>Mn.trunk,moving:()=>Jo.KEYS.w||Jo.KEYS.a||Jo.KEYS.s||Jo.KEYS.d||!!(iA.f||iA.r),enabled:()=>Z0.state==="done"&&yo.on&&!Fe.pending&&!Zr.active,lens:(e,o,n)=>{tc.hold=1-e,be.near=1.5+(n-1.5)*Math.min(1,e*2.4),be.fov=yo.fov0+(o-yo.fov0)*e,Ai()},onChange:e=>{document.body.classList.toggle("seated",e),M5(e)}});et&&(window.OPENING=Z0,window.SEAT=wo);var Za=null,jp=null;function M5(e){if(Za)return Za.sit(e);!e||!es||(jp||=import("./hours-USYWQABE.js").then(({createHours:o})=>{let n=[];return ke.traverse(t=>{t.material?.name?.startsWith(de.prefixes.houseWindow)&&t.geometry.attributes.position.count===4&&n.push(t)}),o({renderer:Re,scene:ke,camera:be,sky:un,sea:jo,sun:Xr,oilSun:St,shadow:dt,post:xo,seat:wo,groundY:_t,panes:n,canvas:Re.domElement,house:()=>window.HOUSE_WALK,warpAt:Do.has("warp")?t=>Q2(t,ni):null,life:jr,phone:Ce,touch:hn,still:ns})}).then(o=>{Za=o,et&&(window.HOURS=o),o.sit(wo.state==="in"||wo.state==="seated")}).catch(o=>{jp=null,console.warn("the hours did not load",o)}))}var Zr=window.BRUSH=Dp({camera:be,FLY:yo,CTL:Jo,HORIZON:tc,applyHorizon:Ai,doorButton:Qn,dev:et,world:async()=>{let e=null;return ke.traverse(o=>{o.isMesh&&o.material?.name===de.materials.ground&&(e||=o)}),{renderer:Re,scene:ke,camera:be,post:xo,sky:un,names:de,home:ke.getObjectByName(de.nodes.house),island:e,ground:ao.uniforms,groundY:_t,crown:await I2,decoder:Ko,sea:jo,phone:Ce,still:ns,touch:hn,tree:ds,house:window.HOUSE_WALK?{room:window.INTERIOR,walk:window.HOUSE_WALK,bodies:ro}:null}}}),eA=null,tA=!1;function Q5(){let e=wo.far(be.position);if(eA)return eA.near(e);tA||e>16||!wo.ready()||(tA=!0,import("./bench-prompt-C5BOUKDF.js").then(({createBenchPrompt:o})=>{eA=o({seat:wo,touch:hn,taken:()=>!!Gt?.busy||!!window.HOUSE_WALK?.walking||Qn().asks||!!document.querySelector(".seat-chip.on")})}).catch(()=>{tA=!1}))}var Ya=[],ri=[],vo=[],lA,AA=[],ai=null,z0=null,Er=qr({at:38,back:32}),O0=qr({at:54,back:51}),W0=qr(Ce?{at:45,back:40}:{at:90,back:80}),Cn=Ce&&Zn&&!Pe.has("fulldetail")?[]:null,ei=Ce&&Zn&&!Pe.has("fulldetail"),Yr=!Ce&&Zn&&!(et&&Pe.get("mirrorlod")==="0")?[]:null,R5=[.003,.01],fA=Yr?qr({at:1/0,back:-1/0}):null,bA=Ce&&!Pe.has("fullmeadow"),Vo=[],jo=null,es=null,B2=Pi(2.45,$a),{WIND:Kt,Wind:ts,Grass:Zt,Cloth:ut}=Mp({islandTop:B2,clothWorkerUrl:new URL("./cloth-worker.js?v="+Yo,import.meta.url).href,syncCloth:Pe.has("syncCloth"),field:Ce?[96,48]:[160,80]}),{Tree:eo,TREE_VOLUME:_0,LEAF_CUTOUT:Xp,BARK_DECL:k5,BARK_GIRTH:D5,bleedLeafAtlas:T5}=mp({wind:()=>ts,collide:Mn}),I2=fetch("./crown.bin?v="+Yo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),L5=fetch("./tree-foot.bin?v="+Yo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),z5={value:new rt(.269,.1863,.1262)},$p=null,Jn=null,os=em(Ce?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),CA={value:Ce?.06:.25},ii={value:new Me(Ce?6:5,Ce?60:38)},J0={value:Ce?.25:1},b2={value:Ce?2.04:1e3},SA={value:Ce?.26:0};mc({near:J0.value,far:CA.value,from:ii.value.x,to:ii.value.y,feet:SA.value});var MA=l1[Ce?"phone":"desk"],C2={value:new Me(...MA.bare)},S2={value:new Lt(...MA.kin)};hc(MA.bare);et&&(window.NEARGRASS={BARE:C2,KIN:S2,setBare:hc});var U0=Ce?tm({near:.6,far:.3,from:40,to:90}):null,jn=Ce?qr({at:80,back:65}):null,uA=Ce?qr({at:1/0,back:-1/0}):null,ti=null;window.CROWN=Jn;var Br={level:{value:.02}};Bh(s2,Br.level);var ni=new mt,St=li,dt={map:{value:null},matrix:{value:new Ue},size:{value:new Me(2048,2048)},on:{value:0},lite:{value:Ce&&!Pe.has("fulldetail")&&!(et&&Pe.get("shlite")==="0")?1:0}},M2={value:0},j0={value:1},QA={value:Ce?.35:.25},X0={c:{value:new X},h:{value:new X(1,1,1)}},Ja=null,An={c:{value:new Lt(0,0,1,0)},half:{value:new Me(0,0)},hc:{value:new Lt(0,0,1,0)},hh:{value:new Me(0,0)}};function Q2(e,o){let n=[.6436,-.7654],t=[-.7654,-.6436],r=e.x+1.75,a=e.z+4.387,s=r*n[0]+a*n[1],c=r*t[0]+a*t[1],u=o.max.y-o.min.y,h=Math.min(1,Math.max(0,(e.y-o.min.y)/u)),m=(x,E,y)=>{let v=Math.min(1,Math.max(0,(y-x)/(E-x)));return v*v*(3-2*v)},f=s/6.87,d=c/4.63,A=x=>Math.min(1.2,Math.max(-1.2,x)),l=-.16*(1-f*f)*m(.45,1,h)+.045*Math.sin(f*5.1+1.3)*m(.4,.62,h),p=.055*h*(.6+.4*Math.sin(f*2.3+.7))*A(d),g=.04*h*(.6+.4*Math.sin(d*2.9+2.1))*A(f),I=t[0]*p+n[0]*g+.018*Math.sin(e.y*1.7+s*.9)*h,w=t[1]*p+n[1]*g+.018*Math.sin(e.y*1.3+c*1.1)*h;return new X(I,l,w)}var _5={value:vr.points.slice(0,-1).map((e,o)=>new Lt(...e,...vr.points[o+1]))},F5=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Qs}
  ${t0}
  vec2 shDab = vec2(0.);
  uniform float uWt;
  uniform float uMirror;
  uniform float uLod, uLodFar, uLodNear, uLodFeet, uWidenMax; uniform vec2 uLodRamp;
  uniform vec4 uKin; uniform vec2 uBare;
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
  const float ISLAND_TOP = ${B2.toFixed(2)};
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
`,Zp=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,H5=`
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
  #endif`,N5=`
  { float near_=1.-smoothstep(24.,58.,length(cameraPosition.xz-vEntryRest)); vDeep=vec3(1.);
  if(near_>0.){ vec2 q=vEntryRest; float hill=sceneTurfHill(q), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vec3(1.),mix(vec3(.38,.51,.58),mix(vec3(.92,.96,.97),vec3(1.10,1.11,1.03),hill),open_),near_${Ce?"*mix(.22,1.,smoothstep(8.,22.,length(cameraPosition.xz-vEntryRest)))":""}); } }`,G5="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Vr(e,o,n=!1,t=[1,1,1],r=!1,a=!1,s=!1,c=null){let[u,h,m]=t.map(f=>f.toFixed(4));e.onBeforeCompile=f=>{(o==="blade"||o==="tree")&&(f.uniforms.uGardenBrush=on()),f.uniforms.uWt=Kt.t,o==="blade"&&(f.uniforms.uWindMean=Kt.spd,f.uniforms.uGustDir=Kt.gust,f.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+f.vertexShader),o==="tree"&&c&&Object.assign(f.uniforms,c),f.uniforms.uMirror=M2,f.uniforms.uLod=j0,f.uniforms.uLodFar=CA,f.uniforms.uLodNear=J0,f.uniforms.uLodFeet=SA,f.uniforms.uLodRamp=ii,f.uniforms.uWidenMax=b2,f.uniforms.uBare=C2,f.uniforms.uKin=S2,f.uniforms.uMirrorKeep=QA,f.uniforms.uMirrorScale=u1,f.uniforms.uStepC=An.c,f.uniforms.uStepHalf=An.half,f.uniforms.uHouseC=An.hc,f.uniforms.uHouseHalf=An.hh,ao&&(o==="blade"||o==="petal")&&(Object.assign(f.uniforms,ao.uniforms),f.vertexShader=ir+kn+(o==="blade"?bi:"")+f.vertexShader,f.fragmentShader=ir+kn+f.fragmentShader),o==="tree"&&(f.vertexShader=f.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),o==="tree"&&n&&(f.vertexShader=$u+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),o==="tree"&&(f.vertexShader=Cu+f.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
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
`+f.vertexShader),o==="blade"&&a&&s?(f.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+f.vertexShader,f.uniforms.uRootC=X0.c,f.uniforms.uRootH=X0.h,f.vertexShader=f.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):o==="blade"&&a&&(f.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+f.vertexShader),f.uniforms.uGrassLean=Zt.uLean,f.uniforms.uGrassFlut=Zt.uFlut,f.uniforms.uGrassTex=Zt.uTex,f.uniforms.uGrassMin=Zt.uMin,f.uniforms.uGrassSize=Zt.uSize,f.uniforms.uTrunk=eo.uTrunk,f.uniforms.uBranch=eo.uBranch,o==="tree"&&(f.uniforms.uGustDir=Kt.gust),f.uniforms.uTreeBase=eo.uBase,f.uniforms.uTreeH=eo.uHeight,f.uniforms.uFlutter=eo.uFlutter,f.uniforms.uTreeC=eo.uCentre,f.uniforms.uTreeW=eo.uWidth,f.uniforms.uLeafScale=os.uniforms.uLeafScale,f.uniforms.uShMatrix=dt.matrix,f.uniforms.uShMap=dt.map,f.uniforms.uShSize=dt.size,f.uniforms.uShOn=dt.on,f.uniforms.uShLite=dt.lite,(o==="blade"||o==="petal")&&(Object.assign(f.uniforms,K0.uniforms),f.vertexShader=`#define HAS_PART
`+g0()+f.vertexShader),o==="blade"&&(f.uniforms.uBladeSun=St,f.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+Zp+Rs+f.vertexShader,f.fragmentShader=Zp+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+f.fragmentShader),o!=="tree"&&(f.uniforms.uRearEntry=_5,f.uniforms.uRearEntryBounds={value:new Lt(Math.min(...vr.points.map(d=>d[0]))-.6,Math.min(...vr.points.map(d=>d[1]))-.6,Math.max(...vr.points.map(d=>d[0]))+.6,Math.max(...vr.points.map(d=>d[1]))+.6)},f.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${o==="petal"&&ao?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${o==="petal"?`${F1}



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
         ${H5}
         diffuseColor.rgb*=vDeep;
         ${G5}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${o==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb, length(cameraPosition.xz - vEntryRest));":""} }`)),f.vertexShader=F5+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
        { float kin=smoothstep(uKin.z,uKin.w,length(cameraPosition.xz-_root)); gk*=mix(uKin.x,1.,kin); bladeWidth*=mix(uKin.y,1.,kin); }

        if(_root3.y<.135){ float off_=length(cameraPosition.xz-_root); if(off_<16.) gk*=mix(smoothstep(.02,.30,turfRim(_root,_root3.y,.5)),1.,smoothstep(9.,16.,off_)); }
        transformed *= gk < .02 ? vec3(0.) : vec3(bladeWidth,gk,bladeWidth);
        #endif
        // STATION_ROOT_SCALE
        #ifdef BLADE_NEAR

        vBladeAlong=length(transformed*vec3(${u}, ${h}, ${m}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${h};
        #endif
        transformed += _root3 / vec3(${u}, ${h}, ${m});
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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${u},${h},${m});
                 }
                 dspW+=vec2(cos(seed*6.28),sin(seed*6.28))*.017;


                 float curve = 4.*flex*(1.-flex);
                 dspW *= flex;
                 dspW += vec2(cos(seed*6.28),sin(seed*6.28))*(.009+.013*variation)*curve;
                 #ifdef HAS_FLOWER_ROOT
                 dspW*=flowerWind;
                 #endif
                 #endif
                 transformed.y -= 0.6 * dot(dspW,dspW) / ${h};
                 vec2 dsp = dspW / vec2(${u}, ${m});`:`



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
                 transformed.y-=hf*.72*.78*compressed/${h};
                 hf*=1.-.78*compressed;

                 vec2 homeDelta=wpos.xz-vec2(-1.75014,-4.38657);
                 vec2 homeLocal=vec2(dot(homeDelta,vec2(.6436,-.7654)),dot(homeDelta,vec2(-.7654,-.6436)));
                 vec2 outside=max(abs(homeLocal)-vec2(6.45,4.26),vec2(0.));
                 float foundation=1.-smoothstep(.25,2.4,length(outside));
                 transformed.y-=hf*.72*.43*foundation/${h};
                 hf*=1.-.43*foundation;
                 #endif
                 vBladeH = hf;
                 ${o==="blade"?N5:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${dc[0].toFixed(1)}, ${dc[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.x += fromRoot.x / ${u};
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${h};
                 vec2 dsp = dspW / vec2(${u}, ${m});`}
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
      }`)},(o==="blade"||o==="petal"&&a)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function P5(e,o,n){let t=e.geometry,r=t.attributes._height,a=t.attributes.position;if(r&&!t.userData.bladeRestBaked){let c=e.matrixWorld.elements,u=a.count,h=[];for(let p=0;p<8;p++){let g=o[p],I=o[p+1];h.push(g&&I?[g[0],g[1],I[0],I[1]]:[0,0,0,0])}let m=(p,g,I)=>{let w=Math.min(Math.max((I-p)/(g-p),0),1);return w*w*(3-2*w)},f=1/n.y,d=performance.now(),A=a.array,l=r.array;for(let p=0;p<u;p++){let g=A[p*3],I=A[p*3+1],w=A[p*3+2],x=c[0]*g+c[4]*I+c[8]*w+c[12],E=c[2]*g+c[6]*I+c[10]*w+c[14],y=Math.min(Math.max(l[p],0),1),v=1e3;for(let[Q,D,M,z]of h){let N=M-Q,W=z-D,$=Math.min(Math.max(((x-Q)*N+(E-D)*W)/Math.max(N*N+W*W,1e-5),0),1),Y=x-(Q+$*N),re=E-(D+$*W);v=Math.min(v,Math.hypot(Y,re))}let i=1-m(.3,1.05,v),B=y*.72*.78*i;y*=1-.78*i;let C=x+1.75014,b=E+4.38657,S=C*.6436-b*.7654,R=-C*.7654-b*.6436,T=Math.max(Math.abs(S)-6.45,0),L=Math.max(Math.abs(R)-4.26,0),k=1-m(.25,2.4,Math.hypot(T,L));B+=y*.72*.43*k,y*=1-.43*k,A[p*3+1]=I-B*f,l[p]=y}a.needsUpdate=!0,r.needsUpdate=!0,t.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${u} verts in ${(performance.now()-d).toFixed(0)} ms`)}for(let c of["normal","uv","_flower_flex"])t.attributes[c]&&t.deleteAttribute(c);let s=t.attributes.color;if(s&&s.array instanceof Float32Array){let c=new Uint8Array(s.count*s.itemSize);for(let u=0;u<c.length;u++)c[u]=Math.round(Math.min(Math.max(s.array[u],0),1)*255);t.setAttribute("color",new Qe(c,s.itemSize,!0))}}function O5(e){let o=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!o||o.length<2||!n)return[e];let t=e.geometry,r=t.attributes.position,a=n.array,s=new X,c=o.map(h=>{let m=new ct;for(let[d,A]of Object.entries(t.attributes))m.setAttribute(d,A);m.setIndex(new Qe(a.subarray(h.start,h.start+h.count),1));let f=new mt;if(t.userData.meadowRepack&&h.min&&h.max)f.min.set(...h.min).divide(e.scale),f.max.set(...h.max).divide(e.scale);else for(let d=h.start;d<h.start+h.count;d++)f.expandByPoint(s.fromBufferAttribute(r,a[d]));return m.boundingBox=f,m.boundingSphere=f.getBoundingSphere(new bo),m.userData=t.userData,m});e.geometry=c[0],t.setIndex(null);for(let h of Object.keys(t.attributes))t.deleteAttribute(h);let u=[e];for(let h=1;h<c.length;h++){let m=new He(c[h],e.material);m.name=e.name+"_c"+h,m.userData=e.userData,m.castShadow=e.castShadow,m.receiveShadow=e.receiveShadow,e.parent.add(m),m.position.copy(e.position),m.quaternion.copy(e.quaternion),m.scale.copy(e.scale),Ya.push(m),u.push(m)}return console.info(`blades: split into ${c.length} frustum-culled chunks`),u}var ci=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Ko.useWorkers?.(ci);var dA=1,W5=()=>{dA++===0&&Ko.useWorkers?.(ci);let e=!0;return()=>{e&&--dA===0&&Ko.useWorkers?.(0),e=!1}},R2=new MessageChannel,k2=[];R2.port1.onmessage=()=>k2.shift()();var Xn=()=>new Promise(e=>{k2.push(e),R2.port2.postMessage(0)}),hA=0,Sn=async e=>{performance.now()-hA<4||(e&&Xt(e),await Xn(),hA=performance.now())},Oe={t0:w5};if(et){let e=(o,n,t)=>{let r=o[n];r&&(o[n]=function(...a){let s=performance.now();Oe[t+"First"]||(Oe[t+"First"]=s),Oe[t+"N"]=(Oe[t+"N"]||0)+1;let c=r.apply(this,a);return c&&c.then?c.then(u=>(Oe[t+"Last"]=performance.now(),u)):c})};e(Ko,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var ja=new Ii().setMeshoptDecoder(Ko),si=/island_world_phone/.test(c2)?new Ur().setWorkerLimit(ci).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Re):null;si&&(ja.setKTX2Loader(si),si.init());var yt=Pe.get("fish")!=="0"?Xu({scene:ke,time:Kt.t,light:e=>Uo(e,St,dt,Vt)}):null;yt&&vo.push(yt.group);var mA=[],oA=[],Gt=null,q0=await f2;f2=null;Xt({type:"stage",stage:"decoding"});Oe.fetched=performance.now();var U5=et&&Pe.has("meadowrest")&&!vA&&!bA,D2=()=>Promise.all([Ri({url:x5,abs:l2,cache:"background"},()=>{}),U5?Ri({url:y5,abs:A2,cache:"background"},()=>{}):null]);async function e2([e,o],n){Oe.meadowFetched=performance.now();let t={rest:o,twins:o?0:bA?kl:65536,workerUrl:new URL("./meadow-worker.js?v="+Yo,import.meta.url).href,workers:n},r=vA?ja:new Ii().register(a=>t.plugin=new S0(a,t));try{let a=await r.parseAsync(e,"./");return t.plugin&&(Oe.meadowDecode=Math.round(t.plugin.ms)),Oe.meadowParsed=performance.now(),a}finally{t.rest=null}}var F0,Xa=q0&&D2();Xa&&Xa.catch(()=>{});q0&&ja.parse(q0,"./",async e=>{q0=null,Oe.parsed=performance.now(),!vA&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Pe.has("interior")&&!navigator.connection?.saveData&&(F0=Xa.then(i=>e2(i,1)),F0.catch(()=>{}),Xa=null),await v5,Xt({type:"stage",stage:"building",frac:0}),await Xn();let o=e.scene;e=null,Su(o,Ve,$a);let n=o.getObjectByName(de.nodes.house);n?.updateWorldMatrix(!0,!1);let t=n?.matrixWorld.clone().invert().elements,r={},a=new Map;{let i=[];o.traverse(B=>{B.isMesh&&B.userData.lodOf!==void 0&&i.push(B)});for(let B of i){let C=a.get(B.userData.lodOf)||{};C[B.userData.lodLevel]=B.geometry.index,a.set(B.userData.lodOf,C),B.removeFromParent()}i.length&&console.info(`phone levels: ${a.size} meshes baked in the file - no simplifier`)}let s=i=>{let B=i;for(;B.parent;)B=B.parent;return B},c=async i=>{if(!i.isMesh)return;let B=i.geometry.userData&&i.geometry.userData.quant;if(B&&!i.geometry.userData.dequantized){i.geometry.userData.dequantized=!0;let ee=performance.now();for(let[j,K]of Object.entries(B)){let V=performance.now(),G=j==="POSITION"?"position":j==="TEXCOORD_0"?"uv":j.startsWith("TEXCOORD_")?"uv"+j.slice(9):j.toLowerCase(),H=i.geometry.attributes[G];if(!H)continue;let O=H.isInterleavedBufferAttribute?H.data.array:H.array;if(!(O instanceof Int16Array))continue;let ne=H.itemSize,ie=H.count,oe=new Float32Array(ie*ne),ce=H.isInterleavedBufferAttribute?H.data.stride:ne,ue=H.isInterleavedBufferAttribute?H.offset:0,we=K.c,ve=K.h.map(pe=>pe/32767);for(let pe=0;pe<ie;pe+=16384){pe&&await Sn();let ye=Math.min(ie,pe+16384);for(let ge=pe,Se=ue+pe*ce;ge<ye;ge++,Se+=ce)for(let Le=0;Le<ne;Le++){let ze=O[Se+Le];oe[ge*ne+Le]=we[Le]+ve[Le]*(ze<-32767?-32767:ze)}}i.geometry.setAttribute(G,new Qe(oe,ne)),et&&(Oe.dequantDetail=Oe.dequantDetail||[]).push([i.name,j,+(performance.now()-V).toFixed(1),H.isInterleavedBufferAttribute?"IL":"BA"])}let _=i.material?.name;if(_===de.materials.houseRoofBoards&&sd(i.geometry.attributes.position),_===de.materials.houseRoofBoards&&(Gd(i.geometry),Nd(i.geometry)),(_===de.materials.houseRoofBoards||_===de.materials.houseRoofEdgeTrim||_?.startsWith(de.prefixes.housePlaster))&&Hd(i.geometry.attributes.position),_?.startsWith(de.prefixes.housePlaster)){let j=ah(i.geometry);et&&j&&(Oe.posts=j),rh(i.geometry,Qe)}let F=performance.now();i.geometry.boundingBox=null,i.geometry.boundingSphere=null,i.geometry.attributes._tree_id||i.geometry.computeBoundingSphere(),et&&(Oe.dequant=Oe.dequant||[]).push([i.name,Math.round(performance.now()-ee),"sphere",Math.round(performance.now()-F)])}if(i.material?.name?.endsWith(de.substrings.oil)){if(!Jn){i.visible=!1;return}i.geometry=i.material.name.includes(de.substrings.leaf)?Jn.leaf:Jn.wood;for(let ee=i;ee&&ee!==o;ee=ee.parent)ee.position.set(0,0,0),ee.quaternion.identity(),ee.scale.set(1,1,1),ee.updateMatrix();i.updateWorldMatrix(!0,!1)}if(i.name.includes(de.substrings.clothes)){let ee=i.geometry.attributes.normal;if(ee&&!(ee.array instanceof Float32Array)){let _=new Float32Array(ee.count*3);for(let F=0;F<ee.count;F++)for(let j=0;j<3;j++)_[F*3+j]=ee.getComponent(F,j);i.geometry.setAttribute("normal",new Qe(_,3))}}if(i.name.includes(de.substrings.bench)){i.position.set(26.8,i.position.y,-2.3),i.updateWorldMatrix(!0,!1),i.geometry.dispose();let ee=i.matrixWorld.elements,_=i.scale;i.geometry=td(_,Ce,(F,j)=>_t(ee[0]*F/_.x+ee[8]*j/_.z+ee[12],ee[2]*F/_.x+ee[10]*j/_.z+ee[14])-ee[13])}i.name.includes(de.substrings.clothes)&&kh(i,_t),i.material?.name===de.materials.pier&&(i.geometry.dispose(),i.geometry=Qh(Ce)),i.material?.name===de.materials.boat&&(i.geometry.dispose(),i.geometry=wh(Ce));let C=i.material,b=C&&(C.emissiveMap||C.map)||null;b&&(b.colorSpace=Io,i.userData.uniformPlaster=!!C?.name?.startsWith(de.prefixes.housePlaster),C?.name?.startsWith(de.prefixes.housePart)&&(b.anisotropy=Math.min(8,Re.capabilities.getMaxAnisotropy()))),Do.has("warp")&&C?.name?.startsWith(de.prefixes.housePart)&&(i.userData.houseWarp=!0,i.updateWorldMatrix(!0,!1),i.geometry.boundingBox||i.geometry.computeBoundingBox(),ni.union(i.geometry.boundingBox.clone().applyMatrix4(i.matrixWorld))),i.geometry.attributes.color_1&&(i.geometry.setAttribute("color",i.geometry.attributes.color_1),i.geometry.deleteAttribute("color_1"));let S=!!i.geometry.attributes.color,R=!!C?.name?.includes(de.substrings.bark),T=!!C?.name?.includes(de.substrings.leaf),L=!!C?.name?.endsWith(de.substrings.oil)&&(R||T);L&&T&&(b=Mu());let k=Object.keys(de.pictures).find(ee=>b?.name===de.pictures[ee]);k&&(b=Ru(k),b.anisotropy=Math.min(8,Re.capabilities.getMaxAnisotropy()));let Q=T,D=!Q&&C&&C.name&&C.name.includes(de.substrings.petal);if(i.name===de.nodes.water){es=Ap({renderer:Re,camera:be,scene:ke,memoryTier:Ce,time:Kt.t,shadow:dt,boatWaterline:s2,sun:St,dev:et&&Pe.get("wdev")?Pe.get("wdev").split(","):[],ground:ao,mirror:{MIRROR:M2,MIRROR_KEEP:QA,LOD:j0,knobs:ft,applyBladeLod:pc,skip:Vo,leaf:os,holdFrame:()=>(pA&1)===1,lods:jn||fA}}),jo=es.mesh,jr.setRipples(es.ripples),i.visible=!1,i.userData.replaced=!0;return}let M=new Rt({map:b,vertexColors:Q||R?S:S&&!b,side:nt,fog:!0});M.name=C?.name||"",C?.name===de.materials.pier&&Rh(M,Br.level),C?.userData.tint&&M.color.setRGB(...C.userData.tint);let z=C?.name===de.materials.housePaintRetint||C?.name===de.materials.houseRearDoor;if((z||C?.name?.startsWith(de.prefixes.houseWindow)&&i.geometry.attributes.position.count===4)&&(i.geometry.boundingBox||i.geometry.computeBoundingBox(),fd(i.geometry.boundingBox,z)),(C?.name===de.materials.boat||C?.name===de.materials.rope)&&bh(M,i,C.name===de.materials.rope),!b&&!S&&C&&M.color.copy(C.emissive&&C.emissive.getHex()?C.emissive:C.color),(D||Q)&&(i.renderOrder=1),Q&&(i.userData.treeCards=!0),R&&(i.userData.treeBark=!0),Q&&(M.alphaTest=.5,M.transparent=!1,b||console.warn("tree cards: no atlas texture in the GLB")),C?.name?.startsWith(de.prefixes.houseWindow)){i.geometry.boundingBox||i.geometry.computeBoundingBox();let ee=nu(i.geometry.boundingBox);i.geometry.attributes.position.count>4&&(M.polygonOffset=!0,M.polygonOffsetFactor=1,M.polygonOffsetUnits=0,i.renderOrder=.5),M.onBeforeCompile=_=>{_.uniforms.uWindowSky=h2,_.uniforms.uSkyShift=un.shift,_.uniforms.uSkyNear=un.near,_.uniforms.uVisibleSun=li,_.uniforms.uVisibleSunOn=yA;let F=a0.materials[C.name]||{reflection:1,blur:1};_.uniforms.uGlazing={value:new Me(F.reflection,F.blur)},_.uniforms.uRoomPaint=ec,_.uniforms.uDrape={value:ee},_.uniforms.uRoomSettings={value:new Me(F.interior||0,F.roomVariation||0)},_.uniforms.uBlindOpening={value:F.blindOpening||0},_.uniforms.uFrontDaylight={value:F.frontDaylight||0},_.uniforms.uRoomSun=St,_.uniforms.uFrontGlazing={value:F.frontGlazing||0},_.uniforms.uSideCurtains={value:F.sideCurtains||0},_.uniforms.uGlazingLift={value:F.lift||0},_.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),_.fragmentShader=Mf+Qf+Rf+au+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
            ${ru}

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
          #include <opaque_fragment>`)},M.customProgramCacheKey=()=>"painted-window-glass-v368b"}i.userData.uniformPlaster&&_d(M,Ve,ll,St,dt,mo,Vt);let N=!!C?.name?.startsWith(de.prefixes.houseChimney),W=!!C?.name?.startsWith(de.prefixes.houseFlashing);(N||W)&&vd(M,Ve,St,dt,mo,Vt,W);let $=i.name.includes(de.substrings.bench);$&&nd(M,St,dt,mo,Vt);let Y=!!C?.name?.startsWith(de.prefixes.houseGarden);if(Y&&Zi(M,St,dt,mo,Vt,null,C.name===de.materials.doorStep),C?.name?.startsWith(de.materials.houseSillFlowers)&&(i.visible=!1,i.userData.replaced=!0),i.material=M,i.userData.basic=M,i.userData.oilTree=L,i.userData.keepPainted=Y||$||N||W||i.userData.uniformPlaster||S&&!b||D||!L&&(R||T),Ya.push(i),Bd(i.name,C?.name)){if(i.castShadow=!(Ce&&(R||i.name.includes(de.substrings.clothes))),i.receiveShadow=!0,Ce&&(R||i.name.includes(de.substrings.clothes))&&Vo.push(i),Ce&&R&&(i.userData.lightenRatio=.1,i.userData.lightenError=.06),Ce&&i.name.includes(de.substrings.clothes)&&(i.userData.lightenRatio=.3),i.name.includes(de.substrings.house)?(Jp(i,Mn.pad,"house"),wo.addOccluder(i)):i.name.includes(de.substrings.bench)&&Jp(i,1.9),i.name.includes(de.substrings.bench)){let ee=new X(1,0,0).transformDirection(i.matrixWorld),_=new X(0,0,1).transformDirection(i.matrixWorld),F=i.geometry.boundingBox.getCenter(new X).applyMatrix4(i.matrixWorld),j=i.geometry.attributes.position,K=new X,V=-1e9;for(let H=0;H<j.count;H++)V=Math.max(V,K.fromBufferAttribute(j,H).applyMatrix4(i.matrixWorld).y);let G=new Map;for(let H=0;H<j.count;H++){if(K.fromBufferAttribute(j,H).applyMatrix4(i.matrixWorld),K.y<V-.12)continue;let O=K.clone().sub(F).dot(ee),ne=Math.round(O/.05),ie=G.get(ne);(!ie||K.y>ie.y)&&G.set(ne,{a:ne*.05,y:K.y,f:K.clone().sub(F).dot(_)})}Zl("setPerch",{c:F,along:ee,front:_,bins:[...G.values()].sort((H,O)=>H.a-O.a)})}else i.name.includes(de.substrings.clothes)&&b5(i,1.8);i.name.includes(de.substrings.bench)&&wo.addBench(i)}else i.receiveShadow=!0;if(L&&T&&(i.receiveShadow=!0),i.name===de.nodes.meadow||i.parent?.name===de.nodes.meadow){let tt=function(Ae,qe){let P=1/0,q=1/0,ae=1/0,fe=-1/0,le=-1/0,Be=-1/0;for(let xe=Ae*3;xe<qe*3;xe+=3){let _e=J[xe],Ze=J[xe+1],vt=J[xe+2];P=Math.min(P,_e),q=Math.min(q,Ze),ae=Math.min(ae,vt),fe=Math.max(fe,_e),le=Math.max(le,Ze),Be=Math.max(Be,vt)}return{min:[P,q,ae],max:[fe,le,Be]}},ee=s(i).getObjectByName(de.nodes.meadowTable),_=ee&&(ee.geometry||ee.children[0]?.geometry);if(!_){console.warn("meadow repack: no WEB_meadow_table");return}let F=i.geometry,j=F.userData||{};Xt({type:"stage",stage:"expanding"});let K=j.patterns||[],V={root:_.attributes.position,col:_.attributes.color||null,ph:_.attributes._phase,cnt:_.attributes._count,pat:_.attributes._pattern},G=!!F.attributes.color,H=V.root.count,O=F.attributes.position.count,ne=performance.now();ee.updateWorldMatrix(!0,!1);let ie=(ee.geometry?ee:ee.children[0]).matrixWorld,oe=new X,ce=Uint16Array.from({length:H},(Ae,qe)=>V.pat.getX(qe)),ue=K.map(Ae=>Ae.join()===Si),we=K.map(Ae=>Ae.length/3),ve=K.map(Ae=>Ae.join()===Si?A1:Ae),pe=a1(F,i.scale,t,ao,yt?.footprint),ye=bA,{fileStart:ge,bph:Se,capacity:Le}=await Dm(V.cnt,V.ph,ye,Sn),ze=new Int16Array(Le*4),ht=G?null:new Uint8Array(Le*3),Yt=new Uint16Array(Le),Bt=0,Ee=K.map(Ae=>um(Math.max(...Ae)+1,Ae,Si)),Ke=[],je=[],Ye=new Uint32Array(H+1),J=new Float32Array(H*3);for(let Ae=0;Ae<H;Ae++){(Ae&16383)===0&&Ae&&await Sn({type:"stage",stage:"expanding",frac:.6*Ae/H});let qe=Math.round(V.root.getX(Ae)*32767),P=Math.round(V.root.getY(Ae)*32767),q=Math.round(V.root.getZ(Ae)*32767);oe.set(qe,P,q).divideScalar(32767).applyMatrix4(ie),J[Ae*3]=oe.x,J[Ae*3+1]=oe.y,J[Ae*3+2]=oe.z;let ae=ge[Ae+1]-ge[Ae],fe=Se[Ae];if(Ye[Ae]=Bt,Se[Ae]=fe===65535?0:fe,ye&&Se[Ae]>=kl)continue;let le=pe(oe.x,oe.y,oe.z,ge[Ae],ae,Se[Ae]/65535),Be=le?ae:ye?0:ae&1;if(!Be)continue;let xe=le?n1(oe.x,oe.y,oe.z,t,_t,F.attributes.position,ge[Ae],i.scale):0;le&&!Ee[ce[Ae]]&&(xe-=hm(F.attributes.position,ge[Ae],ae,oe.y+xe-_t(oe.x,oe.z),i.scale.y));let _e=P+Math.round(xe*(32767/ie.elements[5]));le&&Ee[ce[Ae]]&&(Ke.push(Bt),je.push(ae),dm(F.attributes.position,ge[Ae],ae,oe.y,_t(oe.x,oe.z),i.scale));let Ze=fm(le,ae===8&&ue[ce[Ae]]);for(let vt=0;vt<Be;vt++){let Xe=(Bt+vt)*4;ze[Xe]=qe,ze[Xe+1]=_e,ze[Xe+2]=q,ze[Xe+3]=Ze,Yt[Bt+vt]=fe}if(ht){let vt=Math.round(V.col.getX(Ae)*255),Xe=Math.round(V.col.getY(Ae)*255),Xo=Math.round(V.col.getZ(Ae)*255);for(let Pt=0;Pt<Be;Pt++)ht[(Bt+Pt)*3]=vt,ht[(Bt+Pt)*3+1]=Xe,ht[(Bt+Pt)*3+2]=Xo}Bt+=Be}Ye[H]=Bt,ge[H]!==O&&console.warn("meadow repack: vertex count mismatch",ge[H],O);let me=Ae=>Ye[Ae+1]>Ye[Ae]&&ze[Ye[Ae]*4+3]!==0;{let Ae=new X,qe=new Jt,P=new X;ie.decompose(Ae,qe,P),Math.abs(qe.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),X0.c.value.copy(Ae),X0.h.value.copy(P)}F.attributes._height&&!F.attributes._height4&&(F.setAttribute("_height4",F.attributes._height),F.deleteAttribute("_height"));let Ie={},Ne=Ae=>{let qe=Ae.isInterleavedBufferAttribute?Ae.data.array:Ae.array,P=Ae.itemSize,q=Ae.isInterleavedBufferAttribute?Ae.data.stride:P,ae=Ae.isInterleavedBufferAttribute?Ae.offset:0,fe=new qe.constructor(Bt*P);for(let le=0;le<H;le++){let Be=Ye[le+1]-Ye[le];if(!Be)continue;let xe=Ye[le]*P,_e=ge[le]*q+ae;for(let Ze=0;Ze<Be;Ze++,xe+=P,_e+=q)for(let vt=0;vt<P;vt++)fe[xe+vt]=qe[_e+vt]}return new Qe(fe,P,Ae.normalized)},Te=await Tm(F.attributes,Ye,ge,Sn,!ye);if(Te){Ie.position=Te.position,mm(Te.position.array,Ke,je);for(let Ae=0;Ae<H;Ae+=32768)pm(Te.position.array,ze,Ye[Ae],Ye[Math.min(H,Ae+32768)]),await Sn()}else for(let[Ae,qe]of Object.entries(F.attributes))Ie[Ae]=Bt<O?Ne(qe):qe;ye&&await Sn(),Ie._root3q=new Qe(ze.subarray(0,Bt*4),4,!0),Ie._phase=new Qe(Yt.subarray(0,Bt),1,!0),ht&&(Ie.color=new Qe(ht.subarray(0,Bt*3),3,!0));let wt=(Ae,qe,P)=>Ae.isInterleavedBufferAttribute?new As(Ae.data,Ae.itemSize,Ae.offset+qe*Ae.data.stride,Ae.normalized):new Qe(Ae.array.subarray(qe*Ae.itemSize,P*Ae.itemSize),Ae.itemSize,Ae.normalized),it=_.userData||{},Ft=Dh(Ie,Ye,i.scale,ie,b2.value,ft),At=it.bladeChunks&&it.bladeChunks.length?it.bladeChunks:[{bladeStart:0,bladeCount:H}],It=[];for(let Ae=0;Ae<At.length;Ae++){let qe=At[Ae],P=qe.bladeStart+qe.bladeCount,{min:q,max:ae}=tt(qe.bladeStart,P),fe=qe.max?[0,1,2].map(_e=>Math.max(qe.max[_e]-ae[_e],q[_e]-qe.min[_e],0)):[1,1,1],le=Math.ceil(qe.bladeCount/4),Be=ye?Ye:ge,xe=qe.bladeStart;for(;xe<P;){let _e=xe,Ze=0;for(;_e<P&&_e-xe<le;){let ot=Be[_e+1]-Be[_e];if(Ze+ot>65535)break;Ze+=ot,_e++}_e===xe&&(_e=xe+1);let vt=1048576,Xe=Ft(xe,_e),{tileOf:Xo}=Xe,Pt=new Float64Array(_e-xe),Eo=0,rs=0,fi=0;for(let ot=xe;ot<_e;ot++)me(ot)&&(Pt[Eo++]=(Xo[ot-xe]*65536+Se[ot])*vt+(ot-xe),rs+=we[ce[ot]]||0,fi+=ve[ce[ot]]?.length||0);Pt.subarray(0,Eo).sort();let $o=new Uint16Array(rs*3+fi),We=new Float32Array(Eo),bt=new Uint32Array(Eo),oo=new Uint32Array(Eo),Nt=rs*3,Tt=Ye[xe],mn=Ye[_e],Qo=0,pn=0,ta=Nt;Xe.first=new Uint32Array(Xe.groups[0].length+1).fill(Eo),delete Xe.tileOf;for(let ot=0;ot<Eo;ot++){let lo=xe+Pt[ot]%vt,er=Se[lo];for(;pn<=Xo[lo-xe];)Xe.first[pn++]=ot;let oa=K[ce[lo]],as=Ye[lo]-Tt;for(let Zo=0;Zo<oa.length;Zo++)$o[Qo++]=as+oa[Zo];We[ot]=Math.fround(er/65535),bt[ot]=Qo;let na=ve[ce[lo]];for(let Zo=0;Zo<na.length;Zo++)$o[ta++]=as+na[Zo];oo[ot]=ta}let{min:ui,max:gn}=tt(xe,_e);for(let ot=0;ot<3;ot++)ui[ot]-=fe[ot],gn[ot]+=fe[ot];It.push({vA:Tt,vB:mn,index:$o,min:ui,max:gn,lodR1:We,lodEnd:bt,slimEnd:oo,whole:Nt,cells:Xe}),xe=_e}await Sn({type:"stage",stage:"expanding",frac:.6+.4*(Ae+1)/At.length})}ee.removeFromParent(),_.dispose(),Oe.meadow=performance.now(),console.info(`meadow repack: ${H} blades, ${Bt+" of "+O+(ye?" verts (phone: half the blades)":" verts")}, ${K.length} patterns, ${It.length} sub-chunks (uint16) expanded in ${(performance.now()-ne).toFixed(0)} ms`),i.updateWorldMatrix(!0,!1);let Ht=new X;i.matrixWorld.decompose(new X,new Jt,Ht),M.vertexColors=!0,M.needsUpdate=!0,Vr(M,"blade",!0,Ht.toArray(),!0,!0,!0);let to=[];It.forEach((Ae,qe)=>{let P=new ct;for(let[fe,le]of Object.entries(Ie))P.setAttribute(fe,wt(le,Ae.vA,Ae.vB));Te&&Te.paint(P,Ae.vA,Ae.vB),P.setIndex(new Qe(Ae.index,1)),Ae.index=null;let q=new mt;q.min.set(...Ae.min).divide(i.scale),q.max.set(...Ae.max).divide(i.scale),P.boundingBox=q,P.boundingSphere=q.getBoundingSphere(new bo),P.userData=F.userData;let ae;qe===0?(ae=i,i.geometry=P):(ae=new He(P,i.material),ae.name=i.name+"_c"+qe,ae.userData=i.userData,ae.castShadow=i.castShadow,ae.receiveShadow=i.receiveShadow,i.parent.add(ae),ae.position.copy(i.position),ae.quaternion.copy(i.quaternion),ae.scale.copy(i.scale),Ya.push(ae)),to.push(ae),cr.push({mesh:ae,c:Ae})}),F.dispose(),console.info(`blades: ${to.length} frustum-culled sub-chunks`),i.userData.keepPainted=!0,i.userData.shadowRole={material:C?.name,cast:!1,receive:!0,response:"meadow"};return}if(i.name===de.nodes.meadowTable||i.parent?.name===de.nodes.meadowTable){i.visible=!1;return}let re=(C?.name||"").startsWith(de.prefixes.housePart);if(S&&!b&&!Y&&!re){i.updateWorldMatrix(!0,!1);let ee=new X;i.matrixWorld.decompose(new X,new Jt,ee),P5(i,vr.points,ee),Vr(M,"blade",!!i.geometry.attributes._height,ee.toArray(),!!i.geometry.attributes._phase,!!i.geometry.attributes._root),i.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),O5(i),i.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(D){i.updateWorldMatrix(!0,!1);let ee=new X;i.matrixWorld.decompose(new X,new Jt,ee);let _=await _1(i,Sn);if(_){if(M.map=null,M.transparent=!1,Vr(M,"petal",!0,ee.toArray(),!1,!0),U0){let j=i.geometry.attributes._flower_root;U0.attach(i,K=>{let V=Math.sin(j.getX(K)*12.9898+j.getZ(K)*78.233)*43758.5453;return V-Math.floor(V)})}i.castShadow=!1;let F=z1(i,_,!!U0);F&&(ri.push(F),Ya.push(...F.meshes)),Ce&&Vo.push(i,...F?.meshes||[])}else M.alphaTest=.5,M.forceSinglePass=!0}else if(i.parent&&i.parent.name===de.nodes.island&&b&&!D){if(ao){let ee=s1(i,t,ea.island,Br.level.value);Uo(ee.material,St,dt,Vt,{leafy:!0,low:!0}),ke.add(ee),vo.push(ee)}yt&&yt.sampleGround(i),Mn.grid||setTimeout(()=>{Mn.grid||C5(i)},1500)}else if(i.name===de.nodes.tree||R){eo.init(Jn.box),mA.push(i),Mn.trunk={x:ds[0]+.2,z:ds[2]+.03,r:2.1,top:eo.base+.55*eo.height};let ee=lc(i.geometry);Vr(M,"tree",!1,[1,1,1],!1,!1,!1,ee);let _=new ls({depthPacking:is,side:nt});Vr(_,"tree",!1,[1,1,1],!1,!1,!1,ee),_.customProgramCacheKey=()=>"wood-depth-v755";{let F=M.onBeforeCompile;M.onBeforeCompile=j=>{F(j),j.uniforms.uBarkFlat=z5,j.vertexShader=k5+j.vertexShader.replace("#include <project_vertex>",D5+"#include <project_vertex>"),j.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+j.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}i.customDepthMaterial=_}else if(Q){mA.push(i);let ee=lc(i.geometry);Vr(M,"tree",us(i.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,ee),L&&T&&T5(b);let _=M.onBeforeCompile;if(M.onBeforeCompile=F=>{if(_&&_(F),L){F.uniforms.uOilSun=St,F.uniforms.uOilLive=Vt,F.uniforms.uCanopyC=_0.centers,F.uniforms.uCanopyR=_0.radii,F.uniforms.uCanopyRight=_0.right,F.uniforms.uCanopyDepth=_0.depth;let j=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,K=Ce?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",V=`uniform vec3 uOilSun; uniform float uOilLive;
`+(K&&K+j+Rs),G=us(i.geometry,"_leaf_seed");F.vertexShader=V+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
`+F.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${us(i.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${G?"_leaf_seed":"0.5"};
             vClump = treeRow(4).w;
             vCrest = treeGust(_leaf_pivot,0.);
             ${K&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),F.fragmentShader=mo+(K&&K+`varying float vShade;
`||j)+ku+`const float NEAR_LEVEL=${(Ce?Dc.phone:Dc.full).toFixed(3)}; uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
            `+F.fragmentShader.replace("#include <map_fragment>",Xp).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));
              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));

              float plate=smoothstep(30.,75.,length(cameraPosition-vOilPosition));
              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              bool counts=plate<1.||against>0.;



              ${K?"float shell=vCanopy.x;":"float shell=1.; if(counts)shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);
              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition)), nearLeaf=1.-group;
              float own=1.; ${K?"own=vShade;":"if(counts)own=meadowShadowFast();"}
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

                float skin=${K?"vCanopy.z":"canopySkin(vOilPosition)"}, shaded=1.-smoothstep(.30,.75,value);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.003,.007,.004);
              }

              if(vCrest>0.){
                float shown=smoothstep(.02,.34,dot(col,vec3(.2126,.7152,.0722)));
                col=mix(col,mix(vec3(.082,.142,.076),vec3(.400,.470,.215),shown),.62*vCrest*smoothstep(.55,.92,fract(vLeafSeed*61.7))*(1.-.45*plate));
                col*=1.+.24*vCrest*shown;
              }


              if(against>0.){
                float thin=${K?"vCanopy.y":"crownThin(vOilPosition,through)"};
                thin=clamp(smoothstep(-.10,1.02,thin)+.30*(spray-.5)+.42*(paint.r-.5)+.30*(r2-.5)+.36*vClump,0.,1.);
                vec3 glow=mix(vec3(.040,.098,.030),vec3(.125,.205,.034),smoothstep(.12,.56,thin)); glow=mix(glow,vec3(.262,.345,.046),smoothstep(.50,.98,thin))*(.58+.36*r1+.50*skyFace);
                col=mix(col,max(col,glow),against*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
              }


              float edge=1.-smoothstep(.48,.91,diffuseColor.a);
              outgoingLight=col*mix(mix(brush,1.,.58*edge),1.,.55*group);
              #include <opaque_fragment>`)}F.fragmentShader=F.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},L){let F=new ls({depthPacking:is,map:b,alphaTest:.5,side:nt});Vr(F,"tree",us(i.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,ee);let j=F.onBeforeCompile;F.onBeforeCompile=K=>{j(K),K.fragmentShader=K.fragmentShader.replace("#include <map_fragment>",Xp)},F.customProgramCacheKey=()=>"leaf-depth-v223-"+i.name,i.customDepthMaterial=F}M.customProgramCacheKey=()=>"treecards-"+i.name,console.log(`tree cards: ${i.geometry.attributes.position.count} verts, tint ${S?"COLOR_0":"none"}, canopy ${eo.height.toFixed(1)} m x ${eo.uWidth.value.toFixed(1)} m`)}else i.name.includes(de.substrings.clothes)&&(i.userData.shadowDynamic=!0,K1(M),ut.pending=i);let U=S&&!b&&!Y&&!(C?.name||"").startsWith(de.prefixes.housePart)||D,Z=i.userData.uniformPlaster||N||W||$||Y||Q||U;Z||Uo(M,St,dt,Vt,{wind:i.name===de.nodes.tree||R,turf:i.parent?.name===de.nodes.island,glass:!!C?.name?.startsWith(de.prefixes.houseWindow),roof:C?.name===de.materials.roofPaint1||C?.name===de.materials.roofPaint2,bark:R,soft:i.name.includes(de.substrings.clothes),stiff:Ce&&i.name.includes(de.substrings.clothes),skim:C?.name===de.materials.boat||C?.name===de.materials.pier,trim:C?.name===de.materials.houseRoofEdgeTrim,houseCentre:new X(...ll.center),ground:i.parent?.name===de.nodes.island?ao:null,bank:{level:Br.level,time:Kt.t}}),i.userData.keepPainted=!0,i.userData.shadowRole={material:C?.name,cast:i.castShadow,receive:i.receiveShadow,response:Q?"translucent canopy":U?"meadow":Z?"authored sun/fill":"shared sun/fill"};let te=i.geometry.userData.lod&&a.get(i.geometry.userData.lod.id),se=i.userData.uniformPlaster?"walls":C?.name===de.materials.roofPaint1?"roof":null;if(se){r[se]=i;let ee=i.geometry.attributes.position;for(let _ of new Set([i.geometry.index,te?.near,te?.far]))_?.array&&y1(_.array,F=>ee.getZ(F)+3.52)}x1(r.roof,r.walls),C?.name===de.materials.ground&&M.side===nt&&(M.side=TA,M.shadowSide=nt,w1(i,M,Ve)),te&&jn?te.near?i.userData.lodPending={near:te.near,far:te.far||null}:te.far&&(i.userData.lod={near:i.geometry.index,far:te.far,on:"near"},jn.add(i)):Cn&&!te&&!U&&!Q&&!D&&i.geometry.index&&i.geometry.index.count>=Jl*3&&Cn.push(i),Yr&&!U&&!Q&&!D&&i.geometry.index&&i.geometry.index.count>=Jl*3&&Yr.push(i)},u=await I2;u&&await Ko.ready,Jn=u&&Wf(Of(Ko,u),{keep:Ce?os.keep:1,phone:Ce});let h=[];o.traverse(i=>{i.isMesh&&h.push(i)});let m=[],f=performance.now();for(let i=0;i<h.length;i++){let B=h[i];performance.now()-f>4&&(Xt({type:"stage",stage:"building",frac:i/h.length}),await Xn(),f=performance.now()),hA=performance.now();let C=performance.now();await c(B),et&&m.push([B.name,Math.round(performance.now()-C)])}et&&(Oe.visits=m.sort((i,B)=>B[1]-i[1]).slice(0,8)),Oe.visited=performance.now(),ke.add(o),vo.push(o),Fe.doors=(()=>{let i=o.getObjectByName(de.nodes.house);return i?nr.map(B=>i.localToWorld(new X(...B.at))):[]})(),n&&(Fe.view=kp(n,Et)),Fe.door=Fe.doors[0]||null;{let i=o.getObjectByName(de.nodes.house);if(i){i.updateWorldMatrix(!0,!1);let B=i.matrixWorld.clone().invert(),C=new X;jr.setKeepOut((b,S)=>(C.set(b,i.matrixWorld.elements[13],S).applyMatrix4(B),C.x>-5.3&&C.x<8.32&&C.z>-8.18&&C.z<1.16))}}let d,A=!1;Fe.prefetch=()=>{if(A||Pe.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;A=!0;let i=D1(ei);d=caches.open("isola-world").then(async B=>{if(await B.match(i))return null;let C=await fetch(i,{priority:"low"});if(!C.ok)return null;let b=0,S=ei?2056648:1993892,T=await(C.body&&typeof TransformStream=="function"?new Response(C.body.pipeThrough(new TransformStream({transform(L,k){b+=L.byteLength,Fe.state==="loading"&&(Fe.progress=Math.max(Fe.progress||0,.55*Math.min(b/S,1))),k.enqueue(L)}}))):C).blob();return T.size!==(ei?2056648:1993892)?null:(B.put(i,new Response(T)).catch(()=>{}),T)}).catch(()=>null),d.then(()=>setTimeout(()=>{d=null},15e3))},Fe.load=async()=>{if(Fe.state!=="idle"||Pe.has("nohouse"))return;Fe.state="loading",Fe.t0=performance.now();let i=Fe.T={};Fe.progress=0;let B=d;d=null;let C,b=ja;try{if(C=W5(),ei){let R=new Ur().setWorkerLimit(ci).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Re);b=new Ii().setMeshoptDecoder(Ko).setKTX2Loader(R)}let{loadInterior:S}=await import("./interior-WXBLPGKD.js");await S({approaching:B,yieldTask:Xn,THREE:Ve,scene:ke,loader:b,phone:ei,still:ro,levelsWorker:Pe.has("nolevels")?null:new URL("./simplify-worker.js?v="+Yo,import.meta.url).href,onProgress:R=>{Fe.T===i&&Fe.state==="loading"&&(Fe.progress=Math.max(Fe.progress,R))},root:o,collide:Mn,memoryTier:Ce,marks:i,lookat:EA,pose:Pe.get("interior"),renderer:Re,camera:be,fly:yo,clipAlso:[de.nodes.meadow,de.nodes.island],roof:{box:ni,names:de}}),Fe.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Fe.t0)} ms`),Fe.pending&&(Qn().show("100%",null),window.HOUSE_WALK.enter())}catch(S){Fe.state="failed",Qn().hide(),console.error("the house failed to load",S)}finally{Fe.pending&&(Fe.pending=!1,Jo.releaseMovement()),C?.(),b!==ja&&b.ktx2Loader.dispose()}},(Pe.has("interior")||et&&Pe.has("scroll"))&&Fe.load();let l=()=>{--dA===0&&Ko.useWorkers?.(0),si&&si.dispose()},p=async()=>{let i=C=>Xt({type:"stage",stage:"warming",frac:C}),B;for(let C=0;C<2;C++)try{i(.035),B=await(F0||(Xa||D2()).then(b=>e2(b,ci)));break}catch(b){console.warn("meadow load",b),await Promise.allSettled([ki(l2),ki(A2)])}finally{F0=Xa=null}if(l(),!B){am("The meadow could not load.");return}{i(.09);let C=B.scene;B=null,C.userData.terrainProfile!==$a.version&&console.warn("meadow: terrain profile "+C.userData.terrainProfile+" vs the core's "+$a.version);let b=[];C.traverse(S=>{S.isMesh&&b.push(S)});for(let S of b)await Sn(),await c(S);if(i(.19),yt&&yt.clearMeadow(C,d1),pa(C,new Set),cr.length&&!Pe.has("capture")){C.updateMatrixWorld(!0);let S=cr[0].mesh,R=h1().filter(T=>T!==S.material).map(T=>B1(S,T));await gc(Ve,Re,ke,C,R,"meadow",null,T=>i(.19+.19*T)).catch(T=>console.warn("meadow staging",T))}ke.add(C),vo.push(C),Oe.meadowReady=performance.now(),L1().then(S=>{S&&console.info(`cache: ${S} old world file${S>1?"s":""} removed`)})}};{let i=null,B=null;if(o.traverse(b=>{b.isMesh&&b.userData.treeBark&&(i=b),b.isMesh&&b.userData.treeCards&&(B=b)}),B&&Jn){let b=Hf(B.geometry,"_leaf_seed");os.attach(B,S=>b.getX(S),!0)}i&&Jn&&(i.userData.lod={near:i.geometry.index,far:Jn.far,on:"near"},Er.add(i));let C=i&&await L5;if(C&&(await Ko.ready,$p=Pf(i,Gf(Ko,C),Ce)),i&&!i.castShadow){let b=eu(i.geometry.attributes.position,[31.38,Nf+.5,-3.01],10.5);b&&(ke.add(b),Vo.push(b))}}Oe.twigs=performance.now(),await Xn();let g=Ff(o,de);if(g){if(Do.has("warp"))for(let i of g.spots)i.add(Q2(i,ni));Zl("setRoof",g.spots,g.yaw)}o.traverse(i=>{i.isMesh&&i.material?.name===de.materials.chimneyFlue&&i.material.color.setHex(1971729)});{let i=o.getObjectByName(de.nodes.house),B=null;if(o.traverse(C=>{C.isMesh&&C.material?.name===de.materials.doorStep&&(B=C)}),i){i.updateWorldMatrix(!0,!1);let C,b,S=[];i.traverse(Y=>{Y.material?.name?.startsWith(de.prefixes.houseWindow)&&Y.geometry.attributes.position.count===4&&S.push(Y),Y.material?.name===de.materials.houseRearDoor&&(C=Y),Y.material?.name===de.materials.housePaintRetint&&(b=Y)}),Gh(o,de,i);let R=U1(),T=z0=q1(),L=new sa().setFromMatrix4(i.matrixWorld).invert();for(let Y of[R,T])Zi(Y.material,St,dt,mo,Vt,null,Y===T),Y.userData.houseWarp=!0,Y.castShadow=!0,Y.userData.keepPainted=!0,i.add(Y),Er.add(Y);R.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,R.geometry.boundingSphere.radius+=.09,R.customDepthMaterial=new ls({depthPacking:is,side:nt});for(let Y of[R.material,R.customDepthMaterial])Ad(Y,Zt,Kt.t,L);let k=Y=>Uo(Y,St,dt,Vt);Pd(Ve,k,i,S,!0);{let Y=i.getObjectByName("window_beads");Y&&A0(Y.geometry)}[b,C].forEach((Y,re)=>{if(Y)for(let U of jd(Y,nr[re],k,i))uA?.add(U)});let{w:Q,d:D}=Dn,M=i.localToWorld(new X(Dn.x,0,Dn.z)),z=new X(1,0,0).transformDirection(i.matrixWorld),N=new X(0,0,1).transformDirection(i.matrixWorld),W=new Me(z.x,z.z).normalize();An.c.value.set(M.x,M.z,W.x,W.y),An.half.value.set(Q/2+.06,D/2+.06),ao&&(ao.uniforms.uStoneFrame.value.copy(An.c.value),ao.uniforms.uStoneHalf.value.set(Q/2,D/2));let $=i.localToWorld(new X((Et.x[0]+Et.x[1])/2,0,(Et.z[0]+Et.z[1])/2));if(An.hc.value.set($.x,$.z,W.x,W.y),An.hh.value.set((Et.x[1]-Et.x[0])/2-.42,(Et.z[1]-Et.z[0])/2-.42),ao&&(ao.uniforms.uHomeFrame.value.copy(An.hc.value),ao.uniforms.uHomeHalf.value.copy(An.hh.value)),B){B.updateWorldMatrix(!0,!1);let Y=B.geometry.index?B.geometry.toNonIndexed():B.geometry.clone(),re=i.matrixWorld.clone().invert().multiply(B.matrixWorld),U=Y.attributes.position,Z=new X,te=new X,se=[],ee=-1e9,_=1e9;for(let j=0;j<U.count;j+=3){if([0,1,2].every(H=>(Z.fromBufferAttribute(U,j+H).applyMatrix4(re),wc.old(Z.x,Z.y,Z.z))))continue;let K=0,V=0;for(let H=0;H<3;H++)Z.fromBufferAttribute(U,j+H).applyMatrix4(re),K+=Z.x/3,V+=Z.z/3;if(!(K>1.3&&K<3.16&&V>.62&&V<1.56)){se.push(j);continue}for(let H=0;H<3;H++)te.fromBufferAttribute(U,j+H).applyMatrix4(B.matrixWorld),ee=Math.max(ee,te.y),_=Math.min(_,te.y)}if(ee>-1e8){let j=new ct;for(let[O,ne]of Object.entries(Y.attributes)){let ie=new ne.array.constructor(se.length*3*ne.itemSize);se.forEach((oe,ce)=>ie.set(ne.array.subarray(oe*ne.itemSize,(oe+3)*ne.itemSize),ce*3*ne.itemSize)),j.setAttribute(O,new Qe(ie,ne.itemSize,ne.normalized))}B.geometry.dispose(),B.geometry=j,_-=.23;let K=ee-_,V=id(Q,K,D);V.applyMatrix4(new Ue().makeBasis(z,new X(0,1,0),N).setPosition(M.x,_+K/2,M.z)),V.applyMatrix4(B.matrixWorld.clone().invert());let G=B.material.clone();Zi(G,St,dt,mo,Vt),cd(G);let H=new He(V,G);H.name="IQ_door_step_stone",H.castShadow=B.castShadow,H.receiveShadow=B.receiveShadow,H.userData={...B.userData},H.position.copy(B.position),H.quaternion.copy(B.quaternion),H.scale.copy(B.scale),B.parent.add(H)}let F=nr.find(j=>j.tint&&j.frame===de.materials.doorStep);if(F){let j=B.geometry.index?B.geometry.toNonIndexed():B.geometry,K=j.attributes.position,V=i.matrixWorld.clone().invert().multiply(B.matrixWorld),G=new X,H=[],O=[];for(let ne=0;ne<K.count;ne+=3){let ie=0,oe=0,ce=0,ue=1e9;for(let ve=0;ve<3;ve++)G.fromBufferAttribute(K,ne+ve).applyMatrix4(V),ie+=G.x/3,oe+=G.y/3,ce+=G.z/3,ue=Math.min(ue,G.y);(ie>F.x[0]-.08&&ie<F.x[1]+.08&&ce>F.hinge[1]-.105&&ce<F.hinge[1]+.035&&ue>F.y[0]-.025&&oe>F.y[0]+.01?O:H).push(ne)}if(O.length){let ne=we=>{let ve=new ct;for(let[pe,ye]of Object.entries(j.attributes)){let ge=new ye.array.constructor(we.length*3*ye.itemSize);we.forEach((Se,Le)=>ge.set(ye.array.subarray(Se*ye.itemSize,(Se+3)*ye.itemSize),Le*3*ye.itemSize)),ve.setAttribute(pe,new Qe(ge,ye.itemSize,ye.normalized))}return ve},ie=ne(H),oe=ne(O);for(let we of[ie,oe])we.computeBoundingSphere(),we.computeBoundingBox();j!==B.geometry&&j.dispose(),B.geometry.dispose(),B.geometry=ie;let ce=B.material.clone();ce.onBeforeCompile=B.material.onBeforeCompile,ce.customProgramCacheKey=B.material.customProgramCacheKey,ce.color.multiply(new rt(...F.tint)),ce.name=B.material.name+"_frame";let ue=new He(oe,ce);ue.name="IQ_rear_door_frame",ue.castShadow=B.castShadow,ue.receiveShadow=B.receiveShadow,ue.userData={...B.userData},ue.position.copy(B.position),ue.quaternion.copy(B.quaternion),ue.scale.copy(B.scale),B.parent.add(ue),A0(oe)}}A0(B.geometry)}}}console.info("shadow-audit-v166 "+JSON.stringify(Ya.map(i=>({name:i.name,...i.userData.shadowRole,movingDepth:!!i.customDepthMaterial}))));{let i=o.getObjectByName(de.nodes.island),B=new mt().setFromObject(i||o);Zt.init(B)}if(window.S=ke,window.RENDERER=Re,window.CAM=be,window.CTRL=wA,window.PHYS={Wind:ts,Grass:Zt,Tree:eo,Cloth:ut,Part:K0},_2(!0),Oe.halve0=performance.now(),Ce){let i=[];vc(ke,B=>i.push(B),$r);for(let B of i)Qi(B,1024)&&await Sn()}Oe.halve=performance.now();let I=Cn&&Cn.length?Pp(ke,Cn):[],w=Yr&&Yr.length?Wp(Yr):null,x=i=>!!i.material?.name?.includes(de.substrings.bark),E=i=>!!i.userData.sashRanges||(i.name===de.nodes.island||i.parent?.name===de.nodes.island)&&!i.userData.lod?.far||!!i.geometry.attributes._leaf_pivot||!!i.geometry.attributes._root3q||i===ut.mesh||i===ut.pending;if(jn&&Zn&&!Pe.has("fulldetail")){ti=Xl($l(ke,1500,E));for(let{o:i}of ti)(x(i)||i.name===de.nodes.island||i.parent?.name===de.nodes.island)&&(i.userData.keepThin=0)}lA=g1(Ya,de),AA=[...lA,...ri.flatMap(i=>i.meshes).map(i=>({mesh:i,drift:.95}))],z0&&(z0.geometry.computeBoundingBox(),AA.push({mesh:z0,drift:.35}));{let i=o.getObjectByName(de.nodes.house);i&&(i.updateWorldMatrix(!0,!1),ai=ps(i.matrixWorld))}ke.traverse(i=>{let B=qs(i,de);B&&ro.add(i,B)});let y=pa(ke,new Set([(ut.mesh||ut.pending)&&(ut.mesh||ut.pending).geometry,...I.map(i=>i.geometry)]));if(console.info(`memory: ${(y/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Oe.release=performance.now(),Do.has("warp")){let i=ni,B={uHB0:{value:i.min.clone()},uHB1:{value:i.max.clone()}},C=S=>{Object.assign(S.uniforms,B);let R=/uniform mat4 uShMatrix/.test(S.vertexShader)&&/vShCoord\s*=/.test(S.vertexShader);S.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},b=S=>{if(S.userData.warped)return;S.userData.warped=!0;let R=S.onBeforeCompile,T=S.customProgramCacheKey.bind(S);S.onBeforeCompile=(L,k)=>{R&&R(L,k),C(L)},S.customProgramCacheKey=()=>T()+"-warp",S.needsUpdate=!0};ke.traverse(S=>{if(!(!S.isMesh||!S.userData.houseWarp)){for(let R of Array.isArray(S.material)?S.material:[S.material])b(R);S.castShadow&&(S.customDepthMaterial?b(S.customDepthMaterial):(S.customDepthMaterial=new ls({depthPacking:is}),b(S.customDepthMaterial),S.userData.shadowStatic=!0))}})}let v=$p;if(v&&(ke.add(v),vo.push(v),ro.add(v,1),Er.add(v)),ao&&Do.has("grass")){let i=bd(_t,Zt,t,yt?.footprint,ea.island);Uo(i.material,St,dt,Vt,{leafy:!0}),ke.add(i),vo.push(i),ro.add(i,qs(i,de));{let b=Sd(_t,Zt,(S,R,T)=>ma(S,R,t,yt?.footprint)<T,Ce);Uo(b.material,St,dt,Vt,{turf:!0}),ke.add(b),vo.push(b),ro.add(b,.2),Vo.push(b)}if(Pe.get("turf")!=="0"){let b=ao.uniforms.uGroundBox.value;Ja=Am(Ce?"phone":"desk",{...ao.uniforms,...K0.uniforms,uGardenBrush:on(),uTurfSun:St,uWt:Kt.t,uWindMean:Kt.spd,uGustDir:Kt.gust,uGrassLean:Zt.uLean,uGrassFlut:Zt.uFlut,uGrassTex:Zt.uTex,uGrassMin:Zt.uMin,uGrassSize:Zt.uSize,uShMatrix:dt.matrix,uShMap:dt.map,uShSize:dt.size,uShOn:dt.on,uShLite:dt.lite},lm(b,_t,(S,R)=>ma(S,R,t,yt?.footprint)),b),ke.add(Ja.group),vo.push(Ja.group),et&&(window.TURF=Ja)}let B=t&&Rd(_t,Zt,t,Ce,!0);B&&(Uo(B.material,St,dt,Vt,{turf:!0}),ke.add(B),vo.push(B),W0.add(B),ro.add(B,qs(B,de)));let C=yt&&Td((b,S)=>yt?.ground(b,S)??_t(b,S),Zt,Ce);C&&(Uo(C.material,St,dt,Vt,{turf:!0}),ke.add(C),vo.push(C),W0.add(C),ro.add(C,qs(C,de)),Ce&&Vo.push(C));{let b=nh(_t,Br.level.value,(S,R,T)=>ma(S,R,t,yt?.footprint)<T,Ce,yt?.SEAT);Uo(b.material,St,dt,Vt),ke.add(b),vo.push(b),ro.add(b,.05),Ce&&Vo.push(b)}{let b=Eu(_t,{level:Br.level,time:Kt.t},Ce);Uo(b.material,St,dt,Vt,{leafy:!0}),ke.add(b),vo.push(b),b.userData.lod={near:b.geometry.index,far:new Qe(new b.geometry.index.array.constructor(0),1),on:"near"},O0.add(b),Vo.push(b);let S=Bu(_t,{level:Br.level},Ce);S.userData.lod={near:S.geometry.index,far:b.userData.lod.far,on:"near"},ke.add(S),vo.push(S),O0.add(S),Vo.push(S)}}(async()=>{Xt({type:"stage",stage:"warming"});let i=Promise.resolve(null);yt&&(i=yt.build().catch(Q=>(console.error("station failed",Q),null)));try{await p()}catch(Q){console.error("meadow",Q),Vn("The meadow could not load.");return}let B=await i;yt&&B&&(Er.add(yt.picnic),Er.add(yt.seat)),await Xn(),Er.update(be),W0.update(be),O0.update(be);let C=S1(Ve,ke,be,{hides:ai?.from(be.position)?(Q,D)=>!D.userData.houseWarp&&ai.hides(Q):null,boxes:Q=>ro.boxesNow(Q)});try{await xo.prepare(ke,be,C.now,M1(Re,ke,Xr.light))}catch(Q){console.warn("compileAsync",Q)}Oe.compiled=performance.now();let b=[];if(vc(ke,Q=>{!Q.isDataTexture&&!Q.isVideoTexture&&!Q.isCubeTexture&&Q.version&&Q.image?.width&&Q.image?.height&&Q.image.complete!==!1&&b.push(Q)}),await b1(Re,b,Q=>Xt({type:"stage",stage:"warming",frac:.415+.15*Q})),Oe.uploaded=performance.now(),Oe.programs=await R1(Re,Xn),Oe.bindings=performance.now(),!Pe.has("capture")){let Q=h.filter(D=>D.visible&&!D.isSkinnedMesh&&!D.geometry.userData.dynamic&&!Array.isArray(D.material)&&D.geometry.attributes.position?.count>=16e3);if(Q.length){let D=M=>Xt({type:"stage",stage:"warming",frac:.565+.185*M});await gc(Ve,Re,ke,new Go,Q,"island",null,D).catch(M=>console.warn("island staging",M))}}Oe.staged=performance.now(),Xt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(Q=>requestAnimationFrame(Q));let S=performance.now();$0(),Oe.warm=[Math.round(performance.now()-S)],Xt({type:"stage",stage:"warming",frac:.94});let R=C1(Re.getContext());if(ut.pending){let Q=ut.pending;await ut.prepare(Q,Xn),ut.pending=null;let D=Z1(z=>Uo(z,St,dt,Vt));if(await xo.prepare(ke,be,[D]),ke.add(D),vo.push(D),Er.add(D),Ce&&(D.castShadow=!1,Vo.push(D)),!Q.castShadow){let z=tu(ut);z&&(ke.add(z),Vo.push(z))}let M=Q.userData.lodPending;if(M&&jn){Q.userData.lodPending=null;for(let z of["near","far"])M[z]&&(M[z]=ut.line.thin(M[z]));Q.userData.lod={near:M.near,far:M.far,on:"near"},Q.geometry.setIndex(M.near),jn.add(Q)}}await R,Xt({type:"stage",stage:"warming",frac:1}),await Xn(),Oe.warmed=performance.now(),xc(ke,Re,$r),setTimeout(()=>xc(ke,Re,$r),15e3),Oe.ready=performance.now(),et&&Pe.has("brush")&&Zr.enter(),setTimeout(()=>Q1(Re,C.later,Q=>xo.prepareOne(Q,ke,be)).then(Q=>{Oe.allPrograms=[Q,performance.now()]},Q=>console.warn("later shaders",Q)),250),!Pe.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let Q=document.querySelector("meta[name=rooms]")?.getAttribute("content");Q&&!Pe.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:Q,fetchPriority:"low"}))},4e3),yt&&yt.layout&&Zl("setCamp",yt.SEAT,yt.layout),S5(),yt&&B&&import("./host-ZBGXOZ7G.js").then(({createSeat:Q})=>{Gt=Q({renderer:Re,camera:be,scene:ke,station:yt,sea:jo,pano:un.panoTex,lens:(D,M,z)=>{tc.hold=1-D,be.near=1.5+(z-1.5)*D,be.fov=yo.fov0+(M-yo.fov0)*D,Ai()},onChange:D=>{jr.setQuiet(D),D?Jo.releaseMovement():Jo.syncFromCamera()}}),et&&(window.FISHSEAT=Gt),Gt&&Pe.get("fish")==="seat"&&Gt.sit()}).catch(Q=>console.warn("the fishing seat did not load",Q)),yt&&et&&(window.STATION=yt);let T=(Q,D)=>Math.round(Oe[D]-Oe[Q]);console.info(`load: fetch ${T("t0","fetched")} ms, parse ${T("fetched","parsed")} ms, build ${T("parsed","visited")} ms, finish ${T("visited","ready")} ms (warm-up included)`),window.T_LOAD=Oe;let L=document.getElementById("loading");if(L.style.opacity=0,setTimeout(()=>L.remove(),700),Xt({type:"ready"}),L2.ready(),jn&&!Pe.has("fulldetail")&&Lh(ke),Z0.ready(),et&&Pe.get("off")){let Q=new Set(Pe.get("off").split(","));if(Q.has("post")&&z2(!1),Q.has("mirror")&&(ft.noMirror=!0),Q.has("shadow")&&(Re.shadowMap.enabled=!1),Q.has("meadow"))for(let{mesh:D}of cr)D.visible=!1;Q.has("tree")&&ke.traverse(D=>{D.isMesh&&D.geometry.attributes._tree_id&&(D.visible=!1)}),Q.has("water")&&jo&&(jo.visible=!1),console.info("off: "+[...Q].join(", "))}if(ja.loadAsync("./fish.glb?v="+gA).then(Q=>{let D=null;Q.scene.traverse(M=>{M.isMesh&&!D&&(D=M)}),D&&jr.leap.setModel(D)}).catch(Q=>console.warn("fish.glb did not load; no fish leaps",Q)),w){for(let Q of w)ro.has(Q.o)&&(Q.corners=Q.positions.slice());Oe.lightenPending=!0,Up(w,{workerUrl:new URL("./simplify-worker.js?v="+Yo,import.meta.url).href,ratio:.04,error:.4,fine:{errors:R5,moving:Yr.filter(Q=>Q.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||Q===ut.mesh||Q===ut.pending)}}).then(Q=>{Oe.mirrorFar=Q;for(let D of w)D.o.userData.lod&&fA.add(D.o),D.corners&&(ro.levelsOf(D.o,D.corners),D.corners=null);console.info("mirror levels (desktop): "+Q.map(D=>`${D[0]} ${D[1]} -> ${D[2]}`).join("; ")+` in ${Q[0]?Q[0][3]:0} ms`)},Q=>console.warn("mirror levels failed; the mirror keeps every triangle",Q)).finally(()=>{Oe.lightenPending=!1})}let k=()=>{if(!ti)return;let Q=$l(ke,1500,M=>E(M)||ti.some(z=>z.o===M)).filter(M=>M.geometry.attributes.position.array),D=ut.mesh?.userData.lod?[ut.mesh]:[];qp([...ti,...Xl([...Q,...D])],{workerUrl:new URL("./simplify-worker.js?v="+Yo,import.meta.url).href,each:M=>{M.o.userData.lod.fine&&uA.add(M.o),ro.has(M.o)&&ro.levelsOf(M.o,M.positions)}}).then(M=>{Oe.eyeLevels=M,console.info("eye levels (phone): "+M.map(z=>z.join(" ")).join("; ")+` in ${M.ms} ms`)},M=>console.warn("no eye levels; the near ones stay",M))};if(Cn?.length||k(),Cn&&Cn.length){Oe.lightenPending=!0;let Q=(ut.mesh||ut.pending)&&(ut.mesh||ut.pending).geometry;Op(Cn,I,{workerUrl:new URL("./simplify-worker.js?v="+Yo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([Q])}).then(D=>{Oe.lightened=D;for(let M of Cn)M.userData.lod&&(jn.add(M),ro.levelsOf(M));console.info("lightened (phone): "+D.map(M=>`${M[0]} ${M[1]} -> ${M[2]} near / ${M[3]} far tris`).join("; ")+` in ${D[0]?D[0][4]:0} ms`)},D=>{console.warn("lightening failed; the phone keeps every triangle",D),pa(ke,new Set([(ut.mesh||ut.pending)&&(ut.mesh||ut.pending).geometry]))}).finally(()=>{Oe.lightenPending=!1,Oe.lighten=performance.now(),k()})}if(fn.readyAt||(fn.readyAt=performance.now()),Ce){let Q=new Ao,D=new Ue,M=new bo;ut.seen=()=>{let z=ut.mesh;return!z||z.castShadow||!z.visible?!!z&&z.castShadow:(z.geometry.boundingSphere||z.geometry.computeBoundingSphere(),M.copy(z.geometry.boundingSphere).applyMatrix4(z.matrixWorld),M.radius+=1,D.multiplyMatrices(be.projectionMatrix,be.matrixWorldInverse),Q.setFromProjectionMatrix(D),Q.intersectsSphere(M))}}Pe.get("tier")==="phone"&&dn.wholeLadder()})()},e=>{ki(aA),console.error("island_world.glb failed to parse",e),Vn("The island could not load.")});var T2=!0,xo=ap({renderer:Re,samples:et&&+Pe.get("msaa")||(Ce&&!xA?4:2),halfKuwahara:!1});u2=!0;I1(xo.target);et&&(window.POST=xo);var L2=ep({renderer:Re,scene:ke,extraTextures:$r,build:Yo,overlay:Pe.has("stats"),tier:()=>({memory:Ce,touch:document.body.classList.contains("touch"),applied:fn.applied,ladderOn:fn.on}),load:()=>Oe,targets:()=>{let e=Re.domElement,o=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(o.push(...xo.targets()),jo){let n=jo.getRenderTarget();o.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Xr.light&&Xr.light.shadow.map&&o.push({name:"shadow",w:Xr.light.shadow.mapSize.x,h:Xr.light.shadow.mapSize.y,bpp:8}),V0.cache&&o.push({name:"shadow cache",w:V0.cache.width,h:V0.cache.height,bpp:8}),o}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(Kt.on=!1);x2();function z2(e){T2=e}var{SUN:Xr,placeSun:q5,setLiveLight:_2,updateShadowMapSize:V5,updateShadowUniforms:K5}=pp({scene:ke,oilSun:St,plasterLive:Vt,visibleSunOn:yA,shadow:dt,knobs:ft}),V0=gp({renderer:Re,light:Xr.light,knobs:ft});et&&(window.SHADOW_CACHE=V0);{let e=Re.shadowMap,o=e.render,n=eo,t=new Me,r=n.uBranch.value.map(()=>new Me);e.render=function(...a){if(!(Ce&&ft.shadowHold&&ft.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return o.apply(this,a);let s=n.uFlutter.value,c=[gt.heave.value,gt.roll.value,gt.pitch.value];t.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((u,h)=>{r[h].copy(u),u.set(0,0)}),n.uFlutter.value=0,gt.heave.value=gt.roll.value=gt.pitch.value=0;try{return o.apply(this,a)}finally{n.uTrunk.value.copy(t),n.uBranch.value.forEach((u,h)=>u.copy(r[h])),n.uFlutter.value=s,[gt.heave.value,gt.roll.value,gt.pitch.value]=c}}}if(et){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:X,MathUtils:ko,camera:be,FLY:yo,setCamMode:v2,restoreHero:BA,LOOKAT:EA,HOME_DROP:m2,postMat:xo.material,Wind:ts,WIND:Kt,placeSun:q5,HORIZON:tc,applyHorizon:Ai,COLLIDE:Mn,groundY:_t,windowVariants:a0,TERRAIN_PROFILE:$a,setPainterly:z2,setLiveLight:_2,VISIBLE_SUN:li,BUILD:Yo})}var Y5=document.getElementById("fps"),H0=0,nA=performance.now(),Jr=performance.now(),Kr=0,oi=0,Ka=hn;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Jr=performance.now()},{passive:!0});var t2=0,N0=performance.now(),rA=new X;function F2(){if(!Fe.door||Fe.state==="ready"||Fe.pending||Pe.has("nohouse"))return;be.getWorldDirection(rA);let e=!1;for(let o of Fe.doors){let n=o.x-be.position.x,t=o.z-be.position.z,r=Math.hypot(n,t);r>30||Math.abs(be.position.y-o.y)>3||(Fe.state==="idle"&&r<20&&Fe.prefetch(),r<4.5&&n*rA.x+t*rA.z>.35*r&&(e=!0))}Fe.byDoor=e,e?Qn().show(Fe.state==="failed"?"try again":Ef.in,()=>{yo.on||v2("fly"),Jo.releaseMovement(),Fe.pending=!0,Qn().show("0%",null),Fe.state==="failed"&&(Fe.state="idle"),Fe.load()}):Qn().hide()}var G0=k1(Re.getContext()),o2={position:new X,rotation:new Jt,projection:new Ue,w:0,h:0,remember(){this.position.copy(be.position),this.rotation.copy(be.quaternion),this.projection.copy(be.projectionMatrix),this.w=Re.domElement.width,this.h=Re.domElement.height},unchanged(){return this.w===Re.domElement.width&&this.h===Re.domElement.height&&this.position.distanceToSquared(be.position)<1e-8&&1-Math.abs(this.rotation.dot(be.quaternion))<1e-10&&this.projection.equals(be.projectionMatrix)}};Re.setAnimationLoop(e=>{if(!Oe.ready)return;let o=window.SCROLL;if(o?.busy&&!o.open&&(Jr=performance.now(),o.inside)){oi=Kr=0,N0=Jr,o.frame(e);return}let n=G0.ready(),t=performance.now(),r=Fe.pending&&Fe.state==="loading";if(r&&(Qn().show(Math.min(99,Math.round(100*Fe.progress))+"%",null),(!n||!dn.resizePending)&&o2.unchanged()&&(G0.slow||Fe.view?.covered(be)))){oi=Kr=0,N0=t;return}(Jo.active()||Za?.busy||Zr.busy||Gt&&Gt.moving)&&(Jr=t);let a=!(Gt&&Gt.busy)&&t-Jr>(Ka?2e4:2e3),s=ft.dragFps!==!1&&t-Jr<400,u=a&&window.HOUSE_WALK?.cat?.inAction()?Ka?1e3/30:1e3/60:Ka?1e3/20:1e3/30,h=r?1e3/12:a?u:Ka&&!s?1e3/30:0;if(et&&(window.__rest={idle:a,minInterval:h,sinceInput:Math.round(t-Jr),touch:Ka}),e>0||(e=t),h||(Kr=0),h){if(e<Kr-4)return;Kr=e-Kr>h?e+h:Kr+h}let m=performance.now(),f=oi?e-oi:m-N0;oi=e;let d=f/1e3,A=Math.min(d,a?1/15:1/30),l=Math.min(d,.1);if(fn.on&&fn.readyAt&&m-fn.readyAt>3e3&&!a&&!r&&dn.tierStep(f,m,Ka?40:20),fn.readyAt&&L2.frame(f),N0=m,Zr.active){Kt.on&&(ts.step(A),ut.step(A)),Zr.held||cA(l),n&&(H0++,$0(e));return}Kt.on&&(t2+=A,ts.step(A),Zt.step(A),eo.step(A),ut.step(A)),Kt.t.value=t2,un.update(l),jr.update(l),Y0?.update(l),n&&H2(),Gt&&Gt.busy?Gt.tick(l):(yo.on?cA(l):w2(l),F2(),wo.tick(l)),Za?.tick(l),K0.update(be.position,m/1e3),m-nA>=500&&(Y5.textContent=`${Math.round(H0*1e3/(m-nA))} fps \xB7 wind ${ts.U.toFixed(1)} m/s`,H0=0,nA=m),!yo.on&&!(Gt&&Gt.busy)&&(wA.update(),y2(null)),Gt&&Gt.near(be.position),Q5(),n&&(H0++,$0(e),o?.busy&&o.after(A),Fe.state==="loading"||Fe.state==="idle"&&Fe.byDoor?(o2.remember(),G0.submitted()):G0.clear())});var P0=!0,n2=-1,r2=0,pA=0;function H2(){dn.resizeForFrame()&&(be.aspect=innerWidth/innerHeight,yo.fov0=g2(be.aspect),Gt?.busy||(be.fov=yo.fov0),Ai(),wo.refit())}function $0(e=performance.now()){if(dn.resizePending&&H2(),Zr.active)return Zr.draw(e);window.HOUSE_WALK?.cat?.advance(e),pA++;let o=.5*Re.domElement.height*Math.abs(be.projectionMatrix.elements[5]),n=os.update(Math.hypot(be.position.x-eo.cx,be.position.z-eo.cz),o);if(os.main(),Ce){U0.update(be);let c=jn.update(be),u=performance.now();(ft.shadowHold&&ft.shadowEveryFrame!==!0?c||Math.abs(n-n2)>.05||u-r2>4e3:ft.shadowEveryFrame!==!1||(pA&1)===1)&&(P0=!0,n2=n,r2=u),Re.shadowMap.autoUpdate=!1,Re.shadowMap.needsUpdate=P0,P0=!1}Er.update(be)&&(P0=!0),ft.eyeLevel!==!1&&(fA||uA)?.eye(be,o,ft.eyePx),W0.update(be),O0.update(be);for(let c of ri)c.update(be);es&&es.updateCamera(be,Br.level,Gt?.busy,Gt&&yt.SEAT),V5(),K5(),Ih(Kt.t.value),j0.value=ft.lodOff?0:1,ft.mirrorKeep!==void 0&&(QA.value=ft.mirrorKeep),pc(be,1,j0.value>=.5,ft.lodRangeOff),Ja?.update(be,Re);let t=window.HOUSE_WALK,r=(t?t.byClosedWall:Fe.byDoor)&&ft.doorView!==!1&&Fe.view,a=ft.roomView!==!1&&t?.windows,s=Gt?.seated&&!Ce&&Re.shadowMap.autoUpdate&&ft.bankShadows!==!1&&vp(be,St.value,eo);try{if(s)for(let u of mA)u.castShadow&&(oA.push(u),u.castShadow=!1);let c=ft.sightLines===!1?null:lA;r&&r.begin(be,jo,cr,ri,c),a&&a.begin(be,t.doors,Re.shadowMap,vo,jo,cr,ri,ft.roomInMirror?null:Vo,ft.roomRanges!==!1,c,Fe.view,ft.storeys!==!1?t.storeys:null),ft.turfCut!==!1&&Ja?.cut(d2(be)),T2?xo.render(ke,be,ft):Re.render(ke,be)}finally{for(;oA.length;)oA.pop().castShadow=!0;B5(),a&&a.end(),r&&r.end()}}window.RENDER_ONCE=$0;et&&(window.BODIES=ro);window.STEP=e=>{yo.on?cA(e):w2(e),F2()};window.HOUSE=Fe;a2();
